"use client";

import { useEffect, useState } from "react";
import { SITE_CONFIG } from "@/data/site";
import { IS_CAPACITOR_BUILD } from "@/lib/paths";
import { FixnovaMark } from "./FixnovaMark";

const SPLASH_SESSION_KEY = "fixnova_splash_shown_v1";

/**
 * Ultra-smooth GPU-accelerated intro / splash screen for the Capacitor Android app.
 * - Defaults to visible on frame 0 when IS_CAPACITOR_BUILD is true (home page never flashes first).
 * - Displays the custom Fixnova geometric logo mark with a soft pastel-orange glow,
 *   smoothly writes/types in «فیکس نوا» and "FIXNOVA", then cross-fades cleanly into the app.
 * - A synchronous pre-paint <script> in layout.tsx sets html[data-splash-done="1"] on repeat
 *   in-session page loads so navigating between brand pages never replays the intro.
 */
export function LaunchSplash() {
  const [phase, setPhase] = useState<"enter" | "exit" | "done">(
    IS_CAPACITOR_BUILD ? "enter" : "done"
  );

  useEffect(() => {
    if (process.env.NEXT_PUBLIC_IS_CAPACITOR !== "true") return;

    let cancelled = false;
    let enterTimer: number | null = null;
    let unmountTimer: number | null = null;

    // Hide the native Android splash right as our animated splash is already painted
    import("@capacitor/splash-screen")
      .then(({ SplashScreen }) => {
        window.requestAnimationFrame(() => {
          SplashScreen.hide({ fadeOutDuration: 100 }).catch(() => {});
        });
      })
      .catch(() => {});

    // Play the intro once per cold app launch session
    try {
      if (window.sessionStorage.getItem(SPLASH_SESSION_KEY) === "1") {
        window.requestAnimationFrame(() => {
          if (!cancelled) setPhase("done");
        });
        return () => {
          cancelled = true;
        };
      }
      window.sessionStorage.setItem(SPLASH_SESSION_KEY, "1");
    } catch {
      // Proceed with intro if storage is unavailable
    }

    // Hold long enough for the logo entrance + write-in reveal to finish smoothly
    enterTimer = window.setTimeout(() => {
      if (!cancelled) setPhase("exit");
    }, 1550);

    unmountTimer = window.setTimeout(() => {
      if (!cancelled) {
        document.documentElement.dataset.splashDone = "1";
        setPhase("done");
      }
    }, 2050);

    return () => {
      cancelled = true;
      if (enterTimer !== null) window.clearTimeout(enterTimer);
      if (unmountTimer !== null) window.clearTimeout(unmountTimer);
    };
  }, []);

  if (phase === "done") return null;

  const isExiting = phase === "exit";

  return (
    <div
      id="fixnova-launch-splash"
      aria-hidden="true"
      className={`fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#121216] transition-opacity duration-[480ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isExiting ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {/* Subtle centered pastel-orange glassmorphic halo */}
      <div
        className="pointer-events-none absolute h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(255,160,105,0.26)_0%,rgba(255,160,105,0.06)_45%,transparent_72%)]"
        style={{
          transform: isExiting ? "scale(1.18) translateZ(0)" : "scale(1) translateZ(0)",
          transition: "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      />

      <div className="relative flex flex-col items-center">
        {/* Custom Fixnova geometric emblem */}
        <div className="splash-logo-enter">
          <FixnovaMark
            framed
            className="h-24 w-24 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_24px_60px_-14px_rgba(255,160,105,0.38)]"
          />
        </div>

        {/* Persian brand name smooth right-to-left write-in reveal */}
        <div
          dir="rtl"
          className="splash-write-rtl mt-6 flex items-baseline gap-1.5 px-2 text-4xl font-bold"
        >
          <span className="text-[#F4F3F1]">{SITE_CONFIG.brandFaPart1}</span>
          <span className="text-[#FFA069] brand-orange-glow">
            {SITE_CONFIG.brandFaPart2}
          </span>
        </div>

        {/* Latin brand name smooth left-to-right write-in reveal */}
        <div
          dir="ltr"
          className="splash-write-ltr font-latin mt-1.5 inline-flex items-center px-1 text-xs font-semibold uppercase tracking-[0.44em]"
        >
          <span className="text-[#F4F3F1]/90">{SITE_CONFIG.brandEnPart1}</span>
          <span className="text-[#FFA069]">{SITE_CONFIG.brandEnPart2}</span>
        </div>
      </div>
    </div>
  );
}
