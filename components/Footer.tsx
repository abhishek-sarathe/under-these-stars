import Link from "next/link";
// FaFacebookF removed with the placeholder Facebook link — re-add when a real profile exists.
import { FaInstagram, FaXTwitter, FaYoutube, FaEnvelope, FaWhatsapp } from "react-icons/fa6";

const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/underthesestars.in/", Icon: FaInstagram },
  { label: "X",         href: "https://x.com/utsstars",                         Icon: FaXTwitter },
  // Hidden until a real Facebook profile exists — a "#" link shipped a dead
  // social icon that opened a blank tab. Restore the href to re-enable.
  // { label: "Facebook",  href: "#",                                             Icon: FaFacebookF },
  { label: "YouTube",   href: "https://www.youtube.com/@HelloUnderTheseStars",  Icon: FaYoutube },
];

// Footer navigation columns. Every href here points to a real route or anchor.
const COLUMNS = [
  {
    title: "Explore",
    links: [
      { label: "How it works", href: "/#how-it-works" },
      { label: "Examples",     href: "/star-map-examples" },
      { label: "Pricing",      href: "/#pricing" },
      { label: "Journal",      href: "/blog" },
      { label: "FAQ",          href: "/#faq" },
      { label: "Create yours", href: "/customize" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Star Maps", href: "/about" },
      { label: "How accurate?",   href: "/how-accurate-are-star-maps" },
      { label: "Contact",         href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy",     href: "/privacy" },
      { label: "Terms of Service",   href: "/terms" },
      { label: "Refund & Shipping",  href: "/refund" },
    ],
  },
];

const CONTACT_EMAIL = "hello@underthesestars.in";
const CONTACT_PHONE = "+91 83196 16828";
// wa.me needs the number with country code and no "+" or spaces.
const WHATSAPP_NUMBER = "918319616828";
const WHATSAPP_MSG = "Hi! I have a question about Under These Stars.";

export default function Footer() {
  return (
    <footer style={{
      background: "#050B14",
      borderTop: "1px solid rgba(255,255,255,0.06)",
      padding: "64px 24px 32px",
    }}>
      <style>{`
        .uts-foot-link { color: rgba(138,175,212,0.5); text-decoration: none; font-size: 14px; transition: color 0.2s; }
        .uts-foot-link:hover { color: #C8A96E; }
        .uts-social { color: rgba(138,175,212,0.45); display: flex; transition: color 0.2s, transform 0.2s; }
        .uts-social:hover { color: #C8A96E; transform: translateY(-2px); }
        .uts-foot-grid {
          display: grid;
          grid-template-columns: 1.6fr 1fr 1fr 1fr;
          gap: 48px;
          max-width: 1080px;
          margin: 0 auto;
        }
        @media (max-width: 760px) {
          .uts-foot-grid { grid-template-columns: 1fr 1fr; gap: 36px 24px; }
          .uts-foot-brand { grid-column: 1 / -1; }
        }
      `}</style>

      <div className="uts-foot-grid">
        {/* Brand column */}
        <div className="uts-foot-brand" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <span style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontSize: "20px", fontWeight: 700, color: "#C8A96E",
          }}>
            Under These Stars
          </span>
          <p style={{
            fontSize: "14px", lineHeight: 1.7, color: "rgba(138,175,212,0.55)",
            maxWidth: "320px", margin: 0,
          }}>
            Custom star maps of the exact sky from your most meaningful moment —
            computed from real astronomical data, printed to keep.
          </p>
          <div style={{ display: "flex", gap: "18px", alignItems: "center", marginTop: "4px" }}>
            {SOCIALS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="uts-social"
              >
                <Icon size={19} />
              </a>
            ))}
          </div>
        </div>

        {/* Nav columns */}
        {COLUMNS.map(col => (
          <div key={col.title} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <h3 style={{
              fontSize: "12px", fontWeight: 700, letterSpacing: "1.5px",
              textTransform: "uppercase", color: "rgba(138,175,212,0.85)", margin: 0,
            }}>
              {col.title}
            </h3>
            {col.links.map(l => (
              <Link key={l.href} href={l.href} className="uts-foot-link">
                {l.label}
              </Link>
            ))}
          </div>
        ))}
      </div>

      {/* Contact strip */}
      <div style={{
        maxWidth: "1080px", margin: "48px auto 0", paddingTop: "28px",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        display: "flex", flexWrap: "wrap", gap: "12px 32px", alignItems: "center",
      }}>
        <a href={`mailto:${CONTACT_EMAIL}`} className="uts-foot-link"
           style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <FaEnvelope size={14} /> {CONTACT_EMAIL}
        </a>
        <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MSG)}`}
           target="_blank" rel="noopener noreferrer"
           className="uts-foot-link" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <FaWhatsapp size={15} /> Chat on WhatsApp
        </a>
        <a href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`} className="uts-foot-link">
          {CONTACT_PHONE}
        </a>
        <a href="https://ig.me/m/underthesestars.in" target="_blank" rel="noopener noreferrer"
           className="uts-foot-link" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <FaInstagram size={14} /> Message us on Instagram
        </a>
      </div>

      {/* Copyright bar */}
      <div style={{
        maxWidth: "1080px", margin: "28px auto 0", paddingTop: "24px",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: "6px",
      }}>
        <p style={{ fontSize: "12px", color: "rgba(138,175,212,0.3)", margin: 0 }}>
          © {new Date().getFullYear()} Under These Stars. All rights reserved.
        </p>
        <p style={{ fontSize: "11px", color: "rgba(138,175,212,0.15)", margin: 0 }}>
          Made on Earth. Data from space.
        </p>
      </div>
    </footer>
  );
}
