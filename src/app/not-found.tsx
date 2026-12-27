"use client";

import { BrandLogo } from "@/components/BrandLogo";
import { ArrowLeftIcon } from "@/components/icons";
import { triggerLightHaptic } from "@/lib/haptics";
import { withBasePath } from "@/lib/paths";

/**
 * Native-feeling RTL Persian fallback view — never displays raw "404" or technical jargon.
 */
export default function NotFound() {
  const handleRetry = () => {
    triggerLightHaptic();
    window.location.reload();
  };

  return (
    <main className="flex min-h-svh flex-col items-center justify-center px-6 py-12 text-center">
      <BrandLogo compact />

      <div className="mt-8 w-full max-w-md rounded-[30px] border border-white/10 bg-[#17171C]/90 p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
        <h1 className="text-xl font-bold text-[#F4F3F1] sm:text-2xl">
          این بخش در دسترس نیست
        </h1>
        <p className="mt-3 text-sm leading-7 text-[#9E9EA8]">
          متأسفانه صفحه موردنظر پیدا نشد یا موقتاً در دسترس نیست. می‌توانید دوباره تلاش کنید یا به صفحه اصلی بازگردید.
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={handleRetry}
            className="glass-pill inline-flex items-center justify-center rounded-2xl px-6 py-3 text-sm font-semibold text-[#F4F3F1] active:scale-[0.98] cursor-pointer"
          >
            تلاش مجدد
          </button>
          <a
            href={withBasePath("/")}
            onClick={() => {
              triggerLightHaptic();
            }}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#FFA069] px-6 py-3 text-sm font-bold text-[#121216] active:scale-[0.98]"
          >
            <span>بازگشت به صفحه اصلی</span>
            <ArrowLeftIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </main>
  );
}
