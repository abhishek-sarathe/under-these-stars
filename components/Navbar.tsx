"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import posthog from "posthog-js";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on route change / resize
  useEffect(() => {
    const close = () => setMenuOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          position: "fixed",
          top: 0, left: 0, right: 0,
          zIndex: 50,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 16px",
          height: "56px",
          flexWrap: "nowrap",
          background: scrolled || menuOpen ? "rgba(8,14,26,0.95)" : "transparent",
          backdropFilter: scrolled || menuOpen ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "none",
          transition: "background 0.4s, border 0.4s",
        }}
      >
        {/* Logo — UTS on mobile, full name on desktop */}
        <Link href="/" style={{ textDecoration: "none", flexShrink: 0, display: "flex", alignItems: "center", gap: "10px" }}>
          <img
            src="/logo-mark.png"
            alt="Under These Stars"
            style={{ height: "28px", width: "auto" }}
          />
          <span className="nav-logo-full" style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontSize: "17px", fontWeight: 600,
            color: "#C8A96E", letterSpacing: "0.3px",
          }}>
            Under These Stars
          </span>
        </Link>

        {/* Desktop links */}
        <div className="nav-desktop-links" style={{
          display: "flex", alignItems: "center",
          gap: "clamp(10px, 2vw, 28px)", flexShrink: 0,
        }}>
          <Link href="/about"
            style={{ fontSize: "14px", color: "rgba(138,175,212,0.8)",
              textDecoration: "none", whiteSpace: "nowrap" }}
          >About Star Maps</Link>
          <Link href="/#how-it-works"
            style={{ fontSize: "14px", color: "rgba(138,175,212,0.8)",
              textDecoration: "none", whiteSpace: "nowrap" }}
          >How it works</Link>
          <Link href="/customize" onClick={() => posthog.capture("cta_clicked", { location: "navbar" })} style={{
            fontSize: "14px", fontWeight: 600,
            padding: "9px 16px",
            background: "#C8A96E", color: "#080E1A",
            borderRadius: "8px", textDecoration: "none",
            letterSpacing: "0.2px", whiteSpace: "nowrap",
          }}>
            Create yours →
          </Link>
        </div>

        {/* Mobile: CTA + Hamburger */}
        <div className="nav-mobile-right" style={{
          display: "none", alignItems: "center", gap: "10px",
        }}>
          <Link href="/customize" onClick={() => posthog.capture("cta_clicked", { location: "navbar" })} style={{
            fontSize: "13px", fontWeight: 600,
            padding: "8px 14px",
            background: "#C8A96E", color: "#080E1A",
            borderRadius: "8px", textDecoration: "none",
            whiteSpace: "nowrap",
          }}>
            Create yours →
          </Link>
          <button
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Menu"
            aria-expanded={menuOpen}
            style={{
              background: "none", border: "none", cursor: "pointer",
              // 44x44 minimum touch target (bars stay the same size, centered).
              width: "44px", height: "44px",
              display: "flex", flexDirection: "column",
              gap: "4px", alignItems: "center", justifyContent: "center",
            }}
          >
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              style={{ display: "block", width: "20px", height: "2px", background: "#C8A96E", borderRadius: "2px" }}
            />
            <motion.span
              animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
              style={{ display: "block", width: "20px", height: "2px", background: "#C8A96E", borderRadius: "2px" }}
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              style={{ display: "block", width: "20px", height: "2px", background: "#C8A96E", borderRadius: "2px" }}
            />
          </button>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            style={{
              position: "fixed",
              top: "56px", left: 0, right: 0,
              zIndex: 49,
              background: "rgba(8,14,26,0.97)",
              backdropFilter: "blur(16px)",
              borderBottom: "1px solid rgba(255,255,255,0.06)",
              padding: "16px 24px 24px",
              display: "flex", flexDirection: "column", gap: "4px",
            }}
          >
            {[
              { label: "About Star Maps", href: "/about" },
              { label: "How it works", href: "/#how-it-works" },
              { label: "FAQ", href: "/#faq" },
              { label: "Privacy Policy", href: "/privacy" },
            ].map((item, i, arr) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  display: "block",
                  padding: "14px 0",
                  fontSize: "16px",
                  color: "rgba(138,175,212,0.85)",
                  textDecoration: "none",
                  borderBottom: i < arr.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none",
                }}
              >
                {item.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop overlay when menu is open */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMenuOpen(false)}
            style={{
              position: "fixed", inset: 0, zIndex: 48,
              background: "rgba(0,0,0,0.4)",
            }}
          />
        )}
      </AnimatePresence>

      <style>{`
        .nav-logo-short { display: none; }
        .nav-mobile-right { display: none !important; }

        @media (max-width: 640px) {
          .nav-logo-full  { display: none; }
          .nav-logo-short { display: block; }
          .nav-desktop-links { display: none !important; }
          .nav-mobile-right  { display: flex !important; }
        }
      `}</style>
    </>
  );
}
