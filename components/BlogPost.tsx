"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { RichText } from "@/components/LandingLayout";
import type { BlogPost } from "@/lib/blog/posts";

const gold = "#C8A96E";
const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55 },
};

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

export default function BlogPostView({ post }: { post: BlogPost }) {
  return (
    <div style={{
      minHeight: "100vh",
      background: "radial-gradient(ellipse at top, #1B2D4F 0%, #080E1A 60%)",
      paddingTop: "96px", paddingBottom: "80px",
    }}>
      <article style={{ maxWidth: "720px", margin: "0 auto", padding: "0 24px" }}>

        <Link href="/blog" style={{ fontSize: "13px", color: "rgba(138,175,212,0.6)", textDecoration: "none" }}>
          ← Journal
        </Link>

        <motion.header {...fadeUp} style={{ margin: "20px 0 8px" }}>
          <p style={{ color: gold, fontSize: "12px", fontWeight: 700, letterSpacing: "3px", textTransform: "uppercase", margin: "0 0 14px" }}>
            {fmtDate(post.datePublished)} · {post.readMins} min read
          </p>
          <h1 style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontSize: "clamp(30px, 5vw, 46px)", fontWeight: 700,
            color: "white", lineHeight: 1.15, margin: 0,
          }}>
            {post.title}
          </h1>
        </motion.header>

        {post.hero && (
          <motion.div {...fadeUp} style={{ margin: "32px 0" }}>
            <div style={{
              borderRadius: "16px", overflow: "hidden",
              border: "1px solid rgba(200,169,110,0.2)", boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
              maxWidth: "360px", margin: "0 auto",
            }}>
              <Image src={post.hero.src} alt={post.hero.alt} width={360} height={504}
                style={{ width: "100%", height: "auto", display: "block" }} priority />
            </div>
          </motion.div>
        )}

        {/* Intro */}
        <motion.div {...fadeUp} style={{ marginTop: "24px" }}>
          {post.intro.map((para, i) => (
            <p key={i} style={{ fontSize: "18px", lineHeight: 1.8, color: "rgba(138,175,212,0.88)", margin: "0 0 18px" }}>
              <RichText {...para} />
            </p>
          ))}
        </motion.div>

        {/* Sections */}
        {post.sections.map((sec, i) => (
          <motion.section key={i} {...fadeUp} style={{ marginTop: "40px" }}>
            <h2 style={{
              fontFamily: "var(--font-playfair), Georgia, serif",
              fontSize: "clamp(21px, 3.2vw, 28px)", fontWeight: 700,
              color: "white", margin: "0 0 14px", lineHeight: 1.25,
            }}>
              {sec.heading}
            </h2>
            {sec.paras.map((para, k) => (
              <p key={k} style={{ fontSize: "16px", lineHeight: 1.8, color: "rgba(138,175,212,0.78)", margin: "0 0 16px" }}>
                <RichText {...para} />
              </p>
            ))}
          </motion.section>
        ))}

        {/* FAQ */}
        {post.faqs && post.faqs.length > 0 && (
          <motion.section {...fadeUp} style={{ marginTop: "56px" }}>
            <h2 style={{
              fontFamily: "var(--font-playfair), Georgia, serif",
              fontSize: "clamp(21px, 3.2vw, 28px)", fontWeight: 700, color: "white", margin: "0 0 20px",
            }}>
              Questions
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {post.faqs.map((f, i) => (
                <div key={i} style={{ padding: "20px 22px", borderRadius: "14px", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>
                  <h3 style={{ margin: "0 0 8px", color: "white", fontSize: "16px", fontWeight: 600, fontFamily: "var(--font-playfair), Georgia, serif" }}>{f.q}</h3>
                  <p style={{ margin: 0, fontSize: "14.5px", color: "rgba(138,175,212,0.7)", lineHeight: 1.75 }}>
                    <RichText text={f.a} links={f.links} />
                  </p>
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {/* CTA */}
        <motion.section {...fadeUp} style={{ textAlign: "center", marginTop: "64px", padding: "36px 24px", borderRadius: "16px", background: "rgba(200,169,110,0.05)", border: "1px solid rgba(200,169,110,0.2)" }}>
          <h2 style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "clamp(22px, 3.5vw, 30px)", fontWeight: 700, color: "white", margin: "0 0 10px" }}>
            {post.cta.heading}
          </h2>
          <p style={{ fontSize: "15px", color: "rgba(138,175,212,0.65)", lineHeight: 1.7, margin: "0 auto 26px", maxWidth: "460px" }}>
            {post.cta.sub}
          </p>
          <Link href="/customize" style={{
            display: "inline-flex", alignItems: "center", gap: "10px",
            padding: "16px 40px",
            background: "linear-gradient(135deg, #C8A96E 0%, #E0C080 100%)",
            color: "#080E1A", fontWeight: 700, fontSize: "16px",
            borderRadius: "12px", textDecoration: "none",
            boxShadow: "0 0 40px rgba(200,169,110,0.25)",
          }}>
            Create your star map →
          </Link>
        </motion.section>

      </article>
    </div>
  );
}
