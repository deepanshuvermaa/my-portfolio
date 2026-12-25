import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown } from "lucide-react";
import type { Project } from "@/data/projects";
import { ComingSoon, StatusBadge } from "@/components/ProjectCard";
import { GithubIcon } from "@/components/icons";
import Footer from "@/components/Footer";

const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");
const TOP_FEATURES = 6;

function Label({ children }: { children: React.ReactNode }) {
  return <h2 className="font-mono text-[12px] uppercase tracking-[0.14em] text-subtle">{children}</h2>;
}

function Shot({ src, alt, priority = false }: { src: string; alt: string; priority?: boolean }) {
  return (
    <div className="rounded-[24px] bg-card p-3 sm:p-6">
      <div className="img-outline relative aspect-[16/10] overflow-hidden rounded-[12px] shadow-[0_12px_32px_-8px_rgb(0_0_0/0.18),0_2px_6px_rgb(0_0_0/0.06)]">
        <Image src={src} alt={alt} fill priority={priority} sizes="(min-width: 1024px) 976px, 100vw" className="object-cover object-top" />
      </div>
    </div>
  );
}

function Feature({ text }: { text: string }) {
  return (
    <li className="flex gap-3 rounded-[18px] bg-elevated p-4 text-[15px] leading-relaxed text-muted shadow-card">
      <Check size={16} strokeWidth={2.25} className="mt-1 shrink-0 text-green" aria-hidden />
      {text}
    </li>
  );
}

/** Native disclosure row: keyboard and screen-reader support come with <details>. */
function Disclosure({ summary, meta, children }: { summary: string; meta?: string; children: React.ReactNode }) {
  return (
    <details className="group border-t border-border">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
        <span className="text-[16px] font-medium text-foreground">{summary}</span>
        <span className="flex items-center gap-3 text-[13px] tabular-nums text-subtle">
          {meta}
          <ChevronDown size={18} aria-hidden className="transition-transform duration-200 ease-[var(--ease-out)] group-open:rotate-180" />
        </span>
      </summary>
      <div className="pb-6">{children}</div>
    </details>
  );
}

