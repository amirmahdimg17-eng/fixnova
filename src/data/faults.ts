export type FaultIconKey =
  | "backlight"
  | "power"
  | "mainboard"
  | "tcon"
  | "audio"
  | "blink"
  | "restart";

export interface FaultItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  symptomSummary: string;
  icon: FaultIconKey;
  accentLabel: string;
}

export const REPAIRABLE_FAULTS: FaultItem[] = [
  {
    id: "backlight",
    title: "تعمیر و تعویض بک‌لایت",
    subtitle: "Backlight Failure",
    description:
      "صدا دارید اما صفحه تاریک یا کاملاً سیاه است، تصویر آبی یا بنفش شده، یا نور صفحه لکه‌دار و چشمک‌زن شده است.",
    symptomSummary: "تلویزیون صدا دارد ولی صفحه تاریک/آبی شده است (احتمال خرابی بک‌لایت).",
    icon: "backlight",
    accentLabel: "رایج‌ترین ایراد",
  },
  {
    id: "power",
    title: "تعمیر برد پاور (تغذیه)",
    subtitle: "Power Supply Board",
    description:
      "تلویزیون کاملاً خاموش است، چراغ استندبای روشن نمی‌شود، دیر روشن می‌شود یا از پشت دستگاه صدای تق‌تق شنیده می‌شود.",
    symptomSummary: "تلویزیون روشن نمی‌شود یا چراغ استندبای خاموش است (احتمال ایراد برد پاور).",
    icon: "power",
    accentLabel: "تعمیر تخصصی",
  },
  {
    id: "mainboard",
    title: "تعمیر مین‌برد (برد اصلی)",
    subtitle: "Mainboard",
    description:
      "گیر کردن روی لوگو، کار نکردن پورت‌های HDMI/USB، عمل نکردن ریموت یا هنگ کردن سیستم‌عامل هوشمند تلویزیون.",
    symptomSummary: "تلویزیون روی لوگو می‌ماند یا پورت‌های HDMI/ریموت کار نمی‌کنند (احتمال ایراد مین‌برد).",
    icon: "mainboard",
    accentLabel: "دقت مهندسی",
  },
  {
    id: "tcon",
    title: "تعمیر برد تیکان",
    subtitle: "T-Con Board / LVDS",
    description:
      "دوتایی شدن تصویر، رنگ‌های منفی و غیرطبیعی، بهم‌ریختگی نیمی از صفحه یا پرش تصویر بدون هیچ ضربه فیزیکی.",
    symptomSummary: "تصویر دوتایی یا رنگ‌ها غیرطبیعی و منفی شده‌اند بدون ضربه (احتمال ایراد برد تیکان).",
    icon: "tcon",
    accentLabel: "بدون تعویض پنل",
  },
  {
    id: "sound-no-picture",
    title: "صدا دارد ولی تصویر ندارد",
    subtitle: "Sound Without Picture",
    description:
      "کانال‌ها عوض می‌شوند و صدا عادی پخش می‌شود، اما هیچ تصویری دیده نمی‌شود یا فقط هنگام روشن شدن یک لحظه نور می‌زند.",
    symptomSummary: "تلویزیون صدا دارد ولی تصویر نمایش داده نمی‌شود.",
    icon: "audio",
    accentLabel: "عیب‌یابی سریع",
  },
  {
    id: "standby-blink",
    title: "چشمک زدن چراغ استندبای",
    subtitle: "Standby LED Blinking",
    description:
      "چراغ قرمز یا سفید پایین تلویزیون با ریتم مشخصی چشمک می‌زند (به‌ویژه در سونی و پاناسونیک) و دستگاه وارد حالت پروتکت می‌شود.",
    symptomSummary: "چراغ استندبای تلویزیون چشمک می‌زند و روشن نمی‌شود.",
    icon: "blink",
    accentLabel: "کدخوانی خطا",
  },
  {
    id: "auto-restart",
    title: "ریستارت و خاموشی خودکار",
    subtitle: "Auto Restart / Boot-Loop",
    description:
      "تلویزیون چند لحظه یا چند دقیقه بعد از روشن شدن خودبه‌خود خاموش و دوباره روشن می‌شود و در چرخه ریستارت گیر می‌کند.",
    symptomSummary: "تلویزیون به‌صورت خودکار خاموش و روشن (ریستارت) می‌شود.",
    icon: "restart",
    accentLabel: "رفع در محل",
  },
];
