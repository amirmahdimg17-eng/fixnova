"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  amount?: number;
  offsetY?: number;
}

/**
 * Bidirectional Apple-style scroll choreography (BELOW-THE-FOLD ONLY).
 * Animates exclusively GPU compositor properties (transform & opacity).
 * Never wrap above-the-fold Hero / LCP elements in this component.
 */
export function ScrollReveal({
  children,
  delay = 0,
  className = "",
  amount = 0.16,
  offsetY = 20,
}: ScrollRevealProps) {
  return (
    <m.div
      initial={{ opacity: 0, y: offsetY }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount }}
      transition={{
        duration: 0.46,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}
