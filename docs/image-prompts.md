# 이미지 발주서 (GPT 이미지 생성용)

사이트에 필요한 이미지 **10장**의 발주 명세입니다.

> **현재 상태: 10장 모두 생성 완료.** Codex CLI 세션(`codex exec`)에 이 발주서를 넘겨
> 내장 이미지 생성 도구로 뽑은 뒤 WebP/JPG로 변환해 적용했습니다.
> 이 문서는 **재발주·부분 교체용 원본 명세**로 유지합니다.

다시 뽑거나 일부만 교체할 때:

1. 새 GPT 세션을 열고 **§1 세션 킥오프 프롬프트**를 그대로 붙여넣습니다. (스타일 고정용 — 이미지 생성 안 함)
2. **§3 슬롯별 발주서**의 프롬프트를 하나씩 붙여넣어 생성합니다.
3. 결과물을 저장하고 변환합니다. (**§4 적용 방법**)

---

## §1. 세션 킥오프 프롬프트 (맨 처음 1회만)

```
You are my art director for a photo set. I will request images one at a time.
Lock the following style for EVERY image in this session and do not drift.

PROJECT
A premium private lounge in Haeundae Marine City, Busan, South Korea.
Mood: quiet luxury, end-of-day calm, discreet. Not flashy, not a nightclub.

STYLE LOCK
- Photorealistic interior/architectural photography. Full-frame camera, 35mm or 50mm
  prime lens, shallow depth of field, natural bokeh, fine film grain.
- Night scenes only. Low-key lighting, deep shadows, strong contrast.
- Palette: near-black charcoal (#07070A), muted plum-grey (#1D1A26), warm brass gold
  (#C9A35C) as the only accent, off-white cream (#F3ECE1) for highlights.
- Light sources inside the frame: warm tungsten, candle-like, concealed cove lighting.
  No cool blue/teal, no neon pink/purple, no RGB LED, no laser.
- Materials: smoked glass, dark walnut, brushed brass, deep velvet, honed marble.
- Composition: clean, symmetrical or strong one-point perspective, generous negative
  space. Editorial hotel-brochure quality.

HARD CONSTRAINTS (apply to every image)
- NO people, NO faces, NO hands, NO silhouettes of humans, NO mannequins.
- NO text, NO letters, NO numbers, NO logos, NO signage, NO watermark anywhere.
- NO readable or recognizable real liquor brand labels — bottles must be plain,
  unbranded, or label turned away from camera.
- NO cartoon, NO 3D render look, NO HDR over-processing, NO heavy vignette.
- Clean and empty: no clutter, no trash, no food scraps, no cigarettes.

OUTPUT
Reply "ready" now without generating anything. Then generate one image per request,
in the aspect ratio I specify, and nothing else.
```

---

## §2. 슬롯 요약

| # | 파일 | 용도 (컴포넌트) | 목표 비율 | 생성 비율 | 권장 크기 |
|---|---|---|---|---|---|
| 1 | `public/images/hero.webp` | 첫 화면 전체 배경 (`Hero`) | 16:9 | 3:2 → 크롭 | 2400×1350 |
| 2 | `public/images/about-space.webp` | 공간소개 세로 이미지 (`About`) | 4:5 | 2:3 → 크롭 | 1400×1750 |
| 3 | `public/images/room-quiet.webp` | 컨셉 카드 1 (`Concept`) | 3:2 | 3:2 | 1200×800 |
| 4 | `public/images/room-lively.webp` | 컨셉 카드 2 (`Concept`) | 3:2 | 3:2 | 1200×800 |
| 5 | `public/images/room-business.webp` | 컨셉 카드 3 (`Concept`) | 3:2 | 3:2 | 1200×800 |
| 6 | `public/images/drinks.webp` | 주류안내 (`Menu`) | 3:2 | 3:2 | 1600×1067 |
| 7 | `public/images/pickup.webp` | 픽업 배너 (`Services`) | 21:9 | 3:2 → 크롭 | 1600×900 |
| 8 | `public/images/location.webp` | 오시는 길 (`Location`) | 4:3 | 3:2 → 크롭 | 1600×1200 |
| 9 | `src/app/opengraph-image.jpg` | 카톡/SNS 공유 카드 | 1.91:1 | 3:2 → 크롭 | 1200×630 |
| 10 | `src/app/icon.svg` | 파비콘 / 앱 아이콘 | 1:1 | 1:1 | 512×512 |

