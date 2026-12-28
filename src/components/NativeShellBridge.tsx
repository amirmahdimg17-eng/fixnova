"use client";

import { useEffect } from "react";
import { BASE_PATH } from "@/lib/paths";

/**
 * Configures native Android/iOS runtime behaviors inside Capacitor:
 * - Edge-to-edge transparent dark Status Bar.
 * - Hardware Back button navigation (history.back on inner pages, exitApp on root).
 */
export function NativeShellBridge() {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_IS_CAPACITOR !== "true") return;

    let disposed = false;
    let removeBackListener: (() => void) | null = null;

    const setup = async () => {
      try {
        const { Capacitor } = await import("@capacitor/core");
        if (!Capacitor.isNativePlatform()) return;

        // Configure transparent dark-mode Status Bar
        try {
          const { StatusBar, Style } = await import("@capacitor/status-bar");
          await StatusBar.setOverlaysWebView({ overlay: true });
          await StatusBar.setStyle({ style: Style.Dark });
          await StatusBar.setBackgroundColor({ color: "#00000000" });
        } catch {
          // Ignore if unsupported
        }

        // Handle Android hardware back button
        const { App } = await import("@capacitor/app");
        const handle = await App.addListener("backButton", () => {
          if (disposed) return;

          // Close any open modal/drawer cleanly by simulating Escape first
          const openDialog = document.querySelector('[role="dialog"]');
          if (openDialog) {
            window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
            return;
          }

          const path = window.location.pathname;
          const isHome =
            path === "/" ||
            path === "/index.html" ||
            (BASE_PATH !== "" && (path === `${BASE_PATH}` || path === `${BASE_PATH}/`));

          if (!isHome && window.history.length > 1) {
            window.history.back();
          } else if (!isHome) {
            window.location.href = BASE_PATH ? `${BASE_PATH}/` : "/";
          } else {
            App.exitApp().catch(() => {});
          }
        });

        removeBackListener = () => {
          handle.remove().catch(() => {});
        };
      } catch {
        // Non-native web environment
      }
    };

    setup();

    return () => {
      disposed = true;
      if (removeBackListener) removeBackListener();
    };
  }, []);

  return null;
}
