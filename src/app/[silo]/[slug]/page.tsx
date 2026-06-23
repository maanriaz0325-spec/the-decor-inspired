import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { siloBySlug, subtopicName } from "@/config/site";
import { getAllPosts, getPost, getRelated } from "@/lib/content";
import { renderInline } from "@/lib/markdown";
import {
  buildMetadata,
  breadcrumbJsonLd,
  articleJsonLd,
  itemListJsonLd,
  webPageJsonLd,
  personJsonLd,
} from "@/lib/seo";
import { pinMediaUrl, buildPinDescription } from "@/lib/pinterest";
import { absoluteUrl } from "@/lib/url";
import { Breadcrumb } from "@/components/post/Breadcrumb";
import { PostHeader } from "@/components/post/PostHeader";
import { Toc } from "@/components/post/Toc";
import { Look } from "@/components/post/Look";
import { PinCta } from "@/components/post/PinCta";
import { EndBox } from "@/components/post/EndBox";
import { AuthorBio } from "@/components/post/AuthorBio";
import { RelatedGrid } from "@/components/post/RelatedGrid";
import { AdSlot } from "@/components/ui/AdSlot";
import { JsonLd } from "@/components/seo/JsonLd";

type Params = Promise<{ silo: string; slug: string }>;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ silo: p.silo, slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { silo, slug } = await params;
  const post = getPost(silo, slug);
  if (!post) return {};
  const siloName = siloBySlug(post.silo)?.name ?? post.silo;
  const sub = subtopicName(post.silo, post.subtopic);
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: post.url,
    imageSrc: post.card ?? post.cover,
    imageAlt: post.cardAlt ?? post.coverAlt,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
    section: sub ? `${siloName} · ${sub}` : siloName,
    keywords: post.tags,
  });
}

export default async function PostPage({ params }: { params: Params }) {
  const { silo, slug } = await params;
  const post = getPost(silo, slug);
  if (!post) notFound();

  const siloName = siloBySlug(post.silo)?.name ?? post.silo;
  const related = getRelated(post, 4);
  const tocItems = post.looks.map((l) => ({ id: l.slug, name: l.name }));
  const pinImage = post.card ?? post.cover;
  const endHeading = post.endHeading ?? `Which ${siloName.toLowerCase()} are you saving?`;

  const pinAfter = Math.max(2, Math.floor(post.looks.length / 3));
  const body: ReactNode[] = [];
  post.looks.forEach((look, idx) => {
    const n = idx + 1;
    body.push(
      <Look
        key={`look-${look.slug}`}
        look={look}
        n={n}
        priority={idx === 0}
        pagePath={post.url}
        tags={post.tags}
        context={post.h1}
      />,
    );
    if (idx === pinAfter) {
      body.push(
        <PinCta
          key="pin-cta"
          pagePath={post.url}
          imageSrc={pinImage}
          description={post.pinDescription}
          board={siloName.toLowerCase()}
          tags={post.tags}
        />,
      );
    }
    if (n % 5 === 0 && n < post.looks.length) {
      body.push(<AdSlot key={`ad-${n}`} variant="in-article" />);
    }
  });

  return (
    <>
      <article className="post-wrap">
        <Breadcrumb
          crumbs={[
            { name: "Home", href: "/" },
            { name: siloName, href: `/${post.silo}` },
            { name: post.h1 },
          ]}
        />

        <PostHeader post={post} />

        {/* Dedicated 2:3 pin target for the Pinterest browser button - it grabs
            this tall image + rich description instead of guessing. Visually hidden. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="pin-hidden"
          src={pinMediaUrl(post.card ?? post.cover)}
          alt={post.coverAlt}
          width={1000}
          height={1500}
          loading="lazy"
          aria-hidden="true"
          data-pin-media={pinMediaUrl(post.card ?? post.cover)}
          data-pin-url={absoluteUrl(post.url)}
          data-pin-description={buildPinDescription({
            description: post.pinDescription || post.h1,
            tags: post.tags,
          })}
        />

        <p className="lede">{renderInline(post.lede)}</p>

        <Toc items={tocItems} />

        <div className="post-body">
          {body}
          <EndBox heading={endHeading} outro={post.outro} tags={post.tags} />
        </div>

        <AuthorBio />
      </article>

      <RelatedGrid siloSlug={post.silo} posts={related} />

      <div className="wrap">
        <AdSlot variant="multiplex" />
      </div>

      <JsonLd
        data={[
          webPageJsonLd({
            path: post.url,
            title: post.h1,
            description: post.excerpt,
            primaryImageSrc: post.cover,
            datePublished: post.publishedAt,
            dateModified: post.updatedAt,
            isPartOfArticle: true,
          }),
          articleJsonLd(post),
          personJsonLd(),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: siloName, path: `/${post.silo}` },
            { name: post.h1, path: post.url },
          ]),
          itemListJsonLd(post),
        ]}
      />
    </>
  );
}
