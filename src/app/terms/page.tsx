import type { Metadata } from "next";
import { site } from "@/config/site";
import { buildMetadata, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Use",
  description: `The terms that govern your use of ${site.brand}.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <div className="prose-page">
        <h1>Terms of Use</h1>
        <p>
          Welcome to {site.brand}. By accessing or using {site.domain}, you agree to be bound by these Terms of
          Use. If you do not agree, please do not use the site.
        </p>
        <h2>Use of content</h2>
        <p>
          All content on this site - including text, graphics, layout and original images - is the property of
          {" "}{site.brand} unless otherwise stated, and is protected by applicable copyright laws. You may view
          and share links to our content for personal, non-commercial use. You may not republish, reproduce or
          redistribute substantial portions of the content without our written permission.
        </p>
        <h2>Acceptable use</h2>
        <p>
          You agree not to use the site in any way that is unlawful, harmful, or that could damage, disable or
          impair the site or interfere with anyone else&apos;s use of it.
        </p>
        <h2>Disclaimer of warranties</h2>
        <p>
          The site is provided on an &quot;as is&quot; and &quot;as available&quot; basis. We make no warranties,
          express or implied, regarding the operation of the site or the information it contains.
        </p>
        <h2>Limitation of liability</h2>
        <p>
          To the fullest extent permitted by law, {site.brand} will not be liable for any damages arising from
          your use of, or inability to use, this site.
        </p>
        <h2>Changes</h2>
        <p>
          We may revise these Terms at any time. Continued use of the site after changes are posted constitutes
          acceptance of the revised Terms. Questions? Email{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </div>
      <JsonLd data={[webPageJsonLd({ path: "/terms", title: "Terms of Use", description: site.description })]} />
    </>
  );
}
