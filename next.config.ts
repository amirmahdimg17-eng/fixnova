import path from "node:path";
import type { NextConfig } from "next";

const isCapacitor = process.env.CAPACITOR_BUILD === "true";
const emptyPolyfillPath = path.resolve(process.cwd(), "src/lib/empty-polyfill.js");

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  env: {
    NEXT_PUBLIC_BASE_PATH: "",
    NEXT_PUBLIC_IS_CAPACITOR: isCapacitor ? "true" : "false",
  },
  experimental: {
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

      // Replace Next.js's built-in legacy Baseline polyfills (polyfill-module & polyfill-nomodule)
      // with an empty no-op file — our browserslist targets modern evergreen browsers only.
      const polyfillPattern =
        /[\\/]next[\\/]dist[\\/]build[\\/]polyfills[\\/]polyfill-(module|nomodule)(\.js)?$/;

      config.plugins.push(
        new webpack.NormalModuleReplacementPlugin(
          polyfillPattern,
          emptyPolyfillPath
        )
      );

      config.resolve = config.resolve || {};
      config.resolve.alias = {
        ...(config.resolve.alias || {}),
        "next/dist/build/polyfills/polyfill-module": emptyPolyfillPath,
        "next/dist/build/polyfills/polyfill-module.js": emptyPolyfillPath,
        "next/dist/build/polyfills/polyfill-nomodule": emptyPolyfillPath,
        "next/dist/build/polyfills/polyfill-nomodule.js": emptyPolyfillPath,
        "../build/polyfills/polyfill-module": emptyPolyfillPath,
        "../build/polyfills/polyfill-nomodule": emptyPolyfillPath,
      };
    }

    return config;
  },
};

export default nextConfig;
