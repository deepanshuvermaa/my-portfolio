"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeProvider";
import { profile } from "@/data/site";

const links = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "About", href: "/#about" },
  { label: "Writing", href: "/#writing" },
  { label: "Contact", href: "/#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-4 sm:top-4">
      <nav
        aria-label="Primary"
        data-scrolled={scrolled || open}
        className="mx-auto flex h-14 max-w-5xl items-center justify-between rounded-full border border-transparent bg-background/70 pl-4 pr-2 backdrop-blur-xl transition-[background-color,box-shadow] duration-200 data-[scrolled=true]:bg-elevated/85 data-[scrolled=true]:shadow-card"
      >
        <Link
          href="/"
          className="pressable flex items-center gap-2.5 rounded-full py-1.5 pr-2"
          aria-label={`${profile.name}, home`}
        >
          <span className="grid size-8 place-items-center rounded-full bg-foreground font-serif text-[15px] text-background">
            D
          </span>
          <span className="hidden text-[15px] font-medium tracking-tight text-foreground sm:block">
            {profile.name}
          </span>
        </Link>

        <div className="flex items-center gap-1">
          <ul className="mr-1 hidden items-center md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-full px-3.5 py-2 text-[14px] text-muted transition-colors duration-150 hover:text-foreground"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle />
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="pressable ml-1 inline-flex h-10 items-center rounded-full bg-foreground px-5 text-[14px] font-medium text-background hover:opacity-90"
          >
            Resume
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="pressable ml-1 grid size-10 place-items-center rounded-full text-foreground md:hidden"
          >
            {open ? <X size={18} strokeWidth={1.75} /> : <Menu size={18} strokeWidth={1.75} />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="mx-auto mt-2 max-w-5xl overflow-hidden rounded-3xl bg-elevated/95 p-2 shadow-card backdrop-blur-xl md:hidden"
        >
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex h-12 items-center rounded-2xl px-4 text-[15px] text-foreground active:bg-card"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
