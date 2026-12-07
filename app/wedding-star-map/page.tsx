import type { Metadata } from "next";
import Footer from "@/components/Footer";
import LandingLayout, { type LandingContent, type LandingFaq } from "@/components/LandingLayout";
import { landingJsonLd } from "@/lib/landingSchema";

const PATH = "/wedding-star-map";

export const metadata: Metadata = {
  title: "Wedding Star Map — A Wedding Gift of the Sky at the Muhurat",
  description:
    "A wedding star map recreates the exact night sky over a couple's wedding — down to the muhurat time and the venue city — as a personalised poster. A wedding gift that isn't on anyone else's list.",
  alternates: { canonical: PATH },
  openGraph: {
    title: "Wedding Star Map — A Wedding Gift of the Sky at the Muhurat",
    description: "The exact sky over a couple's wedding, at the muhurat time and the venue city, as a personalised poster. A wedding gift nobody else will bring.",
    url: `https://underthesestars.in${PATH}`,
    type: "website",
  },
};

const FAQS: LandingFaq[] = [
  {
    q: "What is a wedding star map?",
    a: "It's a poster of the real sky exactly as it stood over a couple's wedding — the stars, the Moon's phase and the planets placed at their true positions for the wedding date, the ceremony time and the venue city. It records the one moment the whole celebration was built around, rather than decorating it with generic stars.",
  },
  {
    q: "Can I make it before the wedding has happened?",
    a: "Yes. The positions of stars and planets are predictable years ahead, so a map for an upcoming wedding date is just as accurate as one for a past date. That means you can arrive with it on the day, rather than sending it weeks later.",
    links: [{ anchor: "just as accurate", href: "/how-accurate-are-star-maps" }],
  },
  {
    q: "Which time should I use — the muhurat, the pheras, or the reception?",
    a: "Use the moment the couple themselves treat as 'the wedding'. For many Indian weddings that's the muhurat or the pheras, which families usually know to the minute. For a registry or court marriage, use the signing time; for an evening reception-only celebration, the reception start works. If you're unsure, ask a sibling — it's the one detail that makes the map theirs.",
  },
  {
    q: "Is it a better wedding gift than something off the registry?",
    a: "It does a different job. A registry covers what the couple need; a wedding star map is one of the few gifts that is about the day itself, so it doesn't duplicate anything and nobody else will bring the same one. It sits well alongside a practical gift rather than replacing it.",
    links: [{ anchor: "nobody else will bring the same one", href: "/unique-personalised-gifts" }],
  },
  {
    q: "How does it arrive, and can I print it for the wedding?",
    a: "It's digital: design it in a couple of minutes and download a 300 DPI PNG and a print-ready PDF straight away. Any local print shop can produce it at A3 or A4 and frame it, so there's time to have it framed before the ceremony. It's a one-time payment, with the exact price in your currency shown at checkout.",
  },
];

const content: LandingContent = {
  eyebrow: "Wedding star maps",
  h1: "The sky over the moment they said yes",
  h1Emphasis: "the moment they said yes",
  intro: {
    text: "A wedding star map recreates the real sky above a couple's wedding — every star, the Moon and the planets computed for the wedding date, the muhurat time and the venue city. It's a personalised gift for the couple that records the one moment the whole day was arranged around, and it's ready before the wedding, not after.",
    links: [{ anchor: "personalised gift", href: "/personalised-star-map" }],
  },
  pointsHeading: "Why it works as a wedding gift",
  points: [
    { title: "Timed to the muhurat", body: { text: "Indian weddings fix the ceremony to the minute — that exact time and venue is what the map is computed for." } },
    { title: "Made before the day", body: { text: "Star positions are predictable years ahead, so the map can be printed and framed in time for the ceremony.", links: [{ anchor: "predictable years ahead", href: "/how-accurate-are-star-maps" }] } },
    { title: "Not on the registry", body: { text: "A gift about the day itself, so it never duplicates the pressure cooker three other guests already bought." } },
    { title: "It grows into an anniversary gift", body: { text: "The same wedding date becomes the couple's own anniversary map in the years after.", links: [{ anchor: "the couple's own anniversary map", href: "/anniversary-star-map" }] } },
  ],
  faqs: FAQS,
  ctaHeading: "Recreate the sky over their wedding",
  ctaSub: { text: "Enter the wedding date, muhurat time and venue city — and see the sky they'll be married under." },
};

export default function Page() {
  return (
    <>
      <LandingLayout content={content} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(landingJsonLd({ path: PATH, name: "Wedding Star Map", description: metadata.description as string, faqs: FAQS })),
      }} />
      <Footer />
    </>
  );
}
