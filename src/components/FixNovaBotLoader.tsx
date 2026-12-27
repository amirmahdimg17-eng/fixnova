"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { BotOrbIcon } from "./icons";

const FixNovaBotDrawer = dynamic(() => import("./FixNovaBotDrawer"), {
  ssr: false,
});

/**
 * Floating liquid-glass orb at bottom-right with pure GPU CSS concentric pastel-orange waves.
 * Lazy-loads the diagnostic drawer only on demand so initial page load impact is 0ms.
 */
export function FixNovaBotLoader() {
  const [hasLoaded, setHasLoaded] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onOpenEvent = () => {
      setHasLoaded(true);
      setIsOpen(true);
    };
    window.addEventListener("fixnova:open-bot", onOpenEvent);
    return () => window.removeEventListener("fixnova:open-bot", onOpenEvent);
  }, []);

  const openDrawer = () => {
    setHasLoaded(true);
    setIsOpen(true);
  };

  return (
    <>
      <div
        className="fixed right-6 z-40"
        style={{ bottom: "calc(1.5rem + env(safe-area-inset-bottom, 0px))" }}
      >
        <button
          type="button"
          onClick={openDrawer}
          aria-label="باز کردن دستیار هوشمند عیب‌یابی فیکس نوا بات"
          aria-expanded={isOpen}
          className="group relative flex items-center gap-2.5 rounded-full border border-[#FFA069]/40 bg-[#17171C]/88 px-4 py-3 text-xs font-bold text-[#F4F3F1] backdrop-blur-md shadow-[0_14px_38px_-12px_rgba(255,160,105,0.42)] transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
        >
          {/* Ultra-smooth GPU concentric pastel-orange light waves */}
          <span aria-hidden="true" className="nova-wave-ring" />
          <span aria-hidden="true" className="nova-wave-ring nova-wave-ring-delay-1" />
          <span aria-hidden="true" className="nova-wave-ring nova-wave-ring-delay-2" />

          <span className="icon-tactile relative z-10 flex h-8 w-8 items-center justify-center rounded-full bg-[#FFA069]/18 text-[#FFA069]">
            <BotOrbIcon className="h-4 w-4" />
          </span>
          <span className="relative z-10 hidden sm:inline whitespace-nowrap">
            فیکس نوا بات
          </span>
        </button>
      </div>

      {hasLoaded && (
        <FixNovaBotDrawer open={isOpen} onClose={() => setIsOpen(false)} />
      )}
    </>
  );
}
