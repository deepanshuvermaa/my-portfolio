// Served from this domain by src/proxy.ts. A literal, so tests can import this file without path aliases.
export const BLOG_URL = "https://deepanshuverma.com/blogs";

export interface Post {
  title: string;
  href: string;
  date: string; // ISO
  section: string;
  description: string;
}

// Used when the feed is unreachable at build or revalidate time.
const fallback: Post[] = [
  {
    title: "The server plans, the laptop acts",
    href: `${BLOG_URL}/engineering/server-plans-laptop-acts`,
    date: "2026-12-23",
    section: "Engineering",
    description:
      "I built a tool that applies for jobs from your own laptop. One day it sent an application meant for me in a beta user’s name. How I found out why.",
  },
  {
    title: "Your App Has a Memory Problem (And It’s Not What You Think)",
    href: `${BLOG_URL}/engineering/the-cache-knew-before-you-did`,
    date: "2026-12-17",
    section: "Engineering",
    description:
      "An LRU cache can throw out live data when a background task touches every entry. Here’s how that happened to us, and why splitting the cache fixed it.",
  },
  {
    title: "How Kafka-Style Event Streaming Supports Auditability",
    href: `${BLOG_URL}/engineering/how-kafka-style-event-streaming-supports-auditability`,
    date: "2026-12-12",
    section: "Engineering",
    description:
      "How a Kafka-style event stream gives you an audit log you can replay: event envelopes, consent and approval events, retention, PII, and where it breaks.",
  },
  {
    title: "Will AI destroy software jobs or create more opportunities?",
    href: `${BLOG_URL}/essays/will-ai-destroy-software-jobs-or-create-more-opportunities`,
    date: "2026-11-14",
    section: "Essays",
    description:
      "A friend asked me if AI would replace him or make his life easier. What AI can take over in software work, what it can’t, and which skills to learn next.",
  },
];

const entities: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: "“", apos: "’", "#39": "’" };

function decode(s: string) {
  return s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/&(amp|lt|gt|quot|apos|#39);/g, (_, e) => entities[e]);
}

function tag(xml: string, name: string) {
  const m = xml.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`));
  return m ? decode(m[1].trim()) : "";
}

/** Parses RSS 2.0 items. Skips short "Notes" posts so the section shows full pieces. */
export function parseFeed(xml: string, limit = 4): Post[] {
  return xml
    .split("<item>")
    .slice(1)
    .map((item) => ({
      title: tag(item, "title"),
      href: tag(item, "link"),
      date: new Date(tag(item, "pubDate")).toISOString().slice(0, 10),
      section: tag(item, "category") || "Writing",
      description: tag(item, "description"),
    }))
    .filter((p) => p.title && p.href.startsWith(BLOG_URL) && p.section !== "Notes")
    .slice(0, limit);
}

export async function getPosts(limit = 4): Promise<Post[]> {
  try {
    const res = await fetch(`${BLOG_URL}/rss.xml`, { next: { revalidate: 3600 } });
    if (!res.ok) return fallback.slice(0, limit);
    const posts = parseFeed(await res.text(), limit);
    return posts.length ? posts : fallback.slice(0, limit);
  } catch {
    return fallback.slice(0, limit);
  }
}
