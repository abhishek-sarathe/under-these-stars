import type { Metadata } from "next";
import Footer from "@/components/Footer";
import LandingLayout, { type LandingContent, type LandingFaq } from "@/components/LandingLayout";
import { landingJsonLd } from "@/lib/landingSchema";

const PATH = "/anniversary-star-map";

export const metadata: Metadata = {
  title: "Anniversary Star Map — The Sky from the Night It Began",
  description:
    "An anniversary star map recreates the exact night sky from your wedding day or the night you met — computed from real data, printed as a poster. A romantic gift, delivered instantly.",
  alternates: { canonical: PATH },
  openGraph: {
    title: "Anniversary Star Map — The Sky from the Night It Began",
    description: "The exact sky from your wedding night or the night you met, as a poster. A romantic anniversary gift, delivered instantly.",
    url: `https://underthesestars.in${PATH}`,
    type: "website",
  },
};

const FAQS: LandingFaq[] = [
  {
    q: "What is an anniversary star map?",
    a: "It's a poster of the real night sky exactly as it was on a date that defines your relationship — your wedding night, your first date, or the evening you met. The stars, the Moon's phase and the planets are placed at their true positions for that night, so the map is a snapshot of the sky that watched it happen.",
  },
  {
    q: "Which date should I use?",
    a: "Whichever night means the most: the day you married, the night you met, an engagement, or a first date. If you want to capture two moments, you can make one map for each — many couples frame a pair.",
  },
  {
    q: "Is an anniversary star map a good gift for him or her?",
    a: "It works for either, because it isn't about jewellery or gadgets — it's about the night you both remember. That makes it a rare gift that feels personal to a partner who is otherwise hard to shop for.",
    links: [{ anchor: "a rare gift", href: "/unique-personalised-gifts" }],
  },
  {
    q: "Is it actually accurate to that night?",
    a: "Yes. It's a real personalised star map computed from NASA and Hipparcos data for your exact date, time and city — not a generic romantic graphic. You can check it against free planetarium software.",
    links: [
      { anchor: "personalised star map", href: "/personalised-star-map" },
      { anchor: "check it against free planetarium software", href: "/how-accurate-are-star-maps" },
    ],
  },
  {
    q: "How quickly can I get it?",
    a: "Instantly. Design it in a couple of minutes and download a 300 DPI PNG and a print-ready PDF right away — ideal even if your anniversary is tomorrow. It's a one-time payment — a single map, or both styles together for a little more — shown in your currency at checkout.",
  },
];

const content: LandingContent = {
  eyebrow: "Anniversary star maps",
  h1: "The sky from the night it all began",
  h1Emphasis: "the night it all began",
  intro: {
    text: "An anniversary star map recreates the exact night sky over the moment your story started — your wedding night, or the evening you first met. Every star is computed for that date, time and place, so it's not a romantic graphic but the real sky that was actually there. A personalised gift that says: I remember the night, down to the stars.",
    links: [{ anchor: "personalised gift", href: "/personalised-star-map" }],
  },
  example: {
    src: "/poster-firstdate.png",
    alt: "An anniversary star map poster showing the night sky from the night a couple met",
    caption: "The sky over the night two people met — an anniversary kept in stars.",
  },
  pointsHeading: "Why couples love it",
  points: [
    { title: "The exact night, kept", body: { text: "The wedding night or the night you met, recreated star-for-star — a moment you can hang on a wall." } },
    { title: "For him or for her", body: { text: "Not jewellery, not gadgets — the one night you both remember, which makes it land with either partner." } },
    { title: "Accurate to the minute", body: { text: "Computed from real astronomical data for your date, time and city.", links: [{ anchor: "real astronomical data", href: "/how-accurate-are-star-maps" }] } },
    { title: "Ready in time", body: { text: "Instant digital delivery — perfect even if the anniversary is tomorrow." } },
  ],
  faqs: FAQS,
  ctaHeading: "Recreate the night it began",
  ctaSub: { text: "Enter the date, place and time it started — and see your sky." },
};

export default function Page() {
  return (
    <>
      <LandingLayout content={content} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(landingJsonLd({ path: PATH, name: "Anniversary Star Map", description: metadata.description as string, faqs: FAQS })),
      }} />
      <Footer />
    </>
  );
}
