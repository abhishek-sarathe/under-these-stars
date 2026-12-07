"use client";

import { useState } from "react";
import Link from "next/link";

// `a` is plain text (also used verbatim in the FAQPage JSON-LD — schema answers
// must stay plain). `links` linkifies keyword substrings of `a` in the VISIBLE
// render only.
type Faq = { q: string; a: string; links?: { href: string; anchor: string }[] };

const FAQS: Faq[] = [
  {
    q: "What is a star map?",
    a: "A star map — also called a night sky poster — is a print showing the exact positions of the stars, constellations, planets, the Sun and the Moon at one specific date, time and place. We compute it from real astronomical data, so it's an accurate snapshot of the sky over your chosen moment, not decorative art.",
  },
  {
    q: "How accurate are your star maps?",
    a: "Every map is computed from NASA's DE440 planetary ephemeris and the Hipparcos star catalogue — the same datasets professional astronomers use — placing 4,995 real stars and 88 constellations at their true positions for your exact moment. You can verify any map against free planetarium software. Most star maps sold online scatter stars decoratively; ours are a real calculation.",
    links: [{ href: "/how-accurate-are-star-maps", anchor: "verify any map against free planetarium software" }],
  },
  {
    q: "Do I get a physical print or a digital file?",
    a: "You receive digital files — a 300 DPI PNG and a print-ready PDF — sent to your email right after payment. You can print them at home or at any local print shop on A4. There is no shipping and no waiting.",
  },
  {
    q: "Can I create a star map for any date and place?",
    a: "Yes. Any date from 1900 onwards — including future dates you're planning for — any city on Earth, and any time of day or night. The sky is computed for that exact moment and location, so the same date in Mumbai and Delhi produces a slightly different map.",
  },
  {
    q: "How much does a personalised star map cost?",
    a: "It's a one-time payment — a single map, or both map styles together for a little more — with the exact price in your local currency shown at checkout. The files are yours forever, with no subscription.",
  },
  {
    q: "What can I customise?",
    a: "You can choose between two map styles (Your Sky and All Stars), six colour themes, your own title and dedication (AI-suggested or written by you), fonts, star density, and which labels to show. Sensible defaults are set for you, so it looks good even if you change nothing.",
  },
  {
    q: "Which occasions suit a star map?",
    a: "Anniversaries, weddings, birthdays, the night you met, engagements, the birth of a child, or any moment worth keeping. It works well as a gift for someone who already has everything.",
    links: [
      { href: "/anniversary-star-map", anchor: "Anniversaries" },
      { href: "/wedding-star-map", anchor: "weddings" },
      { href: "/birthday-star-map", anchor: "birthdays" },
      { href: "/unique-personalised-gifts", anchor: "a gift for someone who already has everything" },
    ],
  },
  {
    q: "Can I get one in time for a last-minute gift?",
    a: "Yes. Because delivery is instant and digital, you can design and download a finished, print-ready star map in a few minutes — even moments before you need it.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" style={{ background: "#0C1624", padding: "100px 24px" }}>
      <div style={{ maxWidth: "760px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "56px" }}>
          <p style={{ color: "#C8A96E", fontSize: "11px", fontWeight: 700, letterSpacing: "5px", textTransform: "uppercase", marginBottom: "14px" }}>
            Questions
          </p>
          <h2 style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "clamp(30px, 4vw, 44px)", fontWeight: 700, color: "white" }}>
            Everything you might ask
          </h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i} style={{
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "12px",
                background: "rgba(27,45,79,0.18)",
                overflow: "hidden",
              }}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  style={{
                    width: "100%", textAlign: "left", cursor: "pointer",
                    background: "transparent", border: "none",
                    padding: "20px 22px", display: "flex",
                    justifyContent: "space-between", alignItems: "center", gap: "16px",
                    color: "white", fontSize: "16px", fontWeight: 600,
                    fontFamily: "var(--font-playfair), Georgia, serif",
                  }}
                >
                  {item.q}
                  <span style={{ color: "#C8A96E", fontSize: "22px", flexShrink: 0, transform: isOpen ? "rotate(45deg)" : "none", transition: "transform 0.25s" }}>+</span>
                </button>
                {/* Answer stays in the DOM; only height animates → crawlers & AI always read it */}
                <div style={{ maxHeight: isOpen ? "600px" : "0", transition: "max-height 0.3s ease", overflow: "hidden" }}>
                  <p style={{ padding: "0 22px 22px", margin: 0, fontSize: "15px", lineHeight: 1.7, color: "rgba(138,175,212,0.8)" }}>
                    {(() => {
                      const links = item.links;
                      if (!links || links.length === 0) return item.a;
                      const escaped = links.map(l => l.anchor.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
                      const parts = item.a.split(new RegExp(`(${escaped.join("|")})`, "g"));
                      return parts.map((part, k) => {
                        const link = links.find(l => l.anchor === part);
                        return link
                          ? <Link key={k} href={link.href} style={{ color: "#C8A96E", textDecoration: "underline", textUnderlineOffset: "2px" }}>{part}</Link>
                          : <span key={k}>{part}</span>;
                      });
                    })()}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* FAQPage JSON-LD generated from the SAME array — cannot drift from the visible content */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map(f => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
    </section>
  );
}