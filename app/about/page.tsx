import type { Metadata } from "next";
import AboutContent from "@/components/AboutContent";

export const metadata: Metadata = {
  title: "What Is a Star Map? How Ours Are Made",
  description: "A star map is an astronomical record of exactly where every star, planet, the Sun and Moon sat at one moment — computed from real NASA DE440 and Hipparcos data and rendered as a print-ready poster.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <AboutContent />;
}