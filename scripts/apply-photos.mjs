/**
 * 보정한 실사 사진을 사이트 이미지 슬롯에 적용합니다.
 *
 *   node scripts/apply-photos.mjs [--dry]
 *
 * .staging/out/NN.png (Codex 로 정리한 사진) 를 받아
 *  1) 슬롯 비율로 크롭
 *  2) 밝기를 공통 기준으로 맞추고 따뜻한 톤 + 약한 비네팅 적용
 *  3) 슬롯 크기로 리사이즈 후 public/images 에 WebP 로 저장
 *
 * 사진마다 노출이 제각각이라, 평균 밝기를 목표값으로 normalize 해서
 * 한 업장에서 같은 날 찍은 것처럼 보이게 맞춥니다.
 */

import { existsSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dry = process.argv.includes("--dry");

/**
 * 저조도 라운지 톤의 목표 평균 밝기(0~255). 낮을수록 어둡습니다.
 * 밝게 찍힌 사진은 내리고 어두운 사진은 살짝 올려 한 세트처럼 맞춥니다.
 */
const TARGET_LUMA = 72;
/** 밝기 보정 한계 — 과하게 끌어올리거나 눌러서 뭉개지는 것을 막습니다. */
const GAIN_RANGE = [0.55, 1.25];

/**
 * 슬롯 매핑.
 * gravity 는 크롭 기준점이며, 글자가 올라가는 쪽을 남기려고 조정합니다.
 */
const MAP = [
  // 히어로는 여기서 만들지 않습니다.
  //
  // 수평(소실점 위치)을 잡고 금빛을 올리는 공정이 따로 있어
  // .staging/hero-regrade.mjs 가 public/images/hero-gold.webp 를
  // 만듭니다. 이 표에 다시 넣으면 그 결과를 덮어씁니다.
  // 공간소개 세로 컷 — 인물 얼굴이 위쪽이라 북쪽 기준으로 자릅니다.
  { src: "about", dir: ".staging/people3", out: "public/images/about-space.webp", w: 1400, h: 1750, gravity: "north" },
  { src: "06", out: "public/images/room-quiet.webp", w: 1200, h: 800, gravity: "centre" },
  { src: "05", out: "public/images/room-lively.webp", w: 1200, h: 800, gravity: "centre" },
  { src: "07", out: "public/images/room-business.webp", w: 1200, h: 800, gravity: "centre", luma: 64 },
  { src: "02", out: "public/images/location.webp", w: 1600, h: 1200, gravity: "centre" },
  // 배너는 왼쪽 어두운 벽에 글자가 올라가므로, 머리가 잘리지 않게 북쪽 기준.
  { src: "portrait-c", dir: ".staging/people2", out: "public/images/welcome.webp", w: 2000, h: 860, gravity: "north", luma: 64 },
  { src: "portrait-b", dir: ".staging/people2", out: "public/images/serving.webp", w: 1200, h: 800, gravity: "centre" },
  // 공유 카드는 로비 소파가 주인공이 되도록 오른쪽 기준으로 자릅니다.
  { src: "01", out: "src/app/opengraph-image.jpg", w: 1200, h: 630, gravity: "east" },
];

/** 가장자리를 부드럽게 떨어뜨리는 비네팅 마스크(흑백) 생성 */
function vignette(width, height, strength = 0.3) {
  const data = Buffer.alloc(width * height);
  const cx = width / 2;
  const cy = height / 2;
  const max = Math.hypot(cx, cy);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const d = Math.hypot(x - cx, y - cy) / max;
      // 중심 55% 는 손대지 않고 바깥쪽만 어둡게
      const falloff = Math.max(0, (d - 0.55) / 0.45) ** 2;
      data[y * width + x] = Math.round(255 * (1 - falloff * strength));
    }
  }
  return sharp(data, { raw: { width, height, channels: 1 } }).png().toBuffer();
}

for (const slot of MAP) {
  const from = join(root, slot.dir ?? ".staging/out", `${slot.src}.png`);
  if (!existsSync(from)) {
    console.log(`skip    ${slot.src} (원본 없음)`);
    continue;
  }

  // 1) 크롭 + 리사이즈
  const base = sharp(from).resize({
    width: slot.w,
    height: slot.h,
    fit: "cover",
    position: slot.gravity,
  });

  // 2) 평균 밝기 측정 후 목표값으로 보정
  const stats = await base.clone().stats();
  const [r, g, b] = stats.channels;
  const luma = 0.2126 * r.mean + 0.7152 * g.mean + 0.0722 * b.mean;
  const target = slot.luma ?? TARGET_LUMA;
  const gain = Math.min(
    GAIN_RANGE[1],
    Math.max(GAIN_RANGE[0], target / luma),
  );

  const graded = base
    .linear(gain, 0)
    .modulate({ saturation: 0.95 })
    /**
     * 색온도를 황동 쪽으로 살짝 기울입니다.
     * tint() 는 색상을 단색으로 덮어 보라 소파·벽돌색을 날리므로
     * 채널별 가중치만 조정하는 recomb 을 씁니다.
     */
    .recomb([
      [1.035, 0, 0],
      [0, 1.0, 0],
      [0, 0, 0.945],
    ])
    // 어두운 쪽을 더 떨어뜨려 저조도 느낌을 만듭니다
    .gamma(1.06);

  // 3) 비네팅
  const mask = await vignette(slot.w, slot.h);
  const final = graded.composite([{ input: mask, blend: "multiply" }]);

  const outPath = join(root, slot.out);
  const isJpg = slot.out.endsWith(".jpg");
  const buf = await (isJpg
    ? final.jpeg({ quality: 86, mozjpeg: true })
    : final.webp({ quality: 84, effort: 6 })
  ).toBuffer();

  const kb = (buf.length / 1024).toFixed(0);
  console.log(
    `${slot.src} -> ${slot.out.padEnd(34)} ${slot.w}x${slot.h}  luma ${luma.toFixed(0)}→${target} (x${gain.toFixed(2)})  ${kb}KB`,
  );

  if (!dry) writeFileSync(outPath, buf);
}

console.log(dry ? "\n(dry run — 파일을 쓰지 않았습니다)" : "\n적용 완료");
