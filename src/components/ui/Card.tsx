import Link from "next/link";
import { Ph, type Ratio } from "@/components/Ph";
import { SaveToPin } from "@/components/post/SaveToPin";
import { siloBySlug } from "@/config/site";
import type { PostCard } from "@/lib/types";

export interface CardProps {
  post: PostCard;
  ratio?: Ratio;
  priority?: boolean;
  sizes?: string;
  pin?: boolean;
}

// Reusable post card: image + category + title + read time. The card link and
// the Pinterest save button are SIBLINGS inside .card-wrap (never nested - an
// <a> inside an <a> is invalid), so every card image is one-tap pinnable.
export function Card({ post, ratio = "3x2", priority = false, sizes, pin = true }: CardProps) {
  const cat = siloBySlug(post.silo)?.name ?? post.silo;
  const src = ratio === "2x3" ? post.cardImage : post.coverImage;
  const alt = ratio === "2x3" ? post.cardAlt : post.coverAlt;
  return (
    <div className="card-wrap">
      <Link className="card" href={post.url}>
        <Ph
          src={src}
          alt={alt}
          ratio={ratio}
          priority={priority}
          sizes={sizes ?? "(max-width: 520px) 100vw, (max-width: 820px) 50vw, 360px"}
        />
        <div className="cat">{cat}</div>
        <h3 className="serif">{post.title}</h3>
        <div className="meta">
          {post.readMinutes} min read · {post.year}
        </div>
      </Link>
      {pin ? (
        <SaveToPin pagePath={post.url} imageSrc={post.cardImage} description={post.title} compact />
      ) : null}
    </div>
  );
}
