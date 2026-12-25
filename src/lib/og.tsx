import { readFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { SITE_HOST } from "@/data/site";

export const OG_SIZE = { width: 1200, height: 630 };

const muted = "#a3a3a3";

/** A public/ image as a PNG data URL. The OG renderer can't decode WebP. */
export async function publicPng(path: string, px: number) {
  const png = await sharp(join(process.cwd(), "public", path)).resize(px, px, { fit: "cover" }).png().toBuffer();
  return `data:image/png;base64,${png.toString("base64")}`;
}

export async function ogFonts() {
  const dir = join(process.cwd(), "src/app/fonts");
  const [regular, semibold] = await Promise.all([readFile(join(dir, "Geist-Regular.ttf")), readFile(join(dir, "Geist-SemiBold.ttf"))]);
  return [
    { name: "Geist", data: regular, weight: 400 as const, style: "normal" as const },
    { name: "Geist", data: semibold, weight: 600 as const, style: "normal" as const },
  ];
}

/** Cut at a word boundary so long taglines end cleanly instead of overflowing. */
export const clip = (text: string, max: number) => (text.length <= max ? text : `${text.slice(0, text.lastIndexOf(" ", max))}…`);

/** Dark card with the hero's ember glow; header row on top, `children` below it. */
export function Frame({ header, children }: { header: React.ReactNode; children: React.ReactNode }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        color: "#fff",
        fontFamily: "Geist",
        backgroundColor: "#0a0a0a",
        backgroundImage:
          "radial-gradient(circle at 12% 0%, rgba(255,140,60,0.32), transparent 52%), radial-gradient(circle at 100% 100%, rgba(255,255,255,0.08), transparent 55%)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        {header}
        <div style={{ fontSize: 24, color: muted, marginTop: 8 }}>{SITE_HOST}</div>
      </div>
      {children}
    </div>
  );
}

export function Title({ icon, name, sub }: { icon: React.ReactNode; name: string; sub: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
      {icon}
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 700 }}>
        <div style={{ fontSize: 64, fontWeight: 600, letterSpacing: "-0.03em", lineHeight: 1.05 }}>{name}</div>
        <div style={{ fontSize: 28, color: muted, marginTop: 10 }}>{sub}</div>
      </div>
    </div>
  );
}

/** Figures in a row, value over label, like the hero's proof strip. */
export function Stats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <div style={{ display: "flex", borderTop: "1px solid rgba(255,255,255,0.12)", paddingTop: 28 }}>
      {items.slice(0, 3).map((s, i) => (
        <div
          key={s.label}
          style={{
            display: "flex",
            flexDirection: "column",
            width: 352,
            paddingLeft: i ? 28 : 0,
            borderLeft: i ? "1px solid rgba(255,255,255,0.12)" : "none",
          }}
        >
          <div style={{ fontSize: 44, fontWeight: 600, letterSpacing: "-0.02em" }}>{s.value}</div>
          <div style={{ fontSize: 22, color: muted, marginTop: 6, maxWidth: 300 }}>{s.label}</div>
        </div>
      ))}
    </div>
  );
}
