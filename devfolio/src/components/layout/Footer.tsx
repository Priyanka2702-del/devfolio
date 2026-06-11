import Link from "next/link";
import { Github, Linkedin, Twitter } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-border mt-24">
      <div className="container flex flex-col gap-6 py-12 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="font-serif text-xl">{siteConfig.name}</div>
          <div className="mt-1 text-sm text-muted">© {new Date().getFullYear()} — Built with Next.js & Tailwind.</div>
        </div>

        <div className="flex items-center gap-5">
          <Link href={siteConfig.socials.github} aria-label="GitHub" className="text-muted hover:text-fg"><Github className="h-5 w-5" /></Link>
          <Link href={siteConfig.socials.linkedin} aria-label="LinkedIn" className="text-muted hover:text-fg"><Linkedin className="h-5 w-5" /></Link>
          <Link href={siteConfig.socials.x} aria-label="X" className="text-muted hover:text-fg"><Twitter className="h-5 w-5" /></Link>
        </div>
      </div>
    </footer>
  );
}
