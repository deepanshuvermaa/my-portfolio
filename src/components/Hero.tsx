import Image from "next/image";
import { ArrowUpRight, FileText, Mail } from "lucide-react";
import { GithubIcon, InstagramIcon, LinkedinIcon, SubstackIcon, XIcon } from "@/components/icons";
import { projects } from "@/data/projects";
import { experienceLabel, mailto, profile, socials, yearsSince } from "@/data/site";

const iconFor: Record<string, React.ComponentType<{ size?: number }>> = {
  GitHub: GithubIcon,
  LinkedIn: LinkedinIcon,
  X: XIcon,
  Instagram: InstagramIcon,
  Substack: SubstackIcon,
};

const proof = [
  { value: "117", label: "paying users on Go2Billing" },
  { value: "500+", label: "applications my agent sent in a week" },
  { value: String(projects.length), label: "products, all built solo" },
];

export default function Hero() {
  const age = yearsSince(profile.born);

  return (
    <section aria-labelledby="hero-name" className="pt-24 sm:pt-28">
      <div className="grain relative flex h-40 items-center justify-center overflow-hidden rounded-[28px] bg-neutral-950 sm:h-48 dark:bg-neutral-900">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(120%_90%_at_15%_0%,rgba(255,140,60,0.28),transparent_55%),radial-gradient(90%_80%_at_100%_100%,rgba(255,255,255,0.08),transparent_60%)]"
        />
        <p className="relative font-serif text-[40px] tracking-tight text-white sm:text-[56px]">Be Delusional</p>
      </div>

      <div className="relative z-10 -mt-12 ml-5 sm:ml-7">
        <div className="img-outline relative size-24 overflow-hidden rounded-full ring-4 ring-background sm:size-28">
          <Image src="/images/avatar.webp" alt={profile.name} fill sizes="112px" priority className="object-cover" />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <div>
          <h1 id="hero-name" className="text-[40px] font-semibold leading-[1.05] tracking-[-0.03em] text-foreground sm:text-[52px]">
            {profile.name}
          </h1>
          <p className="mt-2 text-[17px] text-muted">
            <span className="tabular-nums" suppressHydrationWarning>
              {age}
            </span>
            <span className="mx-2 text-subtle">·</span>AI Engineer at Mivi
            <span className="mx-2 text-subtle">·</span>Founder of Go2
          </p>
        </div>
        <ul className="-mx-2 flex items-center">
          {socials
            .filter((s) => iconFor[s.label])
            .map((s) => {
              const Icon = iconFor[s.label];
              return (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.label} (${s.handle})`}
                    className="pressable grid size-11 place-items-center rounded-full text-muted transition-colors duration-150 hover:bg-card hover:text-foreground"
                  >
                    <Icon size={18} />
                  </a>
                </li>
              );
            })}
        </ul>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2.5">
        <span className="inline-flex h-9 items-center gap-2 rounded-full bg-card px-3.5 text-[14px] font-medium text-foreground shadow-card">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-green opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex size-2 rounded-full bg-green" />
          </span>
          Building the AI assistant at Mivi
        </span>
        <span className="inline-flex h-9 items-center rounded-full bg-card px-3.5 text-[14px] text-muted shadow-card">
          <span className="mr-1 font-medium tabular-nums text-foreground" suppressHydrationWarning>
            {experienceLabel()}
          </span>
          years shipping
        </span>
        <a
          href={mailto("Hello Deepanshu")}
          className="pressable inline-flex h-9 items-center gap-1.5 rounded-full bg-foreground px-4 text-[14px] font-medium text-background hover:opacity-90"
        >
          <Mail size={15} strokeWidth={2} aria-hidden />
          DM me
        </a>
        <a
          href={profile.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="pressable inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[14px] font-medium text-muted hover:text-foreground"
        >
          <FileText size={15} strokeWidth={2} aria-hidden />
          Resume
        </a>
      </div>

      <div className="mt-10 max-w-[44rem] space-y-4 text-[18px] leading-[1.65] text-muted">
        <p>
          <span className="font-medium text-foreground">I build software people pay for, and I build it alone.</span>{" "}
          By day I’m an AI engineer at Mivi, building a Siri-style assistant for their upcoming phone that completes
          tasks through sandboxed UI automation.
        </p>
        <p>
          Before and after those nine-hour days, I run Go2, a family of billing, tax and operations software for
          Indian shops, and ship my own AI products: a job-search agent, a Hindi and English sales voice agent and
          an interview copilot. Every one is designed, built, deployed and supported by me.
        </p>
      </div>

      <dl className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-[20px] bg-border shadow-card sm:grid-cols-3">
        {proof.map((p) => (
          <div key={p.label} className="bg-elevated px-5 py-5">
            <dt className="text-[13px] text-muted">{p.label}</dt>
            <dd className="mt-1 text-[28px] font-semibold tracking-tight tabular-nums text-foreground">{p.value}</dd>
          </div>
        ))}
      </dl>

      <a
        href="#work"
        className="group mt-6 inline-flex items-center gap-1 text-[14px] font-medium text-muted hover:text-foreground"
      >
        See the work
        <ArrowUpRight size={15} className="rotate-90 transition-transform duration-200 ease-out group-hover:translate-y-0.5" aria-hidden />
      </a>
    </section>
  );
}
