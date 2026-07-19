// AUTO-GENERATED from the backend (src/config.py, constellation_data.py,
// star_names.py) so the client preview can't drift from the matplotlib poster.
// Regenerate with scripts/gen_starmap_data.py — do not edit by hand.

// Every render parameter the matplotlib poster reads, verbatim from config.py.
// The client renderer MUST source values from here (no hard-coded copies) so the
// two renderers can't silently drift. Themes override only colours (themes.ts).
export const RC = {
"FIGURE": {
"width": 10,
"height": 14,
"bg_color": "#0B1426"
},
"MAP": {
"left": 0.05,
"bottom": 0.2,
"width": 0.9,
"height": 0.62,
"bg_color": "#0B1426",
"limit_padding": 0.08
},
"SKY": {
"inner_color": "#0D1B36",
"outer_color": "#1B2D4F",
"horizon_edge_color": "#4A6FA5",
"horizon_edge_width": 0.1,
"outer_edge_color": "#2A4A7F",
"outer_edge_width": 1.0,
"compass_radius_mult": 0.98,
"halo_enabled": true,
"halo_color": "#FFFFFF",
"halo_strength": 0.1,
"halo_size": 1.1
},
"STARS": {
"color": "white",
"alpha": 0.9,
"size_base": 12,
"size_exponent": -0.25,
"size_min": 0.5,
"size_max": 20,
"mag_clamp_low": -2.0,
"mag_clamp_high": 6.5,
"faint_mag_cutoff": 3.5,
"limiting_magnitude": 5.3
},
"NAMED_STAR_STYLE": {
"dot_size_multiplier": 1.2,
"halo_radius_mult": 2.0,
"halo_radius_mult_zenith": 3.0,
"halo_alpha": 0.5,
"halo_core_frac": 0.1,
"halo_base_radius": 0.004,
"label_color": "#90EE90",
"label_fontsize": 10,
"label_offset": 0.02,
"faint_mag_cutoff": 3.5,
"font_scale_base": 6.5,
"show_labels": true
},
"CONSTELLATION": {
"line_color": "#E8A882",
"line_width": 1,
"above_horizon_alpha": 0.8,
"below_horizon_alpha": 0.5,
"label_color": "#E6E6E6",
"label_fontsize": 9,
"label_offset": 0.025,
"show_labels": true,
"show_lines": true,
"max_visible": 89
},
"ARC_LABEL": {
"char_spacing_base": 0.01,
"font_scale_base": 6.5,
"min_spacing_radius": 0.03,
"collision_radial_threshold": 0.03,
"collision_angular_mult": 0.5,
"char_height_to_plot_units": 0.002,
"straight_radius": 0.2
},
"PLANET": {
"base_radius": 0.025,
"glow_radius_mult": 1.0,
"glow_alpha": 0.55,
"glow_core_frac": 0.12,
"core_mult": 0.35,
"label_fontsize": 7.5,
"label_offset": 0.025,
"show_names": true
},
"SUN": {
"base_radius": 0.04,
"atmos_radius_mult": 4.0,
"atmos_color": "#FFE0A3",
"atmos_alpha": 0.45,
"glow_radius_mult": 1.1,
"glow_color": "#FFF176",
"glow_alpha": 0.95,
"glow_core_frac": 0.15,
"core_mult": 0.3,
"core_color": "white",
"label_fontsize": 7.5,
"label_offset": 0.025
},
"MOON": {
"base_radius": 0.014,
"glow_radius_mult": 5,
"glow_color": "#B0BEC5",
"glow_alpha": 0.5,
"glow_core_frac": 0.1,
"lit_color": "#C6D6E6",
"dark_color": "#2B2F37",
"label_fontsize": 7.5,
"label_offset": 0.028
},
"PLANET_COLORS": {
"Mercury": "#777472",
"Venus": "#FFCC80",
"Mars": "#EF9A9A",
"Jupiter": "#FFCC80",
"Saturn": "#CE93D8",
"Moon": "#B0BEC5",
"Sun": "#FFF176"
},
"TITLE": {
"color": "#C8A96E",
"fontsize_min": 16,
"fontsize_max": 52,
"chars_per_line_threshold": 20,
"fontfamily": "serif"
},
"OCCASION": {
"color": "#C8A96E",
"fontsize_min": 20,
"fontsize_max": 52,
"chars_per_line_threshold": 20,
"wrap_width": 28,
"max_lines": 4,
"fontfamily": "Alex Brush",
"font_path": "assets/fonts/AlexBrush-Regular.ttf"
},
"LOCATION": {
"map_offset": 0.01,
"color": "#8AAFD4",
"fontsize": 14
},
"HORIZON_LABELS": {
"color": "#19DBDE",
"fontsize": 7,
"radial_offset": 0.017,
"arc_divisor": 300,
"zorder": 15,
"show": true,
"bottom_inset": 0.02
},
"RISING_SETTING": {
"color": "#CCE50C",
"fontsize": 10,
"alpha": 0.8,
"char_step": 2.0,
"radius_inset": 0.03,
"zorder": 15,
"show": true
}
} as const;
