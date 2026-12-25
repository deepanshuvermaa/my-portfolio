"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { Mail, Moon, Sun } from "lucide-react";
import { GithubIcon, InstagramIcon, LinkedinIcon, SubstackIcon, XIcon } from "@/components/icons";
import { useTheme } from "@/components/ThemeProvider";
import { mailto, socials } from "@/data/site";
import { cn } from "@/lib/utils";

const products = [
  { label: "Pursuit of Next", slug: "pursuit-of-next" },
  { label: "Go2Billing", slug: "go2billing" },
  { label: "TheAgency", slug: "theagency" },
  { label: "Go2GST", slug: "go2gst" },
  { label: "LocalJobs", slug: "localjobs" },
];

const href = (label: string) => socials.find((s) => s.label === label)?.href ?? "#";

// Brand tiles in each network's own colours.
const links = [
  { label: "X", href: href("X"), tile: "bg-black text-white dark:ring-1 dark:ring-white/15", icon: <XIcon size={20} /> },
  { label: "LinkedIn", href: href("LinkedIn"), tile: "bg-[#0A66C2] text-white", icon: <LinkedinIcon size={21} /> },
  { label: "GitHub", href: href("GitHub"), tile: "bg-white text-[#181717] ring-1 ring-black/5", icon: <GithubIcon size={24} /> },
  {
    label: "Instagram",
    href: href("Instagram"),
    tile: "bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_5%,#fd5949_45%,#d6249f_60%,#285aeb_90%)] text-white",
    icon: <InstagramIcon size={21} />,
  },
  { label: "Substack", href: href("Substack"), tile: "bg-[#FF6719] text-white", icon: <SubstackIcon size={19} /> },
  {
    label: "Email",
    href: mailto("Hello Deepanshu"),
    tile: "bg-[linear-gradient(180deg,#5ab8ff,#1a74f0)] text-white",
    icon: <Mail size={22} strokeWidth={2} />,
  },
];

const tileBase = "grid size-10 place-items-center overflow-hidden rounded-[11px] sm:size-12 sm:rounded-[13px]";

/** One dock slot: scales up as the pointer approaches, like the macOS dock. Labels sit above. */
function Slot({
  mouseX,
  label,
  active,
  className,
  children,
}: {
  mouseX: MotionValue<number>;
  label: string;
  active?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const distance = useTransform(mouseX, (v) => {
    const b = ref.current?.getBoundingClientRect();
    return b ? v - (b.left + b.width / 2) : Infinity;
  });
  const target = useTransform(distance, [-130, 0, 130], [1, 1.22, 1]);
  const scale = useSpring(target, { stiffness: 320, damping: 24, mass: 0.4 });

  return (
    <li className={cn("group relative flex flex-col items-center", className)}>
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-[calc(100%+18px)] whitespace-nowrap rounded-[8px] bg-neutral-950/90 px-2.5 py-1 text-[12px] font-medium text-white opacity-0 shadow-card transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100 dark:bg-white/90 dark:text-neutral-950"
      >
        {label}
      </span>
      <motion.div ref={ref} style={{ scale: reduce ? 1 : scale }} className="origin-bottom">
        {children}
      </motion.div>
      <span
        aria-hidden
        className={cn("mt-1 size-1 rounded-full bg-foreground transition-opacity duration-200", active ? "opacity-70" : "opacity-0")}
      />
    </li>
  );
}

export default function Dock() {
  const mouseX = useMotionValue(Infinity);
  const pathname = usePathname();
  const { theme, toggle } = useTheme();
  const [fine, setFine] = useState(false);

  useEffect(() => setFine(matchMedia("(hover: hover) and (pointer: fine)").matches), []);

  return (
    <nav
      aria-label="Products and social links"
      className="pointer-events-none fixed inset-x-0 z-50 flex justify-center px-4"
      style={{ bottom: "calc(12px + env(safe-area-inset-bottom))" }}
    >
      <ul
        onPointerMove={fine ? (e) => mouseX.set(e.clientX) : undefined}
        onPointerLeave={() => mouseX.set(Infinity)}
        className="pointer-events-auto flex items-end gap-1.5 rounded-[20px] bg-elevated/80 px-2 pb-1 pt-2 shadow-card-hover backdrop-blur-xl sm:gap-2.5 sm:rounded-[22px] sm:px-2.5"
      >
        {products.map((p) => (
          <Slot key={p.slug} mouseX={mouseX} label={p.label} active={pathname === `/projects/${p.slug}`} className="max-sm:hidden">
            <Link href={`/projects/${p.slug}`} aria-label={p.label} className={cn(tileBase, "img-outline bg-white")}>
              <Image src={`/images/icons/${p.slug}.png`} alt="" width={48} height={48} className="size-full object-cover" />
            </Link>
          </Slot>
        ))}
        <li aria-hidden className="mx-1 mb-[18px] hidden h-9 w-px self-end bg-border-strong sm:block" />
        {links.map((l) => (
          <Slot key={l.label} mouseX={mouseX} label={l.label}>
            <a
              href={l.href}
              target={l.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={l.label}
              className={cn(tileBase, l.tile)}
            >
              {l.icon}
            </a>
          </Slot>
        ))}
        <li aria-hidden className="mx-1 mb-[18px] h-8 w-px self-end bg-border-strong sm:h-9" />
        <Slot mouseX={mouseX} label={theme === "dark" ? "Light mode" : "Dark mode"}>
          <button
            type="button"
            onClick={toggle}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            className={cn(
              tileBase,
              "bg-[linear-gradient(180deg,#7dd3fc,#38bdf8)] text-[#fde047] dark:bg-[linear-gradient(180deg,#4338ca,#1e1b4b)] dark:text-[#e0e7ff]",
            )}
          >
            {theme === "dark" ? <Moon size={21} strokeWidth={2} fill="currentColor" /> : <Sun size={23} strokeWidth={2.25} fill="currentColor" />}
          </button>
        </Slot>
      </ul>
    </nav>
  );
}
