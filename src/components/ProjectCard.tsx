import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project, Status } from "@/data/projects";
import { GithubIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

const dot: Record<Status, string> = {
  Live: "bg-green",
  Beta: "bg-amber-500",
  "In progress": "bg-sky-500",
  "Open source": "bg-neutral-400",
};

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span className="inline-flex h-6 items-center gap-1.5 rounded-full bg-background/80 px-2.5 text-[12px] font-medium text-foreground backdrop-blur-md">
      <span className={cn("size-1.5 rounded-full", dot[status])} aria-hidden />
      {status}
    </span>
  );
}

export function ComingSoon({ name, className }: { name: string; className?: string }) {
  return (
    <div
      className={cn(
        "flex size-full flex-col items-center justify-center gap-2 bg-card bg-[radial-gradient(var(--line-strong)_1px,transparent_1px)] [background-size:14px_14px]",
        className,
      )}
    >
      <span className="font-serif text-[28px] tracking-tight text-foreground">{name}</span>
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">Screenshot coming soon</span>
    </div>
  );
}

export default function ProjectCard({
  project,
  large = false,
  priority = false,
}: {
  project: Project;
  large?: boolean;
  priority?: boolean;
}) {
  const cover = project.images[0];
  const external = project.liveUrl ?? project.githubUrl;

  return (
    <article className="group relative flex flex-col rounded-[20px] bg-elevated p-2 shadow-card transition-[transform,box-shadow] duration-300 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-1 [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-card-hover">
      <div className={cn("img-outline relative overflow-hidden rounded-[12px]", large ? "aspect-[16/8.5]" : "aspect-[16/10]")}>
        {cover ? (
          <Image
            src={cover}
            alt={`${project.name} landing page`}
            fill
            priority={priority}
            sizes={large ? "(min-width: 1024px) 976px, 100vw" : "(min-width: 768px) 480px, 100vw"}
            className="object-cover object-top transition-transform duration-500 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.02]"
          />
        ) : (
          <ComingSoon name={project.name} />
        )}
        <div className="absolute left-3 top-3">
          <StatusBadge status={project.status} />
        </div>
      </div>

      <div className="flex flex-1 flex-col px-3 pb-3 pt-4">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">{project.kicker}</p>
            <h3 className={cn("mt-1 font-semibold tracking-tight text-foreground", large ? "text-[24px]" : "text-[19px]")}>
              {/* Stretched link: the whole card opens the case study */}
              <Link href={`/projects/${project.slug}`} data-cursor="view" className="after:absolute after:inset-0 after:rounded-[20px]">
                {project.name}
              </Link>
            </h3>
          </div>
          {external && (
            <a
              href={external}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor={project.liveUrl ? "live" : "code"}
              aria-label={project.liveUrl ? `Open ${project.name} live` : `${project.name} on GitHub`}
              className="pressable relative z-10 grid size-10 shrink-0 place-items-center rounded-full bg-card text-foreground transition-colors duration-150 hover:bg-foreground hover:text-background"
            >
              {project.liveUrl ? <ArrowUpRight size={17} strokeWidth={2} /> : <GithubIcon size={16} />}
            </a>
          )}
        </div>
        <p className={cn("mt-2 text-pretty leading-relaxed text-muted", large ? "max-w-2xl text-[16px]" : "text-[15px]")}>
          {project.description}
        </p>
        {project.metrics && large && (
          <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
            {project.metrics.map((m) => (
              <div key={m.label}>
                <dd className="text-[20px] font-semibold tracking-tight tabular-nums text-foreground">{m.value}</dd>
                <dt className="text-[13px] text-muted">{m.label}</dt>
              </div>
            ))}
          </dl>
        )}
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-5" aria-label="Built with">
          {project.tech.slice(0, large ? 7 : 4).map((t) => (
            <li key={t} className="rounded-full bg-card px-2.5 py-1 text-[12px] text-muted" translate="no">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
