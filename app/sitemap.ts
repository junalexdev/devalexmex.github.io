import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/escritos`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    ...getAllPosts()
      .filter((p) => !p.externalUrl)
      .map((p) => ({
        url: `${site.url}/${p.slug}`,
        lastModified: new Date(p.updated ?? p.date),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
  ];
}
