import Link from "next/link";
import { Fragment } from "react";

export interface Crumb {
  name: string;
  href?: string;
}

export function Breadcrumb({ crumbs, center = false }: { crumbs: Crumb[]; center?: boolean }) {
  return (
    <nav
      className="breadcrumb"
      aria-label="Breadcrumb"
      style={center ? { justifyContent: "center", textAlign: "center" } : undefined}
    >
      {crumbs.map((c, i) => {
        const last = i === crumbs.length - 1;
        return (
          <Fragment key={`${c.name}-${i}`}>
            {c.href && !last ? (
              <Link href={c.href}>{c.name}</Link>
            ) : (
              <span aria-current={last ? "page" : undefined}>{c.name}</span>
            )}
            {!last && (
              <span aria-hidden="true" className="sep">
                /
              </span>
            )}
          </Fragment>
        );
      })}
    </nav>
  );
}
