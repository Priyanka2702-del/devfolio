export function SectionHeading({ eyebrow, title }: { eyebrow?: string; title: string }) {
  return (
    <div>
      {eyebrow && <div className="font-mono text-sm uppercase tracking-widest text-accent">{eyebrow}</div>}
      <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">{title}</h2>
    </div>
  );
}
