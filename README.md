# hud — 해운대 고구려 랜딩 페이지

Next.js(App Router) + React + TypeScript + Tailwind CSS v4 로 만든 단일 페이지 랜딩 사이트.
Vercel 배포를 전제로 구성했습니다.

## 기술 스택

| 항목 | 버전 / 선택 |
| --- | --- |
| Next.js | 16 (App Router, Turbopack) |
| React | 19 |
| 언어 | TypeScript |
| 스타일 | Tailwind CSS v4 (`@theme` 토큰) |
| 폰트 | Noto Sans KR / Noto Serif KR (`next/font`) |
| 배포 | Vercel |

## 로컬 실행

```bash
npm install
cp .env.example .env.local   # 값 채우기
npm run dev                  # http://localhost:3000
```

```bash
npm run build   # 프로덕션 빌드
npm run start   # 빌드 결과 실행
npm run lint    # ESLint
```

## 폴더 구조

```
src/
  app/
    layout.tsx          # 메타데이터(SEO/OG), 폰트, 전역 스타일
    page.tsx            # 섹션 조립 + JSON-LD 구조화 데이터
    globals.css         # Tailwind 테마 토큰(색/폰트/애니메이션)
    sitemap.ts          # /sitemap.xml
    robots.ts           # /robots.txt
    api/inquiry/route.ts# 예약 문의 접수 API
  components/
    Header.tsx          # 고정 헤더 + 모바일 메뉴 (client)
    Hero.tsx            # 첫 화면
    About.tsx           # 공간소개
    Concept.tsx         # 자리에 맞춘 세팅
    Menu.tsx            # 주류안내
    Reasons.tsx         # 선택하는 이유
    Services.tsx        # 서비스
    Reviews.tsx         # 방문 후기
    Notice.tsx          # 공지사항
    Contact.tsx         # 문의 · 예약 (#contact)
    InquiryForm.tsx     # 문의 폼 (client)
    Location.tsx        # 오시는 길
    Footer.tsx          # 푸터
    FloatingCta.tsx     # 모바일 하단 고정 CTA
    Section.tsx / SectionHeading.tsx / Reveal.tsx  # 공통 UI
  lib/
    site.ts             # 모든 문구·연락처·메뉴 데이터 (단일 소스)
```

## 다국어 (ko / ja / zh)

| 언어 | URL | `<html lang>` |
| --- | --- | --- |
| 한국어 (기본) | `/` | `ko` |
| 日本語 | `/ja` | `ja` |
| 中文(简体) | `/zh` | `zh-Hans` |

- 문구는 `src/lib/i18n/ko.ts` · `ja.ts` · `zh.ts` 세 파일에 있습니다.
  `ko.ts` 가 기준이며 `Dictionary` 타입이 여기서 파생되므로, 키를 추가하면
  나머지 두 파일도 **타입 에러로 누락을 바로 알려줍니다.**
- 언어와 무관한 값(전화번호, 카카오톡 주소, 영업시간, 도메인)은 `src/lib/site.ts`.
- 페이지 본문은 `src/components/SitePage.tsx` 하나를 세 언어가 공유합니다.
- 언어별로 `canonical` + `hreflang`(ko / ja / zh-Hans / x-default)이 자동 출력되고,
  `sitemap.xml` 에도 세 URL 과 상호 alternate 가 들어갑니다.

언어를 추가하려면 `src/lib/i18n/` 에 사전 파일을 만들고 `index.ts` 의 `LOCALES` 에
코드를 넣으면 라우트·메타데이터·사이트맵·언어 전환 UI 가 함께 따라옵니다.

## 문구 / 연락처 수정

`src/lib/site.ts` 한 파일만 고치면 헤더·히어로·푸터·메타데이터·JSON-LD에 모두 반영됩니다.

- `src/lib/site.ts` — 전화번호, 카카오톡 주소, 영업시간, 도메인 (번역 불필요)
- `src/lib/i18n/<locale>.ts` — 그 외 모든 문구. 섹션별로 `hero` / `about` /
  `concept` / `reasons` / `services` / `notice` / `contact` / `location` /
  `footer` / `promo` 로 나뉘어 있습니다
- `meta.keywords` — 언어별 검색 키워드, `footer.footerKeywords` — 화면 노출용

## 환경 변수

| 이름 | 용도 | 필수 |
| --- | --- | --- |
| `NEXT_PUBLIC_KAKAO_URL` | 카톡문의 버튼 링크 | 권장 |
| `NEXT_PUBLIC_SITE_URL` | canonical / OG / sitemap 기준 도메인 | 권장 |
| `INQUIRY_WEBHOOK_URL` | 문의 접수 시 슬랙·디스코드 알림 | 선택 |
| `GA_MEASUREMENT_ID` | Google Analytics 4 측정 ID (`G-…`) | 권장 |
| `NAVER_ANALYTICS_ID` | 네이버 애널리틱스 ID | 선택 |

