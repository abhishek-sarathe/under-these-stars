import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{
      background: "#050B14",
      borderTop: "1px solid rgba(255,255,255,0.05)",
      padding: "48px 24px",
    }}>
      <div style={{
        maxWidth: "1080px", margin: "0 auto",
        display: "flex", flexDirection: "column",
        alignItems: "center", gap: "24px",
      }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          
          <span style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontSize: "16px", fontWeight: 600, color: "#C8A96E",
          }}>
            Under These Stars
          </span>
        </div>

        {/* Links */}
        <div style={{ display: "flex", gap: "32px" }}>
          {[
            { label: "About Star Maps", href: "/about" },
            { label: "Privacy Policy", href: "/privacy" },
            { label: "Contact", href: "mailto:hello@underthesestars.in" },
          ].map(l => (
            <Link key={l.href} href={l.href} style={{
              fontSize: "13px", color: "rgba(138,175,212,0.4)",
              textDecoration: "none",
            }}>
              {l.label}
            </Link>
          ))}
        </div>
        {/* Social Links */}
        <div style={{ display: "flex", gap: "20px" }}>
        <a href="https://www.instagram.com/underthesestars.in/" target="_blank" rel="noopener noreferrer">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <defs>
              <radialGradient id="ig" cx="30%" cy="107%" r="150%">
                <stop offset="0%" stopColor="#ffd600"/>
                <stop offset="50%" stopColor="#ff0069"/>
                <stop offset="100%" stopColor="#d300c4"/>
              </radialGradient>
            </defs>
            <rect x="2" y="2" width="20" height="20" rx="6" ry="6" fill="url(#ig)"/>
            <circle cx="12" cy="12" r="4.5" stroke="white" strokeWidth="1.8" fill="none"/>
            <circle cx="17.5" cy="6.5" r="1.2" fill="white"/>
          </svg>
        </a>

        <a href="https://x.com/utsstars" target="_blank" rel="noopener noreferrer">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="white" opacity="0.4">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.912-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
          </svg>
        </a>
      </div>

        {/* Copyright */}
        <p style={{ fontSize: "12px", color: "rgba(138,175,212,0.25)" }}>
          © {new Date().getFullYear()} Under These Stars. All rights reserved.
        </p>
        <p style={{ fontSize: "11px", color: "rgba(138,175,212,0.12)", marginTop: "-16px" }}>
          Made on Earth. Data from space.
        </p>
      </div>
    </footer>
  );
}
