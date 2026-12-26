"use client";

import { useEffect, useRef } from "react";

/**
 * Zero React re-render pointer & touch pastel-orange glow.
 * Mutates a single fixed GPU layer directly via ref transform: translate3d(x, y, 0)
 * inside a throttled requestAnimationFrame that stops immediately when idle.
 */
export default function AmbientGlow() {
  const orbRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const orb = orbRef.current;
    if (!orb) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    let targetX = -999;
    let targetY = -999;
    let currentX = -999;
    let currentY = -999;
    let rafId: number | null = null;
    let isVisible = false;
    let hasInitializedPos = false;

    const tick = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;

      currentX += dx * 0.18;
      currentY += dy * 0.18;

      orb.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;

      if (Math.abs(dx) < 0.45 && Math.abs(dy) < 0.45) {
        currentX = targetX;
        currentY = targetY;
        orb.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;
        rafId = null;
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const scheduleFrame = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const showAt = (x: number, y: number, instant = false) => {
      targetX = x;
      targetY = y;
      if (!hasInitializedPos || instant) {
        currentX = x;
        currentY = y;
        hasInitializedPos = true;
        orb.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;
      }
      if (!isVisible) {
        isVisible = true;
        orb.style.opacity = "1";
      }
      scheduleFrame();
    };

    const hide = () => {
      if (isVisible) {
        isVisible = false;
        orb.style.opacity = "0";
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse") {
        showAt(e.clientX, e.clientY, false);
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      showAt(touch.clientX, touch.clientY, true);
    };

    const onTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      showAt(touch.clientX, touch.clientY, false);
    };

    const onTouchEnd = () => {
      hide();
    };

    const onMouseLeave = () => {
      hide();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
    };
  }, []);

  return (
    <div aria-hidden="true" className="ambient-glow-layer">
      <div ref={orbRef} className="ambient-glow-orb" />
    </div>
  );
}
