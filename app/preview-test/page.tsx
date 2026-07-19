"use client";

// DEV/DEMO page for the instant-preview renderer (instant-preview Phase 2).
// Fetches /sky-data once for a fixed moment, then re-renders the canvas
// instantly for every presentational change — no further server calls.
// Not linked anywhere; remove or gate before it matters for SEO.

import { useEffect, useState } from "react";
import StarMapCanvas, { type SkyData, type StarMapSettings } from "@/components/customize/StarMapCanvas";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
const THEME_NAMES = ["Dark Navy", "Midnight Black", "Sepia", "Vintage", "Light", "Burgundy"];

export default function PreviewTest() {
  // Optional URL query params for reproducible captures:
  // ?lat=&lon=&date=&time=&map=zenith|fullsky&title=&loc=
  const q = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : new URLSearchParams();
  const qn = (k: string, d: number) => (q.get(k) !== null ? Number(q.get(k)) : d);
  const qs = (k: string, d: string) => q.get(k) ?? d;

  const [sky, setSky] = useState<SkyData | null>(null);
  const [fetchMs, setFetchMs] = useState<number | null>(null);
  const [status, setStatus] = useState("loading sky…");
  const [inp, setInp] = useState({ lat: qn("lat", 19.076), lon: qn("lon", 72.8777), date: qs("date", "1998-06-15"), time: qs("time", "21:00") });
  const [s, setS] = useState<StarMapSettings>({
    mapType: (qs("map", "zenith") as "zenith" | "fullsky"), theme: "Dark Navy",
    titleFont: "Playfair Display", occasionFont: "Alex Brush",   // product defaults
    starDensity: 50, starSize: 50, planetSize: 50, sunSize: 50, moonSize: 50,
    showConstellations: true, showConstellationLabels: true,
    showStarLabels: true, showPlanetNames: true, showSunLabel: true, showMoonLabel: true,
    showHorizonLabels: true, showRisingLabels: true,
    showHalo: true,
    title: qs("title", "Mumbai Night"), dedication: "Under these stars, always.",
    location: qs("loc", "Mumbai, India"), dateStr: "15th June 1998", timeStr: "9:00 PM",
  });

  useEffect(() => {
    const t0 = performance.now();
    fetch(`${API}/api/v1/sky-data`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(inp),
    }).then(r => r.json()).then(d => {
      setSky(d); setFetchMs(Math.round(performance.now() - t0));
      setStatus(`${d.stars.length} stars · fetched in`);
    }).catch(() => setStatus("failed to fetch /sky-data — is the API running?"));
  }, [inp]);

  const set = (patch: Partial<StarMapSettings>) => setS(p => ({ ...p, ...patch }));

  // keep the drawn location line in sync with the fetched moment
  const ord = (d: number) => d + (d >= 11 && d <= 13 ? "th" : ["th", "st", "nd", "rd"][d % 10] || "th");
  const [Y, M, D] = inp.date.split("-").map(Number);
  const monthName = new Date(Y, M - 1, D).toLocaleString("en-US", { month: "long" });
  const [hh, mm] = inp.time.split(":").map(Number);
  const dispSettings: StarMapSettings = {
    ...s,
    dateStr: `${ord(D)} ${monthName} ${Y}`,
    timeStr: `${((hh + 11) % 12) + 1}:${String(mm).padStart(2, "0")} ${hh < 12 ? "AM" : "PM"}`,
  };
  const lbl: React.CSSProperties = { fontSize: 12, color: "#8AAFD4", display: "block", marginBottom: 4 };
  const row: React.CSSProperties = { marginBottom: 14 };

  return (
    <div style={{ minHeight: "100vh", background: "#080E1A", color: "#fff", padding: 24, display: "flex", gap: 32, flexWrap: "wrap", fontFamily: "sans-serif" }}>
      <div style={{ flex: "0 0 460px" }}>
        <div style={{ maxWidth: 460, borderRadius: 12, overflow: "hidden", border: "1px solid rgba(255,255,255,.1)" }}>
          <StarMapCanvas sky={sky} settings={dispSettings} />
        </div>
        <p style={{ fontSize: 12, color: "#8AAFD4", marginTop: 10 }}>
          {status} {fetchMs !== null ? <b>{fetchMs} ms (one-time)</b> : null} · every control below re-renders <b>instantly</b>, no server call.
        </p>
      </div>

      <div style={{ flex: "1 1 300px", maxWidth: 420 }}>
        <h2 style={{ fontSize: 16, marginBottom: 16 }}>Instant preview — Phase 2 demo</h2>

        <div style={row}><label style={lbl}>Sky moment (re-fetches /sky-data)</label>
          <input type="date" value={inp.date} onChange={e => setInp(p => ({ ...p, date: e.target.value }))}
            style={{ padding: 6, borderRadius: 6, background: "#152642", color: "#fff", border: "1px solid rgba(255,255,255,.15)", marginRight: 8 }} />
          <input type="time" value={inp.time} onChange={e => setInp(p => ({ ...p, time: e.target.value }))}
            style={{ padding: 6, borderRadius: 6, background: "#152642", color: "#fff", border: "1px solid rgba(255,255,255,.15)" }} />
        </div>

        <div style={row}><label style={lbl}>Map style</label>
          {(["zenith", "fullsky"] as const).map(mt => (
            <button key={mt} onClick={() => set({ mapType: mt })}
              style={{ marginRight: 8, padding: "6px 12px", borderRadius: 8, cursor: "pointer",
                background: s.mapType === mt ? "#C8A96E" : "transparent", color: s.mapType === mt ? "#080E1A" : "#fff",
                border: "1px solid rgba(200,169,110,.4)" }}>
              {mt === "zenith" ? "Your Sky" : "All Stars"}</button>
          ))}
        </div>

        <div style={row}><label style={lbl}>Theme</label>
          <select value={s.theme} onChange={e => set({ theme: e.target.value })}
            style={{ padding: 6, borderRadius: 6, background: "#152642", color: "#fff", border: "1px solid rgba(255,255,255,.15)" }}>
            {THEME_NAMES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        <div style={row}><label style={lbl}>Title</label>
          <input value={s.title} onChange={e => set({ title: e.target.value })}
            style={{ width: "100%", padding: 8, borderRadius: 6, background: "#152642", color: "#fff", border: "1px solid rgba(255,255,255,.15)" }} /></div>
        <div style={row}><label style={lbl}>Dedication</label>
          <input value={s.dedication} onChange={e => set({ dedication: e.target.value })}
            style={{ width: "100%", padding: 8, borderRadius: 6, background: "#152642", color: "#fff", border: "1px solid rgba(255,255,255,.15)" }} /></div>

        {([["starDensity", "Star density"], ["starSize", "Star size"], ["sunSize", "Sun size"], ["moonSize", "Moon size"], ["planetSize", "Planet size"]] as const).map(([k, label]) => (
          <div style={row} key={k}><label style={lbl}>{label}: {s[k]}%</label>
            <input type="range" min={0} max={100} step={5} value={s[k]} onChange={e => set({ [k]: Number(e.target.value) } as any)} style={{ width: "100%" }} /></div>
        ))}

        {([["showConstellations", "Constellation lines"], ["showConstellationLabels", "Constellation labels"], ["showStarLabels", "Named stars"], ["showPlanetNames", "Planet names"], ["showHalo", "Backlit halo"]] as const).map(([k, label]) => (
          <label key={k} style={{ display: "block", marginBottom: 8, fontSize: 13, cursor: "pointer" }}>
            <input type="checkbox" checked={s[k] as boolean} onChange={e => set({ [k]: e.target.checked } as any)} /> {label}
          </label>
        ))}
      </div>
    </div>
  );
}
