/**
 * 사이트에 실제로 보이는 글자만 담은 웹폰트를 만듭니다.
 *
 *   npm run dev        (또는 npm run start) 로 서버를 띄운 뒤
 *   node scripts/build-fonts.mjs
 *
 * 왜 필요한가
 *   next/font 로 한글 구글폰트를 쓰면 유니코드 구간별 서브셋이 쪼개져
 *   `@font-face` 선언만 248개, CSS 227KB 가 됩니다. 이 CSS 는 렌더를 막아
 *   느린 회선에서 첫 화면이 1초 가까이 밀립니다.
 *
 *   여기서는 실행 중인 사이트를 돌며 화면에 나오는 문자를 전부 수집하고,
 *   그 글자만 남긴 고정 굵기 woff2 를 만듭니다. 선언 3개로 끝납니다.
 *
 * 주의
 *   문구를 바꾸면 다시 실행하세요. 빠진 글자는 시스템 폰트로 떨어집니다
 *   (깨지지 않습니다).
 */

import { execFileSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public/fonts");
const cacheDir = join(root, ".staging/font-src");
const BASE = process.env.FONT_SCAN_URL ?? "http://localhost:3000";
const CHROME =
  process.env.CHROME_PATH ??
  "C:/Program Files/Google/Chrome/Application/chrome.exe";

/** 만들 폰트: 가변 원본을 특정 굵기로 고정한 뒤 글자를 추립니다. */
const TARGETS = [
  {
    family: "NotoSansKR",
    url: "https://raw.githubusercontent.com/google/fonts/main/ofl/notosanskr/NotoSansKR%5Bwght%5D.ttf",
    weights: [400, 700],
    slug: "noto-sans-kr",
  },
  {
    family: "NotoSerifKR",
    url: "https://raw.githubusercontent.com/google/fonts/main/ofl/notoserifkr/NotoSerifKR%5Bwght%5D.ttf",
    weights: [700],
    slug: "noto-serif-kr",
  },
];

/** 라틴·숫자·문장부호는 입력값 등에도 쓰이므로 항상 포함 */
const ALWAYS =
  " !\"#$%&'()*+,-./0123456789:;<=>?@" +
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`" +
  "abcdefghijklmnopqrstuvwxyz{|}~" +
  "·—–…‘’“”₩%℃";

async function collectFromSite() {
  const browser = await chromium.launch({ executablePath: CHROME });
  const text = [];

  /**
   * 홈 세 언어 + 문의 게시판.
   *
   * 게시판 글은 손님이 쓴 것이라 미리 알 수 없습니다. 목록에서 글
   * 주소를 긁어 본문까지 훑습니다. **글을 올린 뒤 이 스크립트를 다시
   * 돌려야** 그 글자가 서브셋에 들어갑니다. 빠진 글자는 시스템 폰트로
   * 떨어지며 깨지지는 않습니다.
   */
  const paths = ["/", "/ja", "/zh", "/qna"];

  {
    const ctx = await browser.newContext();
    const page = await ctx.newPage();
    try {
      await page.goto(BASE + "/qna", { waitUntil: "networkidle" });
      const links = await page.evaluate(() =>
        [...document.querySelectorAll('a[href^="/qna/"]')]
          .map((a) => a.getAttribute("href"))
          .filter((h) => /^\/qna\/\d+$/.test(h ?? "")),
      );
      // 너무 많으면 최근 40개만 — 긴 게시판에서 수집이 끝나지 않는 것을 막습니다.
      for (const href of [...new Set(links)].slice(0, 40)) paths.push(href);
      if (links.length > 40)
        console.log(`  게시판 글 ${links.length}개 중 최근 40개만 수집합니다`);
    } catch {
      console.log("  게시판을 읽지 못했습니다 — 건너뜁니다");
    }
    await ctx.close();
  }

  for (const path of paths) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(BASE + path, { waitUntil: "networkidle" });
    // 홈에서만 모달이 뜹니다. 게시판 글마다 2초씩 기다릴 이유가 없습니다.
    await page.waitForTimeout(path.startsWith("/qna/") ? 200 : 2000);
    text.push(
      await page.evaluate(() => {
        const out = [document.body.innerText, document.title];
        for (const el of document.querySelectorAll("[placeholder]"))
          out.push(el.getAttribute("placeholder"));
        for (const el of document.querySelectorAll("[aria-label],[alt],[title]"))
          out.push(
            el.getAttribute("aria-label"),
            el.getAttribute("alt"),
            el.getAttribute("title"),
          );
        // 숨어 있는 메뉴·폼 라벨도 포함
        for (const el of document.querySelectorAll("nav, form, footer, [role='dialog']"))
          out.push(el.textContent);
        return out.filter(Boolean).join(" ");
      }),
    );
    await ctx.close();
  }

  await browser.close();
  return text.join(" ");
}

const scanned = await collectFromSite();
const chars = [...new Set([...(scanned + ALWAYS)])]
  .filter((c) => c.codePointAt(0) > 0x1f)
  .sort()
  .join("");
console.log(`화면에서 수집한 고유 글자 ${chars.length}자`);

mkdirSync(outDir, { recursive: true });
mkdirSync(cacheDir, { recursive: true });

const faces = [];
let total = 0;

for (const t of TARGETS) {
  const ttf = join(cacheDir, `${t.family}.ttf`);
  if (!existsSync(ttf)) {
    console.log(`  원본 내려받는 중: ${t.family}`);
    const res = await fetch(t.url);
    if (!res.ok) throw new Error(`${t.family} 다운로드 실패 ${res.status}`);
    writeFileSync(ttf, Buffer.from(await res.arrayBuffer()));
  }

  for (const weight of t.weights) {
    // 가변 축을 해당 굵기로 고정 — 고정 인스턴스가 가변본보다 훨씬 작습니다.
    const inst = join(cacheDir, `${t.family}-${weight}.ttf`);
    execFileSync(
      "python",
      ["-m", "fontTools.varLib.instancer", ttf, `wght=${weight}`, "-o", inst],
      { stdio: "pipe" },
    );

    const file = `${t.slug}-${weight}.woff2`;
    const target = join(outDir, file);
    execFileSync(
      "pyftsubset",
      [
        inst,
        `--output-file=${target}`,
        "--flavor=woff2",
        `--text=${chars}`,
        "--no-hinting",
        "--desubroutinize",
        "--drop-tables+=DSIG",
      ],
      { stdio: "pipe" },
    );

    const kb = statSync(target).size / 1024;
    total += kb;
    console.log(`  ${file.padEnd(28)} ${kb.toFixed(0)}KB`);
    faces.push({ file, weight, family: t.slug.includes("serif") ? "serif" : "sans" });
  }
}

/* ---- @font-face CSS 생성 ---- */
const css = `/**
 * 자동 생성 파일 — 직접 고치지 마세요.
 * \`node scripts/build-fonts.mjs\` 가 public/fonts 의 서브셋을 보고 만듭니다.
 *
 * next/font 대신 이 방식을 쓰는 이유는 scripts/build-fonts.mjs 주석 참고.
 */
${faces
  .map(
    (f) => `@font-face {
  font-family: "${f.family === "serif" ? "Noto Serif KR Subset" : "Noto Sans KR Subset"}";
  font-style: normal;
  font-weight: ${f.weight};
  font-display: swap;
  src: url("/fonts/${f.file}") format("woff2");
}`,
  )
  .join("\n\n")}
`;
writeFileSync(join(root, "src/app/fonts.css"), css, "utf8");

console.log(`\n합계 ${total.toFixed(0)}KB · @font-face ${faces.length}개`);
console.log("src/app/fonts.css 갱신됨");
