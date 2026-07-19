"use client";

// Headless render harness — the page the server's headless Chrome loads to bake
// the FINAL poster (and Step-3 confirmation) from the SAME renderer as the live
// preview. One renderer everywhere = preview and product cannot diverge.
//
// Contract with the render worker (app/services/render_canvas.py):
//   1. Worker navigates to /render?<all poster params>&ppi=300
//   2. Page fetches /sky-data, draws StarMapCanvas in exact-pixel mode
//   3. On a complete draw it sets window.__RENDER_DONE__ = true (worker waits on this)
//   4. Worker screenshots the <canvas> element 1:1 (no resampling)
// Query params mirror the order fields; display strings (dateStr/timeStr) are passed
// through verbatim so the worker — not this page — owns their formatting.

import { useEffect, useState } from "react";
import StarMapCanvas, { type SkyData, type StarMapSettings } from "@/components/customize/StarMapCanvas";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

declare global {
  interface Window { __RENDER_DONE__?: boolean; __RENDER_ERROR__?: string; __RENDER_META__?: { w: number; h: number; ppi: number }; }
}

export default function RenderHarness() {
  const [sky, setSky] = useState<SkyData | null>(null);
  const [cfg, setCfg] = useState<{ settings: StarMapSettings; ppi: number } | null>(null);

  // The root layout injects the site Navbar (fixed-position → it would paint OVER
  // the canvas and leak into the element screenshot). Hide every sibling of our
  // canvas container for the lifetime of the harness.
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `nav, header, footer, [data-nav] { display: none !important; }
      nextjs-portal { display: none !important; }  /* dev-mode "N" indicator overlay */
      body { margin: 0 !important; background: #000; }`;
    document.head.appendChild(style);
    return () => { document.head.removeChild(style); };
  }, []);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const s = (k: string, d: string) => q.get(k) ?? d;
    const n = (k: string, d: number) => (q.get(k) !== null ? Number(q.get(k)) : d);
    const b = (k: string, d: boolean) => (q.get(k) !== null ? q.get(k) === "1" : d);

    const ppi = n("ppi", 300);
    const settings: StarMapSettings = {
      mapType: (s("map", "zenith") as "zenith" | "fullsky"),
      theme: s("theme", "Dark Navy"),
      bgColor: q.get("bgColor") || undefined,
      titleColor: q.get("titleColor") || undefined,
      occasionColor: q.get("occasionColor") || undefined,
      constColor: q.get("constColor") || undefined,
      titleFont: s("titleFont", "Playfair Display"),
      occasionFont: s("occasionFont", "Alex Brush"),
      starDensity: n("starDensity", 50), starSize: n("starSize", 50),
      planetSize: n("planetSize", 50), sunSize: n("sunSize", 50), moonSize: n("moonSize", 50),
      showConstellations: b("showConstellations", true),
      showConstellationLabels: b("showConstellationLabels", true),
      showStarLabels: b("showStarLabels", true),
      showPlanetNames: b("showPlanetNames", true),
      showSunLabel: b("showSunLabel", true),
      showMoonLabel: b("showMoonLabel", true),
      showHorizonLabels: b("showHorizonLabels", true),
      showRisingLabels: b("showRisingLabels", true),
      showHalo: b("showHalo", true),
      title: s("title", ""), dedication: s("dedication", ""),
      location: s("loc", ""), dateStr: s("dateStr", ""), timeStr: s("timeStr", ""),
    };
    setCfg({ settings, ppi });

    fetch(`${API}/api/v1/sky-data`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lat: n("lat", 0), lon: n("lon", 0), date: s("date", ""), time: s("time", "") }),
    }).then(r => { if (!r.ok) throw new Error(`sky-data HTTP ${r.status}`); return r.json(); })
      .then(setSky)
      .catch(e => { window.__RENDER_ERROR__ = String(e); });
  }, []);

  if (!cfg) return null;
  return (
    // No layout chrome: bare canvas on a neutral page so the element screenshot is clean.
    <div style={{ margin: 0, padding: 0 }}>
      <StarMapCanvas
        sky={sky} settings={cfg.settings} ppi={cfg.ppi} exactPixels
        onRendered={() => {
          window.__RENDER_META__ = { w: 10 * cfg.ppi, h: 14 * cfg.ppi, ppi: cfg.ppi };
          window.__RENDER_DONE__ = true;
        }}
      />
    </div>
  );
}
