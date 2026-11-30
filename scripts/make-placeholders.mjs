/**
 * 이미지 슬롯용 플레이스홀더 PNG 생성기.
 *
 *   node scripts/make-placeholders.mjs
 *
 * src/lib/images.ts 의 슬롯 정의를 읽어, 같은 비율/크기의 다크 그라데이션 PNG를
 * public/images/ 에 만듭니다. 이미 파일이 있으면 건드리지 않습니다(--force 로 덮어쓰기).
 * GPT로 뽑은 이미지를 같은 파일명으로 저장하면 그대로 교체됩니다.
 *
 * 외부 의존성 없이 동작하도록 PNG 인코딩을 직접 구현했습니다.
 */

import { deflateSync } from "node:zlib";
import { mkdirSync, existsSync, writeFileSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const force = process.argv.includes("--force");

/** CRC-32 (PNG 청크 체크섬) */
const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});

function crc32(buf) {
  let c = 0xffffffff;
  for (const byte of buf) c = crcTable[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}

/** 세로 그라데이션 + 중앙 골드 글로우를 가진 RGB PNG 생성 */
function makePlaceholder(width, height) {
  const top = [0x1d, 0x1a, 0x26];
  const bottom = [0x07, 0x07, 0x0a];
  const glow = [0xc9, 0xa3, 0x5c];

  const stride = width * 3 + 1;
  const raw = Buffer.alloc(stride * height);
  const cx = width / 2;
  const cy = height * 0.42;
  const radius = Math.min(width, height) * 0.55;

  for (let y = 0; y < height; y++) {
    const rowStart = y * stride;
    raw[rowStart] = 0; // filter: none
    const t = y / Math.max(1, height - 1);

    for (let x = 0; x < width; x++) {
      const dist = Math.hypot(x - cx, y - cy) / radius;
      const g = Math.max(0, 1 - dist) ** 2 * 0.18;
      const o = rowStart + 1 + x * 3;

      for (let c = 0; c < 3; c++) {
        const base = top[c] + (bottom[c] - top[c]) * t;
        raw[o + c] = Math.round(base + (glow[c] - base) * g);
      }
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // color type: truecolor
  // 10..12 = compression / filter / interlace = 0

  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

/** src/lib/images.ts 에서 슬롯(src/width/height)을 추출 — 정의를 한 곳에만 두기 위함 */
function readSlots() {
  const source = readFileSync(join(root, "src/lib/images.ts"), "utf8");
  const pattern =
    /src:\s*"([^"]+)",\s*\n\s*width:\s*(\d+),\s*\n\s*height:\s*(\d+)/g;

  return [...source.matchAll(pattern)].map(([, src, width, height]) => ({
    src,
    width: Number(width),
    height: Number(height),
  }));
}

const slots = readSlots();
if (slots.length === 0) {
  console.error("슬롯을 찾지 못했습니다. src/lib/images.ts 형식을 확인하세요.");
  process.exit(1);
}

// Next.js 규약 파일(파비콘 / OG 카드)도 함께 만듭니다.
const extra = [
  { src: "/../src/app/icon.png", width: 512, height: 512 },
  { src: "/../src/app/opengraph-image.png", width: 1200, height: 630 },
];

let created = 0;
let skipped = 0;

for (const slot of [...slots, ...extra]) {
  const target = join(root, "public", slot.src);
  if (existsSync(target) && !force) {
    skipped++;
    console.log(`skip    ${slot.src}`);
    continue;
  }

  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, makePlaceholder(slot.width, slot.height));
  created++;
  console.log(`created ${slot.src} (${slot.width}x${slot.height})`);
}

console.log(`\n완료: ${created}개 생성, ${skipped}개 건너뜀`);
