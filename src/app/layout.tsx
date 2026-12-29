import type { Metadata, Viewport } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { AmbientGlowLoader } from "@/components/AmbientGlowLoader";
import { FixNovaBotLoader } from "@/components/FixNovaBotLoader";
import { LaunchSplash } from "@/components/LaunchSplash";
import { OfflineGuard } from "@/components/OfflineGuard";
import { NativeShellBridge } from "@/components/NativeShellBridge";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { SITE_CONFIG } from "@/data/site";
import { IS_CAPACITOR_BUILD } from "@/lib/paths";

// Single variable font covering both Persian/Arabic and clean geometric Latin glyphs
// (eliminates 4 extra .woff2 font requests from Plus Jakarta Sans on restricted networks).
const vazirmatn = Vazirmatn({
  subsets: ["arabic"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-vazirmatn",
  preload: true,
});

export const viewport: Viewport = {
  themeColor: "#121216",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: "فیکس نوا (fixnova) | تعمیرات تخصصی تلویزیون در محل در تهران (+۱۷ سال سابقه)",
    template: "%s | فیکس نوا",
  },
  description:
    "تعمیر تخصصی تلویزیون در محل در سراسر تهران با بیش از ۱۷ سال سابقه. تعمیر بک‌لایت، برد پاور، مین‌برد و تیکان سامسونگ، ال‌جی، سونی، ایکس‌ویژن و اسنوا بدون جابه‌جایی. تعمیر و تعویض پنل انجام نمی‌شود.",
  keywords: [
    "تعمیر تلویزیون در تهران",
    "تعمیرات تلویزیون در محل تهران",
    "تعمیر تخصصی تلویزیون",
    "تعمیر بک لایت تلویزیون در محل",
    "تعمیر برد تلویزیون سامسونگ ال جی سونی",
    "تعمیرکار سیار تلویزیون تهران",
    "فیکس نوا",
    "fixnova",
  ],
  alternates: {
    canonical: SITE_CONFIG.domain,
  },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: SITE_CONFIG.domain,
    siteName: "فیکس نوا | fixnova",
    title: "فیکس نوا | تعمیرات تخصصی تلویزیون در محل تهران",
    description:
      "بیش از ۱۷ سال سابقه تعمیر تخصصی تلویزیون در محل در سراسر تهران. بدون جابه‌جایی، بدون خدمات تعمیر یا تعویض پنل.",
    images: [
      {
        url: "/icon-1024.png",
        width: 1024,
        height: 1024,
        alt: "لوگوی فیکس نوا (fixnova)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "فیکس نوا | تعمیرات تخصصی تلویزیون در محل تهران",
    description:
      "تعمیر بک‌لایت، برد پاور، مین‌برد و تیکان تلویزیون در محل در سراسر تهران. پشتیبانی: 09905424886",
    images: ["/icon-1024.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  // Google Search Console verification — uncomment and paste your verification token:
  // verification: {
  //   google: "PASTE_GOOGLE_SITE_VERIFICATION_TOKEN_HERE",
  // },
};

const CSP_POLICY = [
  "default-src 'self' https://localhost capacitor://localhost",
  "script-src 'self' 'unsafe-inline' https://trustseal.enamad.ir",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://trustseal.enamad.ir",
  "font-src 'self' data:",
  "connect-src 'self' https://fixnova.ir https://trustseal.enamad.ir",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem("fixnova-theme");var t=(s==="light"||s==="dark")?s:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme="dark";}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      suppressHydrationWarning
      className={`${vazirmatn.variable} h-full`}
    >
      <head>
        <meta httpEquiv="Content-Security-Policy" content={CSP_POLICY} />
        <script
          // Synchronous pre-paint theme init to follow OS preference / localStorage with zero FOUC
          dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }}
        />
        {IS_CAPACITOR_BUILD && (
          <script
            // Synchronous pre-paint check so repeat in-session page loads never flash splash
            dangerouslySetInnerHTML={{
              __html:
                'try{if(sessionStorage.getItem("fixnova_splash_shown_v1")==="1"){document.documentElement.dataset.splashDone="1"}}catch(e){}',
            }}
          />
        )}
      </head>
      <body className="native-app-shell relative min-h-full overflow-x-clip bg-[#121216] text-[#F4F3F1] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:right-4 focus:z-[100] focus:rounded-xl focus:bg-[#FFA069] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#121216]"
        >
          رفتن به محتوای اصلی
        </a>
        <LaunchSplash />
        <NativeShellBridge />
        <OfflineGuard />
        <ThemeSwitcher />
        {/* Strictly isolated fixed ambient background glow canvas */}
        <div aria-hidden="true" className="bg-ambient-canvas" />
        <AmbientGlowLoader />
        <MotionProvider>
          <div className="safe-area-root relative z-10 flex min-h-svh flex-col">
            {children}
          </div>
          <FixNovaBotLoader />
        </MotionProvider>
      </body>
    </html>
  );
}
