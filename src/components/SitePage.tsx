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
function buildJsonLd(d: Dictionary) {
  const url = localeUrl(d.locale as Locale);
  const business = {"@type": "BarOrPub","@id": `${site.url}#business`,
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
    telephone: site.phone,
    image: `${site.url}/opengraph-image.jpg`,
    priceRange: "₩₩₩",
    currenciesAccepted: "KRW",
    keywords: d.meta.keywords.join(", "),
    /**
     * 좌표 — OpenStreetMap 지오코딩으로 확인한 건물 위치입니다.
     * 지역 검색과 지도 결과에서 업체를 정확히 묶어줍니다.
     */
    geo: {"@type": "GeoCoordinates",
      latitude: 35.1565834,
      longitude: 129.1469425,
    },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`,
    sameAs: [site.kakaoUrl],
    address: {"@type": "PostalAddress",
      streetAddress: "마린시티3로 23, 벽산e오렌지프라자 B1",
      addressLocality: "해운대구",
      addressRegion: "부산광역시",
      addressCountry: "KR",
    },
    areaServed: [
      { "@type": "City", name: "부산광역시" },
      { "@type": "AdministrativeArea", name: "해운대구" },
    ],
    openingHoursSpecification: {"@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday",
      ],
      opens: "18:00",
      closes: "05:00",
    },
    potentialAction: {"@type": "ReserveAction",
      target: site.phoneHref,
      name: d.hero.ctaCall,
    },
  };

  const website = {"@type": "WebSite","@id": `${site.url}#website`,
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
