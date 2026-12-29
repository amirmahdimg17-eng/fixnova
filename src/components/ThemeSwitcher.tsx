"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { triggerLightHaptic } from "@/lib/haptics";

const STORAGE_KEY = "fixnova-theme";
const DRAG_THRESHOLD_PX = 12;

type ThemeMode = "dark" | "light";

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function lerpColor(
  c1: [number, number, number],
  c2: [number, number, number],
  t: number
): string {
  const r = Math.round(lerp(c1[0], c2[0], t));
  const g = Math.round(lerp(c1[1], c2[1], t));
  const b = Math.round(lerp(c1[2], c2[2], t));
  return `rgb(${r}, ${g}, ${b})`;
}

// Soft moonlight silver-blue -> warm pastel sun orange
const MOON_RGB: [number, number, number] = [221, 229, 244];
const SUN_RGB: [number, number, number] = [234, 118, 48];

const RAY_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315] as const;

function applyThemeToDocument(mode: ThemeMode) {
  const root = document.documentElement;
  root.dataset.theme = mode;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", mode === "light" ? "#f6f6f4" : "#121216");
  }
}

function readSystemTheme(): ThemeMode {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function readInitialTheme(): ThemeMode {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "dark" || stored === "light") return stored;
  } catch {
    // Ignore storage errors
  }
  const attr = document.documentElement.dataset.theme;
  if (attr === "dark" || attr === "light") return attr;
  return readSystemTheme();
}

/**
 * Strictly draggable glassmorphic Moon-to-Sun morphing theme switcher.
 * - Dragging past 12px smoothly morphs a single SVG crescent moon into a glowing sun
 *   via continuous normalized progress t (0 = dark/moon, 1 = light/sun).
 * - Plain taps (< 12px movement) are ignored intentionally.
 * - Follows system prefers-color-scheme live until the user manually drags & commits.
 */
