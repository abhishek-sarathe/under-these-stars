import type { MapFormData } from "@/components/customize/CustomizeFlow";

// Builds the POST body for /api/v1/preview from the customize form state.
// MUST stay in sync with Step2.handleGenerate's inline payload — kept here so
// Step 3 can silently re-fetch a lost preview (e.g. after a page reload) and
// reproduce the exact same render. After a first generate the title/dedication
// are stored as `custom`, so a re-fetch never re-calls the AI and hits the
// backend map-layer cache → deterministic, identical poster.
export function buildPreviewBody(data: MapFormData) {
  // For "both" each map has its own suffixed field (e.g. theme_zenith); for a
  // single map fall back to the unsuffixed key.
  const get = (key: string, mt: "zenith" | "fullsky") => {
    const suffixed = (data as any)[`${key}_${mt}`];
    return suffixed !== undefined ? suffixed : (data as any)[key];
  };

  const mapType = (data.mapType as "zenith" | "fullsky" | "both") || "both";
  const mapsToSend: ("zenith" | "fullsky")[] =
    mapType === "both" ? ["zenith", "fullsky"] : [mapType];

  const perMapFields: Record<string, any> = {};
  for (const mt of mapsToSend) {
    const s = mt === "zenith" ? "z" : "f";
    Object.assign(perMapFields, {
      [`theme_${s}`]                     : get("theme", mt)       || "Dark Navy",
      [`title_option_${s}`]              : get("titleOption", mt) || "AI",
      [`custom_title_${s}`]              : get("customTitle", mt) || "",
      [`wishing_text_${s}`]              : get("wishingText", mt) || "",
      [`title_font_${s}`]                : get("titleFont", mt),
      [`occasion_font_${s}`]             : get("occasionFont", mt),
      [`title_color_${s}`]               : get("titleColor", mt),
      [`occasion_color_${s}`]            : get("occasionColor", mt),
      [`bg_color_${s}`]                  : get("bgColor", mt),
      [`const_color_${s}`]               : get("constColor", mt),
      [`star_density_${s}`]              : get("starDensity", mt) ?? 50,
      [`show_constellations_${s}`]       : get("showConstellations", mt)      ?? true,
      [`show_constellation_labels_${s}`] : get("showConstellationLabels", mt) ?? true,
      [`show_halo_${s}`]                 : get("showHalo", mt)                ?? true,
      [`star_size_${s}`]                 : get("starSize", mt)          ?? 50,
      [`planet_size_${s}`]               : get("planetSize", mt)        ?? 50,
      [`sun_size_${s}`]                  : get("sunSize", mt)           ?? 50,
      [`moon_size_${s}`]                 : get("moonSize", mt)          ?? 50,
      [`show_star_labels_${s}`]          : get("showStarLabels", mt)    ?? true,
      [`show_planet_names_${s}`]         : get("showPlanetNames", mt)   ?? true,
      [`show_sun_label_${s}`]            : get("showSunLabel", mt)      ?? true,
      [`show_moon_label_${s}`]           : get("showMoonLabel", mt)     ?? true,
      [`show_horizon_labels_${s}`]       : get("showHorizonLabels", mt) ?? true,
      [`show_rising_labels_${s}`]        : get("showRisingLabels", mt)  ?? true,
      [`location_format_${s}`]           : get("locationFormat", mt)    || "City, State, Country",
    });
  }

  const h = data.ampm === "PM" ? (data.hour % 12) + 12 : data.hour % 12;
  const time = `${String(h).padStart(2, "0")}:${String(data.minute).padStart(2, "0")}`;

  return {
    lat     : data.lat,
    lon     : data.lon,
    date    : data.date,
    time,
    city    : data.city,
    occasion: data.occasion === "Custom" ? data.customOccasion : data.occasion,
    name    : data.name,
    map_type: mapType,
    ...perMapFields,
  };
}
