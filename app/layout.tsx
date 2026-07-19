import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import "./starmap-fonts.css";
import Navbar from "@/components/Navbar";
import PostHogProvider from "@/components/PostHogProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://underthesestars.in"),
  title: {
    default: "Under These Stars — Personalised Star Map Posters",
    template: "%s · Under These Stars",
  },
  description:
    "Custom star map posters of the exact night sky from your special date & place. Computed from real NASA DE440 + Hipparcos data. Instant, print-ready PNG + PDF delivered to your inbox.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://underthesestars.in",
    siteName: "Under These Stars",
    title: "Personalised Star Map Posters — The Exact Sky from Your Moment",
    description:
      "Real astronomical data, not clip-art. Your night sky as a print-ready poster, delivered to your inbox in minutes.",
    locale: "en_IN",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Under These Stars personalised star map poster" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@utsstars",
    title: "Personalised Star Map Posters — Under These Stars",
    description: "Your exact night sky, computed from real NASA data. Instant, print-ready download.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN">
      <body
        className={`${inter.variable} ${playfair.variable} font-sans text-white antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://underthesestars.in/#org",
                  name: "Under These Stars",
                  url: "https://underthesestars.in",
                  email: "hello@underthesestars.in",
                  logo: "https://underthesestars.in/apple-icon.png",
                  description:
                    "Personalised star map posters computed from real NASA DE440 and Hipparcos astronomical data.",
                  sameAs: [
                    "https://www.instagram.com/underthesestars.in/",
                    "https://x.com/utsstars",
                    "https://www.youtube.com/@HelloUnderTheseStars",
                  ],
                },
                {
                  "@type": "WebSite",
                  "@id": "https://underthesestars.in/#website",
                  url: "https://underthesestars.in",
                  name: "Under These Stars",
                  publisher: { "@id": "https://underthesestars.in/#org" },
                  inLanguage: "en-IN",
                },
              ],
            }),
          }}
        />
        <PostHogProvider>
          <Navbar />
          {children}
        </PostHogProvider>
      </body>
    </html>
  );
}