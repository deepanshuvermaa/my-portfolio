import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import RequestedPath from "@/components/RequestedPath";

export const metadata: Metadata = { title: "Wrong line" };

const ways = [
  { href: "/#work", label: "Work" },
  { href: "/blogs", label: "Blog" },
];

export default function NotFound() {
  return (
    <main id="main" className="mx-auto flex min-h-dvh max-w-3xl flex-col justify-center px-4 pb-32 pt-24 sm:px-6">
      {/* Screenplay slug line: the scene is whatever address was typed */}
      <p className="flex min-w-0 items-baseline gap-2 font-mono text-[12px] uppercase tracking-[0.14em] text-subtle">
        <span className="shrink-0">Scene 404 · Int.</span>
        <RequestedPath />
        <span className="shrink-0">— Night</span>
      </p>

      <figure className="filmstrip mt-6">
        <div className="relative aspect-[736/440] overflow-hidden rounded-[6px] bg-black">
          <Image
            src="/images/404.jpg"
            alt="A smiling man in glasses asks, “Bhaisahab, yeh kis line mein aa gaye aap?”"
            fill
            priority
            sizes="(min-width: 768px) 720px, 100vw"
            className="object-cover"
          />
        </div>
        <span aria-hidden className="filmstrip-edge">DV 404 ▸ 12A</span>
      </figure>
      <p className="mt-4 text-center font-mono text-[12px] text-subtle">
        <span className="sr-only">Translation: </span>“Brother, which line have you wandered into?”
      </p>

      <h1 className="mt-12 font-serif text-[40px] leading-[1.05] tracking-tight text-foreground sm:text-[56px]">
        Wrong line, bhaisahab.
      </h1>
      <p className="mt-4 max-w-[52ch] text-[17px] leading-relaxed text-muted">
        Nothing lives at this address. It may have moved, or it never existed. These lines go somewhere:
      </p>
      <nav aria-label="Ways out" className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="pressable inline-flex h-11 items-center rounded-full bg-foreground px-5 text-[15px] font-medium text-background"
        >
          Take me home
        </Link>
        {ways.map((w) => (
          <Link
            key={w.href}
            href={w.href}
            className="pressable inline-flex h-11 items-center rounded-full px-5 text-[15px] font-medium text-foreground shadow-card hover:shadow-card-hover"
          >
            {w.label}
          </Link>
        ))}
      </nav>
    </main>
  );
}
