import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The old sample-projects pages were replaced by the references list.
  async redirects() {
    return [
      { source: "/projeler", destination: "/referanslar", permanent: true },
      { source: "/projeler/:slug", destination: "/referanslar", permanent: true },
    ];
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
