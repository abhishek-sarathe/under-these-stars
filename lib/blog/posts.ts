import type { Rich, LandingFaq } from "@/components/LandingLayout";

export type BlogSection = { heading: string; paras: Rich[] };

export type BlogPost = {
  slug: string;
  title: string;          // <title> + H1
  description: string;    // meta description + excerpt fallback
  datePublished: string;  // ISO
  dateModified?: string;
  excerpt: string;        // index card
  readMins: number;
  hero?: { src: string; alt: string };
  intro: Rich[];          // opening paragraphs
  sections: BlogSection[];
  faqs?: LandingFaq[];
  cta: { heading: string; sub: string };
};

export const POSTS: BlogPost[] = [
  {
    slug: "star-map-gift-ideas",
    title: "Star Map Gift Ideas for Every Occasion",
    description:
      "Stuck for a gift that actually means something? A star map of someone's most important night works for anniversaries, birthdays, weddings and more. Here are the best star map gift ideas by occasion — and how to make one in minutes.",
    datePublished: "2026-07-17",
    excerpt:
      "A personalised star map suits almost any occasion — because every one of them happened under a sky. Here are the best ideas, by moment.",
    readMins: 5,
    hero: { src: "/poster-birthday.png", alt: "A personalised star map poster, an example gift idea" },
    intro: [
      { text: "The hardest person to shop for is the one who already has everything. You can't out-buy them — so the trick is to stop buying things and give a moment instead. That's what a star map does: it recreates the exact night sky over a date that matters to someone, printed as a poster they can keep." },
      { text: "Because every map is tied to one specific night, it works as a gift for almost any occasion — each of them happened under a sky, and no two skies are ever the same. Here are the best star map gift ideas, grouped by the moment you want to capture.", links: [{ anchor: "no two skies are ever the same", href: "/unique-personalised-gifts" }] },
    ],
    sections: [
      {
        heading: "For an anniversary",
        paras: [
          { text: "This is the classic. Recreate the sky from your wedding night, or from the evening you first met, and you've turned a date you both already celebrate into something you can hang on a wall. It reads as romantic without being a cliché, and it works whether you're marking one year or forty.", links: [{ anchor: "the sky from your wedding night", href: "/anniversary-star-map" }] },
        ],
      },
      {
        heading: "For a birthday",
        paras: [
          { text: "Map the night someone was born and you give them something no other birthday gift can match: the actual sky that hung over the world when they arrived. It's especially lovely for milestone birthdays, and for parents gifting a grown-up child the sky from the night they were born.", links: [{ anchor: "the night someone was born", href: "/birthday-star-map" }] },
        ],
      },
      {
        heading: "For a new baby",
        paras: [
          { text: "A birth is the moment most worth freezing, and new parents rarely want more baby gear. A star map of the night the baby arrived becomes a keepsake for the nursery wall that the child can keep for life — a memory rather than another object to store.", links: [{ anchor: "a memory rather than another object", href: "/meaningful-gifts-to-remember" }] },
        ],
      },
      {
        heading: "For a wedding",
        paras: [
          { text: "As a wedding present, map the couple's wedding date (or, if you know it, the night they got engaged). It's thoughtful, it's personal to them specifically, and it sidesteps the crowded registry. Frame it and it looks far more expensive than it is.", links: [{ anchor: "map the couple's wedding date", href: "/wedding-star-map" }] },
        ],
      },
      {
        heading: "For the person who has everything",
        paras: [
          { text: "When someone genuinely doesn't need more things, give them a night instead of an object. Pick a moment you shared — a trip, a concert, the day something changed — and the map becomes a private reference only the two of you understand. That's what makes it a genuinely unique gift rather than a generic one.", links: [{ anchor: "a genuinely unique gift", href: "/unique-personalised-gifts" }] },
        ],
      },
      {
        heading: "How to make one (in about two minutes)",
        paras: [
          { text: "Pick the date, the time and the city; choose a style and colour; add a title and a short dedication. We compute the real night sky for that exact moment and give you a print-ready file to download instantly — no shipping, no waiting.", links: [{ anchor: "compute the real night sky", href: "/how-accurate-are-star-maps" }] },
          { text: "It's a real personalised star map, accurate to the minute — considered enough to matter, cheap enough to be easy.", links: [{ anchor: "personalised star map", href: "/personalised-star-map" }] },
        ],
      },
    ],
    faqs: [
      {
        q: "Is a star map a good gift?",
        a: "Yes — especially for someone hard to shop for. Because it's tied to one specific night and no two maps are the same, it lands as personal and considered rather than generic, and it suits almost any occasion from anniversaries to a new baby.",
      },
      {
        q: "What's the best occasion for a star map gift?",
        a: "Anniversaries and births are the most popular, because those dates already carry weight. But any moment worth remembering works — a wedding, a first date, a graduation, or a night that simply mattered to the two of you.",
        links: [{ anchor: "Anniversaries", href: "/anniversary-star-map" }],
      },
      {
        q: "How much does a star map gift cost?",
        a: "It's an affordable one-time payment — a single map, or both map styles together for a little more — and the exact price in your currency shows at checkout. You receive a 300 DPI PNG and a print-ready PDF instantly, so it feels far more considered than it costs.",
      },
    ],
    cta: {
      heading: "Give a night, not a thing",
      sub: "Pick the moment that matters and see the sky from it — ready to download in minutes.",
    },
  },
];

export const getPost = (slug: string) => POSTS.find(p => p.slug === slug);
export const allPostSlugs = () => POSTS.map(p => p.slug);
