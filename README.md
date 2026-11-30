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

## 문구 / 연락처 수정

`src/lib/site.ts` 한 파일만 고치면 헤더·히어로·푸터·메타데이터·JSON-LD에 모두 반영됩니다.

- `site` — 상호, 전화, 주소, 영업시간, 카카오톡 주소
- `nav` — 상단/푸터 메뉴
- `about` / `concepts` / `drinks` / `reasons` / `services` / `reviews` / `notices` — 각 섹션 카드
- `keywords` — 메타 키워드 및 푸터 키워드 목록

## 환경 변수

| 이름 | 용도 | 필수 |
| --- | --- | --- |
| `NEXT_PUBLIC_KAKAO_URL` | 카톡문의 버튼 링크 | 권장 |
| `NEXT_PUBLIC_SITE_URL` | canonical / OG / sitemap 기준 도메인 | 권장 |
| `INQUIRY_WEBHOOK_URL` | 문의 접수 시 슬랙·디스코드 알림 | 선택 |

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

이미지 슬롯은 `src/lib/images.ts` 한 곳에 정의되어 있습니다. **10장 모두 생성 완료**
상태이며(Codex CLI 세션에 `docs/image-prompts.md` 발주서를 넘겨 생성), 같은 파일명으로
덮어쓰면 코드 수정 없이 교체됩니다.

| 파일 | 용도 | 비율 |
| --- | --- | --- |
| `public/images/hero.webp` | 첫 화면 배경 | 16:9 |
| `public/images/about-space.webp` | 공간소개 | 4:5 |
| `public/images/room-{quiet,lively,business}.webp` | 컨셉 카드 3종 | 3:2 |
| `public/images/drinks.webp` | 주류안내 | 3:2 |
| `public/images/pickup.webp` | 픽업 배너 | 21:9 |
| `public/images/location.webp` | 오시는 길 | 4:3 |
| `src/app/opengraph-image.jpg` | 공유 카드 | 1200×630 |
| `src/app/icon.svg` | 파비콘 | 1:1 |

사람·글자·실제 주류 브랜드 라벨은 발주 단계에서 전역 금지 조건으로 제외했습니다.

```bash
npm run optimize-images   # 새로 받은 PNG -> WebP/JPG 변환 (원본 PNG 삭제)
npm run placeholders      # 슬롯을 다크 그라데이션 플레이스홀더로 채움 (없는 파일만)
```

재발주·부분 교체용 프롬프트 전문은 **[docs/image-prompts.md](docs/image-prompts.md)** 에 있습니다.

## 남은 작업

- [ ] 카카오맵 또는 네이버 지도 SDK 로 `Location.tsx` 지도 영역 교체
- [ ] 카카오톡 오픈채팅 실제 주소 입력 (`NEXT_PUBLIC_KAKAO_URL`)
