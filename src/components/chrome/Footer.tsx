import Link from "next/link";
import { FOOTER_COLUMNS, site } from "@/config/site";
import { PinterestIcon } from "@/components/icons";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="foot">
      <div className="foot-grid">
        <div>
          <div className="logo">{site.brand}</div>
          <p className="blurb">{site.description}</p>
          <a className="pin-btn" href={site.social.pinterest} target="_blank" rel="noopener noreferrer">
            <PinterestIcon /> Follow
          </a>
        </div>
        {FOOTER_COLUMNS.map((col) => (
          <div key={col.heading}>
            <h5>{col.heading}</h5>
            <ul>
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="foot-bottom">
        <div className="wrap">
          <span>
            © {year} {site.brand}. All rights reserved.
          </span>
          <span>Original content · Built with Next.js</span>
        </div>
      </div>
    </footer>
  );
}
