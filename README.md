# KRUNCH chips website

Next.js (App Router) version of the KRUNCH snack-brand demo: animated intro loader, pinned 5-chapter hero, flavour arc carousel, shop grid, 3-pack builder and footer. Animations use GSAP + ScrollTrigger and Lenis smooth scrolling.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Images

Put your images in `public/images/` using the names listed in [`public/images/README.md`](public/images/README.md). They replace the placeholders automatically.

## Deploy to Vercel

1. Go to https://vercel.com/new and import this GitHub repository.
2. Vercel detects Next.js automatically — keep the default settings and click **Deploy**.

Every push to the connected branch redeploys the site.

## Structure

- `app/layout.jsx` — fonts (Anton, Inter via `next/font`) and metadata
- `app/page.jsx` — home page
- `app/globals.css` — all styles
- `components/Krunch.jsx` — page markup and all interactive behaviour
- `components/data.js` — flavours, prices, hero chapter copy
