import { NextResponse, type NextRequest } from "next/server";

// The blog runs on Cloudflare (Desktop/deepanshu-blogs); this serves it at /blogs on this domain.
const BLOG_ORIGIN = process.env.BLOG_ORIGIN ?? "https://deepanshublogs.pages.dev";

export function proxy(request: NextRequest) {
  const headers = new Headers(request.headers);
  // The secret lets the blog believe the visitor's address, which its rate limits key on.
  // Railway's edge sets X-Real-IP; anything a visitor sends under the blog's own names is replaced.
  headers.set("x-blog-proxy", process.env.BLOG_PROXY_SECRET ?? "");
  headers.set("x-blog-client-ip", request.headers.get("x-real-ip") ?? "");
  const { pathname, search } = request.nextUrl;
  return NextResponse.rewrite(new URL(pathname + search, BLOG_ORIGIN), { request: { headers } });
}

export const config = { matcher: ["/blogs", "/blogs/:path*"] };
