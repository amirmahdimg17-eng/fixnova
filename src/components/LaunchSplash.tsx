"use client";

import { useEffect, useState } from "react";
import { SITE_CONFIG } from "@/data/site";
import { IS_CAPACITOR_BUILD } from "@/lib/paths";

const SPLASH_SESSION_KEY = "fixnova_splash_shown_v1";

/**
 * Ultra-smooth GPU-accelerated splash screen for the Capacitor Android app.
 * - Rendered IMMEDIATELY on frame 0 when IS_CAPACITOR_BUILD is true (never flashes home page first).
 * - A synchronous <script> in layout.tsx sets html[data-splash-done="1"] on repeat in-session
 *   page loads so navigating to brand pages hides the splash on frame 0 with zero flicker.
 * - Hides the native Android splash right after mount and unmounts cleanly after fade-out.
 * - Returns null immediately on web/GitHub Pages builds so web LCP stays 100.
 */
export function LaunchSplash() {
  const [phase, setPhase] = useState<"enter" | "exit" | "done">(
    IS_CAPACITOR_BUILD ? "enter" : "done"
  );

  useEffect(() => {
    if (!IS_CAPACITOR_BUILD) return;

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

    // Check if intro was already played during this app launch session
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

    enterTimer = window.setTimeout(() => {
      if (!cancelled) setPhase("exit");
    }, 1250);

    unmountTimer = window.setTimeout(() => {
      if (!cancelled) {
        document.documentElement.dataset.splashDone = "1";
        setPhase("done");
      }
    }, 1720);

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
      className={`fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#121216] transition-opacity duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isExiting ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {/* Subtle centered pastel-orange glassmorphic halo */}
      <div
        className="pointer-events-none absolute h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(255,160,105,0.26)_0%,rgba(255,160,105,0.06)_45%,transparent_72%)]"
        style={{
          transform: isExiting ? "scale(1.18) translateZ(0)" : "scale(1) translateZ(0)",
          transition: "transform 450ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      />

      <div className="splash-logo-enter relative flex flex-col items-center">
        {/* Stylized Fixnova emblem */}
        <div className="flex h-20 w-20 items-center justify-center rounded-[26px] border border-white/15 bg-white/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_20px_50px_-15px_rgba(255,160,105,0.35)]">
          <span dir="ltr" className="font-latin text-3xl font-extrabold tracking-tight">
            <span className="text-[#F4F3F1]">f</span>
            <span className="text-[#FFA069]">n</span>
          </span>
        </div>

        {/* Persian brand name reveal */}
        <div dir="rtl" className="splash-word-enter mt-5 flex items-baseline gap-1.5 text-4xl font-bold">
          <span className="text-[#F4F3F1]">{SITE_CONFIG.brandFaPart1}</span>
          <span className="text-[#FFA069] brand-orange-glow">{SITE_CONFIG.brandFaPart2}</span>
        </div>

        {/* Geometric Latin brand reveal */}
        <div
          dir="ltr"
          className="splash-sub-enter font-latin mt-1 text-xs font-semibold uppercase tracking-[0.42em]"
        >
          <span className="text-[#F4F3F1]/90">{SITE_CONFIG.brandEnPart1}</span>
          <span className="text-[#FFA069]">{SITE_CONFIG.brandEnPart2}</span>
        </div>
      </div>
    </div>
  );
}
