# PrintinGo

Multi-page B2B commercial printing company profile website built with React, Vite, and Tailwind CSS. Designed for business buyers, procurement teams, and UMKM owners to browse print categories, inspect specifications and starting prices, view completed print work, and request quotes via WhatsApp.

## Pages & Core Features

| Route | Page | Highlights |
| --- | --- | --- |
| `/` | **Home** | Navy hero with real workshop photography, 5 print need categories, 6 featured products with specs/MOQ/starting IDR prices, workshop QC highlights, 4 portfolio samples, 4-step WhatsApp order workflow, B2B/individual testimonials, interactive FAQ accordion, and closing workshop CTA. |
| `/about` | **About Us** | Workshop overview, operational facts, origin story, 4 practical working standards (including 2×24h complaint guarantee), and offset/digital production capabilities. |
| `/services` | **Services** | Category-filterable catalog (`?category=` synced with URL) covering Packaging & Label, Promosi Usaha, Kantor & Sekolah, Event & Display, and Undangan & Personal, plus print file guidelines and `/services/:slug` detail pages. |
| `/projects` | **Our Projects** | Filterable portfolio grid with production specs (quantity, paper gsm, finishing, turnaround time) and `/projects/:slug` case study views. |
| `/contact` | **Contact Us** | Fast-track WhatsApp Admin card, interactive quote form with validation/loading/success states (pre-fills WhatsApp message), workshop address, operating hours, and embedded map. |

Global layout includes a sticky single-row navigation bar, desktop floating WhatsApp trigger, sticky mobile WhatsApp CTA bar (with safe-area inset support), and a compact footer.

## Design System

Visual tokens and scale guidelines are documented in [`DESIGN.md`](../DESIGN.md) using a **60-30-10 B2B Corporate & Offset** palette:

- **60% Dominant:** Pure White (`#FFFFFF`) and Soft Slate (`#F8FAFC`) with `#E2E8F0` hairline borders.
- **30% Brand Identity:** Deep Navy (`#0F172A`) and Navy Surface (`#1E293B`) for hero banners, primary headings, technical info cards, and footer.
- **10% Action Accent:** Bright Orange (`#F97316`, hover `#EA580C`) reserved strictly for primary CTAs (WhatsApp / Request Quote) and active interactive controls.
- **Typography:** `Plus Jakarta Sans` (body `#334155`, meta `#64748B`), calibrated for 100% desktop zoom (`1280px–1440px`).

## Tech Stack

- **UI & Build:** React 19, Vite 8
- **Routing:** React Router DOM 7
- **Styling:** Tailwind CSS 3, PostCSS, Autoprefixer
- **Motion:** Framer Motion 14
- **Icons:** Lucide React
- **Linting:** Oxlint

## Getting Started

Run all commands from the `frontend/` directory:

```bash
cd frontend
npm install
```

Create a `.env` file from `.env.example` to configure your WhatsApp number (international format without `+` or spaces):

```env
VITE_WHATSAPP_NUMBER=6281288402190
```

Available scripts (from `frontend/package.json`):

```bash
npm run dev      # Start local dev server (http://localhost:5173)
npm run lint     # Run oxlint across the frontend codebase
npm run build    # Build production bundle to dist/
npm run preview  # Preview the production build locally
```

## Project Structure

```text
frontend/
├── public/
│   └── images/                 # Local print, product, and workshop photography
├── src/
│   ├── assets/                 # Static bundled assets
│   ├── components/
│   │   ├── common/             # Button, CountUp, FloatingWhatsApp, StickyMobileCta
│   │   ├── home/               # Homepage sections (Hero, Categories, FeaturedProducts, WhyHere, Portfolio, OrderProcess, Testimonials, Faq, ClosingWorkshopCta)
│   │   └── layout/             # Shared Layout, Navbar, Footer
│   ├── constants/              # Color tokens (colors.js) and routes/company info (navigation.js)
│   ├── data/                   # Mock catalog, project specs, and facility data (mockData.js)
│   ├── pages/                  # Home, About, Services, ServiceDetail, Projects, ProjectDetail, Contact, NotFound
│   ├── utils/                  # WhatsApp click-to-chat URL builder (whatsapp.js)
│   ├── App.jsx                 # Route definitions
│   ├── index.css               # Tailwind directives and base styles
│   └── main.jsx                # React entry point
├── .env.example
├── index.html
├── package.json
└── tailwind.config.js
```

## Pre-Launch Checklist

Before deploying PrintinGo to production, replace the realistic dummy data currently in the codebase with verified business data:

1. **WhatsApp & Contact Info:** Set `VITE_WHATSAPP_NUMBER` in your hosting environment (and update `src/constants/navigation.js` for display phone, email, Instagram handle, and workshop address).
2. **Pricing, MOQ & Lead Times:** Review starting IDR prices, minimum orders, and production turnaround estimates in `src/components/home/FeaturedProductsSection.jsx`, `src/pages/Services.jsx`, and `src/components/home/FaqSection.jsx`.
3. **Portfolio & Testimonials:** Replace sample client names, project specs, and customer reviews with approved client photography and quotes.
4. **SEO & Legal (if public launch):** Verify `<title>`, meta description, Open Graph image, favicon, `robots.txt`, and `sitemap.xml` in `index.html` and `public/`.
