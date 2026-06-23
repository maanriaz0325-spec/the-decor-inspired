import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { SILOS } from "@/config/site";
import type { Post, PostCard, Look } from "./types";

// Build-time content loader. Reads content/<silo>/<slug>/index.mdx, parses the
// frontmatter with gray-matter, returns strongly-typed posts. Cached per process.

const CONTENT_DIR = path.join(process.cwd(), "content");

let postsCache: Post[] | null = null;

function asString(v: unknown, fallback = ""): string {
  return typeof v === "string" ? v : fallback;
}
function asNumber(v: unknown, fallback = 0): number {
  return typeof v === "number" && Number.isFinite(v) ? v : fallback;
}
function asStringArray(v: unknown): string[] {
  return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
}

function parseLooks(v: unknown): Look[] {
  if (!Array.isArray(v)) return [];
  return v.map((raw, i) => {
    const o = (raw ?? {}) as Record<string, unknown>;
    return {
      slug: asString(o.slug, `look-${i + 1}`),
      name: asString(o.name, `Look ${i + 1}`),
      image: asString(o.image),
      alt: asString(o.alt),
      what: asString(o.what),
      tip: asString(o.tip),
    } satisfies Look;
  });
}

function loadAll(): Post[] {
  if (postsCache) return postsCache;
  const posts: Post[] = [];

  for (const silo of SILOS) {
    const siloDir = path.join(CONTENT_DIR, silo.slug);
    let entries: fs.Dirent[];
    try {
      entries = fs.readdirSync(siloDir, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      const file = path.join(siloDir, entry.name, "index.mdx");
      if (!fs.existsSync(file)) continue;

      const { data } = matter(fs.readFileSync(file, "utf8"));
      const fm = data as Record<string, unknown>;
      const slug = entry.name;

      const post: Post = {
        slug,
        url: `/${silo.slug}/${slug}`,
        title: asString(fm.title, asString(fm.h1)),
        h1: asString(fm.h1, asString(fm.title)),
        excerpt: asString(fm.excerpt),
        silo: silo.slug,
        subtopic: asString(fm.subtopic, silo.subtopics[0]?.slug ?? ""),
        cover: asString(fm.cover),
        coverAlt: asString(fm.coverAlt),
        card: asString(fm.card) || undefined,
        cardAlt: asString(fm.cardAlt) || undefined,
        publishedAt: asString(fm.publishedAt, asString(fm.updatedAt, "2026-01-01")),
        updatedAt: asString(fm.updatedAt, asString(fm.publishedAt, "2026-01-01")),
        readMinutes: asNumber(
          fm.readMinutes,
          Math.max(4, Math.round(parseLooks(fm.looks).length * 0.6) + 3),
        ),
        featured: fm.featured === true,
        popularity: asNumber(fm.popularity, 0),
        tags: asStringArray(fm.tags),
        pinTitles: asStringArray(fm.pinTitles),
        pinDescription: asString(fm.pinDescription, asString(fm.excerpt)),
        related: asStringArray(fm.related),
        lede: asString(fm.lede),
        outro: asString(fm.outro),
        endHeading: asString(fm.endHeading) || undefined,
        looks: parseLooks(fm.looks),
      };

      if (post.title && post.cover) posts.push(post);
    }
  }

  posts.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  postsCache = posts;
  return posts;
}

export function getAllPosts(): Post[] {
  return loadAll();
}

export function getPost(silo: string, slug: string): Post | undefined {
  return loadAll().find((p) => p.silo === silo && p.slug === slug);
}

export function getPostsBySilo(silo: string): Post[] {
  return loadAll().filter((p) => p.silo === silo);
}

export function getPostsBySubtopic(silo: string, subtopic: string): Post[] {
  return loadAll().filter((p) => p.silo === silo && p.subtopic === subtopic);
}

export function yearOf(post: { updatedAt: string; publishedAt: string }): number {
  const d = new Date(post.updatedAt || post.publishedAt);
  const y = d.getFullYear();
  return Number.isFinite(y) ? y : new Date().getFullYear();
}

export function toCard(post: Post): PostCard {
  return {
    url: post.url,
    silo: post.silo,
    subtopic: post.subtopic,
    title: post.h1,
    h1: post.h1,
    cardImage: post.card ?? post.cover,
    cardAlt: post.cardAlt ?? post.coverAlt,
    coverImage: post.cover,
    coverAlt: post.coverAlt,
    readMinutes: post.readMinutes,
    year: yearOf(post),
    popularity: post.popularity ?? 0,
    updatedAt: post.updatedAt,
  };
}

const byPopularity = (a: PostCard, b: PostCard) =>
  b.popularity - a.popularity || b.updatedAt.localeCompare(a.updatedAt);

export function getFeaturedForSilo(silo: string): Post | undefined {
  const posts = getPostsBySilo(silo);
  if (posts.length === 0) return undefined;
  const featured = posts.filter((p) => p.featured);
  const pool = featured.length ? featured : posts;
  return [...pool].sort(
    (a, b) => (b.popularity ?? 0) - (a.popularity ?? 0) || b.updatedAt.localeCompare(a.updatedAt),
  )[0];
}

export function getPopular(n: number): PostCard[] {
  return getAllPosts().map(toCard).sort(byPopularity).slice(0, n);
}

export function getTrendingHeadline(): PostCard | undefined {
  return getPopular(1)[0];
}

export function getLatest(n: number, excludeUrls: string[] = []): PostCard[] {
  return getAllPosts()
    .map(toCard)
    .filter((c) => !excludeUrls.includes(c.url))
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, n);
}

export function getRelated(post: Post, n: number): PostCard[] {
  const explicit: PostCard[] = (post.related ?? [])
    .map((ref) => {
      const [a, b] = ref.includes("/") ? ref.split("/") : [post.silo, ref];
      const p = getPost(a, b);
      return p ? toCard(p) : null;
    })
    .filter((c): c is PostCard => c !== null);

  if (explicit.length >= n) return explicit.slice(0, n);

  const fill = getPostsBySilo(post.silo)
    .filter((p) => p.url !== post.url)
    .map(toCard)
    .filter((c) => !explicit.some((e) => e.url === c.url))
    .sort(byPopularity);

  return [...explicit, ...fill].slice(0, n);
}

export function getSiloCount(silo: string): number {
  return getPostsBySilo(silo).length;
}
