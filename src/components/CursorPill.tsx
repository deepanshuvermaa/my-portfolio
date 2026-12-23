"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowUpRight, BookOpen, Code2, Eye } from "lucide-react";

const labels = {
  view: { text: "view", Icon: Eye },
  live: { text: "live", Icon: ArrowUpRight },
  code: { text: "code", Icon: Code2 },
  read: { text: "read", Icon: BookOpen },
} as const;

type Label = keyof typeof labels;

/**
 * A pill that follows the pointer over anything marked `data-cursor="view|live|code|read"`.
 * Fine pointers only; touch devices keep their native behaviour.
 */
export default function CursorPill() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<Label | null>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 });

  useEffect(() => {
    const mq = matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => {
      setEnabled(mq.matches);
      document.documentElement.classList.toggle("has-cursor-pill", mq.matches);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      document.documentElement.classList.remove("has-cursor-pill");
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const el = (e.target as Element | null)?.closest?.("[data-cursor]");
      const next = (el?.getAttribute("data-cursor") as Label | null) ?? null;
      setLabel(next && next in labels ? next : null);
    };
    const leave = () => setLabel(null);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;
  const current = label ? labels[label] : null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100]"
      style={{ x: reduce ? x : sx, y: reduce ? y : sy }}
    >
      <div
        className="flex h-9 -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full bg-neutral-950/80 pl-3 pr-3.5 text-[13px] font-medium text-white shadow-[0_8px_24px_rgba(0,0,0,0.18)] backdrop-blur-md transition-[opacity,transform] duration-150 ease-out dark:bg-white/85 dark:text-neutral-950"
        style={{ opacity: current ? 1 : 0, transform: `translate(-50%,-50%) scale(${current ? 1 : 0.9})` }}
      >
        {current && (
          <>
            <current.Icon size={14} strokeWidth={2} />
            {current.text}
          </>
        )}
      </div>
    </motion.div>
  );
}
