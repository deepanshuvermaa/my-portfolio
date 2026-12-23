export default function SectionHeader({
  index,
  title,
  children,
}: {
  index: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="mb-10 flex flex-col gap-3 sm:mb-12">
      <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-subtle">
        <span className="tabular-nums">{index}</span>
        <span className="mx-2 text-border-strong">/</span>
        {title}
      </p>
      {children}
    </header>
  );
}
