"use client";
// Responsive two-column layout for Step 2
// On desktop (>900px): preview left, form right
// On mobile: form first, preview below


import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import type { MapFormData, PreviewState } from "./CustomizeFlow";
import { INITIAL_PREVIEW } from "./CustomizeFlow";
import posthog from "posthog-js";
import StarMapCanvas, { type SkyData, type StarMapSettings } from "./StarMapCanvas";

type Props = {
  data: MapFormData;
  update: (fields: Partial<MapFormData>) => void;
  preview: PreviewState;
  setPreview: React.Dispatch<React.SetStateAction<PreviewState>>;
  onBack: () => void;
  onNext: () => void;
};

const MAP_TYPES = [
  {
    id: "zenith",
    label: "Your Sky",
    description: "Stars, planets, Sun and Moon positioned exactly as they were from your location at that moment.",
    badge: null,
    hint: null,
  },
  {
    id: "fullsky",
    label: "All Stars",
    description: "The full celestial sphere — every star and constellation, day or night, exactly as they were.",
    badge: null,
    hint: null,
  },
  {
    id: "both",
    label: "Both Posters",
    description: "Get both styles now. Decide which one to print, frame, or gift after you see them.",
    badge: "Decide later",
    hint: "Not sure which style you'll prefer? Get both and choose after you see them.",
  },
];

// Themes match src/config.py THEMES exactly — same names, same order
const THEMES = [
  { id: "Dark Navy",      bg: "#0B1426", stars: "#FFFFFF",  lines: "#C8C3C0",
    thumb: "/themes/dark-navy.png",      thumbF: "/themes/dark-navy-fullsky.png" },
  { id: "Midnight Black", bg: "#000000", stars: "#FFFFFF",  lines: "#CC8866",
    thumb: "/themes/midnight-black.png", thumbF: "/themes/midnight-black-fullsky.png" },
  { id: "Sepia",          bg: "#2C1810", stars: "#FFE4C4",  lines: "#D4956A",
    thumb: "/themes/sepia.png",          thumbF: "/themes/sepia-fullsky.png" },
  { id: "Vintage",        bg: "#1A1A2E", stars: "#FFD700",  lines: "#B8860B",
    thumb: "/themes/vintage.png",        thumbF: "/themes/vintage-fullsky.png" },
  { id: "Light",          bg: "#F5F0E8", stars: "#2C2C2C",  lines: "#8B6914",
    thumb: "/themes/light.png",          thumbF: "/themes/light-fullsky.png" },
  { id: "Burgundy",       bg: "#1A0008", stars: "#FFE8EE",  lines: "#C2185B",
    thumb: "/themes/burgundy.png",       thumbF: "/themes/burgundy-fullsky.png" },
];

// Theme default colors for Tier 2 color pickers — mirrors src/config.py THEMES
// Dedication ("occasion") defaults to the SAME colour as the title for a
// unified look — must mirror src/config.py THEME OCCASION colours. Users can
// still override the dedication colour via the Tier-2 picker.
const THEME_COLORS: Record<string, { title: string; occasion: string; constellation: string; bg: string }> = {
  "Dark Navy":      { title: "#C8A96E", occasion: "#C8A96E", constellation: "#C8C3C0", bg: "#0B1426" },
  "Midnight Black": { title: "#AAAAAA", occasion: "#AAAAAA", constellation: "#CC8866", bg: "#000000" },
  "Sepia":          { title: "#D4956A", occasion: "#D4956A", constellation: "#D4956A", bg: "#2C1810" },
  "Vintage":        { title: "#FFD700", occasion: "#FFD700", constellation: "#B8860B", bg: "#1A1A2E" },
  "Light":          { title: "#2C1810", occasion: "#2C1810", constellation: "#8B6914", bg: "#F5F0E8" },
  "Burgundy":       { title: "#F48FB1", occasion: "#F48FB1", constellation: "#C2185B", bg: "#1A0008" },
};

const TITLE_FONTS = [
  { id: "Playfair Display", label: "Playfair" },
  { id: "Cinzel",           label: "Cinzel" },
  { id: "Dancing Script",   label: "Dancing Script" },
  { id: "Raleway",          label: "Raleway" },
  { id: "Montserrat",       label: "Montserrat" },
];

const OCCASION_FONTS = [
  { id: "Alex Brush",     label: "Alex Brush" },
  { id: "Dancing Script", label: "Dancing Script" },
  { id: "Great Vibes",    label: "Great Vibes" },
  { id: "Pacifico",       label: "Pacifico" },
  { id: "Montserrat",     label: "Montserrat" },
];

const LOCATION_FORMATS = [
  "City only",
  "City, Country",
  "City, State, Country",
  "Coordinates",
];

const HANDPICKED: Record<string, string[]> = {
  Birthday:    ["The Night a New Star Was Born", "The Universe Celebrated You", "A Sky Full of Wishes", "The Night the World Got Better"],
  Anniversary: ["Under the Same Stars, Forever", "The Night We Became We", "A Sky Witnessed Our Love", "The Stars That Saw It All"],
  Wedding:     ["When Two Skies Became One", "The Night Forever Began", "Married Under These Stars", "The Universe Said Yes"],
  "First Date":["The Night That Changed Everything", "When the Stars Aligned", "The Sky the Night We Met", "An Accidental Universe"],
  "Baby Birth":["A New Star in Our Universe", "The Night Our World Changed", "Welcome to the Stars", "The Sky You Were Born Under"],
  Custom:      ["The Night That Mattered", "A Sky Worth Remembering", "The Universe When A New Dream Went Live", "The Universe Remembers"],
};

const labelStyle: React.CSSProperties = {
  display: "block", fontSize: "12px", fontWeight: 700,
  color: "rgba(138,175,212,0.7)", letterSpacing: "1.5px",
  textTransform: "uppercase", marginBottom: "12px",
};

const inputStyle: React.CSSProperties = {
  width: "100%", padding: "13px 16px",
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: "10px", color: "white", fontSize: "15px",
  outline: "none", transition: "border-color 0.2s", boxSizing: "border-box",
};

const selectStyle: React.CSSProperties = {
  ...inputStyle, cursor: "pointer",
  appearance: "none", WebkitAppearance: "none",
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%238AAFD4' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
  backgroundRepeat: "no-repeat", backgroundPosition: "right 14px center", paddingRight: "36px",
};

function ExpandSection({ title, subtitle, children }: {
  title: string; subtitle: string; children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderRadius: "12px", border: "1px solid rgba(255,255,255,0.07)", overflow: "hidden" }}>
      <button onClick={() => setOpen(o => !o)}
        style={{
          width: "100%", padding: "16px 18px", background: open ? "rgba(200,169,110,0.06)" : "rgba(255,255,255,0.03)",
          border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between",
          transition: "background 0.2s",
        }}
      >
        <div style={{ textAlign: "left" }}>
          <p style={{ fontSize: "14px", fontWeight: 600, color: open ? "#C8A96E" : "rgba(255,255,255,0.8)", margin: 0 }}>{title}</p>
          <p style={{ fontSize: "12px", color: "rgba(138,175,212,0.45)", margin: "2px 0 0", lineHeight: 1.4 }}>{subtitle}</p>
        </div>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }}
          style={{ color: "rgba(138,175,212,0.5)", fontSize: "14px", flexShrink: 0, marginLeft: "12px" }}>▾</motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: "easeInOut" }}
            style={{ overflow: "hidden" }}>
            <div style={{ padding: "20px 18px 24px", display: "flex", flexDirection: "column", gap: "20px" }}>
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ColorPicker({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.7)" }}>{label}</span>
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <span style={{ fontSize: "12px", color: "rgba(138,175,212,0.5)", fontFamily: "monospace" }}>{value}</span>
        <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: value, border: "2px solid rgba(255,255,255,0.15)", overflow: "hidden", cursor: "pointer", flexShrink: 0 }}>
          <input type="color" value={value} onChange={e => onChange(e.target.value)}
            style={{ width: "200%", height: "200%", transform: "translate(-25%,-25%)", cursor: "pointer", border: "none", padding: 0, background: "none" }} />
        </div>
      </div>
    </div>
  );
}

