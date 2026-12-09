"use client";

import { useEffect, useRef, useState } from "react";

const client = "ca-pub-3258210332401107";

type AdSenseWindow = Window & { adsbygoogle?: Record<string, never>[] };

export function HaalandAd() {
  const slot = process.env.NEXT_PUBLIC_ADSENSE_HAALAND_SLOT?.trim() || "4766812645";
  const enabled =
    process.env.NEXT_PUBLIC_ADSENSE_CMP_READY === "true" &&
    Boolean(slot && /^\d+$/.test(slot));
  const adRef = useRef<HTMLModElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!enabled || !adRef.current) return;
    const ad = adRef.current;

    // Google Privacy & messaging handles ad consent. The existing analytics
    // preference is separate and must not be treated as advertising consent.
    // Auto ads must be disabled in AdSense before enabling this manual pilot.
    const adsWindow = window as AdSenseWindow;
    // The async script is rendered with the page, rather than injected after hydration.
    try {
      if (ad.dataset.requested !== "true") {
        ad.dataset.requested = "true";
        (adsWindow.adsbygoogle ??= []).push({});
      }
    } catch {
      setFailed(true);
    }
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* React 19 hoists this async script to the document head. Keep it on the pilot route only. */}
      <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3258210332401107" crossOrigin="anonymous" />
      {!failed && <aside data-ad-pilot="pif-haaland"
      aria-label="Annonse"
      className="w-full min-w-0 border-y border-stone-100 py-3 [&:has(ins[data-ad-status=unfilled])]:hidden"
    >
      <style>{`[data-ad-pilot="pif-haaland"]:has(ins.adsbygoogle[data-ad-status="unfilled"]) { display: none !important; } [data-ad-pilot="pif-haaland"] ins.adsbygoogle[data-ad-status="unfilled"] { display: none !important; }`}</style>
      <p className="mb-2 text-center text-xs text-stone-500">Annonse</p>
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: "block", minHeight: 90 }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>}
    </>
  );
}
