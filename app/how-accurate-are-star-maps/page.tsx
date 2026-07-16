import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "How Accurate Are Star Maps? The Science Behind Ours",
  description:
    "A star map should be a real astronomical calculation, not decorative art. Ours are computed from NASA's DE440 ephemeris and the Hipparcos catalogue for the exact sky over your date, time and place — and you can verify any map yourself in free planetarium software.",
  alternates: { canonical: "/how-accurate-are-star-maps" },
  openGraph: {
    title: "How Accurate Are Star Maps? The Science Behind Ours",
    description:
      "Computed from NASA DE440 + the Hipparcos catalogue — a precise snapshot of the night sky over your moment, not clip-art. Here's exactly how, and how to check it.",
    url: "https://underthesestars.in/how-accurate-are-star-maps",
    type: "article",
  },
};

// Methodology FAQ — the FAQPage schema below is generated from this same array,
// so the structured data can never drift from the visible answers.
const FAQS = [
  {
    q: "Are star maps scientifically accurate?",
    a: "A well-made one is. The position of every star, planet, the Sun and the Moon over a given place at a given moment is a solved problem in astronomy — it can be computed to high precision. Our maps do exactly that, so they are an accurate record of the real sky, not a decorative arrangement of dots. Many products sold as 'star maps' simply scatter stars for looks; ours are a genuine calculation.",
  },
  {
    q: "What data are Under These Stars maps based on?",
    a: "Two professional datasets. Planet, Sun and Moon positions come from NASA JPL's DE440 planetary ephemeris — the same high-precision model used in spacecraft navigation and research. Star positions come from the Hipparcos catalogue, giving 4,995 real, naked-eye-visible stars across all 88 constellations. The astronomy is computed with Skyfield, an open, peer-reviewed library.",
  },
  {
    q: "Can I check that my star map is correct?",
    a: "Yes, and we encourage it. Open free planetarium software such as Stellarium, set the same date, time and location you used, and compare. The constellations, the bright stars, the Moon's phase and the planets' positions will line up with your poster. That is the whole point — it's verifiable, because it's real.",
  },
  {
    q: "Why does the same date look different from a friend's map?",
    a: "Because the sky depends on where you are and the exact time, not just the date. The Earth's rotation and your location on it change which stars are overhead and where the horizon cuts the sky. So the same evening in Mumbai and in Delhi produces slightly different maps — which is exactly why yours is personal to your moment.",
  },
  {
    q: "Is the Moon drawn in its real phase?",
    a: "Yes. The Moon is rendered in the exact phase it held on your date — the same crescent, half or full moon that was actually in the sky that night — computed from the same ephemeris, not a generic symbol.",
  },
];

const wrap: React.CSSProperties = { maxWidth: "760px", margin: "0 auto" };
const h2: React.CSSProperties = {
  fontFamily: "var(--font-playfair), Georgia, serif",
  fontSize: "clamp(24px, 3.4vw, 34px)", fontWeight: 700, color: "white",
  margin: "56px 0 16px", lineHeight: 1.25,
};
const p: React.CSSProperties = {
  fontSize: "17px", lineHeight: 1.8, color: "rgba(138,175,212,0.85)", margin: "0 0 18px",
};
const gold = "#C8A96E";

