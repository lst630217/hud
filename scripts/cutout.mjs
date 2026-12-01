/**
 * 흰 배경 인물 사진에서 배경을 잘라내 투명 PNG/WebP 로 만듭니다.
 *
 *   node scripts/cutout.mjs <입력> <출력> [--height 1600] [--threshold 232]
 *   node scripts/cutout.mjs <입력> <출력> --green          (그린스크린 원본)
 *
 * 단순히 "밝은 픽셀 = 배경" 으로 지우면 흰 옷과 피부 하이라이트까지 뚫립니다.
 * 그래서 두 단계로 처리합니다.
 *  1) 테두리에서 시작하는 플러드필 — 바깥과 이어진 밝은 영역만 배경으로 봅니다.
 *  2) 남은 전경 중 가장 큰 연결 영역만 유지 — 접시·의자 같은 떠 있는 잔상 제거.
 * 마지막으로 경계를 1px 깎고 흐려서 흰 테두리(halo)를 없앱니다.
 */

import { writeFileSync } from "node:fs";
import sharp from "sharp";

const [, , input, output, ...rest] = process.argv;
if (!input || !output) {
  console.error("사용법: node scripts/cutout.mjs <입력> <출력> [--height N] [--threshold N]");
  process.exit(1);
}

const arg = (name, fallback) => {
  const i = rest.indexOf(`--${name}`);
  return i >= 0 ? Number(rest[i + 1]) : fallback;
};

const MAX_HEIGHT = arg("height", 1600);
/**
 * 그린스크린 모드.
 * 밝기가 아니라 "초록기"로 배경을 가르므로 흰 옷이 안전하고,
 * 경계를 0~255 사이 반투명으로 만들 수 있어 머리카락이 살아납니다.
 */
const GREEN = rest.includes("--green");
/** 초록기가 이 값 이하면 완전한 전경 */
const G_LOW = arg("glow", 18);
/** 초록기가 이 값 이상이면 완전한 배경 */
const G_HIGH = arg("ghigh", 78);
/** 이 값 이상으로 밝고 색이 거의 없으면 배경 후보 */
const BRIGHT = arg("threshold", 232);
/** 채널 간 편차가 이보다 크면 유채색이므로 배경이 아님 */
const NEUTRAL = 22;

const src = sharp(input).ensureAlpha();
const { data, info } = await src
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width: W, height: H, channels: C } = info;
const N = W * H;

const isBright = (i) => {
  const o = i * C;
  const r = data[o];
  const g = data[o + 1];
  const b = data[o + 2];
  if (r < BRIGHT || g < BRIGHT || b < BRIGHT) return false;
  return Math.max(r, g, b) - Math.min(r, g, b) <= NEUTRAL;
};

/** 초록기 — G 가 R·B 보다 얼마나 더 강한가 */
const greenness = (i) => {
  const o = i * C;
  return data[o + 1] - Math.max(data[o], data[o + 2]);
};

/** 반투명 경계를 살린 소프트 알파 (그린스크린 전용) */
function softAlphaFromGreen() {
  const a = Buffer.alloc(N);
  const span = Math.max(1, G_HIGH - G_LOW);
  for (let i = 0; i < N; i++) {
    const g = greenness(i);
    if (g <= G_LOW) a[i] = 255;
    else if (g >= G_HIGH) a[i] = 0;
    else a[i] = Math.round(255 * (1 - (g - G_LOW) / span));
  }
  return a;
}

// ---- 1) 테두리에서 플러드필 ----
const softAlpha = GREEN ? softAlphaFromGreen() : null;

const bg = new Uint8Array(N);
if (GREEN) {
  // 그린스크린은 플러드필이 필요 없습니다. 초록기만으로 배경이 갈립니다.
  for (let i = 0; i < N; i++) bg[i] = softAlpha[i] < 128 ? 1 : 0;
}
const stack = [];
const push = (i) => {
  if (!bg[i] && isBright(i)) {
    bg[i] = 1;
    stack.push(i);
  }
};

if (!GREEN) {
  for (let x = 0; x < W; x++) {
    push(x);
    push((H - 1) * W + x);
  }
  for (let y = 0; y < H; y++) {
    push(y * W);
    push(y * W + W - 1);
  }
}

while (stack.length) {
  const i = stack.pop();
  const x = i % W;
  const y = (i - x) / W;
  if (x > 0) push(i - 1);
  if (x < W - 1) push(i + 1);
  if (y > 0) push(i - W);
  if (y < H - 1) push(i + W);
}

// ---- 2) 가장 큰 전경 연결 영역만 유지 ----
const label = new Int32Array(N).fill(-1);
let best = -1;
let bestSize = 0;
let current = 0;

