"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

type AdFormat = "auto" | "fluid" | "rectangle" | "horizontal";
type AdVariant = "leaderboard" | "infeed" | "rectangle" | "default";

interface AdSlotProps {
  /** Optional ad unit slot id; falls back to NEXT_PUBLIC_ADSENSE_SLOT */
  slot?: string;
  format?: AdFormat;
  /** Layout variant — picks a sensible format and reserved height */
  variant?: AdVariant;
  className?: string;
  minHeight?: number;
  label?: string;
}

const VARIANT_FORMAT: Record<AdVariant, AdFormat> = {
  leaderboard: "horizontal",
  infeed: "horizontal",
  rectangle: "rectangle",
  default: "auto",
};

/** Reserved height — the placeholder and the live ad use the exact same box. */
const VARIANT_MIN_HEIGHT: Record<AdVariant, number> = {
  leaderboard: 100,
  infeed: 100,
  rectangle: 250,
  default: 100,
};

/**
 * Google AdSense display ad.
 *
 * Renders a real <ins class="adsbygoogle"> unit when the AdSense client + slot
 * are configured; otherwise shows a labelled placeholder with the same reserved
 * height so the layout never jumps when ads go live.
 *
 * Note: layout wrapper classes are prefixed "promo-" (not "ad-") so generic
 * cosmetic ad-block filters don't collapse the reserved space and cause layout
 * shift; the actual ad unit and label remain standard.
 */
export default function AdSlot({
  slot,
  format,
  variant = "default",
  className = "",
  minHeight,
  label = "Advertisement",
}: AdSlotProps) {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  const slotId = slot || process.env.NEXT_PUBLIC_ADSENSE_SLOT;
  const active = Boolean(client && slotId);
  const adFormat = format ?? VARIANT_FORMAT[variant];
  const reserved = minHeight ?? VARIANT_MIN_HEIGHT[variant];
  const pushed = useRef(false);

  useEffect(() => {
    if (!active || pushed.current) return;
    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
      pushed.current = true;
    } catch {
      // AdSense script not ready yet — ignore.
    }
  }, [active, client, slotId]);

  return (
    <div
      className={`promo-wrap promo-wrap--${variant}${className ? ` ${className}` : ""}`}
    >
      <div className="promo-label">{label}</div>
      {active ? (
        <div className="promo-slot" style={{ minHeight: reserved }}>
          <ins
            key={`${client}-${slotId}`}
            className="adsbygoogle"
            style={{ display: "block", width: "100%" }}
            data-ad-client={client}
            data-ad-slot={slotId}
            data-ad-format={adFormat}
            {...(adFormat === "auto"
              ? { "data-full-width-responsive": "true" }
              : {})}
          />
        </div>
      ) : (
        <div className="promo-slot promo-box" style={{ minHeight: reserved }}>
          Ad space — Google AdSense ads appear here once your account is
          approved.
        </div>
      )}
    </div>
  );
}
