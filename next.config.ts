import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Every page becomes folder/index.html. Without this, Hostinger answers 403 on /contact, /services, etc.
  trailingSlash: true,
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
