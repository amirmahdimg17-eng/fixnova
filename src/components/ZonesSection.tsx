import { TEHRAN_ZONES } from "@/data/zones";
import { ScrollReveal } from "./ScrollReveal";
import { MapPinIcon } from "./icons";

export function ZonesSection() {
  return (
    <section
      id="zones"
      aria-labelledby="zones-heading"
      className="cv-section mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <ScrollReveal className="mx-auto max-w-2xl text-center">
        <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-medium text-[#FFA069]">
          پوشش سراسری شهر تهران
        </span>
        <h2
          id="zones-heading"
          className="mt-4 text-2xl font-bold tracking-tight text-[#F4F3F1] sm:text-3xl md:text-4xl"
        >
          تعمیرکار سیار تلویزیون در تمامی مناطق تهران
        </h2>
        <p className="mt-3 text-sm leading-7 text-[#9E9EA8] sm:text-base">
          خدمات فیکس نوا <strong className="text-[#F4F3F1]">فقط در محدوده شهر تهران</strong> و به‌صورت کامل در محل انجام می‌شود.
        </p>
      </ScrollReveal>

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {TEHRAN_ZONES.map((zone, idx) => (
          <ScrollReveal key={zone.id} delay={idx * 0.05} amount={0.14}>
            <div className="group glass-card flex h-full flex-col rounded-3xl p-5">
              <div className="flex items-center gap-2.5">
                <span className="icon-tactile flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#FFA069]/25 bg-[#FFA069]/10 text-[#FFA069]">
                  <MapPinIcon className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#F4F3F1]">{zone.region}</h3>
                  <p dir="ltr" className="font-latin text-right text-[10px] text-[#7E7E8A]">
                    {zone.regionEn}
                  </p>
                </div>
              </div>

              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`محله‌های ${zone.region}`}>
                {zone.neighborhoods.map((area) => (
                  <li
                    key={area}
                    className="rounded-lg border border-white/[0.06] bg-white/[0.03] px-2 py-1 text-[11px] text-[#B8B8C2]"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
