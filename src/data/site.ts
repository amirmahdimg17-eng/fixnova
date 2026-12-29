export const SITE_CONFIG = {
  domain: "https://fixnova.ir",
  brandFa: "فیکس نوا",
  brandFaPart1: "فیکس",
  brandFaPart2: "نوا",
  brandEn: "fixnova",
  brandEnPart1: "fix",
  brandEnPart2: "nova",
  phoneLocal: "09905424886",
  phoneDisplayFa: "۰۹۹۰۵۴۲۴۸۸۶",
  phoneIntl: "+989905424886",
  phoneDigitsIntl: "989905424886",
  experienceYearsFa: "+۱۷",
  serviceArea: "تهران (فقط محدوده شهر تهران)",
  serviceHours: "همه‌روزه از ۸ صبح تا ۲۲ شب",
  email: "support@fixnova.ir",
  messengers: {
    whatsappBase: "https://wa.me/989905424886",
    telegramBase: "https://t.me/+989905424886",
    baleUrl: "https://ble.ir",
    eitaaUrl: "https://web.eitaa.com",
  },
  androidApkUrl:
    "https://github.com/amirmahdimg17-eng/fixnova/releases/download/v1.0.0/fixnova.apk",
} as const;

export const TV_SIZES = [
  "۳۲ اینچ",
  "۴۰ اینچ",
  "۴۳ اینچ",
  "۴۹ اینچ",
  "۵۰ اینچ",
  "۵۵ اینچ",
  "۶۵ اینچ",
  "۷۵ اینچ",
  "۸۵ اینچ و بالاتر",
] as const;

export const TV_BRAND_OPTIONS = [
  "سامسونگ",
  "ال‌جی",
  "سونی",
  "ایکس‌ویژن",
  "اسنوا",
  "جی‌پلاس",
  "تی‌سی‌ال",
  "دوو",
  "فیلیپس",
  "پاناسونیک",
  "سایر",
] as const;

export const NAV_ITEMS = [
  { id: "home", label: "خانه", href: "#home" },
  { id: "brands", label: "برندها", href: "#brands" },
  { id: "faults", label: "خدمات", href: "#faults" },
  { id: "request", label: "درخواست", href: "#request-form" },
  { id: "zones", label: "مناطق تهران", href: "#zones" },
  { id: "faq", label: "سوالات", href: "#faq" },
  { id: "news", label: "اخبار", href: "/news/" },
] as const;

export const SERVICE_BOUNDARIES = [
  {
    id: "onsite",
    title: "تعمیر در محل بدون جابه‌جایی",
    description: "تمام عیب‌یابی و تعمیرات تخصصی در منزل یا محل کار شما انجام می‌شود.",
  },
  {
    id: "tehran",
    title: "فقط در تهران",
    description: "پوشش کامل شمال، غرب، شرق، مرکز و جنوب شهر تهران.",
  },
  {
    id: "experience",
    title: "بیش از ۱۷ سال سابقه",
    description: "تخصص متمرکز بر عیب‌یابی بردهای الکترونیکی و بک‌لایت تلویزیون.",
  },
  {
    id: "no-panel",
    title: "بدون تعمیر یا تعویض پنل",
    description: "خدمات پنل شکسته، خط‌افتاده بر اثر ضربه و آب‌خورده ارائه نمی‌شود.",
  },
] as const;
