import type { Metadata } from "next";
import { Fragment, Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SILOS, siloBySlug } from "@/config/site";
import { getPostsBySilo, toCard } from "@/lib/content";
import { buildMetadata, breadcrumbJsonLd, collectionPageJsonLd } from "@/lib/seo";
import { Breadcrumb } from "@/components/post/Breadcrumb";
import { Card } from "@/components/ui/Card";
import { AdSlot } from "@/components/ui/AdSlot";
import { JsonLd } from "@/components/seo/JsonLd";
import { HubFilter } from "@/components/silo/HubFilter";

const AD_EVERY = 6;

type Params = Promise<{ silo: string }>;

export function generateStaticParams() {
  return SILOS.map((s) => ({ silo: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { silo } = await params;
  const s = siloBySlug(silo);
  if (!s) return {};
  return buildMetadata({ title: `${s.name} - ${s.eyebrow}`, description: s.description, path: `/${silo}` });
}

export default async function SiloHubPage({ params }: { params: Params }) {
  const { silo } = await params;
  const s = siloBySlug(silo);
  if (!s) notFound();

  const posts = getPostsBySilo(silo).map(toCard);
  const chips = [{ slug: "", name: `All ${s.name}` }, ...s.subtopics];

  return (
    <>
      <section className="cat-hero">
        <div className="wrap">
          <Breadcrumb crumbs={[{ name: "Home", href: "/" }, { name: s.name }]} center />
          <div className="eyebrow" style={{ marginTop: 14 }}>
            {s.eyebrow}
          </div>
          <h1>{s.name}</h1>
          <p>{s.description}</p>
          <div className="subchips">
            {chips.map((chip) => (
              <Link
                key={chip.slug || "all"}
                data-chip={chip.slug}
                href={chip.slug ? `/${silo}?topic=${chip.slug}` : `/${silo}`}
                className={chip.slug === "" ? "active" : undefined}
              >
                {chip.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Suspense fallback={null}>
        <HubFilter />
      </Suspense>

      {posts.length > 0 ? (
        <div className="archive">
          {posts.map((post, i) => (
            <Fragment key={post.url}>
              <div data-archive-card data-subtopic={post.subtopic}>
                <Card
                  post={post}
                  ratio="2x3"
                  priority={i === 0}
                  sizes="(max-width: 520px) 100vw, (max-width: 820px) 50vw, 360px"
                />
              </div>
              {(i + 1) % AD_EVERY === 0 && i + 1 < posts.length && (
                <div style={{ gridColumn: "1 / -1" }}>
                  <AdSlot variant="in-feed" />
                </div>
              )}
            </Fragment>
          ))}
        </div>
      ) : (
        <div className="wrap" style={{ padding: "48px 22px 60px", textAlign: "center" }}>
          <p style={{ color: "var(--muted)" }}>
            No posts here just yet - fresh {s.name.toLowerCase()} ideas are on the way.
          </p>
        </div>
      )}

      <div
        id="archive-empty"
        className="wrap"
        style={{ display: "none", padding: "10px 22px 60px", textAlign: "center" }}
      >
        <p style={{ color: "var(--muted)" }}>
          Nothing in this filter yet.{" "}
          <Link href={`/${silo}`} style={{ color: "var(--primary-2)" }}>
            View all {s.name.toLowerCase()}
          </Link>
          .
        </p>
      </div>

      {posts.length > 0 && (
        <div className="wrap">
          <AdSlot variant="multiplex" />
        </div>
      )}

      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: s.name, path: `/${silo}` }]),
          collectionPageJsonLd({
            name: `${s.name} - ${s.eyebrow}`,
            description: s.description,
            path: `/${silo}`,
            items: posts.map((p) => ({ name: p.title, url: p.url })),
          }),
        ]}
      />
    </>
  );
}