> GPT 이미지 생성은 `1536×1024`(3:2 가로), `1024×1536`(2:3 세로), `1024×1024`(1:1)를 지원합니다.
> 목표 비율이 다르면 생성 후 크롭하세요. 모든 슬롯이 `object-cover`로 렌더되므로 **비율만 맞으면 픽셀 크기는 권장값과 달라도 됩니다.**

---

## §3. 슬롯별 발주서

### 1. `hero.webp` — 첫 화면 배경 (16:9)

> **중요:** 이 이미지 위에 큰 제목과 버튼이 올라갑니다. **왼쪽 아래 40% 영역은 어둡고 단순하게** 비워져 있어야 합니다.

```
Aspect ratio 3:2 (I will crop to 16:9).

Interior of a dark, empty premium lounge at night, shot from inside looking out
through a floor-to-ceiling window toward a distant high-rise city skyline across
dark water. The skyline is far away and softly out of focus — warm amber window
lights as creamy bokeh, no readable signs.

Foreground right: the edge of a deep velvet sofa and a honed marble side table with
a single empty crystal tumbler, caught in a thin sliver of warm brass light.
Left and bottom of the frame: deliberately dark, simple, uncluttered negative space —
smooth shadow falloff, nothing to read, no detail.

Low-key tungsten lighting, 35mm lens, f/1.8, shallow depth of field, fine film grain.
Near-black charcoal and muted plum-grey tones with a single warm brass-gold accent.
No people, no text, no logos, no brand labels, no neon.
```

---

### 2. `about-space.webp` — 공간소개 (4:5 세로)

> 하단 20%에 캡션 문구가 겹칩니다. 바닥 쪽은 어둡게.

```
Aspect ratio 2:3 (I will crop to 4:5).

Vertical interior photograph of an elegant empty private lounge at night.
Deep emerald-black velvet sofa curving along a dark walnut wall, a low honed marble
table in front of it, a single brass floor lamp casting a warm pool of light.
Concealed cove lighting traces the ceiling edge. Smoked glass partition on the right
reflects the warm light softly.

Composition: one-point perspective, the lamp glow as the focal point, upper area
falling into deep shadow, floor area dark and simple so a caption can sit on it.

Photorealistic, 35mm lens, f/2, shallow depth of field, fine grain, low-key lighting.
Near-black, plum-grey and warm brass-gold palette only.
No people, no text, no logos, no clutter.
```

---

### 3. `room-quiet.webp` — 컨셉: 조용한 자리 (3:2)

> 3·4·5번은 **같은 업장의 서로 다른 룸**으로 읽혀야 합니다. 마감재와 조명 색온도를 동일하게 유지하세요.

```
Aspect ratio 3:2.

A small, intimate empty private room in a premium lounge at night.
Two facing low velvet armchairs in deep charcoal, a round honed marble table between
them, one brass table lamp with a cream shade turned on at low brightness.
Dark walnut wall panelling with thin brass inlay lines. A single dried branch in a
tall ceramic vase in the corner.

Very quiet, hushed, minimal. Warm dim tungsten light, most of the room in soft shadow.
Photorealistic, 50mm lens, f/2, shallow depth of field, fine grain.
Near-black, plum-grey, warm brass-gold palette.
No people, no text, no logos, no bottles with labels.
```

---

### 4. `room-lively.webp` — 컨셉: 활기찬 자리 (3:2)

