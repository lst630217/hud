/**
 * 이미지 슬롯용 플레이스홀더 생성기.
 *
 *   npm run placeholders              # 없는 파일만 생성
 *   node scripts/make-placeholders.mjs --force   # 전부 덮어쓰기
 *
 * src/lib/images.ts 의 슬롯 정의를 읽어 같은 비율의 다크 그라데이션 이미지를 만듭니다.
 * 확장자(.webp / .png / .jpg)는 매니페스트에 적힌 그대로 따릅니다.
 *
 * 실사 이미지를 다시 뽑으려면 docs/image-prompts.md 의 발주서를 사용하세요.
 */

import { mkdirSync, existsSync, readFileSync } from "node:fs";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const force = process.argv.includes("--force");

/** 세로 그라데이션 + 중앙 골드 글로우 RGB 버퍼 생성 */
function makePixels(width, height) {
  const top = [0x1d, 0x1a, 0x26];
  const bottom = [0x07, 0x07, 0x0a];
  const glow = [0xc9, 0xa3, 0x5c];

  const raw = Buffer.alloc(width * height * 3);
  const cx = width / 2;
  const cy = height * 0.42;
  const radius = Math.min(width, height) * 0.55;

  for (let y = 0; y < height; y++) {
    const t = y / Math.max(1, height - 1);

    for (let x = 0; x < width; x++) {
      const dist = Math.hypot(x - cx, y - cy) / radius;
      const g = Math.max(0, 1 - dist) ** 2 * 0.18;
      const o = (y * width + x) * 3;

      for (let c = 0; c < 3; c++) {
        const base = top[c] + (bottom[c] - top[c]) * t;
        raw[o + c] = Math.round(base + (glow[c] - base) * g);
      }
    }
  }

  return raw;
}

async function write(target, width, height) {
  const pipeline = sharp(makePixels(width, height), {
    raw: { width, height, channels: 3 },
  });

  switch (extname(target)) {
    case ".webp":
      return pipeline.webp({ quality: 82 }).toFile(target);
    case ".jpg":
    case ".jpeg":
      return pipeline.jpeg({ quality: 85 }).toFile(target);
    default:
      return pipeline.png().toFile(target);
  }
}

/** src/lib/images.ts 에서 슬롯(src/width/height)을 추출 — 정의를 한 곳에만 두기 위함 */
function readSlots() {
  const source = readFileSync(join(root, "src/lib/images.ts"), "utf8");
  const pattern =
    /src:\s*"([^"]+)",\s*\n\s*width:\s*(\d+),\s*\n\s*height:\s*(\d+)/g;

  return [...source.matchAll(pattern)].map(([, src, width, height]) => ({
    target: join(root, "public", src),
    width: Number(width),
    height: Number(height),
    label: src,
  }));
}

const slots = readSlots();
if (slots.length === 0) {
  console.error("슬롯을 찾지 못했습니다. src/lib/images.ts 형식을 확인하세요.");
  process.exit(1);
}

// Next.js 규약 파일(공유 카드)도 함께 만듭니다. 파비콘은 src/app/icon.svg 로 관리합니다.
slots.push({
  target: join(root, "src/app/opengraph-image.jpg"),
  width: 1200,
  height: 630,
  label: "src/app/opengraph-image.jpg",
});

let created = 0;
let skipped = 0;

for (const slot of slots) {
  if (existsSync(slot.target) && !force) {
    skipped++;
    console.log(`skip    ${slot.label}`);
    continue;
  }

  mkdirSync(dirname(slot.target), { recursive: true });
  await write(slot.target, slot.width, slot.height);
  created++;
  console.log(`created ${slot.label} (${slot.width}x${slot.height})`);
}

console.log(`\n완료: ${created}개 생성, ${skipped}개 건너뜀`);
