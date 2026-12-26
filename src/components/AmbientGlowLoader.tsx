"use client";

import dynamic from "next/dynamic";

const AmbientGlow = dynamic(() => import("./AmbientGlow"), {
  ssr: false,
});

export function AmbientGlowLoader() {
  return <AmbientGlow />;
}