```
Aspect ratio 3:2.

A larger empty private room in the same premium lounge at night, set up for a group.
A long curved velvet banquette wrapping a wide dark marble table, six empty crystal
glasses arranged neatly, a brass ice bucket, an unbranded plain dark glass bottle.
Concealed warm cove lighting along the ceiling, slightly brighter and more open than
the intimate room, with a faint warm glow spilling from a corner.

Energetic but still refined and tidy — nothing is being used yet, the room is ready.
Photorealistic, 35mm lens, f/2.2, shallow depth of field, fine grain, low-key warm light.
Same dark walnut, brass and velvet materials as the other rooms.
No people, no text, no logos, no readable labels, no neon, no disco lights.
```

---

### 5. `room-business.webp` — 컨셉: 접대 자리 (3:2)

```
Aspect ratio 3:2.

A formal empty private room in the same premium lounge at night, arranged for a
business dinner. A rectangular dark walnut table with a honed marble top, four
straight-backed velvet chairs placed with precise symmetry, four empty crystal
tumblers evenly spaced, folded cream linen napkins.

Composition: strictly symmetrical, centered, calm and composed. A single long brass
pendant light above the table casting an even warm pool. Smoked glass door closed in
the background for privacy.

Photorealistic, 35mm lens, f/2.8, fine grain, low-key warm tungsten lighting.
Near-black, plum-grey, warm brass-gold palette. Same materials as the other rooms.
No people, no text, no logos, no readable labels, no paperwork.
```

---

### 6. `drinks.webp` — 주류안내 (3:2)

> 실제 브랜드(발렌타인·조니워커 등)를 그려 넣으면 상표권 문제가 생깁니다. **무지(無地) 병**으로 발주합니다.

```
Aspect ratio 3:2.

Still-life product photograph on a honed black marble table at night.
Three tall unbranded whisky bottles in amber and smoked dark glass — completely plain,
no labels, no embossing, no text of any kind — standing in a row slightly offset.
In front of them: two heavy crystal tumblers holding a large clear ice sphere each,
amber liquid catching a warm rim light, and a small brass tray.

Lighting: single warm brass key light from the upper right creating long soft shadows
and bright specular highlights on the glass and ice. Background fades into near-black.
Photorealistic, 85mm macro lens, f/2.8, shallow depth of field, crisp glass highlights,
fine grain.
No people, no text, no letters, no logos, no labels whatsoever.
```

---

### 7. `pickup.webp` — 픽업 배너 (21:9)

> 왼쪽 절반에 흰 글씨와 버튼이 올라갑니다. **왼쪽은 어둡게, 피사체는 오른쪽**으로 배치하세요.

```
Aspect ratio 3:2 (I will crop to a wide 21:9 banner).

Night street photograph: a glossy black luxury sedan parked at the curb in front of a
modern high-rise residential tower, seen from a low three-quarter rear angle.
The car sits on the RIGHT side of the frame. The LEFT half of the frame is an empty
dark wet asphalt road and shadow — simple, uncluttered negative space with no detail.

Wet pavement reflecting warm amber streetlight. Distant tower windows glowing warm,
softly out of focus. Rain has just stopped.
Photorealistic, 35mm lens, f/2, shallow depth of field, fine grain, low-key night
lighting, warm amber and near-black palette.
No people, no visible license plate, no car brand badge or emblem, no text, no logos,
no neon signage.
```

---

### 8. `location.webp` — 오시는 길 (4:3)

> 하단에 상호·주소가 겹칩니다. 아래쪽은 어둡게.

```
Aspect ratio 3:2 (I will crop to 4:3).

Night exterior photograph of a discreet premium lounge entrance at the base of a
modern high-rise in a seaside city district. A short flight of dark stone steps leads
down to a smoked glass door framed in brushed brass, lit by two small warm wall
sconces. Polished dark stone cladding, a brass handrail, a single tall planter.

Background: the high-rise rising out of frame, distant warm window lights and the
faint glow of a waterfront boulevard, softly out of focus.
Bottom of the frame: dark steps and shadow, simple and uncluttered, so text can sit
on it.

Photorealistic, 28mm lens, f/2.2, fine grain, low-key warm lighting, near-black and
warm brass-gold palette.
No people, no text, no letters, no signage, no logos, no house numbers.
```