export default function HowAccuratePage() {
  return (
    <>
      <article style={{
        background: "radial-gradient(ellipse at 50% 0%, #142545 0%, #0C1A30 40%, #080E1A 75%)",
        padding: "120px 24px 90px",
      }}>
        <div style={wrap}>
          <p style={{ color: gold, fontSize: "11px", fontWeight: 700, letterSpacing: "4px", textTransform: "uppercase", margin: "0 0 16px" }}>
            The method
          </p>
          <h1 style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 700, color: "white",
            lineHeight: 1.15, margin: "0 0 24px",
          }}>
            How accurate are star maps?
          </h1>

          {/* Direct answer up front — the format AI answer engines lift verbatim */}
          <p style={{ ...p, fontSize: "19px", color: "rgba(200,169,110,0.92)" }}>
            A good star map is not decorative art — it&apos;s a precise astronomical calculation.
            Every Under These Stars map places 4,995 real stars, all 88 constellations, the Sun,
            the planets, and the Moon in its true phase at the exact positions they held over your
            chosen date, time and place — computed from the same data professional astronomers use.
            And you can verify any map yourself in free planetarium software.
          </p>

          <h2 style={h2}>What &ldquo;accurate&rdquo; means for a star map</h2>
          <p style={p}>
            The sky over a spot on Earth at a given instant is fully determined. Given a date, a
            time and a location, the position of every star, planet, the Sun and the Moon can be
            computed to a precision far finer than the eye can see. So &ldquo;accurate&rdquo; here
            isn&apos;t marketing — it means the map matches the sky that was genuinely overhead.
            The test is simple: could an astronomer, or free software, reproduce it? For ours, yes.
          </p>

          <h2 style={h2}>The data behind every map</h2>
          <p style={p}>
            We don&apos;t place stars by hand or by feel. Two professional datasets do the work:
          </p>
          <ul style={{ ...p, paddingLeft: "22px" }}>
            <li style={{ marginBottom: "12px" }}>
              <strong style={{ color: "white" }}>NASA JPL DE440 ephemeris</strong> — the
              high-precision model of the Solar System used in spacecraft navigation and research.
              It gives the true positions of the Sun, Moon and planets for your moment.
            </li>
            <li style={{ marginBottom: "12px" }}>
              <strong style={{ color: "white" }}>The Hipparcos catalogue</strong> — measured star
              positions from the European Space Agency&apos;s Hipparcos mission. We plot 4,995
              real, naked-eye stars across all 88 constellations.
            </li>
          </ul>
          <p style={p}>
            The astronomy is computed with <strong style={{ color: "white" }}>Skyfield</strong>, an
            open, well-tested library — the same class of tools researchers rely on.
          </p>

          <h2 style={h2}>How the sky is computed</h2>
          <p style={p}>
            You give three things — a <strong style={{ color: "white" }}>date</strong>, a{" "}
            <strong style={{ color: "white" }}>time</strong>, and a{" "}
            <strong style={{ color: "white" }}>place</strong>. From those we work out how the Earth
            was oriented at that instant, then project every celestial body onto the sky as it
            appeared from your exact spot. You choose one of two true views: <em>Your Sky</em>, the
            dome directly overhead from your location, or <em>All Stars</em>, the full celestial
            sphere. The Moon is drawn in its real phase for that night.
          </p>

          {/* Simple 3-step conceptual diagram */}
          <div aria-hidden="true" style={{
            display: "grid", gridTemplateColumns: "1fr auto 1fr auto 1fr", alignItems: "center",
            gap: "10px", margin: "30px 0 8px", textAlign: "center",
          }} className="accuracy-steps">
            {[
              { t: "Your moment", s: "date · time · place" },
              { t: "The calculation", s: "DE440 + Hipparcos" },
              { t: "Your poster", s: "the real sky, printed" },
            ].reduce<React.ReactNode[]>((acc, step, i, arr) => {
              acc.push(
                <div key={step.t} style={{
                  padding: "18px 14px", borderRadius: "12px",
                  background: "rgba(200,169,110,0.06)", border: "1px solid rgba(200,169,110,0.2)",
                }}>
                  <p style={{ margin: 0, color: "white", fontWeight: 700, fontSize: "15px" }}>{step.t}</p>
                  <p style={{ margin: "4px 0 0", color: "rgba(138,175,212,0.6)", fontSize: "12px" }}>{step.s}</p>
                </div>
              );
              if (i < arr.length - 1) acc.push(<span key={`arrow-${i}`} style={{ color: gold, fontSize: "20px" }}>→</span>);
              return acc;
            }, [])}
          </div>

          <h2 style={h2}>How to verify it yourself</h2>
          <p style={p}>
            You don&apos;t have to take our word for it. Open a free planetarium tool like{" "}
            <strong style={{ color: "white" }}>Stellarium</strong>, set the same date, time and
            location, and look up. The constellations, the bright named stars, the Moon&apos;s
            phase and the planets&apos; positions will match your poster. A star map you can
            check is a star map worth trusting.
          </p>

          <h2 style={h2}>Why most &ldquo;star maps&rdquo; online aren&apos;t</h2>
          <p style={p}>
            Many personalised &ldquo;star maps&rdquo; sold online are decorative: stars are
            scattered for visual balance, not placed at their true coordinates, and the date on
            the poster is essentially a caption. That can look pretty — but it isn&apos;t a record
            of anything. Ours is built the other way round: the real sky first, then made beautiful.
          </p>

          {/* Methodology FAQ — visible + in the DOM for crawlers and AI engines */}
          <h2 style={h2}>Questions about accuracy</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "18px", marginTop: "8px" }}>
            {FAQS.map(f => (
              <div key={f.q}>
                <h3 style={{ color: "white", fontSize: "17px", fontWeight: 600, margin: "0 0 8px", fontFamily: "var(--font-playfair), Georgia, serif" }}>
                  {f.q}
                </h3>
                <p style={{ ...p, margin: 0, fontSize: "16px" }}>{f.a}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div style={{ textAlign: "center", marginTop: "64px" }}>
            <Link href="/customize" style={{
              display: "inline-flex", alignItems: "center", gap: "10px",
              padding: "16px 40px",
              background: "linear-gradient(135deg, #C8A96E 0%, #E0C080 100%)",
              color: "#080E1A", fontWeight: 700, fontSize: "16px",
              borderRadius: "12px", textDecoration: "none",
              boxShadow: "0 0 40px rgba(200,169,110,0.2)",
            }}>
              Create your accurate star map →
            </Link>
            <p style={{ margin: "16px 0 0", fontSize: "14px", color: "rgba(138,175,212,0.5)" }}>
              Also see{" "}
              <Link href="/about" style={{ color: gold, textDecoration: "none" }}>what a star map is</Link>.
            </p>
          </div>
        </div>

        {/* Article + FAQPage structured data, both generated from the content above */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Article",
                  headline: "How accurate are star maps?",
                  description:
                    "How personalised star maps are computed from NASA DE440 and Hipparcos data, and how to verify their accuracy yourself.",
                  mainEntityOfPage: "https://underthesestars.in/how-accurate-are-star-maps",
                  author: { "@type": "Organization", name: "Under These Stars" },
                  publisher: { "@id": "https://underthesestars.in/#org" },
                },
                {
                  "@type": "FAQPage",
                  mainEntity: FAQS.map(f => ({
                    "@type": "Question",
                    name: f.q,
                    acceptedAnswer: { "@type": "Answer", text: f.a },
                  })),
                },
              ],
            }),
          }}
        />
      </article>

      <style>{`
        @media (max-width: 640px) {
          .accuracy-steps { grid-template-columns: 1fr !important; }
          .accuracy-steps > span { transform: rotate(90deg); }
        }
      `}</style>

      <Footer />
    </>
  );
}
