import About from "@/components/About";
import Concept from "@/components/Concept";
import Contact from "@/components/Contact";
import EventPopup from "@/components/EventPopup";
import FloatingCta from "@/components/FloatingCta";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Location from "@/components/Location";
import Notice from "@/components/Notice";
import Reasons from "@/components/Reasons";
import Services from "@/components/Services";
import SmoothScroll from "@/components/SmoothScroll";
import { localeUrl, type Dictionary, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

/**
 * 검색 결과용 구조화 데이터.
 *
 * WebSite 를 함께 넣는 이유: 구글이 결과 상단에 표시하는 "사이트 이름"을
 * 도메인 대신 상호로 잡아주기 위함입니다. 넣지 않으면 주소가 그대로 노출됩니다.
 */
/** 연중무휴 — 영업시간과 응대 시간 두 곳이 같은 값을 보게 합니다. */
const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

/** 국가번호를 붙인 표기. 010-9360-9911 → +82-10-9360-9911 */
const intlPhone = `+82-${site.phone.replace(/^0/, "")}`;

function buildJsonLd(d: Dictionary) {
  const url = localeUrl(d.locale as Locale);
  const business = {
    "@type": "BarOrPub",
    "@id": `${site.url}#business`,
    name: d.brand.seoName,
    /**
     * 별칭 — 띄어쓰기를 뗀 표기와 "룸살롱" 같은 다른 적기를 담습니다.
     * 검색어 상위 세 개를 그대로 넣고 있었는데, 거기에는 "해운대 룸싸롱"
     * 처럼 이 업장의 이름이 아닌 업종 일반어가 섞입니다.
     */
    alternateName: [d.brand.name, ...d.brand.aka],
    description: d.meta.description,
    url,
    inLanguage: d.htmlLang,
    // 구조화 데이터에는 국가번호를 붙인 표기를 넣습니다. 화면에 보이는
    // 번호는 그대로 010-… 입니다.
    telephone: intlPhone,
    /**
     * 업체 사진 — 16:9 / 4:3 / 1:1 세 가지를 줍니다.
     *
     * 구글은 결과 자리 모양에 맞는 비율을 골라 씁니다. 한 장만 주면
     * 맞지 않는 자리에서는 잘라 쓰거나 아예 안 씁니다.
     */
    image: [
      `${site.url}/photo-16x9.jpg`,
      `${site.url}/photo-4x3.jpg`,
      `${site.url}/photo-1x1.jpg`,
    ],
    /** 상호 표시용 정사각 마크. 사진과 역할이 다릅니다. */
    logo: {
      "@type": "ImageObject",
      url: `${site.url}/logo-512.png`,
      width: 512,
      height: 512,
    },
    priceRange: "₩₩₩",
    currenciesAccepted: "KRW",
    keywords: d.meta.keywords.join(", "),
    /**
     * 좌표 — OpenStreetMap 지오코딩으로 확인한 건물 위치입니다.
     * 지역 검색과 지도 결과에서 업체를 정확히 묶어줍니다.
     */
    geo: {
      "@type": "GeoCoordinates",
      latitude: 35.1560147,
      longitude: 129.1470989,
    },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`,
    sameAs: [site.kakaoUrl],
    address: {
      "@type": "PostalAddress",
      streetAddress: "마린시티1로 137",
      addressLocality: "해운대구",
      postalCode: "48118",
      addressRegion: "부산광역시",
      addressCountry: "KR",
    },
    /**
     * 픽업이 닿는 범위. 일본어·중국어 페이지에서도 한국어 지명이
     * 나가고 있어 사전의 표기를 쓰도록 바꿨습니다.
     */
    areaServed: [
      { "@type": "City", name: d.location.areaServed.city },
      { "@type": "AdministrativeArea", name: d.location.areaServed.district },
    ],
    /**
     * 연락 수단. 전화 한 통이 예약 경로의 전부라 그 사실을 그대로
     * 적습니다. 응대 시간은 영업시간과 같습니다.
     */
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "reservations",
      telephone: intlPhone,
      availableLanguage: ["ko", "ja", "zh"],
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: DAYS,
        opens: "18:00",
        closes: "05:00",
      },
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: DAYS,
      opens: "18:00",
      closes: "05:00",
    },
    potentialAction: {
      "@type": "ReserveAction",
      target: site.phoneHref,
      name: d.hero.ctaCall,
    },
  };

  const website = {
    "@type": "WebSite",
    "@id": `${site.url}#website`,
    name: d.brand.seoName,
    alternateName: d.brand.name,
    url,
    inLanguage: d.htmlLang,
    publisher: { "@id": `${site.url}#business` },
  };

  return { "@context": "https://schema.org", "@graph": [website, business] };
}

export default function SitePage({ d }: { d: Dictionary }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(d)) }}
      />
      <SmoothScroll />
      <EventPopup d={d} />
      <Header d={d} />
      <main>
        <Hero d={d} />
        <About d={d} />
        <Concept d={d} />
        <Reasons d={d} />
        <Services d={d} />
        <Notice d={d} />
        <Contact d={d} />
        <Location d={d} />
      </main>
      <Footer d={d} />
      <FloatingCta d={d} />
    </>
  );
}
