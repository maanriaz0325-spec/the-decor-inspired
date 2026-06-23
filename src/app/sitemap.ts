import type { MetadataRoute } from "next";
import { SILOS, STANDALONE_PAGES, site } from "@/config/site";
import { getAllPosts } from "@/lib/content";
import { absoluteUrl } from "@/lib/url";

export const dynamic = "force-static";

function img(src: string): string {
  return absoluteUrl(`/images/${src.replace(/^\/?images\//, "")}`);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), lastModified: now, changeFrequency: "daily", priority: 1 },
    ...SILOS.map((s) => ({
      url: absoluteUrl(`/${s.slug}`),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...STANDALONE_PAGES.map((p) => ({
      url: absoluteUrl(p.path),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.3,
    })),
  ];

  const postEntries: MetadataRoute.Sitemap = getAllPosts().map((post) => ({
    url: absoluteUrl(post.url),
    lastModified: new Date(post.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
    images: [post.cover, post.card, ...post.looks.map((l) => l.image)]
      .filter((s): s is string => Boolean(s))
      .map(img),
  }));

  return [...staticEntries, ...postEntries];
}
