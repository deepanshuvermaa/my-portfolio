"use client";

import { ArrowUpRight, Check, Coffee, Copy, PenLine } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import BookCall from "@/components/BookCall";
import SectionHeader from "@/components/SectionHeader";
import { LinkedinIcon, XIcon } from "@/components/icons";
import { mailto, profile, socials } from "@/data/site";

const social = (label: string) => socials.find((s) => s.label === label)!;

const linkedin = social("LinkedIn");
const blog = social("Blog");
const x = social("X");

// The coffee card takes X's place once a coffee link is set in site.ts.
const cards = [
  { title: "Connect on LinkedIn", sub: "Work, roles and what I’m building", href: linkedin.href, tile: "bg-[#0A66C2] text-white", icon: <LinkedinIcon size={20} /> },
  { title: "Read my writing", sub: "Essays on building and engineering", href: blog.href, tile: "bg-[linear-gradient(180deg,#ff9f43,#f26b1d)] text-white", icon: <PenLine size={19} strokeWidth={2} /> },
  profile.coffee
    ? { title: "Buy me a coffee", sub: "If something here helped you", href: profile.coffee, tile: "bg-[#FFDD00] text-black", icon: <Coffee size={20} strokeWidth={2} /> }
    : { title: "Follow on X", sub: x.handle, href: x.href, tile: "bg-black text-white dark:ring-1 dark:ring-white/15", icon: <XIcon size={18} /> },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      toast("Email copied");
      setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = mailto();
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="pt-28 sm:pt-36">
      <SectionHeader index="06" title="Contact">
        <h2 id="contact-title" className="max-w-2xl text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] text-foreground sm:text-[40px]">
          Have an idea, a role or a problem worth solving? Let’s talk.
        </h2>
      </SectionHeader>

      <div className="grid gap-4 md:grid-cols-[1.5fr_1fr]">
        <BookCall />

        <ul className="grid gap-4 md:grid-rows-3">
          {cards.map((c) => (
            <li key={c.title}>
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between gap-6 rounded-[24px] bg-elevated p-5 shadow-card transition-shadow duration-200 hover:shadow-card-hover"
              >
                <span className="flex items-start justify-between">
                  <span className={`grid size-11 place-items-center rounded-[13px] ${c.tile}`} aria-hidden>
                    {c.icon}
                  </span>
                  <ArrowUpRight
                    size={18}
                    aria-hidden
                    className="text-subtle transition-transform duration-200 ease-[var(--ease-out)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                  />
                </span>
                <span>
                  <span className="block text-[16px] font-semibold tracking-[-0.01em] text-foreground">{c.title}</span>
                  <span className="mt-0.5 block text-[14px] text-muted">{c.sub}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-6 rounded-[24px] bg-elevated p-6 shadow-card sm:p-8 md:col-span-2 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0">
            <p className="text-[14px] text-muted">Or just write to me</p>
            <a
              href={mailto("Hello Deepanshu")}
              className="mt-2 block break-words text-[clamp(18px,5vw,26px)] font-semibold leading-tight tracking-[-0.025em] text-foreground underline-offset-4 hover:underline sm:text-[32px] lg:text-[40px]"
            >
              {profile.email.split("@")[0]}
              <wbr />@{profile.email.split("@")[1]}
            </a>
          </div>
          <button
            type="button"
            onClick={copy}
            className="pressable inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-[14px] bg-card px-5 text-[15px] font-medium text-foreground hover:bg-border"
          >
            {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
            {copied ? "Copied" : "Copy email"}
          </button>
        </div>
      </div>
    </section>
  );
}
