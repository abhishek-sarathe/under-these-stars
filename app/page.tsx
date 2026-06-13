import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";
import FAQ from "@/components/FAQ";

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
      }) }} />
      <Hero />
      <Gallery />
      <HowItWorks />
      <Pricing />
      <FAQ />
      <Footer />
    </main>
  );
}