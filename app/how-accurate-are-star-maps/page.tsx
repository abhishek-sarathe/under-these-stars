import type { Metadata } from "next";
import Footer from "@/components/Footer";
import AccuracyContent, { type AccuracyFaq } from "@/components/AccuracyContent";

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

// Single source for the methodology FAQ: rendered by AccuracyContent AND used
// verbatim in the FAQPage JSON-LD below, so the schema can't drift from the page.
const FAQS: AccuracyFaq[] = [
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

export default function HowAccuratePage() {
  return (
    <>
      <AccuracyContent faqs={FAQS} />

      {/* Article + FAQPage structured data, generated from the same FAQ array */}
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

      <Footer />
    </>
  );
}
