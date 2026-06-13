import type { Metadata } from "next";
import CustomizeFlow from "@/components/customize/CustomizeFlow";

export const metadata: Metadata = {
  title: "Create Your Star Map",
  description: "Design your personalised star map in minutes — pick a date, place and style, preview it live, then download print-ready PNG and PDF files.",
  alternates: { canonical: "/customize" },
};

export default function CustomizePage() {
  return <CustomizeFlow />;
}