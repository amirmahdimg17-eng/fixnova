import { SITE_CONFIG } from "@/data/site";
import { normalizePersianText, sanitizeInput } from "./persian";

export type ComponentDiagnosisKey =
  | "backlight"
  | "power"
  | "mainboard"
  | "tcon"
  | "audio"
  | "panel";

export type PendingQuestionType =
  | "no-picture-clarify"
  | "dead-clarify"
  | "lines-clarify"
  | "color-clarify"
  | null;

export interface BotContext {
  pendingQuestion: PendingQuestionType;
  detectedKeys: ComponentDiagnosisKey[];
  lastDiagnosis: ComponentDiagnosisKey | null;
  turnCount: number;
}

export interface BotResponse {
  reply: string;
  diagnosisKey?: ComponentDiagnosisKey;
  diagnosisLabel?: string;
  canRepair?: boolean;
  handoffSummary?: string;
  quickReplies?: string[];
  showDirectContact?: boolean;
  nextContext: BotContext;
}

export const INITIAL_BOT_CONTEXT: BotContext = {
  pendingQuestion: null,
  detectedKeys: [],
  lastDiagnosis: null,
  turnCount: 0,
};

export const INITIAL_QUICK_REPLIES = [
  "صدا داره ولی تصویر سیاهه",
  "تصویر آبی شده",
  "تلویزیون روشن نمیشه",
  "روی لوگو گیر میکنه و ریستارت میشه",
  "صفحه‌اش شکسته / خط افتاده",
  "هزینه و محدوده سرویس در تهران؟",
];

// High-priority DIY / disassembly / self-repair guardrail patterns
const DIY_PATTERNS = [
  "چطور خودم",
  "چطوری خودم",
  "خودم درست",
  "خودم تعمیر",
  "خودم عوض",
  "خودم باز",
  "چجوری باز",
  "چطور باز",
  "باز کردن تلویزیون",
  "باز کردن پشت تلویزیون",
  "بازش کنم",
  "اموزش تعمیر",
  "اموزش باز کردن",
  "اموزش تعویض",
  "یادم بده",
  "روش تعمیر",
  "نقشه برد",
  "دیاگرام برد",
  "قطعه چی بخرم",
  "چی بخرم عوض کنم",
  "از کجا قطعه بخرم",
  "هویه",
  "لحیم کاری",
  "سیم کشی",
  "مولتی متر",
  "تست خازن",
  "ولت گیری",
  "پین اوت",
  "چطور بک لایت عوض",
  "چطور برد عوض",
  "خودم ای سی",
  "diy",
  "how to fix",
  "how do i fix",
  "repair myself",
  "open tv",
  "disassemble",
];

// Greeting / small talk patterns
const GREETING_PATTERNS = [
  "سلام",
  "درود",
  "وقت بخیر",
  "صبح بخیر",
  "عصر بخیر",
  "شب بخیر",
  "خسته نباشید",
  "ممنون",
  "مرسی",
  "سپاس",
  "تشکر",
  "خداحافظ",
  "hi",
  "hello",
];

// Service policy & FAQ patterns
const SERVICE_INFO_PATTERNS = [
  "کجا هستید",
  "ادرس",
  "شهرستان",
  "کرج",
  "اصفهان",
  "شیراز",
  "مشهد",
  "تبریز",
  "قم",
  "پرند",
  "پردیس",
  "اسلامشهر",
  "ورامین",
  "شهریار",
  "تهران",
  "مناطق",
  "محدوده",
  "در محل",
  "منزل",
  "حمل",
  "جابجایی",
  "شماره تماس",
  "تلفن",
  "واتساپ",
  "تلگرام",
  "بله",
  "ایتا",
  "سابقه",
  "ساعت کاری",
  "گارانتی",
  "ضمانت",
  "برند",
  "هزینه",
  "قیمت",
  "چقدره",
  "چقدر میشه",
  "تعرفه",
];

// Non-TV appliances / clearly off-topic
const OFF_TOPIC_PATTERNS = [
  "یخچال",
  "لباسشویی",
  "ظرفشویی",
  "کولر",
  "پکیج",
  "مایکروویو",
  "مایکروفر",
  "اجاق",
  "گاز",
  "موبایل",
  "گوشی",
  "لپ تاپ",
  "پلی استیشن",
  "جاروبرقی",
  "ابگرمکن",
  "هوا",
  "ارز",
  "دلار",
  "طلا",
  "سهام",
  "غذا",
  "اشپزی",
  "شعر",
  "داستان",
  "سیاست",
  "کدنویسی",
  "پایتون",
  "فوتبال",
  "بیماری",
  "دارو",
];

