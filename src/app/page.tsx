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
import { keywords, site } from "@/lib/site";

/** 검색 결과에 영업정보가 노출되도록 하는 구조화 데이터. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BarOrPub",
  "@id": `${site.url}#business`,
  name: site.seoName,
  alternateName: ["해운대 고구려", "고구려 룸싸롱", "해운대 룸싸롱"],
  description: site.description,
  url: site.url,
  telephone: site.phone,
  image: `${site.url}/opengraph-image.jpg`,
  priceRange: "₩₩₩",
  currenciesAccepted: "KRW",
  keywords: [...keywords].join(", "),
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
    name: "전화 예약",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SmoothScroll />
      <EventPopup />
      <Header />
      <main>
        <Hero />
        <About />
        <Concept />
        <Reasons />
        <Services />
        <Notice />
        <Contact />
        <Location />
      </main>
      <Footer />
      <FloatingCta />
    </>
  );
}
