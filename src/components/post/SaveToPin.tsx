import { pinCreateUrl } from "@/lib/pinterest";
import { PinterestIcon } from "@/components/icons";

// A hover-revealed "Save to Pinterest" button laid over an image. Scriptless -
// just a create-pin link (rich pins ride on OG tags). Drop it inside a
// position:relative parent (a .ph figure or a .card-wrap). On touch devices it
// stays visible so the (mostly mobile) Pinterest audience can save in one tap.
export function SaveToPin({
  pagePath,
  imageSrc,
  description,
  tags = [],
  label = "Save",
  compact = false,
}: {
  pagePath: string;
  imageSrc: string;
  description: string;
  tags?: string[];
  label?: string;
  compact?: boolean;
}) {
  if (!imageSrc) return null;
  const href = pinCreateUrl({ pagePath, imageSrc, description, tags });
  return (
    <a
      className={`save-pin${compact ? " compact" : ""}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-pin-do="buttonPin"
      aria-label="Save this image to Pinterest"
    >
      <PinterestIcon />
      {compact ? null : <span>{label}</span>}
    </a>
  );
}
