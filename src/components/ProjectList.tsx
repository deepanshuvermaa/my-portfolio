"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ComingSoon } from "@/components/ProjectCard";
import type { Status } from "@/data/projects";

export interface ListItem {
  slug: string;
  name: string;
  description: string;
  status: Status;
  year: string;
  image?: string;
}

const PREVIEW_W = 400;
const PREVIEW_H = 262; // 16:10 image plus the frame padding

const dot: Record<Status, string> = {
  Live: "bg-green",
  Beta: "bg-amber-500",
  "In progress": "bg-sky-500",
  "Open source": "bg-neutral-400",
};

/**
 * Directory-style project list. On fine pointers, hovering a row floats a screenshot
 * preview beside the cursor; touch devices get an inline thumbnail instead.
 */
export default function ProjectList({ items }: { items: ListItem[] }) {
  const [enabled, setEnabled] = useState(false);
  const [armed, setArmed] = useState(false); // preview images mount on first hover, not on page load
  const [active, setActive] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 420, damping: 38, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 420, damping: 38, mass: 0.6 });

  useEffect(() => setEnabled(matchMedia("(hover: hover) and (pointer: fine)").matches), []);

  // Float above the cursor so the hovered row stays readable; drop below it near the top of the screen.
  const track = (e: React.PointerEvent) => {
    x.set(Math.min(Math.max(e.clientX + 16, 16), window.innerWidth - PREVIEW_W - 16));
    const above = e.clientY - PREVIEW_H - 22;
    y.set(above >= 88 ? above : e.clientY + 30);
  };

  return (
    <>
      <ul
        onPointerEnter={(e) => {
          if (!enabled) return;
          setArmed(true);
          // Jump straight to the cursor on entry, then follow with the spring.
          track(e);
          sx.jump(x.get());
          sy.jump(y.get());
        }}
        onPointerMove={enabled ? track : undefined}
        onPointerLeave={() => setActive(null)}
        className="-mx-3"
      >
        {items.map((p, i) => (
          <li key={p.slug} data-focus-item>
            <Link
              href={`/projects/${p.slug}`}
              onPointerEnter={() => setActive(i)}
              className="group flex items-center gap-4 rounded-[14px] px-3 py-3 sm:py-3.5"
            >
              <span className="img-outline relative hidden aspect-[16/10] w-20 shrink-0 overflow-hidden rounded-[8px] bg-card [@media(hover:none)]:block">
                {p.image && <Image src={p.image} alt="" fill sizes="80px" className="object-cover object-top" />}
              </span>
              <span className="min-w-0 flex-1 sm:flex sm:items-baseline sm:gap-3">
                <span className="block text-[16px] font-medium tracking-tight text-foreground sm:shrink-0">{p.name}</span>
                <span className="mt-0.5 line-clamp-2 text-[15px] text-muted transition-colors duration-150 group-hover:text-foreground sm:mt-0 sm:line-clamp-1">
                  {p.description}
                </span>
              </span>
              <span className="hidden shrink-0 items-center gap-1.5 text-[13px] text-subtle md:flex">
                <span className={`size-1.5 rounded-full ${dot[p.status]}`} aria-hidden />
                {p.status}
              </span>
              <span className="hidden w-12 shrink-0 text-right font-mono text-[13px] tabular-nums text-subtle sm:block">{p.year}</span>
            </Link>
          </li>
        ))}
      </ul>

      {enabled && armed && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-[55]"
          style={{ x: reduce ? x : sx, y: reduce ? y : sy, width: PREVIEW_W }}
        >
          <div
            className="rounded-[16px] bg-elevated p-1.5 shadow-card-hover transition-[opacity,transform] duration-200 ease-[var(--ease-out)]"
            style={{ opacity: active === null ? 0 : 1, transform: `scale(${active === null ? 0.96 : 1})` }}
          >
            <div className="img-outline relative aspect-[16/10] overflow-hidden rounded-[11px] bg-card">
              {items.map((p, i) =>
                p.image ? (
                  <Image
                    key={p.slug}
                    src={p.image}
                    alt=""
                    fill
                    sizes={`${PREVIEW_W}px`}
                    className="object-cover object-top transition-opacity duration-200"
                    style={{ opacity: active === i ? 1 : 0 }}
                  />
                ) : (
                  <div key={p.slug} className="absolute inset-0 transition-opacity duration-200" style={{ opacity: active === i ? 1 : 0 }}>
                    <ComingSoon name={p.name} />
                  </div>
                ),
              )}
            </div>
          </div>
        </motion.div>
      )}
    </>
  );
}
