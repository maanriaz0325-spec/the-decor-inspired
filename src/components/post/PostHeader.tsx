import { Ph } from "@/components/Ph";
import { SaveToPin } from "@/components/post/SaveToPin";
import { siloBySlug, site } from "@/config/site";
import type { Post } from "@/lib/types";

export function PostHeader({ post }: { post: Post }) {
  const cat = siloBySlug(post.silo)?.name ?? post.silo;
  return (
    <header className="post-header">
      <div className="eyebrow">{cat}</div>
      <h1>{post.h1}</h1>
      <div className="byline">
        <span>By {site.author.name}</span>
        <span>·</span>
        <span>{post.readMinutes} min read</span>
        <span>·</span>
        <span>Updated {post.updatedAt}</span>
      </div>
      <Ph src={post.cover} alt={post.coverAlt} ratio="3x2" priority sizes="(max-width: 820px) 100vw, 820px">
        <SaveToPin
          pagePath={post.url}
          imageSrc={post.card ?? post.cover}
          description={post.pinDescription || post.h1}
          tags={post.tags}
        />
      </Ph>
    </header>
  );
}
