import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getAllProjects } from "@/lib/projects";
import { getAllPosts } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const staticRoutes = ["", "/about", "/projects", "/blog", "/contact"].map((p) => ({
    url: `${base}${p}`,
    lastModified: new Date()
  }));
  const projects = getAllProjects().map((p) => ({ url: `${base}/projects/${p.slug}`, lastModified: new Date() }));
  const posts = getAllPosts().map((p) => ({ url: `${base}/blog/${p.slug}`, lastModified: new Date(p.date) }));
  return [...staticRoutes, ...projects, ...posts];
}
