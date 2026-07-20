"use client";

// Client-side star-map renderer — draws the customization preview instantly,
// from /sky-data + presentational settings, with no server round-trip.
//
// This is a faithful port of the matplotlib renderer (src/starmap.py,
// zenithmap.py, fullsky.py) so the preview matches the paid poster:
//   • same layout geometry (FIGURE 10x14, MAP axes box, limit_padding)
//   • same star sizing  (scatter s = size_base*10^(-0.25*mag); radius = √s/2 pt)
//   • same per-map density rule (zenith draws ALL above-horizon; fullsky filters)
//   • same ARC labels — characters laid along a curve, with collision avoidance
//   • same constellation line cut-offs (endpoint off-disc, or segment > max_segment)
// Shared colour/constellation/named-star constants come from the AUTO-GENERATED
// lib/starmap/* files. The paid poster is still matplotlib; this only previews it.

import { useEffect, useRef, useState } from "react";
import { THEMES, type Theme } from "@/lib/starmap/themes";
import { CONSTELLATIONS } from "@/lib/starmap/constellations";
import { NAMED_STARS, NAMED_STAR_ORDER, SPECTRAL, SPECTRAL_COLOR } from "@/lib/starmap/namedStars";
import { RC } from "@/lib/starmap/renderConfig";

export type SkyStar = { h: number; m: number; alt: number; az: number; ra: number; dec: number };
export type SkyBody = { name: string; alt: number; az: number; ra: number; dec: number };
export type SkyData = {
  meta: { lat: number; lst: number; moon_illum: number; moon_waxing: boolean };
  stars: SkyStar[];
  bodies: SkyBody[];
};

export type StarMapSettings = {
  mapType: "zenith" | "fullsky";
  theme: string;
  bgColor?: string; titleColor?: string; occasionColor?: string; constColor?: string;
  titleFont?: string; occasionFont?: string;
  starDensity: number;            // 0-100
  starSize: number; planetSize: number; sunSize: number; moonSize: number; // 0-100
  showConstellations: boolean; showConstellationLabels: boolean;
  showStarLabels: boolean; showPlanetNames: boolean; showSunLabel: boolean; showMoonLabel: boolean;
  showHorizonLabels?: boolean; showRisingLabels?: boolean;   // fullsky only, default on
  showHalo: boolean;
  title: string; dedication: string;
  location: string; dateStr: string; timeStr: string;
};

// ── constants — every value sourced from RC (generated from config.py), so the
// renderer holds NO independent copy that could drift. Only alias the snake_case
// keys to the local names the drawing code uses. `nearEquator` is a code constant
// in fullsky.py (not config), so it stays inline.
const FIG = { w: RC.FIGURE.width, h: RC.FIGURE.height };
const MAP = { left: RC.MAP.left, bottom: RC.MAP.bottom, w: RC.MAP.width, h: RC.MAP.height, pad: RC.MAP.limit_padding };
const ARC = {
  charSpacingBase: RC.ARC_LABEL.char_spacing_base, fontScaleBase: RC.ARC_LABEL.font_scale_base,
  minSpacingRadius: RC.ARC_LABEL.min_spacing_radius, collRadial: RC.ARC_LABEL.collision_radial_threshold,
  collAngularMult: RC.ARC_LABEL.collision_angular_mult, charHeight: RC.ARC_LABEL.char_height_to_plot_units,
  straightRadius: RC.ARC_LABEL.straight_radius,
};
const STARS = { base: RC.STARS.size_base, exp: RC.STARS.size_exponent, min: RC.STARS.size_min, max: RC.STARS.size_max,
  clampLow: RC.STARS.mag_clamp_low, clampHigh: RC.STARS.mag_clamp_high, alpha: RC.STARS.alpha, faintCut: RC.STARS.faint_mag_cutoff };
const CONST = { maxSegment: 0.6, lineWidth: RC.CONSTELLATION.line_width,   // max_segment: code default in _draw_constellations, not config
  aboveAlpha: RC.CONSTELLATION.above_horizon_alpha, belowAlpha: RC.CONSTELLATION.below_horizon_alpha,
  labelFs: RC.CONSTELLATION.label_fontsize, labelOffset: RC.CONSTELLATION.label_offset };
const NAMED = { labelFs: RC.NAMED_STAR_STYLE.label_fontsize, labelOffset: RC.NAMED_STAR_STYLE.label_offset,
  haloBase: RC.NAMED_STAR_STYLE.halo_base_radius, haloMultZenith: RC.NAMED_STAR_STYLE.halo_radius_mult_zenith,
  haloMultFullsky: RC.NAMED_STAR_STYLE.halo_radius_mult, haloAlpha: RC.NAMED_STAR_STYLE.halo_alpha,
  haloCoreFrac: RC.NAMED_STAR_STYLE.halo_core_frac, dotMult: RC.NAMED_STAR_STYLE.dot_size_multiplier,
  faintCut: RC.NAMED_STAR_STYLE.faint_mag_cutoff };
const SUN = { atmosMult: RC.SUN.atmos_radius_mult, atmosColor: RC.SUN.atmos_color, atmosAlpha: RC.SUN.atmos_alpha,
  glowMult: RC.SUN.glow_radius_mult, glowColor: RC.SUN.glow_color, glowAlpha: RC.SUN.glow_alpha, glowCoreFrac: RC.SUN.glow_core_frac,
  coreMult: RC.SUN.core_mult, coreColor: RC.SUN.core_color, labelFs: RC.SUN.label_fontsize, labelOffset: RC.SUN.label_offset };
