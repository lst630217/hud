/**
 * 생성된 PNG 원본을 배포용 포맷으로 변환합니다.
 *
 *   node scripts/optimize-images.mjs
 *
 * - public/images/*.png  ->  *.webp  (품질 82)
 * - src/app/opengraph-image.png -> .jpg (품질 85, OG는 webp 미지원 클라이언트가 있음)
 * - src/app/icon.png 은 그대로 둡니다 (Next 파비콘 규약이 png를 요구)
 *
 * 변환 후 원본 PNG는 삭제합니다. 다시 만들려면 docs/image-prompts.md 로 재생성하세요.
 */

import { readdir, unlink, stat } from "node:fs/promises";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const kb = (bytes) => `${(bytes / 1024).toFixed(0)}KB`;

async function convert(from, to, encode) {
  const before = (await stat(from)).size;
  await encode(sharp(from)).toFile(to);
  const after = (await stat(to)).size;
  await unlink(from);

  const saved = Math.round((1 - after / before) * 100);
  console.log(
    `${from.replace(root, "").replace(/\\/g, "/")}  ${kb(before)} -> ${kb(after)}  (-${saved}%)`,
  );
  return { before, after };
}

const imagesDir = join(root, "public/images");
const pngs = (await readdir(imagesDir)).filter((f) => extname(f) === ".png");

let totalBefore = 0;
let totalAfter = 0;

for (const file of pngs) {
  const { before, after } = await convert(
    join(imagesDir, file),
    join(imagesDir, file.replace(/\.png$/, ".webp")),
    (img) => img.webp({ quality: 82, effort: 6 }),
  );
  totalBefore += before;
  totalAfter += after;
}

const og = join(root, "src/app/opengraph-image.png");
try {
  const { before, after } = await convert(
    og,
    join(root, "src/app/opengraph-image.jpg"),
    (img) => img.jpeg({ quality: 85, mozjpeg: true }),
  );
  totalBefore += before;
  totalAfter += after;
} catch (err) {
  if (err.code !== "ENOENT") throw err;
  console.log("skip    src/app/opengraph-image.png (없음)");
}

console.log(
  `\n합계 ${kb(totalBefore)} -> ${kb(totalAfter)} (-${Math.round((1 - totalAfter / totalBefore) * 100)}%)`,
);
console.log("src/lib/images.ts 의 확장자가 .webp 인지 확인하세요.");
