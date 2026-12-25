import { ArrowUpRight, Command } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { BLOG_URL, getPosts } from "@/lib/blog";

const fmt = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

// One pastel per sheet, light and dark.
const tints = [
  { sheet: "bg-[#eefaf4] dark:bg-[#11241c]", band: "bg-[#c6ecd9] dark:bg-[#1c4232]", ink: "text-[#2f9e6e] dark:text-[#5fd3a0]" },
  { sheet: "bg-[#fff6e6] dark:bg-[#272011]", band: "bg-[#ffe1aa] dark:bg-[#4a3a17]", ink: "text-[#d18a0a] dark:text-[#f4c25a]" },
  { sheet: "bg-[#fff0ea] dark:bg-[#291912]", band: "bg-[#ffcfba] dark:bg-[#4d2b1f]", ink: "text-[#df6a40] dark:text-[#ff9b75]" },
  { sheet: "bg-[#fff0f3] dark:bg-[#2a1418]", band: "bg-[#ffcbd6] dark:bg-[#4d2630]", ink: "text-[#de4a6b] dark:text-[#ff8aa3]" },
  { sheet: "bg-[#f3f0ff] dark:bg-[#1b172e]", band: "bg-[#d9d1ff] dark:bg-[#332b57]", ink: "text-[#7862e4] dark:text-[#a99bff]" },
  { sheet: "bg-[#edf5ff] dark:bg-[#111c2c]", band: "bg-[#c8dffd] dark:bg-[#1f3552]", ink: "text-[#3a84de] dark:text-[#7db4ff]" },
];

export default async function Writing() {
  const posts = await getPosts(5);
  // Oldest at the back on the left, newest in front on the right.
  const sheets = [...posts].reverse();

  return (
    <section id="writing" aria-labelledby="writing-title" className="pt-28 sm:pt-36">
      <SectionHeader index="05" title="Writing">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="writing-title" className="text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] text-foreground sm:text-[40px]">
            Notes from the build.
          </h2>
          <a
            href={BLOG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[14px] font-medium text-muted hover:text-foreground"
          >
            All posts <ArrowUpRight size={15} aria-hidden />
          </a>
        </div>
      </SectionHeader>

      <div data-focus-item className="relative overflow-hidden rounded-[28px] bg-elevated shadow-card sm:h-[420px]">
        {/* Pastel ribbons trailing into the stack */}
        <div aria-hidden className="absolute left-0 top-[104px] hidden w-[230px] flex-col gap-2 opacity-70 sm:flex">
          {tints.map((t, i) => (
            <span key={i} className={`h-5 rounded-r-full ${t.band}`} style={{ width: `${100 - i * 6}%` }} />
          ))}
        </div>

        {/* Phones: a swipeable row, newest first. Larger screens: the fanned paper stack. */}
        <ul className="flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto p-4 [scrollbar-width:none] sm:block sm:overflow-visible sm:p-0 [&::-webkit-scrollbar]:hidden">
          {sheets.map((p, i) => {
            const t = tints[i % tints.length];
            return (
              <li
                key={p.href}
                className="order-[calc(var(--i)*-1)] w-[78%] max-w-[300px] shrink-0 snap-start sm:absolute sm:z-(--i) sm:left-[calc(150px+var(--i)*128px)] sm:top-[calc(78px-var(--i)*10px)] sm:w-[320px] sm:max-w-none sm:transition-transform sm:duration-300 sm:ease-[var(--ease-out)] sm:hover:z-10 sm:hover:-translate-y-3 sm:focus-within:z-10 sm:focus-within:-translate-y-3"
                style={{ "--i": i } as React.CSSProperties}
              >
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="read"
                  className={`block h-[320px] rounded-[18px] p-2.5 shadow-[0_10px_24px_-12px_rgb(0_0_0/0.22),0_2px_6px_rgb(0_0_0/0.06),inset_0_0_0_1px_rgb(255_255_255/0.6)] dark:shadow-[0_10px_24px_-12px_rgb(0_0_0/0.7),inset_0_0_0_1px_rgb(255_255_255/0.06)] sm:h-[380px] sm:shadow-[0_18px_40px_-12px_rgb(0_0_0/0.22),0_2px_6px_rgb(0_0_0/0.06),inset_0_0_0_1px_rgb(255_255_255/0.6)] sm:dark:shadow-[0_18px_40px_-12px_rgb(0_0_0/0.7),inset_0_0_0_1px_rgb(255_255_255/0.06)] ${t.sheet}`}
                >
                  <span className="flex h-9 items-center gap-2 rounded-[10px] bg-white/85 px-3 text-[12px] text-neutral-400 dark:bg-white/5 dark:text-neutral-500">
                    <Command size={13} strokeWidth={2.25} className={t.ink} aria-hidden />
                    <span className="truncate">
                      {p.section} · <time dateTime={p.date}>{fmt.format(new Date(p.date))}</time>
                    </span>
                  </span>
                  <span className={`mt-2.5 block rounded-[10px] px-3 py-2.5 ${t.band}`}>
                    <span className="line-clamp-2 text-[14px] font-medium leading-snug text-neutral-900 dark:text-neutral-50">
                      {p.title}
                    </span>
                  </span>
                  <span className="mt-3 line-clamp-5 block px-3 text-[13px] leading-relaxed text-neutral-600 sm:line-clamp-6 dark:text-neutral-400">
                    {p.description}
                  </span>
                  <span className={`mt-4 flex items-center gap-1 px-3 text-[12px] font-medium ${t.ink}`}>
                    Read the post <ArrowUpRight size={13} aria-hidden />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        <a
          href={BLOG_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open the blog"
          className="pressable absolute bottom-5 left-5 z-20 grid size-12 place-items-center rounded-full bg-elevated text-muted shadow-card hover:text-foreground max-sm:hidden"
        >
          <ArrowUpRight size={20} aria-hidden />
        </a>
      </div>
    </section>
  );
}
