import { ArrowUpRight } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { BLOG_URL, getPosts } from "@/lib/blog";

const fmt = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export default async function Writing() {
  const posts = await getPosts(4);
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
      <ul className="divide-y divide-border border-y border-border">
        {posts.map((p) => (
          <li key={p.href} className="group relative grid gap-1 py-6 sm:grid-cols-[1fr_auto] sm:gap-8">
            <div className="min-w-0">
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="read"
                className="text-[18px] font-medium tracking-tight text-foreground after:absolute after:inset-0"
              >
                {p.title}
              </a>
              <p className="mt-1.5 line-clamp-2 text-[15px] leading-relaxed text-muted">{p.description}</p>
            </div>
            <p className="font-mono text-[13px] tabular-nums text-subtle sm:pt-1">
              <time dateTime={p.date}>{fmt.format(new Date(p.date))}</time>
              <span className="mx-2 text-border-strong">·</span>
              {p.section}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
