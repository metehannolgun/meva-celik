import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Baseline security headers. No CSP yet: the JSON-LD script is inline, so it needs a nonce setup first.
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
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
