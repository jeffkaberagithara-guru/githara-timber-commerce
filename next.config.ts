import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components is intentionally off for this slice so static-only product
  // and category params can return real 404 responses. Revisit when the dynamic
  // storefront data layer is introduced.
  cacheComponents: false,
  partialPrefetching: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    // Pin root to this project; a parent-directory package.json/lockfile can
    // otherwise cause Turbopack to infer the wrong workspace root in dev.
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
