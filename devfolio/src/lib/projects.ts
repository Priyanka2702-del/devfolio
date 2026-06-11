import type { Project } from "@/types/project";

// In a real app, load these from /src/content/projects/*.mdx via fs + gray-matter.
// Kept inline here for zero-config first run.
const projects: Project[] = [
  {
    slug: "taskflow",
    title: "TaskFlow",
    summary: "A minimal kanban app with keyboard-first navigation.",
    year: "2024",
    role: "Designer & Developer",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    live: "https://example.com",
    repo: "https://github.com/yourname/taskflow",
    featured: true,
    content: "TaskFlow started as a weekend experiment in keyboard-first UX. The goal was to build a kanban board where every action — create card, move column, edit title — works without ever touching the mouse."
  },
  {
    slug: "lumen-blog",
    title: "Lumen Blog",
    summary: "An MDX-powered blog with reading-time, TOC and dark mode.",
    year: "2024",
    role: "Developer",
    tags: ["Next.js", "MDX", "Tailwind"],
    live: "https://example.com",
    repo: "https://github.com/yourname/lumen",
    featured: true,
    content: "Lumen explores how far you can push a static MDX pipeline. It generates a table of contents from headings, computes reading time at build time, and ships zero client-side JS for content pages."
  },
  {
    slug: "atlas-ui",
    title: "Atlas UI",
    summary: "A tiny component library built on Radix and Tailwind.",
    year: "2023",
    role: "Developer",
    tags: ["React", "Radix", "TypeScript"],
    repo: "https://github.com/yourname/atlas",
    featured: true,
    content: "Atlas is my personal take on building accessible, composable React primitives — buttons, dialogs, dropdowns — all wrapped around Radix with a Tailwind-friendly variant API."
  },
  {
    slug: "pixel-portfolio",
    title: "Pixel Portfolio",
    summary: "A playful 8-bit-themed portfolio site.",
    year: "2023",
    role: "Designer & Developer",
    tags: ["React", "CSS", "Canvas"],
    content: "An experiment in nostalgia: a portfolio rendered like an old-school game, complete with chiptune sound effects and pixel art."
  }
];

export function getAllProjects(): Project[] {
  return projects;
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured).slice(0, 3);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
