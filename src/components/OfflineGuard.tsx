"use client";

import { useCallback, useEffect, useState } from "react";
import { triggerErrorHaptic, triggerLightHaptic } from "@/lib/haptics";

function WifiOffIcon({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M2 2l20 20" />
      <path d="M8.5 16.5a5 5 0 0 1 7 0" />
      <path d="M5 12.9a10 10 0 0 1 5.2-2.6" />
      <path d="M19 12.9a10 10 0 0 0-2.2-1.6" />
      <path d="M1.4 9.3a15 15 0 0 1 5.1-3" />
      <path d="M22.6 9.3a15 15 0 0 0-11.2-3.7" />
      <circle cx="12" cy="20" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

async function probeConnectivity(): Promise<boolean> {
  if (typeof window === "undefined") return true;

  if (process.env.NEXT_PUBLIC_IS_CAPACITOR === "true") {
    try {
      const { Network } = await import("@capacitor/network");
      const status = await Network.getStatus();
      return Boolean(status.connected);
    } catch {
      return navigator.onLine;
    }
  }

  return navigator.onLine;
}

/**
 * Full-screen RTL Persian glassmorphic offline overlay powered by @capacitor/network.
 * Preserves the user's exact screen state underneath and smoothly fades out on reconnect.
 */
export function OfflineGuard() {
  const [isOffline, setIsOffline] = useState(false);
  const [isRetrying, setIsRetrying] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);

  useEffect(() => {
    let disposed = false;
    let removeListener: (() => void) | null = null;

    const init = async () => {
      if (process.env.NEXT_PUBLIC_IS_CAPACITOR === "true") {
        try {
          const connected = await probeConnectivity();
          if (!disposed) setIsOffline(!connected);

          const { Network } = await import("@capacitor/network");
          const handle = await Network.addListener("networkStatusChange", (status) => {
            if (!disposed) {
              setIsOffline(!status.connected);
              if (status.connected) {
                setIsRetrying(false);
              }
            }
          });
          removeListener = () => {
            handle.remove().catch(() => {});
          };
          return;
        } catch {
          // Fall through to browser listeners
        }
      }

      if (!disposed) setIsOffline(!navigator.onLine);
      const onOnline = () => {
        if (!disposed) setIsOffline(false);
      };
      const onOffline = () => {
        if (!disposed) setIsOffline(true);
      };
      window.addEventListener("online", onOnline);
      window.addEventListener("offline", onOffline);
      removeListener = () => {
        window.removeEventListener("online", onOnline);
        window.removeEventListener("offline", onOffline);
      };
    };

    init();

    return () => {
      disposed = true;
      if (removeListener) removeListener();
    };
  }, []);

  const handleRetry = useCallback(async () => {
    if (isRetrying) return;
    await triggerLightHaptic();
    setIsRetrying(true);

    // Lightweight re-check + minimum subtle delay so user perceives feedback
    const [connected] = await Promise.all([
      probeConnectivity(),
      new Promise<void>((resolve) => window.setTimeout(resolve, 480)),
    ]);

    if (connected) {
      setIsOffline(false);
      setIsRetrying(false);
    } else {
      setIsRetrying(false);
      setShakeKey((k) => k + 1);
      await triggerErrorHaptic();
    }
  }, [isRetrying]);

  if (!isOffline) return null;

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="offline-title"
      aria-describedby="offline-desc"
      dir="rtl"
      className="fixed inset-0 z-[110] flex items-center justify-center bg-[#121216]/94 p-6 backdrop-blur-md transition-opacity duration-300"
    >
      <div
        key={shakeKey}
        className={`relative w-full max-w-sm rounded-[30px] border border-white/10 bg-[#17171C]/92 p-7 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_24px_60px_-20px_rgba(0,0,0,0.8)] ${
          shakeKey > 0 ? "offline-shake" : ""
        }`}
      >
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#FFA069]/30 bg-[#FFA069]/12 text-[#FFA069] offline-pulse">
          <WifiOffIcon className="h-9 w-9" />
        </div>

        <h2
          id="offline-title"
          className="mt-6 text-xl font-bold text-[#F4F3F1]"
        >
          اتصال به اینترنت برقرار نیست
        </h2>

        <p
          id="offline-desc"
          className="mt-3 text-sm leading-7 text-[#9E9EA8]"
        >
          لطفاً اتصال اینترنت خود را بررسی کنید و دوباره تلاش نمایید.
        </p>

        <button
          type="button"
          onClick={handleRetry}
          disabled={isRetrying}
          className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#FFA069] px-6 py-3.5 text-sm font-bold text-[#121216] transition-transform duration-200 active:scale-[0.98] disabled:opacity-75 cursor-pointer"
        >
          {isRetrying ? (
            <>
              <span
                aria-hidden="true"
                className="h-4 w-4 animate-spin rounded-full border-2 border-[#121216]/30 border-t-[#121216]"
              />
              <span>در حال بررسی...</span>
            </>
          ) : (
            <span>تلاش مجدد</span>
          )}
        </button>
      </div>
    </div>
  );
}
