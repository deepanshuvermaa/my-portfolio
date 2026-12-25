import type { Status } from "@/data/projects";
import { cn } from "@/lib/utils";

const dot: Record<Status, string> = {
  Live: "bg-green",
  Beta: "bg-amber-500",
  "In progress": "bg-sky-500",
  "Open source": "bg-neutral-400",
};

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span className="inline-flex h-6 items-center gap-1.5 rounded-full bg-card px-2.5 text-[12px] font-medium text-foreground">
      <span className={cn("size-1.5 rounded-full", dot[status])} aria-hidden />
      {status}
    </span>
  );
}

export function ComingSoon({ name, className }: { name: string; className?: string }) {
  return (
    <div
      className={cn(
        "flex size-full flex-col items-center justify-center gap-2 bg-card bg-[radial-gradient(var(--line-strong)_1px,transparent_1px)] [background-size:14px_14px]",
        className,
      )}
    >
      <span className="font-serif text-[28px] tracking-tight text-foreground">{name}</span>
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">Screenshot coming soon</span>
    </div>
  );
}
