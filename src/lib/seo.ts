import type { Project } from "@/data/projects";
import { experiences } from "@/data/experience";
import { SITE_URL, profile, socials } from "@/data/site";

// schema.org graphs. One Person node, referenced by @id everywhere, so search and AI engines
// tie the site, the social profiles and every project to the same person.
const PERSON = `${SITE_URL}/#person`;
const org = (company: string) => {
  const e = experiences.find((x) => x.company === company);
  return { "@type": "Organization", name: company, ...(e && { url: e.url }) };
};

export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON,
        name: profile.name,
        url: SITE_URL,
        image: `${SITE_URL}/images/portrait.webp`,
        jobTitle: profile.role,
        worksFor: org(profile.company),
        alumniOf: { "@type": "CollegeOrUniversity", name: "Chandigarh University" },
        homeLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: "Lucknow", addressCountry: "IN" } },
        email: `mailto:${profile.email}`,
        // sameAs is for profiles elsewhere; the blog lives on this site.
        sameAs: socials.map((s) => s.href).filter((href) => !href.startsWith(SITE_URL)),
        knowsAbout: [
          "AI agents",
          "Large language models",
          "LLM routing",
          "Retrieval-augmented generation",
          "Voice AI agents",
          "Model Context Protocol",
          "Full-stack development",
        ],
      },
      { ...org("Go2"), "@id": `${SITE_URL}/#go2`, founder: { "@id": PERSON } },
      { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: profile.name, inLanguage: "en", publisher: { "@id": PERSON } },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profile`,
        url: SITE_URL,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": PERSON },
      },
    ],
  };
}

export function projectGraph(p: Project) {
  const url = `${SITE_URL}/projects/${p.slug}`;
  const elsewhere = [p.liveUrl, p.githubUrl].filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        // CreativeWork rather than SoftwareApplication: Google flags SoftwareApplication without price or ratings.
        "@type": "CreativeWork",
        "@id": `${url}#work`,
        name: p.name,
        headline: p.tagline ?? p.description,
        description: p.description,
        genre: p.kicker,
        url,
        ...(elsewhere.length > 0 && { sameAs: elsewhere }),
        image: `${url}/opengraph-image`,
        keywords: p.tech.join(", "),
        creator: { "@type": "Person", "@id": PERSON, name: profile.name, url: SITE_URL },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: profile.name, item: SITE_URL },
          { "@type": "ListItem", position: 2, name: p.name, item: url },
        ],
      },
    ],
  };
}
