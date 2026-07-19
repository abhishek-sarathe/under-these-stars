// AUTO-GENERATED from the backend (src/config.py, constellation_data.py,
// star_names.py) so the client preview can't drift from the matplotlib poster.
// Regenerate with scripts/gen_starmap_data.py — do not edit by hand.

// star size (matplotlib area): 12 * 10^(-0.25*clamp(mag,-2,6.5)), clamp [0.5,20]
export const STAR = { base: 12, exp: -0.25, min: 0.5, max: 20, clampLow: -2, clampHigh: 6.5 };
// density 0-100 -> limiting magnitude: clamp(4.0 + 2.6*d/100, 2.5, 6.0)
export function densityToLimitingMag(d: number){ return Math.max(2.5, Math.min(6.0, 4.0 + (d/100)*2.6)); }
