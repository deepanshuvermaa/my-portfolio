"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { ArrowUpRight, Briefcase, FileText, FolderOpen, Hash, Mail } from "lucide-react";
import { projects } from "@/data/projects";
import { mailto, profile } from "@/data/site";

const sections = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "About", href: "/#about" },
  { label: "Stack", href: "/#stack" },
  { label: "Writing", href: "/#writing" },
  { label: "Contact", href: "/#contact" },
];

const item =
  "flex h-10 cursor-pointer items-center gap-3 rounded-[10px] px-3 text-[14px] text-foreground data-[selected=true]:bg-card";

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    if (href.startsWith("http") || href.startsWith("mailto:") || href.endsWith(".pdf")) window.open(href, "_blank");
    else router.push(href);
  };

  // Opens instantly, no animation: it's a keyboard tool used many times a session.
  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Jump to"
      overlayClassName="fixed inset-0 z-[70] bg-black/40 backdrop-blur-[2px]"
      contentClassName="fixed left-1/2 top-[18vh] z-[71] w-[calc(100%-32px)] max-w-[520px] -translate-x-1/2 overflow-hidden rounded-[18px] bg-elevated shadow-card-hover"
    >
      <Command.Input
        placeholder="Search projects and sections…"
        className="h-14 w-full border-b border-border bg-transparent px-5 text-[16px] text-foreground outline-none placeholder:text-subtle"
      />
      <Command.List className="max-h-[min(60vh,380px)] overflow-y-auto overscroll-contain p-2">
        <Command.Empty className="py-8 text-center text-[14px] text-muted">Nothing found.</Command.Empty>
        <Command.Group heading="Sections" className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-[12px] [&_[cmdk-group-heading]]:text-subtle">
          {sections.map((s) => (
            <Command.Item key={s.href} onSelect={() => go(s.href)} className={item}>
              <Hash size={15} className="text-subtle" aria-hidden />
              {s.label}
            </Command.Item>
          ))}
        </Command.Group>
        <Command.Group heading="Projects" className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-[12px] [&_[cmdk-group-heading]]:text-subtle">
          {projects.map((p) => (
            <Command.Item key={p.slug} value={`${p.name} ${p.kicker}`} onSelect={() => go(`/projects/${p.slug}`)} className={item}>
              <FolderOpen size={15} className="text-subtle" aria-hidden />
              <span className="flex-1 truncate">{p.name}</span>
              <span className="truncate text-[12px] text-subtle">{p.kicker}</span>
            </Command.Item>
          ))}
        </Command.Group>
        <Command.Group heading="Elsewhere" className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-[12px] [&_[cmdk-group-heading]]:text-subtle">
          <Command.Item onSelect={() => go(mailto())} className={item}>
            <Mail size={15} className="text-subtle" aria-hidden />
            Email me
          </Command.Item>
          <Command.Item onSelect={() => go(profile.resume)} className={item}>
            <FileText size={15} className="text-subtle" aria-hidden />
            Resume
          </Command.Item>
          <Command.Item onSelect={() => go("https://github.com/deepanshuvermaa")} className={item}>
            <ArrowUpRight size={15} className="text-subtle" aria-hidden />
            GitHub
          </Command.Item>
          <Command.Item onSelect={() => go("/#experience")} className={item}>
            <Briefcase size={15} className="text-subtle" aria-hidden />
            Experience
          </Command.Item>
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  );
}
