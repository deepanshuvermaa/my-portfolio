import SectionHeader from "@/components/SectionHeader";
import { experiences } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="pt-28 sm:pt-36">
      <SectionHeader index="02" title="Experience">
        <h2 id="experience-title" className="text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] text-foreground sm:text-[40px]">
          Where I’ve worked.
        </h2>
      </SectionHeader>

      <ol className="border-t border-border">
        {experiences.map((e, i) => (
          <li key={e.company} className="border-b border-border">
            <details className="group" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-start gap-4 py-6 [&::-webkit-details-marker]:hidden">
                <div className="grid min-w-0 flex-1 gap-1 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6">
                  <div className="min-w-0">
                    <h3 className="text-[18px] font-semibold tracking-tight text-foreground">
                      {e.role} <span className="font-normal text-muted">at</span>{" "}
                      <span translate="no">{e.company}</span>
                    </h3>
                    <p className="mt-1 text-[15px] text-muted">{e.summary}</p>
                  </div>
                  <p className="font-mono text-[13px] tabular-nums text-subtle">
                    {e.startDate} – {e.endDate}
                  </p>
                </div>
                <span
                  aria-hidden
                  className="mt-1.5 grid size-6 shrink-0 place-items-center rounded-full bg-card text-muted transition-transform duration-200 ease-out group-open:rotate-45"
                >
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M5 1v8M1 5h8" />
                  </svg>
                </span>
              </summary>
              <div className="pb-7 pr-10">
                <ul className="space-y-2.5">
                  {e.bullets.map((b) => (
                    <li key={b} className="relative pl-5 text-[15px] leading-relaxed text-muted before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-border-strong">
                      {b}
                    </li>
                  ))}
                </ul>
                <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Stack">
                  {e.tech.map((t) => (
                    <li key={t} className="rounded-full bg-card px-2.5 py-1 text-[12px] text-muted" translate="no">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          </li>
        ))}
      </ol>
    </section>
  );
}