---

### 9. `opengraph-image.jpg` — 공유 카드 (1200×630)

> 카카오톡·문자로 링크를 보낼 때 뜨는 썸네일입니다. 작게 표시되므로 **단순하고 대비가 강해야** 합니다.

```
Aspect ratio 3:2 (I will crop to 1200x630).

A simple, bold, graphic night image for a link preview card.
Centered: a single heavy crystal whisky tumbler with one clear ice sphere and amber
liquid, standing on a honed black marble surface, lit by one dramatic warm brass side
light. Everything else falls into near-black.

Very high contrast, very simple, strong central subject, large empty dark areas around
it, readable even at thumbnail size.
Photorealistic, 85mm lens, f/2.8, fine grain.
Near-black background with a single warm brass-gold accent.
No people, no text, no letters, no logos, no labels.
```

---

### 10. `icon.svg` — 파비콘 (1:1, 512×512)

> 브라우저 탭에 16px로 표시됩니다. 사진은 쓰지 않고 **단순 엠블럼**으로 발주합니다.

```
Aspect ratio 1:1.

A minimal flat vector-style emblem for a favicon, centered on a solid near-black
(#07070A) square background.

The emblem: a slim brass-gold (#C9A35C) diamond/rhombus outline, 2px-weight line,
with a small solid brass-gold diamond at its exact center. Perfectly symmetrical,
geometric, crisp edges, generous margin around it.

Completely flat — no gradient, no shadow, no texture, no 3D, no bevel, no photo.
Extremely simple and legible when scaled down to 16x16 pixels.
No text, no letters, no numbers.
```

---

## §4. 적용 방법

생성된 원본은 PNG이고, 저장소에는 **WebP**(사진) / **JPG**(공유 카드) / **SVG**(파비콘)로 들어갑니다.

```bash
# 1) 받은 PNG 원본을 슬롯 이름 그대로 저장
#    public/images/hero.png, about-space.png, room-*.png, drinks.png, pickup.png, location.png
#    src/app/opengraph-image.png

# 2) 배포용 포맷으로 변환 (PNG -> WebP/JPG, 원본 PNG는 삭제됨)
npm run optimize-images

# 3) 확인
npm run dev        # http://localhost:3000

# 4) 커밋
git add public/images src/app/icon.svg src/app/opengraph-image.jpg
git commit -m "feat: 이미지 교체"
```

파비콘(`src/app/icon.svg`)은 래스터 대신 직접 작성한 SVG입니다. 16px에서도 또렷하고
용량이 327바이트라 생성 이미지를 쓸 이유가 없습니다. 디자인을 바꾸려면 §3-10 프롬프트로
시안을 뽑은 뒤 SVG로 옮기세요.

### 참고

- **파일명과 비율만 지키면 코드 수정이 전혀 필요 없습니다.** 슬롯 정의는 `src/lib/images.ts` 한 곳에 있습니다.
- **변환은 필수에 가깝습니다.** 생성 PNG 원본 10장이 24.5MB였고, WebP/JPG 변환 후 723KB가 되었습니다(-97%). 화질 차이는 육안으로 구분되지 않습니다.
- 슬롯을 비워두고 레이아웃만 보고 싶으면 `npm run placeholders` (없는 파일만 생성) 또는 `node scripts/make-placeholders.mjs --force` (전부 플레이스홀더로 되돌리기). 매니페스트의 확장자를 따라 WebP/JPG/PNG로 씁니다.
- 이미지에 **글자를 넣지 않는** 이유: 모든 문구는 HTML 텍스트로 올라가므로 SEO·반응형·접근성에 유리하고, 생성 이미지의 글자는 거의 항상 깨집니다.
- **사람을 넣지 않는** 이유: 실존 인물로 오인될 소지와 초상권 문제가 있고, AI 생성 인물은 확대 시 이질감이 큽니다. 공간·분위기만으로 컨셉을 전달하는 편이 결과적으로 더 고급스럽게 읽힙니다.
