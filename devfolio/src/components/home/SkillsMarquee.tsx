const skills = ["TypeScript", "React", "Next.js", "Tailwind CSS", "Framer Motion", "Node.js", "Figma", "Git", "Accessibility", "Performance"];

export function SkillsMarquee() {
  const loop = [...skills, ...skills];
  return (
    <div className="border-y border-border bg-surface overflow-hidden">
      <div className="flex w-max animate-marquee gap-12 py-6">
        {loop.map((s, i) => (
          <span key={i} className="font-serif text-2xl text-muted whitespace-nowrap">
            {s} <span className="text-accent">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
