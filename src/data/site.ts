export const SITE_URL = "https://deepanshuverma.com";
export const SITE_HOST = new URL(SITE_URL).host;

export const profile = {
  name: "Deepanshu Verma",
  role: "AI Engineer",
  company: "Mivi",
  email: "deepanshuverma966@gmail.com",
  // Month precision only — the full date of birth stays out of a public repo.
  born: { year: 2001, month: 6 },
  careerStart: { year: 2024, month: 5 },
  resume: "/resume.pdf",
  // Buy Me a Coffee (or UPI) link. The coffee card on the contact section shows once this is set.
  coffee: "",
};

// Intro calls: evening slots in India time, after the workday.
export const booking = {
  durations: [15, 30, 45],
  slots: ["19:30", "20:30", "21:30"],
};

/** Whole years between a {year, month} and `now`. */
export function yearsSince(from: { year: number; month: number }, now = new Date()) {
  const months = (now.getFullYear() - from.year) * 12 + (now.getMonth() + 1 - from.month);
  return Math.floor(months / 12);
}

/** Time since the career start, to the month: "2 yrs 7 mos", "3 yrs", "1 yr 1 mo". */
export function experienceLabel(now = new Date()) {
  const { year, month } = profile.careerStart;
  const total = Math.max(0, (now.getFullYear() - year) * 12 + (now.getMonth() + 1 - month));
  const unit = (n: number, one: string) => (n ? `${n} ${one}${n === 1 ? "" : "s"}` : "");
  return [unit(Math.floor(total / 12), "yr"), unit(total % 12, "mo")].filter(Boolean).join(" ") || "0 mos";
}

export type Social = { label: string; handle: string; href: string };

export const socials: Social[] = [
  { label: "GitHub", handle: "deepanshuvermaa", href: "https://github.com/deepanshuvermaa" },
  { label: "LinkedIn", handle: "deepanshu-verma", href: "https://www.linkedin.com/in/deepanshu-verma-238080200/" },
  { label: "X", handle: "@Deepans695", href: "https://x.com/Deepans695" },
  { label: "Instagram", handle: "@deepanshu.says", href: "https://www.instagram.com/deepanshu.says/" },
  { label: "Substack", handle: "@deepanshusays", href: "https://substack.com/@deepanshusays" },
  { label: "Blog", handle: "deepanshublogs", href: "https://deepanshublogs.pages.dev" },
];

export const mailto = (subject?: string) =>
  `mailto:${profile.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
