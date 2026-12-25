import SectionHeader from "@/components/SectionHeader";
import { TechChip, TechLogo } from "@/components/TechLogo";
import { aiGroups, models, techGroups } from "@/data/techstack";

export default function TechStack() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="pt-28 sm:pt-36">
      <SectionHeader index="04" title="Stack">
        <h2 id="stack-title" className="text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] text-foreground sm:text-[40px]">
          What I build with.
        </h2>
        <p className="max-w-2xl text-[17px] leading-relaxed text-muted">
          AI first: models routed with failover, retrieval over real documents, voice agents on live calls and agents
          that work a screen, shipped with the backend, apps and infrastructure around them.
        </p>
      </SectionHeader>

      {/* AI systems */}
      <div className="rounded-[28px] bg-elevated p-2.5 shadow-card">
        <div className="px-3 pb-6 pt-3 sm:px-5 sm:pt-5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="text-[19px] font-semibold tracking-tight text-foreground">Models</h3>
            <p className="text-[13px] text-subtle">{models.note}</p>
          </div>
          <ul className="mt-6 grid grid-cols-4 gap-x-2 gap-y-5 sm:grid-cols-7">
            {models.items.map((m) => (
              <li key={m} className="flex flex-col items-center gap-2 text-center" translate="no">
                <span className="grid size-14 place-items-center rounded-[16px] bg-card sm:size-16 sm:rounded-[18px]">
                  <TechLogo name={m} size={26} />
                </span>
                <span className="text-[12px] font-medium text-muted sm:text-[13px]">{m}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid gap-2.5 md:grid-cols-[1.45fr_1fr]">
          {aiGroups.map((g) => (
            <div key={g.label} className="rounded-[20px] bg-card p-5">
              <h3 className="text-[16px] font-semibold tracking-tight text-foreground">{g.label}</h3>
              <p className="mt-1 text-[13px] text-subtle">{g.note}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {g.items.map((t) => (
                  <TechChip key={t} name={t} onCard />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {techGroups.map((g) => (
          <div key={g.label} className="rounded-[24px] bg-elevated p-5 shadow-card sm:p-6">
            <h3 className="text-[16px] font-semibold tracking-tight text-foreground">{g.label}</h3>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {g.items.map((t) => (
                <TechChip key={t} name={t} />
              ))}
            </ul>
          </div>
        ))}
      </div>

      <a
        href="https://github.com/deepanshuvermaa"
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="code"
        className="mt-3 block overflow-x-auto rounded-[24px] bg-elevated p-5 shadow-card [direction:rtl]"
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
