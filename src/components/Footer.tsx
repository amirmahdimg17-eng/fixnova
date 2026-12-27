import { SITE_CONFIG } from "@/data/site";
import { IS_CAPACITOR_BUILD } from "@/lib/paths";
import { BrandLogo } from "./BrandLogo";
import {
  ClockIcon,
  DownloadIcon,
  PhoneIcon,
  ShieldCheckIcon,
  TelegramIcon,
  WhatsAppIcon,
} from "./icons";

export function Footer() {
  const year = 2026;

  return (
    <footer className="cv-section mt-auto border-t border-white/[0.07] bg-[#0F0F13]/80">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
          {/* Brand & Scope */}
          <div className="md:col-span-5 flex flex-col items-start gap-4">
            <BrandLogo asHeadingLink compact />
            <p className="max-w-md text-sm leading-7 text-[#9E9EA8]">
              مرکز تخصصی تعمیرات تلویزیون در محل <strong className="text-[#F4F3F1]">فقط در شهر تهران</strong> با بیش از ۱۷ سال سابقه فنی. تعمیر بک‌لایت، برد پاور، مین‌برد و تیکان بدون جابه‌جایی دستگاه. خدمات تعمیر یا تعویض پنل انجام نمی‌شود.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#9E9EA8]">
              <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1.5">
                <ClockIcon className="h-3.5 w-3.5 text-[#FFA069]" />
                {SITE_CONFIG.serviceHours}
              </span>
            </div>

            {!IS_CAPACITOR_BUILD && (
              <div className="space-y-1.5">
                <a
                  href={SITE_CONFIG.androidApkUrl}
                  download="fixnova.apk"
                  aria-label="دانلود مستقیم اپلیکیشن اندروید فیکس نوا (فایل APK)"
                  className="glass-panel group inline-flex items-center gap-2.5 rounded-2xl px-4 py-2.5 text-xs font-semibold text-[#F4F3F1] transition-colors hover:border-[#FFA069]/40 hover:text-[#FFB082]"
                >
                  <span className="icon-tactile flex h-7 w-7 items-center justify-center rounded-xl bg-[#FFA069]/15 text-[#FFA069]">
                    <DownloadIcon className="h-4 w-4" />
                  </span>
                  <span>دانلود مستقیم اپلیکیشن اندروید</span>
                  <span dir="ltr" className="font-latin text-[10px] font-medium text-[#9E9EA8]">
                    fixnova.apk
                  </span>
                </a>
                <p className="max-w-xs text-[11px] leading-5 text-[#7E7E8A]">
                  در صورت نمایش پیام تأیید اندروید هنگام نصب مستقیم، روی «جزئیات بیشتر (More details)» و سپس «نصب به هر حال (Install anyway)» بزنید.
                </p>
              </div>
            )}
          </div>

          {/* Contact & Messengers */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-sm font-bold text-[#F4F3F1]">پشتیبانی و ثبت درخواست</h3>

            <a
              href={`tel:${SITE_CONFIG.phoneIntl}`}
              dir="ltr"
              className="glass-panel group inline-flex items-center gap-2.5 rounded-2xl px-4 py-3 text-base font-bold tracking-wider text-[#F4F3F1] transition-colors hover:border-[#FFA069]/35 hover:text-[#FFA069]"
            >
              <span className="icon-tactile text-[#FFA069]">
                <PhoneIcon className="h-4 w-4" />
              </span>
              <span className="font-latin">{SITE_CONFIG.phoneLocal}</span>
            </a>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={SITE_CONFIG.messengers.whatsappBase}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-pill inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium text-[#F4F3F1] transition-colors hover:border-[#FFA069]/35 hover:text-[#FFB082]"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#FFA069]" />
                <span>واتساپ</span>
              </a>
              <a
                href={SITE_CONFIG.messengers.telegramBase}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-pill inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium text-[#F4F3F1] transition-colors hover:border-[#FFA069]/35 hover:text-[#FFB082]"
              >
                <TelegramIcon className="h-4 w-4 text-[#FFA069]" />
                <span>تلگرام</span>
              </a>
              <span className="text-xs text-[#7E7E8A]">
                همچنین در بله و ایتا با همین شماره
              </span>
            </div>
          </div>

          {/* Dedicated Enamad Trust Seal Container */}
          <div className="md:col-span-3 flex flex-col items-start md:items-end">
            <h3 className="text-sm font-bold text-[#F4F3F1] mb-3">نماد اعتماد الکترونیک</h3>
            <div
              id="enamad-trust-seal"
              className="glass-panel flex min-h-[124px] w-full max-w-[180px] flex-col items-center justify-center rounded-2xl p-4 text-center"
            >
              {/*
                ============================================================
                OFFICIAL ENAMAD (نماد اعتماد الکترونیک) SNIPPET PLACEHOLDER
                Paste your official HTML/<a><img> snippet from enamad.ir
                directly inside this container, replacing the placeholder UI.
                Ensure next.config.ts CSP allows https://trustseal.enamad.ir
                (already pre-configured in script-src and img-src).
                ============================================================
              */}
              <ShieldCheckIcon className="h-7 w-7 text-[#FFA069]/80" />
              <span className="mt-2 text-xs font-semibold text-[#F4F3F1]">
                اینماد (Enamad)
              </span>
              <span className="mt-0.5 text-[10px] leading-4 text-[#7E7E8A]">
                محل قرارگیری کد رسمی نماد اعتماد الکترونیک
              </span>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-[#7E7E8A] sm:flex-row">
          <p>
            © {year} <span className="text-[#F4F3F1]">فیکس نوا</span> (
            <span className="font-latin text-[#FFA069]">fixnova.ir</span>) — تمامی حقوق محفوظ است.
          </p>
          <p>تعمیرات تخصصی تلویزیون در محل | فقط تهران</p>
        </div>
      </div>
    </footer>
  );
}
