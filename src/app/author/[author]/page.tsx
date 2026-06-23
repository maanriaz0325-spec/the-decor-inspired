import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Ph } from "@/components/Ph";
import { Card } from "@/components/ui/Card";
import { site } from "@/config/site";
import { getLatest } from "@/lib/content";
import { buildMetadata, webPageJsonLd, personJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { PinterestIcon } from "@/components/icons";

type Params = Promise<{ author: string }>;

export function generateStaticParams() {
  return [{ author: "amina" }];
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { author } = await params;
  if (author !== site.author.slug) return {};
  return buildMetadata({
    title: site.author.name,
    description: site.author.bio,
    path: `/author/${site.author.slug}`,
    imageSrc: site.author.photo,
    imageAlt: site.author.name,
  });
}

export default async function AuthorPage({ params }: { params: Params }) {
  const { author } = await params;
  if (author !== site.author.slug) notFound();
  const recent = getLatest(6);

  return (
    <>
      <section className="cat-hero">
        <div className="wrap">
          <div style={{ maxWidth: 110, margin: "0 auto 16px" }}>
            <Ph src={site.author.photo} alt={site.author.name} ratio="1x1" sizes="110px" className="author-hero-photo" />
          </div>
          <div className="eyebrow">Editor &amp; Founder</div>
          <h1>{site.author.name}</h1>
          <p>{site.author.longBio}</p>
          <div style={{ marginTop: 18 }}>
            <a className="pin-btn" href={site.social.pinterest} target="_blank" rel="noopener noreferrer">
              <PinterestIcon /> Follow on Pinterest
            </a>
          </div>
        </div>
      </section>

      <div className="wrap">
        <section className="block">
          <div className="block-head">
            <span className="label ink">Latest from {site.author.display}</span>
            <span className="rule" />
          </div>
          <div className="cards">
            {recent.map((post) => (
              <Card key={post.url} post={post} ratio="2x3" />
            ))}
          </div>
        </section>
      </div>

      <JsonLd
        data={[
          webPageJsonLd({
            path: `/author/${site.author.slug}`,
            title: site.author.name,
            description: site.author.bio,
            type: "ProfilePage",
          }),
          personJsonLd(),
        ]}
      />
    </>
  );
}
