import type { ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  amount?: number;
  offsetY?: number;
}

/**
 * Progressive-enhancement wrapper — renders all sections, brands, services,
 * and Tehran areas immediately at opacity: 1 in static HTML so the page stays
 * 100% visible even when JS chunks fail or time out on restricted networks.
 */
export function ScrollReveal({ children, className = "" }: ScrollRevealProps) {
  return <div className={className}>{children}</div>;
}
