"use client";

import { REPAIRABLE_FAULTS } from "@/data/faults";
import { ScrollReveal } from "./ScrollReveal";
import { ArrowLeftIcon, FaultIcon, ShieldBanIcon } from "./icons";

export function FaultsSection() {
  const prefillAndScroll = (text: string) => {
    window.dispatchEvent(new CustomEvent("fixnova:prefill-fault", { detail: { text } }));
    const target = document.getElementById("request-form");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="faults"
      aria-labelledby="faults-heading"
      className="cv-section mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <ScrollReveal className="mx-auto max-w-2xl text-center">
        <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-medium text-[#FFA069]">
          ایرادات قابل تعمیر در محل
        </span>
        <h2
          id="faults-heading"
          className="mt-4 text-2xl font-bold tracking-tight text-[#F4F3F1] sm:text-3xl md:text-4xl"
        >
          تعمیر تخصصی بردهای الکترونیکی و بک‌لایت
        </h2>
        <p className="mt-3 text-sm leading-7 text-[#9E9EA8] sm:text-base">
          تمامی عیب‌یابی‌ها و تعمیرات تخصصی زیر بدون جابه‌جایی تلویزیون در منزل یا محل کار شما در تهران انجام می‌شود.
        </p>
      </ScrollReveal>

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {REPAIRABLE_FAULTS.map((fault, index) => (
          <ScrollReveal key={fault.id} delay={(index % 3) * 0.05} amount={0.14}>
            <article className="group glass-card flex h-full flex-col justify-between rounded-3xl p-5 sm:p-6">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className="icon-tactile flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#FFA069]/25 bg-[#FFA069]/10 text-[#FFA069]">
                    <FaultIcon icon={fault.icon} className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-[#9E9EA8]">
                    {fault.accentLabel}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-bold text-[#F4F3F1] sm:text-lg">
                  {fault.title}
                </h3>
                <p dir="ltr" className="font-latin mt-0.5 text-right text-[11px] font-medium text-[#7E7E8A]">
                  {fault.subtitle}
                </p>
                <p className="mt-3 text-sm leading-7 text-[#9E9EA8]">
                  {fault.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => prefillAndScroll(fault.symptomSummary)}
                className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-[#F4F3F1] transition-colors hover:border-[#FFA069]/40 hover:bg-[#FFA069]/10 hover:text-[#FFB082] cursor-pointer"
              >
                <span>ثبت درخواست این ایراد</span>
                <ArrowLeftIcon className="h-3.5 w-3.5" />
              </button>
            </article>
          </ScrollReveal>
        ))}

        {/* Explicit Panel Exclusion Card */}
        <ScrollReveal
          delay={0.12}
          amount={0.14}
          className="sm:col-span-2 lg:col-span-2"
        >
          <div className="glass-panel relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#FFA069]/22 bg-[linear-gradient(145deg,rgba(255,160,105,0.06),rgba(255,255,255,0.025))] p-6 sm:p-7">
            <div className="flex items-start gap-4">
              <span className="icon-tactile flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#FFA069]/30 bg-[#FFA069]/12 text-[#FFA069]">
                <ShieldBanIcon className="h-6 w-6" />
              </span>
              <div>
                <h3 className="text-base font-bold text-[#F4F3F1] sm:text-lg">
                  شفافیت خدمات: تعمیر و تعویض پنل انجام نمی‌شود
                </h3>
                <p className="mt-2.5 text-sm leading-7 text-[#C4C4CD]">
                  به دلیل هزینه غیرمنطقی تعویض پنل (نزدیک به قیمت تلویزیون نو) و عدم امکان ترمیم استاندارد شکستگی، آب‌خوردگی پایین صفحه، پخش رنگ جوهرمانند و خطوط عمودی دائمی ناشی از ضربه، <strong className="text-[#FFA069]">فیکس نوا هیچ‌گونه خدمات تعمیر یا تعویض پنل ارائه نمی‌دهد</strong>. تمرکز تخصصی ما بیش از ۱۷ سال صرفاً روی تعمیر برد پاور، مین‌برد، برد تیکان و بک‌لایت در محل شما در شهر تهران است.
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2 text-xs text-[#9E9EA8]">
              <span className="glass-pill rounded-full px-3 py-1">شکستگی شیشه پنل: خیر</span>
              <span className="glass-pill rounded-full px-3 py-1">پخش رنگ و جوهر: خیر</span>
              <span className="glass-pill rounded-full px-3 py-1">آب‌خوردگی پنل: خیر</span>
              <span className="glass-pill rounded-full px-3 py-1 text-[#FFB082] border-[#FFA069]/30">
                برد و بک‌لایت در محل: بله ✓
              </span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
