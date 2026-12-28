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
    // Drastically reduce concurrent HTTP requests on restricted networks (no VPN)
    // by consolidating client JS into minimal bundles instead of 25+ small chunks.
    if (!isServer && !dev) {
      // Strip @capacitor/* imports completely on web builds so zero dead plugin chunks are emitted.
      if (!isCapacitor) {
        config.plugins.push(
          new webpack.IgnorePlugin({
            resourceRegExp: /^@capacitor\//,
          })
        );
      }

      config.optimization.splitChunks = {
        chunks: "all",
        minSize: 0,
        maxInitialRequests: 2,
        maxAsyncRequests: 2,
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
            chunks: (chunk: { name?: string }) =>
              chunk.name !== "polyfills" && chunk.name !== "webpack",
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
