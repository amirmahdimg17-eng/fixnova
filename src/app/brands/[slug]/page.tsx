import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BrandLogo } from "@/components/BrandLogo";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { RepairFormSection } from "@/components/RepairFormSection";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import {
  ArrowLeftIcon,
  BrandBadgeMark,
  CheckIcon,
  MapPinIcon,
  ShieldBanIcon,
  WrenchIcon,
} from "@/components/icons";
import { BRANDS, getBrandBySlug } from "@/data/brands";
import { SITE_CONFIG } from "@/data/site";
import { withBasePath } from "@/lib/paths";

export function generateStaticParams() {
  return BRANDS.map((brand) => ({
    slug: brand.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);
  if (!brand) {
    return {
      title: "برند یافت نشد",
    };
  }

  const canonical = `${SITE_CONFIG.domain}/brands/${brand.slug}`;

  return {
    title: brand.seoTitle,
    description: brand.seoDescription,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      locale: "fa_IR",
      url: canonical,
      title: brand.seoTitle,
      description: brand.seoDescription,
      siteName: "فیکس نوا | fixnova",
    },
  };
}

export default async function BrandPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);
  if (!brand) {
    notFound();
  }

  const pageUrl = `${SITE_CONFIG.domain}/brands/${brand.slug}`;
  const siblingBrands = BRANDS.filter((b) => b.slug !== brand.slug).slice(0, 6);

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `تعمیر تلویزیون ${brand.nameFa} در محل تهران`,
      serviceType: `تعمیر تخصصی تلویزیون ${brand.nameFa} (${brand.nameEn})`,
      description: brand.seoDescription,
      url: pageUrl,
      areaServed: {
        "@type": "City",
        name: "تهران",
      },
      provider: {
        "@type": "LocalBusiness",
        name: "فیکس نوا (fixnova)",
        telephone: SITE_CONFIG.phoneIntl,
        url: SITE_CONFIG.domain,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "فیکس نوا",
          item: SITE_CONFIG.domain,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: `تعمیر تلویزیون ${brand.nameFa}`,
          item: pageUrl,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: brand.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ];

  return (
    <>
      <JsonLd data={structuredData} />

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 pt-6 sm:px-6 sm:pt-8">
        <BrandLogo asHeadingLink compact />
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <ThemeSwitcher />
          <a
            href={withBasePath("/")}
            className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium text-[#F4F3F1] transition-colors hover:border-[#FFA069]/35 hover:text-[#FFB082] sm:px-4"
          >
            <span className="hidden sm:inline">بازگشت به صفحه اصلی</span>
            <span className="sm:hidden">خانه</span>
            <ArrowLeftIcon className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      <main id="main-content" className="flex-1">
        {/* Instant-paint Brand Hero */}
        <section className="mx-auto w-full max-w-5xl px-4 pb-12 pt-10 sm:px-6 sm:pt-14">
          <nav aria-label="مسیر صفحه" className="mb-6 text-xs text-[#9E9EA8]">
            <ol className="flex items-center gap-2">
              <li>
                <a href={withBasePath("/")} className="hover:text-[#F4F3F1]">
                  فیکس نوا
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-[#FFA069]">تعمیر تلویزیون {brand.nameFa}</li>
            </ol>
          </nav>

          <div className="glass-panel rounded-[28px] p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-4">
              <BrandBadgeMark slug={brand.slug} />
              <div>
                <span className="glass-pill inline-flex items-center rounded-full px-3 py-1 text-[11px] font-medium text-[#FFA069]">
                  <span dir="ltr" className="font-latin">
                    {brand.shortTag}
                  </span>
                </span>
              </div>
            </div>

            <h1 className="mt-5 text-2xl font-bold leading-snug text-[#F4F3F1] sm:text-4xl">
              تعمیر تخصصی تلویزیون{" "}
              <span className="text-[#FFA069]">{brand.nameFa}</span>{" "}
              <span dir="ltr" className="font-latin text-xl font-semibold text-[#9E9EA8] sm:text-2xl">
                ({brand.nameEn})
              </span>{" "}
              در محل تهران
            </h1>

            <p className="mt-4 max-w-3xl text-sm leading-8 text-[#A8A8B3] sm:text-base">
              {brand.summary}
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs text-[#E6E5E3]">
                <WrenchIcon className="h-3.5 w-3.5 text-[#FFA069]" />
                تعمیر در محل بدون جابه‌جایی
              </span>
              <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs text-[#E6E5E3]">
                <MapPinIcon className="h-3.5 w-3.5 text-[#FFA069]" />
                فقط محدوده شهر تهران
              </span>
              <span className="glass-pill inline-flex items-center gap-1.5 rounded-full border-[#FFA069]/25 bg-[#FFA069]/[0.07] px-3.5 py-1.5 text-xs text-[#FFB082]">
                <ShieldBanIcon className="h-3.5 w-3.5 text-[#FFA069]" />
                بدون تعمیر یا تعویض پنل
              </span>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#request-form"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#FFA069] px-6 py-3 text-sm font-bold text-[#121216] transition-transform hover:scale-[1.02] hover:bg-[#FFB082]"
              >
                <span>ثبت درخواست تعمیر {brand.nameFa}</span>
                <ArrowLeftIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Common Faults & Models */}
        <section className="cv-section mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <ScrollReveal>
              <div className="glass-card h-full rounded-3xl p-6">
                <h2 className="text-lg font-bold text-[#F4F3F1]">
                  ایرادهای رایج تلویزیون {brand.nameFa}
                </h2>
                <ul className="mt-4 space-y-3 text-sm leading-7 text-[#B6B6C2]">
                  {brand.commonFaults.map((fault) => (
                    <li key={fault} className="flex items-start gap-2.5">
                      <span className="mt-1.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFA069]/15 text-[#FFA069]">
                        <CheckIcon className="h-3 w-3" />
                      </span>
                      <span>{fault}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.06}>
              <div className="glass-card h-full rounded-3xl p-6">
                <h2 className="text-lg font-bold text-[#F4F3F1]">
                  نمونه مدل‌های پرتکرار {brand.nameFa}
                </h2>
                <p className="mt-2 text-xs leading-6 text-[#9E9EA8]">
                  پشتیبانی از تمامی سری‌های LED، Smart و 4K {brand.nameFa} (به‌جز خرابی پنل).
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {brand.commonModels.map((model) => (
                    <span
                      key={model}
                      dir="ltr"
                      className="font-latin glass-pill rounded-xl px-3 py-1.5 text-xs font-medium text-[#E8E7E5]"
                    >
                      {model}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Pre-selected Repair Form */}
        <RepairFormSection defaultBrand={brand.nameFa} />

        {/* Brand FAQ */}
        <FaqAccordion
          items={brand.faqs.map((f, i) => ({
            id: `${brand.slug}-faq-${i}`,
            question: f.question,
            answer: f.answer,
          }))}
          heading={`سوالات متداول درباره تعمیر تلویزیون ${brand.nameFa}`}
          subtitle={`پاسخ سوالات پرتکرار کاربران درباره خدمات ${brand.nameFa} در محل تهران.`}
        />

        {/* Related Brand Links */}
        <section className="cv-section mx-auto w-full max-w-5xl px-4 pb-16 sm:px-6">
          <div className="glass-panel rounded-3xl p-6">
            <h2 className="text-sm font-bold text-[#F4F3F1]">
              تعمیر سایر برندهای تلویزیون در تهران
            </h2>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {siblingBrands.map((b) => (
                <a
                  key={b.slug}
                  href={withBasePath(`/brands/${b.slug}/`)}
                  className="glass-pill inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium text-[#D6D6DF] transition-colors hover:border-[#FFA069]/35 hover:text-[#FFB082]"
                >
                  <span>تعمیر {b.nameFa}</span>
                  <span dir="ltr" className="font-latin text-[10px] text-[#7E7E8A]">
                    {b.nameEn}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
