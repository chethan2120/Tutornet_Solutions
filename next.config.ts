import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Every page becomes folder/index.html. Without this, Hostinger answers 403 on /contact, /services, etc.
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  experimental: {
    // The build cache can hand back an old globals.css after an edit (seen with the Tailwind loader
    // below), so every production build compiles from scratch. It takes a few seconds.
    turbopackFileSystemCacheForBuild: false,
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
