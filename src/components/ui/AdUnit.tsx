"use client";
import { useEffect } from "react";

interface AdUnitProps {
  client: string;
  slot: string;
  format?: string;
  layout?: string;
  layoutKey?: string;
  responsive?: boolean;
  style?: React.CSSProperties;
}

// A single AdSense unit. Pushes once on mount. Only rendered when a client id is set.
export function AdUnit({ client, slot, format = "auto", layout, layoutKey, responsive, style }: AdUnitProps) {
  useEffect(() => {
    try {
      ((window as unknown as { adsbygoogle?: unknown[] }).adsbygoogle =
        (window as unknown as { adsbygoogle?: unknown[] }).adsbygoogle || []).push({});
    } catch {
      /* no-op: library not yet loaded */
    }
  }, []);

  return (
    <ins
      className="adsbygoogle"
      style={style ?? { display: "block" }}
      data-ad-client={client}
      data-ad-slot={slot}
      data-ad-format={format}
      {...(layout ? { "data-ad-layout": layout } : {})}
      {...(layoutKey ? { "data-ad-layout-key": layoutKey } : {})}
      {...(responsive ? { "data-full-width-responsive": "true" } : {})}
    />
  );
}
