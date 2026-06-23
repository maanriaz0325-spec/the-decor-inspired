import { site } from "@/config/site";
import { PinterestIcon } from "@/components/icons";

export function PinterestFollow() {
  return (
    <section className="follow-block">
      <h3>Follow {site.brand} on Pinterest</h3>
      <p>Thousands of ideas, sorted into boards and updated every week.</p>
      <a className="pin-btn" href={site.social.pinterest} target="_blank" rel="noopener noreferrer">
        <PinterestIcon /> Follow @{site.social.pinterestHandle}
      </a>
    </section>
  );
}
