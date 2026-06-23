import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { getPostsBySilo, toCard } from "@/lib/content";
import type { Silo } from "@/config/site";

// Homepage magazine block for one silo: a labelled header + a small card grid.
export function CategoryBlock({ silo, priority = false }: { silo: Silo; priority?: boolean }) {
  const posts = getPostsBySilo(silo.slug).map(toCard).slice(0, 4);
  if (posts.length === 0) return null;
  return (
    <section className="block">
      <div className="block-head">
        <Link href={`/${silo.slug}`} className={`label ${silo.label}`}>
          {silo.name}
        </Link>
        <span className="rule" />
        <Link href={`/${silo.slug}`} className="eyebrow">
          View all →
        </Link>
      </div>
      <div className="cards">
        {posts.map((post, i) => (
          <Card key={post.url} post={post} ratio="2x3" priority={priority && i === 0} />
        ))}
      </div>
    </section>
  );
}
