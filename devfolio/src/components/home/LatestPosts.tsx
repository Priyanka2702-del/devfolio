import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { Section } from "@/components/shared/Section";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { PostCard } from "@/components/blog/PostCard";
import { getLatestPosts } from "@/lib/posts";

export function LatestPosts() {
  const posts = getLatestPosts(3);
  return (
    <Section>
      <Container className="max-w-3xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Writing" title="From the blog" />
          <Link href="/blog" className="inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-accent">
            All posts <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-12 grid gap-8">
          {posts.map((p) => <PostCard key={p.slug} post={p} />)}
        </div>
      </Container>
    </Section>
  );
}
