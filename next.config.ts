import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // The repo sits inside a folder that has its own lockfile; pin the root here.
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
