"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { profile } from "@/data/site";
import { cn } from "@/lib/utils";

const links = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "About", href: "/#about" },
  { label: "Writing", href: "/#writing" },
  { label: "Contact", href: "/#contact" },
];

const fade = "transition-[opacity,transform] duration-200 ease-[var(--ease-out)]";

/**
 * Full bar at the top of the page; once scrolled it collapses into a small
 * logo + hamburger pill in the corner, so it never sits over the content.
 */
export default function Nav() {
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLElement>(null);
  const barButton = useRef<HTMLButtonElement>(null);
  const pillButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      (compact ? pillButton : barButton).current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open, compact]);

  const menuButton = (ref: React.RefObject<HTMLButtonElement | null>, className: string) => (
    <button
      ref={ref}
      type="button"
      onClick={() => setOpen((o) => !o)}
      aria-expanded={open}
      aria-controls="site-menu"
      aria-label={open ? "Close menu" : "Open menu"}
      className={cn("pressable relative grid size-10 place-items-center rounded-full", className)}
    >
      <Menu size={18} strokeWidth={1.9} aria-hidden className={cn("absolute", fade, open ? "scale-75 opacity-0" : "opacity-100")} />
      <X size={18} strokeWidth={1.9} aria-hidden className={cn("absolute", fade, open ? "opacity-100" : "scale-75 opacity-0")} />
    </button>
  );

  return (
    <header ref={root} className="pointer-events-none fixed inset-x-0 top-3 z-50 px-4 sm:top-4">
      <div className="relative mx-auto max-w-5xl">
        {/* Full bar, top of page only */}
        <nav
          aria-label="Primary"
          inert={compact}
          className={cn(
            "flex h-14 items-center justify-between rounded-full bg-background/70 pl-4 pr-2 backdrop-blur-xl",
            fade,
            compact ? "-translate-y-2 opacity-0" : "pointer-events-auto",
          )}
        >
          <Link href="/" className="pressable flex items-center gap-2.5 rounded-full py-1.5 pr-2" aria-label={`${profile.name}, home`}>
            <span className="grid size-8 place-items-center rounded-full bg-foreground font-serif text-[15px] text-background">D</span>
            <span className="hidden text-[15px] font-medium tracking-tight text-foreground sm:block">{profile.name}</span>
          </Link>
          <div className="flex items-center gap-1">
            <ul className="mr-1 hidden items-center md:flex">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="rounded-full px-3.5 py-2 text-[14px] text-muted transition-colors duration-150 hover:text-foreground">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable ml-1 inline-flex h-10 items-center rounded-full bg-foreground px-5 text-[14px] font-medium text-background hover:opacity-90"
            >
              Resume
            </a>
            {menuButton(barButton, "ml-1 text-foreground md:hidden")}
          </div>
        </nav>

        {/* Collapsed pill once scrolled */}
        <div
          inert={!compact}
          className={cn(
            "absolute right-0 top-0 flex h-14 origin-top-right items-center gap-1 rounded-full bg-elevated/85 p-2 shadow-card-hover backdrop-blur-xl",
            fade,
            compact ? "pointer-events-auto" : "scale-90 opacity-0",
          )}
        >
          <Link
            href="/"
            aria-label={`${profile.name}, home`}
            className="pressable grid size-10 place-items-center rounded-full bg-card font-serif text-[16px] text-foreground"
          >
            D
          </Link>
          {menuButton(pillButton, "bg-foreground text-background hover:opacity-90")}
        </div>

        {open && (
          <div
            id="site-menu"
            className={cn(
              "pointer-events-auto absolute right-0 top-16 w-full origin-top-right rounded-3xl bg-elevated/95 p-2 shadow-card-hover backdrop-blur-xl md:w-64",
              fade,
              "starting:scale-95 starting:opacity-0",
            )}
          >
            <ul>
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex h-11 items-center rounded-2xl px-4 text-[15px] text-foreground transition-colors duration-150 hover:bg-card"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="pressable mt-1 flex h-11 items-center justify-center rounded-2xl bg-foreground text-[15px] font-medium text-background hover:opacity-90"
            >
              Resume
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
