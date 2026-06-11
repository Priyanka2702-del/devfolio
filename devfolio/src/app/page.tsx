import { Hero } from "@/components/home/Hero";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { SkillsMarquee } from "@/components/home/SkillsMarquee";
import { LatestPosts } from "@/components/home/LatestPosts";
import { CTA } from "@/components/home/CTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <SkillsMarquee />
      <LatestPosts />
      <CTA />
    </>
  );
}
