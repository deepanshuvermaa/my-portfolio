import Image from "next/image";
import { cn } from "@/lib/utils";

// Monogram tiles for projects without an app icon yet, picked by slug so each keeps its colour.
const monograms = [
  "bg-[linear-gradient(145deg,#3b3b3f,#121214)]",
  "bg-[linear-gradient(145deg,#ff8a4c,#e2481f)]",
  "bg-[linear-gradient(145deg,#5b8cff,#2f4fd8)]",
  "bg-[linear-gradient(145deg,#34c58a,#12855a)]",
  "bg-[linear-gradient(145deg,#a77bff,#6a3fe0)]",
  "bg-[linear-gradient(145deg,#ffbf3c,#e58a00)]",
];

// shortcut: multiplier 36 is the smallest that gives today's six monogram projects distinct colours; recheck when one is added.
export const monogramIndex = (slug: string) => [...slug].reduce((h, c) => (h * 36 + c.charCodeAt(0)) % 1000003, 0) % monograms.length;

/** App icon, or a monogram tile. Rounded like an iOS icon: the radius scales with the size. */
export default function ProjectIcon({
  project: p,
  size,
  priority = false,
  className,
}: {
  project: { slug: string; name: string; icon?: string };
  size: number;
  priority?: boolean;
  className?: string;
}) {
  const style = { width: size, height: size, borderRadius: Math.round(size * 0.28) };
  if (p.icon) {
    return (
      <span className={cn("img-outline relative shrink-0 overflow-hidden", className)} style={style}>
        <Image src={p.icon} alt="" width={size} height={size} priority={priority} className="size-full object-cover" />
      </span>
    );
  }
  return (
    <span
      aria-hidden
      className={cn(
        "grid shrink-0 place-items-center font-semibold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.25)]",
        monograms[monogramIndex(p.slug)],
        className,
      )}
      style={{ ...style, fontSize: Math.round(size * 0.42) }}
    >
      {p.name.replace(/^the\s+/i, "")[0]}
    </span>
  );
}
