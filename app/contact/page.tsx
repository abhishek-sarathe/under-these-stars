import Link from "next/link";
import { FaInstagram, FaXTwitter, FaFacebookF, FaYoutube, FaEnvelope, FaPhone, FaClock } from "react-icons/fa6";

export const metadata = {
  title: "Contact",
  description: "Get in touch with Under These Stars — questions about your order, custom star maps, or support.",
  alternates: { canonical: "/contact" },
};

const CONTACT_EMAIL = "hello@underthesestars.in";
const CONTACT_PHONE = "+91 83196 16828"; // TODO: replace with your business number

const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/underthesestars.in/", Icon: FaInstagram },
  { label: "X",         href: "https://x.com/utsstars",                         Icon: FaXTwitter },
  { label: "Facebook",  href: "#", Icon: FaFacebookF },
  { label: "YouTube",   href: "https://www.youtube.com/@HelloUnderTheseStars", Icon: FaYoutube },
];

export default function ContactPage() {
  const card: React.CSSProperties = {
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: "14px",
    padding: "24px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  };
  const iconWrap: React.CSSProperties = {
    width: "42px", height: "42px", borderRadius: "10px",
    background: "rgba(200,169,110,0.1)", border: "1px solid rgba(200,169,110,0.25)",
    display: "flex", alignItems: "center", justifyContent: "center", color: "#C8A96E",
  };
  const label: React.CSSProperties = {
    fontSize: "12px", fontWeight: 700, letterSpacing: "1.5px",
    textTransform: "uppercase", color: "rgba(138,175,212,0.6)",
  };
  const value: React.CSSProperties = {
    fontSize: "16px", color: "white", textDecoration: "none",
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "radial-gradient(ellipse at top, #1B2D4F 0%, #080E1A 60%)",
      paddingTop: "96px", paddingBottom: "80px",
    }}>
      <style>{`
        .uts-social { color: rgba(138,175,212,0.45); display: flex; transition: color 0.2s, transform 0.2s; }
        .uts-social:hover { color: #C8A96E; transform: translateY(-2px); }
        .uts-contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        @media (max-width: 620px) { .uts-contact-grid { grid-template-columns: 1fr; } }
      `}</style>

      <div style={{ maxWidth: "680px", margin: "0 auto", padding: "0 24px" }}>
        <h1 style={{
          fontFamily: "var(--font-playfair), Georgia, serif",
          fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700,
          color: "white", marginBottom: "12px",
        }}>
          Get in touch
        </h1>
        <p style={{
          fontSize: "16px", color: "rgba(138,175,212,0.7)", lineHeight: 1.7,
          marginBottom: "40px", maxWidth: "520px",
        }}>
          Questions about your order, a custom request, or anything else? We&apos;re
          a small team and we read every message. The fastest way to reach us is email.
        </p>

        <div className="uts-contact-grid">
          {/* Email */}
          <div style={card}>
            <div style={iconWrap}><FaEnvelope size={17} /></div>
            <span style={label}>Email</span>
            <a href={`mailto:${CONTACT_EMAIL}`} style={value}>{CONTACT_EMAIL}</a>
          </div>

          {/* Phone */}
          <div style={card}>
            <div style={iconWrap}><FaPhone size={16} /></div>
            <span style={label}>Phone</span>
            <a href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`} style={value}>{CONTACT_PHONE}</a>
          </div>
        </div>

        {/* Response time */}
        <div style={{ ...card, marginTop: "16px", flexDirection: "row", alignItems: "center", gap: "16px" }}>
          <div style={iconWrap}><FaClock size={16} /></div>
          <div>
            <span style={label}>Response time</span>
            <p style={{ fontSize: "15px", color: "rgba(138,175,212,0.8)", margin: "6px 0 0", lineHeight: 1.6 }}>
              We typically reply within 1 business day. For order issues, include your
              order ID so we can help faster.
            </p>
          </div>
        </div>

        {/* Socials */}
        <div style={{ marginTop: "40px" }}>
          <span style={{ ...label, display: "block", marginBottom: "16px" }}>Find us</span>
          <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
            {SOCIALS.map(({ label: l, href, Icon }) => (
              <a key={l} href={href} target="_blank" rel="noopener noreferrer"
                 aria-label={l} className="uts-social">
                <Icon size={22} />
              </a>
            ))}
          </div>
        </div>

        <div style={{ marginTop: "56px", paddingTop: "28px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <Link href="/" style={{ fontSize: "14px", color: "rgba(138,175,212,0.5)", textDecoration: "none" }}>
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
