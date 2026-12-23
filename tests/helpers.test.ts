import { test } from "node:test";
import assert from "node:assert/strict";
import { parseFeed, BLOG_URL } from "../src/lib/blog.ts";
import { yearsSince, experienceLabel } from "../src/data/site.ts";

test("parseFeed keeps full posts on the blog domain and skips Notes", () => {
  const item = (t: string, link: string, cat: string) =>
    `<item><title><![CDATA[${t}]]></title><link>${link}</link><pubDate>Tue, 23 Dec 2026 10:00:00 GMT</pubDate><category>${cat}</category><description>d &amp; e</description></item>`;
  const xml = `<rss><channel>${item("A", `${BLOG_URL}/a`, "Engineering")}${item("N", `${BLOG_URL}/n`, "Notes")}${item("X", "https://evil.example/x", "Essays")}</channel></rss>`;
  const posts = parseFeed(xml);
  assert.equal(posts.length, 1);
  assert.deepEqual(posts[0], { title: "A", href: `${BLOG_URL}/a`, date: "2026-12-23", section: "Engineering", description: "d & e" });
});

test("age and experience round down", () => {
  assert.equal(yearsSince({ year: 2001, month: 6 }, new Date(2026, 4, 30)), 24);
  assert.equal(yearsSince({ year: 2001, month: 6 }, new Date(2026, 5, 1)), 25);
  assert.equal(experienceLabel(new Date(2026, 11, 24)), "2.5+");
  assert.equal(experienceLabel(new Date(2027, 4, 1)), "3+");
});
