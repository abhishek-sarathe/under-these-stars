import type { Metadata } from "next";
import Footer from "@/components/Footer";
import ExamplesContent from "@/components/ExamplesContent";

const PATH = "/star-map-examples";

export const metadata: Metadata = {
  title: "Star Map Examples — Real Poster Outputs & Themes",
  description:
    "See real personalised star map examples across occasions, map styles and six colour themes — then download a free example poster. Exactly what you'll get, delivered instantly.",
  alternates: { canonical: PATH },
  openGraph: {
    title: "Star Map Examples — Real Poster Outputs & Themes",
    description: "Real personalised star map examples across occasions and six themes, plus a free example to download.",
    url: `https://underthesestars.in${PATH}`,
    type: "website",
  },
};

const IMAGES = ["/poster-birthday.png", "/poster-firstdate.png", "/poster-launch.png"];

export default function Page() {
  return (
    <>
      <ExamplesContent />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              "@id": `https://underthesestars.in${PATH}`,
              url: `https://underthesestars.in${PATH}`,
              name: "Star Map Examples",
              description: metadata.description as string,
              isPartOf: { "@id": "https://underthesestars.in/#website" },
            },
            {
              "@type": "ImageGallery",
              name: "Personalised star map examples",
              associatedMedia: IMAGES.map(src => ({
                "@type": "ImageObject",
                contentUrl: `https://underthesestars.in${src}`,
              })),
            },
          ],
        }),
      }} />
      <Footer />
    </>
  );
}
