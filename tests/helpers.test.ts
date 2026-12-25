import { test } from "node:test";
import assert from "node:assert/strict";
import { parseFeed, BLOG_URL } from "../src/lib/blog.ts";
import { yearsSince, experienceLabel } from "../src/data/site.ts";
import { upcomingWeekdays, istInstant, calendarInviteUrl, slotLabel, dayLabel } from "../src/lib/booking.ts";

test("booking days skip weekends and start after today in India", () => {
  // Fri 25 Dec 2026, 20:00 UTC is already Sat 26 Dec in India.
  const days = upcomingWeekdays(new Date(Date.UTC(2026, 11, 25, 20)), 3);
  assert.deepEqual(days.map((d) => [d.m, d.d, d.weekday]), [[11, 28, 1], [11, 29, 2], [11, 30, 3]]);
  assert.equal(dayLabel(days[0]), "Mon, Dec 28");
  // Month rollover.
  assert.deepEqual(upcomingWeekdays(new Date(Date.UTC(2026, 11, 30, 6)), 2).map((d) => [d.y, d.m, d.d]), [[2026, 11, 31], [2027, 0, 1]]);
});

test("booking slots convert India time to UTC", () => {
  const day = { y: 2026, m: 11, d: 28, weekday: 1 };
  assert.equal(istInstant(day, "20:30").toISOString(), "2026-12-28T15:00:00.000Z");
  assert.equal(slotLabel("19:30"), "7:30 PM");
  const url = new URL(calendarInviteUrl({ day, time: "20:30", minutes: 15, guest: "a@b.co", title: "Intro", details: "x" }));
  assert.equal(url.searchParams.get("dates"), "20261228T150000Z/20261228T151500Z");
  assert.equal(url.searchParams.get("add"), "a@b.co");
});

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
  // Career started May 2024; the label moves on the first of each month.
  assert.equal(experienceLabel(new Date(2026, 11, 24)), "2 yrs 7 mos");
  assert.equal(experienceLabel(new Date(2027, 0, 1)), "2 yrs 8 mos");
  assert.equal(experienceLabel(new Date(2027, 4, 1)), "3 yrs");
  assert.equal(experienceLabel(new Date(2025, 5, 1)), "1 yr 1 mo");
  assert.equal(experienceLabel(new Date(2024, 4, 20)), "0 mos");
});
