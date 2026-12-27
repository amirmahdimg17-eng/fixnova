"use client";

import { SITE_CONFIG } from "@/data/site";
import { triggerLightHaptic } from "@/lib/haptics";
import { IS_CAPACITOR_BUILD } from "@/lib/paths";
import { ArrowLeftIcon, DownloadIcon, SparkleIcon } from "./icons";

export function HeroCtas() {
  const openBot = () => {
    triggerLightHaptic();
    window.dispatchEvent(new CustomEvent("fixnova:open-bot"));
  };

  return (
    <div className="mt-8 flex flex-col items-center gap-3">
      <div className="flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
        <a
          href="#request-form"
          onClick={() => {
            triggerLightHaptic();
          }}
          className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#FFA069] px-7 py-3.5 text-sm font-bold text-[#121216] shadow-[0_12px_34px_-10px_rgba(255,160,105,0.65)] transition-transform duration-200 hover:scale-[1.02] hover:bg-[#FFB082] active:scale-[0.98] sm:w-auto"
        >
          <span>ثبت درخواست تعمیر</span>
          <span className="icon-tactile">
            <ArrowLeftIcon className="h-4 w-4" />
          </span>
        </a>

        <button
          type="button"
          onClick={openBot}
          className="glass-panel group inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold text-[#F4F3F1] transition-transform duration-200 hover:scale-[1.02] hover:border-[#FFA069]/35 active:scale-[0.98] sm:w-auto cursor-pointer"
        >
          <span className="icon-tactile text-[#FFA069]">
            <SparkleIcon className="h-4 w-4" />
          </span>
          <span>عیب‌یابی هوشمند با فیکس نوا بات</span>
        </button>
      </div>

      {!IS_CAPACITOR_BUILD && (
        <div className="mt-1 flex flex-col items-center gap-1.5">
          <a
            href={SITE_CONFIG.androidApkUrl}
            download="fixnova.apk"
            aria-label="دانلود مستقیم اپلیکیشن اندروید فیکس نوا (فایل APK)"
            className="glass-pill group inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[#D6D6DF] transition-colors hover:border-[#FFA069]/40 hover:text-[#FFB082]"
          >
            <DownloadIcon className="h-3.5 w-3.5 text-[#FFA069]" />
            <span>دانلود اپلیکیشن اندروید</span>
            <span dir="ltr" className="font-latin text-[10px] text-[#9E9EA8]">
              (APK)
            </span>
          </a>
          <p className="max-w-md text-center text-[11px] leading-5 text-[#7E7E8A]">
            در صورت نمایش پیام تأیید اندروید هنگام نصب مستقیم، روی «جزئیات بیشتر (More details)» و سپس «نصب به هر حال (Install anyway)» بزنید.
          </p>
        </div>
      )}
    </div>
  );
}