const MOON = { glowMult: RC.MOON.glow_radius_mult, glowColor: RC.MOON.glow_color, glowAlpha: RC.MOON.glow_alpha,
  glowCoreFrac: RC.MOON.glow_core_frac, litColor: RC.MOON.lit_color, darkColor: RC.MOON.dark_color,
  labelFs: RC.MOON.label_fontsize, labelOffset: RC.MOON.label_offset };
const PLANET = { base: RC.PLANET.base_radius, coreMult: RC.PLANET.core_mult, glowMult: RC.PLANET.glow_radius_mult,
  glowAlpha: RC.PLANET.glow_alpha, glowCoreFrac: RC.PLANET.glow_core_frac, labelFs: RC.PLANET.label_fontsize, labelOffset: RC.PLANET.label_offset };
const PLANET_COLORS = RC.PLANET_COLORS as Record<string, string>;
const TITLE = { fsMin: RC.TITLE.fontsize_min, fsMax: RC.TITLE.fontsize_max, threshold: RC.TITLE.chars_per_line_threshold };
const OCCASION = { fsMin: RC.OCCASION.fontsize_min, fsMax: RC.OCCASION.fontsize_max, threshold: RC.OCCASION.chars_per_line_threshold,
  wrapWidth: RC.OCCASION.wrap_width, maxLines: RC.OCCASION.max_lines };
const LOCATION = { fs: RC.LOCATION.fontsize, mapOffset: RC.LOCATION.map_offset };
const HORIZON = { fs: RC.HORIZON_LABELS.fontsize, arcDivisor: RC.HORIZON_LABELS.arc_divisor, radialOffset: RC.HORIZON_LABELS.radial_offset,
  bottomInset: RC.HORIZON_LABELS.bottom_inset, nearEquator: 1.5 };
const RISING = { fs: RC.RISING_SETTING.fontsize, alpha: RC.RISING_SETTING.alpha, charStep: RC.RISING_SETTING.char_step, radiusInset: RC.RISING_SETTING.radius_inset };

const FONT_STACK: Record<string, string> = {
  "serif": "Georgia, 'Times New Roman', serif",
  "sans-serif": "'DejaVu Sans', system-ui, sans-serif",   // matplotlib default; used for labels + location line
  "Playfair Display": "'Playfair Display', Georgia, serif",
  "Cinzel": "'Cinzel', Georgia, serif",
  "Alex Brush": "'Alex Brush', cursive",
  "Great Vibes": "'Great Vibes', cursive",
  "Dancing Script": "'Dancing Script', cursive",
  "Pacifico": "'Pacifico', cursive",
  "Satisfy": "'Satisfy', cursive",
  "MonteCarlo": "'MonteCarlo', cursive",
  "Raleway": "'Raleway', sans-serif",
  "Montserrat": "'Montserrat', sans-serif",
};

// matplotlib scatter s -> dot radius in points is √s/2 ; the size slider maps to
// size_base exactly as poster_service does (5..25).
function scatterS(mag: number, sizeBase: number): number {
  const m = Math.max(STARS.clampLow, Math.min(mag, STARS.clampHigh));
  return Math.max(STARS.min, Math.min(sizeBase * Math.pow(10, STARS.exp * m), STARS.max));
}

const D2R = Math.PI / 180;
const rad = (v: number) => v * D2R;
const median = (a: number[]) => { const s = [...a].sort((x, y) => x - y); const n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };

