"use client";

import { useState } from "react";
import type { FaqItem } from "@/data/faqs";
import { ChevronDownIcon } from "./icons";

interface FaqAccordionProps {
  items: FaqItem[];
  heading?: string;
  subtitle?: string;
}

/**
 * Zero-lag FAQ Accordion powered by pure React state + pure GPU CSS Grid Row transition.
 * - No content-visibility: auto (prevents height jumps/stalls)
 * - No backdrop-filter on resizing cards (avoids per-frame GPU re-blur repaints)
 * - No Framer Motion wrappers or transition-all
 */
export function FaqAccordion({
  items,
  heading = "سوالات متداول درباره تعمیر تلویزیون در محل",
  subtitle = "پاسخ سریع و شفاف به پرتکرارترین سوالات مشتریان فیکس نوا در تهران.",
}: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-2xl text-center">
        <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-medium text-[#FFA069]">
          پاسخ به سوالات رایج
        </span>
        <h2
          id="faq-heading"
          className="mt-4 text-2xl font-bold tracking-tight text-[#F4F3F1] sm:text-3xl md:text-4xl"
        >
          {heading}
        </h2>
        <p className="mt-3 text-sm leading-7 text-[#9E9EA8] sm:text-base">{subtitle}</p>
      </div>

      <div className="mt-10 space-y-3">
        {items.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              data-open={isOpen ? "true" : "false"}
              className="faq-item overflow-hidden rounded-2xl border border-white/[0.08] bg-[#16161C]/95 bg-gradient-to-b from-white/[0.055] to-white/[0.015]"
            >
              <button
                type="button"
                id={`faq-btn-${item.id}`}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${item.id}`}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-right text-sm font-semibold text-[#F4F3F1] sm:px-6 sm:py-5 sm:text-[15px] cursor-pointer"
              >
                <span>{item.question}</span>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-[transform,color] duration-[260ms] ease-[cubic-bezier(0.25,1,0.5,1)] ${
                    isOpen
                      ? "rotate-180 border-[#FFA069]/30 bg-[#FFA069]/12 text-[#FFA069]"
                      : "rotate-0 border-white/10 bg-white/[0.04] text-[#FFA069]"
                  }`}
                >
                  <ChevronDownIcon className="h-4 w-4" />
                </span>
              </button>

              <div
                id={`faq-panel-${item.id}`}
                role="region"
                aria-labelledby={`faq-btn-${item.id}`}
                data-open={isOpen ? "true" : "false"}
                className="accordion-content"
              >
                <div className="accordion-inner">
                  <p className="px-5 pb-5 text-sm leading-7 text-[#9E9EA8] sm:px-6">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
