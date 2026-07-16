import Link from "next/link";

export const metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for underthesestars.in — what data we collect, why, and how we handle it.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  const sec: React.CSSProperties = { maxWidth: "720px", margin: "0 auto", padding: "0 24px" };
  const h2: React.CSSProperties = {
    fontFamily: "var(--font-playfair), Georgia, serif",
    fontSize: "20px", fontWeight: 600, color: "white", marginBottom: "12px", marginTop: "48px",
  };
  const p: React.CSSProperties = {
    fontSize: "15px", color: "rgba(138,175,212,0.75)", lineHeight: 1.8, marginBottom: "14px",
  };
  const highlight: React.CSSProperties = {
    background: "rgba(200,169,110,0.08)", border: "1px solid rgba(200,169,110,0.2)",
    borderLeft: "3px solid #C8A96E", borderRadius: "0 10px 10px 0",
    padding: "16px 20px", marginBottom: "24px",
    fontSize: "15px", color: "rgba(138,175,212,0.85)", lineHeight: 1.7,
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "radial-gradient(ellipse at top, #1B2D4F 0%, #080E1A 60%)",
      paddingTop: "96px", paddingBottom: "80px",
    }}>
      <div style={sec}>

        <div style={{ marginBottom: "48px" }}>
          <h1 style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, color: "white", marginBottom: "12px",
          }}>Privacy Policy</h1>
          <p style={{ ...p, color: "rgba(138,175,212,0.45)", fontSize: "13px" }}>Last updated: June 2026</p>
          <p style={p}>
            Under These Stars operates underthesestars.in. This policy explains, in plain
            language, what personal data we collect, why we need it, how long we keep it,
            and the choices you have. No legal jargon.
          </p>
        </div>

        {/* Birth data — honest framing */}
        <div style={{
          padding: "24px", borderRadius: "12px",
          background: "rgba(200,169,110,0.06)", border: "1px solid rgba(200,169,110,0.25)",
          marginBottom: "40px",
        }}>
          <p style={{ fontSize: "14px", fontWeight: 700, color: "#C8A96E",
            letterSpacing: "1px", textTransform: "uppercase", margin: "0 0 12px" }}>
            A note on your birth date, time and location
          </p>
          <p style={{ fontSize: "15px", color: "rgba(138,175,212,0.85)", lineHeight: 1.7, margin: 0 }}>
            We know date of birth, time of birth, and place of birth can feel sensitive —
            these are the same details used in kundali, matrimony, and astrology.{" "}
            <strong style={{ color: "white" }}>We use them only to compute the star positions
            for your poster. We never share or sell them, and we remove these personal
            details from our records 30 days after your order is complete.</strong>
          </p>
        </div>

        <h2 style={h2}>What we collect and why</h2>
        <p style={p}>We collect only what is needed to generate and deliver your poster:</p>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "28px" }}>
          {[
            ["Email address", "To send your download link, a one-time reminder before your files are removed, and — if your payment doesn't complete — a single message to help you finish your order. Also used if you contact support."],
            ["Name", "Used only to personalise the dedication text on your poster."],
            ["City, latitude, longitude", "Required to compute exact star positions for your location."],
            ["Date and time", "Required to compute the sky at your specific moment."],
            ["Occasion, title choice, custom text", "Used to generate your poster's title and dedication."],
            ["Payment confirmation ID", "We never see or store your card, UPI, or bank details — Razorpay handles all payment data. We only receive a reference ID confirming the payment."],
          ].map(([field, reason]) => (
            <div key={field} style={{
              padding: "14px 16px", borderRadius: "10px",
              background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)",
            }}>
              <p style={{ fontSize: "14px", fontWeight: 600, color: "white", margin: "0 0 4px" }}>{field}</p>
              <p style={{ fontSize: "14px", color: "rgba(138,175,212,0.65)", margin: 0, lineHeight: 1.6 }}>{reason}</p>
            </div>
          ))}
        </div>

        <h2 style={h2}>Your consent</h2>
        <p style={p}>
          When you place an order and click <strong style={{ color: "white" }}>Pay</strong>,
          you consent to us processing the details above for the single purpose of creating
          and delivering your star map. We do not use them for anything else. You can withdraw
          your consent at any time by contacting us (see below) — though note that some details
          are needed to complete an order you&apos;ve already placed.
        </p>

        <h2 style={h2}>Emails we send</h2>
        <p style={p}>
          We only send <strong style={{ color: "white" }}>transactional</strong> emails tied to
          your order — never marketing or promotions:
        </p>
        <ul style={{ ...p, paddingLeft: "20px" }}>
          <li style={{ marginBottom: "8px" }}>Your download links, right after payment.</li>
          <li style={{ marginBottom: "8px" }}>A single, friendly reminder before your files are removed, so you don&apos;t lose access.</li>
          <li style={{ marginBottom: "8px" }}>If a payment doesn&apos;t go through, one message — with a preview — so you can finish your order if you&apos;d like.</li>
        </ul>
        <p style={p}>
          That&apos;s it. Every email includes a way to opt out, and we honour it immediately.
        </p>

        <h2 style={h2}>How long we keep your data</h2>
        <div style={highlight}>
          <strong style={{ color: "white" }}>30 days</strong> after your order is complete, we
          automatically remove your personal details — name, exact latitude and longitude, birth
          date, birth time, city, custom title, and dedication — from our active records.
        </div>
        <p style={p}>
          <strong style={{ color: "white" }}>Your poster files and download link stay available
          for 120 days</strong> from your order, so you can re-download and share them whenever
          you like during that window. After 120 days the files are deleted and the link stops
          working. The files you&apos;ve already downloaded are yours to keep and print forever.
        </p>
        <p style={p}>
          After your personal details are removed, we keep only what tax law requires: your
          email, order ID, amount paid, plan, and payment date. These billing records are
          retained for the period required under Indian tax (GST) law — currently up to several
          years — and for nothing else.
        </p>
        <p style={p}>
          We may keep anonymised design choices (theme, colours, layout — with no name, contact,
          or birth details, and no link back to you) to understand and improve the product. If
          you ask us to delete your data, we exclude your order from this entirely.
        </p>

        <h2 style={h2}>Deleting your data</h2>
        <p style={p}>
          You can ask us to delete your personal data <strong style={{ color: "white" }}>at any
          time</strong> — email us and we&apos;ll action it promptly, within 7 business days at
          the latest. If you ask before the automatic 30-day removal, we delete your personal
          details and your poster files straight away, keeping only the billing record we are
          legally required to retain.
        </p>

        <h2 style={h2}>Who we share data with</h2>
        <p style={p}>
          <strong style={{ color: "white" }}>We do not sell, rent, or share your personal data
          with any third party for their own purposes.</strong> We use the following services
          strictly to operate our product:
        </p>
        <ul style={{ ...p, paddingLeft: "20px" }}>
          {[
            ["Razorpay", "Payment processing. They receive your payment details — we do not."],
            ["Supabase (AWS)", "Database and file storage, with disk-level encryption. Your data is stored here until deletion."],
            ["Resend", "Email delivery. Receives your email address to send your links."],
            ["Groq", "AI title generation. We send only your occasion, name, city, and event date — nothing else."],
            ["Railway", "API server hosting. Processes your request but does not store data independently."],
            ["Vercel", "Frontend hosting. Does not access your personal data."],
            ["PostHog", "Privacy-friendly product analytics. We record aggregate events like 'theme selected' and 'payment completed'. We do not send your name, birth details, or email to PostHog. To recognise repeat visits we use a one-way code derived from your email, which PostHog cannot turn back into your address."],
          ].map(([name, desc]) => (
            <li key={name} style={{ marginBottom: "10px" }}>
              <strong style={{ color: "white" }}>{name}</strong> — {desc}
            </li>
          ))}
        </ul>

        <h2 style={h2}>Your rights (DPDP Act 2023 & Rules 2025)</h2>
        <p style={p}>Under India&apos;s Digital Personal Data Protection law, you have the right to:</p>
        <ul style={{ ...p, paddingLeft: "20px" }}>
          <li style={{ marginBottom: "8px" }}>Access the personal data we hold about you</li>
          <li style={{ marginBottom: "8px" }}>Correct any inaccurate data</li>
          <li style={{ marginBottom: "8px" }}>Request deletion of your data at any time</li>
          <li style={{ marginBottom: "8px" }}>Withdraw consent for processing</li>
          <li style={{ marginBottom: "8px" }}>Raise a grievance with us or with the Data Protection Board of India</li>
        </ul>
        <p style={p}>To exercise any right, email us at the address below. We respond within 7 business days.</p>

        <h2 style={h2}>Children&apos;s data</h2>
        <p style={p}>
          A star map often marks a child&apos;s birth. If the details you enter relate to a child,
          by placing the order you confirm you are the child&apos;s parent or guardian, or are
          otherwise authorised to provide that information. We use the data only to make the
          poster, and we never profile, track, or advertise to children.
        </p>

        <h2 style={h2}>Cookies and analytics</h2>
        <p style={p}>
          We use essential cookies required for the site to function (session management and the
          Razorpay payment flow). We also use PostHog, which sets a cookie to count unique
          visitors and which features are used. PostHog records only the events we name
          explicitly — not every click, keystroke, or form entry. We do not run advertising
          pixels or third-party ad networks.
        </p>

        <h2 style={h2}>Contact &amp; Grievance Officer</h2>
        <p style={p}>For any privacy concern, data request, or grievance, contact our Grievance Officer:</p>
        <p style={{ ...p, color: "rgba(200,169,110,0.8)" }}>
          Grievance Officer, Under These Stars<br />
          underthesestars.in<br />
          hello@underthesestars.in<br />
          Response time: within 7 business days
        </p>

        <div style={{ marginTop: "64px", paddingTop: "32px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <Link href="/" style={{ fontSize: "14px", color: "rgba(138,175,212,0.5)", textDecoration: "none" }}>
            ← Back to home
          </Link>
        </div>

      </div>
    </div>
  );
}