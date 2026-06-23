import { Card } from "@/components/ui/Card";
import { siloBySlug } from "@/config/site";
import type { PostCard } from "@/lib/types";

export function RelatedGrid({ siloSlug, posts }: { siloSlug: string; posts: PostCard[] }) {
  if (posts.length === 0) return null;
  const name = siloBySlug(siloSlug)?.name ?? siloSlug;
  return (
    <section className="related">
      <div className="block-head">
        <span className="label ink">More {name} ideas</span>
        <span className="rule" />
      </div>
      <div className="cards">
        {posts.map((post) => (
          <Card key={post.url} post={post} ratio="2x3" />
        ))}
      </div>
    </section>
  );
}
