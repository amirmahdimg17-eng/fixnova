"use client";

import { m } from "framer-motion";
import { useState } from "react";
import { BRANDS } from "@/data/brands";
import { triggerLightHaptic } from "@/lib/haptics";
import { withBasePath } from "@/lib/paths";
import { ScrollReveal } from "./ScrollReveal";
import { ArrowLeftIcon, BrandBadgeMark } from "./icons";

export function BrandDock() {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  return (
    <section
      id="brands"
      aria-labelledby="brands-heading"
      className="cv-section mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <ScrollReveal className="mx-auto max-w-2xl text-center">
        <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-medium text-[#FFA069]">
          پشتیبانی تخصصی برندها
        </span>
        <h2
          id="brands-heading"
          className="mt-4 text-2xl font-bold tracking-tight text-[#F4F3F1] sm:text-3xl md:text-4xl"
        >
          تعمیر برد و بک‌لایت تمامی برندهای معتبر تلویزیون
        </h2>
        <p className="mt-3 text-sm leading-7 text-[#9E9EA8] sm:text-base">
          روی هر برند کلیک کنید تا ایرادهای رایج، مدل‌های پرتکرار و جزئیات تعمیر در محل تهران را ببینید.
        </p>
      </ScrollReveal>

      <div
        className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 sm:gap-4"
        onMouseLeave={() => setHoveredSlug(null)}
      >
        {BRANDS.map((brand, idx) => {
          const isHovered = hoveredSlug === brand.slug;
          return (
            <ScrollReveal key={brand.slug} delay={(idx % 5) * 0.045} amount={0.12}>
              <a
                href={withBasePath(`/brands/${brand.slug}/`)}
                onClick={() => {
                  triggerLightHaptic();
                }}
                onMouseEnter={() => setHoveredSlug(brand.slug)}
                onFocus={() => setHoveredSlug(brand.slug)}
                onBlur={() => setHoveredSlug(null)}
                className="group glass-card relative flex h-full flex-col items-center justify-between overflow-hidden rounded-3xl p-4 text-center sm:p-5"
              >
                {isHovered && (
                  <m.span
                    layoutId="brand-glass-bubble"
                    transition={{ type: "spring", stiffness: 380, damping: 32, mass: 0.8 }}
                    className="pointer-events-none absolute inset-0 rounded-3xl border border-[#FFA069]/30 bg-white/[0.04]"
                  >
                    <span
                      aria-hidden="true"
                      className="led-cone absolute inset-x-0 top-0 h-20 rounded-t-3xl"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute left-1/2 top-0 h-[2.5px] w-10 -translate-x-1/2 rounded-full bg-[#FFA069] shadow-[0_0_10px_2px_rgba(255,160,105,0.75)]"
                    />
                  </m.span>
                )}

                <span className="icon-tactile relative z-10">
                  <BrandBadgeMark slug={brand.slug} />
                </span>

                <div className="relative z-10 mt-3">
                  <h3 className="text-sm font-bold text-[#F4F3F1] sm:text-[15px]">
                    {brand.nameFa}
                  </h3>
                  <p dir="ltr" className="font-latin mt-0.5 text-[11px] font-medium text-[#9E9EA8]">
                    {brand.nameEn}
                  </p>
                  <p
                    dir="ltr"
                    className="font-latin mt-1.5 text-[10px] tracking-wide text-[#73737E]"
                  >
                    {brand.shortTag}
                  </p>
                </div>

                <span className="relative z-10 mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-[#FFA069]/85 transition-opacity group-hover:text-[#FFB082]">
                  <span>جزئیات</span>
                  <ArrowLeftIcon className="h-3 w-3 transition-transform duration-200 group-hover:-translate-x-0.5" />
                </span>
              </a>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
