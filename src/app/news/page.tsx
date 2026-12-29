import type { Metadata } from "next";
import { BrandLogo } from "@/components/BrandLogo";
import { FloatingNav } from "@/components/FloatingNav";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { NewsExplorer } from "@/components/NewsExplorer";
import { ArrowLeftIcon } from "@/components/icons";
import { getSortedNews } from "@/data/news";
import { SITE_CONFIG } from "@/data/site";
import { withBasePath } from "@/lib/paths";

const pageUrl = `${SITE_CONFIG.domain}/news/`;

export const metadata: Metadata = {
  title: "اخبار تلویزیون و فناوری نمایشگر | معرفی مدل‌ها و بررسی فنی",
  description:
    "تازه‌ترین اخبار دنیای تلویزیون، معرفی مدل‌های جدید سامسونگ، ال‌جی، سونی و تی‌سی‌ال، تحلیل تکنولوژی پنل OLED و Mini-LED و نکات تخصصی نگهداری برد و بک‌لایت.",
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: pageUrl,
    siteName: "فیکس نوا | fixnova",
    title: "اخبار تلویزیون و فناوری نمایشگر | فیکس نوا",
    description:
      "جدیدترین خبرها و بررسی‌های فنی تلویزیون‌های OLED، Neo QLED و Mini-LED همراه با راهنمای فنی تیم ۱۷ ساله فیکس نوا.",
  },
};

export default function NewsIndexPage() {
  const items = getSortedNews();

  const structuredData = [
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
        {
          "@type": "ListItem",
          position: 2,
          name: "اخبار",
          item: pageUrl,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "اخبار تلویزیون و فناوری نمایشگر فیکس نوا",
      url: pageUrl,
      inLanguage: "fa-IR",
    },
  ];

  return (
    <>
      <JsonLd data={structuredData} />

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 pt-6 sm:px-6 sm:pt-8">
        <BrandLogo asHeadingLink compact />
        <a
          href={withBasePath("/")}
          className="glass-pill inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-[#F4F3F1] transition-colors hover:border-[#FFA069]/35 hover:text-[#FFB082]"
        >
          <span>صفحه اصلی</span>
          <ArrowLeftIcon className="h-3.5 w-3.5" />
        </a>
      </header>

      <FloatingNav initialActive="news" />

      <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 px-4 pb-20 pt-10 sm:px-6 sm:pt-14">
        <nav aria-label="مسیر صفحه" className="mb-5 text-xs text-[#9E9EA8]">
          <ol className="flex items-center gap-2">
            <li>
              <a href={withBasePath("/")} className="hover:text-[#F4F3F1]">
                فیکس نوا
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-[#FFA069]">اخبار</li>
          </ol>
        </nav>

        <section aria-labelledby="news-heading" className="mb-10 max-w-3xl">
          <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-medium text-[#FFA069]">
            مجله خبری و فنی نمایشگر
          </span>
          <h1
            id="news-heading"
            className="mt-4 text-3xl font-bold leading-snug tracking-tight text-[#F4F3F1] sm:text-4xl"
          >
            اخبار تلویزیون، مدل‌های جدید و فناوری پنل
          </h1>
          <p className="mt-3 text-sm leading-8 text-[#9E9EA8] sm:text-base">
            تازه‌ترین خبرها و بررسی‌های تخصصی درباره تلویزیون‌های روز دنیا، وضعیت تکنولوژی پنل و توصیه‌های فنی تیم فیکس نوا برای نگهداری بهتر دستگاه.
          </p>
        </section>

        <NewsExplorer items={items} />
      </main>

      <Footer />
    </>
  );
}
