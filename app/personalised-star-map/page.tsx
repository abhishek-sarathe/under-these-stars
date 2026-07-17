import type { Metadata } from "next";
import Footer from "@/components/Footer";
import LandingLayout, { type LandingContent, type LandingFaq } from "@/components/LandingLayout";
import { landingJsonLd } from "@/lib/landingSchema";

const PATH = "/personalised-star-map";

export const metadata: Metadata = {
  title: "Personalised Star Map — The Exact Sky from Your Date",
  description:
    "A personalised star map plots the real night sky over your date, time and place — computed from NASA DE440 + Hipparcos data and printed as a poster. Instant digital download.",
  alternates: { canonical: PATH },
  openGraph: {
    title: "Personalised Star Map — The Exact Sky from Your Date",
    description: "The real night sky over your moment, computed from NASA data and printed as a poster. Instant PNG + PDF, delivered digitally.",
    url: `https://underthesestars.in${PATH}`,
    type: "website",
  },
};

const FAQS: LandingFaq[] = [
  {
    q: "What is a personalised star map?",
    a: "A personalised star map is a poster of the real night sky as it was over a specific date, time and place that matters to you. Instead of generic art, every star, planet and the Moon is placed at its true position for your exact moment — so the map belongs to that night and no other.",
  },
  {
    q: "How is it personalised to me?",
    a: "You choose the date, the time and the city. From those we compute the exact sky over that spot — which stars were overhead, the Moon's phase, where the planets sat. You then add your own title and dedication and pick the style, so both the astronomy and the words are yours.",
  },
  {
    q: "Are personalised star maps accurate?",
    a: "Ours are. Every map is computed from NASA's DE440 ephemeris and the Hipparcos catalogue, and you can verify any map yourself in free planetarium software.",
    links: [{ anchor: "verify any map yourself in free planetarium software", href: "/how-accurate-are-star-maps" }],
  },
  {
    q: "What occasions is a personalised star map good for?",
    a: "Anniversaries, birthdays, weddings, the night you met, a baby's arrival — any moment worth keeping. It also makes a genuinely unique gift for the person who already has everything.",
    links: [
      { anchor: "Anniversaries", href: "/anniversary-star-map" },
      { anchor: "a genuinely unique gift", href: "/unique-personalised-gifts" },
    ],
  },
  {
    q: "What do I receive, and how much is it?",
    a: "A 300 DPI PNG and a print-ready A4 PDF, delivered to your email instantly after payment. It's a one-time payment — a single map, or both map styles together for a little more — and the files are yours forever. The exact price in your local currency is shown at checkout.",
  },
  {
    q: "Are you India-based?",
    a: "Yes — we make custom star maps in India, delivered instantly with no shipping or customs.",
    links: [{ anchor: "custom star maps in India", href: "/custom-star-map-india" }],
  },
];

const content: LandingContent = {
  eyebrow: "Personalised star maps",
  h1: "A personalised star map of your night",
  h1Emphasis: "your night",
  intro: {
    text: "A personalised star map is an exact, astronomical rendering of the night sky over one moment that matters to you — your date, your time, your city. It isn't decorative art: every star is placed by calculation. Pick the moment, and we compute the real sky and render it as a print-ready poster.",
    links: [{ anchor: "placed by calculation", href: "/how-accurate-are-star-maps" }],
  },
  example: {
    src: "/poster-birthday.png",
    alt: "A personalised star map poster for a birthday, showing the night sky over Jabalpur",
    caption: "A personalised star map — the sky over Jabalpur on 1st January 1997.",
  },
  pointsHeading: "Why a personalised star map",
  points: [
    { title: "Truly one to a moment", body: { text: "Computed for your exact date, time and place — the same evening in Mumbai and Delhi produces a different map, so yours is unrepeatable." } },
    { title: "Real, not clip-art", body: { text: "4,995 real stars and 88 constellations at their true positions.", links: [{ anchor: "their true positions", href: "/how-accurate-are-star-maps" }] } },
    { title: "Two map styles", body: { text: "Your Sky (the view directly overhead) or All Stars (the full celestial sphere). Not sure? Get both." } },
    { title: "Yours in minutes", body: { text: "Design in about two minutes and download a 300 DPI PNG + print-ready PDF instantly." } },
  ],
  faqs: FAQS,
  ctaHeading: "Map your night sky",
  ctaSub: { text: "Pick a date, a place and a style — your personalised star map is ready in minutes." },
};

export default function Page() {
  return (
    <>
      <LandingLayout content={content} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(landingJsonLd({ path: PATH, name: "Personalised Star Map", description: metadata.description as string, faqs: FAQS })),
      }} />
      <Footer />
    </>
  );
}
