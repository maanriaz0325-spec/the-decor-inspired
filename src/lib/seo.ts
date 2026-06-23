import type { Metadata } from "next";
import { site, SILOS } from "@/config/site";
import { absoluteUrl } from "./url";
import type { Post } from "./types";

// Centralised metadata + JSON-LD @graph. Stable @ids link everything together.

interface MetaInput {
  title: string;
  description: string;
  path: string;
  imageSrc?: string;
  imageAlt?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
  keywords?: string[];
}

export function buildMetadata(input: MetaInput): Metadata {
  const fullTitle =
    input.title.length <= 52 ? `${input.title} | ${site.brand}` : input.title;
  const image = input.imageSrc
    ? absoluteUrl(`/images/${input.imageSrc.replace(/^\/?images\//, "")}`)
    : undefined;

  return {
    title: fullTitle,
    description: input.description,
    alternates: { canonical: input.path },
    keywords: input.keywords,
    openGraph: {
      type: input.type ?? "website",
      siteName: site.brand,
      locale: site.locale,
      url: absoluteUrl(input.path),
      title: input.title,
      description: input.description,
      images: image ? [{ url: image, alt: input.imageAlt ?? input.title }] : undefined,
      ...(input.type === "article"
        ? {
            publishedTime: input.publishedTime,
            modifiedTime: input.modifiedTime,
            authors: [site.author.name],
            section: input.section,
            tags: input.keywords,
          }
        : {}),
    },
    twitter: { card: "summary_large_image", title: input.title, description: input.description },
  };
}

export function siteGraph(): object[] {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${site.url}/#org`,
      name: site.brand,
      url: site.url,
      description: site.description,
      ...(site.email
        ? {
            email: site.email,
            contactPoint: { "@type": "ContactPoint", contactType: "editorial", email: site.email },
          }
        : {}),
      sameAs: [site.social.pinterest].filter(Boolean),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.brand,
      description: site.description,
      publisher: { "@id": `${site.url}/#org` },
      inLanguage: "en",
    },
  ];
}

export function personJsonLd(): object {
  const photo = site.author.photo
    ? absoluteUrl(`/images/${site.author.photo.replace(/^\/?images\//, "")}`)
    : undefined;
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${site.url}/#author`,
    name: site.author.name,
    description: site.author.bio,
    url: absoluteUrl(`/author/${site.author.slug}`),
    jobTitle: "Editor",
    worksFor: { "@id": `${site.url}/#org` },
    ...(photo ? { image: photo } : {}),
    ...(SILOS.length ? { knowsAbout: SILOS.map((s) => s.name) } : {}),
    sameAs: [site.social.pinterest].filter(Boolean),
  };
}

export function webPageJsonLd(opts: {
  path: string;
  title: string;
  description: string;
  type?: string;
  primaryImageSrc?: string;
  datePublished?: string;
  dateModified?: string;
  hasBreadcrumb?: boolean;
  isPartOfArticle?: boolean;
}): object {
  return {
    "@context": "https://schema.org",
    "@type": opts.type ?? "WebPage",
    "@id": `${absoluteUrl(opts.path)}#webpage`,
    url: absoluteUrl(opts.path),
    name: opts.title,
    description: opts.description,
    isPartOf: { "@id": `${site.url}/#website` },
    ...(opts.datePublished ? { datePublished: opts.datePublished } : {}),
    ...(opts.dateModified ? { dateModified: opts.dateModified } : {}),
    ...(opts.primaryImageSrc
      ? { primaryImageOfPage: absoluteUrl(`/images/${opts.primaryImageSrc.replace(/^\/?images\//, "")}`) }
      : {}),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]): object {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

export function collectionPageJsonLd(opts: {
  name: string;
  description: string;
  path: string;
  items: { name: string; url: string }[];
}): object {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${absoluteUrl(opts.path)}#collection`,
    url: absoluteUrl(opts.path),
    name: opts.name,
    description: opts.description,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: opts.items.length,
      itemListElement: opts.items.map((it, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: it.name,
        url: absoluteUrl(it.url),
      })),
    },
  };
}

// A full ImageObject (Google + Pinterest read these for image-search rich results
// and pin CTR) rather than a bare URL string.
function imageObject(src: string, name?: string, caption?: string): object | undefined {
  if (!src) return undefined;
  const url = absoluteUrl(`/images/${src.replace(/^\/?images\//, "")}`);
  return {
    "@type": "ImageObject",
    url,
    contentUrl: url,
    ...(name ? { name } : {}),
    ...(caption ? { caption } : {}),
  };
}

export function articleJsonLd(post: Post): object {
  const bodyText = [post.lede, ...post.looks.map((l) => `${l.name}. ${l.what} ${l.tip}`), post.outro]
    .map((s) => (s || "").trim())
    .filter(Boolean)
    .join("\n\n");
  const wordCount = bodyText ? bodyText.split(/\s+/).filter(Boolean).length : undefined;
  const images = [post.cover, post.card]
    .filter((x): x is string => Boolean(x))
    .map((s, i) => imageObject(s, i === 0 ? post.h1 : `${post.h1} (Pinterest pin)`))
    .filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${absoluteUrl(post.url)}#article`,
    headline: post.h1,
    description: post.excerpt,
    image: images,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: { "@id": `${site.url}/#author` },
    publisher: { "@id": `${site.url}/#org` },
    mainEntityOfPage: absoluteUrl(post.url),
    articleSection: post.silo,
    keywords: post.tags.join(", "),
    timeRequired: `PT${post.readMinutes}M`,
    ...(wordCount ? { wordCount } : {}),
    ...(bodyText ? { articleBody: bodyText } : {}),
    isAccessibleForFree: true,
  };
}

export function itemListJsonLd(post: Post): object {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${absoluteUrl(post.url)}#looks`,
    numberOfItems: post.looks.length,
    itemListElement: post.looks.map((look, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: look.name,
      description: look.what,
      ...(look.image ? { image: imageObject(look.image, look.name, look.what) } : {}),
      url: `${absoluteUrl(post.url)}#${look.slug}`,
    })),
  };
}
