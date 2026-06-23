import Link from "next/link";
import { NAV, site } from "@/config/site";

// Site shell: script wordmark masthead + sticky primary nav. Near-zero client JS.
export function Header() {
  return (
    <>
      <header className="masthead">
        <Link href="/" className="logo">
          {site.brand}
        </Link>
        <div className="tagline">{site.tagline}</div>
      </header>
      <nav className="nav" aria-label="Primary">
        <div className="nav-inner">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
