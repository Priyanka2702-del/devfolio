"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { TagChip } from "@/components/shared/TagChip";
import type { Project } from "@/types/project";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
      <Link
        href={`/projects/${project.slug}`}
        className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="font-mono text-xs text-muted">{project.year}</div>
            <h3 className="mt-2 font-serif text-2xl">{project.title}</h3>
          </div>
          <ArrowUpRight className="h-5 w-5 text-muted transition-all group-hover:text-accent group-hover:rotate-45" />
        </div>
        <p className="mt-4 text-muted leading-relaxed">{project.summary}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.slice(0, 3).map((t) => <TagChip key={t}>{t}</TagChip>)}
        </div>
      </Link>
    </motion.div>
  );
}
