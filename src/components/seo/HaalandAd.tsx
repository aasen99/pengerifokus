"use client";

import { useEffect, useRef } from "react";

const client = "ca-pub-3258210332401107";
const scriptId = "pengerifokus-adsense";

type AdSenseWindow = Window & { adsbygoogle?: Record<string, never>[] };

export function HaalandAd() {
  const slot = process.env.NEXT_PUBLIC_ADSENSE_HAALAND_SLOT?.trim() || "4766812645";
  const enabled =
    process.env.NEXT_PUBLIC_ADSENSE_CMP_READY === "true" &&
    Boolean(slot && /^\d+$/.test(slot));
  const adRef = useRef<HTMLModElement>(null);

  useEffect(() => {
    if (!enabled || !adRef.current) return;
    const ad = adRef.current;
    if (ad.dataset.requested === "true") return;

    // Google Privacy & messaging handles ad consent. The existing analytics
    // preference is separate and must not be treated as advertising consent.
    // Auto ads must be disabled in AdSense before enabling this manual pilot.
    const adsWindow = window as AdSenseWindow;
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.async = true;
      script.crossOrigin = "anonymous";
      script.src =
        "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" +
        client;
      document.head.appendChild(script);
    }

    try {
      ad.dataset.requested = "true";
      (adsWindow.adsbygoogle ??= []).push({});
    } catch {
      // Ads must never prevent the article from being read.
    }
  }, [enabled]);

  if (!enabled) return null;

  return (
    <aside
      aria-label="Annonse"
      className="w-full min-w-0 border-y border-stone-100 py-3 [&:has(ins[data-ad-status=unfilled])]:hidden"
    >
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
    </aside>
  );
}