function SliderField({ label, value, min, max, step, onChange, formatLabel }: {
  label: string; value: number; min: number; max: number; step: number;
  onChange: (v: number) => void; formatLabel?: (v: number) => string;
}) {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
        <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.7)" }}>{label}</span>
        <span style={{ fontSize: "12px", color: "#C8A96E", fontWeight: 600 }}>{formatLabel ? formatLabel(value) : value}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={e => onChange(Number(e.target.value))}
        style={{ width: "100%", accentColor: "#C8A96E", cursor: "pointer" }} />
    </div>
  );
}

function Toggle({ label, value, onChange, note }: { label: string; value: boolean; onChange: (v: boolean) => void; note?: string }) {
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.7)" }}>{label}</span>
        <button onClick={() => onChange(!value)}
          style={{
            width: "44px", height: "24px", borderRadius: "12px", border: "none",
            background: value ? "#C8A96E" : "rgba(255,255,255,0.12)",
            cursor: "pointer", position: "relative", transition: "background 0.25s", flexShrink: 0,
          }}>
          <div style={{
            position: "absolute", top: "3px", left: value ? "23px" : "3px",
            width: "18px", height: "18px", borderRadius: "50%",
            background: "white", transition: "left 0.25s", boxShadow: "0 1px 3px rgba(0,0,0,0.3)",
          }} />
        </button>
      </div>
      {note && <p style={{ fontSize: "11px", color: "rgba(138,175,212,0.4)", margin: "4px 0 0", lineHeight: 1.4 }}>{note}</p>}
    </div>
  );
}

// ── Theme tiles — flat colour rectangles, name set in the theme's title colour ──
function ThemeTiles({ suffix, data, update }: {
  suffix: string; data: MapFormData; update: (f: Partial<MapFormData>) => void;
}) {
  const themeKey = `theme_${suffix}` as any;
  const theme = (data as any)[themeKey] || data.theme || "Dark Navy";
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
      {THEMES.map(t => {
        const tc = THEME_COLORS[t.id] || THEME_COLORS["Dark Navy"];
        const sel = theme === t.id;
        return (
          <button key={t.id}
            onClick={() => {
              posthog.capture("theme_selected", { theme: t.id });
              update({
                [themeKey]: t.id,
                // Clear custom colors so new theme defaults take effect
                [`titleColor_${suffix}`]: undefined,
                [`occasionColor_${suffix}`]: undefined,
                [`constColor_${suffix}`]: undefined,
                [`bgColor_${suffix}`]: undefined,
              } as any);
            }}
            style={{
              padding: "18px 6px", borderRadius: "10px", cursor: "pointer",
              background: t.bg, position: "relative", transition: "all 0.2s",
              border: sel ? "2px solid #C8A96E" : "1.5px solid rgba(255,255,255,0.12)",
              boxShadow: sel ? "0 0 12px rgba(200,169,110,0.25)" : "none",
            }}>
            <span style={{
              fontSize: "12px", fontWeight: 700, color: tc.title,
              letterSpacing: "0.3px", lineHeight: 1.2, display: "block",
            }}>{t.id}</span>
            {sel && (
              <div style={{
                position: "absolute", top: "5px", right: "5px",
                width: "15px", height: "15px", borderRadius: "50%",
                background: "#C8A96E", display: "flex", alignItems: "center",
                justifyContent: "center", fontSize: "9px", color: "#080E1A", fontWeight: 800,
              }}>✓</div>
            )}
          </button>
        );
      })}
    </div>
  );
}

