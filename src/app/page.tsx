import type { Metadata } from "next";
import { SILOS, site } from "@/config/site";
import { buildMetadata, webPageJsonLd } from "@/lib/seo";
import { absoluteUrl } from "@/lib/url";
import { getSiloCount, getLatest, getPopular } from "@/lib/content";
import { CategoryBlock } from "@/components/home/CategoryBlock";
import { Sidebar } from "@/components/home/Sidebar";
import { Scroller } from "@/components/home/Scroller";
import { Newsletter } from "@/components/home/Newsletter";
import { Card } from "@/components/ui/Card";
import { AdSlot } from "@/components/ui/AdSlot";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: site.tagline,
  description: site.description,
  path: "/",
});

export default function HomePage() {
  const activeSilos = SILOS.filter((s) => getSiloCount(s.slug) > 0);
  const lead = activeSilos[0];
  const rest = activeSilos.slice(1);
  const trending = getPopular(8);
  const latest = getLatest(6);

  return (
    <>
      <div className="wrap">
        <div className="intro" style={{ padding: "28px 0 6px" }}>
          <h1>Welcome to {site.brand}</h1>
          <p>{site.description}</p>
        </div>
      </div>

      {lead && (
        <div className="wrap">
          <div className="layout">
            <div>
              <CategoryBlock silo={lead} priority />
            </div>
            <Sidebar />
          </div>
        </div>
      )}

      {rest.map((silo, i) => (
        <div className="wrap" key={silo.slug}>
          <CategoryBlock silo={silo} />
          {i === 0 && <AdSlot variant="leaderboard" />}
        </div>
      ))}

      {trending.length > 0 && (
        <div className="wrap">
          <Scroller items={trending} />
        </div>
      )}

      <div className="wrap">
        <AdSlot variant="rectangle" />
      </div>

      {latest.length > 0 && (
        <div className="wrap">
          <section className="block">
            <div className="block-head">
              <span className="label ink">Latest Stories</span>
              <span className="rule" />
            </div>
            <div className="cards">
              {latest.map((post) => (
                <Card key={post.url} post={post} ratio="3x2" />
              ))}
            </div>
          </section>
        </div>
      )}

      <div className="wrap">
        <Newsletter />
      </div>

      <JsonLd
        data={[
          webPageJsonLd({
            path: "/",
            title: `${site.brand} - ${site.tagline}`,
            description: site.description,
          }),
          {
            "@type": "ItemList",
            "@id": `${site.url}/#latest`,
            name: "Latest stories",
            itemListOrder: "https://schema.org/ItemListOrderDescending",
            numberOfItems: latest.length,
            itemListElement: latest.map((post, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: post.title,
              url: absoluteUrl(post.url),
            })),
          },
        ]}
      />
    </>
  );
}
