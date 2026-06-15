import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";
import FAQ from "@/components/FAQ";
import Reviews from "@/components/Reviews";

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
    ratingValue: "4.7",
    reviewCount: "3",
    bestRating: "5",
    worstRating: "1",
  },
  review: [
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Neha" },
      reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
      reviewBody: "This was for the night we first met. Seeing the exact location and time on the poster made it feel like our story.",
    },
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Sudipta" },
      reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
      reviewBody: "Made one for our anniversary and it looked way better than I expected. The map felt very personal, especially with the date and place printed below.",
    },
  ],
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