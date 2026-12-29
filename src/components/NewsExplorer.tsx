"use client";

import { useMemo, useState } from "react";
import { NEWS_CATEGORIES, type NewsItem } from "@/data/news";
import { triggerLightHaptic } from "@/lib/haptics";
import { withBasePath } from "@/lib/paths";
import { ArrowLeftIcon, ClockIcon } from "./icons";

interface NewsExplorerProps {
  items: NewsItem[];
}

/**
 * Progressive-enhancement News Grid with lightweight client-side category & brand filters.
 * All cards render immediately at opacity: 1 in static HTML even when JS fails to load.
 */
export function NewsExplorer({ items }: NewsExplorerProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("همه");
  const [selectedBrand, setSelectedBrand] = useState<string>("همه");

  const brands = useMemo(() => {
    const unique = Array.from(new Set(items.map((item) => item.brand)));
    return ["همه", ...unique];
  }, [items]);

  const categories = useMemo(() => ["همه", ...NEWS_CATEGORIES], []);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const catOk =
        selectedCategory === "همه" || item.category === selectedCategory;
      const brandOk = selectedBrand === "همه" || item.brand === selectedBrand;
      return catOk && brandOk;
    });
  }, [items, selectedCategory, selectedBrand]);

  return (
    <div>
      {/* Filter tabs */}
      <div className="glass-panel rounded-3xl p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="فیلتر بر اساس دسته‌بندی">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    triggerLightHaptic();
                    setSelectedCategory(cat);
                  }}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "border-[#FFA069]/60 bg-[#FFA069]/18 text-[#F4F3F1]"
                      : "border-white/10 bg-white/[0.04] text-[#9E9EA8] hover:border-white/20 hover:text-[#F4F3F1]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1.5" aria-label="فیلتر بر اساس برند">
            <span className="ml-1 text-[11px] font-medium text-[#7E7E8A]">برند:</span>
            {brands.map((brand) => {
              const active = selectedBrand === brand;
              return (
                <button
                  key={brand}
                  type="button"
                  onClick={() => {
                    triggerLightHaptic();
                    setSelectedBrand(brand);
                  }}
                  className={`rounded-xl border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                    active
                      ? "border-[#FFA069]/55 bg-[#FFA069]/16 text-[#F4F3F1]"
                      : "border-white/10 bg-white/[0.03] text-[#9E9EA8] hover:text-[#F4F3F1]"
                  }`}
                >
                  {brand}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div className="glass-panel mt-8 rounded-3xl p-8 text-center">
          <p className="text-sm font-semibold text-[#F4F3F1]">
            خبری با این فیلتر پیدا نشد.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("همه");
              setSelectedBrand("همه");
            }}
            className="mt-4 inline-flex items-center rounded-xl border border-[#FFA069]/35 bg-[#FFA069]/14 px-4 py-2 text-xs font-semibold text-[#FFB082] cursor-pointer"
          >
            نمایش همه اخبار
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {filtered.map((item) => (
            <article
              key={item.slug}
              className="group glass-card flex h-full flex-col justify-between overflow-hidden rounded-3xl p-5 sm:p-6"
            >
              <div>
                {/* Crisp cover band (zero external image latency) */}
                <div className="relative mb-4 flex items-center justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[radial-gradient(circle_at_85%_20%,rgba(255,160,105,0.22),transparent_62%)] p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-[#FFA069]/35 bg-[#FFA069]/14 px-2.5 py-1 text-[11px] font-semibold text-[#FFB082]">
                      {item.category}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[11px] font-medium text-[#D6D6DF]">
                      {item.brand}
                    </span>
                  </div>
                  <span className="text-[11px] font-medium text-[#9E9EA8]">
                    {item.persianDate}
                  </span>
                </div>

                <h2 className="text-lg font-bold leading-8 text-[#F4F3F1] transition-colors group-hover:text-[#FFA069] sm:text-xl">
                  <a href={withBasePath(`/news/${item.slug}/`)} className="focus:outline-none">
                    {item.title}
                  </a>
                </h2>

                <p className="mt-3 text-sm leading-7 text-[#9E9EA8]">
                  {item.summary}
                </p>

                {item.tags.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="برچسب‌ها">
                    {item.tags.slice(0, 4).map((tag) => (
                      <li
                        key={tag}
                        className="rounded-lg border border-white/[0.06] bg-white/[0.03] px-2 py-0.5 text-[11px] text-[#B8B8C2]"
                      >
                        #{tag}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4">
                <span className="inline-flex items-center gap-1.5 text-[11px] text-[#7E7E8A]">
                  <ClockIcon className="h-3.5 w-3.5 text-[#FFA069]" />
                  <span>{item.readingTime}</span>
                </span>

                <a
                  href={withBasePath(`/news/${item.slug}/`)}
                  onClick={() => {
                    triggerLightHaptic();
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FFA069] transition-colors hover:text-[#FFB082]"
                >
                  <span>مطالعه کامل خبر</span>
                  <ArrowLeftIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
