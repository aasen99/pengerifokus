"use client";

import { useEffect, useRef, useState } from "react";

const client = "ca-pub-3258210332401107";
const scriptId = "pengerifokus-adsense";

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
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    const onScriptError = () => setFailed(true);
    if (!script) {
      script = document.createElement("script");
      script.id = scriptId;
      script.async = true;
      script.crossOrigin = "anonymous";
      script.src =
        "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" +
        client;
      script.addEventListener("error", onScriptError, { once: true });
      document.head.appendChild(script);
    } else {
      script.addEventListener("error", onScriptError, { once: true });
    }

    try {
      if (ad.dataset.requested !== "true") {
        ad.dataset.requested = "true";
        (adsWindow.adsbygoogle ??= []).push({});
      }
    } catch {
      setFailed(true);
    }
    return () => script.removeEventListener("error", onScriptError);
  }, [enabled]);

  if (!enabled || failed) return null;

  return (
    <aside data-ad-pilot="pif-haaland"
      aria-label="Annonse"
      className="w-full min-w-0 border-y border-stone-100 py-3 [&:has(ins[data-ad-status=unfilled])]:hidden"
    >
      <style>{`[data-ad-pilot="pif-haaland"]:has(ins.adsbygoogle[data-ad-status="unfilled"]) { display: none !important; } [data-ad-pilot="pif-haaland"] ins.adsbygoogle[data-ad-status="unfilled"] { display: none !important; }`}</style>
      <p className="mb-2 text-center text-xs text-stone-500">Annonse</p>
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: "block", width: "100%", maxWidth: 970, height: 90, margin: "0 auto" }}
        data-ad-client={client}
        data-ad-slot={slot}
      />
    </aside>
  );
}
