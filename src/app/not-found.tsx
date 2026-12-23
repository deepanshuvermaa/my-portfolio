import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="mx-auto flex min-h-dvh max-w-5xl flex-col items-start justify-center px-4 sm:px-6">
      <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-subtle">404</p>
      <h1 className="mt-3 font-serif text-[48px] leading-tight tracking-tight text-foreground">This page doesn’t exist.</h1>
      <Link
        href="/"
        className="pressable mt-8 inline-flex h-11 items-center rounded-full bg-foreground px-5 text-[15px] font-medium text-background"
      >
        Back home
      </Link>
    </main>
  );
}
