import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";

// Crawlers only read the root robots.txt, so the blog's rules (src/proxy.ts serves it at /blogs) live here too.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/blogs/api/", "/blogs/newsletter/confirm", "/blogs/newsletter/unsubscribe"] },
    sitemap: [`${SITE_URL}/sitemap.xml`, `${SITE_URL}/blogs/sitemap.xml`],
  };
}
