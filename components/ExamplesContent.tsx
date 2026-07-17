"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const gold = "#C8A96E";
const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const EXAMPLES = [
  { src: "/poster-birthday.png", occasion: "Birthday", title: "The Stars on Your Birth Night", meta: "Jabalpur · Your Sky · Dark Navy" },
  { src: "/poster-firstdate.png", occasion: "The night we met", title: "The Night We Met Under Stars", meta: "Udaipur · All Stars · Midnight Black" },
  { src: "/poster-launch.png", occasion: "A new beginning", title: "The Universe the Night a New Dream Went Live", meta: "Bengaluru · All Stars · Light" },
];

const THEMES = [
  { name: "Dark Navy", src: "/themes/dark-navy.png" },
  { name: "Midnight Black", src: "/themes/midnight-black.png" },
  { name: "Sepia", src: "/themes/sepia.png" },
  { name: "Vintage", src: "/themes/vintage.png" },
  { name: "Light", src: "/themes/light.png" },
  { name: "Burgundy", src: "/themes/burgundy.png" },
];

export default function ExamplesContent() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "radial-gradient(ellipse at top, #1B2D4F 0%, #080E1A 60%)",
      paddingTop: "112px", paddingBottom: "80px",
    }}>
      {/* HERO */}
      <section style={{ maxWidth: "960px", margin: "0 auto 56px", padding: "0 24px", textAlign: "center" }}>
        <motion.div {...fadeUp}>
          <p style={{ color: gold, fontSize: "12px", fontWeight: 700, letterSpacing: "5px", textTransform: "uppercase", marginBottom: "16px" }}>
            Real examples
          </p>
          <h1 style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontSize: "clamp(30px, 5.2vw, 52px)", fontWeight: 700, color: "white", lineHeight: 1.14, marginBottom: "20px",
          }}>
            Real star maps of <span style={{ color: gold, fontStyle: "italic" }}>real moments</span>
          </h1>
          <p style={{ fontSize: "clamp(16px, 2vw, 19px)", color: "rgba(138,175,212,0.85)", lineHeight: 1.75, maxWidth: "600px", margin: "0 auto" }}>
            Every poster below is a genuine output — the actual sky over a real date and place, in different styles and themes. This is exactly the kind of thing you&apos;ll make.
          </p>
        </motion.div>
      </section>

      {/* GALLERY */}
      <section style={{ maxWidth: "1000px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "24px" }}>
          {EXAMPLES.map((ex, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div style={{ borderRadius: "16px", overflow: "hidden", border: "1px solid rgba(200,169,110,0.2)", boxShadow: "0 20px 50px rgba(0,0,0,0.4)" }}>
                <Image src={ex.src} alt={`${ex.occasion} star map example — ${ex.title}`} width={340} height={476} style={{ width: "100%", height: "auto", display: "block" }} />
              </div>
              <p style={{ margin: "14px 0 3px", color: gold, fontSize: "11px", fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase" }}>{ex.occasion}</p>
              <p style={{ margin: 0, color: "white", fontSize: "15px", fontWeight: 600, fontFamily: "var(--font-playfair), Georgia, serif", lineHeight: 1.35 }}>{ex.title}</p>
              <p style={{ margin: "5px 0 0", color: "rgba(138,175,212,0.5)", fontSize: "13px" }}>{ex.meta}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FREE DOWNLOAD (no email — honest framing) */}
      <section style={{ maxWidth: "720px", margin: "72px auto", padding: "0 24px" }}>
        <motion.div {...fadeUp} style={{
          textAlign: "center", padding: "36px 28px", borderRadius: "16px",
          background: "rgba(200,169,110,0.05)", border: "1px solid rgba(200,169,110,0.2)",
        }}>
          <h2 style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "clamp(22px, 3.5vw, 30px)", fontWeight: 700, color: "white", margin: "0 0 10px" }}>
            Want to hold one? Download a free example
          </h2>
          <p style={{ fontSize: "15px", color: "rgba(138,175,212,0.7)", lineHeight: 1.7, margin: "0 auto 24px", maxWidth: "480px" }}>
            Grab a full example poster to see the detail up close — no email, no sign-up. When you buy, your own map arrives as a 300 DPI, print-ready PNG + PDF.
          </p>
          <a href="/poster-birthday.png" download="under-these-stars-example.png" style={{
            display: "inline-flex", alignItems: "center", gap: "10px",
            padding: "14px 32px", background: "transparent", color: gold,
            fontWeight: 700, fontSize: "15px", borderRadius: "10px", textDecoration: "none",
            border: "1px solid rgba(200,169,110,0.4)",
          }}>
            ↓ Download the free example
          </a>
        </motion.div>
      </section>

      {/* THEMES */}
      <section style={{ maxWidth: "900px", margin: "0 auto 72px", padding: "0 24px" }}>
        <motion.div {...fadeUp} style={{ textAlign: "center", marginBottom: "32px" }}>
          <h2 style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "clamp(22px, 3.5vw, 32px)", fontWeight: 700, color: "white", margin: "0 0 10px" }}>
            Six colour themes
          </h2>
          <p style={{ fontSize: "15px", color: "rgba(138,175,212,0.6)", maxWidth: "480px", margin: "0 auto" }}>
            The same sky, six moods — pick the one that fits the moment.
          </p>
        </motion.div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: "14px" }}>
          {THEMES.map((t, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
              style={{ textAlign: "center" }}
            >
              <div style={{ borderRadius: "10px", overflow: "hidden", border: "1px solid rgba(255,255,255,0.08)" }}>
                <Image src={t.src} alt={`${t.name} theme star map`} width={160} height={224} style={{ width: "100%", height: "auto", display: "block" }} />
              </div>
              <p style={{ margin: "8px 0 0", fontSize: "12px", color: "rgba(138,175,212,0.7)" }}>{t.name}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <motion.section {...fadeUp} style={{ textAlign: "center", maxWidth: "560px", margin: "0 auto", padding: "0 24px" }}>
        <h2 style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 700, color: "white", margin: "0 0 12px" }}>
          Now make your own
        </h2>
        <p style={{ fontSize: "16px", color: "rgba(138,175,212,0.65)", lineHeight: 1.7, marginBottom: "30px" }}>
          Pick a moment and a style, and see your{" "}
          <Link href="/personalised-star-map" style={{ color: gold, textDecoration: "underline", textUnderlineOffset: "2px" }}>personalised star map</Link>{" "}
          in minutes.
        </p>
        <Link href="/customize" style={{
          display: "inline-flex", alignItems: "center", gap: "10px", padding: "18px 44px",
          background: "linear-gradient(135deg, #C8A96E 0%, #E0C080 100%)", color: "#080E1A",
          fontWeight: 700, fontSize: "17px", borderRadius: "14px", textDecoration: "none",
          boxShadow: "0 0 40px rgba(200,169,110,0.25)",
        }}>
          Create your star map →
        </Link>
        <p style={{ marginTop: "16px", fontSize: "13px", color: "rgba(138,175,212,0.4)" }}>
          From ₹99 · instant · or read our{" "}
          <Link href="/blog/star-map-gift-ideas" style={{ color: "rgba(200,169,110,0.7)", textDecoration: "none" }}>gift ideas guide</Link>
        </p>
      </motion.section>
    </div>
  );
}
