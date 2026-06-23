import { site } from "@/config/site";

// Newsletter signup block (not wired to a provider - points at the Pinterest follow).
export function Newsletter() {
  return (
    <section className="newsletter">
      <h3>Never miss a new idea</h3>
      <p>Follow along for fresh inspiration saved straight to your feed.</p>
      <a className="btn" href={site.social.pinterest} target="_blank" rel="noopener noreferrer">
        Follow on Pinterest
      </a>
    </section>
  );
}
