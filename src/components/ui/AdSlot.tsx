import type { CSSProperties } from "react";
import { site } from "@/config/site";
import { AdUnit } from "./AdUnit";

export type AdVariant = "leaderboard" | "rectangle" | "sidebar" | "in-article" | "in-feed" | "multiplex";

const S = site.adsense.slots;

// Map each visual variant to the on/off placement group the user controls.
type Placement = "display" | "inArticle" | "inFeed" | "multiplex";
const PLACEMENT: Record<AdVariant, Placement> = {
  leaderboard: "display",
  rectangle: "display",
  sidebar: "display",
  "in-article": "inArticle",
  "in-feed": "inFeed",
  multiplex: "multiplex",
};

interface VariantDef {
  slotClass: string;
  placeholder: string;
  unit: { slot: string; format?: string; layout?: string; layoutKey?: string; responsive?: boolean; style?: CSSProperties };
}

const VARIANTS: Record<AdVariant, VariantDef> = {
  leaderboard: { slotClass: "leaderboard", placeholder: "Ad space · responsive", unit: { slot: S.display, format: "auto", responsive: true } },
  rectangle: { slotClass: "rect", placeholder: "Ad space · rectangle", unit: { slot: S.display, format: "auto", responsive: true } },
  sidebar: { slotClass: "sidebar-ad", placeholder: "Ad space · 300 × 250", unit: { slot: S.display, format: "auto", responsive: true } },
  "in-article": {
    slotClass: "adslot",
    placeholder: "Ad space · in-article",
    unit: { slot: S.inArticle, format: "fluid", layout: "in-article", responsive: false, style: { display: "block", textAlign: "center" } },
  },
  "in-feed": { slotClass: "infeed", placeholder: "Ad space · in-feed", unit: { slot: S.inFeed, format: "fluid", layoutKey: site.adsense.inFeedLayoutKey, responsive: false } },
  multiplex: { slotClass: "multiplex", placeholder: "Ad space · more ideas", unit: { slot: S.multiplex, format: "autorelaxed", responsive: false } },
};

// Reserved-height ad slot. Renders nothing when ads are switched off or this
// placement is disabled (clean pre-approval site); otherwise the AdSense unit
// when a client id is set, or a styled "Advertisement" placeholder (no CLS).
export function AdSlot({ variant = "in-article" }: { variant?: AdVariant }) {
  const ads = site.adsense;
  // Master switch off, or this placement disabled -> render nothing at all.
  if (!ads.enabled || !ads.placements[PLACEMENT[variant]]) return null;
  const def = VARIANTS[variant];
  const live = Boolean(ads.client);
  return (
    <div className="ad" role="complementary" aria-label="Advertisement">
      <small>Advertisement</small>
      <div className={`slot ${def.slotClass}${live ? " live" : ""}`}>
        {live ? <AdUnit client={site.adsense.client} {...def.unit} /> : def.placeholder}
      </div>
    </div>
  );
}
