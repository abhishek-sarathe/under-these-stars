import type { Metadata } from "next";
import Footer from "@/components/Footer";
import LandingLayout, { type LandingContent, type LandingFaq } from "@/components/LandingLayout";
import { landingJsonLd } from "@/lib/landingSchema";

const PATH = "/meaningful-gifts-to-remember";

export const metadata: Metadata = {
  title: "Meaningful Gifts to Remember — Turn a Moment into a Keepsake",
  description:
    "The most meaningful gifts hold a memory. A star map freezes one night forever — the exact sky over a moment that mattered. A sentimental keepsake, instant, from ₹99.",
  alternates: { canonical: PATH },
  openGraph: {
    title: "Meaningful Gifts to Remember — Turn a Moment into a Keepsake",
    description: "The most meaningful gifts hold a memory. A star map freezes one night forever. A sentimental keepsake, from ₹99.",
    url: `https://underthesestars.in${PATH}`,
    type: "website",
  },
};

const FAQS: LandingFaq[] = [
  {
    q: "What makes a gift meaningful rather than just nice?",
    a: "A meaningful gift points back to a shared memory instead of just being a pleasant object. It says 'I remember this moment' — and that recognition is what people keep long after they've forgotten what else they were given. A star map does exactly that: it's tied to one specific night.",
  },
  {
    q: "Why is a star map a sentimental keepsake?",
    a: "Because it fixes a single night in place. The sky over a moment has never looked exactly that way before and never will again, so the map becomes a quiet record of it — something to keep on a wall for years, not to use up and forget.",
  },
  {
    q: "What moments work best?",
    a: "The ones that already carry weight: a wedding, an anniversary, a child's birth, the night two people met, a graduation, or a goodbye. If the date means something, the sky from that date will too.",
    links: [{ anchor: "an anniversary", href: "/anniversary-star-map" }],
  },
  {
    q: "Is it a good gift for someone who has everything?",
    a: "Often the best. When someone doesn't need more things, a unique gift that gives back a memory rather than an object is the one that actually moves them.",
    links: [{ anchor: "a unique gift", href: "/unique-personalised-gifts" }],
  },
  {
    q: "How is it made, and what does it cost?",
    a: "It's a personalised star map computed from real astronomical data for your exact date, time and place, delivered as a 300 DPI PNG and print-ready PDF. Instant, and from ₹99 — considered, without being expensive.",
    links: [{ anchor: "personalised star map", href: "/personalised-star-map" }],
  },
];

const content: LandingContent = {
  eyebrow: "Meaningful gifts",
  h1: "Some gifts are remembered long after they're given",
  h1Emphasis: "long after they're given",
  intro: {
    text: "The most meaningful gifts don't get used up — they hold a memory. A star map freezes one night forever: the exact sky over a moment that mattered, printed as something to keep. Not another thing to unwrap and forget, but a sentimental keepsake tied to a night only your person will recognise.",
    links: [{ anchor: "sentimental keepsake", href: "/unique-personalised-gifts" }],
  },
  priceLine: "From ₹99 · a keepsake, not clutter",
  example: {
    src: "/poster-birthday.png",
    alt: "A meaningful keepsake gift — a star map poster freezing one important night",
    caption: "One night, kept — the kind of gift people hang on a wall for years.",
  },
  pointsHeading: "Why it stays with people",
  points: [
    { title: "A memory made physical", body: { text: "It gives back a night rather than an object — the part of a gift people actually keep." } },
    { title: "Not more clutter", body: { text: "For the person who has everything, a gift that means something beats one more thing to store." } },
    { title: "For milestones that mattered", body: { text: "Weddings, anniversaries, a birth, a goodbye — if the date has weight, so will the sky.", links: [{ anchor: "anniversaries", href: "/anniversary-star-map" }] } },
    { title: "Keepsake quality", body: { text: "A real, accurate personalised star map at 300 DPI — print it and frame it. From ₹99.", links: [{ anchor: "personalised star map", href: "/personalised-star-map" }] } },
  ],
  faqs: FAQS,
  ctaHeading: "Turn a moment into a keepsake",
  ctaSub: { text: "Give back a night they'll remember — not another thing they'll forget." },
};

export default function Page() {
  return (
    <>
      <LandingLayout content={content} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(landingJsonLd({ path: PATH, name: "Meaningful Gifts to Remember", description: metadata.description as string, faqs: FAQS })),
      }} />
      <Footer />
    </>
  );
}
