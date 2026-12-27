"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface AdSlotProps {
  /** Optional ad unit slot id; falls back to NEXT_PUBLIC_ADSENSE_SLOT */
  slot?: string;
  format?: "auto" | "fluid" | "rectangle" | "horizontal";
  className?: string;
  minHeight?: number;
}

/**
 * Google AdSense display ad.
 * Renders a real <ins class="adsbygoogle"> unit when the AdSense client + slot
 * are configured; otherwise shows a labelled placeholder so the layout stays stable.
 */
export default function AdSlot({
  slot,
  format = "auto",
  className = "",
  minHeight,
}: AdSlotProps) {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  const slotId = slot || process.env.NEXT_PUBLIC_ADSENSE_SLOT;
  const active = Boolean(client && slotId);

  useEffect(() => {
    if (!active) return;
    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
    } catch {
      // AdSense script not ready yet — ignore.
    }
  }, [active]);

  return (
    <div className={`ad-wrap ${className}`}>
      <div className="ad-label">Advertisement</div>
      {active ? (
        <ins
          key={`${client}-${slotId}`}
          className="adsbygoogle"
          style={{ display: "block", minHeight: minHeight ?? 100 }}
          data-ad-client={client}
          data-ad-slot={slotId}
          data-ad-format={format}
          data-full-width-responsive="true"
        />
      ) : (
        <div className="ad-box" style={minHeight ? { minHeight } : undefined}>
          Ad space — Google AdSense ads appear here once your account is approved.
        </div>
      )}
    </div>
  );
}