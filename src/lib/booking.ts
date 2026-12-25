// Intro-call helpers. All slot times are India Standard Time (UTC+5:30, no DST).
const IST_OFFSET_MIN = 330;

export interface Day {
  y: number;
  m: number; // 0-based
  d: number;
  weekday: number; // 0 = Sunday
}

/** The next `count` weekdays after today, where "today" is the current date in India. */
export function upcomingWeekdays(now: Date, count: number): Day[] {
  const ist = new Date(now.getTime() + IST_OFFSET_MIN * 60_000);
  const days: Day[] = [];
  for (let i = 1; days.length < count; i++) {
    const t = new Date(Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate() + i));
    const weekday = t.getUTCDay();
    if (weekday !== 0 && weekday !== 6) days.push({ y: t.getUTCFullYear(), m: t.getUTCMonth(), d: t.getUTCDate(), weekday });
  }
  return days;
}

/** UTC instant for a wall-clock "HH:MM" time in India on the given day. */
export function istInstant(day: Day, time: string): Date {
  const [hh, mm] = time.split(":").map(Number);
  return new Date(Date.UTC(day.y, day.m, day.d, hh, mm) - IST_OFFSET_MIN * 60_000);
}

// Fixed locale and UTC so server and client render the same strings.
const fmt = (opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-US", { ...opts, timeZone: "UTC" });
const timeFmt = fmt({ hour: "numeric", minute: "2-digit" });
const dayFmt = fmt({ weekday: "short", month: "short", day: "numeric" });

/** "19:30" → "7:30 PM" */
export function slotLabel(time: string) {
  const [hh, mm] = time.split(":").map(Number);
  return timeFmt.format(Date.UTC(2026, 0, 1, hh, mm));
}

/** → "Mon, Dec 28" */
export const dayLabel = (day: Day) => dayFmt.format(Date.UTC(day.y, day.m, day.d));

const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

/** A pre-filled Google Calendar invite addressed to `guest`. */
export function calendarInviteUrl(opts: { day: Day; time: string; minutes: number; guest: string; title: string; details: string }) {
  const start = istInstant(opts.day, opts.time);
  const end = new Date(start.getTime() + opts.minutes * 60_000);
  const q = new URLSearchParams({
    action: "TEMPLATE",
    text: opts.title,
    dates: `${stamp(start)}/${stamp(end)}`,
    details: opts.details,
    add: opts.guest,
    ctz: "Asia/Kolkata",
  });
  return `https://calendar.google.com/calendar/render?${q}`;
}
