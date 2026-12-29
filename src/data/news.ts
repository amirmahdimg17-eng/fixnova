/**
 * ============================================================
 * FIXNOVA TV & DISPLAY NEWS DATA LAYER
 * ------------------------------------------------------------
 * To publish a new article:
 * 1. Append a new `NewsItem` object to the TOP of `NEWS_ITEMS`.
 * 2. Run `npm run build` (static export regenerates `/news/`,
 *    `/news/[slug]/`, and `sitemap.xml` automatically).
 * 3. Keep proper Persian ZWNJ and never use Arabic ي / ك.
 * ============================================================
 */

export const NEWS_CATEGORIES = [
  "معرفی مدل جدید",
  "قیمت و بازار",
  "تکنولوژی پنل",
] as const;

export type NewsCategory = (typeof NEWS_CATEGORIES)[number];

export interface NewsSpecRow {
  label: string;
  value: string;
}

export interface NewsBodySection {
  heading?: string;
  paragraphs: string[];
}

export interface NewsItem {
  /** URL slug used at /news/[slug]/ (lowercase kebab-case English) */
  slug: string;
  /** Headline in clean Persian with ZWNJ */
  title: string;
  /** Short 1-2 sentence summary shown on cards and meta description */
  summary: string;
  /** Structured body sections rendered cleanly on the detail page */
  body: NewsBodySection[];
  /** ISO 8601 publication date (YYYY-MM-DD) for JSON-LD and sorting */
  publishedAt: string;
  /** Human-readable Jalali date displayed in the UI */
  persianDate: string;
  /** Brand name in Persian (e.g., سامسونگ, ال‌جی, سونی, تی‌سی‌ال, هایسنس) */
  brand: string;
  /** Optional matching brand slug in src/data/brands.ts for internal repair linking */
  relatedBrandSlug?: string;
  /** News category used in filter tabs */
  category: NewsCategory;
  /** Optional structured key-value technical specifications table */
  specs?: NewsSpecRow[];
  /** Optional note clarifying announced/reference status of specs or pricing */
  specsNote?: string;
  /** Optional visual asset path under public/ (defaults to clean Fixnova brand graphic when omitted) */
  image?: string;
  /** Descriptive Persian alt text for image / cover */
  imageAlt: string;
  /** Search and topic tags */
  tags: string[];
  /** Approximate reading time in Persian */
  readingTime: string;
}

