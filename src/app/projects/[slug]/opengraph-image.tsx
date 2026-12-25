import { ImageResponse } from "next/og";
import { projects } from "@/data/projects";
import { monogram } from "@/lib/monogram";
import { Frame, OG_SIZE, Stats, Title, clip, ogFonts, publicPng } from "@/lib/og";

export const alt = "A project built solo by Deepanshu Verma";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return new Response("Not found", { status: 404 });

  const radius = 34;
  let icon: React.ReactNode;
  if (p.icon) {
    // The renderer ignores border-radius on <img>, so a clipping box rounds the icon.
    icon = (
      <div style={{ display: "flex", width: 120, height: 120, borderRadius: radius, overflow: "hidden" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={await publicPng(p.icon.replace(/^\//, ""), 240)} width={120} height={120} alt="" />
      </div>
    );
  } else {
    const m = monogram(p);
    icon = (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 120,
          height: 120,
          borderRadius: radius,
          backgroundImage: m.background,
          fontSize: 52,
          fontWeight: 600,
        }}
      >
        {m.letter}
      </div>
    );
  }

  return new ImageResponse(
    <Frame header={<Title icon={icon} name={p.name} sub={p.kicker} />}>
      <div style={{ fontSize: 40, lineHeight: 1.3, letterSpacing: "-0.015em", maxWidth: 1000, color: "#ededed" }}>
        {clip(p.tagline ?? p.description, 150)}
      </div>
      {p.metrics?.length ? (
        <Stats items={p.metrics} />
      ) : (
        <div style={{ display: "flex", gap: 12, borderTop: "1px solid rgba(255,255,255,0.12)", paddingTop: 28 }}>
          {p.tech.slice(0, 5).map((t) => (
            <div key={t} style={{ fontSize: 24, color: "#d4d4d4", padding: "10px 20px", borderRadius: 999, backgroundColor: "rgba(255,255,255,0.08)" }}>
              {t}
            </div>
          ))}
        </div>
      )}
    </Frame>,
    { ...size, fonts: await ogFonts() },
  );
}
