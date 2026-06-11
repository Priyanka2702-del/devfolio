import { Container } from "@/components/shared/Container";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ContactForm } from "@/components/contact/ContactForm";
import { siteConfig } from "@/config/site";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <Section>
      <Container className="max-w-2xl">
        <SectionHeading eyebrow="Contact" title="Let's work together" />
        <p className="mt-6 text-muted text-lg">
          Have a project in mind, or just want to say hi? Send me a message — I usually reply within a day.
        </p>
        <div className="mt-10"><ContactForm /></div>
        <div className="mt-12 border-t border-border pt-8 text-sm text-muted">
          Prefer email? <a href={`mailto:${siteConfig.email}`} className="text-accent hover:underline">{siteConfig.email}</a>
        </div>
      </Container>
    </Section>
  );
}
