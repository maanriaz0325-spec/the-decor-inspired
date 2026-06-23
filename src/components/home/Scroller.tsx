import { Card } from "@/components/ui/Card";
import type { PostCard } from "@/lib/types";

// Horizontal "Trending Now" scroller.
export function Scroller({ items }: { items: PostCard[] }) {
  if (items.length === 0) return null;
  return (
    <section className="block">
      <div className="block-head">
        <span className="label ink">Trending Now</span>
        <span className="rule" />
      </div>
      <div className="scroller">
        {items.map((post) => (
          <Card key={post.url} post={post} ratio="2x3" />
        ))}
      </div>
    </section>
  );
}
