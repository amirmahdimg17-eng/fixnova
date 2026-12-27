import type { NextConfig } from "next";

const isCapacitor = process.env.CAPACITOR_BUILD === "true";
const basePath = isCapacitor ? "" : "/fixnova";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  ...(isCapacitor
    ? {}
    : {
        basePath: "/fixnova",
        assetPrefix: "/fixnova/",
      }),
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_IS_CAPACITOR: isCapacitor ? "true" : "false",
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  poweredByHeader: false,
  reactStrictMode: true,
  compress: true,
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
