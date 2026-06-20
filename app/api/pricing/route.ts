import { NextRequest, NextResponse } from "next/server";
import { DEFAULT_PRICING } from "@/lib/pricing";

export const dynamic = "force-dynamic";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

const COUNTRY_HEADERS = [
  "x-vercel-ip-country",
  "cf-ipcountry",
  "cloudfront-viewer-country",
  "x-country-code",
  "x-geo-country",
];

function countryFromHeaders(headers: Headers) {
  for (const header of COUNTRY_HEADERS) {
    const value = headers.get(header)?.trim().toUpperCase();
    if (value && /^[A-Z]{2}$/.test(value) && value !== "XX") return value;
  }
  return null;
}

export async function GET(request: NextRequest) {
  const params = new URLSearchParams();

  const currency = request.nextUrl.searchParams.get("currency");
  const country = countryFromHeaders(request.headers);

  if (currency) params.set("currency", currency);
  if (country) params.set("country", country);

  const url = `${API_URL}/api/v1/pricing${params.size ? `?${params}` : ""}`;

  try {
    const response = await fetch(url, { cache: "no-store" });
    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch {
    return NextResponse.json(DEFAULT_PRICING);
  }
}