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

export default function AboutPage() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "radial-gradient(ellipse at top, #1B2D4F 0%, #080E1A 60%)",
      paddingTop: "80px", paddingBottom: "80px",
    }}>

      {/* ══════════════════════════════════════════════════════════
          SECTION 1: Hero — "Get it in 5 seconds"
          ══════════════════════════════════════════════════════════ */}
      <section style={{ maxWidth: "960px", margin: "0 auto", padding: "0 24px" }}>
        <motion.div {...fadeUp} style={{ textAlign: "center", marginBottom: "56px" }}>
          <p style={{
            color: "#C8A96E", fontSize: "12px", fontWeight: 700,
            letterSpacing: "5px", textTransform: "uppercase", marginBottom: "16px",
          }}>
            What is this?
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
            lineHeight: 1.7, maxWidth: "580px", margin: "0 auto",
          }}>
            Pick any date. Any city. We compute where every star, planet, Sun and Moon
            actually were — and turn it into a poster you can frame.
          </p>
        </motion.div>

        {/* ── Visual explainer: poster with callouts ─────────── */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          style={{
            position: "relative",
            maxWidth: "520px", margin: "0 auto 80px",
          }}
        >
          {/* Poster image */}
          <div style={{
            borderRadius: "16px", overflow: "hidden",
            border: "1px solid rgba(200,169,110,0.2)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
          }}>
            <Image
              src="/poster-sample.png"
              alt="Example star map poster showing the night sky over Jabalpur, India on 1st March 2026"
              width={520} height={728}
              style={{ width: "100%", height: "auto", display: "block" }}
              priority
            />
          </div>

          {/* Callout: Title */}
          <div className="about-callout" style={{
            position: "absolute", top: "2%", right: "-10px",
            background: "rgba(8,14,26,0.9)", border: "1px solid rgba(200,169,110,0.4)",
            borderRadius: "10px", padding: "10px 14px", maxWidth: "180px",
            backdropFilter: "blur(8px)",
          }}>
            <p style={{ fontSize: "11px", fontWeight: 700, color: "#C8A96E", margin: "0 0 3px", letterSpacing: "1px", textTransform: "uppercase" }}>
              AI-generated title
            </p>
            <p style={{ fontSize: "12px", color: "rgba(138,175,212,0.7)", margin: 0, lineHeight: 1.4 }}>
              Poetic &amp; personal to your occasion
            </p>
          </div>

          {/* Callout: Stars */}
          <div className="about-callout" style={{
            position: "absolute", top: "38%", left: "-10px",
            background: "rgba(8,14,26,0.9)", border: "1px solid rgba(200,169,110,0.4)",
            borderRadius: "10px", padding: "10px 14px", maxWidth: "170px",
            backdropFilter: "blur(8px)",
          }}>
            <p style={{ fontSize: "11px", fontWeight: 700, color: "#C8A96E", margin: "0 0 3px", letterSpacing: "1px", textTransform: "uppercase" }}>
              4,995 real stars
            </p>
            <p style={{ fontSize: "12px", color: "rgba(138,175,212,0.7)", margin: 0, lineHeight: 1.4 }}>
              From the Hipparcos catalog used by NASA
            </p>
          </div>

          {/* Callout: Constellations */}
          <div className="about-callout" style={{
            position: "absolute", top: "55%", right: "-10px",
            background: "rgba(8,14,26,0.9)", border: "1px solid rgba(200,169,110,0.4)",
            borderRadius: "10px", padding: "10px 14px", maxWidth: "170px",
            backdropFilter: "blur(8px)",
          }}>
            <p style={{ fontSize: "11px", fontWeight: 700, color: "#C8A96E", margin: "0 0 3px", letterSpacing: "1px", textTransform: "uppercase" }}>
              57 constellations
            </p>
            <p style={{ fontSize: "12px", color: "rgba(138,175,212,0.7)", margin: 0, lineHeight: 1.4 }}>
              Lines &amp; labels, all toggleable
            </p>
          </div>

          {/* Callout: Location line */}
          <div className="about-callout" style={{
            position: "absolute", bottom: "15%", left: "-10px",
            background: "rgba(8,14,26,0.9)", border: "1px solid rgba(200,169,110,0.4)",
            borderRadius: "10px", padding: "10px 14px", maxWidth: "180px",
            backdropFilter: "blur(8px)",
          }}>
            <p style={{ fontSize: "11px", fontWeight: 700, color: "#C8A96E", margin: "0 0 3px", letterSpacing: "1px", textTransform: "uppercase" }}>
              Your moment
            </p>
            <p style={{ fontSize: "12px", color: "rgba(138,175,212,0.7)", margin: 0, lineHeight: 1.4 }}>
              City, date &amp; time — exactly as it happened
            </p>
          </div>

          {/* Mobile: hide callouts that overflow, show on larger screens */}
          <style>{`
            @media (max-width: 600px) {
              .about-callout {
                position: relative !important;
                top: auto !important; left: auto !important;
                right: auto !important; bottom: auto !important;
                max-width: 100% !important;
                margin-top: 10px;
              }
            }
          `}</style>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 2: "Not decoration — real science" strip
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
            We use NASA&apos;s DE440 planetary ephemeris and the Hipparcos star catalog —
            the same datasets professional astronomers use — to compute
            exact positions for any date between 1900 and today.
          </p>

          {/* Quick proof points */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            gap: "16px", maxWidth: "660px", margin: "0 auto",
          }}>
            {[
              { num: "4,995", label: "Real stars plotted" },
              { num: "57", label: "Constellations mapped" },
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
                  fontSize: "28px", fontWeight: 700, color: "#C8A96E",
                  margin: "0 0 4px",
                }}>
                  {item.num}
                </p>
                <p style={{ fontSize: "13px", color: "rgba(138,175,212,0.6)", margin: 0 }}>
                  {item.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 3: Two map types — side by side
          ══════════════════════════════════════════════════════════ */}
      <section style={{ maxWidth: "900px", margin: "0 auto 80px", padding: "0 24px" }}>
        <motion.div {...fadeUp} style={{ textAlign: "center", marginBottom: "48px" }}>
          <h2 style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontSize: "clamp(22px, 3.5vw, 32px)", fontWeight: 700,
            color: "white", marginBottom: "12px",
          }}>
            Two ways to see your sky
          </h2>
          <p style={{ fontSize: "16px", color: "rgba(138,175,212,0.6)", maxWidth: "480px", margin: "0 auto" }}>
            Choose one, or get both and decide which to frame.
          </p>
        </motion.div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "24px",
        }}>
          {/* Your Sky card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{
              borderRadius: "16px", overflow: "hidden",
              border: "1px solid rgba(255,255,255,0.08)",
              background: "rgba(27,45,79,0.15)",
            }}
          >
            <div style={{
              padding: "40px 32px 32px", textAlign: "center",
              background: "radial-gradient(circle at 50% 80%, rgba(200,169,110,0.08) 0%, transparent 70%)",
            }}>
              <div style={{
                width: "120px", height: "120px", borderRadius: "50%", margin: "0 auto 20px",
                border: "2px solid rgba(200,169,110,0.3)",
                display: "flex", alignItems: "center", justifyContent: "center",
                background: "radial-gradient(circle, #0D1B36 0%, #0B1426 100%)",
                fontSize: "48px",
              }}>
                🔭
              </div>
              <h3 style={{
                fontFamily: "var(--font-playfair), Georgia, serif",
                fontSize: "22px", fontWeight: 700, color: "white", marginBottom: "4px",
              }}>
                Your Sky
              </h3>
              <p style={{ fontSize: "13px", color: "#C8A96E", fontWeight: 600, margin: 0 }}>
                What you would have seen looking up
              </p>
            </div>
            <div style={{ padding: "0 28px 32px" }}>
              <p style={{
                fontSize: "14px", color: "rgba(138,175,212,0.7)",
                lineHeight: 1.7, marginBottom: "20px",
              }}>
                Centre = directly above your head. Edge = horizon.
                Only stars visible from your exact location are shown.
                The same date in Mumbai and Delhi produces a different map.
              </p>
              <div style={{
                padding: "12px 16px", borderRadius: "8px",
                background: "rgba(200,169,110,0.06)",
                border: "1px solid rgba(200,169,110,0.15)",
                fontSize: "13px", color: "rgba(200,169,110,0.7)", lineHeight: 1.5,
              }}>
                Best for: birthdays, personal moments — your unique sky
              </div>
            </div>
          </motion.div>

          {/* All Stars card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{
              borderRadius: "16px", overflow: "hidden",
              border: "1px solid rgba(255,255,255,0.08)",
              background: "rgba(27,45,79,0.15)",
            }}
          >
            <div style={{
              padding: "40px 32px 32px", textAlign: "center",
              background: "radial-gradient(circle at 50% 80%, rgba(200,169,110,0.08) 0%, transparent 70%)",
            }}>
              <div style={{
                width: "120px", height: "120px", borderRadius: "50%", margin: "0 auto 20px",
                border: "2px solid rgba(200,169,110,0.3)",
                display: "flex", alignItems: "center", justifyContent: "center",
                background: "radial-gradient(circle, #0D1B36 0%, #0B1426 100%)",
                fontSize: "48px",
              }}>
                🌌
              </div>
              <h3 style={{
                fontFamily: "var(--font-playfair), Georgia, serif",
                fontSize: "22px", fontWeight: 700, color: "white", marginBottom: "4px",
              }}>
                All Stars
              </h3>
              <p style={{ fontSize: "13px", color: "#C8A96E", fontWeight: 600, margin: 0 }}>
                The entire celestial sphere at your moment
              </p>
            </div>
            <div style={{ padding: "0 28px 32px" }}>
              <p style={{
                fontSize: "14px", color: "rgba(138,175,212,0.7)",
                lineHeight: 1.7, marginBottom: "20px",
              }}>
                Every constellation in the sky — above and below the horizon.
                The full universe flattened into a circle, centred on the north celestial pole.
              </p>
              <div style={{
                padding: "12px 16px", borderRadius: "8px",
                background: "rgba(200,169,110,0.06)",
                border: "1px solid rgba(200,169,110,0.15)",
                fontSize: "13px", color: "rgba(200,169,110,0.7)", lineHeight: 1.5,
              }}>
                Best for: weddings, anniversaries — the grand cosmic picture
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 4: What's on the poster — quick visual list
          ══════════════════════════════════════════════════════════ */}
      <section style={{ maxWidth: "720px", margin: "0 auto 80px", padding: "0 24px" }}>
        <motion.div {...fadeUp}>
          <h2 style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontSize: "clamp(22px, 3.5vw, 32px)", fontWeight: 700,
            color: "white", marginBottom: "12px", textAlign: "center",
          }}>
            What&apos;s on your poster
          </h2>
          <p style={{
            fontSize: "16px", color: "rgba(138,175,212,0.6)",
            textAlign: "center", marginBottom: "40px",
          }}>
            Everything is real, computed, and customisable.
          </p>
        </motion.div>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {[
            { icon: "✦", title: "Stars", desc: "4,995 stars from the Hipparcos catalog, sized by actual brightness" },
            { icon: "⟋", title: "Constellation lines", desc: "57 constellations with connecting lines and arc-curved labels — toggleable" },
            { icon: "☀", title: "Sun & Moon", desc: "Exact position. The Moon shows its correct phase for your date" },
            { icon: "◉", title: "Planets", desc: "Mercury, Venus, Mars, Jupiter, Saturn — colour-coded by their real hues" },
            { icon: "★", title: "Named stars", desc: "Sirius, Polaris, Vega, Betelgeuse — highlighted with spectral glow" },
            { icon: "✎", title: "Your title & dedication", desc: "AI-generated or write your own. Custom fonts and colours available" },
            { icon: "◈", title: "6 colour themes", desc: "Dark Navy, Midnight Black, Sepia, Vintage, Light, Burgundy" },
          ].map((item, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
              style={{
                display: "flex", alignItems: "flex-start", gap: "16px",
                padding: "16px 20px", borderRadius: "12px",
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              <span style={{
                fontSize: "18px", flexShrink: 0, width: "32px", height: "32px",
                display: "flex", alignItems: "center", justifyContent: "center",
                background: "rgba(200,169,110,0.1)", borderRadius: "8px",
                color: "#C8A96E",
              }}>
                {item.icon}
              </span>
              <div>
                <p style={{ fontSize: "15px", fontWeight: 600, color: "white", margin: "0 0 3px" }}>
                  {item.title}
                </p>
                <p style={{ fontSize: "13px", color: "rgba(138,175,212,0.6)", margin: 0, lineHeight: 1.5 }}>
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 5: What you get — deliverables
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
                { format: "PDF", use: "Professional print shops — optimised for A4 matte/satin paper" },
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
              Delivered instantly to your email after payment. Download links never expire.
            </div>
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 6: CTA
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
          lineHeight: 1.7, marginBottom: "32px",
        }}>
          Birthdays, weddings, anniversaries, first dates — the stars were there.
          Now you can frame them.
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
          Starting at ₹99 · PNG + PDF · Print-ready
        </p>
      </motion.section>

    </div>
  );
}
