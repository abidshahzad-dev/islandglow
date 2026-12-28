import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Plain HTML/CSS/JS in out/, so any web host (GoDaddy cPanel, Vercel, ...) can serve it.
  output: "export",
  images: {
    // Photos are served and resized by the original CDN; see src/lib/wsimg-loader.ts.
    loader: "custom",
    loaderFile: "./src/lib/wsimg-loader.ts",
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
