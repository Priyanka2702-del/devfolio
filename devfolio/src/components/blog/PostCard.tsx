import Link from "next/link";
import { formatDate } from "@/lib/utils";
import type { Post } from "@/types/post";

export function PostCard({ post }: { post: Post }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group block border-b border-border pb-8 last:border-0">
      <div className="font-mono text-xs text-muted">
        {formatDate(post.date)} · {post.readingTime} min read
      </div>
      <h3 className="mt-3 font-serif text-3xl group-hover:text-accent transition-colors">{post.title}</h3>
      <p className="mt-3 text-muted leading-relaxed">{post.excerpt}</p>
    </Link>
  );
}
