import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");

export default function SpotlightCard({ project: p, priority = false }: { project: Project; priority?: boolean }) {
  return (
    <article data-focus-item className="relative flex flex-col rounded-[28px] bg-elevated p-2.5 shadow-card">
      <div className="px-4 pb-2 pt-4 sm:px-5 sm:pt-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-center gap-4">
            {p.icon && (
              <span className="img-outline relative size-14 shrink-0 overflow-hidden rounded-[16px]">
                <Image src={p.icon} alt="" width={56} height={56} className="size-full object-cover" />
              </span>
            )}
            <h3 className="truncate text-[24px] font-semibold tracking-[-0.02em] text-foreground sm:text-[28px]">
              {/* Stretched link: the whole card opens the case study */}
              <Link href={`/projects/${p.slug}`} data-cursor="view" className="after:absolute after:inset-0 after:rounded-[28px]">
                {p.name}
              </Link>
            </h3>
          </div>
          {p.badge && (
            <span className="mt-1 hidden shrink-0 rounded-[10px] bg-card px-3 py-1.5 text-[14px] font-medium tabular-nums text-foreground sm:block">
              {p.badge}
            </span>
          )}
        </div>
        <p className="mt-5 max-w-md text-pretty text-[17px] leading-relaxed text-muted">{p.tagline ?? p.description}</p>
        {p.badge && (
          <p className="mt-3 text-[14px] font-medium tabular-nums text-foreground sm:hidden">{p.badge}</p>
        )}
        {p.liveUrl && (
          <a
            href={p.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="live"
            className="pressable relative z-10 mt-6 inline-flex h-12 items-center gap-2 rounded-[14px] bg-card px-5 text-[16px] font-medium text-foreground hover:bg-border"
          >
            {host(p.liveUrl)}
            <ArrowUpRight size={16} strokeWidth={2.25} aria-hidden />
          </a>
        )}
      </div>

      <div className="mt-6 flex-1 rounded-[18px] bg-card p-4 sm:p-6">
        <div className="img-outline relative aspect-[16/10] overflow-hidden rounded-[10px] shadow-[0_12px_32px_-8px_rgb(0_0_0/0.18),0_2px_6px_rgb(0_0_0/0.06)]">
          <Image
            src={p.images[0]}
            alt={`${p.name} landing page`}
            fill
            priority={priority}
            sizes="(min-width: 768px) 440px, 100vw"
            className="object-cover object-top"
          />
        </div>
      </div>
    </article>
  );
}
