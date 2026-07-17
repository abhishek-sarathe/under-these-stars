"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { usePricing } from "@/lib/usePricing";
import { formatMinorAmount } from "@/lib/pricing";

// All content is plain, serializable data (strings + link specs) so server
// pages can define both the copy AND the JSON-LD from one source. `links`
// turns keyword substrings into internal links in the VISIBLE render only —
// FAQ answer text stays plain for the FAQPage schema.
export type LinkSpec = { anchor: string; href: string };
export type Rich = { text: string; links?: LinkSpec[] };
export type LandingFaq = { q: string; a: string; links?: LinkSpec[] };

export type LandingContent = {
  eyebrow: string;
  h1: string;
  h1Emphasis?: string;            // substring of h1 rendered gold + italic
  intro: Rich;
  example?: { src: string; alt: string; caption?: string };
  pointsHeading: string;
  points: { title: string; body: Rich }[];
  faqs: LandingFaq[];
  ctaHeading: string;
  ctaSub?: Rich;
};

const gold = "#C8A96E";
const linkStyle: React.CSSProperties = { color: gold, textDecoration: "underline", textUnderlineOffset: "2px" };

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

// Splits `text` on any of the link anchors and wraps matches in <Link>.
export function RichText({ text, links }: Rich) {
  if (!links || links.length === 0) return <>{text}</>;
  const escaped = links.map(l => l.anchor.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const re = new RegExp(`(${escaped.join("|")})`, "g");
  const parts = text.split(re);
  return (
    <>
      {parts.map((part, i) => {
        const link = links.find(l => l.anchor === part);
        return link
          ? <Link key={i} href={link.href} style={linkStyle}>{part}</Link>
          : <span key={i}>{part}</span>;
      })}
    </>
  );
}

const eyebrow: React.CSSProperties = {
  color: gold, fontSize: "12px", fontWeight: 700,
  letterSpacing: "5px", textTransform: "uppercase", marginBottom: "16px",
};
const h2: React.CSSProperties = {
  fontFamily: "var(--font-playfair), Georgia, serif",
  fontSize: "clamp(22px, 3.8vw, 34px)", fontWeight: 700,
  color: "white", marginBottom: "12px", lineHeight: 1.2,
};

// Renders the h1 with the emphasis substring in gold italic.
function Heading({ h1, emphasis }: { h1: string; emphasis?: string }) {
  if (!emphasis || !h1.includes(emphasis)) {
    return <>{h1}</>;
  }
  const [before, after] = h1.split(emphasis);
  return (
    <>
      {before}
      <span style={{ color: gold, fontStyle: "italic" }}>{emphasis}</span>
      {after}
    </>
  );
}

export default function LandingLayout({ content }: { content: LandingContent }) {
  const c = content;
  // One dynamic, IP-resolved price per page (same source as the Hero) — never
  // hardcode ₹, since non-India visitors are charged USD/GBP/EUR/CAD.
  const { pricing, ready } = usePricing();
  const money = (minor: number) => formatMinorAmount(pricing.symbol, minor);
  const single = pricing?.plans?.zenith;
  return (
    <div style={{
      minHeight: "100vh",
      background: "radial-gradient(ellipse at top, #1B2D4F 0%, #080E1A 60%)",
      paddingTop: "96px", paddingBottom: "80px",
    }}>

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section style={{ maxWidth: "960px", margin: "0 auto", padding: "0 24px" }}>
        <motion.div {...fadeUp} style={{ textAlign: "center", marginBottom: c.example ? "48px" : "8px" }}>
          <p style={eyebrow}>{c.eyebrow}</p>
          <h1 style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontSize: "clamp(30px, 5.2vw, 52px)", fontWeight: 700,
            color: "white", lineHeight: 1.14, marginBottom: "22px",
          }}>
            <Heading h1={c.h1} emphasis={c.h1Emphasis} />
          </h1>
          <p style={{
            fontSize: "clamp(16px, 2vw, 19px)", color: "rgba(138,175,212,0.85)",
            lineHeight: 1.75, maxWidth: "640px", margin: "0 auto",
          }}>
            <RichText {...c.intro} />
          </p>

          <div style={{ marginTop: "32px" }}>
            <Link href="/customize" style={{
              display: "inline-flex", alignItems: "center", gap: "10px",
              padding: "16px 40px",
              background: "linear-gradient(135deg, #C8A96E 0%, #E0C080 100%)",
              color: "#080E1A", fontWeight: 700, fontSize: "16px",
              borderRadius: "12px", textDecoration: "none",
              boxShadow: "0 0 40px rgba(200,169,110,0.2)",
            }}>
              Create yours →
            </Link>
            <p style={{ marginTop: "14px", fontSize: "13px", color: "rgba(138,175,212,0.5)" }}>
              {ready && single ? (
                <>
                  <span style={{ textDecoration: "line-through", opacity: 0.5 }}>{money(single.mrp)}</span>{" "}
                  {money(single.price)} · instant PNG + PDF
                </>
              ) : (
                <span className="price-skeleton" style={{ width: "150px", height: "13px", display: "inline-block", verticalAlign: "middle" }} />
              )}
            </p>
          </div>
        </motion.div>

        {c.example && (
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            style={{ maxWidth: "400px", margin: "0 auto" }}
          >
            <div style={{
              borderRadius: "16px", overflow: "hidden",
              border: "1px solid rgba(200,169,110,0.2)", boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
            }}>
              <Image src={c.example.src} alt={c.example.alt} width={400} height={560}
                style={{ width: "100%", height: "auto", display: "block" }} priority />
            </div>
            {c.example.caption && (
              <p style={{ textAlign: "center", fontSize: "13px", color: "rgba(138,175,212,0.5)", margin: "14px auto 0", maxWidth: "380px", lineHeight: 1.6 }}>
                {c.example.caption}
              </p>
            )}
          </motion.div>
        )}
      </section>

      {/* ── POINTS ───────────────────────────────────────────── */}
      <section style={{ maxWidth: "820px", margin: "80px auto", padding: "0 24px" }}>
        <motion.h2 {...fadeUp} style={{ ...h2, textAlign: "center", marginBottom: "36px" }}>
          {c.pointsHeading}
        </motion.h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px" }}>
          {c.points.map((pt, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              style={{
                padding: "24px 22px", borderRadius: "14px",
                background: "rgba(200,169,110,0.05)", border: "1px solid rgba(200,169,110,0.15)",
              }}
            >
              <p style={{ margin: "0 0 8px", color: gold, fontWeight: 700, fontSize: "15px" }}>{pt.title}</p>
              <p style={{ margin: 0, color: "rgba(138,175,212,0.7)", fontSize: "14px", lineHeight: 1.7 }}>
                <RichText {...pt.body} />
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────── */}
      <section style={{ maxWidth: "720px", margin: "0 auto 80px", padding: "0 24px" }}>
        <motion.h2 {...fadeUp} style={{ ...h2, textAlign: "center", marginBottom: "32px" }}>
          Common questions
        </motion.h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {c.faqs.map((f, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
              style={{ padding: "22px 24px", borderRadius: "14px", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <h3 style={{ margin: "0 0 8px", color: "white", fontSize: "16px", fontWeight: 600, fontFamily: "var(--font-playfair), Georgia, serif" }}>
                {f.q}
              </h3>
              <p style={{ margin: 0, fontSize: "14.5px", color: "rgba(138,175,212,0.7)", lineHeight: 1.75 }}>
                <RichText text={f.a} links={f.links} />
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <motion.section {...fadeUp} style={{ textAlign: "center", maxWidth: "560px", margin: "0 auto", padding: "0 24px" }}>
        <h2 style={{ ...h2, fontSize: "clamp(24px, 4vw, 36px)" }}>{c.ctaHeading}</h2>
        {c.ctaSub && (
          <p style={{ fontSize: "16px", color: "rgba(138,175,212,0.65)", lineHeight: 1.7, marginBottom: "32px" }}>
            <RichText {...c.ctaSub} />
          </p>
        )}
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
          PNG + PDF · Print-ready · Instant download
        </p>
      </motion.section>
    </div>
  );
}
