"use client";

import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import SectionHeader from "@/components/SectionHeader";
import { mailto, profile, socials } from "@/data/site";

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

      <div className="grid gap-5 md:grid-cols-[1.1fr_1fr]">
        <div className="flex flex-col justify-between rounded-[20px] bg-elevated p-6 shadow-card sm:p-8">
          <div>
            <p className="text-[15px] text-muted">The fastest way to reach me</p>
            <p className="mt-2 break-all text-[20px] font-medium tracking-tight text-foreground sm:text-[22px]">{profile.email}</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-2.5">
            <a
              href={mailto("Hello Deepanshu")}
              className="pressable inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-5 text-[15px] font-medium text-background hover:opacity-90"
            >
              <Mail size={16} strokeWidth={2} aria-hidden />
              Write an email
            </a>
            <button
              type="button"
              onClick={copy}
              className="pressable inline-flex h-11 items-center gap-2 rounded-full bg-card px-5 text-[15px] font-medium text-foreground hover:bg-border"
            >
              {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
              {copied ? "Copied" : "Copy email"}
            </button>
          </div>
        </div>

        <ul className="rounded-[20px] bg-elevated p-2 shadow-card">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-12 items-center justify-between rounded-[12px] px-4 transition-colors duration-150 hover:bg-card"
              >
                <span className="text-[15px] font-medium text-foreground">{s.label}</span>
                <span className="flex items-center gap-2 text-[14px] text-muted">
                  <span translate="no">{s.handle}</span>
                  <ArrowUpRight
                    size={15}
                    aria-hidden
                    className="transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
