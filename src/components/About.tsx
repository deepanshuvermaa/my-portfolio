import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { mailto, profile, yearsSince } from "@/data/site";

export default function About() {
  const age = yearsSince(profile.born);

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative mt-28 overflow-hidden bg-[#1a0802] px-4 py-24 sm:mt-36 sm:px-6 sm:py-32"
    >
      {/* Ember backdrop */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(70%_60%_at_20%_15%,#ff6a1a_0%,transparent_60%),radial-gradient(60%_60%_at_85%_80%,#c2260c_0%,transparent_65%),radial-gradient(50%_40%_at_60%_40%,#ff9d4d55_0%,transparent_70%)] opacity-80"
      />
      <div aria-hidden className="grain absolute inset-0 opacity-40 mix-blend-overlay" />

      <div className="relative mx-auto max-w-3xl">
        <p className="mb-8 text-center font-mono text-[12px] uppercase tracking-[0.14em] text-white/70">
          <span className="tabular-nums">03</span>
          <span className="mx-2 text-white/40">/</span>About
        </p>

        <div className="relative">
          {/* Below xl there's no margin to tape it beside the letter, so it sits on top. */}
          <figure className="relative z-10 mx-auto -mb-8 w-36 rotate-[4deg] bg-white p-2 pb-7 shadow-[0_18px_40px_rgb(40_8_0/0.45)] sm:-mb-10 sm:w-40 xl:hidden">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image src="/images/portrait.webp" alt="Deepanshu" fill sizes="160px" className="object-cover" />
            </div>
            <figcaption className="mt-1.5 text-center font-hand text-[18px] text-neutral-700">that’s me</figcaption>
            <span aria-hidden className="absolute -top-3 left-1/2 h-6 w-16 -translate-x-1/2 -rotate-3 bg-[#f3e7c9]/80 shadow-sm" />
          </figure>
          <div className="stamp-shadow sm:-rotate-[1.2deg]">
            <article className="stamp bg-[#fbf6ec]">
              <div className="relative bg-[#fbf6ec] px-6 pb-10 pt-14 text-[#2b2118] sm:px-14 sm:py-14 max-xl:sm:pt-16">
                <div aria-hidden className="grain pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-multiply" />
                <h2 id="about-title" className="font-serif text-[30px] leading-tight tracking-tight sm:text-[38px]">
                  hey, i’m deepanshu.
                </h2>
                <div className="mt-6 space-y-4 text-[16.5px] leading-[1.75] text-[#4a3b2e] sm:text-[17px]">
                  <p>
                    i’m <span suppressHydrationWarning>{age}</span>, from lucknow, and i build software end to end, on
                    my own. my father runs a billing-machine business there, and the shops buying his machines needed
                    software to go with them. so i built go2billing, and today 117 paying users run their counters on it.
                  </p>
                  <p>
                    i studied at chandigarh university, where i led the google developer student club. i started
                    working in may 2024 as a backend engineer at rs softgen, spent close to two years at pear media
                    building genai and automation systems, and in december 2026 joined mivi as an ai engineer, where i’m
                    building the assistant for their upcoming phone.
                  </p>
                  <p>
                    everything else on this page, i built in the hours around a nine-hour workday: a job-search agent
                    that applies from your own laptop, a hindi and english voice agent that calls enquiries, gst tools
                    for small shops, an interview copilot, and a few more. no team, no agency. design, code, deploys and
                    support, all me.
                  </p>
                  <p>
                    i care about the boring parts: data that adds up, offline modes that just work, and interfaces
                    people understand in hindi as easily as in english.
                  </p>
                  <p>so stay a while, look around, and if something here sparks an idea, write to me.</p>
                </div>
                <p className="mt-8 font-hand text-[34px] leading-none text-[#2b2118]">deepanshu</p>

                <div className="mt-10 flex flex-wrap gap-3">
                  <a
                    href="#work"
                    className="pressable inline-flex h-11 items-center gap-2 rounded-full bg-[#2b2118] px-5 text-[15px] font-medium text-[#fbf6ec] hover:opacity-90"
                  >
                    take me in
                    <ArrowDown size={16} strokeWidth={2} aria-hidden />
                  </a>
                  <a
                    href={mailto("Hello Deepanshu")}
                    className="pressable inline-flex h-11 items-center rounded-full px-5 text-[15px] font-medium text-[#2b2118] shadow-[inset_0_0_0_1px_rgb(43_33_24/0.2)] hover:bg-[#2b2118]/5"
                  >
                    write to me
                  </a>
                </div>
              </div>
            </article>
          </div>

          {/* Taped polaroid */}
          <figure className="absolute -right-44 top-10 hidden w-44 rotate-[6deg] bg-white p-2.5 pb-9 shadow-[0_18px_40px_rgb(40_8_0/0.45)] xl:block">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image src="/images/portrait.webp" alt="Deepanshu" fill sizes="176px" className="object-cover" />
            </div>
            <figcaption className="mt-2 text-center font-hand text-[20px] text-neutral-700">that’s me</figcaption>
            <span aria-hidden className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-3 bg-[#f3e7c9]/80 shadow-sm" />
          </figure>
        </div>
      </div>
    </section>
  );
}
