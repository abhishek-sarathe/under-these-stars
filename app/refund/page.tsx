import Link from "next/link";

export const metadata = {
  title: "Refund & Shipping",
  description: "How delivery works and our refund policy for custom star maps from Under These Stars.",
  alternates: { canonical: "/refund" },
};

const CONTACT_EMAIL = "hello@underthesestars.in";

export default function RefundPage() {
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
        <div style={{ marginBottom: "40px" }}>
          <h1 style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, color: "white", marginBottom: "12px",
          }}>Refund &amp; Shipping Policy</h1>
          <p style={{ ...p, color: "rgba(138,175,212,0.45)", fontSize: "13px" }}>Last updated: June 2026</p>
          <p style={p}>
            Under These Stars sells personalised digital star maps. This page explains
            how your order is delivered and the terms around refunds.
          </p>
        </div>

        <h2 style={h2}>Delivery</h2>
        <div style={highlight}>
          Your star map is a digital product. There is nothing physical to ship.
          As soon as your payment is confirmed, your download links appear on screen
          and are also emailed to the address you provided at checkout — delivery is instant.
        </div>
        <p style={p}>
          Because delivery is digital and instant, there are no shipping charges and no
          shipping address is required.
        </p>
        <p style={p}>
          Please make sure the email address you enter at checkout is correct. If your
          email does not arrive within a few minutes, first check your spam or promotions
          folder. If you still cannot find it, contact us at{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: "#C8A96E" }}>{CONTACT_EMAIL}</a>{" "}
          with your order ID and we will resend your files.
        </p>

        <h2 style={h2}>Refunds</h2>
        <p style={p}>
          Each star map is generated to order and personalised to your specific moment.
          Because of this, <strong style={{ color: "white" }}>we do not offer refunds or
          cancellations once an order has been placed and the files have been generated.</strong>
        </p>

        <h2 style={h2}>Not happy with your design? One free re-creation.</h2>
        <div style={highlight}>
          If you are not satisfied with how your design turned out, or you made a typo
          in the text, we will create a fresh version for you free of charge — once per order.
          The new version uses the same date, time, and place as your original order.
        </div>
        <p style={p}>
          This one-time re-creation lets you fix things like the dedication text, title,
          or design choices. It keeps the same astronomical moment (date, time, and location),
          since that is the heart of your star map. To request your free re-creation, email{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: "#C8A96E" }}>{CONTACT_EMAIL}</a>{" "}
          within 7 days of your purchase and include your order ID.
        </p>
        <p style={p}>
          The free re-creation is available once per order. Further changes after that
          would be treated as a new order.
        </p>

        <h2 style={h2}>When we do issue refunds</h2>
        <p style={p}>
          We will issue a full refund in genuine cases where the fault is on our side,
          including:
        </p>
        <ul style={{ ...p, paddingLeft: "20px" }}>
          <li style={{ marginBottom: "8px" }}>You were charged but your order failed and no files were generated.</li>
          <li style={{ marginBottom: "8px" }}>You were charged more than once for the same order.</li>
          <li style={{ marginBottom: "8px" }}>A technical problem on our end prevents us from delivering your files and we are unable to resolve it.</li>
        </ul>
        <p style={p}>
          In these cases, contact us with your order ID and we will verify and process the
          refund to your original payment method. Refunds are handled through Razorpay and
          typically take 5–7 business days to reflect, depending on your bank.
        </p>

        <h2 style={h2}>Questions</h2>
        <p style={p}>
          For anything related to delivery or refunds, email{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: "#C8A96E" }}>{CONTACT_EMAIL}</a>.
          We aim to respond within 1 business day.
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
