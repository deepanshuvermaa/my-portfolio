import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ProjectCard from "@/components/ProjectCard";
import SectionHeader from "@/components/SectionHeader";
import { featuredProjects, labProjects, moreProjects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="work" aria-labelledby="work-title" className="pt-28 sm:pt-36">
      <SectionHeader index="01" title="Work">
        <h2 id="work-title" className="max-w-2xl text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] text-foreground sm:text-[40px]">
          Products I’ve designed, built and shipped on my own.
        </h2>
        <p className="max-w-2xl text-[17px] leading-relaxed text-muted">
          Every project here is a solo build, from the first line of code to deployment and support, made in the
          hours around a full-time, nine-hour workday.
        </p>
      </SectionHeader>

      <div className="grid gap-5 md:grid-cols-2">
        {featuredProjects.map((p, i) => (
          <div key={p.slug} className={i === 0 ? "md:col-span-2" : undefined}>
            <ProjectCard project={p} large={i === 0} priority={i < 3} />
          </div>
        ))}
      </div>

      <h3 className="mb-6 mt-20 text-[22px] font-semibold tracking-tight text-foreground">More products</h3>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {moreProjects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>

      <h3 className="mb-4 mt-20 text-[22px] font-semibold tracking-tight text-foreground">In the lab</h3>
      <ul className="divide-y divide-border border-y border-border">
        {labProjects.map((p) => (
          <li key={p.slug} className="group relative flex items-center justify-between gap-6 py-5">
            <div className="min-w-0">
              <Link
                href={`/projects/${p.slug}`}
                data-cursor="view"
                className="text-[17px] font-medium text-foreground after:absolute after:inset-0"
              >
                {p.name}
              </Link>
              <p className="mt-1 truncate text-[15px] text-muted">{p.description}</p>
            </div>
            <ArrowUpRight
              size={18}
              aria-hidden
              className="shrink-0 text-subtle transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
