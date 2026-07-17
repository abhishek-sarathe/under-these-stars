import Link from "next/link";

export const metadata = {
  title: "Terms of Service",
  description: "The terms and conditions for using Under These Stars and ordering custom star maps.",
  alternates: { canonical: "/terms" },
};

const CONTACT_EMAIL = "hello@underthesestars.in";

export default function TermsPage() {
  const sec: React.CSSProperties = { maxWidth: "720px", margin: "0 auto", padding: "0 24px" };
  const h2: React.CSSProperties = {
    fontFamily: "var(--font-playfair), Georgia, serif",
    fontSize: "20px", fontWeight: 600, color: "white", marginBottom: "12px", marginTop: "48px",
  };
  const p: React.CSSProperties = {
    fontSize: "15px", color: "rgba(138,175,212,0.75)", lineHeight: 1.8, marginBottom: "14px",
  };
  const link = { color: "#C8A96E" };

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
          }}>Terms of Service</h1>
          <p style={{ ...p, color: "rgba(138,175,212,0.45)", fontSize: "13px" }}>Last updated: June 2026</p>
          <p style={p}>
            These terms govern your use of underthesestars.in and any order you place with us.
            By using the site or buying a star map, you agree to these terms.
          </p>
        </div>

        <h2 style={h2}>1. What we offer</h2>
        <p style={p}>
          Under These Stars creates personalised digital star maps — artwork showing the
          position of the stars for a specific date, time, and place that you choose. The
          product is delivered to you as digital files. We do not ship any physical item.
        </p>

        <h2 style={h2}>2. Placing an order</h2>
        <p style={p}>
          You can order without creating an account. When you place an order, you provide
          details such as a date, time, location, name, and any custom text. You are
          responsible for making sure these details are correct before paying — your star
          map is generated based on exactly what you enter.
        </p>
        <p style={p}>
          By clicking <strong style={{ color: "white" }}>Pay</strong> to place your order, you
          agree to these Terms and to our{" "}
          <Link href="/privacy" style={link}>Privacy Policy</Link>, including how we process the
          details you provide to create and deliver your star map.
        </p>
        <p style={p}>
          Prices are shown in your local currency where we support it (for example INR, USD,
          GBP, EUR) and in Indian Rupees (INR) otherwise. The price and currency you see at
          checkout are the amount you will be charged. Payment is processed securely by
          Razorpay. We never see or store your card, UPI, or bank details.
        </p>

        <h2 style={h2}>3. Delivery, refunds, and corrections</h2>
        <p style={p}>
          Delivery is digital and instant, and our refund terms — including your one-time
          free re-creation if you are not satisfied or made a typo — are described in full
          in our{" "}
          <Link href="/refund" style={link}>Refund &amp; Shipping Policy</Link>.
        </p>

        <h2 style={h2}>4. Use of your star map</h2>
        <p style={p}>
          The star map you purchase is for your personal, non-commercial use — for example
          as a gift, print, or keepsake. You may print it and share it personally. You may
          not resell it, redistribute it commercially, or claim the underlying design as
          your own work.
        </p>
        <p style={p}>
          The positions of the stars are based on publicly available astronomical data. The
          design, layout, artwork, and software used to generate your map remain the property
          of Under These Stars.
        </p>

        <h2 style={h2}>5. Our content and brand</h2>
        <p style={p}>
          The website, its design, code, logos, text, and the name &quot;Under These Stars&quot;
          are owned by us and protected by applicable laws. You may not copy, reproduce, or
          reuse them without our written permission.
        </p>

        <h2 style={h2}>6. Acceptable use</h2>
        <p style={p}>
          You agree not to misuse the site — for example by attempting to disrupt it, access
          it through automated means without permission, submit unlawful or offensive custom
          text, or infringe anyone&apos;s rights. We may decline or cancel orders that violate
          these terms.
        </p>

        <h2 style={h2}>7. Privacy</h2>
        <p style={p}>
          We handle your personal data as described in our{" "}
          <Link href="/privacy" style={link}>Privacy Policy</Link>, which forms part of these terms.
        </p>

        <h2 style={h2}>8. Limitation of liability</h2>
        <p style={p}>
          We provide our product with reasonable care, but to the extent permitted by law,
          our total liability for any claim relating to an order is limited to the amount you
          paid for that order. We are not liable for indirect or consequential losses, or for
          issues caused by incorrect details you provided.
        </p>

        <h2 style={h2}>9. Changes to these terms</h2>
        <p style={p}>
          We may update these terms from time to time. The version published on this page at
          the time of your order is the version that applies to that order.
        </p>

        <h2 style={h2}>10. Governing law</h2>
        <p style={p}>
          These terms are governed by the laws of India. Any disputes are subject to the
          jurisdiction of the courts of Bengaluru, Karnataka.
        </p>

        <h2 style={h2}>11. Contact</h2>
        <p style={p}>
          For any questions about these terms, contact us at{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} style={link}>{CONTACT_EMAIL}</a>.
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