export default function StarMapCanvas({ sky, settings, className, ppi = 60, exactPixels = false, onRendered }: {
  sky: SkyData | null;
  settings: StarMapSettings;
  className?: string;
  /** Pixels per poster-inch. 60 → 600×840 preview (default); 300 → 3000×4200 print.
   *  Every dimension in the renderer derives from this one knob, so geometry is
   *  scale-invariant: 300 ppi is the same drawing, 5× larger. */
  ppi?: number;
  /** Server-render mode: force DPR=1 and CSS size = pixel size, so a headless-Chrome
   *  element screenshot captures the canvas 1:1 with zero resampling. */
  exactPixels?: boolean;
  /** Fires after a COMPLETE draw (sky data present + fonts loaded) — the signal the
   *  render worker waits for before capturing. */
  onRendered?: () => void;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [fontsReady, setFontsReady] = useState(false);

  // Canvas text only picks up a web font once it's loaded; kick off loads for the
  // brand faces, then re-draw when ready (draw effect depends on fontsReady).
  useEffect(() => {
    const d = typeof document !== "undefined" ? (document as Document & { fonts?: FontFaceSet }) : null;
    if (!d?.fonts) { setFontsReady(true); return; }
    let cancelled = false;
    const fams = ["DejaVu Sans", "Alex Brush", "Great Vibes", "Dancing Script", "Pacifico", "Satisfy",
      "MonteCarlo", "Cinzel", "Playfair Display", "Raleway", "Montserrat"];
    Promise.all(fams.map(f => d.fonts!.load(`16px "${f}"`).catch(() => {})))
      .then(() => { if (!cancelled) setFontsReady(true); });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    // Coalesce redraws into one per animation frame. A slider drag fires many
    // settings updates per second; without this each one runs the full (heavy)
    // star + collision-label draw synchronously, stalling scroll and the slider.
    // rAF collapses a burst of changes into a single draw, keeping touch smooth.
    let raf = 0;
    const draw = () => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const DPR = exactPixels ? 1 : Math.min(window.devicePixelRatio || 1, 2);
    const PXPERIN = ppi;                             // px per poster-inch — sets everything
    const W = FIG.w * PXPERIN, H = FIG.h * PXPERIN;  // 60→600×840 preview, 300→3000×4200 print
    const F = PXPERIN / 72;                          // points -> px (matplotlib pt)
    canvas.width = W * DPR; canvas.height = H * DPR;
    if (exactPixels) { canvas.style.width = `${W}px`; canvas.style.height = `${H}px`; }
    else { canvas.style.width = "100%"; canvas.style.height = "auto"; }
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, H);

    const th: Theme = THEMES[settings.theme] || THEMES["Dark Navy"];
    const bg = settings.bgColor || th.bg;
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

    // disc centre (axes box centre) — same for both maps
    const CX = (MAP.left + MAP.w / 2) * FIG.w * PXPERIN;             // = 300
    const CY = (1 - (MAP.bottom + MAP.h / 2)) * FIG.h * PXPERIN;     // = 411.6

    if (!sky) {
      const scale0 = Math.min(MAP.w * FIG.w, MAP.h * FIG.h) * PXPERIN / (2 * (1 + MAP.pad));
      ctx.strokeStyle = "rgba(138,175,212,0.25)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(CX, CY, scale0, 0, Math.PI * 2); ctx.stroke();
      return;
    }

    const zenith = settings.mapType === "zenith";
    const lat = sky.meta.lat, lst = sky.meta.lst, southern = lat < 0;

    // ── projections (data units, y-up), identical to matplotlib _project ──
    const projZenith = (alt: number, az: number): [number, number] | null => {
      if (alt < 0) return null;
      const r = (90 - alt) / 90, t = rad(az);
      return [-r * Math.sin(t), r * Math.cos(t)];
    };
    const projFull = (ra: number, dec: number): [number, number] => {
      const t = rad(ra - lst);
      if (!southern) { const r = (90 - dec) / 180; return [-r * Math.sin(t), -r * Math.cos(t)]; }
      const r = (dec + 90) / 180; return [r * Math.sin(t), -r * Math.cos(t)];
    };

    // ── fullsky: horizon ellipse -> twilight_r (outer disc) + inner fill verts + az ──
    let twilightR = 1.0, horizonVerts: [number, number][] = [];
    let horizonPts: { x: number; y: number; az: number }[] = [];
    if (!zenith) {
      const latR = rad(lat), lstR = rad(lst);
      const pts: { a: number; x: number; y: number; az: number }[] = [];
      for (let i = 0; i < 1440; i++) {
        const az = (i / 1440) * 360, azR = rad(az);
        const sinDec = -Math.cos(latR) * Math.cos(azR);
        const dec = Math.asin(Math.max(-1, Math.min(1, sinDec)));
        let cosHa = (-Math.sin(latR) * sinDec) / (Math.cos(latR) * Math.cos(dec) + 1e-10);
        cosHa = Math.max(-1, Math.min(1, cosHa));
        let ha = Math.acos(cosHa); if (Math.sin(azR) > 0) ha = -ha;
        const raDeg = ((lstR - ha) * 180 / Math.PI) % 360;
        const [x, y] = projFull(raDeg, dec * 180 / Math.PI);
        pts.push({ a: Math.atan2(y, x), x, y, az });
      }
      pts.sort((p, q) => p.a - q.a);
      const rs = pts.map(p => Math.hypot(p.x, p.y));
      twilightR = Math.max(...rs);
      horizonVerts = pts.map(p => [p.x, p.y]);
      horizonPts = pts.map(p => ({ x: p.x, y: p.y, az: p.az }));
    }

    const discR = zenith ? 1.0 : twilightR;                 // outer disc radius (data units)
    const limit = discR + MAP.pad;
    const scale = Math.min(MAP.w * FIG.w, MAP.h * FIG.h) * PXPERIN / (2 * limit); // px / data unit
    const R = discR * scale;                                // outer disc radius in px
    const toPx = (dx: number, dy: number): [number, number] => [CX + dx * scale, CY - dy * scale];

    // ── backlit halo behind the disc — exact port of _draw_backlit_halo ──
    // alpha(t) = strength · ½(1+cos πt) for t∈[0,1] over inner(0.98·R)→outer(size·R);
    // full strength inside inner (hidden by the disc), 0 beyond outer.
    if (settings.showHalo && th.haloEnabled) {
      const strength = RC.SKY.halo_strength, size = RC.SKY.halo_size;
      const a = (t: number) => Math.round(strength * 0.5 * (1 + Math.cos(Math.PI * t)) * 255).toString(16).padStart(2, "0");
      const halo = ctx.createRadialGradient(CX, CY, R * 0.98, CX, CY, R * size);
      [0, 0.25, 0.5, 0.75, 1].forEach(t => halo.addColorStop(t, th.haloColor + a(t)));
      ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(CX, CY, R * size, 0, Math.PI * 2); ctx.fill();
    }

    // ── disc fill (clip everything inside to the outer circle) ──
    ctx.save();
    ctx.beginPath(); ctx.arc(CX, CY, R, 0, Math.PI * 2); ctx.clip();
    if (zenith) {
      ctx.fillStyle = th.skyInner; ctx.beginPath(); ctx.arc(CX, CY, R, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = th.skyOuter; ctx.beginPath(); ctx.arc(CX, CY, R, 0, Math.PI * 2); ctx.fill(); // twilight ring
      ctx.fillStyle = th.skyInner; ctx.beginPath();                                                 // horizon ellipse
      horizonVerts.forEach(([x, y], i) => { const [px, py] = toPx(x, y); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); });
      ctx.closePath(); ctx.fill();
    }

    // ── project every star once (data units) ──
    const posD: Record<number, [number, number] | null> = {};
    const altD: Record<number, number> = {};
    for (const s of sky.stars) { posD[s.h] = zenith ? projZenith(s.alt, s.az) : projFull(s.ra, s.dec); altD[s.h] = s.alt; }

    // ── constellation lines (with the off-disc + max-segment cut-offs) ──
    if (settings.showConstellations) {
      ctx.strokeStyle = settings.constColor || th.line; ctx.lineWidth = CONST.lineWidth * F; // pt -> px
      for (const c of CONSTELLATIONS) for (const [a, b] of c.seg) {
        const pa = posD[a], pb = posD[b]; if (!pa || !pb) continue;
        if (Math.hypot(pa[0], pa[1]) > discR || Math.hypot(pb[0], pb[1]) > discR) continue;      // endpoint off-disc
        if (Math.hypot(pa[0] - pb[0], pa[1] - pb[1]) > CONST.maxSegment) continue;               // segment too long
        ctx.globalAlpha = (altD[a] >= 0 && altD[b] >= 0) ? CONST.aboveAlpha : CONST.belowAlpha;  // dim below-horizon
        const [ax, ay] = toPx(pa[0], pa[1]), [bx, by] = toPx(pb[0], pb[1]);
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    // ── stars (density + magnitude sizing) ──
    const sizeBase = 5 + (settings.starSize / 100) * (25 - 5);
    // v2 density curves (canvas is the product now; legacy matplotlib untouched):
    //  • zenith: matplotlib IGNORED the slider here (drew all above-horizon,
    //    which read as crowded). Curve 4.2 + 2.8·d/100 → 50% = mag 5.6 (trims
    //    the faint speckle), 100% = everything, low end de-clutters hard.
    //  • fullsky: the whole sphere shares one disc, so it needs a dimmer cut:
    //    3.6 + 2.8·d/100 (50 → mag 5.0; 100 → ~all).
    const limMag = zenith
      ? 4.2 + (settings.starDensity / 100) * 2.8
      : 3.6 + (settings.starDensity / 100) * 2.8;
    ctx.fillStyle = th.star; ctx.globalAlpha = STARS.alpha;
    for (const s of sky.stars) {
      const p = posD[s.h]; if (!p) continue;
      const r = Math.hypot(p[0], p[1]);
      if (s.m > limMag) continue;                                                              // density filter (both maps)
      if (!zenith && r >= twilightR) continue;                                                 // fullsky: inside the disc
      const rr = Math.sqrt(scatterS(s.m, sizeBase)) / 2 * F;
      const [x, y] = toPx(p[0], p[1]);
      ctx.beginPath(); ctx.arc(x, y, rr, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;

    // ── label engine v2 — smarter than the matplotlib original ──────────────
    // Since this renderer now produces BOTH the preview and the paid file, we're
    // free to improve on matplotlib's heuristics instead of replicating them:
    //   • one unified collision ledger: every placed character is a circle (data
    //     units); arc labels, straight labels and body labels all see each other
    //     (the old engine kept arc/straight in separate ledgers → "Hamal" over
    //     "Aries" type overlaps)
    //   • keep-out circles around object cores (named-star dots, sun/moon/planet
    //     discs, bright field stars) so text never strikes through a star point
    //   • four radial candidates (±offset, ±2·offset) before giving up — a
    //     crowded label moves out of the way instead of overlapping or vanishing
    //   • hard disc-edge margin on every character → no more rim-clipped labels
    const placed: { x: number; y: number; r: number }[] = [];   // char circles, data units
    const keepOut: { x: number; y: number; r: number }[] = [];  // object cores, data units
    const labelFont = FONT_STACK["sans-serif"];
    const EDGE_PAD = 0.006;                                     // min gap to disc rim
    const charRad = (fsPt: number) => fsPt * ARC.charHeight * 1.4;  // collision radius per char

    // ax/ay: the label's own anchor (its star/body) — that keep-out is skipped so a
    // label may sit close to its OWN object while still repelled from all others.
    // Keep-outs are tested against the glyph INK (≈45% of the em box): text may
    // pass near a star without striking through it, which keeps dense clusters
    // (Orion in fullsky: six named dots packed together) labelable at all.
    const collides = (x: number, y: number, r: number, ax?: number, ay?: number) => {
      for (const c of placed)  { const dx = x - c.x, dy = y - c.y, rr = r + c.r; if (dx * dx + dy * dy < rr * rr) return true; }
      const rInk = r * 0.45;
      for (const c of keepOut) {
        if (ax !== undefined && Math.abs(c.x - ax) < 1e-9 && Math.abs(c.y - (ay as number)) < 1e-9) continue;
        const dx = x - c.x, dy = y - c.y, rr = rInk + c.r; if (dx * dx + dy * dy < rr * rr) return true;
      }
      return false;
    };

    const drawArcLabel = (text: string, dx: number, dy: number, color: string, fsPt: number, offset: number) => {
      const r = Math.hypot(dx, dy);
      const rc = charRad(fsPt);
      ctx.fillStyle = color; ctx.font = `${(fsPt * F).toFixed(1)}px ${labelFont}`; ctx.textBaseline = "middle";

      // Near the centre an arc curls into a knot — draw straight, trying right
      // side then left side of the anchor point.
      if (r < ARC.straightRadius) {
        const cw = ctx.measureText(text).width / scale / text.length;   // measured avg advance
        for (const side of [1, -1]) {
          const x0 = side === 1 ? dx + offset + cw / 2 : dx - offset - cw * (text.length - 0.5);
          const chars: [number, number][] = [];
          let ok = true;
          for (let i = 0; i < text.length; i++) {
            const cx = x0 + i * cw;
            if (Math.hypot(cx, dy) + rc > discR - EDGE_PAD) { ok = false; break; }
            if (collides(cx, dy, rc, dx, dy)) { ok = false; break; }
            chars.push([cx, dy]);
          }
          if (!ok) continue;
          chars.forEach(([cx, cy]) => placed.push({ x: cx, y: cy, r: rc }));
          const [px, py] = toPx(x0 - cw / 2, dy);
          ctx.textAlign = "left"; ctx.fillText(text, px, py);
          return;
        }
        return;                                              // both sides blocked → skip
      }

      const baseAngle = Math.atan2(dy, dx);
      // v2 typography: per-glyph MEASURED widths instead of a fixed step — the old
      // fixed spacing (≈0.0138 units) is narrower than wide glyphs ('m', 'w'), so
      // letters in names like "Chamaeleon" physically overlapped. Font is already
      // set on ctx, so measureText gives true advances; add a little tracking.
      const upper = dy > 0;
      const chars = upper ? [...text].reverse() : [...text];
      const glyphW = chars.map(ch => ctx.measureText(ch).width / scale);   // data units
      const tracking = 0.18 * (fsPt * F) / scale;                          // ~0.18 em
      const gaps: number[] = [];                                           // centre-to-centre
      for (let i = 0; i < chars.length - 1; i++) gaps.push((glyphW[i] + glyphW[i + 1]) / 2 + tracking);
      const totalLen = gaps.reduce((a, b) => a + b, 0);
      for (const off of [offset, -offset, 2 * offset, -2 * offset]) {
        const rText = r + off;
        if (rText < ARC.straightRadius * 0.7) continue;      // don't curl into the centre
        if (rText + rc > discR - EDGE_PAD) continue;         // whole label inside the rim
        const rArc = Math.max(rText, ARC.minSpacingRadius);
        // dry-run: every char must clear the ledger, keep-outs and the rim
        const spots: [number, number, number][] = [];
        let ok = true;
        let angle = baseAngle - (totalLen / 2) / rArc;
        for (let i = 0; i < chars.length; i++) {
          const cx = rText * Math.cos(angle), cy = rText * Math.sin(angle);
          if (collides(cx, cy, rc, dx, dy)) { ok = false; break; }
          spots.push([cx, cy, angle]);
          if (i < gaps.length) angle += gaps[i] / rArc;
        }
        if (!ok) continue;
        spots.forEach(([cx, cy]) => placed.push({ x: cx, y: cy, r: rc }));
        ctx.textAlign = "center";
        for (let i = 0; i < chars.length; i++) {
          const [cx, cy, angle] = spots[i];
          let rot = angle * 180 / Math.PI - 90; if (!upper) rot += 180;
          const [px, py] = toPx(cx, cy);
          ctx.save(); ctx.translate(px, py); ctx.rotate(-rot * D2R); ctx.fillText(chars[i], 0, 0); ctx.restore();
        }
        return;
      }
    };

    // keep-outs for the brightest field stars (labels must not strike through
    // them). Threshold/pad deliberately tight: in the compressed fullsky, Orion's
    // stars sit ~0.02 apart — generous keep-outs there starve marquee labels
    // (Betelgeuse) out of existence, which is worse than a near miss.
    for (const s of sky.stars) {
      if (s.m > 1.5) continue;
      const p = posD[s.h]; if (!p) continue;
      if (Math.hypot(p[0], p[1]) > discR) continue;
      const dotR = Math.sqrt(scatterS(s.m, sizeBase)) / 2 * F / scale;
      keepOut.push({ x: p[0], y: p[1], r: dotR + 0.001 });
    }

    // ── named-star glows + dots (labels deferred, so order = named > const > planet) ──
    const namedLabels: [string, number, number][] = [];
    if (settings.showStarLabels || true) {
      const haloMult = zenith ? NAMED.haloMultZenith : NAMED.haloMultFullsky;
      for (const hip of NAMED_STAR_ORDER) {                // insertion order → matches matplotlib label priority
        const p = posD[hip]; if (!p) continue;
        const r = Math.hypot(p[0], p[1]);
        if (r > discR) continue;
        const mag = (sky.stars.find(s => s.h === hip)?.m) ?? 2;
        const s = scatterS(mag, sizeBase);
        const [x, y] = toPx(p[0], p[1]);
        const cls = SPECTRAL[hip] || "A";                                        // poster defaults missing spectra to 'A'
        const glow = SPECTRAL_COLOR[cls] || SPECTRAL_COLOR["A"] || "#FFFFFF";
        const gr = NAMED.haloBase * haloMult * Math.sqrt(s) * scale;
        const g = ctx.createRadialGradient(x, y, 0, x, y, Math.max(gr, 2));
        g.addColorStop(0, glow + "80"); g.addColorStop(0.5, glow + "40"); g.addColorStop(1, glow + "00"); // halo_alpha 0.5
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, Math.max(gr, 2), 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(x, y, Math.sqrt(s * NAMED.dotMult) / 2 * F, 0, Math.PI * 2); ctx.fill();
        keepOut.push({ x: p[0], y: p[1], r: Math.sqrt(s * NAMED.dotMult) / 2 * F / scale + 0.003 });
        // glow+dot drawn for every entry; label only for non-blank names (blanked = de-cluttered)
        if (settings.showStarLabels && NAMED_STARS[hip]) namedLabels.push([NAMED_STARS[hip], p[0], p[1]]);
      }
    }

    // bodies: split glows/discs (now) from labels (after all labels reserved).
    // matplotlib z-order = planets(4-5) < sun(5-6) < moon(5-7); draw in that order
    // so the Moon paints on top (fixes e.g. Venus overlapping the Moon).
    const bodyLabels: [string, number, number, number, number][] = []; // text, dx, dy, fs, offset
    // Sun core (zorder 6) and Moon disc (6-7) sit ABOVE arc labels (5) in the poster,
    // so defer their opaque parts to draw after labels (fixes a planet label landing on the Moon).
    const deferredTop: { kind: "sun" | "moon"; x: number; y: number; base: number; frac?: number; darkLeft?: boolean }[] = [];
    const zpri = (b: SkyBody) => (b.name === "Moon" ? 2 : b.name === "Sun" ? 1 : 0);
    // exact port of _radial_glow: alpha(t)=peak·½(1+cos πt), full peak inside coreFrac, 0 at rim
    const radialGlow = (cx: number, cy: number, rr: number, col: string, a: number, coreFrac = 0.0) => {
      const hx = (al: number) => col + Math.round(Math.max(0, Math.min(1, al)) * 255).toString(16).padStart(2, "0");
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rr);
      g.addColorStop(0, hx(a)); g.addColorStop(coreFrac, hx(a));
      for (const t of [0.25, 0.5, 0.75]) g.addColorStop(coreFrac + (1 - coreFrac) * t, hx(a * 0.5 * (1 + Math.cos(Math.PI * t))));
      g.addColorStop(1, hx(0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, rr, 0, Math.PI * 2); ctx.fill();
    };
    for (const b of [...sky.bodies].sort((p, q) => zpri(p) - zpri(q))) {
      if (zenith && b.alt < 0) continue;
      const p = zenith ? projZenith(b.alt, b.az) : projFull(b.ra, b.dec);
      if (!p) continue;
      const r = Math.hypot(p[0], p[1]); if (r > discR + 0.02) continue;
      const [x, y] = toPx(p[0], p[1]);
      if (b.name === "Sun") {
        const base = (0.010 + (settings.sunSize / 100) * 0.050) * scale;   // slider -> base_radius (poster_service)
        radialGlow(x, y, base * SUN.atmosMult, SUN.atmosColor, SUN.atmosAlpha);
        radialGlow(x, y, base * SUN.glowMult, SUN.glowColor, SUN.glowAlpha, SUN.glowCoreFrac);
        deferredTop.push({ kind: "sun", x, y, base });                     // core drawn after labels
        keepOut.push({ x: p[0], y: p[1], r: base / scale * 0.9 });         // bright glow zone
        if (settings.showSunLabel) bodyLabels.push(["Sun", p[0], p[1], SUN.labelFs, base / scale + SUN.labelOffset]);
      } else if (b.name === "Moon") {
        // v2: slimmer than the legacy mapping (0.008+0.032·s) — the old size read
        // nearly as large as the Sun; the Moon should be clearly the lesser disc.
        const base = (0.006 + (settings.moonSize / 100) * 0.024) * scale;
        radialGlow(x, y, base * MOON.glowMult, MOON.glowColor, MOON.glowAlpha, MOON.glowCoreFrac);
        deferredTop.push({ kind: "moon", x, y, base, frac: sky.meta.moon_illum, darkLeft: sky.meta.moon_waxing !== southern });
        keepOut.push({ x: p[0], y: p[1], r: base / scale });               // the lit disc
        // label offset measured from the disc EDGE (own-anchor exemption would
        // otherwise let the label collapse onto the moon itself)
        if (settings.showMoonLabel) bodyLabels.push(["Moon", p[0], p[1], MOON.labelFs, base / scale + MOON.labelOffset]);
      } else if (PLANET_COLORS[b.name]) {
        // v2: slider actually wired. (Legacy mapped it to PLANET.core_size — a
        // config key matplotlib never reads, so the control was silently dead.)
        // 50% → base_radius 0.025 = the old fixed default, so today's look holds.
        const baseData = 0.010 + (settings.planetSize / 100) * 0.030;
        const base = baseData * scale, col = PLANET_COLORS[b.name];
        radialGlow(x, y, base * PLANET.glowMult, col, PLANET.glowAlpha * (b.alt >= 0 ? 1 : 0.7), PLANET.glowCoreFrac);
        ctx.fillStyle = col; ctx.globalAlpha = b.alt >= 0 ? 1 : 0.7;
        ctx.beginPath(); ctx.arc(x, y, base * PLANET.coreMult, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
        keepOut.push({ x: p[0], y: p[1], r: baseData * PLANET.coreMult + 0.004 });
        if (settings.showPlanetNames) bodyLabels.push([b.name, p[0], p[1], PLANET.labelFs, PLANET.labelOffset]);
      }
    }

    // ── fullsky-only: rising/setting + horizon labels — drawn FIRST and claimed
    // in the collision ledger, so they outrank every star/constellation label:
    // anything that would overlap them is displaced or dropped by the engine. ──
    if (!zenith && settings.showRisingLabels !== false) {
      const radius = twilightR - RISING.radiusInset;
      const rcR = charRad(RISING.fs);
      // left edge = (180,-1,false), right edge = (0,+1,true); E-W swaps by hemisphere
      const labels: [string, number, number, boolean][] = southern
        ? [["Rising stars", 0, 1, true], ["Setting stars", 180, -1, false]]
        : [["Rising stars", 180, -1, false], ["Setting stars", 0, 1, true]];
      ctx.fillStyle = th.risingLabel; ctx.globalAlpha = RISING.alpha;
      ctx.font = `${(RISING.fs * F).toFixed(1)}px ${labelFont}`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      for (let [text, centerAngle, direction, reverse] of labels) {
        if (reverse) text = [...text].reverse().join("");
        const n = text.length, start = centerAngle - direction * (n - 1) * RISING.charStep / 2;
        for (let i = 0; i < n; i++) {
          const angleDeg = start + direction * i * RISING.charStep;
          const cx = radius * Math.cos(rad(angleDeg)), cy = radius * Math.sin(rad(angleDeg));
          placed.push({ x: cx, y: cy, r: rcR });                       // claim space
          let rotation = angleDeg - 90; if (rotation > 180) rotation -= 180; if (rotation < -180) rotation += 180;
          const [px, py] = toPx(cx, cy);
          ctx.save(); ctx.translate(px, py); ctx.rotate(-rotation * D2R); ctx.fillText(text[i], 0, 0); ctx.restore();
        }
      }
      ctx.globalAlpha = 1;
    }

    if (!zenith && settings.showHorizonLabels !== false && Math.abs(lat) >= HORIZON.nearEquator && horizonPts.length) {
      const hx = horizonPts.map(p => p.x), hy = horizonPts.map(p => p.y), az = horizonPts.map(p => p.az);
      hx.push(hx[0]); hy.push(hy[0]); az.push(az[0]);                 // close the loop
      const arc = [0];
      for (let i = 1; i < hx.length; i++) arc.push(arc[i - 1] + Math.hypot(hx[i] - hx[i - 1], hy[i] - hy[i - 1]));
      const total = arc[arc.length - 1], charSpacing = total / HORIZON.arcDivisor;
      // NOTE on the az targets: the ellipse-builder's az parameter is 180° off
      // TRUE azimuth (its sin_dec = -cos(lat)·cos(az) convention puts az=0 on the
      // true-SOUTH horizon point; az=90 is genuinely east). The matplotlib poster
      // targeted "Northern"→0 / "Southern"→180 and therefore printed N and S
      // SWAPPED for every location — verified against the sky (from London,
      // Orion sits at the map's bottom edge, which is the southern horizon).
      // Correct mapping: south→0, east→90, north→180, west→270.
      const targets: [string, number][] = [["SOUTHERN HORIZON", 0], ["EASTERN HORIZON", 90], ["NORTHERN HORIZON", 180], ["WESTERN HORIZON", 270]];
      const anchorIdx = (t: number) => { let bi = 0, bd = 1e9; for (let i = 0; i < az.length; i++) { const d = Math.abs(az[i] - t); if (d < bd) { bd = d; bi = i; } } return bi; };
      let bottomTarget = 0, minY = 1e9;                              // the label sitting lowest -> inset instead of outset
      for (const [, t] of targets) { const j = anchorIdx(t); if (hy[j] < minY) { minY = hy[j]; bottomTarget = t; } }
      const rcH = charRad(HORIZON.fs);
      ctx.fillStyle = th.horizonLabel; ctx.font = `${(HORIZON.fs * F).toFixed(1)}px ${labelFont}`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      for (let [text, azTarget] of targets) {
        const idxC = anchorIdx(azTarget), arcCenter = arc[idxC];
        const idxPrev = (idxC - 1 + hx.length) % hx.length, idxNext = (idxC + 1) % hx.length;
        if (hx[idxNext] - hx[idxPrev] < 0) text = [...text].reverse().join("");   // keep text upright on the far side
        const start = arcCenter - (text.length - 1) * charSpacing / 2;
        for (let i = 0; i < text.length; i++) {
          let s = (start + i * charSpacing) % total; if (s < 0) s += total;
          let j = 0; while (j < arc.length - 1 && arc[j + 1] <= s) j++;
          j = Math.max(0, Math.min(j, hx.length - 2));
          const t = (s - arc[j]) / ((arc[j + 1] - arc[j]) || 1e-10);
          const cx = hx[j] + t * (hx[j + 1] - hx[j]), cy = hy[j] + t * (hy[j + 1] - hy[j]);
          let angle = Math.atan2(hy[j + 1] - hy[j], hx[j + 1] - hx[j]) * 180 / Math.PI;
          if (angle > 90 || angle < -90) angle += 180;
          const rr = Math.hypot(cx, cy) || 1e-10;
          const inset = azTarget === bottomTarget || Math.abs(lat) > 85;
          const off = inset ? -HORIZON.bottomInset : HORIZON.radialOffset;
          const lx = cx + off * (cx / rr), ly = cy + off * (cy / rr);
          placed.push({ x: lx, y: ly, r: rcH });                       // claim space
          const [px, py] = toPx(lx, ly);
          ctx.save(); ctx.translate(px, py); ctx.rotate(-angle * D2R); ctx.fillText(text[i], 0, 0); ctx.restore();
        }
      }
    }

    // ── place ALL labels by importance: (horizon/rising already claimed above)
    // named stars → bodies → constellations ──
    // (v2 change vs matplotlib: a Moon/planet label now wins over a constellation
    // name when space is tight — the rarer, more meaningful label survives.)
    for (const [text, dx, dy] of namedLabels)
      drawArcLabel(text, dx, dy, th.namedStar, NAMED.labelFs, NAMED.labelOffset);

    for (const [text, dx, dy, fs, off] of bodyLabels)
      drawArcLabel(text, dx, dy, PLANET_COLORS[text] || "#fff", fs, off);

    if (settings.showConstellationLabels) {
      for (const c of CONSTELLATIONS) {
        let sx = 0, sy = 0, n = 0;
        for (const [a, b] of c.seg) {
          const pa = posD[a], pb = posD[b]; if (!pa || !pb) continue;
          if (Math.hypot(pa[0], pa[1]) > discR || Math.hypot(pb[0], pb[1]) > discR) continue;
          if (Math.hypot(pa[0] - pb[0], pa[1] - pb[1]) > CONST.maxSegment) continue;
          sx += (pa[0] + pb[0]) / 2; sy += (pa[1] + pb[1]) / 2; n++;
        }
        if (n > 0) drawArcLabel(c.name, sx / n, sy / n, settings.constColor ? th.constLabel : th.constLabel, CONST.labelFs, CONST.labelOffset);
      }
    }

    // Sun core + Moon disc on top of the arc labels (poster z-order 6-7 > label 5)
    for (const t of deferredTop) {
      if (t.kind === "sun") {
        ctx.fillStyle = SUN.coreColor; ctx.beginPath(); ctx.arc(t.x, t.y, t.base * SUN.coreMult, 0, Math.PI * 2); ctx.fill();
      } else {
        const frac = t.frac!, base = t.base;
        ctx.fillStyle = MOON.litColor; ctx.beginPath(); ctx.arc(t.x, t.y, base, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = MOON.darkColor; ctx.beginPath();
        ctx.arc(t.x, t.y, base, t.darkLeft ? Math.PI / 2 : -Math.PI / 2, t.darkLeft ? 3 * Math.PI / 2 : Math.PI / 2); ctx.fill();
        const ew = Math.abs(Math.cos(Math.PI * frac)) * base;
        ctx.fillStyle = frac < 0.5 ? MOON.darkColor : MOON.litColor;
        ctx.beginPath(); ctx.ellipse(t.x, t.y, ew, base, 0, 0, Math.PI * 2); ctx.fill();
      }
    }

    ctx.restore(); // end clip

    // ── outer disc border ──
    // Canvas strokes a thin line more opaquely than matplotlib's Agg antialiasing,
    // so a 1pt ring reads heavier than the poster's. ~0.5 alpha matches its coverage.
    const EDGE_AA = 0.5;
    ctx.globalAlpha = EDGE_AA;
    ctx.strokeStyle = th.outerEdge; ctx.lineWidth = RC.SKY.outer_edge_width * F;
    ctx.beginPath(); ctx.arc(CX, CY, R, 0, Math.PI * 2); ctx.stroke();
    if (!zenith) {                                        // horizon ellipse edge
      ctx.strokeStyle = th.horizonEdge; ctx.lineWidth = RC.SKY.horizon_edge_width * F; ctx.beginPath();
      horizonVerts.forEach(([x, y], i) => { const [px, py] = toPx(x, y); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); });
      ctx.closePath(); ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // ── title / dedication / location — matplotlib positions & sizing ──
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    const titleColor = settings.titleColor || th.title;
    const occColor = settings.occasionColor || th.occasion;

    // title: auto-split long single lines, shrink past threshold
    if (settings.title) {
      let t = settings.title;
      if (!t.includes("\n") && t.length > TITLE.threshold) {
        const mid = Math.floor(t.length / 2);
        const left = t.lastIndexOf(" ", mid), right = t.indexOf(" ", mid);
        const at = left === -1 ? right : right === -1 ? left : (mid - left <= right - mid ? left : right);
        if (at > 0) t = t.slice(0, at) + "\n" + t.slice(at + 1);
      }
      const lines = t.split("\n");
      const longest = Math.max(...lines.map(l => l.length));
      const fs = longest > TITLE.threshold ? Math.max(TITLE.fsMin, Math.floor(TITLE.fsMax * TITLE.threshold / longest)) : TITLE.fsMax;
      const titleY = (1 - (MAP.bottom + MAP.h + 1.0) / 2) * H;
      const lineH = fs * F * 1.15;
      // matplotlib registers these variable/script faces at a single instance, so
      // fontweight='bold' is a no-op on the poster — render regular to match.
      ctx.font = `${(fs * F).toFixed(1)}px ${FONT_STACK[settings.titleFont || "serif"] || FONT_STACK["serif"]}`;
      ctx.fillStyle = titleColor;
      lines.forEach((l, i) => ctx.fillText(l, CX, titleY + (i - (lines.length - 1) / 2) * lineH));
    }

    // location line
    const locLine = [settings.location, settings.dateStr, settings.timeStr].filter(Boolean).join("  •  ");
    if (locLine) {
      ctx.font = `${(LOCATION.fs * F).toFixed(1)}px ${FONT_STACK["sans-serif"]}`;
      ctx.fillStyle = th.location;
      ctx.fillText(locLine, CX, (1 - (MAP.bottom - LOCATION.mapOffset)) * H);
    }

    // dedication: word-wrap, shrink past threshold
    if (settings.dedication) {
      let lines = wrapText(settings.dedication, OCCASION.wrapWidth);
      if (lines.length > OCCASION.maxLines) lines = wrapText(settings.dedication, Math.max(OCCASION.wrapWidth, Math.ceil(settings.dedication.length / OCCASION.maxLines)));
      const longest = Math.max(...lines.map(l => l.length));
      let fs = longest > OCCASION.threshold ? Math.max(OCCASION.fsMin, Math.floor(OCCASION.fsMax * OCCASION.threshold / longest)) : OCCASION.fsMax;
      if (lines.length >= 3) fs = Math.min(fs, OCCASION.fsMin + 6);
      const occY = (1 - MAP.bottom / 2) * H, lineH = fs * F * 1.2;
      ctx.font = `${(fs * F).toFixed(1)}px ${FONT_STACK[settings.occasionFont || "Alex Brush"] || FONT_STACK["Alex Brush"]}`;
      ctx.fillStyle = occColor;
      lines.forEach((l, i) => ctx.fillText(l, CX, occY + (i - (lines.length - 1) / 2) * lineH));
    }

    // Complete draw (sky present, fonts loaded) — signal the render worker.
    if (fontsReady && onRendered) onRendered();
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [sky, settings, fontsReady, ppi, exactPixels, onRendered]);

  return <canvas ref={ref} className={className} />;
}

function wrapText(text: string, width: number): string[] {
  const words = text.split(/\s+/); const lines: string[] = []; let line = "";
  for (const w of words) {
    if (line && (line + " " + w).length > width) { lines.push(line); line = w; }
    else line = line ? line + " " + w : w;
  }
  if (line) lines.push(line);
  return lines.length ? lines : [text];
}
