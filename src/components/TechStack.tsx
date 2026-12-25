import SectionHeader from "@/components/SectionHeader";
import { techGroups } from "@/data/techstack";

export default function TechStack() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="pt-28 sm:pt-36">
      <SectionHeader index="04" title="Stack">
        <h2 id="stack-title" className="text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] text-foreground sm:text-[40px]">
          What I build with.
        </h2>
      </SectionHeader>
      <dl className="divide-y divide-border border-y border-border">
        {techGroups.map((g) => (
          <div key={g.label} className="grid gap-3 py-5 sm:grid-cols-[180px_1fr] sm:gap-6">
            <dt className="text-[14px] font-medium text-foreground">{g.label}</dt>
            <dd>
              <ul className="flex flex-wrap gap-1.5">
                {g.items.map((t) => (
                  <li key={t} className="rounded-full bg-card px-3 py-1.5 text-[13px] text-muted" translate="no">
                    {t}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <a
        href="https://github.com/deepanshuvermaa"
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="code"
        className="mt-8 block overflow-x-auto rounded-[20px] bg-elevated p-5 shadow-card [direction:rtl]"
        aria-label="GitHub contribution graph for deepanshuvermaa"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://ghchart.rshah.org/16a34a/deepanshuvermaa"
          alt=""
          width={663}
          height={104}
          loading="lazy"
          className="w-full min-w-[600px] [direction:ltr] dark:opacity-90"
        />
      </a>
    </section>
  );
}
