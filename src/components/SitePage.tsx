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

/** 검색 결과에 영업정보가 노출되도록 하는 구조화 데이터. */
function buildJsonLd(d: Dictionary) {
  const url = localeUrl(d.locale as Locale);
  return {
    "@context": "https://schema.org",
    "@type": "BarOrPub",
    "@id": `${site.url}#business`,
    name: d.brand.seoName,
    alternateName: [d.brand.name, ...d.meta.keywords.slice(0, 3)],
    description: d.meta.description,
    url,
    inLanguage: d.htmlLang,
    telephone: site.phone,
    image: `${site.url}/opengraph-image.jpg`,
    priceRange: "₩₩₩",
    currenciesAccepted: "KRW",
    keywords: d.meta.keywords.join(", "),
    address: {
      "@type": "PostalAddress",
      addressLocality: "해운대구",
      addressRegion: "부산광역시",
      addressCountry: "KR",
    },
    areaServed: [
      { "@type": "City", name: "부산광역시" },
      { "@type": "AdministrativeArea", name: "해운대구" },
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "18:00",
      closes: "05:00",
    },
    potentialAction: {
      "@type": "ReserveAction",
      target: site.phoneHref,
      name: d.hero.ctaCall,
    },
  };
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
