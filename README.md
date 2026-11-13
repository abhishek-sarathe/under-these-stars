# Under These Stars 🌌

**Personalised, astronomically accurate star-map posters. Pick a date and a place, and get the night sky exactly as it looked.**

🔗 **Live:** [underthesestars.in](https://underthesestars.in)

This repo is the storefront and customer-facing web app. Posters are rendered by a separate FastAPI backend built on the [star-map engine](https://github.com/abhishek-sarathe/star-map-poster).

## How it works

1. The customer picks a date, time and place (with Mapbox location search) and customises the poster.
2. The backend computes the exact sky for that moment from NASA's DE440 ephemeris and the Hipparcos star catalogue, then renders it with Matplotlib.
3. Checkout runs through Razorpay. Once payment is confirmed, the print-ready poster (PNG + PDF, A4) is emailed through Resend.

## What's in this repo

- **Landing and SEO pages:** occasion pages (birthday, anniversary), a blog, examples, and an explainer on star-map accuracy, plus `sitemap.ts` and `robots.ts`
- **Poster customiser:** `app/customize` and `components/customize`
- **Pricing:** API route in `app/api/pricing`, logic in `lib/pricing.ts`
- **Reviews, FAQ and legal pages:** privacy, terms, refunds
- **Product analytics:** PostHog

## Tech stack

`Next.js 16 (App Router)` `React 19` `TypeScript` `Tailwind CSS 4` `Framer Motion` `Mapbox Search` `PostHog` `Vercel`

## Run locally

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000. You'll need a `.env.local` file with:

```
NEXT_PUBLIC_API_URL=
NEXT_PUBLIC_MAPBOX_TOKEN=
NEXT_PUBLIC_POSTHOG_KEY=
NEXT_PUBLIC_POSTHOG_HOST=
```

`NEXT_PUBLIC_API_URL` points to the poster and payments backend.

## Author

Built and run solo by [Abhishek Sarathe](https://github.com/abhishek-sarathe).
