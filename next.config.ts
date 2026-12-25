import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Served by `next start` on Railway.
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  // People type the singular; the blog lives at /blogs (src/proxy.ts).
  redirects: async () => [{ source: "/blog/:path*", destination: "/blogs/:path*", permanent: true }],
};

export default nextConfig;