// ── Tier 1 per-map panel ─────────────────────────────────────
function Tier1Panel({ suffix, data, update, titles, occasion }: {
  suffix: string;
  data: MapFormData;
  update: (f: Partial<MapFormData>) => void;
  titles: string[];
  occasion: string;
}) {
  const themeKey       = `theme_${suffix}`       as any;
  const titleOptKey    = `titleOption_${suffix}`  as any;
  const customTitleKey = `customTitle_${suffix}`  as any;
  const wishingKey     = `wishingText_${suffix}`  as any;

  const theme       = (data as any)[themeKey]       || data.theme       || "Dark Navy";
  const titleOption = (data as any)[titleOptKey]    || data.titleOption  || "AI";
  const customTitle = (data as any)[customTitleKey] ?? data.customTitle  ?? "";
  const wishingText = (data as any)[wishingKey]     ?? data.wishingText  ?? "";

  // Debounced dedication tracking (avoid per-keystroke spam).
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const latestMessageRef = useRef<string>(wishingText || "");

  return (
    <>
      {/* Color theme — flat tiles, live canvas preview shows the result instantly */}
      <div>
        <label style={labelStyle}>Color theme</label>
        <ThemeTiles suffix={suffix} data={data} update={update} />
      </div>

      {/* Poster title */}
      <div>
        <label style={labelStyle}>Poster title</label>
        <div style={{ display: "flex", gap: "8px", marginBottom: "14px" }}>
          {[
            { id: "AI",         label: "AI magic ✨" },
            { id: "handpicked", label: "Handpicked" },
            { id: "custom",     label: "Write my own" },
          ].map(opt => (
            <button key={opt.id} onClick={() => update({ [titleOptKey]: opt.id } as any)}
              style={{
                flex: 1, padding: "10px 6px", borderRadius: "10px", cursor: "pointer",
                fontSize: "13px", fontWeight: 600, transition: "all 0.2s", border: "none",
                background: titleOption === opt.id ? "rgba(200,169,110,0.15)" : "rgba(255,255,255,0.04)",
                color: titleOption === opt.id ? "#C8A96E" : "rgba(255,255,255,0.45)",
                outline: titleOption === opt.id ? "1px solid rgba(200,169,110,0.5)" : "1px solid rgba(255,255,255,0.07)",
              }}>{opt.label}</button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {titleOption === "AI" && (
            <motion.div key="ai" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>
              <div style={{ padding: "14px 16px", borderRadius: "10px", background: "rgba(200,169,110,0.06)", border: "1px solid rgba(200,169,110,0.15)" }}>
                <p style={{ fontSize: "14px", color: "rgba(138,175,212,0.7)", margin: 0, lineHeight: 1.6 }}>
                  We'll write a poetic, personalised title for your{" "}
                  <span style={{ color: "#C8A96E" }}>{occasion.toLowerCase()}</span> poster — it appears on the preview instantly. Want another? Tap ✨ New AI title.
                </p>
              </div>
            </motion.div>
          )}
          {titleOption === "handpicked" && (
            <motion.div key="handpicked" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}
              style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {titles.map(t => (
                <button key={t} onClick={() => update({ [customTitleKey]: t } as any)}
                  style={{
                    padding: "12px 16px", borderRadius: "10px", cursor: "pointer",
                    textAlign: "left", fontSize: "14px", transition: "all 0.2s", border: "none",
                    fontFamily: "var(--font-playfair), Georgia, serif",
                    background: customTitle === t ? "rgba(200,169,110,0.1)" : "rgba(255,255,255,0.03)",
                    color: customTitle === t ? "#C8A96E" : "rgba(255,255,255,0.75)",
                    outline: customTitle === t ? "1px solid rgba(200,169,110,0.5)" : "1px solid rgba(255,255,255,0.07)",
                  }}>{t}</button>
              ))}
            </motion.div>
          )}
          {titleOption === "custom" && (
            <motion.div key="custom" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>
              <input style={inputStyle} placeholder='"The Night Everything Changed"'
                value={customTitle} onChange={e => update({ [customTitleKey]: e.target.value } as any)}
                onFocus={e => (e.target.style.borderColor = "rgba(200,169,110,0.6)")}
                onBlur={e  => (e.target.style.borderColor = "rgba(255,255,255,0.1)")} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Dedication line */}
      <div>
        <label style={labelStyle}>
          Dedication line
          <span style={{ fontWeight: 400, letterSpacing: 0, textTransform: "none", marginLeft: "8px", color: "rgba(138,175,212,0.4)", fontSize: "11px" }}>optional</span>
        </label>
        <input
          style={inputStyle}
          placeholder='e.g. "Happy Birthday!" — AI writes one if blank'
          value={wishingText}
          onChange={e => {
            const next = e.target.value;
            latestMessageRef.current = next;
            update({ [wishingKey]: next } as any);

            const completedKey = "uts_ph_message_completed_any";
            if (!next.trim()) {
              if (debounceRef.current) clearTimeout(debounceRef.current);
              return;
            }

            if (debounceRef.current) clearTimeout(debounceRef.current);
            debounceRef.current = setTimeout(() => {
              try {
                if (sessionStorage.getItem(completedKey) === "true") return;
                const latest = latestMessageRef.current;
                if (!latest.trim()) return;
                sessionStorage.setItem(completedKey, "true");
                posthog.capture("message_completed", { length: latest.length });
              } catch {}
            }, 800);
          }}
          onFocus={e => (e.target.style.borderColor = "rgba(200,169,110,0.6)")}
          onBlur={e  => (e.target.style.borderColor = "rgba(255,255,255,0.1)")} />
      </div>
    </>
  );
}

// The actual customization panel — reused for both maps in "both" mode
function CustomizationPanel({
  suffix, data, update, showFullSkyOptions,
}: {
  suffix: string;
  data: MapFormData;
  update: (f: Partial<MapFormData>) => void;
  showFullSkyOptions: boolean;
}) {
  // Get current theme for this map to show correct default colors
  const themeKey = `theme_${suffix}` as any;
  const currentTheme = (data as any)[themeKey] || data.theme || "Dark Navy";
  const tc = THEME_COLORS[currentTheme] || THEME_COLORS["Dark Navy"];

  const bgKey          = `bgColor_${suffix}`         as any;
  const titleColorKey  = `titleColor_${suffix}`       as any;
  const occasionColorKey = `occasionColor_${suffix}`  as any;
  const constColorKey  = `constColor_${suffix}`       as any;
  const titleFontKey   = `titleFont_${suffix}`        as any;
  const occFontKey     = `occasionFont_${suffix}`     as any;
  const starDensityKey = `starDensity_${suffix}`      as any;
  const showConstKey   = `showConstellations_${suffix}` as any;
  const showHaloKey    = `showHalo_${suffix}`           as any;
  const showConstLabelsKey = `showConstellationLabels_${suffix}` as any;
  const starSizeKey    = `starSize_${suffix}`         as any;
  const planetSizeKey  = `planetSize_${suffix}`       as any;
  const sunSizeKey     = `sunSize_${suffix}`          as any;
  const moonSizeKey    = `moonSize_${suffix}`         as any;
  const showStarLabelsKey = `showStarLabels_${suffix}` as any;
  const showPlanetNamesKey = `showPlanetNames_${suffix}` as any;
  const horizonKey     = `showHorizonLabels_${suffix}` as any;
  const risingKey      = `showRisingLabels_${suffix}` as any;
  const sunLabelKey    = `showSunLabel_${suffix}`     as any;
  const moonLabelKey   = `showMoonLabel_${suffix}`    as any;
  const locationFmtKey = `locationFormat_${suffix}`   as any;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

      {/* Tier 2 */}
      <ExpandSection title="Personalise further" subtitle="Fonts, colors, star density, constellation lines">

        <div>
          <label style={{ ...labelStyle, marginBottom: "8px" }}>Title font</label>
          <select style={selectStyle} value={(data as any)[titleFontKey] || "Playfair Display"}
            onChange={e => update({ [titleFontKey]: e.target.value } as any)}
            onFocus={e => (e.target.style.borderColor = "rgba(200,169,110,0.6)")}
            onBlur={e  => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}>
            {TITLE_FONTS.map(f => <option key={f.id} value={f.id} style={{ background: "#1B2D4F" }}>{f.label}</option>)}
          </select>
        </div>

        <div>
          <label style={{ ...labelStyle, marginBottom: "8px" }}>Dedication font</label>
          <select style={selectStyle} value={(data as any)[occFontKey] || "Alex Brush"}
            onChange={e => update({ [occFontKey]: e.target.value } as any)}
            onFocus={e => (e.target.style.borderColor = "rgba(200,169,110,0.6)")}
            onBlur={e  => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}>
            {OCCASION_FONTS.map(f => <option key={f.id} value={f.id} style={{ background: "#1B2D4F" }}>{f.label}</option>)}
          </select>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <ColorPicker label="Background color" value={(data as any)[bgKey] || tc.bg} onChange={v => update({ [bgKey]: v } as any)} />
          <ColorPicker label="Title color" value={(data as any)[titleColorKey] || tc.title} onChange={v => update({ [titleColorKey]: v } as any)} />
          <ColorPicker label="Dedication color" value={(data as any)[occasionColorKey] || tc.occasion} onChange={v => update({ [occasionColorKey]: v } as any)} />
          <ColorPicker label="Constellation line color" value={(data as any)[constColorKey] || tc.constellation} onChange={v => update({ [constColorKey]: v } as any)} />
        </div>

        <SliderField label="Star density" value={(data as any)[starDensityKey] ?? 50}
          min={0} max={100} step={5} onChange={v => update({ [starDensityKey]: v } as any)} formatLabel={v => v + "%"} />

        <Toggle label="Constellation lines" value={(data as any)[showConstKey] ?? true} onChange={v => update({ [showConstKey]: v } as any)} />
        <Toggle label="Constellation labels" value={(data as any)[showConstLabelsKey] ?? true} onChange={v => update({ [showConstLabelsKey]: v } as any)} />
        <Toggle label="Backlit halo" value={(data as any)[showHaloKey] ?? true} onChange={v => update({ [showHaloKey]: v } as any)}
          note="Soft glow behind the sky" />

        <div>
          <label style={{ ...labelStyle, marginBottom: "8px" }}>Location format</label>
          <select style={selectStyle} value={(data as any)[locationFmtKey] || "City, State, Country"}
            onChange={e => update({ [locationFmtKey]: e.target.value } as any)}
            onFocus={e => (e.target.style.borderColor = "rgba(200,169,110,0.6)")}
            onBlur={e  => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}>
            {LOCATION_FORMATS.map(f => <option key={f} value={f} style={{ background: "#1B2D4F" }}>{f}</option>)}
          </select>
        </div>

      </ExpandSection>

      {/* Tier 3 */}
      <ExpandSection title="🔭 For the truly obsessed" subtitle="We already picked the best settings — but we respect your curiosity">

        <p style={{
          fontSize: "13px", color: "rgba(138,175,212,0.5)", lineHeight: 1.6,
          padding: "10px 14px", background: "rgba(200,169,110,0.04)",
          borderRadius: "8px", border: "1px solid rgba(200,169,110,0.1)", margin: 0,
        }}>
          Honestly? Our defaults look better than anything you'll tweak here.
          But since you opened this — you've earned it. 🏆
        </p>

        <SliderField label="Star size" value={(data as any)[starSizeKey] ?? 50}
          min={0} max={100} step={5} onChange={v => update({ [starSizeKey]: v } as any)} formatLabel={v => v + "%"} />
        <SliderField label="Planet size" value={(data as any)[planetSizeKey] ?? 50}
          min={0} max={100} step={5} onChange={v => update({ [planetSizeKey]: v } as any)} formatLabel={v => v + "%"} />
        <SliderField label="Sun size" value={(data as any)[sunSizeKey] ?? 50}
          min={0} max={100} step={5} onChange={v => update({ [sunSizeKey]: v } as any)} formatLabel={v => v + "%"} />
        <SliderField label="Moon size" value={(data as any)[moonSizeKey] ?? 50}
          min={0} max={100} step={5} onChange={v => update({ [moonSizeKey]: v } as any)} formatLabel={v => v + "%"} />

        <div style={{ height: "1px", background: "rgba(255,255,255,0.06)" }} />

        <Toggle label="Named star labels" value={(data as any)[showStarLabelsKey] ?? true} onChange={v => update({ [showStarLabelsKey]: v } as any)} />
        <Toggle label="Planet names" value={(data as any)[showPlanetNamesKey] ?? true} onChange={v => update({ [showPlanetNamesKey]: v } as any)} />
        <Toggle label="Sun label" value={(data as any)[sunLabelKey] ?? true} onChange={v => update({ [sunLabelKey]: v } as any)} />
        <Toggle label="Moon label" value={(data as any)[moonLabelKey] ?? true} onChange={v => update({ [moonLabelKey]: v } as any)} />

        {showFullSkyOptions && (
          <>
            <div style={{ height: "1px", background: "rgba(255,255,255,0.06)" }} />
            {/* Use the customer-facing plan name ("All Stars"), not the internal
                `fullsky` key — the plan is never called "Full Sky" in the UI. */}
            <p style={{ fontSize: "11px", color: "rgba(200,169,110,0.5)", margin: 0, letterSpacing: "0.5px", fontWeight: 600, textTransform: "uppercase" }}>
              All Stars only
            </p>
            <Toggle label="Horizon labels" value={(data as any)[horizonKey] ?? true} onChange={v => update({ [horizonKey]: v } as any)}
              note="Shows N/S/E/W labels around the horizon ellipse" />
            <Toggle label="Rising & setting labels" value={(data as any)[risingKey] ?? true} onChange={v => update({ [risingKey]: v } as any)}
              note="Labels for stars rising and setting on the horizon" />
          </>
        )}

      </ExpandSection>
      <a href="https://ig.me/m/underthesestars.in" target="_blank" rel="noopener noreferrer"
        style={{ display:"inline-flex", alignItems:"center", gap:"6px",
                  color:"#C8A96E", fontSize:"13px", textDecoration:"none" }}>
        Questions? DM us on Instagram →
      </a>
    </div>
  );
}

// ── Mobile detection (component-level so only ONE canvas mounts) ──
function useIsMobile(breakpoint = 900): boolean {
  const [mobile, setMobile] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.matchMedia(`(max-width: ${breakpoint - 1}px)`).matches : false);
  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
    const fn = (e: MediaQueryListEvent) => setMobile(e.matches);
    mq.addEventListener("change", fn);
    return () => mq.removeEventListener("change", fn);
  }, [breakpoint]);
  return mobile;
}

