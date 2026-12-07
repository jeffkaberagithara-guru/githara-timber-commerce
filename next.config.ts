import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components is intentionally off for this slice so static-only product
  // and category params can return real 404 responses. Revisit when the dynamic
  // storefront data layer is introduced.
  cacheComponents: false,
  partialPrefetching: false,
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
