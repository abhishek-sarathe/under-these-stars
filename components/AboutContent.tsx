"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export default function AboutContent() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "radial-gradient(ellipse at top, #1B2D4F 0%, #080E1A 60%)",
      paddingTop: "80px", paddingBottom: "80px",
    }}>

      {/* ══════════════════════════════════════════════════════════
          HERO
          ══════════════════════════════════════════════════════════ */}
      <section style={{ maxWidth: "960px", margin: "0 auto", padding: "0 24px" }}>
        <motion.div {...fadeUp} style={{ textAlign: "center", marginBottom: "56px" }}>
          <p style={{
            color: "#C8A96E", fontSize: "12px", fontWeight: 700,
            letterSpacing: "5px", textTransform: "uppercase", marginBottom: "16px",
          }}>
            What is a star map?
          </p>
          <h1 style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontSize: "clamp(28px, 5vw, 50px)", fontWeight: 700,
            color: "white", lineHeight: 1.15, marginBottom: "20px",
          }}>
            The exact sky from your<br />
            <span style={{ color: "#C8A96E", fontStyle: "italic" }}>most meaningful moment</span>
          </h1>
          <p style={{
            fontSize: "clamp(16px, 2vw, 18px)", color: "rgba(138,175,212,0.75)",
            lineHeight: 1.7, maxWidth: "600px", margin: "0 auto",
          }}>
            A star map is an astronomical record of exactly where every star, planet, Sun and Moon
            were positioned at a specific moment in time — printed as a beautiful, frameable poster.
            Pick any date. Any city. We compute the real sky and render it for you.
          </p>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          YOUR SKY — Birthday poster (Dark Navy)
          ══════════════════════════════════════════════════════════ */}
      <section style={{ maxWidth: "960px", margin: "0 auto 80px", padding: "0 24px" }}>
        <motion.div {...fadeUp} style={{ textAlign: "center", marginBottom: "40px" }}>
          <div style={{
            display: "inline-block", padding: "4px 14px", borderRadius: "20px",
            background: "rgba(200,169,110,0.1)", border: "1px solid rgba(200,169,110,0.3)",
            fontSize: "12px", fontWeight: 700, color: "#C8A96E",
            letterSpacing: "2px", textTransform: "uppercase", marginBottom: "16px",
          }}>
            Map style 1
          </div>
          <h2 style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 700,
            color: "white", marginBottom: "10px",
          }}>
            Your Sky
          </h2>
          <p style={{
            fontSize: "16px", color: "rgba(138,175,212,0.7)",
            maxWidth: "520px", margin: "0 auto",
          }}>
            The sky exactly as you would have seen it — looking straight up from your location at that moment. Centre is directly above your head. Edge is your horizon.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{ position: "relative", maxWidth: "480px", margin: "0 auto" }}
        >
          <div style={{
            borderRadius: "16px", overflow: "hidden",
            border: "1px solid rgba(200,169,110,0.2)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
          }}>
            <Image
              src="/poster-birthday.png"
              alt="Your Sky map — birthday poster showing the night sky from Jabalpur on 1st January 1997"
              width={480} height={672}
              style={{ width: "100%", height: "auto", display: "block" }}
              priority
            />
          </div>

          {/* Callout: AI Title */}
          <div className="about-callout" style={{
            position: "absolute", top: "1%", right: "-12px",
            background: "rgba(8,14,26,0.92)", border: "1px solid rgba(200,169,110,0.4)",
            borderRadius: "10px", padding: "10px 14px", maxWidth: "180px",
            backdropFilter: "blur(8px)",
          }}>
            <p style={{ fontSize: "11px", fontWeight: 700, color: "#C8A96E", margin: "0 0 3px", letterSpacing: "1px", textTransform: "uppercase" }}>
              AI-generated title
            </p>
            <p style={{ fontSize: "12px", color: "rgba(138,175,212,0.7)", margin: 0, lineHeight: 1.4 }}>
              Poetic &amp; personal — or write your own
            </p>
          </div>

          {/* Callout: Named stars (green) */}
          <div className="about-callout" style={{
            position: "absolute", top: "30%", left: "-12px",
            background: "rgba(8,14,26,0.92)", border: "1px solid rgba(144,238,144,0.4)",
            borderRadius: "10px", padding: "10px 14px", maxWidth: "180px",
            backdropFilter: "blur(8px)",
          }}>
            <p style={{ fontSize: "11px", fontWeight: 700, color: "#90EE90", margin: "0 0 3px", letterSpacing: "1px", textTransform: "uppercase" }}>
              Green labels = Named stars
            </p>
            <p style={{ fontSize: "12px", color: "rgba(138,175,212,0.7)", margin: 0, lineHeight: 1.4 }}>
              Sirius, Polaris, Betelgeuse — with spectral glow
            </p>
          </div>

          {/* Callout: Constellation lines */}
          <div className="about-callout" style={{
            position: "absolute", top: "48%", right: "-12px",
            background: "rgba(8,14,26,0.92)", border: "1px solid rgba(232,168,130,0.4)",
            borderRadius: "10px", padding: "10px 14px", maxWidth: "180px",
            backdropFilter: "blur(8px)",
          }}>
            <p style={{ fontSize: "11px", fontWeight: 700, color: "#E8A882", margin: "0 0 3px", letterSpacing: "1px", textTransform: "uppercase" }}>
              Lines &amp; white labels
            </p>
            <p style={{ fontSize: "12px", color: "rgba(138,175,212,0.7)", margin: 0, lineHeight: 1.4 }}>
              88 constellation patterns — Orion, Ursa Major, Cassiopeia...
            </p>
          </div>

          {/* Callout: Location, Date, Time */}
          <div className="about-callout" style={{
            position: "absolute", bottom: "14%", left: "-12px",
            background: "rgba(8,14,26,0.92)", border: "1px solid rgba(138,175,212,0.4)",
            borderRadius: "10px", padding: "10px 14px", maxWidth: "180px",
            backdropFilter: "blur(8px)",
          }}>
            <p style={{ fontSize: "11px", fontWeight: 700, color: "#8AAFD4", margin: "0 0 3px", letterSpacing: "1px", textTransform: "uppercase" }}>
              Place · Date · Time
            </p>
            <p style={{ fontSize: "12px", color: "rgba(138,175,212,0.7)", margin: 0, lineHeight: 1.4 }}>
              Your exact moment recorded forever
            </p>
          </div>

          {/* Callout: Dedication */}
          <div className="about-callout" style={{
            position: "absolute", bottom: "2%", right: "-12px",
            background: "rgba(8,14,26,0.92)", border: "1px solid rgba(244,164,96,0.4)",
            borderRadius: "10px", padding: "10px 14px", maxWidth: "180px",
            backdropFilter: "blur(8px)",
          }}>
            <p style={{ fontSize: "11px", fontWeight: 700, color: "#F4A460", margin: "0 0 3px", letterSpacing: "1px", textTransform: "uppercase" }}>
              Dedication text
            </p>
            <p style={{ fontSize: "12px", color: "rgba(138,175,212,0.7)", margin: 0, lineHeight: 1.4 }}>
              AI-written or your own personal message
            </p>
          </div>

          <style>{`
            @media (max-width: 640px) {
              .about-callout { display: none !important; }
              .about-mobile-labels { display: grid !important; }
            }
          `}</style>
        </motion.div>

        {/* Mobile-only labels — shown as a clean grid below the poster */}
        <div className="about-mobile-labels" style={{
          display: "none",
          gridTemplateColumns: "1fr 1fr",
          gap: "10px", marginTop: "16px", maxWidth: "480px", marginLeft: "auto", marginRight: "auto",
        }}>
          {[
            { color: "#C8A96E", label: "AI-generated title", desc: "Poetic & personal" },
            { color: "#90EE90", label: "Green = Named stars", desc: "Sirius, Polaris, Betelgeuse" },
            { color: "#E8A882", label: "Lines = Constellations", desc: "88 patterns mapped" },
            { color: "#8AAFD4", label: "Place · Date · Time", desc: "Your exact moment" },
            { color: "#F4A460", label: "Dedication text", desc: "AI or your own message" },
          ].map((item, i) => (
            <div key={i} style={{
              padding: "10px 12px", borderRadius: "10px",
              background: "rgba(8,14,26,0.8)",
              border: `1px solid ${item.color}30`,
            }}>
              <p style={{ fontSize: "11px", fontWeight: 700, color: item.color, margin: "0 0 2px", letterSpacing: "0.5px", textTransform: "uppercase" }}>
                {item.label}
              </p>
              <p style={{ fontSize: "11px", color: "rgba(138,175,212,0.6)", margin: 0, lineHeight: 1.3 }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <motion.p {...fadeUp} style={{
          textAlign: "center", fontSize: "14px",
          color: "rgba(138,175,212,0.5)", maxWidth: "480px", margin: "20px auto 0",
          lineHeight: 1.6,
        }}>
          Only stars above the horizon at your location are shown — the same date in Mumbai and Delhi produces a different map.
        </motion.p>
      </section>

      {/* ══════════════════════════════════════════════════════════
          ALL STARS — Launch poster (Light theme)
          ══════════════════════════════════════════════════════════ */}
      <section style={{ maxWidth: "960px", margin: "0 auto 80px", padding: "0 24px" }}>
        <motion.div {...fadeUp} style={{ textAlign: "center", marginBottom: "40px" }}>
          <div style={{
            display: "inline-block", padding: "4px 14px", borderRadius: "20px",
            background: "rgba(200,169,110,0.1)", border: "1px solid rgba(200,169,110,0.3)",
            fontSize: "12px", fontWeight: 700, color: "#C8A96E",
            letterSpacing: "2px", textTransform: "uppercase", marginBottom: "16px",
          }}>
            Map style 2
          </div>
          <h2 style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 700,
            color: "white", marginBottom: "10px",
          }}>
            All Stars
          </h2>
          <p style={{
            fontSize: "16px", color: "rgba(138,175,212,0.7)",
            maxWidth: "540px", margin: "0 auto",
          }}>
            The entire celestial sphere at your moment — every star and constellation in the universe, above and below your horizon, flattened into a circle.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{ position: "relative", maxWidth: "480px", margin: "0 auto" }}
        >
          <div style={{
            borderRadius: "16px", overflow: "hidden",
            border: "1px solid rgba(200,169,110,0.2)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
          }}>
            <Image
              src="/poster-launch.png"
              alt="All Stars map — full celestial sphere showing every constellation, Light theme"
              width={480} height={672}
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </div>

          {/* Callout: Above horizon — inner bright zone */}
          <div className="about-callout" style={{
            position: "absolute", top: "28%", left: "-12px",
            background: "rgba(8,14,26,0.92)", border: "1px solid rgba(200,169,110,0.4)",
            borderRadius: "10px", padding: "10px 14px", maxWidth: "190px",
            backdropFilter: "blur(8px)",
          }}>
            <p style={{ fontSize: "11px", fontWeight: 700, color: "#C8A96E", margin: "0 0 3px", letterSpacing: "1px", textTransform: "uppercase" }}>
              Inner bright zone
            </p>
            <p style={{ fontSize: "12px", color: "rgba(138,175,212,0.7)", margin: 0, lineHeight: 1.4 }}>
              Stars above your horizon — what was visible to you that night
            </p>
          </div>

          {/* Callout: Below horizon — outer ring */}
          <div className="about-callout" style={{
            position: "absolute", top: "18%", right: "-12px",
            background: "rgba(8,14,26,0.92)", border: "1px solid rgba(200,169,110,0.4)",
            borderRadius: "10px", padding: "10px 14px", maxWidth: "190px",
            backdropFilter: "blur(8px)",
          }}>
            <p style={{ fontSize: "11px", fontWeight: 700, color: "#C8A96E", margin: "0 0 3px", letterSpacing: "1px", textTransform: "uppercase" }}>
              Outer ring
            </p>
            <p style={{ fontSize: "12px", color: "rgba(138,175,212,0.7)", margin: 0, lineHeight: 1.4 }}>
              Stars below the horizon — the rest of the celestial sphere
            </p>
          </div>

          {/* Callout: Horizon labels */}
          <div className="about-callout" style={{
            position: "absolute", top: "45%", right: "-12px",
            background: "rgba(8,14,26,0.92)", border: "1px solid rgba(25,219,222,0.3)",
            borderRadius: "10px", padding: "10px 14px", maxWidth: "185px",
            backdropFilter: "blur(8px)",
          }}>
            <p style={{ fontSize: "11px", fontWeight: 700, color: "#19DBDE", margin: "0 0 3px", letterSpacing: "1px", textTransform: "uppercase" }}>
              Horizon labels
            </p>
            <p style={{ fontSize: "12px", color: "rgba(138,175,212,0.7)", margin: 0, lineHeight: 1.4 }}>
              N/S/E/W mark where the horizon was from your location
            </p>
          </div>

          {/* Callout: Rising/Setting */}
          <div className="about-callout" style={{
            position: "absolute", top: "58%", left: "-12px",
            background: "rgba(8,14,26,0.92)", border: "1px solid rgba(204,229,12,0.3)",
            borderRadius: "10px", padding: "10px 14px", maxWidth: "180px",
            backdropFilter: "blur(8px)",
          }}>
            <p style={{ fontSize: "11px", fontWeight: 700, color: "#CCE50C", margin: "0 0 3px", letterSpacing: "1px", textTransform: "uppercase" }}>
              Rising &amp; Setting
            </p>
            <p style={{ fontSize: "12px", color: "rgba(138,175,212,0.7)", margin: 0, lineHeight: 1.4 }}>
              Stars crossing the horizon at that exact moment
            </p>
          </div>
        </motion.div>

        {/* Mobile-only labels for All Stars */}
        <div className="about-mobile-labels" style={{
          display: "none",
          gridTemplateColumns: "1fr 1fr",
          gap: "10px", marginTop: "16px", maxWidth: "480px", marginLeft: "auto", marginRight: "auto",
        }}>
          {[
            { color: "#C8A96E", label: "Inner bright zone", desc: "Stars above your horizon" },
            { color: "#C8A96E", label: "Outer ring", desc: "Stars below the horizon" },
            { color: "#19DBDE", label: "Horizon labels", desc: "N/S/E/W compass directions" },
            { color: "#CCE50C", label: "Rising & Setting", desc: "Stars crossing the horizon" },
          ].map((item, i) => (
            <div key={i} style={{
              padding: "10px 12px", borderRadius: "10px",
              background: "rgba(8,14,26,0.8)",
              border: `1px solid ${item.color}30`,
            }}>
              <p style={{ fontSize: "11px", fontWeight: 700, color: item.color, margin: "0 0 2px", letterSpacing: "0.5px", textTransform: "uppercase" }}>
                {item.label}
              </p>
              <p style={{ fontSize: "11px", color: "rgba(138,175,212,0.6)", margin: 0, lineHeight: 1.3 }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <motion.p {...fadeUp} style={{
          textAlign: "center", fontSize: "14px",
          color: "rgba(138,175,212,0.5)", maxWidth: "480px", margin: "20px auto 0",
          lineHeight: 1.6,
        }}>
          All Stars shows the grand picture — the complete universe frozen at your moment. Not sure which style? Get both and decide after.
        </motion.p>
      </section>

      {/* ══════════════════════════════════════════════════════════
          STATS STRIP — "Not an illustration"
          ══════════════════════════════════════════════════════════ */}
      <section style={{
        background: "rgba(200,169,110,0.04)",
        borderTop: "1px solid rgba(200,169,110,0.1)",
        borderBottom: "1px solid rgba(200,169,110,0.1)",
        padding: "56px 24px", marginBottom: "80px",
      }}>
        <motion.div {...fadeUp} style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
          <h2 style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontSize: "clamp(22px, 3.5vw, 32px)", fontWeight: 700,
            color: "white", marginBottom: "24px",
          }}>
            Not an illustration. An astronomical calculation.
          </h2>
          <p style={{
            fontSize: "16px", color: "rgba(138,175,212,0.75)",
            lineHeight: 1.8, maxWidth: "600px", margin: "0 auto 36px",
          }}>
            Most star maps online are decorative art with stars scattered randomly. Ours are computed from NASA&apos;s DE440 planetary ephemeris and the Hipparcos catalog — the same datasets professional astronomers use.
          </p>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            gap: "16px", maxWidth: "660px", margin: "0 auto",
          }}>
            {[
              { num: "4,995", label: "Real stars plotted" },
              { num: "88", label: "Constellations mapped" },
              { num: "7", label: "Planets + Sun & Moon" },
              { num: "300", label: "DPI print resolution" },
            ].map((item, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                style={{
                  padding: "20px 16px", borderRadius: "12px",
                  background: "rgba(27,45,79,0.3)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <p style={{
                  fontFamily: "var(--font-playfair), Georgia, serif",
                  fontSize: "28px", fontWeight: 700, color: "#C8A96E", margin: "0 0 4px",
                }}>{item.num}</p>
                <p style={{ fontSize: "13px", color: "rgba(138,175,212,0.6)", margin: 0 }}>{item.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          WHAT'S ON YOUR POSTER — detailed but scannable
          ══════════════════════════════════════════════════════════ */}
      <section style={{ maxWidth: "720px", margin: "0 auto 80px", padding: "0 24px" }}>
        <motion.div {...fadeUp} style={{ textAlign: "center", marginBottom: "40px" }}>
          <h2 style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontSize: "clamp(22px, 3.5vw, 32px)", fontWeight: 700,
            color: "white", marginBottom: "12px",
          }}>
            What&apos;s on your poster
          </h2>
          <p style={{ fontSize: "15px", color: "rgba(138,175,212,0.55)" }}>
            Everything is real, computed, and customisable.
          </p>
        </motion.div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {[
            { icon: "⟋", title: "Constellations", color: "#E8A882",
              desc: "Constellations are patterns of stars named by ancient astronomers — Orion, Ursa Major, Scorpius. The 88 most recognisable ones are drawn with connecting lines and curved labels. These patterns guided navigators and poets for thousands of years. You can toggle lines and labels independently." },
            { icon: "★", title: "Named stars", color: "#90EE90",
              desc: "About 30 famous stars get special treatment — Sirius (the brightest), Polaris (the North Star), Betelgeuse, Vega, Arcturus. They appear with a subtle spectral glow matching their real colour (blue for hot stars, red for cool ones) and a green label." },
            { icon: "☀", title: "Sun, Moon & Planets", color: "#FFF176",
              desc: "Mercury, Venus, Mars, Jupiter and Saturn are at their exact positions, colour-coded by their real hues. The Sun appears as a glowing disc — even in daytime (because the universe doesn't care what time it is). The Moon is drawn in its exact phase for your date — the same crescent, half, or full moon that hung over you that night." },
            { icon: "◎", title: "Horizon & directions", color: "#19DBDE",
              desc: "On the All Stars map, a horizon ellipse separates visible sky from stars below it. N/S/E/W labels mark compass directions. Stars crossing the horizon are labelled as rising or setting in yellow-green." },
          ].map((item, i) => (
            <motion.div key={i} {...fadeUp} style={{
              padding: "20px 24px", borderRadius: "14px",
              background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)",
            }}>
              <p style={{ fontSize: "15px", fontWeight: 700, color: "white", margin: "0 0 8px" }}>
                <span style={{ color: item.color }}>{item.icon}</span> &nbsp;{item.title}
              </p>
              <p style={{ fontSize: "14px", color: "rgba(138,175,212,0.65)", margin: 0, lineHeight: 1.7 }}>
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          CUSTOMISATION — everything you can change
          ══════════════════════════════════════════════════════════ */}
      <section style={{ maxWidth: "720px", margin: "0 auto 80px", padding: "0 24px" }}>
        <motion.div {...fadeUp} style={{ textAlign: "center", marginBottom: "40px" }}>
          <h2 style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontSize: "clamp(22px, 3.5vw, 32px)", fontWeight: 700,
            color: "white", marginBottom: "12px",
          }}>
            Make it completely yours
          </h2>
          <p style={{ fontSize: "15px", color: "rgba(138,175,212,0.55)" }}>
            Every element is customisable. We pick the best defaults, but you have full control.
          </p>
        </motion.div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "14px",
        }}>
          {[
            { label: "6 colour themes", detail: "Dark Navy, Midnight Black, Sepia, Vintage, Light, Burgundy" },
            { label: "Title", detail: "AI-generated, pick from suggestions, or write your own" },
            { label: "Dedication line", detail: "AI-written warm message or your custom text" },
            { label: "Title & dedication fonts", detail: "Playfair, Cinzel, Dancing Script, Raleway, Montserrat and more" },
            { label: "Colours", detail: "Title, dedication, background, constellation lines — all customisable" },
            { label: "Star density", detail: "From minimal bright stars to a dense star field" },
            { label: "Constellation lines & labels", detail: "Toggle independently — lines only, labels only, or both" },
            { label: "Planet, Sun, Moon sizes", detail: "Adjust the visual prominence of each body" },
            { label: "Named star labels", detail: "Show or hide star name labels" },
            { label: "Location format", detail: "City only, City + Country, Full address, or Coordinates" },
          ].map((item, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              style={{
                padding: "16px 18px", borderRadius: "12px",
                background: "rgba(200,169,110,0.04)",
                border: "1px solid rgba(200,169,110,0.12)",
              }}
            >
              <p style={{ fontSize: "14px", fontWeight: 600, color: "#C8A96E", margin: "0 0 4px" }}>
                {item.label}
              </p>
              <p style={{ fontSize: "12px", color: "rgba(138,175,212,0.55)", margin: 0, lineHeight: 1.5 }}>
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          WHAT YOU RECEIVE
          ══════════════════════════════════════════════════════════ */}
      <section style={{ maxWidth: "720px", margin: "0 auto 80px", padding: "0 24px" }}>
        <motion.div {...fadeUp} style={{
          borderRadius: "16px", overflow: "hidden",
          border: "1px solid rgba(200,169,110,0.2)",
          background: "rgba(200,169,110,0.04)",
        }}>
          <div style={{ padding: "32px 28px" }}>
            <h2 style={{
              fontFamily: "var(--font-playfair), Georgia, serif",
              fontSize: "22px", fontWeight: 700,
              color: "white", marginBottom: "20px",
            }}>
              What you receive
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {[
                { format: "PNG", use: "Digital frames, social sharing, home printing" },
                { format: "PDF", use: "Professional print shops — optimised for A4 matte or satin paper" },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                  <span style={{
                    padding: "8px 14px", borderRadius: "8px", fontSize: "13px",
                    fontWeight: 700, letterSpacing: "1px",
                    background: "rgba(200,169,110,0.15)", color: "#C8A96E", flexShrink: 0,
                  }}>
                    {item.format}
                  </span>
                  <p style={{ fontSize: "14px", color: "rgba(138,175,212,0.7)", margin: 0 }}>
                    {item.use}
                  </p>
                </div>
              ))}
            </div>

            <div style={{
              marginTop: "24px", padding: "14px 16px", borderRadius: "10px",
              background: "rgba(29,158,117,0.08)",
              border: "1px solid rgba(29,158,117,0.2)",
              fontSize: "13px", color: "rgba(138,175,212,0.7)", lineHeight: 1.6,
            }}>
              Delivered instantly to your email after payment.
            </div>
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          CTA — subtle gift angle
          ══════════════════════════════════════════════════════════ */}
      <motion.section {...fadeUp} style={{
        textAlign: "center", maxWidth: "560px",
        margin: "0 auto", padding: "0 24px",
      }}>
        <h2 style={{
          fontFamily: "var(--font-playfair), Georgia, serif",
          fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 700,
          color: "white", marginBottom: "12px",
        }}>
          Every moment has a sky.
        </h2>
        <p style={{
          fontSize: "16px", color: "rgba(138,175,212,0.65)",
          lineHeight: 1.7, marginBottom: "14px",
        }}>
          Birthdays, weddings, first dates, the day your child arrived — the stars were there, silently watching.
        </p>
        <p style={{
          fontSize: "15px", color: "rgba(138,175,212,0.5)",
          lineHeight: 1.7, marginBottom: "32px", fontStyle: "italic",
        }}>
          Some people give flowers. Some give jewellery.<br />
          You could give someone the universe from their most important night.
        </p>
        <Link href="/customize" style={{
          display: "inline-flex", alignItems: "center", gap: "10px",
          padding: "18px 44px",
          background: "linear-gradient(135deg, #C8A96E 0%, #E0C080 100%)",
          color: "#080E1A", fontWeight: 700, fontSize: "17px",
          borderRadius: "14px", textDecoration: "none",
          boxShadow: "0 0 40px rgba(200,169,110,0.25)",
        }}>
          Create your star map →
        </Link>
        <p style={{
          marginTop: "16px", fontSize: "13px",
          color: "rgba(138,175,212,0.4)",
        }}>
          PNG + PDF · Print-ready · Instant download
        </p>
      </motion.section>

    </div>
  );
}