interface KeywordWeight {
  term: string;
  weight: number;
}

const SYMPTOM_SCORES: Record<ComponentDiagnosisKey, KeywordWeight[]> = {
  panel: [
    { term: "شکست", weight: 5 },
    { term: "ترک خورد", weight: 5 },
    { term: "ترک دار", weight: 4 },
    { term: "ضربه", weight: 4 },
    { term: "توپ خورد", weight: 5 },
    { term: "پرتاب", weight: 4 },
    { term: "افتاد", weight: 3 },
    { term: "جوهر", weight: 5 },
    { term: "لکه سیاه", weight: 4 },
    { term: "رنگ پخش", weight: 5 },
    { term: "پخش شد", weight: 4 },
    { term: "آب خورد", weight: 5 },
    { term: "اب خورد", weight: 5 },
    { term: "مایع", weight: 4 },
    { term: "شیشه شوی", weight: 5 },
    { term: "تمیز کرد", weight: 3 },
    { term: "اسپری", weight: 4 },
    { term: "خط عمودی", weight: 4 },
    { term: "خط رنگی", weight: 3 },
    { term: "خط های عمودی", weight: 4 },
    { term: "پنل", weight: 4 },
    { term: "تعویض پنل", weight: 5 },
    { term: "تعمیر پنل", weight: 5 },
    { term: "cracked", weight: 5 },
    { term: "broken screen", weight: 5 },
  ],
  backlight: [
    { term: "بک لایت", weight: 5 },
    { term: "بکلایت", weight: 5 },
    { term: "صدا داره تصویر ندار", weight: 5 },
    { term: "صدا داره صفحه سیاه", weight: 5 },
    { term: "صدا دارد تصویر ندارد", weight: 5 },
    { term: "صدا داره ولی تصویر", weight: 5 },
    { term: "صدا داره ولی صفحه", weight: 5 },
    { term: "ابی شد", weight: 5 },
    { term: "بنفش شد", weight: 5 },
    { term: "رنگش ابی", weight: 5 },
    { term: "رنگش بنفش", weight: 5 },
    { term: "تصویر ابی", weight: 5 },
    { term: "تصویر بنفش", weight: 5 },
    { term: "لکه روشن", weight: 4 },
    { term: "دایره روشن", weight: 4 },
    { term: "هاله نور", weight: 4 },
    { term: "گوشه تاریک", weight: 4 },
    { term: "نیمی تاریک", weight: 4 },
    { term: "سایه تاریک", weight: 4 },
    { term: "نور نداره", weight: 4 },
    { term: "چراغ قوه", weight: 5 },
    { term: "با فلش گوشی", weight: 5 },
    { term: "یک لحظه نور", weight: 4 },
    { term: "فلاش میزن", weight: 4 },
    { term: "سیاه ولی صدا", weight: 5 },
    { term: "تاریک شده", weight: 3 },
    { term: "کم نور", weight: 3 },
  ],
  power: [
    { term: "برد پاور", weight: 5 },
    { term: "تغذیه", weight: 4 },
    { term: "کاملا خاموش", weight: 5 },
    { term: "چراغ استندبای خاموش", weight: 5 },
    { term: "چراغش روشن نمیش", weight: 5 },
    { term: "هیچ چراغی", weight: 5 },
    { term: "چراغ قرمز نداره", weight: 5 },
    { term: "دیر روشن", weight: 4 },
    { term: "با تاخیر روشن", weight: 4 },
    { term: "تق تق", weight: 4 },
    { term: "تیک تیک", weight: 4 },
    { term: "وزوز", weight: 4 },
    { term: "نوسان برق", weight: 4 },
    { term: "قطع و وصل برق", weight: 4 },
    { term: "رعد و برق", weight: 4 },
    { term: "جرقه", weight: 5 },
    { term: "بوی سوختگی", weight: 4 },
    { term: "خودش خاموش میشه", weight: 3 },
    { term: "بعد از چند دقیقه خاموش", weight: 4 },
    { term: "برق نداره", weight: 4 },
  ],
  mainboard: [
    { term: "مین برد", weight: 5 },
    { term: "برد اصلی", weight: 5 },
    { term: "روی لوگو", weight: 5 },
    { term: "لوگو گیر", weight: 5 },
    { term: "ارم گیر", weight: 5 },
    { term: "بوت لوپ", weight: 5 },
    { term: "ریستارت", weight: 5 },
    { term: "خاموش روشن میشه", weight: 4 },
    { term: "مدام خاموش و روشن", weight: 5 },
    { term: "hdmi", weight: 5 },
    { term: "پورت", weight: 4 },
    { term: "usb", weight: 4 },
    { term: "فلش نمیخون", weight: 4 },
    { term: "ریموت کار نمیکن", weight: 4 },
    { term: "کنترل کار نمیکن", weight: 4 },
    { term: "دکمه ها کار نمیکن", weight: 4 },
    { term: "هنگ میکن", weight: 4 },
    { term: "چشمک میزن", weight: 3 },
    { term: "چند بار چشمک", weight: 4 },
    { term: "کد خطا", weight: 4 },
    { term: "سیستم عامل", weight: 3 },
    { term: "اندروید بالا نمیاد", weight: 4 },
  ],
  tcon: [
    { term: "تیکان", weight: 5 },
    { term: "tcon", weight: 5 },
    { term: "t con", weight: 5 },
    { term: "lvds", weight: 5 },
    { term: "دو تصویر", weight: 5 },
    { term: "دوتایی", weight: 5 },
    { term: "دوبل", weight: 5 },
    { term: "شبح", weight: 4 },
    { term: "سایه دار", weight: 4 },
    { term: "رنگ نگاتیو", weight: 5 },
    { term: "منفی شده", weight: 5 },
    { term: "سولاریزه", weight: 5 },
    { term: "سفید شده", weight: 4 },
    { term: "شیر رنگ", weight: 4 },
    { term: "کم رنگ", weight: 3 },
    { term: "نصف صفحه", weight: 4 },
    { term: "نیمه صفحه", weight: 4 },
    { term: "پرش تصویر", weight: 4 },
    { term: "تار شده", weight: 3 },
    { term: "لرزش تصویر", weight: 4 },
    { term: "بدون ضربه", weight: 3 },
  ],
  audio: [
    { term: "صدا نداره", weight: 4 },
    { term: "صدا قطع", weight: 5 },
    { term: "بی صدا", weight: 5 },
    { term: "تصویر داره صدا نداره", weight: 5 },
    { term: "تصویر سالم صدا ندار", weight: 5 },
    { term: "خش خش", weight: 5 },
    { term: "صدای خرخر", weight: 5 },
    { term: "اسپیکر", weight: 5 },
    { term: "بلندگو", weight: 5 },
    { term: "بوق میزنه", weight: 3 },
    { term: "نویز صدا", weight: 5 },
  ],
};

