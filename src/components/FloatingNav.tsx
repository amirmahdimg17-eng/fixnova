"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { NAV_ITEMS } from "@/data/site";
import { withBasePath } from "@/lib/paths";
import { ThemeSwitcher } from "./ThemeSwitcher";
import {
  ClipboardIcon,
  HelpCircleIcon,
  HomeIcon,
  MapPinIcon,
  NewspaperIcon,
  TvIcon,
  WrenchIcon,
} from "./icons";

function NavIcon({ id }: { id: (typeof NAV_ITEMS)[number]["id"] }) {
  switch (id) {
    case "home":
      return <HomeIcon className="h-4 w-4 shrink-0" />;
    case "brands":
      return <TvIcon className="h-4 w-4 shrink-0" />;
    case "faults":
      return <WrenchIcon className="h-4 w-4 shrink-0" />;
    case "request":
      return <ClipboardIcon className="h-4 w-4 shrink-0" />;
    case "zones":
      return <MapPinIcon className="h-4 w-4 shrink-0" />;
    case "faq":
      return <HelpCircleIcon className="h-4 w-4 shrink-0" />;
    case "news":
      return <NewspaperIcon className="h-4 w-4 shrink-0" />;
  }
}

const ORDERED_SECTIONS: ReadonlyArray<{
  id: (typeof NAV_ITEMS)[number]["id"];
  domId: string;
}> = [
  { id: "home", domId: "home" },
  { id: "brands", domId: "brands" },
  { id: "faults", domId: "faults" },
  { id: "request", domId: "request-form" },
  { id: "zones", domId: "zones" },
  { id: "faq", domId: "faq" },
];

interface IndicatorMetrics {
  x: number;
  width: number;
  visible: boolean;
  ready: boolean;
}

const INITIAL_METRICS: IndicatorMetrics = {
  x: 0,
  width: 0,
  visible: false,
  ready: false,
};

interface FloatingNavProps {
  /** Override active nav item for multi-page routes (e.g. "news" on /news/). */
  initialActive?: (typeof NAV_ITEMS)[number]["id"];
}

/**
 * Floating liquid glass dock with:
 * - Deterministic rAF-throttled scroll spy on the homepage.
 * - Single persistent GPU-gliding glass bubble + top Pastel Orange LED indicator strip.
 * - Static CSS fallback pill/LED rendered pre-hydration for zero-JS resilience.
 */
