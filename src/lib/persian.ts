import { SITE_CONFIG } from "@/data/site";

const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

export function toLatinDigits(input: string): string {
  return input
    .replace(/[۰-۹]/g, (d) => String(PERSIAN_DIGITS.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String(ARABIC_DIGITS.indexOf(d)));
}

export function normalizePersianText(input: string): string {
  return toLatinDigits(input)
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ى/g, "ی")
    .replace(/ئ/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/ة/g, "ه")
    .replace(/ۀ/g, "ه")
    .replace(/[أإآ]/g, "ا")
    .replace(/ؤ/g, "و")
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "") // remove tashkeel & tatweel
    .replace(/[\u200c\u200d\u200e\u200f]/g, " ") // replace ZWNJ / bidi controls with space
    .replace(/[^\p{L}\p{N}\s?؟]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function sanitizeInput(input: string, maxLength = 300): string {
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, maxLength);
}

export function normalizeIranianMobile(input: string): string {
  const digits = toLatinDigits(input).replace(/\D/g, "");
  if (digits.startsWith("0098") && digits.length === 14) {
    return "0" + digits.slice(4);
  }
  if (digits.startsWith("98") && digits.length === 12) {
    return "0" + digits.slice(2);
  }
  return digits;
}

export function isValidIranianMobile(input: string): boolean {
  const normalized = normalizeIranianMobile(input);
  return /^09\d{9}$/.test(normalized);
}

export interface RepairRequestPayload {
  firstName: string;
  lastName: string;
  phone: string;
  neighborhood: string;
  size: string;
  brand: string;
  customBrand?: string;
  model: string;
  description: string;
}

export function formatRepairSummary(payload: RepairRequestPayload): string {
  const brandLabel =
    payload.brand === "سایر" && payload.customBrand?.trim()
      ? `سایر (${sanitizeInput(payload.customBrand, 40)})`
      : sanitizeInput(payload.brand, 40);

  return [
    "درخواست تعمیر تلویزیون در محل — فیکس نوا (fixnova.ir)",
    "────────────────────────",
    `نام و نام خانوادگی: ${sanitizeInput(payload.firstName, 50)} ${sanitizeInput(payload.lastName, 60)}`,
    `شماره تماس: ${normalizeIranianMobile(payload.phone)}`,
    `📍 محله: ${sanitizeInput(payload.neighborhood, 80)} - تهران`,
    `برند تلویزیون: ${brandLabel}`,
    `سایز: ${sanitizeInput(payload.size, 30)}`,
    `مدل دستگاه: ${sanitizeInput(payload.model, 80)}`,
    `شرح ایراد و توضیحات: ${sanitizeInput(payload.description, 600)}`,
    "────────────────────────",
    "تأیید محدوده: محل سکونت در شهر تهران است و ایراد مربوط به شکستگی/تعویض پنل نیست.",
  ].join("\n");
}

export function buildWhatsAppUrl(message: string): string {
  return `${SITE_CONFIG.messengers.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export function buildTelegramUrl(message: string): string {
  return `${SITE_CONFIG.messengers.telegramBase}?text=${encodeURIComponent(message)}`;
}

export function safeJsonLdStringify(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
