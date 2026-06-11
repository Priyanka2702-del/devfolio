# Devfolio — Beginner-Friendly Developer Portfolio

A frontend-only personal portfolio built with **Next.js 15 (App Router), TypeScript, Tailwind CSS, shadcn-style primitives, Framer Motion, and MDX**. No backend required.

## Quick Start

```bash
# 1. Install
npm install   # or pnpm install / yarn

# 2. Run dev server
npm run dev   # http://localhost:3000

# 3. Build for production
npm run build && npm start
```

## Customize in 5 Minutes

1. Open `src/config/site.ts` — change name, tagline, socials.
2. Edit `src/content/projects/*.mdx` — add your projects (frontmatter + body).
3. Edit `src/content/blog/*.mdx` — add your posts.
4. Replace `public/images/avatar.svg` with your photo.
5. Tweak colors in `src/app/globals.css` (CSS variables).

## Project Structure

```
src/
├── app/              # App Router pages, layouts, system routes
├── components/       # UI primitives + feature-scoped components
│   ├── layout/       # Navbar, Footer, ThemeProvider
│   ├── home/         # Hero, FeaturedProjects, SkillsMarquee...
│   ├── projects/     # ProjectCard, ProjectGrid
│   ├── blog/         # PostCard
│   ├── contact/      # ContactForm
│   ├── shared/       # Container, Section, RevealOnScroll
│   └── ui/           # Button, Badge (shadcn-style)
├── content/          # MDX content (projects, blog)
├── lib/              # MDX loaders, utils
├── types/            # Shared TypeScript types
└── config/           # site.ts — single source of truth for site metadata
```

## What You'll Learn

- Next.js App Router (layouts, route groups, dynamic routes, metadata API)
- Strict TypeScript with shared types
- Tailwind CSS with CSS-variable theming + dark mode
- Component composition + the `cn()` utility pattern
- Framer Motion (page transitions, scroll reveals, hover micro-interactions)
- MDX content pipelines (gray-matter frontmatter + next-mdx-remote)
- Accessible primitives (focus rings, semantic HTML, reduced-motion)
- SEO essentials (metadata API, sitemap, robots, OG images)

## Deployment

Push to GitHub → Import on [Vercel](https://vercel.com) → Done. Free tier covers everything.

## License

MIT — use, fork, customize freely.
