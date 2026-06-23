import { site } from "@/config/site";

/** Absolute URL for a site-relative path (no double slashes). */
export function absoluteUrl(pathname: string): string {
  const base = site.url.replace(/\/+$/, "");
  const rel = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${base}${rel}`;
}
