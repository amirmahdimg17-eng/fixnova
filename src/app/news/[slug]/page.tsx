import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BrandLogo } from "@/components/BrandLogo";
import { FloatingNav } from "@/components/FloatingNav";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { ArrowLeftIcon, ClockIcon, WrenchIcon } from "@/components/icons";
import { getBrandBySlug } from "@/data/brands";
import { NEWS_ITEMS, getNewsBySlug } from "@/data/news";
import { SITE_CONFIG } from "@/data/site";
import { withBasePath } from "@/lib/paths";

export function generateStaticParams() {
  return NEWS_ITEMS.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getNewsBySlug(slug);
  if (!item) {
    return { title: "خبر یافت نشد" };
  }

  const canonical = `${SITE_CONFIG.domain}/news/${item.slug}/`;

  return {
    title: item.title,
    description: item.summary,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "article",
      locale: "fa_IR",
      url: canonical,
      publishedTime: item.publishedAt,
      title: item.title,
      description: item.summary,
      siteName: "فیکس نوا | fixnova",
      images: [
        {
          url: item.image ?? "/icon-1024.png",
          width: 1024,
          height: 1024,
          alt: item.imageAlt,
        },
      ],
    },
  };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getNewsBySlug(slug);
  if (!item) {
    notFound();
  }

  const pageUrl = `${SITE_CONFIG.domain}/news/${item.slug}/`;
  const relatedBrand = item.relatedBrandSlug
    ? getBrandBySlug(item.relatedBrandSlug)
    : undefined;
  const otherNews = NEWS_ITEMS.filter((n) => n.slug !== item.slug).slice(0, 3);

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "NewsArticle",
      headline: item.title,
      description: item.summary,
      datePublished: item.publishedAt,
      dateModified: item.publishedAt,
      inLanguage: "fa-IR",
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": pageUrl,
      },
      author: {
        "@type": "Organization",
        name: "فیکس نوا (fixnova)",
        url: `${SITE_CONFIG.domain}/`,
      },
      publisher: {
        "@type": "Organization",
        name: "فیکس نوا (fixnova)",
        logo: {
          "@type": "ImageObject",
          url: `${SITE_CONFIG.domain}/icon-1024.png`,
        },
      },
      image: `${SITE_CONFIG.domain}${item.image ?? "/icon-1024.png"}`,
      keywords: item.tags.join(", "),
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
        {
          "@type": "ListItem",
          position: 2,
          name: "اخبار",
          item: `${SITE_CONFIG.domain}/news/`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: item.title,
          item: pageUrl,
        },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={structuredData} />

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 pt-6 sm:px-6 sm:pt-8">
        <BrandLogo asHeadingLink compact />
        <a
          href={withBasePath("/news/")}
          className="glass-pill inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-[#F4F3F1] transition-colors hover:border-[#FFA069]/35 hover:text-[#FFB082]"
        >
          <span>بازگشت به اخبار</span>
          <ArrowLeftIcon className="h-3.5 w-3.5" />
        </a>
      </header>

      <FloatingNav initialActive="news" />

      <main id="main-content" className="mx-auto w-full max-w-4xl flex-1 px-4 pb-20 pt-10 sm:px-6 sm:pt-14">
        <nav aria-label="مسیر صفحه" className="mb-6 text-xs text-[#9E9EA8]">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <a href={withBasePath("/")} className="hover:text-[#F4F3F1]">
                فیکس نوا
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <a href={withBasePath("/news/")} className="hover:text-[#F4F3F1]">
                اخبار
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-[#FFA069] truncate max-w-[220px] sm:max-w-none">
              {item.brand}
            </li>
          </ol>
        </nav>

        <article className="glass-panel rounded-[28px] p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="rounded-full border border-[#FFA069]/35 bg-[#FFA069]/14 px-3 py-1 font-semibold text-[#FFB082]">
              {item.category}
            </span>
            <span className="glass-pill rounded-full px-3 py-1 font-medium text-[#F4F3F1]">
              {item.brand}
            </span>
            <span className="text-[#9E9EA8]">{item.persianDate}</span>
            <span className="inline-flex items-center gap-1 text-[#7E7E8A]">
              <ClockIcon className="h-3.5 w-3.5 text-[#FFA069]" />
              {item.readingTime}
            </span>
          </div>

          <h1 className="mt-5 text-2xl font-bold leading-[1.45] text-[#F4F3F1] sm:text-3xl md:text-4xl">
            {item.title}
          </h1>

          <p className="mt-4 text-sm leading-8 text-[#A8A8B3] sm:text-base">
            {item.summary}
          </p>

          {/* Structured body sections */}
          <div className="mt-8 space-y-6 border-t border-white/[0.08] pt-8">
            {item.body.map((section, idx) => (
              <section key={idx} className="space-y-3">
                {section.heading && (
                  <h2 className="text-lg font-bold text-[#F4F3F1] sm:text-xl">
                    {section.heading}
                  </h2>
                )}
                {section.paragraphs.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-sm leading-8 text-[#C8C8D2] sm:text-[15px]"
                  >
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>

          {/* Structured Specs / Price Reference Table */}
          {item.specs && item.specs.length > 0 && (
            <section aria-labelledby="specs-heading" className="mt-9">
              <h2
                id="specs-heading"
                className="mb-3 text-base font-bold text-[#F4F3F1] sm:text-lg"
              >
                مشخصات فنی و مرجع بررسی
              </h2>
              <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025]">
                <table className="w-full text-right text-sm">
                  <tbody>
                    {item.specs.map((row) => (
                      <tr
                        key={row.label}
                        className="border-b border-white/[0.06] last:border-b-0"
                      >
                        <th
                          scope="row"
                          className="w-2/5 px-4 py-3 text-xs font-semibold text-[#9E9EA8] sm:w-1/3 sm:text-sm"
                        >
                          {row.label}
                        </th>
                        <td className="px-4 py-3 text-xs font-medium text-[#F4F3F1] sm:text-sm">
                          {row.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {item.specsNote && (
                <p className="mt-2.5 text-xs leading-6 text-[#7E7E8A]">
                  {item.specsNote}
                </p>
              )}
            </section>
          )}

          {/* Contextual link to related brand repair page */}
          {relatedBrand && (
            <div className="mt-9 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#FFA069]/28 bg-[#FFA069]/[0.08] p-5 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFA069]/18 text-[#FFA069]">
                  <WrenchIcon className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-sm font-bold text-[#F4F3F1]">
                    نیاز به تعمیر تلویزیون {relatedBrand.nameFa} در محل تهران دارید؟
                  </h2>
                  <p className="mt-1 text-xs leading-6 text-[#9E9EA8]">
                    تعمیر بک‌لایت، برد پاور، مین‌برد و تیکان {relatedBrand.nameFa} بدون جابه‌جایی (تعمیر و تعویض پنل انجام نمی‌شود).
                  </p>
                </div>
              </div>

              <a
                href={withBasePath(`/brands/${relatedBrand.slug}/`)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#FFA069] px-4 py-2.5 text-xs font-bold text-[#121216] transition-transform hover:scale-[1.02]"
              >
                <span>خدمات {relatedBrand.nameFa}</span>
                <ArrowLeftIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          )}

          {/* Tags */}
          {item.tags.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-2 border-t border-white/[0.07] pt-5" aria-label="برچسب‌ها">
              {item.tags.map((tag) => (
                <li
                  key={tag}
                  className="glass-pill rounded-full px-3 py-1 text-xs text-[#B8B8C2]"
                >
                  #{tag}
                </li>
              ))}
            </ul>
          )}
        </article>

        {/* Other news */}
        {otherNews.length > 0 && (
          <section className="mt-10">
            <h2 className="mb-4 text-base font-bold text-[#F4F3F1]">
              سایر اخبار و بررسی‌ها
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {otherNews.map((n) => (
                <a
                  key={n.slug}
                  href={withBasePath(`/news/${n.slug}/`)}
                  className="glass-card group flex flex-col justify-between rounded-2xl p-5"
                >
                  <div>
                    <span className="text-[11px] font-medium text-[#FFA069]">
                      {n.category} • {n.persianDate}
                    </span>
                    <h3 className="mt-2 text-sm font-bold leading-7 text-[#F4F3F1] group-hover:text-[#FFA069]">
                      {n.title}
                    </h3>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#9E9EA8] group-hover:text-[#FFB082]">
                    <span>مشاهده</span>
                    <ArrowLeftIcon className="h-3.5 w-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}
