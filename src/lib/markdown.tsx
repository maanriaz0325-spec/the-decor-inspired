import type { ReactNode } from "react";
import { Fragment, createElement } from "react";
import Link from "next/link";

// Tiny inline markdown: [text](/path), **bold**, *italic*. No block parsing.
type Token = { type: "text" | "bold" | "italic" | "link"; text: string; href?: string };

function tokenize(input: string): Token[] {
  const tokens: Token[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(input)) !== null) {
    if (m.index > last) tokens.push({ type: "text", text: input.slice(last, m.index) });
    if (m[1]) tokens.push({ type: "link", text: m[1], href: m[2] });
    else if (m[3]) tokens.push({ type: "bold", text: m[3] });
    else if (m[4]) tokens.push({ type: "italic", text: m[4] });
    last = re.lastIndex;
  }
  if (last < input.length) tokens.push({ type: "text", text: input.slice(last) });
  return tokens;
}

export function renderInline(input: string): ReactNode {
  return tokenize(input ?? "").map((t, i) => {
    if (t.type === "bold") return createElement("strong", { key: i }, t.text);
    if (t.type === "italic") return createElement("em", { key: i }, t.text);
    if (t.type === "link" && t.href) {
      const internal = t.href.startsWith("/");
      return internal
        ? createElement(Link, { key: i, href: t.href }, t.text)
        : createElement("a", { key: i, href: t.href, target: "_blank", rel: "noopener noreferrer" }, t.text);
    }
    return createElement(Fragment, { key: i }, t.text);
  });
}

/** Render a prose string as an element with inline markdown applied. */
export function Prose({ as = "p", children }: { as?: "p" | "span"; children: string }) {
  return createElement(as, { className: "prose-inline" }, renderInline(children));
}
