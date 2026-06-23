import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { buildMetadata, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: "Cookie Policy",
  description: `How ${site.brand} uses cookies, including third-party and advertising cookies.`,
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <>
      <div className="prose-page">
        <h1>Cookie Policy</h1>
        <p>
          This Cookie Policy explains what cookies are, how {site.brand} uses them on {site.domain}, and the
          choices you have. It should be read alongside our <Link href="/privacy">Privacy Policy</Link>.
        </p>
        <h2>What are cookies?</h2>
        <p>
          Cookies are small text files placed on your device when you visit a website. They are widely used to
          make sites work, to improve efficiency, and to provide reporting information.
        </p>
        <h2>How we use cookies</h2>
        <ul>
          <li>
            <strong>Essential cookies</strong> - required for the site to function and cannot be switched off in
            our systems.
          </li>
          <li>
            <strong>Analytics cookies</strong> - help us understand how visitors use the site so we can improve
            it.
          </li>
          <li>
            <strong>Advertising cookies</strong> - set by our third-party advertising partners, including Google
            AdSense, to deliver relevant ads and measure their performance.
          </li>
        </ul>
        <h2>Third-party and advertising cookies</h2>
        <p>
          We use Google AdSense to display ads. Google and its partners use cookies to serve ads based on your
          prior visits to this and other websites. You can manage personalised advertising through{" "}
          <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">
            Google Ads Settings
          </a>{" "}
          or opt out of third-party cookies at{" "}
          <a href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer">
            www.aboutads.info
          </a>
          .
        </p>
        <h2>Managing cookies</h2>
        <p>
          You can control and delete cookies through your browser settings. Please note that removing or
          blocking cookies may affect your experience and some parts of the site may no longer work properly.
        </p>
        <p>
          Questions about our use of cookies? Email{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </div>
      <JsonLd data={[webPageJsonLd({ path: "/cookie-policy", title: "Cookie Policy", description: site.description })]} />
    </>
  );
}
