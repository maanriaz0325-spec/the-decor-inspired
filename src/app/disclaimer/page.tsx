import type { Metadata } from "next";
import { site } from "@/config/site";
import { buildMetadata, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: "Disclaimer",
  description: `The disclaimer for ${site.brand} - the basis on which information on this site is provided.`,
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <>
      <div className="prose-page">
        <h1>Disclaimer</h1>
        <p>
          The information provided by {site.brand} on {site.domain} is for general informational and
          inspirational purposes only. All content is offered in good faith, but we make no representation or
          warranty of any kind regarding the accuracy, adequacy, validity, reliability or completeness of any
          information on the site.
        </p>
        <h2>No professional advice</h2>
        <p>
          Content on this site reflects personal opinions and styling ideas. It is not professional advice and
          should not be treated as a substitute for the guidance of a qualified professional. Your use of any
          information on this site is solely at your own risk.
        </p>
        <h2>External links</h2>
        <p>
          This site may contain links to external websites that are not provided or maintained by us. We do not
          guarantee the accuracy or completeness of any information on these external sites.
        </p>
        <h2>Advertising</h2>
        <p>
          {site.brand} displays third-party advertising. The presence of an advertisement does not constitute
          an endorsement of the advertised product or service.
        </p>
        <p>
          Questions about this disclaimer can be sent to{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </div>
      <JsonLd data={[webPageJsonLd({ path: "/disclaimer", title: "Disclaimer", description: site.description })]} />
    </>
  );
}
