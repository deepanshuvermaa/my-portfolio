import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import type { Project } from "@/data/projects";
import { ComingSoon, StatusBadge } from "@/components/ProjectCard";
import { GithubIcon } from "@/components/icons";
import Footer from "@/components/Footer";

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-border py-10 md:grid-cols-[200px_1fr] md:gap-10">
      <h2 className="text-[15px] font-medium text-foreground">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export default function ProjectDetail({ project: p, nextProject }: { project: Project; nextProject: Project | null }) {
  return (
    <main id="main" className="mx-auto max-w-5xl px-4 pt-24 sm:px-6 sm:pt-28">
      <Link
        href="/#work"
        className="pressable -ml-2 inline-flex h-9 items-center gap-1.5 rounded-full px-2 text-[14px] text-muted hover:text-foreground"
      >
        <ArrowLeft size={15} aria-hidden /> All work
      </Link>

      <header className="mt-8">
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge status={p.status} />
          <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-subtle">
            {p.kicker}
            {p.period && <span className="tabular-nums"> · {p.period}</span>}
          </p>
        </div>
        <h1 className="mt-4 font-serif text-[44px] leading-[1.02] tracking-[-0.01em] text-foreground sm:text-[64px]">{p.name}</h1>
        {p.aka && <p className="mt-2 text-[15px] text-subtle">{p.aka}</p>}
        <p className="mt-5 max-w-2xl text-[19px] leading-relaxed text-muted">{p.description}</p>
        <p className="mt-4 text-[14px] text-subtle">
          {p.role ?? "Creator"} · Designed, built and shipped solo, alongside a full-time job
        </p>
        <div className="mt-7 flex flex-wrap gap-2.5">
          {p.liveUrl && (
            <a
              href={p.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="live"
              className="pressable inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-5 text-[15px] font-medium text-background hover:opacity-90"
            >
              Visit live <ArrowUpRight size={16} aria-hidden />
            </a>
          )}
          {p.githubUrl && (
            <a
              href={p.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="code"
              className="pressable inline-flex h-11 items-center gap-2 rounded-full bg-card px-5 text-[15px] font-medium text-foreground hover:bg-border"
            >
              <GithubIcon size={16} /> Source
            </a>
          )}
        </div>
      </header>

      {p.metrics && (
        <dl className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[20px] bg-border shadow-card sm:grid-cols-3">
          {p.metrics.map((m) => (
            <div key={m.label} className="bg-elevated px-5 py-5">
              <dd className="text-[28px] font-semibold tracking-tight tabular-nums text-foreground">{m.value}</dd>
              <dt className="mt-1 text-[13px] text-muted">{m.label}</dt>
            </div>
          ))}
        </dl>
      )}

      <div className="mt-8 grid gap-4">
        {p.images.length ? (
          p.images.map((src, i) => (
            <div key={src} className="rounded-[20px] bg-elevated p-2 shadow-card">
              <div className="img-outline relative aspect-[16/10] overflow-hidden rounded-[12px]">
                <Image
                  src={src}
                  alt={`${p.name} screenshot ${i + 1}`}
                  fill
                  priority={i === 0}
                  sizes="(min-width: 1024px) 976px, 100vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          ))
        ) : (
          <div className="rounded-[20px] bg-elevated p-2 shadow-card">
            <div className="aspect-[16/9] overflow-hidden rounded-[12px]">
              <ComingSoon name={p.name} />
            </div>
          </div>
        )}
      </div>

      <div className="mt-16">
        <Block title="Why I built it">
          <p className="max-w-2xl text-[17px] leading-[1.7] text-muted">{p.story.origin}</p>
        </Block>
        <Block title="What it does">
          <p className="max-w-2xl text-[17px] leading-[1.7] text-muted">{p.story.solution}</p>
          <ul className="mt-6 grid gap-3">
            {p.story.features.map((f) => (
              <li key={f} className="flex gap-3 text-[15.5px] leading-relaxed text-muted">
                <Check size={16} strokeWidth={2.25} className="mt-1 shrink-0 text-green" aria-hidden />
                {f}
              </li>
            ))}
          </ul>
        </Block>
        {p.modules && (
          <Block title="Modules">
            <div className="grid gap-4 sm:grid-cols-2">
              {p.modules.map((m) => (
                <div key={m.name} className="rounded-[16px] bg-elevated p-5 shadow-card">
                  <h3 className="text-[16px] font-semibold tracking-tight text-foreground">{m.name}</h3>
                  <ul className="mt-3 space-y-2">
                    {m.points.map((pt) => (
                      <li key={pt} className="relative pl-4 text-[14px] leading-relaxed text-muted before:absolute before:left-0 before:top-[0.65em] before:size-1 before:rounded-full before:bg-border-strong">
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Block>
        )}
        <Block title="How it’s built">
          <p className="max-w-2xl text-[17px] leading-[1.7] text-muted">{p.story.engineering}</p>
          <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Stack">
            {p.tech.map((t) => (
              <li key={t} className="rounded-full bg-card px-3 py-1.5 text-[13px] text-muted" translate="no">
                {t}
              </li>
            ))}
          </ul>
        </Block>
        <Block title="What’s next">
          <p className="max-w-2xl text-[17px] leading-[1.7] text-muted">{p.story.future}</p>
        </Block>
      </div>

      {nextProject && (
        <Link
          href={`/projects/${nextProject.slug}`}
          data-cursor="view"
          className="group mt-10 flex items-center justify-between gap-6 rounded-[20px] bg-elevated p-6 shadow-card sm:p-8"
        >
          <div className="min-w-0">
            <p className="text-[13px] text-subtle">Next project</p>
            <p className="mt-1 font-serif text-[30px] tracking-tight text-foreground">{nextProject.name}</p>
            <p className="mt-1 truncate text-[15px] text-muted">{nextProject.kicker}</p>
          </div>
          <ArrowRight
            size={22}
            aria-hidden
            className="shrink-0 text-muted transition-transform duration-200 ease-out group-hover:translate-x-1 group-hover:text-foreground"
          />
        </Link>
      )}
      <Footer />
    </main>
  );
}
