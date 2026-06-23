import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { buildMetadata, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: `How ${site.brand} collects, uses and protects your information, including cookies and third-party advertising.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <div className="prose-page">
        <h1>Privacy Policy</h1>
        <p>
          This Privacy Policy explains how {site.brand} (&quot;we&quot;, &quot;us&quot;) collects, uses and
          safeguards information when you visit {site.domain}. By using this site you agree to the practices
          described here.
        </p>

        <h2>Information we collect</h2>
        <p>
          We do not ask you to create an account, and we do not knowingly collect personal information you do
          not choose to share. If you email us, we receive the address and any details you include. Like most
          websites, our hosting provider may log standard technical data such as your IP address, browser type
          and the pages you visit, for security and analytics.
        </p>

        <h2>Cookies</h2>
        <p>
          {site.brand} uses cookies and similar technologies. Cookies are small text files stored on your
          device that help the site function, remember preferences, and understand how the site is used.
          Some cookies are essential; others are set by third parties (see below). You can control or delete
          cookies through your browser settings, though disabling them may affect how parts of the site work.
          For more detail, see our <Link href="/cookie-policy">Cookie Policy</Link>.
        </p>

        <h2>Third-party advertising (Google AdSense)</h2>
        <p>
          This site is supported by advertising. We use third-party advertising vendors, including Google
          AdSense, to serve ads when you visit. These vendors, including Google, use cookies (such as the
          DoubleClick cookie) to serve ads based on your prior visits to this and other websites.
        </p>
        <p>
          Google&apos;s use of advertising cookies enables it and its partners to serve ads to you based on
          your visit to this site and/or other sites on the internet. You may opt out of personalised
          advertising by visiting{" "}
          <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">
            Google Ads Settings
          </a>
          , or opt out of third-party vendor cookies at{" "}
          <a href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer">
            www.aboutads.info
          </a>
          . Third-party vendors and ad networks may also place cookies that are outside our control.
        </p>

        <h2>Your rights</h2>
        <p>
          Depending on where you live, you may have rights to access, correct or delete personal data we hold
          about you, and to object to certain processing. To make a request, email us at{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>

        <h2>Children</h2>
        <p>
          This site is intended for a general audience and is not directed at children under 13. We do not
          knowingly collect personal information from children.
        </p>

        <h2>Changes to this policy</h2>
        <p>
          We may update this Privacy Policy from time to time. Material changes will be reflected on this page
          with a revised date. Questions? Contact us at{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </div>
      <JsonLd data={[webPageJsonLd({ path: "/privacy", title: "Privacy Policy", description: site.description })]} />
    </>
  );
}