### 전환 측정

값을 넣으면 아래 네 가지가 GA4 이벤트로 기록됩니다. GA4 에서 같은 이름을
"주요 이벤트" 로 표시하면 전환으로 집계됩니다. **이름을 바꾸면 그동안 쌓인
기록과 끊기므로 바꾸지 마세요** (`src/lib/analytics.ts` 의 `CONVERSIONS`).

| 이벤트 | 언제 | 매개변수 `placement` |
| --- | --- | --- |
| `contact_call` | `tel:` 링크 클릭 | header / contact / floating / popup / footer |
| `contact_kakao` | 카카오톡 링크 클릭 | header / contact / floating / popup |
| `contact_sms` | `sms:` 링크 클릭 | contact |
| `qna_submit` | 게시판 글이 실제로 등록됨 | qna-form |

클릭은 컴포넌트마다 `onClick` 을 달지 않고 문서 전체에서 한 번에 받습니다
(`src/components/Analytics.tsx`). 전화번호 버튼이 다섯 군데에 있어서, 새로
하나 더 만들어도 기록이 빠지지 않게 하기 위해서입니다.

Vercel에서는 Project → Settings → Environment Variables 에 동일하게 등록합니다.

## 예약 문의 API

`POST /api/inquiry`

```json
{ "name": "홍길동", "phone": "010-0000-0000", "visitAt": "금요일 20시", "people": "4명", "memo": "픽업 요청" }
```

- 성함·연락처 필수, 각 필드 1000자로 자름
- 기본은 서버 로그 기록. `INQUIRY_WEBHOOK_URL` 설정 시 해당 주소로 전달
- 메일·알림톡 연동이 필요하면 `src/app/api/inquiry/route.ts` 의 webhook 블록을 교체

## Vercel 배포

1. GitHub 저장소 푸시 (`main`)
2. [vercel.com/new](https://vercel.com/new) → 저장소 Import
3. Framework: Next.js (자동 감지), Build Command / Output 기본값 유지
4. Environment Variables 등록 후 Deploy
5. Settings → Domains 에서 `www.xn--299akkm8y2iaow639b.kr` (고구려룸싸롱.kr) 연결 (DNS: `CNAME www → cname.vercel-dns.com`)

이후 `main` 브랜치 푸시마다 자동 배포됩니다.

## 이미지

이미지 슬롯은 `src/lib/images.ts` 한 곳에 정의되어 있습니다. 현재는 **실제 업장 사진**을
정리·보정해 넣은 상태입니다.

| 파일 | 용도 | 비율 | 출처 |
| --- | --- | --- | --- |
| `public/images/hero.webp` | 첫 화면 배경 | 16:9 | 실사 (룸 복도) |
| `public/images/about-space.webp` | 공간소개 | 4:5 | 실사 (진열장 복도) |
| `public/images/room-quiet.webp` | 컨셉 카드 1 | 3:2 | 실사 (보라 룸) |
| `public/images/room-lively.webp` | 컨셉 카드 2 | 3:2 | 실사 (대형 룸) |
| `public/images/room-business.webp` | 컨셉 카드 3 | 3:2 | 실사 (기둥 룸) |
| `public/images/location.webp` | 오시는 길 | 4:3 | 실사 (프런트) |
| `public/images/pickup.webp` | 픽업 배너 | 21:9 | 생성 이미지 |
| `src/app/opengraph-image.jpg` | 공유 카드 | 1200×630 | 실사 (로비) |
| `src/app/icon.svg` | 파비콘 | 1:1 | 직접 작성한 SVG |

### 사진 교체 절차

1. 원본 사진을 `.staging/src/NN.jpg` 로 둡니다 (`.staging` 은 커밋되지 않습니다).
2. `docs/image-prompts.md` 를 참고해 Codex 세션에서 정리합니다
   (생수병·쓰레기통·TV 화면·안내문 등 제거). 결과는 `.staging/out/NN.png`.
3. `npm run apply-photos` — 슬롯 비율로 크롭하고, 사진마다 제각각인 노출을
   공통 기준으로 맞춘 뒤 따뜻한 톤과 약한 비네팅을 적용해 WebP 로 저장합니다.
   매핑과 밝기 목표는 `scripts/apply-photos.mjs` 의 `MAP` 에 있습니다.
4. `npm run dev` 로 확인 후 커밋.

```bash
npm run apply-photos      # 보정 사진 -> 슬롯 적용
npm run optimize-images   # 외부에서 받은 PNG -> WebP/JPG 변환
npm run placeholders      # 슬롯을 플레이스홀더로 되돌리기 (없는 파일만)
```

## 남은 작업

- [ ] 카카오맵 또는 네이버 지도 SDK 로 `Location.tsx` 지도 영역 교체
- [ ] 카카오톡 오픈채팅 실제 주소 입력 (`NEXT_PUBLIC_KAKAO_URL`)
