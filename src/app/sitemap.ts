import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { absoluteUrl } from "@/lib/config";
import { getAllEntries } from "@/lib/mdx";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/projects"), changeFrequency: "weekly", priority: 0.9 },
    {
      url: absoluteUrl("/certificates"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const blogRoutes: MetadataRoute.Sitemap = getAllEntries("blogs").map(
    (post) => ({
      url: absoluteUrl(`/blogs/${post.slug}`),
      lastModified: post.isoDate,
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  const noteRoutes: MetadataRoute.Sitemap = getAllEntries("notes").map(
    (note) => ({
      url: absoluteUrl(`/notes/${note.slug}`),
      lastModified: note.isoDate,
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: absoluteUrl(`/projects/${project.slug}`),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...projectRoutes, ...blogRoutes, ...noteRoutes];
}
