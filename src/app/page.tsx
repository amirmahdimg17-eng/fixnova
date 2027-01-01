import { BrandDock } from "@/components/BrandDock";
import { BrandLogo } from "@/components/BrandLogo";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FaultsSection } from "@/components/FaultsSection";
import { FloatingNav } from "@/components/FloatingNav";
import { Footer } from "@/components/Footer";
import { HeroCtas } from "@/components/HeroCtas";
import { JsonLd } from "@/components/JsonLd";
import { RepairFormSection } from "@/components/RepairFormSection";
import { ZonesSection } from "@/components/ZonesSection";
import {
  MapPinIcon,
  ShieldBanIcon,
  ShieldCheckIcon,
  WrenchIcon,
} from "@/components/icons";
import { BRANDS } from "@/data/brands";
import { HOME_FAQS } from "@/data/faqs";
import { SITE_CONFIG } from "@/data/site";

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_CONFIG.domain}/#website`,
    name: "فیکس نوا",
    alternateName: ["FixNova", "فیکس‌نوا", "fixnova.ir"],
    url: `${SITE_CONFIG.domain}/`,
    inLanguage: "fa-IR",
    publisher: {
      "@id": `${SITE_CONFIG.domain}/#localbusiness`,
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_CONFIG.domain}/#localbusiness`,
    name: "فیکس نوا",
    alternateName: [
      "FixNova",
      "fixnova",
      "فیکس نوا — تعمیرات تخصصی تلویزیون در محل تهران",
    ],
    description:
      "مرکز تخصصی تعمیر تلویزیون در محل در سراسر تهران با بیش از ۱۷ سال سابقه. تعمیر بک‌لایت، برد پاور، مین‌برد و تیکان سامسونگ، ال‌جی، سونی، ایکس‌ویژن و اسنوا بدون جابه‌جایی. تعمیر و تعویض پنل انجام نمی‌شود.",
    url: `${SITE_CONFIG.domain}/`,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_CONFIG.domain}/icon-512.png`,
      width: 512,
      height: 512,
    },
    image: `${SITE_CONFIG.domain}/icon-512.png`,
    telephone: SITE_CONFIG.phoneIntl,
    priceRange: "$$",
    areaServed: {
      "@type": "City",
      name: "تهران",
      sameAs: "https://fa.wikipedia.org/wiki/تهران",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "تهران",
      addressRegion: "تهران",
      addressCountry: "IR",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Saturday",
          "Sunday",
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
        ],
        opens: "08:00",
        closes: "22:00",
      },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: SITE_CONFIG.phoneIntl,
      contactType: "customer service",
      areaServed: "IR",
      availableLanguage: ["fa", "Persian"],
    },
    knowsAbout: [
      "تعمیر تلویزیون در محل",
      "تعمیر بک‌لایت تلویزیون",
      "تعمیر برد پاور تلویزیون",
      "تعمیر مین‌برد تلویزیون",
      "تعمیر برد تیکان تلویزیون",
      ...BRANDS.map((brand) => `تعمیر تلویزیون ${brand.nameFa}`),
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "تعمیر تلویزیون در محل تهران",
    serviceType: "تعمیر تلویزیون در محل",
    provider: {
      "@id": `${SITE_CONFIG.domain}/#localbusiness`,
    },
    areaServed: {
      "@type": "City",
      name: "تهران",
    },
    brand: BRANDS.map((brand) => ({
      "@type": "Brand",
      name: brand.nameEn,
      alternateName: brand.nameFa,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "خدمات تعمیر تخصصی تلویزیون فیکس نوا",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "تعمیر و تعویض بک‌لایت تلویزیون در محل" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "تعمیر برد پاور (تغذیه) تلویزیون" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "تعمیر مین‌برد (برد اصلی) تلویزیون" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "تعمیر برد تیکان (T-Con) تلویزیون" } },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "فیکس نوا",
        item: `${SITE_CONFIG.domain}/`,
      },
    ],
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={structuredData} />

      {/* Instant-paint top brand header (LCP = opacity: 1) */}
      <header id="top" className="mx-auto w-full max-w-6xl px-4 pt-7 text-center sm:px-6 sm:pt-10">
        <BrandLogo />
      </header>

      {/* Floating liquid glass navigation dock with gliding bubble + top pastel-orange LED */}
      <FloatingNav />

      <main id="main-content" className="flex-1">
        {/* Hero Section — Pure Server Component, zero initial opacity:0 animations */}
        <section
          id="home"
          aria-labelledby="hero-heading"
          className="mx-auto w-full max-w-5xl scroll-mt-28 px-4 pb-16 pt-12 text-center sm:px-6 sm:pb-24 sm:pt-16"
        >
          {/* Layout-stable Hero text block: prevents font swap from shifting HeroCtas vertically (CLS = 0) */}
          <div className="min-h-[256px] sm:min-h-[252px] md:min-h-[272px]">
            <div className="inline-flex min-h-[30px] items-center gap-2 rounded-full border border-[#FFA069]/25 bg-[#FFA069]/[0.08] px-4 py-1.5 text-xs font-medium text-[#FFB082]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFA069] shadow-[0_0_8px_#FFA069]" />
              <span>بیش از ۱۷ سال سابقه تخصصی • فقط شهر تهران</span>
            </div>

            <h1
              id="hero-heading"
              className="mx-auto mt-6 min-h-[84px] max-w-4xl text-3xl font-bold leading-[1.4] tracking-tight text-[#F4F3F1] sm:min-h-[100px] sm:text-4xl md:min-h-[130px] md:text-5xl md:leading-[1.35]"
            >
              تعمیرات تخصصی تلویزیون در محل{" "}
              <span className="text-[#FFA069]">در سراسر تهران</span>
            </h1>

            <p className="mx-auto mt-5 min-h-[96px] max-w-2xl text-sm leading-8 text-[#A6A6B2] sm:min-h-[64px] sm:text-base md:text-lg">
              تعمیر بک‌لایت، برد پاور، مین‌برد و برد تیکان انواع تلویزیون‌های سامسونگ، ال‌جی، سونی، ایکس‌ویژن و اسنوا{" "}
              <strong className="font-semibold text-[#F4F3F1]">
                بدون نیاز به جابه‌جایی دستگاه
              </strong>{" "}
              در منزل یا محل کار شما.
            </p>
          </div>

          <HeroCtas />

          {/* Subtle glass trust & boundary pills */}
          <ul
            aria-label="ویژگی‌ها و محدوده خدمات فیکس نوا"
            className="mx-auto mt-10 flex max-w-4xl flex-wrap items-center justify-center gap-2.5 sm:gap-3"
          >
            <li className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[#E6E5E3]">
              <WrenchIcon className="h-3.5 w-3.5 text-[#FFA069]" />
              <span>تعمیر در محل</span>
            </li>
            <li className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[#E6E5E3]">
              <MapPinIcon className="h-3.5 w-3.5 text-[#FFA069]" />
              <span>فقط تهران</span>
            </li>
            <li className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[#E6E5E3]">
              <ShieldCheckIcon className="h-3.5 w-3.5 text-[#FFA069]" />
              <span>ضمانت خدمات</span>
            </li>
            <li className="glass-pill inline-flex items-center gap-2 rounded-full border-[#FFA069]/25 bg-[#FFA069]/[0.07] px-4 py-2 text-xs font-medium text-[#FFB082]">
              <ShieldBanIcon className="h-3.5 w-3.5 text-[#FFA069]" />
              <span>عدم ارائه خدمات تعمیر/تعویض پنل</span>
            </li>
          </ul>
        </section>

        {/* Below-the-fold sections with content-visibility: auto & bidirectional ScrollReveal */}
        <BrandDock />
        <FaultsSection />
        <RepairFormSection />
        <ZonesSection />
        <FaqAccordion items={HOME_FAQS} />
      </main>

      <Footer />
    </>
  );
}