function matchesAny(text: string, patterns: string[]): boolean {
  return patterns.some((p) => text.includes(normalizePersianText(p)));
}

function buildDiagnosisResponse(
  key: ComponentDiagnosisKey,
  context: BotContext,
  extraNote?: string
): BotResponse {
  const nextContext: BotContext = {
    pendingQuestion: null,
    detectedKeys: Array.from(new Set([...context.detectedKeys, key])),
    lastDiagnosis: key,
    turnCount: context.turnCount + 1,
  };

  if (key === "panel") {
    return {
      reply:
        "بر اساس علائمی که شرح دادید، این مشکل به احتمال بسیار زیاد مربوط به **خرابی یا آسیب فیزیکی پنل (صفحه نمایش)** است.\n\n" +
        "⚠️ متأسفانه فیکس نوا **تعمیر یا تعویض پنل انجام نمی‌دهد** (شامل شکستگی، ضربه‌خوردگی، پخش رنگ جوهرمانند، آب‌خوردگی پایین صفحه و خطوط عمودی دائمی پس از ضربه یا تمیزکاری). تمرکز ما صرفاً روی تعمیرات تخصصی بردهای الکترونیکی و بک‌لایت در محل در تهران است.\n\n" +
        "اگر مطمئن نیستید که ضربه یا مایعی به صفحه رسیده است، می‌توانید جزئیات بیشتری بنویسید یا برای راهنمایی کوتاه با ما در تماس باشید.",
      diagnosisKey: "panel",
      diagnosisLabel: "خرابی پنل (خارج از خدمات فیکس نوا)",
      canRepair: false,
      showDirectContact: true,
      quickReplies: [
        "ضربه نخورده و تصویر فقط دوتایی شده",
        "صدا داره ولی تصویر سیاهه",
        "ایراد دیگری دارم",
      ],
      nextContext,
    };
  }

  const catalog: Record<
    Exclude<ComponentDiagnosisKey, "panel">,
    { label: string; text: string; handoff: string }
  > = {
    backlight: {
      label: "خرابی بک‌لایت (Backlight)",
      text:
        "بر اساس علائم گفته‌شده، محتمل‌ترین قطعه معیوب **مجموعه بک‌لایت (LEDهای نور پس‌زمینه)** است. " +
        "سوختن یک یا چند LED باعث سیاه شدن صفحه با وجود صدای سالم، آبی یا بنفش شدن رنگ تصویر، یا ایجاد لکه‌های روشن و تاریک می‌شود.\n\n" +
        "خبر خوب اینکه این ایراد **کاملاً در محل شما در شهر تهران** بدون نیاز به جابه‌جایی تلویزیون قابل تعمیر است (با تعویض کامل ست بک‌لایت و ضمانت خدمات).",
      handoff: "احتمال خرابی بک‌لایت — تصویر سیاه/تاریک یا آبی‌شده (تشخیص اولیه فیکس نوا بات).",
    },
    power: {
      label: "خرابی برد پاور (تغذیه)",
      text:
        "به احتمال زیاد ایراد از **برد پاور (تغذیه)** است. خاموشی کامل چراغ استندبای، تاخیر زیاد در روشن شدن، صدای تق‌تق/وزوز یا آسیب ناشی از نوسان برق از نشانه‌های کلاسیک این بخش است.\n\n" +
        "تعمیر و عیب‌یابی برد پاور **به‌صورت تخصصی در محل در سراسر تهران** و بدون حمل تلویزیون انجام می‌شود.",
      handoff: "احتمال خرابی برد پاور (تغذیه) — روشن نشدن یا خاموشی ناگهانی (تشخیص اولیه فیکس نوا بات).",
    },
    mainboard: {
      label: "خرابی مین‌برد (برد اصلی)",
      text:
        "علائمی که توضیح دادید معمولاً به **مین‌برد (برد اصلی)** مربوط می‌شود. گیر کردن روی لوگو، ریستارت‌های پی‌درپی، از کار افتادن پورت‌های HDMI/USB، پاسخ ندادن به ریموت یا چشمک‌زن شدن کد خطا اغلب از مین‌برد ناشی می‌شود.\n\n" +
        "این مورد در محدوده خدمات تخصصی فیکس نوا است و **در محل شما در تهران** بررسی و تعمیر می‌شود.",
      handoff: "احتمال خرابی مین‌برد — گیر روی لوگو / ریستارت / ایراد پورت‌ها (تشخیص اولیه فیکس نوا بات).",
    },
    tcon: {
      label: "خرابی برد تیکان / فلت LVDS",
      text:
        "از آنجایی که ضربه فیزیکی مطرح نیست، احتمال زیاد مربوط به **برد تیکان (T-Con) یا اتصالات LVDS** باشد. تصویر دوتایی (شبح‌دار)، رنگ‌های منفی/نگاتیو، شسته‌شدن رنگ یا نیمی از صفحه به‌صورت بهم‌ریخته معمولاً با تعمیر یا تعویض برد تیکان برطرف می‌شود.\n\n" +
        "این عیب بدون نیاز به تعویض پنل، **در محل شما در شهر تهران** قابل بررسی دقیق است.",
      handoff: "احتمال خرابی برد تیکان (T-Con) — دوتایی یا منفی شدن تصویر بدون ضربه (تشخیص اولیه فیکس نوا بات).",
    },
    audio: {
      label: "خرابی اسپیکر یا مدار صوتی مین‌برد",
      text:
        "با توجه به سالم بودن تصویر، مشکل از **اسپیکرها یا بخش آمپلی‌فایر صوتی روی مین‌برد** است. قطع کامل صدا یا صدای خش‌خش/نویز معمولاً پس از تست در محل کاملاً قابل رفع است.\n\n" +
        "فیکس نوا این تعمیر را **در محل شما در سراسر تهران** انجام می‌دهد.",
      handoff: "احتمال ایراد اسپیکر یا مدار صوتی مین‌برد — قطع یا خش‌خش صدا (تشخیص اولیه فیکس نوا بات).",
    },
  };

  const info = catalog[key];
  return {
    reply: `${extraNote ? extraNote + "\n\n" : ""}${info.text}`,
    diagnosisKey: key,
    diagnosisLabel: info.label,
    canRepair: true,
    handoffSummary: info.handoff,
    showDirectContact: true,
    quickReplies: ["محدوده سرویس شما کجاست؟", "آیا تعمیر در محل انجام می‌شود؟", "یک ایراد دیگر هم دارم"],
    nextContext,
  };
}

