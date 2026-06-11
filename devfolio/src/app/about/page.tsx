import { Container } from "@/components/shared/Container";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";

export const metadata = { title: "About" };

const timeline = [
  { year: "2024", title: "Frontend Developer", org: "Self-taught", desc: "Building production-grade Next.js apps." },
  { year: "2023", title: "Started learning React", org: "Online", desc: "Components, hooks, state management." }
];

const stack = {
  Languages: ["TypeScript", "JavaScript", "HTML", "CSS"],
  Frameworks: ["Next.js", "React", "Tailwind CSS"],
  Tools: ["Git", "VS Code", "Figma", "Vercel"]
};

export default function AboutPage() {
  return (
    <Section>
      <Container className="max-w-3xl">
        <SectionHeading eyebrow="About" title="A few words about me" />
        <p className="mt-6 text-lg text-muted leading-relaxed">
          I&apos;m a frontend developer focused on building polished, accessible interfaces.
          I care about typography, performance, and the small details that make products feel great to use.
        </p>

        <h3 className="mt-16 font-serif text-3xl">Timeline</h3>
        <ol className="mt-6 space-y-6 border-l border-border pl-6">
          {timeline.map((t) => (
            <li key={t.year}>
              <div className="text-sm font-mono text-accent">{t.year}</div>
              <div className="mt-1 text-lg font-medium">{t.title} · <span className="text-muted">{t.org}</span></div>
              <p className="mt-1 text-muted">{t.desc}</p>
            </li>
          ))}
        </ol>

        <h3 className="mt-16 font-serif text-3xl">Tech Stack</h3>
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {Object.entries(stack).map(([cat, items]) => (
            <div key={cat}>
              <div className="text-sm font-semibold uppercase tracking-wider text-muted">{cat}</div>
              <ul className="mt-3 space-y-1">{items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
