# Veranda Brews — Interactive Cafe & Bakery Demo Showcase

A production-ready, customizable one-page demo website built with **React + Vite + Tailwind CSS + GSAP ScrollTrigger**, ready to deploy directly to Vercel.

## Customizing for a Cafe Client

All cafe branding, contact links, WhatsApp number, menu items, INR (`₹`) pricing, opening hours, and sample reviews are centralized in [`src/data/cafeData.ts`](src/data/cafeData.ts):

1. Update `CAFE_CONFIG` (`brandName`, `neighborhood`, `city`, `whatsappNumber` for cafe orders/bookings, `swiggyUrl`, `zomatoUrl`, `googleMapsUrl`, `instagramUrl`) and `AGENCY_CONTACT` (your own WhatsApp/email for "Customize for Your Cafe" client leads).
2. Replace `MENU_ITEMS` and `MENU_CATEGORIES` with the cafe's live menu and photos in `public/images/`.
3. Replace `SAMPLE_REVIEWS` with verified Google Maps guest reviews.

## Local Development & Build

```bash
npm install
npm run dev
npm run build
```

## Deploy to Vercel

Push this repository to GitHub and import into Vercel (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`). `vercel.json` is pre-configured.
