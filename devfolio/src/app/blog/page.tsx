import { Container } from "@/components/shared/Container";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { PostCard } from "@/components/blog/PostCard";
import { getAllPosts } from "@/lib/posts";

export const metadata = { title: "Blog" };

export default function BlogPage() {
  const posts = getAllPosts();
  return (
    <Section>
      <Container className="max-w-3xl">
        <SectionHeading eyebrow="Writing" title="Notes & essays" />
        <div className="mt-12 grid gap-8">
          {posts.map((p) => <PostCard key={p.slug} post={p} />)}
        </div>
      </Container>
    </Section>
  );
}