export function FloatingNav({ initialActive }: FloatingNavProps = {}) {
  const isExternalSectionRoute = initialActive === "news";
  const [activeSection, setActiveSection] = useState<string>(
    initialActive ?? "home"
  );
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);
  const [indicator, setIndicator] = useState<IndicatorMetrics>(INITIAL_METRICS);

  const dockRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const targetSection = hoveredSection ?? activeSection;

  const resolveHref = (item: (typeof NAV_ITEMS)[number]): string => {
    if (item.id === "news") {
      return withBasePath("/news/");
    }
    if (isExternalSectionRoute) {
      return item.id === "home"
        ? withBasePath("/")
        : `${withBasePath("/")}${item.href}`;
    }
    return item.href;
  };

  const measureIndicator = useCallback((targetId: string, instant = false) => {
    const dock = dockRef.current;
    const target = itemRefs.current[targetId];
    if (!dock || !target) return;

    const nextX = target.offsetLeft;
    const nextWidth = target.offsetWidth;

    if (nextWidth <= 0) return;

    setIndicator((prev) => {
      if (
        prev.x === nextX &&
        prev.width === nextWidth &&
        prev.visible &&
        prev.ready === !instant
      ) {
        return prev;
      }
      return {
        x: nextX,
        width: nextWidth,
        visible: true,
        ready: instant ? false : prev.visible,
      };
    });

    if (instant) {
      window.requestAnimationFrame(() => {
        setIndicator((prev) => (prev.ready ? prev : { ...prev, ready: true }));
      });
    }
  }, []);

  // Deterministic scroll spy (only on homepage where sections live in the DOM).
  useEffect(() => {
    if (isExternalSectionRoute) return;

    let rafId: number | null = null;

    const computeActiveSection = (): string => {
      const scrollY = window.scrollY;

      if (scrollY <= 140) {
        return "home";
      }

      if (
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 24
      ) {
        return ORDERED_SECTIONS[ORDERED_SECTIONS.length - 1].id;
      }

      let current = "home";
      for (const section of ORDERED_SECTIONS) {
        const el = document.getElementById(section.domId);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 180) {
          current = section.id;
        }
      }
      return current;
    };

    const syncActive = () => {
      rafId = null;
      const next = computeActiveSection();
      setActiveSection((prev) => (prev === next ? prev : next));
    };

    const onScrollOrResize = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(syncActive);
      }
    };

    syncActive();

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [isExternalSectionRoute]);

  useLayoutEffect(() => {
    measureIndicator(targetSection, !indicator.visible);
  }, [targetSection, indicator.visible, measureIndicator]);

  useEffect(() => {
    const dock = dockRef.current;
    if (!dock) return;

    const handleResize = () => measureIndicator(targetSection, false);
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(dock);
    window.addEventListener("resize", handleResize, { passive: true });

    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) measureIndicator(targetSection, false);
      });
    }

    return () => {
      cancelled = true;
      resizeObserver.disconnect();
      window.removeEventListener("resize", handleResize);
    };
  }, [targetSection, measureIndicator]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: (typeof NAV_ITEMS)[number]["id"]
  ) => {
    if (id === "news") return;
    if (isExternalSectionRoute) return;
    setActiveSection(id);
    if (id === "home") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div
      className="sticky z-40 mx-auto mt-3 w-full max-w-6xl px-2.5 sm:px-6"
      style={{ top: "calc(0.75rem + env(safe-area-inset-top, 0px))" }}
    >
      <div
        dir="rtl"
        className="flex w-full items-center justify-center gap-2 sm:gap-3"
      >
        {/* Coordinated inline Moon-to-Sun theme switcher — sits cleanly on the right in RTL, zero overlap */}
        <ThemeSwitcher className="shrink-0" />

        <nav
          aria-label="منوی ناوبری اصلی"
          className="min-w-0 max-w-full shrink"
          onMouseLeave={() => setHoveredSection(null)}
        >
          <div
            ref={dockRef}
            className="glass-dock relative flex items-center gap-0.5 overflow-x-auto rounded-full p-1 sm:p-1.5"
            style={{ scrollbarWidth: "none" }}
          >
            {/* Single persistent liquid glass bubble + top Pastel Orange LED indicator */}
            <span
              aria-hidden="true"
              className={`nav-glide-bubble pointer-events-none absolute bottom-1 left-0 top-1 rounded-full sm:bottom-1.5 sm:top-1.5 ${
                indicator.ready ? "nav-glide-bubble-animated" : ""
              }`}
              style={{
                transform: `translate3d(${indicator.x}px, 0, 0)`,
                width: `${indicator.width}px`,
                opacity: indicator.visible ? 1 : 0,
              }}
            >
              <span className="led-cone absolute inset-x-0 top-0 h-full rounded-full" />
              <span className="absolute left-1/2 top-0 h-[2.5px] w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFA069] shadow-[0_0_8px_2px_rgba(255,160,105,0.75)] sm:w-7" />
            </span>

            {NAV_ITEMS.map((item) => {
              const isHighlighted = targetSection === item.id;
              const showStaticPill = !indicator.visible && isHighlighted;
              return (
                <a
                  key={item.id}
                  ref={(el) => {
                    itemRefs.current[item.id] = el;
                  }}
                  href={resolveHref(item)}
                  onMouseEnter={() => setHoveredSection(item.id)}
                  onFocus={() => setHoveredSection(item.id)}
                  onBlur={() => setHoveredSection(null)}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`group relative z-10 flex min-h-[36px] min-w-[33px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-1.5 py-2 text-xs font-medium transition-colors duration-200 sm:min-w-0 sm:px-3 sm:text-[13px] ${
                    isHighlighted
                      ? "text-[#F4F3F1]"
                      : "text-[#9E9EA8] hover:bg-white/[0.06] hover:text-[#F4F3F1]"
                  } ${
                    showStaticPill
                      ? "border border-white/15 bg-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]"
                      : ""
                  }`}
                  aria-label={item.label}
                  aria-current={activeSection === item.id ? "page" : undefined}
                >
                  {showStaticPill && (
                    <>
                      <span
                        aria-hidden="true"
                        className="led-cone pointer-events-none absolute inset-x-0 top-0 h-full rounded-full"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute left-1/2 top-0 h-[2.5px] w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFA069] shadow-[0_0_8px_2px_rgba(255,160,105,0.75)] sm:w-7"
                      />
                    </>
                  )}
                  <span
                    className={`icon-tactile relative z-10 transition-colors duration-200 ${
                      isHighlighted ? "text-[#FFA069]" : "text-[#9E9EA8] group-hover:text-[#FFB082]"
                    }`}
                  >
                    <NavIcon id={item.id} />
                  </span>
                  <span className="relative z-10 hidden sm:inline">{item.label}</span>
                  <span className="sr-only sm:hidden">{item.label}</span>
                </a>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}
