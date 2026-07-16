"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

export type AccuracyFaq = { q: string; a: string; link?: { href: string; anchor: string } };

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const eyebrow: React.CSSProperties = {
  color: "#C8A96E", fontSize: "12px", fontWeight: 700,
  letterSpacing: "5px", textTransform: "uppercase", marginBottom: "16px",
};
const h2: React.CSSProperties = {
  fontFamily: "var(--font-playfair), Georgia, serif",
  fontSize: "clamp(22px, 3.8vw, 34px)", fontWeight: 700,
  color: "white", marginBottom: "12px", lineHeight: 1.2,
};
const lede: React.CSSProperties = {
  fontSize: "16px", color: "rgba(138,175,212,0.7)", lineHeight: 1.7,
  maxWidth: "580px", margin: "0 auto",
};
const gold = "#C8A96E";

function pill(text: string) {
  return (
    <div style={{
      display: "inline-block", padding: "4px 14px", borderRadius: "20px",
      background: "rgba(200,169,110,0.1)", border: "1px solid rgba(200,169,110,0.3)",
      fontSize: "12px", fontWeight: 700, color: gold,
      letterSpacing: "2px", textTransform: "uppercase", marginBottom: "16px",
    }}>{text}</div>
  );
}

export default function AccuracyContent({ faqs }: { faqs: AccuracyFaq[] }) {
  return (
    <div style={{
      minHeight: "100vh",
      background: "radial-gradient(ellipse at top, #1B2D4F 0%, #080E1A 60%)",
      paddingTop: "96px", paddingBottom: "80px",
    }}>

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section style={{ maxWidth: "960px", margin: "0 auto", padding: "0 24px" }}>
        <motion.div {...fadeUp} style={{ textAlign: "center", marginBottom: "48px" }}>
          <p style={eyebrow}>The method</p>
          <h1 style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontSize: "clamp(30px, 5.5vw, 54px)", fontWeight: 700,
            color: "white", lineHeight: 1.12, marginBottom: "22px",
          }}>
            How accurate are<br />
            <span style={{ color: gold, fontStyle: "italic" }}>star maps?</span>
          </h1>
          <p style={{ ...lede, fontSize: "clamp(16px, 2vw, 19px)", maxWidth: "640px", color: "rgba(138,175,212,0.85)" }}>
            A good star map isn&apos;t decorative art — it&apos;s a precise astronomical calculation.
            Ours place 4,995 real stars, all 88 constellations, the Sun, the planets and the Moon in
            its true phase at the exact positions they held over your moment. And you can verify any
            map yourself.
          </p>
        </motion.div>

        {/* Framed poster — visual proof, matches the About aesthetic */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{ position: "relative", maxWidth: "420px", margin: "0 auto" }}
        >
          <div style={{
            borderRadius: "16px", overflow: "hidden",
            border: "1px solid rgba(200,169,110,0.2)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
          }}>
            <Image
              src="/poster-birthday.png"
              alt="A star map poster — every star placed by astronomical calculation, not by hand"
              width={420} height={588}
              style={{ width: "100%", height: "auto", display: "block" }}
              priority
            />
          </div>
          <div style={{
            position: "absolute", bottom: "-14px", left: "50%", transform: "translateX(-50%)",
            whiteSpace: "nowrap", padding: "8px 18px", borderRadius: "20px",
            background: "rgba(8,14,26,0.92)", border: "1px solid rgba(200,169,110,0.4)",
            backdropFilter: "blur(8px)",
            fontSize: "12px", fontWeight: 700, color: gold, letterSpacing: "1px", textTransform: "uppercase",
          }}>
            Computed, not drawn
          </div>
        </motion.div>
      </section>

      {/* ── DATA STRIP (banded) ─────────────────────────────── */}
      <section style={{
        background: "rgba(200,169,110,0.04)",
        borderTop: "1px solid rgba(200,169,110,0.1)",
        borderBottom: "1px solid rgba(200,169,110,0.1)",
        padding: "56px 24px", margin: "80px 0",
      }}>
        <motion.div {...fadeUp} style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
          <h2 style={h2}>The data behind every map</h2>
          <p style={{ ...lede, margin: "0 auto 36px" }}>
            We don&apos;t place stars by hand or by feel. Two professional datasets — the same ones
            researchers use — do the work, computed with the open <strong style={{ color: "white" }}>Skyfield</strong> library.
          </p>
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            gap: "16px", maxWidth: "700px", margin: "0 auto",
          }}>
            {[
              { num: "DE440", label: "NASA JPL ephemeris — Sun, Moon & planets" },
              { num: "Hipparcos", label: "ESA star catalogue — 4,995 real stars" },
              { num: "88", label: "Constellations, at true positions" },
              { num: "Skyfield", label: "Open, peer-reviewed astronomy" },
            ].map((item, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                style={{
                  padding: "22px 16px", borderRadius: "12px",
                  background: "rgba(27,45,79,0.3)", border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <p style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "24px", fontWeight: 700, color: gold, margin: "0 0 6px" }}>
                  {item.num}
                </p>
                <p style={{ fontSize: "12px", color: "rgba(138,175,212,0.6)", margin: 0, lineHeight: 1.5 }}>{item.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── HOW IT'S COMPUTED (3 steps) ─────────────────────── */}
      <section style={{ maxWidth: "820px", margin: "0 auto 80px", padding: "0 24px" }}>
        <motion.div {...fadeUp} style={{ textAlign: "center", marginBottom: "40px" }}>
          {pill("The calculation")}
          <h2 style={h2}>How the sky is computed</h2>
          <p style={lede}>
            You give three things — a date, a time and a place. From those we work out how the Earth
            was oriented at that instant, then project every celestial body onto the sky exactly as it
            appeared from your spot.
          </p>
        </motion.div>

        <div className="accuracy-steps" style={{
          display: "grid", gridTemplateColumns: "1fr auto 1fr auto 1fr",
          alignItems: "stretch", gap: "12px",
        }}>
          {[
            { n: "1", t: "Your moment", s: "Date · time · place" },
            { n: "2", t: "The calculation", s: "DE440 + Hipparcos, via Skyfield" },
            { n: "3", t: "Your poster", s: "The real sky, print-ready" },
          ].reduce<React.ReactNode[]>((acc, step, i, arr) => {
            acc.push(
              <motion.div key={step.t}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.12 }}
                style={{
                  padding: "24px 18px", borderRadius: "14px", textAlign: "center",
                  background: "rgba(200,169,110,0.05)", border: "1px solid rgba(200,169,110,0.15)",
                }}
              >
                <div style={{
                  width: "28px", height: "28px", borderRadius: "50%", margin: "0 auto 12px",
                  background: "rgba(200,169,110,0.15)", color: gold,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "13px", fontWeight: 800,
                }}>{step.n}</div>
                <p style={{ margin: 0, color: "white", fontWeight: 700, fontSize: "15px" }}>{step.t}</p>
                <p style={{ margin: "6px 0 0", color: "rgba(138,175,212,0.6)", fontSize: "12.5px", lineHeight: 1.5 }}>{step.s}</p>
              </motion.div>
            );
            if (i < arr.length - 1) acc.push(
              <div key={`arrow-${i}`} className="accuracy-arrow" style={{ display: "flex", alignItems: "center", justifyContent: "center", color: gold, fontSize: "22px" }}>→</div>
            );
            return acc;
          }, [])}
        </div>

        <motion.p {...fadeUp} style={{ textAlign: "center", fontSize: "14px", color: "rgba(138,175,212,0.55)", maxWidth: "600px", margin: "24px auto 0", lineHeight: 1.7 }}>
          You choose one of two true views — <em>Your Sky</em> (the dome directly overhead) or{" "}
          <em>All Stars</em> (the full celestial sphere) — and the Moon is drawn in its real phase for that night.
        </motion.p>
      </section>

      {/* ── VERIFY IT YOURSELF (highlight card) ─────────────── */}
      <section style={{ maxWidth: "720px", margin: "0 auto 80px", padding: "0 24px" }}>
        <motion.div {...fadeUp} style={{
          borderRadius: "16px", overflow: "hidden",
          border: "1px solid rgba(200,169,110,0.25)",
          background: "rgba(200,169,110,0.05)",
          padding: "36px 28px",
        }}>
          <div style={{ textAlign: "center", marginBottom: "28px" }}>
            {pill("Don't take our word for it")}
            <h2 style={{ ...h2, marginBottom: "10px" }}>Verify any map yourself</h2>
            <p style={{ ...lede, maxWidth: "520px" }}>
              A star map you can check is a star map worth trusting. It takes two minutes.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "540px", margin: "0 auto" }}>
            {[
              { t: "Open free planetarium software", d: "Stellarium (web or app) is free and runs anywhere." },
              { t: "Set your date, time & location", d: "Use the same moment you put on your poster." },
              { t: "Look up and compare", d: "The constellations, bright stars, Moon phase and planets line up with your map." },
            ].map((s, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
                <span style={{
                  flexShrink: 0, width: "26px", height: "26px", borderRadius: "50%",
                  background: "rgba(200,169,110,0.15)", color: gold,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "13px", fontWeight: 800, marginTop: "1px",
                }}>{i + 1}</span>
                <div>
                  <p style={{ margin: 0, color: "white", fontWeight: 600, fontSize: "15px" }}>{s.t}</p>
                  <p style={{ margin: "3px 0 0", color: "rgba(138,175,212,0.65)", fontSize: "13.5px", lineHeight: 1.6 }}>{s.d}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── WHY MOST AREN'T ACCURATE (contrast) ─────────────── */}
      <section style={{ maxWidth: "720px", margin: "0 auto 80px", padding: "0 24px" }}>
        <motion.div {...fadeUp} style={{ textAlign: "center" }}>
          <h2 style={h2}>Why most &ldquo;star maps&rdquo; aren&apos;t</h2>
          <p style={{ ...lede, maxWidth: "600px", margin: "0 auto" }}>
            Many personalised &ldquo;star maps&rdquo; sold online are decorative: stars scattered for
            visual balance, not placed at their true coordinates, with the date reduced to a caption.
            That can look pretty — but it isn&apos;t a record of anything. Ours is built the other way
            round: <strong style={{ color: "white" }}>the real sky first, then made beautiful.</strong>
          </p>
        </motion.div>
      </section>

      {/* ── FAQ (methodology) ───────────────────────────────── */}
      <section style={{ maxWidth: "720px", margin: "0 auto 80px", padding: "0 24px" }}>
        <motion.div {...fadeUp} style={{ textAlign: "center", marginBottom: "36px" }}>
          <h2 style={h2}>Questions about accuracy</h2>
        </motion.div>
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {faqs.map((f, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
              style={{
                padding: "22px 24px", borderRadius: "14px",
                background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <h3 style={{ margin: "0 0 8px", color: "white", fontSize: "16px", fontWeight: 600, fontFamily: "var(--font-playfair), Georgia, serif" }}>
                {f.q}
              </h3>
              <p style={{ margin: 0, fontSize: "14.5px", color: "rgba(138,175,212,0.7)", lineHeight: 1.75 }}>
                {f.link && f.a.includes(f.link.anchor)
                  ? (() => {
                      const [before, after] = f.a.split(f.link.anchor);
                      return (
                        <>
                          {before}
                          <Link href={f.link.href} style={{ color: gold, textDecoration: "underline", textUnderlineOffset: "2px" }}>
                            {f.link.anchor}
                          </Link>
                          {after}
                        </>
                      );
                    })()
                  : f.a}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CTA (matches About) ─────────────────────────────── */}
      <motion.section {...fadeUp} style={{ textAlign: "center", maxWidth: "560px", margin: "0 auto", padding: "0 24px" }}>
        <h2 style={{ ...h2, fontSize: "clamp(24px, 4vw, 36px)", marginBottom: "12px" }}>
          Real data. Real sky. Really yours.
        </h2>
        <p style={{ fontSize: "16px", color: "rgba(138,175,212,0.65)", lineHeight: 1.7, marginBottom: "32px" }}>
          Give someone the exact sky from the night that mattered — computed, accurate, and beautiful.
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
        <p style={{ marginTop: "16px", fontSize: "13px", color: "rgba(138,175,212,0.4)" }}>
          Starting at ₹99 · PNG + PDF · Print-ready · Or{" "}
          <Link href="/about" style={{ color: "rgba(200,169,110,0.7)", textDecoration: "none" }}>see what a star map is</Link>
        </p>
      </motion.section>

      <style>{`
        @media (max-width: 640px) {
          .accuracy-steps { grid-template-columns: 1fr !important; }
          .accuracy-arrow { transform: rotate(90deg); padding: 2px 0; }
        }
      `}</style>
    </div>
  );
}
