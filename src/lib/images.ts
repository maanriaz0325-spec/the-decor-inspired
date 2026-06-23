// Image path resolver + a build-time "does the real .webp exist yet" index.
// Missing files fall back to a labelled placeholder (see components/Ph.tsx), so
// the layout never shifts while images are still being generated.
import fs from "node:fs";
import path from "node:path";

const IMAGES_DIR = path.join(process.cwd(), "public", "images");

let indexCache: Set<string> | null = null;

function buildIndex(): Set<string> {
  if (indexCache) return indexCache;
  const found = new Set<string>();
  const walk = (dir: string, prefix: string) => {
    let entries: fs.Dirent[];
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const e of entries) {
      const rel = prefix ? `${prefix}/${e.name}` : e.name;
      if (e.isDirectory()) walk(path.join(dir, e.name), rel);
      else found.add(rel);
    }
  };
  walk(IMAGES_DIR, "");
  indexCache = found;
  return found;
}

/** Normalised path relative to /public/images. */
function normalise(src: string): string {
  return src.replace(/^\/?images\//, "").replace(/^\/+/, "");
}

export function imageExists(src: string): boolean {
  if (!src) return false;
  return buildIndex().has(normalise(src));
}

export function imageUrl(src: string): string {
  return `/images/${normalise(src)}`;
}
