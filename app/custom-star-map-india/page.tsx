import type { Metadata } from "next";
import Footer from "@/components/Footer";
import LandingLayout, { type LandingContent, type LandingFaq } from "@/components/LandingLayout";
import { landingJsonLd } from "@/lib/landingSchema";

const PATH = "/custom-star-map-india";

export const metadata: Metadata = {
  title: "Custom Star Map India — Made in India, from ₹99",
  description:
    "A custom star map of your night sky, made in India — computed from real NASA data, priced in ₹, delivered instantly. No shipping, no customs, no wait. From ₹99.",
  alternates: { canonical: PATH },
  openGraph: {
    title: "Custom Star Map India — Made in India, from ₹99",
    description: "The real night sky over your moment, made in India — instant digital, priced in ₹, from ₹99. No shipping or customs.",
    url: `https://underthesestars.in${PATH}`,
    type: "website",
  },
};

const FAQS: LandingFaq[] = [
  {
    q: "How much does a custom star map cost in India?",
    a: "A single map is ₹99 and both map styles together are ₹149 — a one-time payment in rupees, with no subscription. That's a fraction of the ₹850–1,500 many Indian print shops charge for a physical star map, because ours is an instant digital download you can print yourself.",
  },
  {
    q: "Do you deliver custom star maps across India?",
    a: "Everywhere, instantly — because delivery is digital. You receive a 300 DPI PNG and a print-ready PDF by email right after payment, then print at home or at any local shop on A4. There's no courier, no shipping fee, and no waiting, whether you're in Mumbai, Delhi, Bengaluru or a small town.",
  },
  {
    q: "Can I make a star map for an Indian city?",
    a: "Any Indian city, and any city on Earth. The sky is computed for that exact place and time, so a map for Jaipur looks different from one for Chennai on the same night. Type your city and pick it from the list to lock in the coordinates.",
  },
  {
    q: "Are your custom star maps accurate?",
    a: "Yes — every map is computed from NASA's DE440 ephemeris and the Hipparcos catalogue, and you can verify any map yourself in free planetarium software. It's a real personalised star map, not decorative art.",
    links: [
      { anchor: "verify any map yourself in free planetarium software", href: "/how-accurate-are-star-maps" },
      { anchor: "personalised star map", href: "/personalised-star-map" },
    ],
  },
  {
    q: "What occasions is it good for?",
    a: "Anniversaries, birthdays, weddings and new babies are the most popular in India, and it makes a genuinely unique gift for the relative or partner who already has everything.",
    links: [
      { anchor: "Anniversaries", href: "/anniversary-star-map" },
      { anchor: "a genuinely unique gift", href: "/unique-personalised-gifts" },
    ],
  },
];

const content: LandingContent = {
  eyebrow: "Custom star maps · India",
  h1: "Custom star maps, made in India",
  h1Emphasis: "made in India",
  intro: {
    text: "A custom star map recreates the exact night sky over your moment — a date, a time, an Indian city — as a poster you can print and frame. It's computed from real astronomical data, priced in rupees, and delivered instantly: no imported print, no shipping, no customs, no wait. Just your sky, from ₹99.",
    links: [{ anchor: "computed from real astronomical data", href: "/how-accurate-are-star-maps" }],
  },
  priceLine: "From ₹99 · instant · made in India",
  example: {
    src: "/poster-birthday.png",
    alt: "A custom star map made in India, showing the night sky over an Indian city",
    caption: "A custom star map — the sky over Jabalpur, on the night that mattered.",
  },
  pointsHeading: "Why order in India, from us",
  points: [
    { title: "Priced in ₹, no surprises", body: { text: "₹99 for one map, ₹149 for both styles — a one-time rupee payment. No foreign currency, no customs charge on arrival." } },
    { title: "Instant, nothing to ship", body: { text: "A 300 DPI PNG + print-ready PDF by email in minutes. Print at home or any local shop — no courier wait, anywhere in India." } },
    { title: "Genuinely accurate", body: { text: "Real NASA DE440 + Hipparcos data, verifiable — not the decorative art many cheaper prints sell.", links: [{ anchor: "verifiable", href: "/how-accurate-are-star-maps" }] } },
    { title: "Any Indian city", body: { text: "Mumbai, Delhi, Bengaluru, or your hometown — the sky is computed for that exact place and moment." } },
  ],
  faqs: FAQS,
  ctaHeading: "Make your custom star map",
  ctaSub: { text: "Pick your date, your city and your style — your map is ready to download in minutes." },
};

export default function Page() {
  return (
    <>
      <LandingLayout content={content} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(landingJsonLd({ path: PATH, name: "Custom Star Map India", description: metadata.description as string, faqs: FAQS })),
      }} />
      <Footer />
    </>
  );
}
