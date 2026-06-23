import { Ph } from "@/components/Ph";
import { pinCreateUrl } from "@/lib/pinterest";

// Mid-article "save this to Pinterest" block (scriptless create-pin link).
export function PinCta({
  pagePath,
  imageSrc,
  description,
  board,
  tags = [],
}: {
  pagePath: string;
  imageSrc: string;
  description: string;
  board: string;
  tags?: string[];
}) {
  const href = pinCreateUrl({ pagePath, imageSrc, description, tags });
  return (
    <aside className="pin-cta">
      <Ph src={imageSrc} alt={description} ratio="2x3" sizes="(max-width: 480px) 70vw, 280px" className="pin-cta-img" />
      <h3>Save this for later</h3>
      <p>Pin these {board} ideas so they are waiting in your boards when you need them.</p>
      <a className="btn" href={href} target="_blank" rel="noopener noreferrer" data-pin-do="buttonPin">
        Save to Pinterest
      </a>
    </aside>
  );
}