// ── Mobile editor — photo-editor pattern: pinned preview, square tool strip,
// compact control panel below. The poster never leaves the screen while editing.
type ToolId = "style" | "theme" | "title" | "message" | "stars" | "more";
const TOOLS: { id: ToolId; icon: string; label: string }[] = [
  { id: "style",   icon: "🗺️", label: "Style" },
  { id: "theme",   icon: "🎨", label: "Theme" },
  { id: "title",   icon: "✏️", label: "Title" },
  { id: "message", icon: "💌", label: "Message" },
  { id: "stars",   icon: "✨", label: "Stars" },
  { id: "more",    icon: "⚙️", label: "More" },
];

function MobileEditor({
  data, update, sky, skyError, liveSettings, onRendered, activeMap, setMapTab,
  generateAiTitle, titleLoading, error, canProceed, onBack, onNext, onReset, titles, occasion,
}: {
  data: MapFormData;
  update: (f: Partial<MapFormData>) => void;
  sky: SkyData | null;
  skyError: string;
  liveSettings: StarMapSettings;
  onRendered: () => void;
  activeMap: "zenith" | "fullsky";
  setMapTab: (m: "zenith" | "fullsky") => void;
  generateAiTitle: (m: "zenith" | "fullsky") => void;
  titleLoading: Record<string, boolean>;
  error: string;
  canProceed: boolean;
  onBack: () => void;
  onNext: () => void;
  onReset: () => void;
  titles: string[];
  occasion: string;
}) {
  const [tool, setTool] = useState<ToolId>("theme");
  const suffix = activeMap;
  const g = (key: string) => {
    const s = (data as any)[`${key}_${suffix}`];
    return s !== undefined ? s : (data as any)[key];
  };
  const k = (key: string) => `${key}_${suffix}` as any;
  const tc = THEME_COLORS[g("theme") || "Dark Navy"] || THEME_COLORS["Dark Navy"];
  const titleOption = g("titleOption") || "AI";
  const chip = (sel: boolean): React.CSSProperties => ({
    padding: "8px 12px", borderRadius: "9px", cursor: "pointer", border: "none",
    fontSize: "13px", fontWeight: 600, transition: "all 0.2s", whiteSpace: "nowrap",
    background: sel ? "rgba(200,169,110,0.15)" : "rgba(255,255,255,0.05)",
    color: sel ? "#C8A96E" : "rgba(255,255,255,0.55)",
    outline: sel ? "1px solid rgba(200,169,110,0.5)" : "1px solid rgba(255,255,255,0.08)",
  });

  return (
    <div>
      {/* ── Pinned zone: map switch + preview + tool strip ── */}
      <div className="med-top">
        {/* Map identifier — two switchable chips in "both", one static chip when a
            single plan is selected (keeps the preview's header consistent). */}
        <div style={{ display: "flex", gap: "6px", justifyContent: "center", marginBottom: "8px" }}>
          {(data.mapType === "both" ? (["zenith", "fullsky"] as const) : [activeMap]).map(m => {
            const sel = activeMap === m;
            const interactive = data.mapType === "both";
            return (
              <button key={m} onClick={interactive ? () => setMapTab(m) : undefined}
                style={{
                  padding: "7px 16px", borderRadius: "18px", border: "none",
                  cursor: interactive ? "pointer" : "default",
                  fontSize: "12px", fontWeight: 700, transition: "all 0.2s",
                  background: sel ? "#C8A96E" : "rgba(255,255,255,0.07)",
                  color: sel ? "#080E1A" : "rgba(255,255,255,0.6)",
                }}>
                {m === "zenith" ? "🔭 Your Sky" : "🌌 All Stars"}
              </button>
            );
          })}
        </div>
        <div className="ph-no-capture" style={{ display: "flex", justifyContent: "center" }}>
          <div style={{
            position: "relative", height: "42vh", aspectRatio: "10/14",
            borderRadius: "12px", overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.12)", background: "#0C1624",
          }}>
            <StarMapCanvas sky={sky} settings={liveSettings} onRendered={onRendered}
              className="med-canvas" />
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
              <span style={{
                transform: "rotate(-30deg)", fontSize: "11px", fontWeight: 700,
                color: "rgba(255,255,255,0.13)", letterSpacing: "4px", textTransform: "uppercase", whiteSpace: "nowrap",
              }}>PREVIEW</span>
            </div>
            {!sky && !skyError && (
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <p style={{ fontSize: "12px", color: "rgba(138,175,212,0.5)" }}>Computing your sky…</p>
              </div>
            )}
            {skyError && (
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", padding: "18px" }}>
                <p style={{ fontSize: "12px", color: "#F87171", textAlign: "center", lineHeight: 1.5 }}>{skyError}</p>
              </div>
            )}
          </div>
        </div>
        {/* Tool strip */}
        <div style={{ display: "flex", justifyContent: "space-between", gap: "6px", marginTop: "10px" }}>
          {TOOLS.map(t => (
            <button key={t.id} onClick={() => setTool(t.id)}
              style={{
                flex: 1, padding: "8px 2px 6px", borderRadius: "10px", border: "none", cursor: "pointer",
                display: "flex", flexDirection: "column", alignItems: "center", gap: "2px",
                transition: "all 0.2s",
                background: tool === t.id ? "rgba(200,169,110,0.15)" : "rgba(255,255,255,0.04)",
                outline: tool === t.id ? "1px solid rgba(200,169,110,0.5)" : "1px solid rgba(255,255,255,0.06)",
              }}>
              <span style={{ fontSize: "17px", lineHeight: 1 }}>{t.icon}</span>
              <span style={{
                fontSize: "9px", fontWeight: 700, letterSpacing: "0.3px",
                color: tool === t.id ? "#C8A96E" : "rgba(255,255,255,0.5)",
              }}>{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ── Active tool panel ── */}
      <div style={{ padding: "16px 2px 8px", display: "flex", flexDirection: "column", gap: "18px", minHeight: "180px" }}>
        {error && (
          <p style={{ fontSize: "12px", color: "#F87171", padding: "8px 12px", background: "rgba(248,113,113,0.08)", borderRadius: "8px", margin: 0 }}>{error}</p>
        )}

        {tool === "style" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {MAP_TYPES.map(m => (
              <button key={m.id} onClick={() => update({ mapType: m.id as any })}
                style={{
                  display: "flex", alignItems: "center", gap: "12px", padding: "12px 14px",
                  borderRadius: "10px", cursor: "pointer", textAlign: "left", border: "none",
                  background: data.mapType === m.id ? "rgba(200,169,110,0.1)" : "rgba(255,255,255,0.03)",
                  outline: data.mapType === m.id ? "1px solid rgba(200,169,110,0.6)" : "1px solid rgba(255,255,255,0.08)",
                }}>
                <span style={{ fontSize: "14px", fontWeight: 600, color: data.mapType === m.id ? "#C8A96E" : "white", flex: 1 }}>
                  {m.label}
                </span>
                <span style={{ fontSize: "11px", color: "rgba(138,175,212,0.5)" }}>{m.badge || ""}</span>
              </button>
            ))}
            <p style={{ fontSize: "11px", color: "rgba(138,175,212,0.45)", margin: "4px 0 0", lineHeight: 1.5 }}>
              {MAP_TYPES.find(m => m.id === data.mapType)?.description}
            </p>
          </div>
        )}

        {tool === "theme" && (
          <>
            <ThemeTiles suffix={suffix} data={data} update={update} />
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <ColorPicker label="Background" value={g("bgColor") || tc.bg} onChange={v => update({ [k("bgColor")]: v } as any)} />
              <ColorPicker label="Title color" value={g("titleColor") || tc.title} onChange={v => update({ [k("titleColor")]: v } as any)} />
              <ColorPicker label="Dedication color" value={g("occasionColor") || tc.occasion} onChange={v => update({ [k("occasionColor")]: v } as any)} />
              <ColorPicker label="Constellation lines" value={g("constColor") || tc.constellation} onChange={v => update({ [k("constColor")]: v } as any)} />
            </div>
          </>
        )}

        {tool === "title" && (
          <>
            <div style={{ display: "flex", gap: "6px" }}>
              {[{ id: "AI", label: "AI ✨" }, { id: "handpicked", label: "Handpicked" }, { id: "custom", label: "My own" }].map(o => (
                <button key={o.id} onClick={() => update({ [k("titleOption")]: o.id } as any)} style={{ ...chip(titleOption === o.id), flex: 1 }}>
                  {o.label}
                </button>
              ))}
            </div>
            {titleOption === "AI" && (
              <button onClick={() => generateAiTitle(activeMap)} disabled={!!titleLoading[activeMap]}
                style={{
                  padding: "12px", borderRadius: "10px", border: "1px solid rgba(200,169,110,0.35)",
                  background: "rgba(200,169,110,0.08)", cursor: titleLoading[activeMap] ? "wait" : "pointer",
                  color: "#C8A96E", fontSize: "14px", fontWeight: 600,
                }}>
                {titleLoading[activeMap] ? "Writing your title…" : `✨ New AI title for your ${occasion.toLowerCase()}`}
              </button>
            )}
            {titleOption === "handpicked" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                {titles.map(t => (
                  <button key={t} onClick={() => update({ [k("customTitle")]: t } as any)}
                    style={{
                      padding: "10px 14px", borderRadius: "9px", cursor: "pointer", textAlign: "left",
                      fontSize: "13px", border: "none", fontFamily: "var(--font-playfair), Georgia, serif",
                      background: g("customTitle") === t ? "rgba(200,169,110,0.1)" : "rgba(255,255,255,0.03)",
                      color: g("customTitle") === t ? "#C8A96E" : "rgba(255,255,255,0.75)",
                      outline: g("customTitle") === t ? "1px solid rgba(200,169,110,0.5)" : "1px solid rgba(255,255,255,0.07)",
                    }}>{t}</button>
                ))}
              </div>
            )}
            {titleOption === "custom" && (
              <input style={inputStyle} placeholder='"The Night Everything Changed"'
                value={g("customTitle") || ""} onChange={e => update({ [k("customTitle")]: e.target.value } as any)} />
            )}
            <div>
              <label style={{ ...labelStyle, marginBottom: "8px" }}>Title font</label>
              <div style={{ display: "flex", gap: "6px", overflowX: "auto", paddingBottom: "4px" }}>
                {TITLE_FONTS.map(f => (
                  <button key={f.id} onClick={() => update({ [k("titleFont")]: f.id } as any)}
                    style={{ ...chip((g("titleFont") || "Playfair Display") === f.id), fontFamily: `'${f.id}', serif`, fontSize: "14px" }}>
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {tool === "message" && (
          <>
            <div>
              <label style={{ ...labelStyle, marginBottom: "8px" }}>
                Dedication line <span style={{ fontWeight: 400, textTransform: "none", letterSpacing: 0, fontSize: "11px", color: "rgba(138,175,212,0.4)" }}>optional</span>
              </label>
              <input style={inputStyle} placeholder='e.g. "Happy Birthday!" — AI writes one if blank'
                value={g("wishingText") || ""} onChange={e => update({ [k("wishingText")]: e.target.value } as any)} />
            </div>
            <div>
              <label style={{ ...labelStyle, marginBottom: "8px" }}>Dedication font</label>
              <div style={{ display: "flex", gap: "6px", overflowX: "auto", paddingBottom: "4px" }}>
                {OCCASION_FONTS.map(f => (
                  <button key={f.id} onClick={() => update({ [k("occasionFont")]: f.id } as any)}
                    style={{ ...chip((g("occasionFont") || "Alex Brush") === f.id), fontFamily: `'${f.id}', cursive`, fontSize: "16px" }}>
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {tool === "stars" && (
          <>
            <SliderField label="Star density" value={g("starDensity") ?? 50} min={0} max={100} step={5}
              onChange={v => update({ [k("starDensity")]: v } as any)} formatLabel={v => v + "%"} />
            <SliderField label="Star size" value={g("starSize") ?? 50} min={0} max={100} step={5}
              onChange={v => update({ [k("starSize")]: v } as any)} formatLabel={v => v + "%"} />
            <Toggle label="Constellation lines" value={g("showConstellations") ?? true} onChange={v => update({ [k("showConstellations")]: v } as any)} />
            <Toggle label="Constellation labels" value={g("showConstellationLabels") ?? true} onChange={v => update({ [k("showConstellationLabels")]: v } as any)} />
            <Toggle label="Named star labels" value={g("showStarLabels") ?? true} onChange={v => update({ [k("showStarLabels")]: v } as any)} />
            <Toggle label="Backlit halo" value={g("showHalo") ?? true} onChange={v => update({ [k("showHalo")]: v } as any)} />
          </>
        )}

        {tool === "more" && (
          <>
            <SliderField label="Sun size" value={g("sunSize") ?? 50} min={0} max={100} step={5}
              onChange={v => update({ [k("sunSize")]: v } as any)} formatLabel={v => v + "%"} />
            <SliderField label="Moon size" value={g("moonSize") ?? 50} min={0} max={100} step={5}
              onChange={v => update({ [k("moonSize")]: v } as any)} formatLabel={v => v + "%"} />
            <SliderField label="Planet size" value={g("planetSize") ?? 50} min={0} max={100} step={5}
              onChange={v => update({ [k("planetSize")]: v } as any)} formatLabel={v => v + "%"} />
            <Toggle label="Planet names" value={g("showPlanetNames") ?? true} onChange={v => update({ [k("showPlanetNames")]: v } as any)} />
            <Toggle label="Sun label" value={g("showSunLabel") ?? true} onChange={v => update({ [k("showSunLabel")]: v } as any)} />
            <Toggle label="Moon label" value={g("showMoonLabel") ?? true} onChange={v => update({ [k("showMoonLabel")]: v } as any)} />
            {activeMap === "fullsky" && (
              <>
                <Toggle label="Horizon labels" value={g("showHorizonLabels") ?? true} onChange={v => update({ [k("showHorizonLabels")]: v } as any)} />
                <Toggle label="Rising & setting labels" value={g("showRisingLabels") ?? true} onChange={v => update({ [k("showRisingLabels")]: v } as any)} />
              </>
            )}
            <div>
              <label style={{ ...labelStyle, marginBottom: "8px" }}>Location format</label>
              <select style={selectStyle} value={g("locationFormat") || "City, State, Country"}
                onChange={e => update({ [k("locationFormat")]: e.target.value } as any)}>
                {LOCATION_FORMATS.map(f => <option key={f} value={f} style={{ background: "#1B2D4F" }}>{f}</option>)}
              </select>
            </div>
          </>
        )}
      </div>

      {/* ── Footer ── */}
      <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
        <button onClick={onBack}
          style={{ padding: "14px 18px", background: "transparent", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "12px", color: "rgba(255,255,255,0.6)", fontSize: "14px", cursor: "pointer" }}>
          ←
        </button>
        <button onClick={onReset}
          style={{ padding: "14px 16px", background: "transparent", border: "1px solid rgba(248,113,113,0.25)", borderRadius: "12px", color: "rgba(248,113,113,0.7)", fontSize: "13px", cursor: "pointer" }}>
          Reset
        </button>
        <motion.button onClick={() => canProceed && onNext()} disabled={!canProceed}
          whileTap={canProceed ? { scale: 0.98 } : {}}
          style={{
            flex: 1, padding: "15px", border: "none", borderRadius: "12px",
            background: !canProceed ? "rgba(255,255,255,0.08)" : "linear-gradient(135deg, #C8A96E 0%, #E0C080 100%)",
            color: !canProceed ? "rgba(255,255,255,0.25)" : "#080E1A",
            fontSize: "15px", fontWeight: 700, cursor: !canProceed ? "not-allowed" : "pointer",
            boxShadow: canProceed ? "0 0 24px rgba(200,169,110,0.25)" : "none",
          }}>
          Proceed to payment →
        </motion.button>
      </div>
      <p style={{ fontSize: "11px", color: "rgba(138,175,212,0.35)", textAlign: "center", margin: "10px 0 0" }}>
        You'll confirm the final poster before paying.
      </p>
    </div>
  );
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

// ── Display-string helpers for the live canvas ──────────────────────────────
// Mirror the backend's _ordinal_date / strftime / _format_location so the live
// preview shows the same caption the poster will carry.
function ordinalDate(dateISO: string): string {
  const [y, m, d] = dateISO.split("-").map(Number);
  if (!y || !m || !d) return "";
  const suffix = d >= 11 && d <= 13 ? "th" : ["th", "st", "nd", "rd"][d % 10] || "th";
  const month = new Date(y, m - 1, d).toLocaleString("en-US", { month: "long" });
  return `${d}${suffix} ${month} ${y}`;
}

function displayTime(hour: number, minute: number, ampm: "AM" | "PM"): string {
  const h = hour % 12 === 0 ? 12 : hour % 12;
  return `${h}:${String(minute).padStart(2, "0")} ${ampm}`;
}

function formatLocation(city: string, lat: number | null, lon: number | null, fmt: string): string {
  if (!city) return "";
  const parts = city.split(",").map(p => p.trim());
  if (fmt === "City only") return parts[0];
  if (fmt === "City, Country") return `${parts[0]}, ${parts[parts.length - 1]}`;
  if (fmt === "Coordinates" && lat !== null && lon !== null) {
    return `${Math.abs(lat).toFixed(1)}°${lat >= 0 ? "N" : "S"}, ${Math.abs(lon).toFixed(1)}°${lon >= 0 ? "E" : "W"}`;
  }
  return city;  // "City, State, Country" = full string
}

export default function Step2({ data, update, preview, setPreview, onBack, onNext }: Props) {
  const isMobile = useIsMobile();
  const [mapTab, setMapTab] = useState<"zenith" | "fullsky">("zenith");
  const [titleLoading, setTitleLoading]         = useState<Record<string, boolean>>({});
  const [error, setError]                       = useState("");
  const titles = HANDPICKED[data.occasion] || HANDPICKED["Custom"];

  // ── Live client preview — the sky is fetched ONCE per moment; every design
  // change below redraws the canvas instantly with no server round-trip. ──
  const [sky, setSky]       = useState<SkyData | null>(null);
  const [skyError, setSkyError] = useState("");
  const skyT0        = useRef(0);
  const firstRender  = useRef(false);
  const tweakCount   = useRef(0);
  const tweakFields  = useRef<Set<string>>(new Set());
  const tweakTimer   = useRef<ReturnType<typeof setTimeout> | null>(null);

  const time24 = useMemo(() => {
    const h = data.ampm === "PM" ? (data.hour % 12) + 12 : data.hour % 12;
    return `${String(h).padStart(2, "0")}:${String(data.minute).padStart(2, "0")}`;
  }, [data.hour, data.minute, data.ampm]);

  useEffect(() => {
    if (!data.lat || !data.lon || !data.date) return;
    let cancelled = false;
    setSkyError("");
    skyT0.current = performance.now();
    fetch(`${API_URL}/api/v1/sky-data`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lat: data.lat, lon: data.lon, date: data.date, time: time24 }),
    }).then(r => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
      .then(d => { if (!cancelled) setSky(d); })
      .catch(() => { if (!cancelled) setSkyError("Couldn't load your sky — check your connection and try again."); });
    return () => { cancelled = true; };
  }, [data.lat, data.lon, data.date, time24]);

  // Map being shown/edited right now ("both" follows the active tab).
  const activeMap: "zenith" | "fullsky" =
    data.mapType === "both" ? mapTab : ((data.mapType as "zenith" | "fullsky") || "zenith");

  // Per-map field with single-map fallback — same rule the payload builders use.
  const getFor = (key: string, mt: "zenith" | "fullsky") => {
    const suffixed = (data as any)[`${key}_${mt}`];
    return suffixed !== undefined ? suffixed : (data as any)[key];
  };

  const liveSettings: StarMapSettings = useMemo(() => {
    const mt = activeMap;
    const g = (k: string) => getFor(k, mt);
    return {
      mapType: mt,
      theme: g("theme") || "Dark Navy",
      bgColor: g("bgColor") || undefined,
      titleColor: g("titleColor") || undefined,
      occasionColor: g("occasionColor") || undefined,
      constColor: g("constColor") || undefined,
      titleFont: g("titleFont") || "Playfair Display",
      occasionFont: g("occasionFont") || "Alex Brush",
      starDensity: g("starDensity") ?? 50,
      starSize: g("starSize") ?? 50,
      planetSize: g("planetSize") ?? 50,
      sunSize: g("sunSize") ?? 50,
      moonSize: g("moonSize") ?? 50,
      showConstellations: g("showConstellations") ?? true,
      showConstellationLabels: g("showConstellationLabels") ?? true,
      showStarLabels: g("showStarLabels") ?? true,
      showPlanetNames: g("showPlanetNames") ?? true,
      showSunLabel: g("showSunLabel") ?? true,
      showMoonLabel: g("showMoonLabel") ?? true,
      showHorizonLabels: g("showHorizonLabels") ?? true,
      showRisingLabels: g("showRisingLabels") ?? true,
      showHalo: g("showHalo") ?? true,
      title: g("customTitle") || "",
      dedication: g("wishingText") || "",
      location: formatLocation(data.city, data.lat, data.lon, g("locationFormat") || "City, State, Country"),
      dateStr: ordinalDate(data.date),
      timeStr: displayTime(data.hour, data.minute, data.ampm),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, activeMap]);

  // First complete client render → funnel event (same name/gate as the old
  // server flow so the PostHog funnel stays comparable) + latency metric.
  const handleRendered = () => {
    if (firstRender.current || !sky) return;
    firstRender.current = true;
    try {
      posthog.capture("preview_rendered", {
        source: "client",
        latency_ms: Math.round(performance.now() - skyT0.current),
      });
      const previewKey = "uts_ph_preview_generated";
      if (sessionStorage.getItem(previewKey) !== "true") {
        sessionStorage.setItem(previewKey, "true");
        posthog.capture("preview_generated", {
          source: "client",
          theme: liveSettings.theme,
          has_message: Boolean(liveSettings.dedication),
          plan: data.mapType,
        });
      }
    } catch {}
  };

  // Design edits: redraw is instant; also (a) drop any server previews so Step 3
  // re-fetches an authoritative render matching the new design, and (b) batch a
  // preview_tweaked metric per editing burst (2s idle flush).
  const updateStale = (fields: Partial<MapFormData>) => {
    update(fields);
    setPreview(pv => (Object.keys(pv.images).length ? { ...pv, images: {}, generated: false, stale: false } : pv));
    try {
      tweakCount.current += 1;
      Object.keys(fields).forEach(k => tweakFields.current.add(k.replace(/_(zenith|fullsky|z|f)$/, "")));
      if (tweakTimer.current) clearTimeout(tweakTimer.current);
      tweakTimer.current = setTimeout(() => {
        posthog.capture("preview_tweaked", {
          count: tweakCount.current,
          fields: Array.from(tweakFields.current).slice(0, 20),
          plan: data.mapType,
        });
        tweakCount.current = 0; tweakFields.current.clear();
      }, 2000);
    } catch {}
  };

  // ── Reset Step 2 — clears all customization, keeps Step 1 data ──
  const resetStep2 = () => {
    // Clear all per-map suffixed keys from data
    const keysToReset: Record<string, any> = {
      mapType: "both",
      theme: "Dark Navy",
      titleOption: "AI",
      customTitle: "",
      wishingText: "",
    };

    // Clear all suffixed per-map keys
    const suffixes = ["zenith", "fullsky", "z", "f"];
    const perMapKeys = [
      "theme", "titleOption", "customTitle", "wishingText",
      "titleFont", "occasionFont", "titleColor", "occasionColor",
      "bgColor", "constColor", "starDensity", "showConstellations",
      "showConstellationLabels", "starSize", "planetSize", "sunSize",
      "moonSize", "showStarLabels", "showPlanetNames", "showSunLabel",
      "showMoonLabel", "showHorizonLabels", "showRisingLabels", "locationFormat",
    ];
    for (const s of suffixes) {
      for (const k of perMapKeys) {
        keysToReset[`${k}_${s}`] = undefined;
      }
    }

    update(keysToReset);

    // Clear preview state
    setPreview(INITIAL_PREVIEW);
    setError("");
    setMapTab("zenith");
  };

  const canProceed =
    data.mapType !== null && data.theme !== "" &&
    (data.titleOption === "AI" ||
     data.titleOption !== "custom" || data.customTitle.trim() !== "") &&
    (data.titleOption === "AI" ||
     data.titleOption !== "handpicked" || data.customTitle.trim() !== "");

  // Selected plan — shown as a badge so the customer always knows what they're
  // buying/editing (and which map the chip below refers to).
  const planMeta = MAP_TYPES.find(m => m.id === data.mapType) || MAP_TYPES[0];
  const planIcon = data.mapType === "both" ? "🔭🌌" : data.mapType === "fullsky" ? "🌌" : "🔭";

  // ── AI title & dedication — the ONLY server call left in the design loop.
  // /generate-title is lightweight (no render, no queue): text comes back in
  // ~1s and the canvas redraws with it instantly.
  const generateAiTitle = async (mt: "zenith" | "fullsky") => {
    setTitleLoading(prev => ({ ...prev, [mt]: true }));
    setError("");
    try {
      const resp = await fetch(`${API_URL}/api/v1/generate-title`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          occasion: data.occasion === "Custom" ? data.customOccasion : data.occasion,
          name: data.name,
          city: data.city, date: data.date, time: time24,   // required by TitleRequest
        }),
      });
      if (!resp.ok) {
        const err = await resp.json().catch(() => ({}));
        throw new Error(typeof err.detail === "string" ? err.detail : "Title generation failed.");
      }
      const result = await resp.json();
      const title: string = result.title || "";
      const wishing: string = result.wishing_text || "";
      const userWishing = getFor("wishingText", mt) || "";

      const updates: Record<string, any> = {};
      if (data.mapType === "both") {
        if (title) { updates[`customTitle_${mt}`] = title; updates[`titleOption_${mt}`] = "custom"; }
        if (wishing && !userWishing) updates[`wishingText_${mt}`] = wishing;
      } else {
        if (title) { updates.customTitle = title; updates.titleOption = "custom"; }
        if (wishing && !userWishing) updates.wishingText = wishing;
      }
      if (Object.keys(updates).length) update(updates as any);  // raw update — no tweak metric for AI writes
    } catch (e: any) {
      setError(e?.message || "Could not generate a title. You can write your own below.");
    } finally {
      setTitleLoading(prev => ({ ...prev, [mt]: false }));
    }
  };

  // First entry with an AI title selection and no title yet → generate one
  // automatically so the live canvas never shows an empty title slot.
  const autoTitleRan = useRef(false);
  useEffect(() => {
    if (autoTitleRan.current) return;
    autoTitleRan.current = true;
    const maps = (data.mapType === "both" ? ["zenith", "fullsky"] : [data.mapType || "zenith"]) as ("zenith" | "fullsky")[];
    for (const mt of maps) {
      const opt = getFor("titleOption", mt) || "AI";
      const title = getFor("customTitle", mt) || "";
      if (opt === "AI" && !title.trim()) generateAiTitle(mt);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>

      <div style={{ marginBottom: isMobile ? "16px" : "36px" }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "8px",
          padding: "6px 14px", borderRadius: "20px", marginBottom: "14px",
          background: "rgba(200,169,110,0.1)", border: "1px solid rgba(200,169,110,0.28)",
        }}>
          <span style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.5px", textTransform: "uppercase", color: "rgba(138,175,212,0.6)" }}>
            Your plan
          </span>
          <span style={{ fontSize: "13px", fontWeight: 700, color: "#C8A96E" }}>
            {planIcon} {planMeta.label}
          </span>
        </div>
        <h1 style={{
          fontFamily: "var(--font-playfair), Georgia, serif",
          fontSize: "clamp(26px, 4vw, 34px)", fontWeight: 700,
          color: "white", marginBottom: "8px", lineHeight: 1.2,
        }}>Make it yours</h1>
        <p style={{ fontSize: "15px", color: "rgba(138,175,212,0.6)", lineHeight: 1.6 }}>
          Every change updates your poster instantly.
        </p>
      </div>

      {isMobile ? (
        <MobileEditor
          data={data} update={updateStale}
          sky={sky} skyError={skyError} liveSettings={liveSettings} onRendered={handleRendered}
          activeMap={activeMap} setMapTab={setMapTab}
          generateAiTitle={generateAiTitle} titleLoading={titleLoading}
          error={error} canProceed={canProceed}
          onBack={onBack} onNext={onNext} onReset={resetStep2}
          titles={titles} occasion={data.occasion}
        />
      ) : (
      <div className="step2-grid">

      {/* ── LIVE PREVIEW — sticky on desktop, first on mobile ── */}
      <div className="step2-preview">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px" }}>
          <p style={{ ...labelStyle, marginBottom: 0 }}>Live preview</p>
          <span style={{ fontSize: "11px", fontWeight: 600, color: "rgba(200,169,110,0.75)", letterSpacing: "1px", textTransform: "uppercase" }}>
            {activeMap === "zenith" ? "Your Sky" : "All Stars"}
          </span>
        </div>
        <div className="ph-no-capture" style={{
          position: "relative", borderRadius: "14px", overflow: "hidden",
          border: "1px solid rgba(255,255,255,0.1)", background: "#0C1624",
          aspectRatio: "10/14",
        }}>
          <StarMapCanvas sky={sky} settings={liveSettings} onRendered={handleRendered} />
          {/* PREVIEW watermark overlay (UI-level; the paid file has none) */}
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
            <span style={{
              transform: "rotate(-30deg)", fontSize: "12px", fontWeight: 700,
              color: "rgba(255,255,255,0.14)", letterSpacing: "5px",
              textTransform: "uppercase", whiteSpace: "nowrap",
            }}>PREVIEW</span>
          </div>
          {!sky && !skyError && (
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <p style={{ fontSize: "13px", color: "rgba(138,175,212,0.5)" }}>Computing your sky…</p>
            </div>
          )}
          {skyError && (
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
              <p style={{ fontSize: "13px", color: "#F87171", textAlign: "center", lineHeight: 1.6 }}>{skyError}</p>
            </div>
          )}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "10px", gap: "10px" }}>
          <p style={{ fontSize: "11px", color: "rgba(138,175,212,0.4)", margin: 0, lineHeight: 1.5 }}>
            Updates instantly · full-resolution file after purchase
          </p>
          <button
            onClick={() => generateAiTitle(activeMap)}
            disabled={!!titleLoading[activeMap]}
            style={{
              flexShrink: 0, background: "none", border: "1px solid rgba(200,169,110,0.25)",
              borderRadius: "8px", padding: "6px 12px",
              color: titleLoading[activeMap] ? "rgba(200,169,110,0.35)" : "rgba(200,169,110,0.8)",
              fontSize: "12px", cursor: titleLoading[activeMap] ? "wait" : "pointer",
              transition: "all 0.2s", whiteSpace: "nowrap",
            }}>
            {titleLoading[activeMap] ? "Writing…" : "✨ New AI title"}
          </button>
        </div>
      </div>

      {/* ── CONTROLS column ── */}
      <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>

        {/* ── Map type ─────────────────────────────────── */}
        <div>
          <label style={labelStyle}>Map style</label>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {MAP_TYPES.map(m => (
              <button key={m.id} onClick={() => updateStale({ mapType: m.id as any })}
                style={{
                  display: "flex", alignItems: "flex-start", gap: "14px",
                  padding: "14px 16px", borderRadius: "12px", cursor: "pointer",
                  textAlign: "left", transition: "all 0.2s", border: "none",
                  background: data.mapType === m.id ? "rgba(200,169,110,0.08)" : "rgba(255,255,255,0.03)",
                  outline: data.mapType === m.id ? "1px solid rgba(200,169,110,0.6)" : "1px solid rgba(255,255,255,0.08)",
                }}>
                <div style={{
                  width: "18px", height: "18px", borderRadius: "50%", flexShrink: 0, marginTop: "2px",
                  border: data.mapType === m.id ? "none" : "1.5px solid rgba(255,255,255,0.2)",
                  background: data.mapType === m.id ? "#C8A96E" : "transparent",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  {data.mapType === m.id && <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#080E1A" }} />}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                    <span style={{ fontSize: "15px", fontWeight: 600, color: data.mapType === m.id ? "#C8A96E" : "white" }}>
                      {m.label}
                    </span>
                    {m.badge && (
                      <span style={{
                        fontSize: "10px", fontWeight: 700, padding: "2px 8px",
                        background: "rgba(138,175,212,0.1)", border: "1px solid rgba(138,175,212,0.25)",
                        borderRadius: "20px", color: "#8AAFD4",
                      }}>{m.badge}</span>
                    )}
                  </div>
                  <p style={{ fontSize: "13px", color: "rgba(138,175,212,0.55)", margin: 0, lineHeight: 1.5 }}>
                    {m.description}
                  </p>
                  {m.hint && data.mapType === m.id && (
                    <p style={{
                      fontSize: "12px", color: "rgba(200,169,110,0.6)",
                      margin: "6px 0 0", lineHeight: 1.5,
                      padding: "6px 10px", background: "rgba(200,169,110,0.06)",
                      borderRadius: "6px", borderLeft: "2px solid rgba(200,169,110,0.3)",
                    }}>
                      💡 {m.hint}
                    </p>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* ── Per-map customization tabs (shown when both selected) ── */}
        {data.mapType === "both" ? (
          <div>
            {/* Sticky tabs — always visible while scrolling */}
            <div style={{
              position: "sticky",
              top: "64px", // below navbar
              zIndex: 20,
              display: "flex",
              gap: "8px",
              marginBottom: "20px",
              padding: "10px 0",
              background: "linear-gradient(to bottom, #0F1923 80%, transparent 100%)",
              backdropFilter: "blur(8px)",
            }}>
              {(["zenith", "fullsky"] as const).map(tab => (
                <button key={tab} onClick={() => setMapTab(tab)}
                  style={{
                    flex: 1, padding: "11px", borderRadius: "10px", cursor: "pointer",
                    fontSize: "13px", fontWeight: 600, transition: "all 0.2s", border: "none",
                    background: mapTab === tab ? "rgba(200,169,110,0.15)" : "rgba(255,255,255,0.04)",
                    color: mapTab === tab ? "#C8A96E" : "rgba(255,255,255,0.45)",
                    outline: mapTab === tab ? "1px solid rgba(200,169,110,0.5)" : "1px solid rgba(255,255,255,0.07)",
                  }}>
                  {tab === "zenith" ? "🔭 Your Sky" : "🌌 All Stars"}
                </button>
              ))}
            </div>

            {/* Left border accent — passive color cue while scrolling */}
            <AnimatePresence mode="wait">
              <motion.div
                key={mapTab}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                style={{
                  display: "flex", flexDirection: "column", gap: "28px",
                  borderLeft:  mapTab === "zenith" ? "3px solid rgba(200,169,110,0.45)" : "none",
                  borderRight: mapTab === "fullsky" ? "3px solid rgba(200,169,110,0.45)" : "none",
                  paddingLeft:  mapTab === "zenith" ? "20px" : "0",
                  paddingRight: mapTab === "fullsky" ? "20px" : "0",
                }}
              >
                <Tier1Panel suffix={mapTab} data={data} update={updateStale} titles={titles} occasion={data.occasion} />
                <CustomizationPanel suffix={mapTab} data={data} update={updateStale} showFullSkyOptions={mapTab === "fullsky"} />
              </motion.div>
            </AnimatePresence>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
            <Tier1Panel suffix={data.mapType || "zenith"} data={data} update={updateStale} titles={titles} occasion={data.occasion} />
            <CustomizationPanel suffix={data.mapType || "zenith"} data={data} update={updateStale} showFullSkyOptions={data.mapType === "fullsky"} />
          </div>
        )}

{/* Error */}
        {error && (
          <p style={{
            fontSize: "13px", color: "#F87171",
            padding: "10px 14px", background: "rgba(248,113,113,0.08)",
            borderRadius: "8px", border: "1px solid rgba(248,113,113,0.2)", margin: 0,
          }}>{error}</p>
        )}

        {/* ── Footer: Back / Reset / Proceed ───────────── */}
        <div style={{ display: "flex", gap: "12px", marginTop: "4px" }}>
          <button onClick={onBack}
            style={{
              flex: "0 0 auto", padding: "16px 24px",
              background: "transparent", border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: "12px", color: "rgba(255,255,255,0.6)", fontSize: "15px",
              cursor: "pointer", transition: "all 0.2s",
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)"; e.currentTarget.style.color = "white"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; e.currentTarget.style.color = "rgba(255,255,255,0.6)"; }}
          >← Back</button>
          <button onClick={resetStep2}
            style={{
              flex: "0 0 auto", padding: "16px 18px",
              background: "transparent", border: "1px solid rgba(248,113,113,0.25)",
              borderRadius: "12px", color: "rgba(248,113,113,0.7)", fontSize: "14px",
              cursor: "pointer", transition: "all 0.2s",
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(248,113,113,0.5)"; e.currentTarget.style.color = "#F87171"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(248,113,113,0.25)"; e.currentTarget.style.color = "rgba(248,113,113,0.7)"; }}
          >Reset</button>
          <motion.button
            onClick={() => canProceed && onNext()}
            disabled={!canProceed}
            whileHover={canProceed ? { scale: 1.02 } : {}}
            whileTap={canProceed ? { scale: 0.98 } : {}}
            style={{
              flex: 1, padding: "17px", border: "none", borderRadius: "12px",
              background: !canProceed
                ? "rgba(255,255,255,0.08)"
                : "linear-gradient(135deg, #C8A96E 0%, #E0C080 100%)",
              color: !canProceed ? "rgba(255,255,255,0.25)" : "#080E1A",
              fontSize: "16px", fontWeight: 700,
              cursor: !canProceed ? "not-allowed" : "pointer",
              transition: "all 0.3s",
              boxShadow: canProceed ? "0 0 32px rgba(200,169,110,0.25)" : "none",
            }}
          >
            Proceed to payment →
          </motion.button>
        </div>
        <p style={{ fontSize: "12px", color: "rgba(138,175,212,0.35)", textAlign: "center", margin: 0 }}>
          You'll confirm the final poster on the next step before paying.
        </p>

      </div>{/* end controls column */}
      </div>
      )}{/* end desktop layout */}

      <style>{`
        .step2-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 32px;
        }
        .step2-preview {
          order: -1;
        }
        @media (min-width: 900px) {
          .step2-grid {
            grid-template-columns: minmax(320px, 5fr) 6fr;
            gap: 40px;
            align-items: start;
          }
          .step2-preview {
            order: 0;
            position: sticky;
            top: 88px;
          }
        }
        /* Mobile editor: preview + tool strip stay pinned while the panel scrolls */
        .med-top {
          position: sticky;
          top: 56px;
          z-index: 30;
          padding: 8px 8px 12px;
          margin: 0 -8px;
          background: #0A1322;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          box-shadow: 0 10px 18px -10px rgba(4,8,16,0.9);
        }
        .med-canvas {
          height: 100% !important;
          width: auto !important;
          display: block;
        }
      `}</style>
    </motion.div>
  );
}
