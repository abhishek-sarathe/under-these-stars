import type { NextConfig } from "next";

// Baseline security headers applied to every response. Deliberately excludes
// Content-Security-Policy — a CSP has to be tested against Razorpay checkout,
// Mapbox, and PostHog before it can go live, so it's tracked as its own task.
const securityHeaders = [
  // Force HTTPS for two years (site is HTTPS-only on Vercel). No `preload` —
  // that's a separate, hard-to-reverse commitment.
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  // Stop the browser MIME-sniffing responses into a different content type.
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Don't leak full URLs (which can carry context) to other origins.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Clickjacking guard — the app is never meant to be embedded in a frame.
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  // Disable browser features the app doesn't use. (Payment/others left default
  // so Razorpay checkout is unaffected.)
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  images: {
    unoptimized: false,
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
