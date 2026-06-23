// Content model for the generated site. Mirrors the frontmatter that
// src/lib/content.ts loads from content/<silo>/<slug>/index.mdx.

export interface Look {
  slug: string;
  name: string;
  image: string;
  alt: string;
  what: string;
  tip: string;
}

export interface Post {
  slug: string;
  url: string;
  title: string;
  h1: string;
  excerpt: string;
  silo: string;
  subtopic: string;
  cover: string;
  coverAlt: string;
  card?: string;
  cardAlt?: string;
  publishedAt: string;
  updatedAt: string;
  readMinutes: number;
  featured: boolean;
  popularity: number;
  tags: string[];
  pinTitles: string[];
  pinDescription: string;
  related: string[];
  lede: string;
  outro: string;
  endHeading?: string;
  looks: Look[];
}

export interface PostCard {
  url: string;
  silo: string;
  subtopic: string;
  title: string;
  h1: string;
  cardImage: string;
  cardAlt: string;
  coverImage: string;
  coverAlt: string;
  readMinutes: number;
  year: number;
  popularity: number;
  updatedAt: string;
}