export function analyzeTvMessage(rawMessage: string, prevContext: BotContext): BotResponse {
  const cleaned = sanitizeInput(rawMessage, 320);
  const text = normalizePersianText(cleaned);

  if (!text) {
    return {
      reply: "لطفاً علامت یا مشکل تلویزیون خود را کوتاه بنویسید؛ مثلاً: «صدا داره ولی تصویر سیاهه» یا «روشن نمیشه».",
      quickReplies: INITIAL_QUICK_REPLIES,
      nextContext: prevContext,
    };
  }

  // 1. HIGHEST PRIORITY GUARDRAIL: DIY / Disassembly / Self-repair refusal
  if (matchesAny(text, DIY_PATTERNS)) {
    return {
      reply:
        "⛔ **هشدار ایمنی و محدودیت پشتیبانی:**\n" +
        "متأسفانه نمی‌توانم آموزش باز کردن تلویزیون، تعمیر شخصی یا راهنمای تعویض قطعات را ارائه دهم. " +
        "درون تلویزیون **خازن‌های ولتاژ بالای مرگبار** وجود دارند که حتی پس از کشیدن دوشاخه از برق نیز می‌توانند باعث برق‌گرفتگی شدید یا آسیب جدی شوند.\n\n" +
        "برای ایمنی شما، تمام تعمیرات تخصصی فیکس نوا توسط تکنسین مجرب در محل شما در تهران انجام می‌شود. می‌توانید همین حالا درخواست تعمیر را ثبت کنید یا با شماره **09905424886** در واتساپ، تلگرام، بله یا ایتا پیام دهید.",
      showDirectContact: true,
      quickReplies: ["ثبت ایراد برای عیب‌یابی اولیه", "شماره تماس و محدوده تهران"],
      nextContext: { ...prevContext, pendingQuestion: null, turnCount: prevContext.turnCount + 1 },
    };
  }

  // 2. Follow-up handling when waiting for clarifying answers (multi-turn context memory)
  if (prevContext.pendingQuestion === "no-picture-clarify") {
    const hasSound =
      text.includes("صدا دار") ||
      text.includes("صدایش میاد") ||
      text.includes("صدا میاد") ||
      text.includes("بله صدا") ||
      text.includes("اره صدا") ||
      (text.includes("صدا") && !text.includes("ندار") && !text.includes("قطع") && !text.includes("نمیاد"));
    const noSound =
      text.includes("صدا ندار") ||
      text.includes("بی صدا") ||
      text.includes("صدا هم ندار") ||
      text.includes("صدا قطع");
    const blink = text.includes("چشمک");
    const ledOff = text.includes("چراغ خاموش") || text.includes("هیچ چراغی") || text.includes("چراغ نداره");

    if (hasSound) {
      return buildDiagnosisResponse(
        "backlight",
        prevContext,
        "ممنون از توضیحتان! چون تلویزیون صدا دارد اما صفحه تصویر نمی‌دهد:"
      );
    }
    if (blink) {
      return buildDiagnosisResponse(
        "mainboard",
        prevContext,
        "با توجه به نداشتن تصویر و چشمک زدن چراغ استندبای (احتمال ورود دستگاه به حالت پروتکت برد پاور/بک‌لایت یا خطای مین‌برد):"
      );
    }
    if (noSound && ledOff) {
      return buildDiagnosisResponse(
        "power",
        prevContext,
        "چون هم تصویر، هم صدا و هم چراغ استندبای خاموش است:"
      );
    }
    if (noSound) {
      return buildDiagnosisResponse(
        "mainboard",
        prevContext,
        "با توجه به نبود همزمان صدا و تصویر (با احتمال درگیری مین‌برد یا برد پاور):"
      );
    }
  }

  if (prevContext.pendingQuestion === "dead-clarify") {
    if (text.includes("خاموش") || text.includes("روشن نمیش") || text.includes("هیچ") || text.includes("ندار")) {
      return buildDiagnosisResponse(
        "power",
        prevContext,
        "چون چراغ استندبای کاملاً خاموش است:"
      );
    }
    if (text.includes("چشمک")) {
      return buildDiagnosisResponse(
        "mainboard",
        prevContext,
        "چشمک زدن چراغ استندبای معمولاً نشانه کد خطا یا حالت پروتکت در مین‌برد/پاور/بک‌لایت است:"
      );
    }
    if (text.includes("ثابت") || text.includes("قرمز روشن") || text.includes("چراغ روشنه")) {
      return buildDiagnosisResponse(
        "mainboard",
        prevContext,
        "وقتی چراغ استندبای روشن و ثابت است اما تلویزیون پاسخ نمی‌دهد:"
      );
    }
  }

  if (prevContext.pendingQuestion === "lines-clarify") {
    const impact =
      text.includes("ضربه") ||
      text.includes("شکست") ||
      text.includes("اب") ||
      text.includes("مایع") ||
      text.includes("تمیز") ||
      text.includes("شیشه شوی") ||
      text.includes("اسپری") ||
      text.includes("بله") ||
      text.includes("اره");
    const noImpact =
      text.includes("خیر") ||
      text.includes("نه") ||
      text.includes("نخورد") ||
      text.includes("خود به خود") ||
      text.includes("ضربه نخورد");

    if (impact) {
      return buildDiagnosisResponse("panel", prevContext);
    }
    if (noImpact) {
      return buildDiagnosisResponse(
        "tcon",
        prevContext,
        "خوشبختانه چون ضربه یا آب‌خوردگی رخ نداده، ابتدا احتمال برد تیکان و فلت‌های ارتباطی بررسی می‌شود (در نظر داشته باشید اگر پس از تست فنی مشخص شود ایراد از پنل است، تعمیر پنل انجام نمی‌شود):"
      );
    }
  }

  // 3. Weighted Symptom Scoring
  const scores: Record<ComponentDiagnosisKey, number> = {
    panel: 0,
    backlight: 0,
    power: 0,
    mainboard: 0,
    tcon: 0,
    audio: 0,
  };

  for (const key of Object.keys(SYMPTOM_SCORES) as ComponentDiagnosisKey[]) {
    for (const item of SYMPTOM_SCORES[key]) {
      const normalizedTerm = normalizePersianText(item.term);
      if (text.includes(normalizedTerm)) {
        scores[key] += item.weight;
      }
    }
  }

  // Subtle disambiguation: if "صدا نداره" AND "تصویر نداره" together, penalize pure audio
  if (
    (text.includes("تصویر ندار") || text.includes("صفحه سیاه")) &&
    (text.includes("صدا ندار") || text.includes("بی صدا"))
  ) {
    scores.audio = 0;
    scores.power += 3;
    scores.mainboard += 2;
  }

  // If "ضربه نخورده" or "بدون ضربه", don't misclassify as panel
  if (text.includes("ضربه نخورد") || text.includes("بدون ضربه") || text.includes("ضربه ندید")) {
    scores.panel = Math.max(0, scores.panel - 8);
  }

  // Find highest scoring component
  const ranked = (Object.entries(scores) as Array<[ComponentDiagnosisKey, number]>).sort(
    (a, b) => b[1] - a[1]
  );
  const [topKey, topScore] = ranked[0];

  // Check for vague symptom phrases BEFORE low-confidence guess
  const isVagueNoPicture =
    (text.includes("تصویر ندار") ||
      text.includes("صفحه سیاه") ||
      text.includes("تصویر رفته") ||
      text.includes("تصویر قطع") ||
      text.includes("صفحه تاریک")) &&
    !text.includes("صدا") &&
    !text.includes("ابی") &&
    !text.includes("بنفش") &&
    !text.includes("لکه") &&
    !text.includes("بک لایت") &&
    scores.panel < 4;

  if (isVagueNoPicture) {
    return {
      reply:
        "برای اینکه دقیق‌تر راهنمایی‌تان کنم، لطفاً دو مورد کوتاه را مشخص کنید:\n" +
        "۱) آیا **صدای تلویزیون** پخش می‌شود یا صدا هم قطع است؟\n" +
        "۲) **چراغ استندبای** پایین تلویزیون خاموش است، ثابت است یا چشمک می‌زند؟",
      quickReplies: [
        "صدا داره ولی صفحه سیاهه",
        "صدا نداره و چراغ خاموشه",
        "صدا نداره و چراغ چشمک میزنه",
      ],
      nextContext: {
        ...prevContext,
        pendingQuestion: "no-picture-clarify",
        turnCount: prevContext.turnCount + 1,
      },
    };
  }

  const isVagueDead =
    (text.includes("روشن نمیش") || text.includes("کار نمیکن") || text.includes("خاموش شده")) &&
    !text.includes("چراغ") &&
    !text.includes("استندبای") &&
    !text.includes("تق تق") &&
    !text.includes("چشمک") &&
    !text.includes("صدا") &&
    scores.power < 5 &&
    scores.mainboard < 5;

  if (isVagueDead) {
    return {
      reply:
        "برای تشخیص دقیق‌تر بین **برد پاور** و **مین‌برد**:\n" +
        "وقتی تلویزیون به برق است، **چراغ استندبای (چراغ کوچک پایین صفحه)** چه وضعیتی دارد؟",
      quickReplies: [
        "چراغ استندبای کاملاً خاموشه",
        "چراغ قرمز چشمک میزنه",
        "چراغ روشنه ولی عکس‌العمل نداره",
      ],
      nextContext: {
        ...prevContext,
        pendingQuestion: "dead-clarify",
        turnCount: prevContext.turnCount + 1,
      },
    };
  }

  const isVagueLines =
    (text.includes("خط افتاد") || text.includes("خط دار") || text.includes("خط رنگی")) &&
    scores.panel < 4 &&
    scores.tcon < 4;

  if (isVagueLines) {
    return {
      reply:
        "ایجاد خط روی صفحه می‌تواند مربوط به **برد تیکان** یا **پنل** باشد.\n" +
        "آیا تلویزیون اخیراً **ضربه خورده** یا هنگام تمیز کردن **مایع/شیشه‌شوی** روی لبه پایین صفحه ریخته است؟",
      quickReplies: [
        "بله، ضربه یا آب‌خوردگی داشته",
        "خیر، خودبه‌خود و بدون ضربه پیش آمده",
      ],
      nextContext: {
        ...prevContext,
        pendingQuestion: "lines-clarify",
        turnCount: prevContext.turnCount + 1,
      },
    };
  }

  if (topScore >= 3) {
    return buildDiagnosisResponse(topKey, prevContext);
  }

  // 4. Service policy / Tehran coverage / Pricing / Contact info
  if (matchesAny(text, SERVICE_INFO_PATTERNS)) {
    const outOfTehran =
      text.includes("شهرستان") ||
      text.includes("کرج") ||
      text.includes("اصفهان") ||
      text.includes("شیراز") ||
      text.includes("مشهد") ||
      text.includes("تبریز") ||
      text.includes("قم") ||
      text.includes("پرند") ||
      text.includes("پردیس") ||
      text.includes("اسلامشهر") ||
      text.includes("ورامین") ||
      text.includes("شهریار");

    if (outOfTehran) {
      return {
        reply:
          "خدمات تخصصی **فیکس نوا** منحصراً در محدوده **شهر تهران** (شمال، غرب، شرق، مرکز و جنوب) و به‌صورت **تعمیر در محل** ارائه می‌شود و متأسفانه به سایر شهرها اعزام نداریم.\n\n" +
          "اگر دستگاه در محدوده تهران است، خوشحال می‌شوم ایرادش را همین‌جا بررسی کنم.",
        showDirectContact: true,
        quickReplies: INITIAL_QUICK_REPLIES.slice(0, 4),
        nextContext: { ...prevContext, pendingQuestion: null, turnCount: prevContext.turnCount + 1 },
      };
    }

    if (text.includes("هزینه") || text.includes("قیمت") || text.includes("تعرفه") || text.includes("چقدر")) {
      return {
        reply:
          "هزینه تعمیر بسته به **برند، سایز، مدل دقیق و نوع قطعه معیوب** (بک‌لایت، برد پاور، مین‌برد یا تیکان) متفاوت است.\n\n" +
          "کافی است مدل دستگاه و شرح ایراد را در فرم درخواست تعمیر ثبت کنید و از طریق واتساپ، تلگرام، بله یا ایتا به شماره **09905424886** بفرستید تا پیش‌برآورد شفاف قبل از اعزام اعلام شود.\n\n" +
          "یادآوری: تمام تعمیرات **در محل و فقط در تهران** انجام می‌شود و خدمات پنل ارائه نمی‌گردد.",
        showDirectContact: true,
        quickReplies: ["صدا داره ولی تصویر سیاهه", "تلویزیون روشن نمیشه"],
        nextContext: { ...prevContext, pendingQuestion: null, turnCount: prevContext.turnCount + 1 },
      };
    }

    return {
      reply:
        `**فیکس نوا (${SITE_CONFIG.brandEn})** با **بیش از ۱۷ سال سابقه تخصصی** خدمات زیر را ارائه می‌دهد:\n` +
        "• فقط در محدوده **شهر تهران** (شمال، غرب، شرق، مرکز و جنوب)\n" +
        "• **تعمیر کامل در محل** بدون نیاز به جابه‌جایی تلویزیون\n" +
        "• پشتیبانی از سامسونگ، ال‌جی، سونی، ایکس‌ویژن، اسنوا، جی‌پلاس، تی‌سی‌ال، دوو، فیلیپس، پاناسونیک\n" +
        "• **عدم ارائه** خدمات تعمیر یا تعویض پنل\n" +
        `• پشتیبانی رسمی (واتساپ، تلگرام، بله، ایتا): **${SITE_CONFIG.phoneLocal}**\n` +
        `• ساعات کاری: ${SITE_CONFIG.serviceHours}`,
      showDirectContact: true,
      quickReplies: INITIAL_QUICK_REPLIES.slice(0, 4),
      nextContext: { ...prevContext, pendingQuestion: null, turnCount: prevContext.turnCount + 1 },
    };
  }

  // 5. Off-topic guardrail (other appliances or unrelated queries)
  if (matchesAny(text, OFF_TOPIC_PATTERNS)) {
    return {
      reply:
        "من **فیکس نوا بات** هستم و فقط برای **عیب‌یابی تخصصی تلویزیون** و پاسخ به سوالات مربوط به خدمات فیکس نوا (تهران، در محل، بدون تعمیر/تعویض پنل) طراحی شده‌ام.\n\n" +
        "اگر تلویزیون شما مشکلی دارد، علامت آن را بنویسید تا در چند ثانیه بررسی کنیم.",
      quickReplies: INITIAL_QUICK_REPLIES.slice(0, 4),
      nextContext: { ...prevContext, pendingQuestion: null, turnCount: prevContext.turnCount + 1 },
    };
  }

  // 6. Greetings / thanks
  if (matchesAny(text, GREETING_PATTERNS)) {
    return {
      reply:
        "سلام! خوش آمدید به **فیکس نوا بات** 👋\n" +
        "می‌توانم در چند ثانیه ایراد احتمالی تلویزیون شما را تشخیص دهم و بگویم آیا در محل (در تهران) قابل تعمیر است یا نه.\n\n" +
        "لطفاً علامت دستگاه را بنویسید یا یکی از گزینه‌های سریع زیر را انتخاب کنید:",
      quickReplies: INITIAL_QUICK_REPLIES.slice(0, 5),
      nextContext: { ...prevContext, pendingQuestion: null, turnCount: prevContext.turnCount + 1 },
    };
  }

  // 7. Fallback — polite scope redirect to TV diagnostics
  return {
    reply:
      "من فقط برای **عیب‌یابی تخصصی تلویزیون** و راهنمایی درباره خدمات فیکس نوا در تهران تنظیم شده‌ام.\n\n" +
      "لطفاً علامت تلویزیون را کمی دقیق‌تر توضیح دهید (مثلاً وضعیت تصویر، صدا، چراغ استندبای یا وجود ضربه) یا یکی از گزینه‌های زیر را بزنید:",
    quickReplies: INITIAL_QUICK_REPLIES,
    nextContext: { ...prevContext, pendingQuestion: null, turnCount: prevContext.turnCount + 1 },
  };
}
