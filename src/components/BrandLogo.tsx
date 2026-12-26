import Link from "next/link";
import { SITE_CONFIG } from "@/data/site";

interface BrandLogoProps {
  asHeadingLink?: boolean;
  compact?: boolean;
}

/**
 * Pure Server Component brand signature — renders instantly at opacity: 1 for LCP < 0.8s & CLS = 0.
 * فیکس in Pastel White (#F4F3F1) | نوا in Pastel Orange (#FFA069) with optical glow
 * Directly beneath: fix in Pastel White | nova in Pastel Orange
 */
export function BrandLogo({ asHeadingLink = false, compact = false }: BrandLogoProps) {
  const content = (
    <span className="inline-flex flex-col items-center select-none">
      <span className="relative inline-flex items-baseline gap-1.5" dir="rtl">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-6 -inset-y-2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,160,105,0.22),transparent_68%)]"
        />
        <span
          className={`relative font-bold tracking-tight text-[#F4F3F1] ${
            compact ? "text-2xl sm:text-3xl" : "text-4xl sm:text-5xl md:text-6xl"
          }`}
          style={{ lineHeight: 1.15 }}
        >
          {SITE_CONFIG.brandFaPart1}
        </span>
        <span
          className={`relative font-bold tracking-tight text-[#FFA069] brand-orange-glow ${
            compact ? "text-2xl sm:text-3xl" : "text-4xl sm:text-5xl md:text-6xl"
          }`}
          style={{ lineHeight: 1.15 }}
        >
          {SITE_CONFIG.brandFaPart2}
        </span>
      </span>

      <span
        dir="ltr"
        className={`font-latin mt-0.5 inline-flex items-center font-semibold uppercase ${
          compact
            ? "text-[10px] tracking-[0.34em]"
            : "text-xs sm:text-sm tracking-[0.42em]"
        }`}
      >
        <span className="text-[#F4F3F1]/95">{SITE_CONFIG.brandEnPart1}</span>
        <span className="text-[#FFA069]">{SITE_CONFIG.brandEnPart2}</span>
      </span>
    </span>
  );

  if (asHeadingLink) {
    return (
      <Link
        href="/"
        prefetch={true}
        aria-label="فیکس نوا — صفحه اصلی"
        className="group inline-flex items-center justify-center rounded-2xl px-3 py-1 transition-transform duration-200 hover:scale-[1.02]"
      >
        {content}
      </Link>
    );
  }

  return <div className="inline-flex items-center justify-center">{content}</div>;
}