export default function ProjectDetail({ project: p, nextProject }: { project: Project; nextProject: Project | null }) {
  const [cover, ...rest] = p.images;
  const top = p.story.features.slice(0, TOP_FEATURES);
  const more = p.story.features.slice(TOP_FEATURES);

  return (
    <main id="main" className="mx-auto max-w-5xl px-4 pt-24 sm:px-6 sm:pt-28">
      <Link
        href="/#work"
        className="pressable -ml-2 inline-flex h-9 items-center gap-1.5 rounded-full px-2 text-[14px] text-muted hover:text-foreground"
      >
        <ArrowLeft size={15} aria-hidden /> All work
      </Link>

      <header className="mt-8">
        <div className="flex items-center gap-4">
          {p.icon ? (
            <span className="img-outline relative size-16 shrink-0 overflow-hidden rounded-[18px]">
              <Image src={p.icon} alt="" width={64} height={64} className="size-full object-cover" priority />
            </span>
          ) : (
            <span className="grid size-16 shrink-0 place-items-center rounded-[18px] bg-card text-[26px] font-semibold text-foreground" aria-hidden>
              {p.name[0]}
            </span>
          )}
          <div className="min-w-0">
            <h1 className="text-[32px] font-semibold leading-tight tracking-[-0.03em] text-foreground sm:text-[44px]">{p.name}</h1>
            <p className="text-[15px] text-muted">{p.kicker}</p>
          </div>
        </div>

        <p className="mt-6 max-w-2xl text-pretty text-[18px] leading-relaxed text-muted sm:text-[20px]">{p.tagline ?? p.description}</p>

        <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[14px] text-subtle">
          <StatusBadge status={p.status} />
          {p.period && <span className="tabular-nums">{p.period}</span>}
          <span>{p.role ?? "Creator"}</span>
          <span>Built solo, alongside a full-time job</span>
        </p>

        <div className="mt-7 flex flex-wrap gap-2.5">
          {p.liveUrl && (
            <a
              href={p.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="live"
              className="pressable inline-flex h-11 items-center gap-2 rounded-[14px] bg-foreground px-5 text-[15px] font-medium text-background hover:opacity-90"
            >
              {host(p.liveUrl)} <ArrowUpRight size={16} strokeWidth={2.25} aria-hidden />
            </a>
          )}
          {p.githubUrl && (
            <a
              href={p.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="code"
              className="pressable inline-flex h-11 items-center gap-2 rounded-[14px] bg-card px-5 text-[15px] font-medium text-foreground hover:bg-border"
            >
              <GithubIcon size={16} /> Source
            </a>
          )}
        </div>
      </header>

      <div className="mt-12">
        {cover ? (
          <Shot src={cover} alt={`${p.name} screenshot`} priority />
        ) : (
          <div className="rounded-[24px] bg-card p-3 sm:p-6">
            <div className="aspect-[16/9] overflow-hidden rounded-[12px]">
              <ComingSoon name={p.name} />
            </div>
          </div>
        )}
      </div>

      {p.metrics && (
        <dl className="mt-4 grid gap-3 sm:grid-cols-3">
          {p.metrics.map((m) => (
            // Phones: one compact row per figure. Larger screens: tiles with the figure on top.
            <div
              key={m.label}
              className="flex flex-row-reverse items-baseline justify-end gap-3 rounded-[20px] bg-elevated px-5 py-4 shadow-card sm:flex-col-reverse sm:items-start sm:justify-start sm:gap-1 sm:py-5"
            >
              <dt className="text-[14px] text-muted">{m.label}</dt>
              <dd className="text-[24px] font-semibold tracking-[-0.02em] tabular-nums text-foreground sm:text-[30px]">{m.value}</dd>
            </div>
          ))}
        </dl>
      )}

      <section className="mt-20 max-w-3xl">
        <Label>Why I built it</Label>
        <p className="mt-4 text-pretty text-[22px] font-medium leading-snug tracking-[-0.015em] text-foreground sm:text-[26px]">{p.story.origin}</p>
      </section>

      <section className="mt-20">
        <Label>What it does</Label>
        <ul className="mt-5 grid gap-3 md:grid-cols-2">
          {top.map((f) => (
            <Feature key={f} text={f} />
          ))}
        </ul>
        {more.length > 0 && (
          <details className="group mt-3">
            <summary className="pressable inline-flex h-10 cursor-pointer list-none items-center gap-1.5 rounded-full px-3 text-[14px] font-medium text-muted hover:text-foreground [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">Show {more.length} more</span>
              <span className="hidden group-open:inline">Show fewer</span>
              <ChevronDown size={16} aria-hidden className="transition-transform duration-200 ease-[var(--ease-out)] group-open:rotate-180" />
            </summary>
            <ul className="mt-2 grid gap-3 md:grid-cols-2">
              {more.map((f) => (
                <Feature key={f} text={f} />
              ))}
            </ul>
          </details>
        )}
      </section>

      {rest.length > 0 && (
        <div className={rest.length > 1 ? "mt-16 grid gap-4 md:grid-cols-2" : "mt-16"}>
          {rest.map((src, i) => (
            <Shot key={src} src={src} alt={`${p.name} screenshot ${i + 2}`} />
          ))}
        </div>
      )}

      <section className="mt-20">
        <Label>Under the hood</Label>
        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Stack">
          {p.tech.map((t) => (
            <li key={t} className="rounded-full bg-card px-3 py-1.5 text-[13px] text-muted" translate="no">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-8 border-b border-border">
          <Disclosure summary="How it works">
            <div className="max-w-2xl space-y-4 text-[16px] leading-[1.7] text-muted">
              <p>{p.story.solution}</p>
              <p>{p.story.engineering}</p>
            </div>
          </Disclosure>
          {p.modules?.map((m) => (
            <Disclosure key={m.name} summary={m.name} meta={`${m.points.length}`}>
              <ul className="max-w-2xl space-y-2.5">
                {m.points.map((pt) => (
                  <li
                    key={pt}
                    className="relative pl-4 text-[15px] leading-relaxed text-muted before:absolute before:left-0 before:top-[0.7em] before:size-1 before:rounded-full before:bg-border-strong"
                  >
                    {pt}
                  </li>
                ))}
              </ul>
            </Disclosure>
          ))}
        </div>
      </section>

      <section className="mt-16 rounded-[24px] bg-card p-6 sm:p-8">
        <Label>What’s next</Label>
        <p className="mt-3 max-w-2xl text-pretty text-[17px] leading-relaxed text-foreground">{p.story.future}</p>
      </section>

      {nextProject && (
        <Link
          href={`/projects/${nextProject.slug}`}
          data-cursor="view"
          className="group mt-4 flex items-center justify-between gap-6 rounded-[24px] bg-elevated p-5 shadow-card transition-shadow duration-200 hover:shadow-card-hover sm:p-6"
        >
          <span className="flex min-w-0 items-center gap-4">
            {nextProject.icon ? (
              <span className="img-outline relative size-12 shrink-0 overflow-hidden rounded-[14px]">
                <Image src={nextProject.icon} alt="" width={48} height={48} className="size-full object-cover" />
              </span>
            ) : (
              <span className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-card text-[20px] font-semibold text-foreground" aria-hidden>
                {nextProject.name[0]}
              </span>
            )}
            <span className="min-w-0">
              <span className="block text-[13px] text-subtle">Next project</span>
              <span className="block truncate text-[19px] font-semibold tracking-[-0.015em] text-foreground">{nextProject.name}</span>
            </span>
          </span>
          <ArrowRight
            size={20}
            aria-hidden
            className="shrink-0 text-muted transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-1 group-hover:text-foreground"
          />
        </Link>
      )}
      <Footer />
    </main>
  );
}
