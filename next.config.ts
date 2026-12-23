import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Served by `next start` on Railway.
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
};

export default nextConfig;
