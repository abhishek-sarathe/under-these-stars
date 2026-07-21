"use client";
import React from "react";

// Gold monochrome line-icons — replace colourful OS emojis in the customizer so
// the UI matches the poster's premium engraved-gold aesthetic. Line paths are
// from the Lucide icon set (ISC). `color` follows the button's state (gold when
// idle, dark #080E1A when sitting on a gold fill).
export type GoldIconName =
  | "telescope" | "allstars" | "both"
  | "theme" | "title" | "message" | "stars" | "more"
  | "lock" | "mail" | "printer";

export function GoldIcon({ name, size = 18, color = "#C8A96E", style }: {
  name: GoldIconName; size?: number; color?: string; style?: React.CSSProperties;
}) {
  const p = {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none",
    stroke: color, strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const,
    style: { flexShrink: 0, display: "block", ...style },
    "aria-hidden": true,
  };
  const dot = (cx: number, cy: number) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={1} fill={color} stroke="none" />;

  switch (name) {
    case "telescope": // Your Sky — a crescent moon (the sky above you) + a star
      return (<svg {...p}>
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        <path d="M5 14l.6 1.5 1.5.6-1.5.6L5 18.7l-.6-1.5L2.9 16.6l1.5-.6z" />
      </svg>);
    case "allstars": // All Stars — the full celestial sphere with a star
      return (<svg {...p}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7.5l1 2.4 2.4 1-2.4 1-1 2.4-1-2.4-2.4-1 2.4-1z" />
      </svg>);
    case "both": // Both posters — two overlapping frames (Lucide copy)
      return (<svg {...p}>
        <rect width="13" height="13" x="8" y="8" rx="2" />
        <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
      </svg>);
    case "theme": // Theme — palette
      return (<svg {...p}>
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2Z" />
        {dot(8.5, 7.5)}{dot(13.5, 6.5)}{dot(17, 10.5)}{dot(6.5, 12.5)}
      </svg>);
    case "title": // Title — pencil
      return (<svg {...p}>
        <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
        <path d="m15 5 4 4" />
      </svg>);
    case "message": // Dedication — mail
      return (<svg {...p}>
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>);
    case "stars": // Star controls — sparkles
      return (<svg {...p}>
        <path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-5.9-1.52a.5.5 0 0 1 0-.96l5.9-1.52A2 2 0 0 0 9.94 8.5l1.52-5.9a.5.5 0 0 1 .96 0l1.52 5.9A2 2 0 0 0 15.5 9.94l5.9 1.52a.5.5 0 0 1 0 .96l-5.9 1.52a2 2 0 0 0-1.44 1.44l-1.52 5.9a.5.5 0 0 1-.96 0z" />
        <path d="M20 3v4" /><path d="M22 5h-4" />
      </svg>);
    case "more": // Advanced — sliders
      return (<svg {...p}>
        <line x1="21" x2="14" y1="4" y2="4" /><line x1="10" x2="3" y1="4" y2="4" />
        <line x1="21" x2="12" y1="12" y2="12" /><line x1="8" x2="3" y1="12" y2="12" />
        <line x1="21" x2="16" y1="20" y2="20" /><line x1="12" x2="3" y1="20" y2="20" />
        <line x1="14" x2="14" y1="2" y2="6" /><line x1="8" x2="8" y1="10" y2="14" /><line x1="16" x2="16" y1="18" y2="22" />
      </svg>);
    case "lock":
      return (<svg {...p}><rect width="18" height="11" x="3" y="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>);
    case "mail":
      return (<svg {...p}><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>);
    case "printer":
      return (<svg {...p}><path d="M6 9V2h12v7" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect width="12" height="8" x="6" y="14" rx="1" /></svg>);
  }
}
