import ProjectList from "@/components/ProjectList";
import SectionHeader from "@/components/SectionHeader";
import SpotlightCard from "@/components/SpotlightCard";
import { listedProjects, spotlightProjects } from "@/data/projects";

const lastYear = (period?: string) => period?.match(/\d{4}/g)?.at(-1) ?? "";

export default function Projects() {
  const items = listedProjects.map((p) => ({
    slug: p.slug,
    name: p.name,
    description: p.description,
    status: p.status,
    year: lastYear(p.period),
    icon: p.icon,
    image: p.images[0],
  }));

  return (
    <section id="work" aria-labelledby="work-title" className="pt-12 sm:pt-16">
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
        {spotlightProjects.map((p) => (
          <SpotlightCard key={p.slug} project={p} priority />
        ))}
      </div>

      <div className="mt-20 flex items-baseline justify-between gap-4">
        <h3 className="text-[22px] font-semibold tracking-tight text-foreground">Everything else I’ve built</h3>
        <p className="font-mono text-[13px] tabular-nums text-subtle">{items.length} projects</p>
      </div>
      <div className="mt-5 border-t border-border pt-3">
        <ProjectList items={items} />
      </div>
    </section>
  );
}
