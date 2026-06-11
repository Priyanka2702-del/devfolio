import type { Post } from "@/types/post";

const posts: Post[] = [
  {
    slug: "hello-world",
    title: "Hello, world — and why I started writing",
    excerpt: "A short note on starting this blog and what I plan to write about.",
    date: "2024-11-01",
    readingTime: 3,
    tags: ["personal"],
    content: "I always told myself I'd start writing once I 'knew enough'. Turns out, that day never comes — so here we are."
  },
  {
    slug: "next-app-router-tips",
    title: "5 things I wish I knew before using the App Router",
    excerpt: "Server components, layouts, and the metadata API — practical tips after building three real projects.",
    date: "2024-11-15",
    readingTime: 7,
    tags: ["nextjs", "react"],
    content: "The App Router rewards careful planning. Here are the patterns that saved me hours."
  },
  {
    slug: "tailwind-as-design-system",
    title: "Treating Tailwind as a design system",
    excerpt: "How CSS variables + Tailwind theme tokens become a tiny, maintainable design system.",
    date: "2024-12-02",
    readingTime: 5,
    tags: ["css", "tailwind"],
    content: "Most teams reach for a UI library too early. Here's how to start with just Tailwind + CSS variables and scale up only when you need to."
  }
];

export function getAllPosts(): Post[] {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

export function getLatestPosts(n = 3): Post[] {
  return getAllPosts().slice(0, n);
}

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}
