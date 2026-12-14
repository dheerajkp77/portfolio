import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://dheeraj.digismartz.in",
      lastModified: new Date("2026-12-14"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://dheeraj.digismartz.in/resume",
      lastModified: new Date("2026-12-14"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
