import { SITE_CONFIG } from "@/data/site";
import { withBasePath } from "@/lib/paths";
import { FixnovaMark } from "./FixnovaMark";

interface BrandLogoProps {
  asHeadingLink?: boolean;
  compact?: boolean;
}

/**
 * Pure Server Component brand signature — renders instantly at opacity: 1 for LCP < 0.8s & CLS = 0.
 * Pairs the bespoke geometric FixnovaMark with:
 * - فیکس in Pastel White (#F4F3F1) | نوا in Pastel Orange (#FFA069) with optical glow
 * - fix in Pastel White | nova in Pastel Orange directly beneath
 */
export function BrandLogo({ asHeadingLink = false, compact = false }: BrandLogoProps) {
  const content = compact ? (
    <span className="inline-flex items-center gap-2.5 select-none" dir="rtl">
      <FixnovaMark
        framed
        className="h-10 w-10 sm:h-11 sm:w-11 transition-transform duration-200 group-hover:scale-105"
      />
      <span className="inline-flex flex-col items-start">
        <span className="relative inline-flex items-baseline gap-1 text-xl font-bold tracking-tight sm:text-2xl" style={{ lineHeight: 1.12 }}>
          <span className="text-[#F4F3F1]">{SITE_CONFIG.brandFaPart1}</span>
          <span className="text-[#FFA069] brand-orange-glow">{SITE_CONFIG.brandFaPart2}</span>
        </span>
        <span
          dir="ltr"
          className="font-latin mt-0.5 inline-flex items-center text-[9.5px] font-semibold uppercase tracking-[0.34em]"
        >
          <span className="text-[#F4F3F1]/95">{SITE_CONFIG.brandEnPart1}</span>
          <span className="text-[#FFA069]">{SITE_CONFIG.brandEnPart2}</span>
        </span>
      </span>
    </span>
  ) : (
    <span className="inline-flex flex-col items-center select-none">
      <div className="relative mb-3">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 rounded-full bg-[radial-gradient(circle,rgba(255,160,105,0.24),transparent_70%)]"
        />
        <FixnovaMark
          framed
          className="relative h-14 w-14 sm:h-16 sm:w-16"
        />
      </div>

      <span className="relative inline-flex items-baseline gap-1.5" dir="rtl">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-6 -inset-y-2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,160,105,0.22),transparent_68%)]"
        />
        <span
          className="relative text-4xl font-bold tracking-tight text-[#F4F3F1] sm:text-5xl md:text-6xl"
          style={{ lineHeight: 1.15 }}
        >
          {SITE_CONFIG.brandFaPart1}
        </span>
        <span
          className="relative text-4xl font-bold tracking-tight text-[#FFA069] brand-orange-glow sm:text-5xl md:text-6xl"
          style={{ lineHeight: 1.15 }}
        >
          {SITE_CONFIG.brandFaPart2}
        </span>
      </span>

      <span
        dir="ltr"
        className="font-latin mt-0.5 inline-flex items-center text-xs font-semibold uppercase tracking-[0.42em] sm:text-sm"
      >
        <span className="text-[#F4F3F1]/95">{SITE_CONFIG.brandEnPart1}</span>
        <span className="text-[#FFA069]">{SITE_CONFIG.brandEnPart2}</span>
      </span>
    </span>
  );

  if (asHeadingLink) {
    return (
      <a
        href={withBasePath("/")}
        aria-label="فیکس نوا — صفحه اصلی"
        className="group inline-flex items-center justify-center rounded-2xl px-2 py-1 transition-transform duration-200 hover:scale-[1.02]"
      >
        {content}
      </a>
    );
  }

  return <div className="inline-flex items-center justify-center">{content}</div>;
}
