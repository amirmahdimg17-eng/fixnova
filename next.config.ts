import type { NextConfig } from "next";

const isCapacitor = process.env.CAPACITOR_BUILD === "true";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  env: {
    NEXT_PUBLIC_BASE_PATH: "",
    NEXT_PUBLIC_IS_CAPACITOR: isCapacitor ? "true" : "false",
  },
  experimental: {
    // Inline Tailwind CSS into HTML to eliminate a separate render-blocking CSS request
    inlineCss: true,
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
  webpack: (config, { isServer, dev, webpack }) => {
    if (!isServer && !dev) {
      // Strip @capacitor/* imports completely on web builds so zero dead plugin chunks are emitted.
      if (!isCapacitor) {
        config.plugins.push(
          new webpack.IgnorePlugin({
            resourceRegExp: /^@capacitor\//,
          })
        );
      }

      // Consolidate initial JS into one lean bundle while allowing truly lazy
      // interactive modules (fixnovabot drawer, messenger modal) to load on demand.
      config.optimization.splitChunks = {
        chunks: "all",
        minSize: 20000,
        maxInitialRequests: 2,
        maxAsyncRequests: 3,
        cacheGroups: {
          default: false,
          defaultVendors: false,
          styles: {
            name: "styles",
            type: "css/mini-extract",
            chunks: "all",
            enforce: true,
            priority: 200,
          },
          appBundle: {
            name: "app-bundle",
            chunks: "initial",
            test: (module: { type?: string }) =>
              module.type !== "css/mini-extract",
            enforce: true,
            priority: 100,
            reuseExistingChunk: true,
          },
        },
      };
    }

    return config;
  },
};

export default nextConfig;
