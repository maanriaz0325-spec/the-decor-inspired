import type { Metadata } from "next";
import { site } from "@/config/site";
import { buildMetadata, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: `Contact ${site.brand}`,
  description: `Get in touch with the ${site.brand} team - questions, feedback, and collaboration enquiries.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <div className="prose-page">
        <h1>Contact</h1>
        <p>
          We read every message. Whether you have a question about a guide, a correction, a collaboration
          idea, or just want to say hello, here is how to reach {site.brand}.
        </p>
        <h2>Email</h2>
        <p>
          The fastest way to reach us is by email at{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>. We aim to reply within a few business days.
        </p>
        <h2>Follow along</h2>
        <p>
          For day-to-day inspiration, follow {site.brand} on{" "}
          <a href={site.social.pinterest} target="_blank" rel="noopener noreferrer">
            Pinterest
          </a>{" "}
          (@{site.social.pinterestHandle}), where new ideas are saved to themed boards every week.
        </p>
        <h2>Editorial &amp; corrections</h2>
        <p>
          Accuracy matters to us. If you spot something that needs fixing, email us with the page link and
          the detail in question and we will review it promptly.
        </p>
      </div>
      <JsonLd
        data={[webPageJsonLd({ path: "/contact", title: `Contact ${site.brand}`, description: site.description, type: "ContactPage" })]}
      />
    </>
  );
}
