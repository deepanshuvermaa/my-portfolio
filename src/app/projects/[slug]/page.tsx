import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import JsonLd from "@/components/JsonLd";
import { projectGraph } from "@/lib/seo";
import ProjectDetail from "./ProjectDetail";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  // "AutoRAG: Self-improving RAG platform" catches searches for the product and for what it does.
  const title = `${p.name}: ${p.kicker}`;
  return {
    title,
    description: p.description,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title, description: p.description, url: `/projects/${p.slug}` },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = projects.findIndex((p) => p.slug === slug);
  if (i === -1) notFound();
  return (
    <>
      <JsonLd data={projectGraph(projects[i])} />
      <ProjectDetail project={projects[i]} nextProject={projects[(i + 1) % projects.length]} />
    </>
  );
}
