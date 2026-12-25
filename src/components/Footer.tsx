import { profile } from "@/data/site";

export default function Footer() {
  return (
    <footer className="mt-28 flex flex-col gap-2 border-t border-border pb-32 pt-8 text-[13px] text-subtle sm:flex-row sm:items-center sm:justify-between">
      <p>
        © {new Date().getFullYear()} {profile.name}. Designed and built by me.
      </p>
      <p>
        Press <kbd className="rounded-md bg-card px-1.5 py-0.5 font-mono text-[12px] text-muted">Ctrl&nbsp;K</kbd> to jump anywhere
      </p>
    </footer>
  );
}
