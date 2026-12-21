import type { NextConfig } from "next";

// The site is fully static: every page is rendered at build time and
// exported to `out/`, so it can be hosted on any static host or CDN.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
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