export const NEWS_ITEMS: NewsItem[] = [
  {
    slug: "samsung-vision-ai-oled-neo-qled-overview",
    title: "مروری بر نسل جدید تلویزیون‌های OLED و Neo QLED سامسونگ با پردازش تصویر هوشمند",
    summary:
      "بررسی ویژگی‌های کلیدی اعلام‌شده در سری‌های جدید سامسونگ شامل ارتقای پردازشگرهای هوش مصنوعی، مدیریت انعکاس نور محیط و نکات نگهداری برد و تغذیه در استفاده روزمره.",
    body: [
      {
        paragraphs: [
          "سامسونگ در نسل تازه‌ی تلویزیون‌های OLED و Neo QLED خود تمرکز ویژه‌ای بر پردازش هوشمند تصویر در لحظه و کاهش انعکاس نور در فضاهای روشن گذاشته است. طبق مشخصات اعلام‌شده توسط این شرکت، پردازشگرهای جدید با تحلیل فریم‌به‌فریم محتوا، کنتراست، عمق رنگ مشکی و وضوح تصویرهای کم‌کیفیت را بهبود می‌دهند.",
          "در کنار پیشرفت کیفیت تصویر، استفاده از نوردهی موضعی دقیق‌تر (Mini-LED) در مدل‌های Neo QLED باعث شده مصرف انرژی و کنترل حرارت ناحیه‌ای اهمیت بیشتری پیدا کند؛ موضوعی که در طول عمر بخش بک‌لایت و برد پاور نیز نقش مستقیم دارد.",
        ],
      },
      {
        heading: "تغییرات مهم در بخش تصویر و صدا",
        paragraphs: [
          "پوشش ضدبازتاب مات در برخی سری‌های پرچمدار باعث می‌شود در اتاق‌های پرنور تهران و زیر نور مستقیم پنجره، تصویر خواناتر باقی بماند و نیاز به بالا بردن مداوم نور پس‌زمینه (Backlight) تا ۱۰۰ درصد کاهش یابد.",
          "در بخش صدا نیز پردازش فضایی هوشمند، دیالوگ‌ها را از نویز پس‌زمینه تفکیک می‌کند تا در حجم صدای متوسط، وضوح گفتار حفظ شود.",
        ],
      },
      {
        heading: "توصیه فنی فیکس نوا برای دارندگان مدل‌های جدید",
        paragraphs: [
          "بیشترین مراجعات تعمیر برد پاور و بک‌لایت در تلویزیون‌های بالارده به نوسان برق شهری و تنظیم نور پس‌زمینه روی حداکثر مقدار در تمام ساعات شبانه‌روز برمی‌گردد. استفاده از محافظ برق استاندارد و تنظیم روشنایی متناسب با نور اتاق، طول عمر قطعات الکترونیکی دستگاه را به‌طور محسوسی افزایش می‌دهد.",
        ],
      },
    ],
    publishedAt: "2026-12-28",
    persianDate: "۷ دی ۱۴۰۵",
    brand: "سامسونگ",
    relatedBrandSlug: "samsung",
    category: "معرفی مدل جدید",
    specs: [
      { label: "نوع پنل (اعلام‌شده)", value: "QD-OLED / Neo QLED (Mini-LED)" },
      { label: "رزولوشن", value: "4K UHD و 8K در سری‌های پرچمدار" },
      { label: "نرخ نوسازی", value: "تا ۱۴۴ هرتز (در سایزهای منتخب)" },
      { label: "سایزهای رایج", value: "۵۵، ۶۵، ۷۵ و ۸۵ اینچ" },
      { label: "وضعیت قیمت بازار ایران", value: "متغیر بر اساس سری، گارانتی و نرخ روز (بدون درج قیمت فرضی)" },
    ],
    specsNote:
      "مشخصات فوق بر اساس اطلاعات فنی اعلام‌شده در معرفی نسل جدید است و به دلیل نوسان بازار، قیمت دقیق ریالی درج نشده است.",
    imageAlt: "گرافیک تخصصی معرفی نسل جدید تلویزیون‌های OLED و Neo QLED سامسونگ در بخش اخبار فیکس نوا",
    tags: ["سامسونگ", "OLED", "Neo QLED", "پردازش هوشمند"],
    readingTime: "۳ دقیقه مطالعه",
  },
  {
    slug: "lg-oled-evo-brightness-and-backlight-care",
    title: "تکامل روشنایی در پنل‌های جدید OLED ال‌جی و مقایسه آن با عمر بک‌لایت LED",
    summary:
      "نگاهی فنی به معماری افزایش روشنایی در پنل‌های OLED جدید ال‌جی، تفاوت ساختاری آن با تلویزیون‌های LED/Mini-LED و نشانه‌هایی که پیش از خرابی بک‌لایت یا برد پاور باید بشناسید.",
    body: [
      {
        paragraphs: [
          "در تلویزیون‌های امروزی دو معماری اصلی تصویر دیده می‌شود: پنل‌های خودتابش (OLED) که هر پیکسل نور خود را به‌صورت مستقل تولید می‌کند و پنل‌های مبتنی بر نور پس‌زمینه (LED و Mini-LED) که از شاخه‌های بک‌لایت برای روشن‌کردن صفحه کمک می‌گیرند.",
          "ال‌جی در نسل‌های جدید OLED evo با بهبود ساختار لایه‌های نوری و کنترل حرارتی بهتر، روشنایی حداکثری را بدون افزایش متناسب مصرف توان بالا برده است. این پیشرفت به کاهش استهلاک حرارتی پنل و ثبات رنگ در استفاده طولانی کمک می‌کند.",
        ],
      },
      {
        heading: "تفاوت نگهداری و علائم هشداردهنده در LED و OLED",
        paragraphs: [
          "در تلویزیون‌های LED (از جمله سری‌های پرفروش ال‌جی، سامسونگ و ایکس‌ویژن)، آبی یا بنفش شدن رنگ تصویر، ایجاد لکه‌های روشن دایره‌ای یا قطع شدن تصویر با باقی ماندن صدا، نشانه‌ی اصلی فرسودگی بک‌لایت است که در محل مشتری قابل تعویض است.",
          "در مقابل، خاموش شدن ناگهانی یا روشن نشدن چراغ استندبای اغلب به برد پاور مربوط می‌شود. توجه داشته باشید در هر دو معماری، شکستگی یا آسیب فیزیکی پنل خارج از خدمات تعمیر فیکس نوا است.",
        ],
      },
    ],
    publishedAt: "2026-12-25",
    persianDate: "۴ دی ۱۴۰۵",
    brand: "ال‌جی",
    relatedBrandSlug: "lg",
    category: "تکنولوژی پنل",
    specs: [
      { label: "معماری مورد بررسی", value: "OLED evo در مقایسه با LED / Mini-LED" },
      { label: "رزولوشن استاندارد", value: "4K UHD (3840×2160)" },
      { label: "نرخ نوسازی رایج", value: "۱۲۰ تا ۱۴۴ هرتز در مدل‌های میان‌رده رو به بالا و پرچمدار" },
      { label: "بخش‌های قابل تعمیر در محل", value: "بک‌لایت (در LED)، برد پاور، مین‌برد و تیکان" },
      { label: "محدوده خدمات", value: "فقط در شهر تهران — بدون تعمیر یا تعویض پنل" },
    ],
    specsNote:
      "این مطلب جنبه آموزشی و مقایسه فنی دارد؛ مشخصات دقیق هر مدل ممکن است بسته به منطقه عرضه و سال تولید متفاوت باشد.",
    imageAlt: "مقایسه فنی پنل‌های جدید OLED evo ال‌جی و فناوری بک‌لایت LED در مجله خبری فیکس نوا",
    tags: ["ال‌جی", "OLED evo", "بک‌لایت", "تکنولوژی پنل"],
    readingTime: "۳ دقیقه مطالعه",
  },
];

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return NEWS_ITEMS.find((item) => item.slug === slug);
}

export function getSortedNews(): NewsItem[] {
  return [...NEWS_ITEMS].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt)
  );
}
