"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import posthog from "posthog-js";
import { formatMinorAmount } from "@/lib/pricing";
import { usePricing } from "@/lib/usePricing";

const STARS = Array.from({ length: 120 }, (_, i) => ({
  id: i,
  size:     ((i * 7  + 13) % 20) / 10 + 0.8,
  top:      ((i * 37 + 11) % 100),
  left:     ((i * 53 + 7)  % 100),
  opacity:  ((i * 17 + 3)  % 6)  / 10 + 0.08,
  duration: ((i * 11 + 5)  % 30) / 10 + 3,
  delay:    ((i * 19 + 2)  % 40) / 10,
}));

const OCCASIONS = [
  "our story began",
  "a new star arrived",
  "we first met",
  "you achieved your dream",
  "she said yes",
  "you made it happen",
  "family became complete",
  "history was made",
];

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const [occasionIdx, setOccasionIdx] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Currency-aware single-plan price for the hero line
  // Currency-aware single-plan price for the hero line
  const { pricing, ready } = usePricing();
  const money = (minor: number) => formatMinorAmount(pricing.symbol, minor);
  const single = pricing?.plans?.zenith;
  // const heroMrp   = single ? money(single.mrp)   : "₹299";
  // const heroPrice = single ? money(single.price) : "₹99";
  useEffect(() => {
    setMounted(true);
    setIsMobile(window.innerWidth < 640);
    const interval = setInterval(() => {
      setOccasionIdx(i => (i + 1) % OCCASIONS.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  // hook_engaged = meaningful landing interest (time + scroll), fired once.
  useEffect(() => {
    if (typeof window === "undefined") return;

    const sessionKey = "uts_ph_hook_engaged";
    const w = window as any;
    const alreadyTracked = w.__hookTracked || sessionStorage.getItem(sessionKey) === "true";
    if (alreadyTracked) return;
    const captureOnce = (trigger: string) => {
      const w2 = window as any;
      if (w2.__hookTracked) return;
      w2.__hookTracked = true;
      try {
        sessionStorage.setItem(sessionKey, "true");
      } catch {}
      posthog.capture("hook_engaged", { trigger });
    };

    const t = window.setTimeout(() => captureOnce("time_on_hero_3s"), 3000);
    const onScroll = () => {
      if (window.scrollY > 200) {
        captureOnce("scroll_depth");
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section className="hero-section" style={{
      position: "relative",
      minHeight: "100svh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      // Reserve the 56px fixed navbar + breathing room. Without this the
      // vertically-centred block rides UP under the navbar on short viewports
      // (browsers with a bottom toolbar, e.g. Brave), hiding the H1 — and
      // overflow:hidden then clips it. box-sizing:border-box means this stays
      // within 100svh when the content fits; when it doesn't, min-height lets
      // the section grow so the H1 still starts below the navbar.
      padding: "72px 24px 0",
      background: "radial-gradient(ellipse at 50% 0%, #1e3560 0%, #0d1f38 35%, #080E1A 70%)",
      overflow: "hidden",
    }}>

      {mounted && (
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          {STARS.slice(0, isMobile ? 45 : 120).map(s => (
            <motion.div key={s.id}
              style={{
                position: "absolute", borderRadius: "50%", background: "white",
                width: s.size + "px", height: s.size + "px",
                top: s.top + "%", left: s.left + "%",
              }}
              animate={{ opacity: [s.opacity * 0.3, s.opacity, s.opacity * 0.3] }}
              transition={{ duration: s.duration, repeat: Infinity, delay: s.delay, ease: "easeInOut" }}
            />
          ))}
        </div>
      )}

      <div style={{
        position: "absolute", width: "600px", height: "300px",
        background: "radial-gradient(ellipse, rgba(200,169,110,0.07) 0%, transparent 70%)",
        top: "50%", left: "50%", transform: "translate(-50%, -60%)", pointerEvents: "none",
      }} />

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        style={{ position: "relative", zIndex: 10, maxWidth: "760px", width: "100%" }}
      >
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          style={{
            color: "#C8A96E", fontSize: "12px", fontWeight: 700,
            letterSpacing: "3px", textTransform: "uppercase",
            margin: "0 0 24px", lineHeight: 1.5,
          }}
        >
          Personalised Star Map Posters for someone special
        </motion.h1>

        <h2 style={{
          fontFamily: "var(--font-playfair), Georgia, serif",
          fontWeight: 700, lineHeight: 1.15, color: "white",
          marginBottom: "20px", letterSpacing: "-0.5px",
        }}>
          <span style={{
            display: "block",
            fontSize: "clamp(28px, 4.5vw, 58px)",
            //whiteSpace: "nowrap",
            marginBottom: "8px",
          }}>
            The universe, the night
          </span>
          {/* 2-line height — fits any text regardless of length or screen size */}
          <span className="hero-rotating-text" style={{
            display: "block",
            fontSize: "clamp(36px, 6vw, 72px)",
            minHeight: "2.4em", 
            overflow: "visible",
            color: "#C8A96E",
            fontStyle: "italic",
          }}>
            {mounted ? (
              <motion.span
                key={occasionIdx}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                style={{ display: "block" }}
              >
                {OCCASIONS[occasionIdx]}
              </motion.span>
            ) : OCCASIONS[0]}
          </span>
        </h2>

        <p style={{
          fontSize: "clamp(16px, 2vw, 19px)", lineHeight: 1.7,
          color: "rgba(138,175,212,0.85)", maxWidth: "540px",
          margin: "0 auto 48px",
        }}>
          Gift them the night sky exactly as it looked on your anniversary, their birthday, or the moment you'll never forget — rendered as a beautiful poster, delivered instantly.
        </p>

        <motion.div
          whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
          style={{ display: "inline-block", marginBottom: "20px" }}
        >
        <Link
            href="/customize"
            onClick={() => posthog.capture("cta_clicked", { location: "hero" })}
            style={{
            display: "inline-flex", alignItems: "center", gap: "10px",
            padding: "18px 44px",
            background: "linear-gradient(135deg, #C8A96E 0%, #E0C080 100%)",
            color: "#080E1A", fontWeight: 700, fontSize: "17px",
            borderRadius: "14px", textDecoration: "none", letterSpacing: "0.2px",
            boxShadow: "0 0 40px rgba(200,169,110,0.25)",
          }}
          >
            Create your star map
            <span style={{ fontSize: "20px" }}>→</span>
          </Link>
        </motion.div>

        <p style={{
          fontSize: "13px", color: "rgba(138,175,212,0.45)", letterSpacing: "0.3px",
        }}>
          {ready && single ? (
            <>
              <span style={{ textDecoration: "line-through", opacity: 0.5 }}>{money(single.mrp)}</span> {money(single.price)}
            </>
          ) : (
            <span className="price-skeleton" style={{ width: "92px", height: "13px", verticalAlign: "middle" }} />
          )}
          &nbsp;·&nbsp; PNG + PDF &nbsp;·&nbsp; Print-ready A4
        </p>

        {/* Escape hatch for the "I don't get it" visitor — the #1 piece of
            customer feedback. /about is the "What is a star map" explainer.
            Deliberately quiet so it never competes with the primary CTA. */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          style={{ marginTop: "22px" }}
        >
          <Link
            href="/about"
            onClick={() => posthog.capture("about_link_clicked", { location: "hero" })}
            style={{
              display: "inline-flex", alignItems: "center", gap: "6px",
              fontSize: "14px", color: "rgba(138,175,212,0.7)",
              textDecoration: "none", letterSpacing: "0.2px",
              borderBottom: "1px solid rgba(200,169,110,0.28)",
              paddingBottom: "3px", transition: "color 0.2s, border-color 0.2s",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.color = "#C8A96E";
              e.currentTarget.style.borderBottomColor = "rgba(200,169,110,0.7)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.color = "rgba(138,175,212,0.7)";
              e.currentTarget.style.borderBottomColor = "rgba(200,169,110,0.28)";
            }}
          >
            New here? See what a star map actually is →
          </Link>
        </motion.div>

        {/* Tightened 40px -> 22px: that slack below the /about link is where the
            top padding comes from, so the block moves down without growing. */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          style={{ marginTop: "22px", textAlign: "center" }}
        >
          <span style={{ fontSize: "13px", color: "rgba(138,175,212,0.6)" }}>
            For birthdays, weddings, anniversaries — any moment that mattered
          </span>
        </motion.div>
      </motion.div>

      {/* No mobile padding-top override: 24px was less than the 56px navbar,
          which is what pushed the H1 under it on short mobile viewports. */}

    </section>
  );
}
