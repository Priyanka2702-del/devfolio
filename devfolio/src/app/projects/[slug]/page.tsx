import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/shared/Container";
import { Section } from "@/components/shared/Section";
import { TagChip } from "@/components/shared/TagChip";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const p = getProjectBySlug(params.slug);
  return { title: p?.title ?? "Project" };
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug);
  if (!project) notFound();

  return (
    <Section>
      <Container className="max-w-3xl">
        <Link href="/projects" className="text-sm text-muted hover:text-accent">← All projects</Link>
        <h1 className="mt-6 font-serif text-5xl sm:text-6xl">{project.title}</h1>
        <p className="mt-4 text-lg text-muted">{project.summary}</p>
        <div className="mt-6 flex flex-wrap gap-2">{project.tags.map((t) => <TagChip key={t}>{t}</TagChip>)}</div>
        <div className="mt-8 grid gap-4 sm:grid-cols-3 text-sm">
          <div><div className="text-muted">Year</div><div className="mt-1 font-medium">{project.year}</div></div>
          <div><div className="text-muted">Role</div><div className="mt-1 font-medium">{project.role}</div></div>
          <div><div className="text-muted">Links</div>
            <div className="mt-1 flex gap-3">
              {project.live && <a href={project.live} className="text-accent hover:underline">Live</a>}
              {project.repo && <a href={project.repo} className="text-accent hover:underline">Repo</a>}
            </div>
          </div>
        </div>
        <article className="prose-custom mt-12">
          <p>{project.content}</p>
        </article>
      </Container>
    </Section>
  );
}
