import { experiences } from "@/data/experience";
import { projects } from "@/data/projects";
import { SITE_URL, experienceLabel, profile, socials } from "@/data/site";

// Plain-text summary for AI crawlers (llmstxt.org format), built from the same data as the site.
export const dynamic = "force-static";
export const revalidate = 86400;

export function GET() {
  const lines = [
    `# ${profile.name}`,
    "",
    `> ${profile.role} at ${profile.company} and founder of Go2, based in Lucknow, India. Designs, builds, deploys and supports AI agents and software end to end, solo, alongside a full-time job.`,
    "",
    `- Working since May 2024 (${experienceLabel()} of experience).`,
    "- Studied at Chandigarh University and led its Google Developer Student Club.",
    "- Go2Billing, the Go2 billing and POS software for Indian shops, has 117 paying users.",
    `- Email: ${profile.email}`,
    "",
    "## Experience",
    "",
    ...experiences.map((e) => `- ${e.role}, ${e.company} (${e.startDate} – ${e.endDate}): ${e.summary}`),
    "",
    "## Projects",
    "",
    ...projects.map((p) => {
      const facts = [p.status, p.period, p.liveUrl && `live at ${p.liveUrl}`, `built with ${p.tech.join(", ")}`].filter(Boolean).join("; ");
      const figures = p.metrics?.map((m) => `${m.value} ${m.label}`).join("; ");
      return `- [${p.name}](${SITE_URL}/projects/${p.slug}): ${p.kicker}. ${p.description} (${facts}.)${figures ? ` Figures: ${figures}.` : ""}`;
    }),
    "",
    "## Writing",
    "",
    `- [Blog](${SITE_URL}/blogs): engineering posts and essays. Index: ${SITE_URL}/blogs/llms.txt. Full text: ${SITE_URL}/blogs/llms-full.txt`,
    "",
    "## Profiles",
    "",
    ...socials.map((s) => `- [${s.label}](${s.href})`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
