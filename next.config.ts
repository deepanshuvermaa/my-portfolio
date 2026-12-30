import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Served by `next start` on Railway.
  poweredByHeader: false,
  // Images in public/ are already sized WebP. Runtime resizing with sharp kept ~900 MB resident on Railway.
  images: { unoptimized: true },
  // People type the singular; the blog lives at /blogs (src/proxy.ts).
  redirects: async () => [{ source: "/blog/:path*", destination: "/blogs/:path*", permanent: true }],
};

export default nextConfig;
