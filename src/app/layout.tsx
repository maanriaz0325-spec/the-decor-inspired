import type { Metadata } from "next";
import Script from "next/script";
import { Parisienne, Cormorant, Mulish } from "next/font/google";
import "./globals.css";

import { site } from "@/config/site";
import { Header } from "@/components/chrome/Header";
import { Footer } from "@/components/chrome/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteGraph } from "@/lib/seo";

const scriptFont = Parisienne({ subsets: ["latin"], weight: "400", variable: "--font-script", display: "swap" });
const headFont = Cormorant({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-head", display: "swap" });
const bodyFont = Mulish({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.brand} - ${site.tagline}`, template: `%s | ${site.brand}` },
  description: site.description,
  applicationName: site.brand,
  authors: [{ name: site.author.name }],
  creator: site.author.name,
  publisher: site.brand,
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.brand,
    locale: site.locale,
    url: site.url,
    title: `${site.brand} - ${site.tagline}`,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
  ...(site.adsense.client ? { other: { "google-adsense-account": site.adsense.client } } : {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${scriptFont.variable} ${headFont.variable} ${bodyFont.variable}`}>
      {site.code.head ? (
        // Raw header code (Search Console meta verification, AdSense auto-ads, GA4,
        // Pinterest claim tag, etc.) injected verbatim into <head> of the STATIC
        // HTML. Next.js still appends its own metadata (title/OG/canonical) here.
        <head dangerouslySetInnerHTML={{ __html: site.code.head }} />
      ) : null}
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>

        <Header />

        <main id="main">{children}</main>

        <Footer />

        <JsonLd data={siteGraph()} />

        {site.adsense.client ? (
          <Script
            id="adsense-lib"
            async
            strategy="afterInteractive"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${site.adsense.client}`}
            crossOrigin="anonymous"
          />
        ) : null}

        {site.code.body ? (
          // Raw footer code injected right before </body> (analytics, pixels, chat
          // widgets). Inline <script> tags in the static HTML execute on page load.
          <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: site.code.body }} />
        ) : null}
      </body>
    </html>
  );
}
