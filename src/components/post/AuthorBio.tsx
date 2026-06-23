import Link from "next/link";
import { Ph } from "@/components/Ph";
import { site } from "@/config/site";
import { PinterestIcon } from "@/components/icons";

// End-of-post author box (E-E-A-T): a visible, human author signal.
export function AuthorBio() {
  return (
    <aside className="author-box" aria-label={`About ${site.author.name}`}>
      <div className="author-box-photo">
        <Ph src={site.author.photo} alt={`${site.author.display}, editor of ${site.brand}`} ratio="1x1" sizes="92px" />
      </div>
      <div className="author-box-body">
        <div className="eyebrow">Written by</div>
        <h2>
          <Link href={`/author/${site.author.slug}`}>{site.author.name}</Link>
        </h2>
        <p>{site.author.longBio}</p>
        <div className="author-box-links">
          <Link className="more" href={`/author/${site.author.slug}`}>
            More from {site.author.display} →
          </Link>
          <a className="pin-btn" href={site.social.pinterest} target="_blank" rel="noopener noreferrer">
            <PinterestIcon /> Follow
          </a>
        </div>
      </div>
    </aside>
  );
}