for (let start = 0; start < N; start++) {
  if (bg[start] || label[start] !== -1) continue;

  let size = 0;
  const queue = [start];
  label[start] = current;

  while (queue.length) {
    const i = queue.pop();
    size++;
    const x = i % W;
    const y = (i - x) / W;
    const neighbours = [];
    if (x > 0) neighbours.push(i - 1);
    if (x < W - 1) neighbours.push(i + 1);
    if (y > 0) neighbours.push(i - W);
    if (y < H - 1) neighbours.push(i + W);
    for (const n of neighbours) {
      if (!bg[n] && label[n] === -1) {
        label[n] = current;
        queue.push(n);
      }
    }
  }

  if (size > bestSize) {
    bestSize = size;
    best = current;
  }
  current++;
}

// ---- 3) 마스크 생성 + 경계 1px 침식 ----
const mask = Buffer.alloc(N);
for (let i = 0; i < N; i++) mask[i] = label[i] === best ? 255 : 0;

if (GREEN) {
  // 주 피사체 영역을 조금 넓혀(3px) 반투명 머리카락이 잘리지 않게 합니다.
  const grown = Buffer.from(mask);
  for (let pass = 0; pass < 3; pass++) {
    const prev = Buffer.from(grown);
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const i = y * W + x;
        if (prev[i]) continue;
        if (
          (x > 0 && prev[i - 1]) ||
          (x < W - 1 && prev[i + 1]) ||
          (y > 0 && prev[i - W]) ||
          (y < H - 1 && prev[i + W])
        ) {
          grown[i] = 255;
        }
      }
    }
  }
  for (let i = 0; i < N; i++) if (!grown[i]) softAlpha[i] = 0;
}

const eroded = Buffer.from(mask);
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const i = y * W + x;
    if (!mask[i]) continue;
    const edge =
      (x > 0 && !mask[i - 1]) ||
      (x < W - 1 && !mask[i + 1]) ||
      (y > 0 && !mask[i - W]) ||
      (y < H - 1 && !mask[i + W]);
    if (edge) eroded[i] = 0;
  }
}

// 경계를 살짝 흐려 계단 현상을 없앱니다.
// 그린스크린은 이미 반투명 경계를 갖고 있어 침식·블러를 생략합니다.
// blur() 가 채널 수를 바꿔서 돌려주는 경우가 있어 결과 채널을 확인하고 1채널로 되돌립니다.
const blurred = await sharp(GREEN ? softAlpha : eroded, {
  raw: { width: W, height: H, channels: 1 },
})
  .blur(GREEN ? 0.4 : 1.1)
  .toColourspace("b-w")
  .raw()
  .toBuffer({ resolveWithObject: true });

const bc = blurred.info.channels;
const alpha =
  bc === 1
    ? blurred.data
    : Buffer.from({ length: N }, (_, i) => blurred.data[i * bc]);
if (bc !== 1) console.log(`(blur 출력이 ${bc}채널이라 첫 채널만 사용)`);

// ---- 4) 잘라낼 영역 계산 ----
let minX = W;
let minY = H;
let maxX = -1;
let maxY = -1;
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    if (alpha[y * W + x] > 8) {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }
}

if (maxX < 0) {
  console.error("전경을 찾지 못했습니다. --threshold 값을 낮춰 보세요.");
  process.exit(1);
}

const box = {
  left: minX,
  top: minY,
  width: maxX - minX + 1,
  height: maxY - minY + 1,
};

const rgb = await sharp(input).removeAlpha().raw().toBuffer();
const rgba = Buffer.alloc(N * 4);
for (let i = 0; i < N; i++) {
  let r = rgb[i * 3];
  let g = rgb[i * 3 + 1];
  const b = rgb[i * 3 + 2];

  if (GREEN) {
    /**
     * 디스필 — 피사체 경계에 남는 초록 반사를 걷어냅니다.
     * 이 처리를 빼면 어두운 배경 위에서 머리카락 테두리가 형광 초록으로 뜹니다.
     */
    const limit = Math.max(r, b);
    if (g > limit) g = limit + (g - limit) * 0.1;
    // 초록을 깎은 만큼 전체가 탁해 보이지 않도록 아주 살짝 보정
    r = Math.min(255, r + (rgb[i * 3 + 1] - g) * 0.08);
  }

  rgba[i * 4] = r;
  rgba[i * 4 + 1] = g;
  rgba[i * 4 + 2] = b;
  rgba[i * 4 + 3] = alpha[i];
}

const out = await sharp(rgba, { raw: { width: W, height: H, channels: 4 } })
  .extract(box)
  .resize({ height: MAX_HEIGHT, fit: "inside", withoutEnlargement: true })
  .webp({ quality: 88, alphaQuality: 90, effort: 6 })
  .toBuffer();

writeFileSync(output, out);

const meta = await sharp(out).metadata();
const kept = ((bestSize / N) * 100).toFixed(1);
console.log(
  `${input} -> ${output}  ${meta.width}x${meta.height}  전경 ${kept}%  ${(out.length / 1024).toFixed(0)}KB`,
);
