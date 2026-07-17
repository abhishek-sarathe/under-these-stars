import type { Metadata } from "next";
import Footer from "@/components/Footer";
import LandingLayout, { type LandingContent, type LandingFaq } from "@/components/LandingLayout";
import { landingJsonLd } from "@/lib/landingSchema";

const PATH = "/unique-personalised-gifts";

export const metadata: Metadata = {
  title: "Unique Personalised Gifts — A Gift That's One of a Kind",
  description:
    "Tired of candles and mugs? A star map of someone's most important night is a genuinely unique personalised gift — no two are ever the same. Instant digital download.",
  alternates: { canonical: PATH },
  openGraph: {
    title: "Unique Personalised Gifts — A Gift That's One of a Kind",
    description: "A star map of their moment is a one-of-a-kind personalised gift — no two are the same. Instant digital delivery.",
    url: `https://underthesestars.in${PATH}`,
    type: "website",
  },
};

const FAQS: LandingFaq[] = [
  {
    q: "What makes a star map a unique gift?",
    a: "Because it's tied to one specific night, no two maps are ever the same — the sky over your moment has never looked exactly that way before and never will again. It isn't a product you buy off a shelf; it's a record of a moment that only your person will recognise.",
  },
  {
    q: "Who is it a good gift for?",
    a: "Anyone who is hard to shop for — the partner, parent or friend who already has everything. Because the gift is a memory rather than an object, it lands with people who don't need more things but do value the moment behind it.",
    links: [{ anchor: "a memory rather than an object", href: "/meaningful-gifts-to-remember" }],
  },
  {
    q: "Is it a good last-minute gift?",
    a: "Yes — it's digital and instant. You can design a finished, print-ready star map in a few minutes and email it (or print it) the same day, even moments before you need it. No shipping, no waiting.",
  },
  {
    q: "How much does a unique personalised gift like this cost?",
    a: "It's an affordable one-time payment — a single map, or both map styles together for a little more — with the exact price in your currency shown at checkout. You receive a 300 DPI PNG and a print-ready PDF instantly, so it feels far more considered than it costs.",
  },
  {
    q: "Can I make it feel more personal?",
    a: "That's the point. On top of the exact sky, you add your own title and a dedication line, choose the colours and style, and it becomes a personalised star map that says something only the two of you understand.",
    links: [{ anchor: "personalised star map", href: "/personalised-star-map" }],
  },
];

const content: LandingContent = {
  eyebrow: "Unique personalised gifts",
  h1: "A gift that's genuinely one of a kind",
  h1Emphasis: "one of a kind",
  intro: {
    text: "The best gifts aren't things — they're moments made keepable. A star map captures the exact night sky over the moment that mattered to someone: the day you met, their birthday, the night your child arrived. It's a personalised gift no shop can restock, because no two skies are ever the same.",
    links: [{ anchor: "personalised gift", href: "/personalised-star-map" }],
  },
  example: {
    src: "/poster-firstdate.png",
    alt: "A unique personalised gift — a star map poster of a couple's special night",
    caption: "One night, mapped exactly — a gift only they will recognise.",
  },
  pointsHeading: "Why it beats another generic gift",
  points: [
    { title: "No two are the same", body: { text: "The sky is computed for one exact moment, so the gift is literally unrepeatable — not a product on a shelf." } },
    { title: "A memory, not a thing", body: { text: "It gives back a night rather than an object — which is why it lands with people who have everything.", links: [{ anchor: "a night rather than an object", href: "/meaningful-gifts-to-remember" }] } },
    { title: "Instant + affordable", body: { text: "Ready in minutes and delivered digitally — thoughtful without the shipping wait or a big price tag." } },
    { title: "Add their words", body: { text: "Your own title and dedication turn it from a poster into a message only they will understand." } },
  ],
  faqs: FAQS,
  ctaHeading: "Give a gift they've never seen before",
  ctaSub: { text: "Turn one unforgettable night into a poster that's theirs alone." },
};

export default function Page() {
  return (
    <>
      <LandingLayout content={content} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(landingJsonLd({ path: PATH, name: "Unique Personalised Gifts", description: metadata.description as string, faqs: FAQS })),
      }} />
      <Footer />
    </>
  );
}
