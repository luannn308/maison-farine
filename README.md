# Maison Farine — Artisan Bakery & Café

A modern editorial brand website and embedded CMS built for **Maison Farine**, a French-Korean artisan bakery and café concept.

## Tech Stack

- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS (editorial typography with `Cormorant Garamond` & `Plus Jakarta Sans`)
- **CMS:** Sanity v3 embedded directly at `/sanity` with a custom light-mode client theme, Singleton settings, categorized menu structure, and inline video preview
- **Media:** Full-bleed looping 1080p brand film hero + Sanity CDN images with hotspot cropping
- **SEO:** Dynamic `generateMetadata()` with OpenGraph & Twitter cards + on-demand ISR webhook (`/api/revalidate`)

## Getting Started

1. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```
2. Copy `.env.example` to `.env.local` and set your Sanity project credentials:
   ```env
   NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
   NEXT_PUBLIC_SANITY_DATASET=production
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:3004` for the website and `http://localhost:3004/sanity` for the embedded Sanity Studio.

## Deployment (Vercel)

1. Import this repository into Vercel and add `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` in Project Environment Variables.
2. In Sanity Manage → **API → CORS Origins**, add your Vercel production domain with **Allow credentials** enabled.
