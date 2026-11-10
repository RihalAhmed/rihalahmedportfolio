import { MetadataRoute } from "next";
import projectsData from "../../content/projects.json";
import journalData from "../../content/journal.json";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://rihal.design";

  const staticRoutes = [
    "",
    "/work",
    "/about",
    "/services",
    "/journal",
    "/ventures",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const projectRoutes = projectsData.map((project) => ({
    url: `${baseUrl}/work/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const journalRoutes = journalData.map((post) => ({
    url: `${baseUrl}/journal/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes, ...journalRoutes];
}

