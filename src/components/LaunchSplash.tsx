"use client";

import { useEffect, useState } from "react";
import { SITE_CONFIG } from "@/data/site";

const SPLASH_SESSION_KEY = "fixnova_splash_shown_v1";

/**
 * Ultra-smooth GPU-accelerated splash screen that seamlessly takes over from the
 * native Android 12+ splash screen once per app launch.
 * - Calls SplashScreen.hide() on the first painted frame so the handoff is invisible.
 * - Only runs inside Capacitor native builds OR once per session.
 * - Completely unmounts after cross-fading out to free GPU & DOM memory (CLS = 0).
 */
export function LaunchSplash() {
  const [phase, setPhase] = useState<"idle" | "enter" | "exit" | "done">("idle");

  useEffect(() => {
    let cancelled = false;
    let enterTimer: number | null = null;
    let unmountTimer: number | null = null;

    const run = async () => {
      let isNative = false;
      try {
        const { Capacitor } = await import("@capacitor/core");
        isNative = Capacitor.isNativePlatform();
      } catch {
        isNative = false;
      }

      // Only show the animated takeover splash inside the native app (keeps web LCP instant!).
      if (!isNative) {
        if (!cancelled) setPhase("done");
        return;
      }

      // Hide native Android splash on the exact first rendered frame
      try {
        const { SplashScreen } = await import("@capacitor/splash-screen");
        window.requestAnimationFrame(() => {
          SplashScreen.hide({ fadeOutDuration: 120 }).catch(() => {});
        });
      } catch {
        // Ignore
      }

      // Show only once per cold launch (not on internal page navigations)
      try {
        if (window.sessionStorage.getItem(SPLASH_SESSION_KEY) === "1") {
          if (!cancelled) setPhase("done");
          return;
        }
        window.sessionStorage.setItem(SPLASH_SESSION_KEY, "1");
      } catch {
        // Ignore storage restrictions
      }

      if (cancelled) return;
      setPhase("enter");

      enterTimer = window.setTimeout(() => {
        if (!cancelled) setPhase("exit");
      }, 1150);

      unmountTimer = window.setTimeout(() => {
        if (!cancelled) setPhase("done");
      }, 1620);
    };

    run();

    return () => {
      cancelled = true;
      if (enterTimer !== null) window.clearTimeout(enterTimer);
      if (unmountTimer !== null) window.clearTimeout(unmountTimer);
    };
  }, []);

  if (phase === "done" || phase === "idle") return null;

  const isExiting = phase === "exit";

  return (
    <div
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
