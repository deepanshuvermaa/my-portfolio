import Image from "next/image";
import { monogram } from "@/lib/monogram";
import { cn } from "@/lib/utils";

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
  const m = monogram(p);
  return (
    <span
      aria-hidden
      className={cn("grid shrink-0 place-items-center font-semibold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.25)]", className)}
      style={{ ...style, background: m.background, fontSize: Math.round(size * 0.42) }}
    >
      {m.letter}
    </span>
  );
}
