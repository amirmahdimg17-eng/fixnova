export interface TehranZone {
  id: string;
  region: string;
  regionEn: string;
  neighborhoods: string[];
}

export const TEHRAN_ZONES: TehranZone[] = [
  {
    id: "north",
    region: "شمال تهران",
    regionEn: "North Tehran",
    neighborhoods: ["تجریش", "نیاوران", "زعفرانیه", "ولنجک", "فرمانیه", "الهیه", "قیطریه", "پاسداران", "دروس", "ازگل"],
  },
  {
    id: "west",
    region: "غرب تهران",
    regionEn: "West Tehran",
    neighborhoods: ["سعادت‌آباد", "شهرک غرب", "پونک", "صادقیه", "ستارخان", "جنت‌آباد", "تهرانسر", "چیتگر", "مرزداران", "اکباتان"],
  },
  {
    id: "east",
    region: "شرق تهران",
    regionEn: "East Tehran",
    neighborhoods: ["تهرانپارس", "نارمک", "پیروزی", "رسالت", "مجیدیه", "نیروی هوایی", "هروی", "حکیمیه", "لویزان", "شمس‌آباد"],
  },
  {
    id: "central",
    region: "مرکز تهران",
    regionEn: "Central Tehran",
    neighborhoods: ["ونک", "یوسف‌آباد", "امیرآباد", "میرداماد", "سهروردی", "عباس‌آباد", "ولیعصر", "انقلاب", "فاطمی", "مطهری"],
  },
  {
    id: "south",
    region: "جنوب تهران",
    regionEn: "South Tehran",
    neighborhoods: ["شهرری", "نازی‌آباد", "جوادیه", "یاخچی‌آباد", "افسریه", "کیانشهر", "مشریه", "خزانه", "دولت‌آباد", "شوش"],
  },
];
