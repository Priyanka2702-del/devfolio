import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/shared/Container";
import { Section } from "@/components/shared/Section";
import { getAllPosts, getPostBySlug } from "@/lib/posts";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const p = getPostBySlug(params.slug);
  return { title: p?.title ?? "Post" };
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  return (
    <Section>
      <Container className="max-w-2xl">
        <Link href="/blog" className="text-sm text-muted hover:text-accent">← All posts</Link>
        <h1 className="mt-6 font-serif text-5xl">{post.title}</h1>
        <div className="mt-4 text-sm text-muted">{post.date} · {post.readingTime} min read</div>
        <article className="prose-custom mt-10 leading-relaxed text-lg">
          <p>{post.content}</p>
        </article>
      </Container>
    </Section>
  );
}
