import Link from "next/link";
import { Container } from "@/components/shared/Container";
import { Section } from "@/components/shared/Section";

export function CTA() {
  return (
    <Section>
      <Container>
        <div className="rounded-3xl border border-border bg-surface px-8 py-16 sm:px-16 sm:py-24 text-center">
          <h2 className="font-serif text-5xl sm:text-7xl leading-[1.05]">
            Let&apos;s build something <span className="italic text-accent">good</span>.
          </h2>
          <p className="mt-6 mx-auto max-w-xl text-lg text-muted">
            Open to freelance and full-time opportunities. I&apos;d love to hear about what you&apos;re working on.
          </p>
          <Link href="/contact" className="mt-10 inline-flex h-12 items-center rounded-full bg-fg px-8 text-bg hover:opacity-90">
            Start a conversation
          </Link>
        </div>
      </Container>
    </Section>
  );
}
