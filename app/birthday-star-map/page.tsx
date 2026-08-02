import type { Metadata } from "next";
import Footer from "@/components/Footer";
import LandingLayout, { type LandingContent, type LandingFaq } from "@/components/LandingLayout";
import { landingJsonLd } from "@/lib/landingSchema";

const PATH = "/birthday-star-map";

export const metadata: Metadata = {
  title: "Birthday Star Map — The Sky From the Night You Were Born",
  description:
    "A birthday star map recreates the exact night sky from the moment someone was born — computed from real data, printed as a keepsake poster. A birthday gift that's never been given before.",
  alternates: { canonical: PATH },
  openGraph: {
    title: "Birthday Star Map — The Sky From the Night You Were Born",
    description: "The exact night sky from the moment someone was born, as a poster. A birthday gift that's never been given before.",
    url: `https://underthesestars.in${PATH}`,
    type: "website",
  },
};

const FAQS: LandingFaq[] = [
  {
    q: "What is a birthday star map?",
    a: "It's a poster of the real night sky exactly as it was at the moment someone was born — the stars, the Moon's phase and the planets placed at their true positions over their birth city, at their birth time. It's a snapshot of the sky that was there the night they arrived, not a generic celebratory graphic.",
  },
  {
    q: "Do I need the exact birth time, or just the date?",
    a: "The date and city alone already produce an accurate map — the time just refines which stars sit where on the horizon. If you know the birth time, use it for the closest possible match; if not, midnight or the evening works fine as a meaningful stand-in.",
  },
  {
    q: "Is it a good gift for a milestone birthday — 18th, 30th, 50th?",
    a: "Yes, especially those. A milestone already asks for something more considered than a card, and a map of the exact sky from the day they were born ties the gift directly to the number being celebrated in a way nothing generic can.",
  },
  {
    q: "Can parents give this to a grown child?",
    a: "It's one of the most common uses — parents recreating the sky from the night their child was born, for a birthday decades later. It works both ways too: a grown child gifting a parent the sky from their own birth night.",
    links: [{ anchor: "one of the most common uses", href: "/meaningful-gifts-to-remember" }],
  },
  {
    q: "Can I get one in time for a birthday tomorrow?",
    a: "Yes. Design it in a couple of minutes and download a 300 DPI PNG and a print-ready PDF instantly — no shipping, no waiting. It's a one-time payment, with the exact price in your currency shown at checkout.",
  },
];

const content: LandingContent = {
  eyebrow: "Birthday star maps",
  h1: "The exact sky from the night you were born",
  h1Emphasis: "the night you were born",
  intro: {
    text: "A birthday star map recreates the real night sky above the moment someone entered the world — every star, the Moon's phase and the planets computed for their exact birth date, time and city. It's a personalised gift that turns a birthday into the one night nobody else on Earth shares with them.",
    links: [{ anchor: "personalised gift", href: "/personalised-star-map" }],
  },
  example: {
    src: "/poster-birthday.png",
    alt: "A birthday star map poster showing the exact night sky from someone's birth",
    caption: "The sky over the night someone was born — a birthday gift they don't already own.",
  },
  pointsHeading: "Why it works as a birthday gift",
  points: [
    { title: "Their night, not a template", body: { text: "Computed for their exact birth date, time and city — no two birthday maps are ever the same." } },
    { title: "Built for milestones", body: { text: "18th, 21st, 30th, 50th — a birthday that already asks for something considered gets something specific to it." } },
    { title: "Works from parent to child, and back", body: { text: "Parents recreate a child's birth-night sky; grown children return the favour for a parent's birthday.", links: [{ anchor: "recreate a child's birth-night sky", href: "/meaningful-gifts-to-remember" }] } },
    { title: "Accurate to the minute", body: { text: "Computed from real astronomical data, not decorative star clip-art.", links: [{ anchor: "real astronomical data", href: "/how-accurate-are-star-maps" }] } },
  ],
  faqs: FAQS,
  ctaHeading: "Recreate the sky from the night they arrived",
  ctaSub: { text: "Enter their birth date, time and city — and see the sky nobody else was born under." },
};

export default function Page() {
  return (
    <>
      <LandingLayout content={content} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(landingJsonLd({ path: PATH, name: "Birthday Star Map", description: metadata.description as string, faqs: FAQS })),
      }} />
      <Footer />
    </>
  );
}