export function ThemeSwitcher() {
  const maskId = useId().replace(/:/g, "");
  const trackRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const progressRef = useRef<number>(0);
  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    startT: number;
    maxTravel: number;
    movedPx: number;
    exceededThreshold: boolean;
  }>({
    active: false,
    pointerId: -1,
    startX: 0,
    startT: 0,
    maxTravel: 44,
    movedPx: 0,
    exceededThreshold: false,
  });

  const [t, setT] = useState<number>(0);
  const [maxTravel, setMaxTravel] = useState<number>(44);
  const [isDragging, setIsDragging] = useState(false);

  const cancelRaf = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const setProgress = useCallback((next: number) => {
    const clamped = clamp01(next);
    progressRef.current = clamped;
    setT(clamped);
  }, []);

  const animateTo = useCallback(
    (target: number, onDone?: () => void) => {
      cancelRaf();
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const start = progressRef.current;

      if (reduceMotion || Math.abs(target - start) < 0.004) {
        setProgress(target);
        if (onDone) onDone();
        return;
      }

      const startTime = performance.now();
      const duration = 320;

      const step = (now: number) => {
        const elapsed = now - startTime;
        const p = clamp01(elapsed / duration);
        // Smooth cubic-out spring settle
        const eased = 1 - Math.pow(1 - p, 3);
        const value = start + (target - start) * eased;
        setProgress(value);

        if (p < 1) {
          rafRef.current = window.requestAnimationFrame(step);
        } else {
          rafRef.current = null;
          setProgress(target);
          if (onDone) onDone();
        }
      };

      rafRef.current = window.requestAnimationFrame(step);
    },
    [cancelRaf, setProgress]
  );

  const commitMode = useCallback(
    (mode: ThemeMode, persist: boolean) => {
      applyThemeToDocument(mode);
      if (persist) {
        try {
          window.localStorage.setItem(STORAGE_KEY, mode);
        } catch {
          // Ignore storage restrictions
        }
      }
      animateTo(mode === "light" ? 1 : 0);
    },
    [animateTo]
  );

  // Measure capsule handle travel distance accurately
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      const handleSize = window.innerWidth < 640 ? 28 : 30;
      const pad = 4;
      const nextTravel = Math.max(24, track.clientWidth - handleSize - pad * 2);
      setMaxTravel(nextTravel);
      dragStateRef.current.maxTravel = nextTravel;
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    return () => ro.disconnect();
  }, []);

  // Initialize from pre-paint dataset / localStorage / system preference & track live OS changes
  useEffect(() => {
    const initial = readInitialTheme();
    applyThemeToDocument(initial);
    const initialT = initial === "light" ? 1 : 0;
    window.requestAnimationFrame(() => {
      setProgress(initialT);
    });

    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = (event: MediaQueryListEvent) => {
      try {
        const manual = window.localStorage.getItem(STORAGE_KEY);
        if (manual === "dark" || manual === "light") return;
      } catch {
        // Ignore
      }
      const nextMode: ThemeMode = event.matches ? "dark" : "light";
      commitMode(nextMode, false);
    };

    mql.addEventListener("change", onSystemChange);
    return () => {
      mql.removeEventListener("change", onSystemChange);
      cancelRaf();
    };
  }, [cancelRaf, commitMode, setProgress]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    cancelRaf();
    e.currentTarget.setPointerCapture(e.pointerId);

    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startT: progressRef.current,
      maxTravel,
      movedPx: 0,
      exceededThreshold: false,
    };
    setIsDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    const dx = e.clientX - drag.startX;
    const absDx = Math.abs(dx);
    if (absDx > drag.movedPx) {
      drag.movedPx = absDx;
    }

    // Strictly ignore sub-threshold micro-movements / plain taps
    if (!drag.exceededThreshold) {
      if (absDx < DRAG_THRESHOLD_PX) return;
      drag.exceededThreshold = true;
    }

    const nextT = clamp01(drag.startT + dx / drag.maxTravel);
    setProgress(nextT);
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    drag.active = false;
    setIsDragging(false);

    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore
    }

    // Plain click / tap (< 12px drag) intentionally does NOT toggle theme
    if (!drag.exceededThreshold) {
      animateTo(drag.startT >= 0.5 ? 1 : 0);
      return;
    }

    const targetMode: ThemeMode = progressRef.current >= 0.5 ? "light" : "dark";
    triggerLightHaptic();
    commitMode(targetMode, true);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      triggerLightHaptic();
      commitMode("light", true);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      triggerLightHaptic();
      commitMode("dark", true);
    } else if (e.key === "Home") {
      e.preventDefault();
      commitMode("dark", true);
    } else if (e.key === "End") {
      e.preventDefault();
      commitMode("light", true);
    }
  };

  // Continuous real-time morph calculations driven solely by t ∈ [0, 1]
  const handleX = t * maxTravel;
  const iconColor = lerpColor(MOON_RGB, SUN_RGB, t);
  const coreRadius = lerp(8.2, 5.1, t);
  // Crescent cutout circle glides diagonally out & shrinks to 0 as t -> 1
  const cutoutCx = lerp(15.6, 26, t);
  const cutoutCy = lerp(8.2, -2, t);
  const cutoutR = lerp(6.6, 0, t);
  // Sun rays smoothly emerge, extend, and rotate into position
  const rayProgress = clamp01((t - 0.12) / 0.88);
  const rayScale = lerp(0.15, 1, rayProgress);
  const rayRotate = lerp(-50, 0, rayProgress);

  return (
    <div
      className="fixed right-3 z-[45] sm:right-5"
      style={{ top: "calc(0.75rem + env(safe-area-inset-top, 0px))" }}
    >
      <div
        ref={trackRef}
        dir="ltr"
        role="slider"
        tabIndex={0}
        aria-label="تغییر تم روشن و تاریک"
        aria-valuemin={0}
        aria-valuemax={1}
        aria-valuenow={Number(t.toFixed(2))}
        aria-valuetext={t >= 0.5 ? "حالت روشن" : "حالت تاریک"}
        title="برای تغییر تم، آیکون ماه/خورشید را بکشید"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onKeyDown={onKeyDown}
        className="theme-capsule relative flex h-[36px] w-[82px] cursor-grab items-center rounded-full p-1 active:cursor-grabbing sm:h-[38px] sm:w-[86px]"
      >
        {/* Subtle ambient track tint interpolating from cool moon slate to warm pastel sun */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            background: `linear-gradient(90deg, rgba(148, 163, 184, ${(0.16 * (1 - t)).toFixed(3)}) 0%, rgba(255, 160, 105, ${(0.28 * t).toFixed(3)}) 100%)`,
          }}
        />

        {/* Passive end-cap anchor dots hinting at Moon (left) and Sun (right) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-3 h-1.5 w-1.5 rounded-full transition-opacity"
          style={{
            backgroundColor: "rgb(203, 213, 225)",
            opacity: lerp(0.15, 0.55, t),
          }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3 h-1.5 w-1.5 rounded-full transition-opacity"
          style={{
            backgroundColor: "#FFA069",
            opacity: lerp(0.55, 0.15, t),
          }}
        />

        {/* Draggable circular handle holding the continuously morphing SVG icon */}
        <span
          aria-hidden="true"
          className="pointer-events-none relative z-10 flex h-[28px] w-[28px] items-center justify-center rounded-full sm:h-[30px] sm:w-[30px]"
          style={{
            transform: `translate3d(${handleX.toFixed(2)}px, 0, 0) scale(${isDragging ? 1.07 : 1})`,
            background: lerpColor([28, 28, 36], [255, 255, 255], t),
            border: `1px solid rgba(${Math.round(lerp(255, 226, t))}, ${Math.round(lerp(255, 114, t))}, ${Math.round(lerp(255, 53, t))}, ${lerp(0.16, 0.34, t).toFixed(3)})`,
            boxShadow:
              t >= 0.5
                ? "0 2px 12px -2px rgba(255, 160, 105, 0.55), inset 0 1px 0 rgba(255,255,255,0.9)"
                : "0 2px 10px -2px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255,255,255,0.14)",
          }}
        >
          <svg
            viewBox="0 0 24 24"
            width="17"
            height="17"
            fill="none"
            className="overflow-visible"
            style={{ color: iconColor }}
          >
            <defs>
              <mask id={`ms-${maskId}`}>
                <rect x="0" y="0" width="24" height="24" fill="white" />
                <circle
                  cx={cutoutCx.toFixed(2)}
                  cy={cutoutCy.toFixed(2)}
                  r={cutoutR.toFixed(2)}
                  fill="black"
                />
              </mask>
            </defs>

            {/* Core Moon / Sun disc with gliding crescent cutout mask */}
            <circle
              cx="12"
              cy="12"
              r={coreRadius.toFixed(2)}
              fill="currentColor"
              mask={`url(#ms-${maskId})`}
            />

            {/* 8 radial sun rays smoothly emerging, extending & rotating */}
            <g
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              style={{
                opacity: rayProgress,
                transformOrigin: "12px 12px",
                transform: `rotate(${rayRotate.toFixed(1)}deg) scale(${rayScale.toFixed(3)})`,
              }}
            >
              {RAY_ANGLES.map((angle) => (
                <line
                  key={angle}
                  x1="12"
                  y1="2.4"
                  x2="12"
                  y2="4.6"
                  transform={`rotate(${angle} 12 12)`}
                />
              ))}
            </g>
          </svg>
        </span>
      </div>
    </div>
  );
}
