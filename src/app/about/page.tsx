import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { buildMetadata, webPageJsonLd, personJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { AuthorBio } from "@/components/post/AuthorBio";

export const metadata: Metadata = buildMetadata({
  title: `About ${site.brand}`,
  description: `The story behind ${site.brand} - who runs it, what we cover, and how every idea is chosen.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <div className="prose-page">
        <h1>About {site.brand}</h1>
        <p>
          {site.brand} is an independent home decor publication built for one thing:
          to be the place you reach for when you need an idea worth saving. Every guide here is hand-picked,
          organised and written so you can copy it - not just admire it.
        </p>
        <h2>What we cover</h2>
        <p>
          We focus on practical, trend-aware inspiration across our core topics. Each piece is a curated
          edit rather than an endless feed: a short list of genuinely good ideas, each with a quick note on
          what makes it work and how to recreate it yourself.
        </p>
        <h2>Why you can trust it</h2>
        <p>
          {site.brand} is reader-first and ad-supported. We do not chase clickbait or pad articles to game
          search engines. Every guide is reviewed for accuracy and usefulness before it is published, and we
          update older pieces as trends move on. warm, friendly, like a 28-year-old talking to her best friend
        </p>
        <h2>Who writes it</h2>
        <p>
          {site.brand} is edited by {site.author.name}. I'm Amina, a faceless creator obsessed with sharing the best ideas in this niche. thedecorinspired is where I collect everything worth saving.
        </p>
        <p>
          Have a question or a suggestion? We would love to hear from you - visit our{" "}
          <Link href="/contact">contact page</Link>.
        </p>
      </div>
      <div className="post-wrap">
        <AuthorBio />
      </div>
      <JsonLd
        data={[
          webPageJsonLd({ path: "/about", title: `About ${site.brand}`, description: site.description, type: "AboutPage" }),
          personJsonLd(),
        ]}
      />
    </>
  );
}
