"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { siteConfig } from "@/config/site";

const stagger = { animate: { transition: { staggerChildren: 0.08 } } };
const item = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } } };

export function Hero() {
  return (
    <Container className="pt-20 pb-16 sm:pt-32 sm:pb-24">
      <motion.div variants={stagger} initial="initial" animate="animate" className="max-w-4xl">
        <motion.div variants={item} className="font-mono text-sm uppercase tracking-widest text-accent">
          {siteConfig.role}
        </motion.div>
        <motion.h1 variants={item} className="mt-6 font-serif text-5xl sm:text-7xl lg:text-8xl leading-[0.95]">
          {siteConfig.name}.
        </motion.h1>
        <motion.p variants={item} className="mt-8 max-w-2xl text-lg sm:text-xl text-muted leading-relaxed">
          {siteConfig.tagline}
        </motion.p>
        <motion.div variants={item} className="mt-10 flex flex-wrap gap-3">
          <Link href="/projects" className="inline-flex h-12 items-center gap-2 rounded-full bg-fg px-6 text-bg hover:opacity-90">
            View work <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link href="/contact" className="inline-flex h-12 items-center gap-2 rounded-full border border-border px-6 hover:bg-surface">
            Get in touch
          </Link>
        </motion.div>
      </motion.div>
    </Container>
  );
}
