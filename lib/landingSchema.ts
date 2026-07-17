import type { LandingFaq } from "@/components/LandingLayout";

// WebPage + FAQPage JSON-LD for a landing page. Price is deliberately kept out
// of schema (matches the homepage decision); the FAQPage is the AEO win.
export function landingJsonLd(opts: { path: string; name: string; description: string; faqs: LandingFaq[] }) {
  const url = `https://underthesestars.in${opts.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": url,
        url,
        name: opts.name,
        description: opts.description,
        isPartOf: { "@id": "https://underthesestars.in/#website" },
        about: { "@id": "https://underthesestars.in/#org" },
      },
      {
        "@type": "FAQPage",
        mainEntity: opts.faqs.map(f => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}
