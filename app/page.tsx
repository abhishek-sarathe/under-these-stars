import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";
import FAQ from "@/components/FAQ";
import Reviews, { REVIEWS } from "@/components/Reviews";

const reviewCount = REVIEWS.length;
const ratingValue = (REVIEWS.reduce((s, r) => s + r.rating, 0) / reviewCount).toFixed(1);

export default function Home() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Personalised Star Map Poster",
  description: "Custom star map of the exact night sky from your chosen date, time and location, computed from real NASA DE440 and Hipparcos data. Print-ready PNG + PDF.",
  brand: { "@type": "Brand", name: "Under These Stars" },
  image: "https://underthesestars.in/og-image.png",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue,
    reviewCount: String(reviewCount),
    bestRating: "5",
    worstRating: "1",
  },
  review: REVIEWS.filter(r => r.name).map(r => ({
    "@type": "Review",
    author: { "@type": "Person", name: r.name },
    reviewRating: { "@type": "Rating", ratingValue: String(r.rating), bestRating: "5" },
    reviewBody: r.text,
  })),
}) }} />
      <Hero />
      <Gallery />
      <HowItWorks />
      <Reviews />
      <Pricing />
      <FAQ />
      <Footer />
    </main>
  );
}