import { site } from "@/config/site";
import { absoluteUrl } from "./url";

// Pinterest descriptions are indexed for search and shown on close-up pins, so we
// enrich them: prose + a soft CTA + clean hashtags built from the post's tags.
const PIN_DESC_MAX = 480;

/** Absolute URL of a generated image - used as the pin "media" (the 2:3 pin). */
export function pinMediaUrl(imageSrc: string): string {
  return absoluteUrl(`/images/${imageSrc.replace(/^\/?images\//, "")}`);
}

/** Turn free-text tags into clean, deduped Pinterest hashtags (capped). */
export function pinHashtags(tags: string[] = [], max = 6): string {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of tags) {
    const cleaned = (raw || "").replace(/[^a-zA-Z0-9 ]/g, " ").trim();
    if (!cleaned) continue;
    const tag =
      "#" +
      cleaned
        .split(/\s+/)
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
        .join("");
    const key = tag.toLowerCase();
    if (tag.length > 1 && !seen.has(key)) {
      seen.add(key);
      out.push(tag);
    }
    if (out.length >= max) break;
  }
  return out.join(" ");
}

/** A rich, search-friendly pin description: prose + soft CTA + hashtags. */
export function buildPinDescription(opts: { description: string; tags?: string[]; cta?: boolean }): string {
  let out = (opts.description || site.description || "").trim();
  if (opts.cta && !/\bsave\b/i.test(out)) out = `${out} Save this for later.`.trim();
  const tags = pinHashtags(opts.tags ?? []);
  if (tags) out = `${out} ${tags}`.trim();
  return out.length > PIN_DESC_MAX ? `${out.slice(0, PIN_DESC_MAX - 1).trimEnd()}…` : out;
}

/** Build a scriptless Pinterest "create pin" URL (rich pins ride on OG tags). */
export function pinCreateUrl(opts: {
  pagePath: string;
  imageSrc: string;
  description: string;
  tags?: string[];
}): string {
  const params = new URLSearchParams({
    url: absoluteUrl(opts.pagePath),
    media: pinMediaUrl(opts.imageSrc),
    description: buildPinDescription({ description: opts.description, tags: opts.tags, cta: true }),
  });
  return `https://www.pinterest.com/pin/create/button/?${params.toString()}`;
}
