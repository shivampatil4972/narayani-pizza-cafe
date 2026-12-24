<div align="center">

<img src="public/images/branding/narayani-mark.svg" width="84" height="84" alt="Narayani Pizza House & Cafe Logo" />

# Narayani Pizza House &amp; Cafe

### *"A Slice of Happiness in Every Bite."*

**A premium Domino's-inspired restaurant website offering an elegant food discovery, interactive shopping cart and WhatsApp ordering experience for Narayani Pizza House &amp; Cafe.**

📍 *Old Water Tank, Shivaji Nagar, Mangalwedha, Solapur, Maharashtra – 413305, India*

<br />

[![React](https://img.shields.io/badge/React-19-B8202D?style=for-the-badge&logo=react&logoColor=F8F0E3)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-282321?style=for-the-badge&logo=typescript&logoColor=F8F0E3)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-B8202D?style=for-the-badge&logo=vite&logoColor=F8F0E3)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-282321?style=for-the-badge&logo=tailwindcss&logoColor=F8F0E3)](https://tailwindcss.com/)
[![React Router](https://img.shields.io/badge/React_Router-7-B8202D?style=for-the-badge&logo=reactrouter&logoColor=F8F0E3)](https://reactrouter.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-282321?style=for-the-badge&logo=framer&logoColor=F8F0E3)](https://motion.dev/)
[![PWA Ready](https://img.shields.io/badge/PWA-Ready-B8202D?style=for-the-badge&logo=pwa&logoColor=F8F0E3)](#features-and-functionality)
[![Deploy on Vercel](https://img.shields.io/badge/Deploy-Vercel-282321?style=for-the-badge&logo=vercel&logoColor=F8F0E3)](#deployment-using-vercel)

<br />

[View Screenshots](#website-screenshots) · [Explore Features](#features-and-functionality) · [WhatsApp Workflow](#whatsapp-ordering-workflow) · [Quick Setup](#installation-and-setup) · [Deploy on Vercel](#deployment-using-vercel)

---

</div>

## Table of Contents

- [Project Overview](#project-overview)
- [Project Objectives](#project-objectives)
- [Website Screenshots](#website-screenshots)
- [Features and Functionality](#features-and-functionality)
- [Technology Stack](#technology-stack)
- [Website Pages and Navigation](#website-pages-and-navigation)
- [Shopping Cart Functionality](#shopping-cart-functionality)
- [WhatsApp Ordering Workflow](#whatsapp-ordering-workflow)
- [Project Folder Structure](#project-folder-structure)
- [Installation and Setup](#installation-and-setup)
- [Local Development](#local-development)
- [Production Build](#production-build)
- [Deployment Using Vercel](#deployment-using-vercel)
- [Owner Pre-Launch Checklist](#owner-pre-launch-checklist)
- [Future Roadmap](#future-roadmap)
- [Contribution Guidelines](#contribution-guidelines)
- [Author Information](#author-information)

---

## Project Overview

**Narayani Pizza House & Cafe** is a frontend-only, static multi-page restaurant web application crafted with a warm editorial identity rooted in **Pizza Red (`#B8202D`)**, **Warm Cream (`#F8F0E3`)**, **Pure White (`#FFFFFF`)**, **Charcoal (`#282321`)**, and **Muted Grey (`#777777`)**, paired with **Playfair Display** editorial headings and **Inter** UI typography.

Everything runs purely in the browser — no backend server, no database, no authentication, and no online payment gateway. All business information, menu items, offers, FAQs, translations, and gallery entries live inside modular, strongly typed local TypeScript files for straightforward maintenance and zero-cost static hosting.

> **Transparency Notice:** While the business name, address, and WhatsApp ordering number (`+91 86988 98457`) are configured from verified input, menu pricing, combo templates, and bundled food/cafe photographs are clearly labelled as placeholders/illustrative previews until confirmed by the restaurant owner. No fabricated customer reviews, unverified discounts, or invented business history claims are published.

---

## Project Objectives

| Objective | How It Is Achieved |
| :--- | :--- |
| **Brand-first restaurant experience** | Custom oven-arch monogram logo, cohesive Pizza Red & Warm Cream visual system, editorial food photography, and balanced whitespace |
| **Effortless food discovery** | URL-synced category filters, live search, bestseller/spice chips, and a clean responsive product grid |
| **Frictionless ordering without a backend** | Persistent `localStorage` shopping bag with pizza customization and itemized `encodeURIComponent()` WhatsApp handoff |
| **Honest local business presentation** | Config-gated fields for unconfirmed phone, hours, Instagram, and Google Review URLs with explicit placeholder notices |
| **Fast mobile-first performance** | Code-split lazy routes, optimized local JPEGs (~2.0 MB total), reduced-motion compliance, print styles, and PWA shell |

---

## Website Screenshots

> Genuine screenshots captured from the production `dist/` build running locally in headless Chrome.

### Desktop Pages

<table>
  <tr>
    <td width="50%" align="center">
      <b>Homepage (<code>/</code>)</b><br /><br />
      <img src="screenshots/homepage.png" width="100%" alt="Narayani Pizza House & Cafe Homepage" />
    </td>
    <td width="50%" align="center">
      <b>Menu &amp; Ordering (<code>/menu</code>)</b><br /><br />
      <img src="screenshots/menu.png" width="100%" alt="Narayani Menu Page" />
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <b>Offers &amp; Combos (<code>/offers</code>)</b><br /><br />
      <img src="screenshots/offers.png" width="100%" alt="Narayani Offers and Combo Showcase Page" />
    </td>
    <td width="50%" align="center">
      <b>About Us (<code>/about</code>)</b><br /><br />
      <img src="screenshots/about.png" width="100%" alt="Narayani About Page" />
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <b>Gallery &amp; Lightbox (<code>/gallery</code>)</b><br /><br />
      <img src="screenshots/gallery.png" width="100%" alt="Narayani Photo Gallery Page" />
    </td>
    <td width="50%" align="center">
      <b>Contact, Map, Party Enquiry &amp; FAQ (<code>/contact</code>)</b><br /><br />
      <img src="screenshots/contact.png" width="100%" alt="Narayani Contact Page" />
    </td>
  </tr>
</table>

### Ordering Experience

<div align="center">
  <b>Interactive Cart Drawer with Margherita Pizza (Medium · Hand-Tossed) &amp; Crispy Veg Burger</b><br /><br />
  <img src="screenshots/cart.png" width="90%" alt="Narayani Shopping Cart Drawer showing Classic Margherita Pizza (Medium, Hand-Tossed), Crispy Classic Veg Burger, and itemized ₹318* subtotal" />
</div>

### Mobile Responsiveness

<div align="center">
  <b>Mobile Homepage (<code>390×844</code> DPR 2x)</b><br /><br />
  <img src="screenshots/mobile-homepage.png" width="320" alt="Narayani Mobile Homepage at 390x844 viewport" />
</div>

---

## Features and Functionality

### Core Experience
- **Sticky Navigation & Mobile Drawer** — Brand monogram, 6 primary links, live cart item counter, `EN / मराठी` switcher, toast confirmation on item add, and slide-out mobile menu.
- **English & Marathi Bilingual UI** — 68 matched translation keys covering navigation, hero copy, headings, menu toolbar, cart drawer, checkout labels, footer, FAQ, and 404 screen (saved in `localStorage`).
- **Customizable Pizzas** — Modal picker for **Size** (`Regular 7"`, `Medium 10"`, `Large 12"`), **Crust** (`Hand-Tossed`, `Crisp Thin Crust`, `Cheese Burst`), and **Add-Ons** (`Extra Cheese`, `Black Olives`, `Jalapeños`, `Sweet Corn`) with live INR calculation.
- **Menu Discovery** — Category filtering synced with `?category=`, instant keyword search, `Bestsellers`, `Spicy`, and `Mild` filters, FSSAI-style dietary indicators, availability labels, and empty-search reset state.
- **Dine-In QR Mode** — Opening `/menu?mode=dinein&table=4` displays a subtle dine-in banner and pre-fills the table number inside checkout and the WhatsApp message.
- **Print Menu & Optional PDF Slot** — Built-in `window.print()` menu layout with `@media print` styling, plus an optional config-gated Menu PDF download link (`VITE_MENU_PDF_URL`).

### Trust, Events & Operations
- **Live IST Store Status Badge** — Automatically evaluates open/closed status from structured `openingHours` in `Asia/Kolkata` time; displays `Hours Pending Confirmation` until verified timings are provided.
- **Party & Bulk Order Enquiry Form** — Validated birthday/event/group enquiry form on `/contact` that generates a formatted WhatsApp message and offers one-click copy.
- **Bilingual FAQ Accordion** — Clear answers on WhatsApp ordering, manual confirmation, payments, placeholder pricing, bulk enquiries, and browser storage.
- **Gallery Lightbox** — Filterable 13-photo gallery with lazy loading and keyboard-accessible fullscreen viewer (`ArrowLeft`, `ArrowRight`, `Escape`).
- **Config-Gated Seasonal Banner & Google Review Link** — Ready in `src/config/site.ts` without publishing unverified promos or fake links.
- **Custom 404 & Privacy Pages** — Branded bilingual `404` page, plain-language `/privacy` ordering terms, and a React `ErrorBoundary` + global boot error handler so the UI never silently blanks out.
- **PWA & Optimized Local Assets** — `manifest.webmanifest`, production-only service worker (`public/sw.js`), custom PNG app icons (`180`, `192`, `512`), and ~82% compressed local JPEG food photography (~2.0 MB total).

---

## Technology Stack

| Layer | Technology | Role |
| :--- | :--- | :--- |
| **UI Library** | [React 19](https://react.dev/) | Component architecture & Context API state |
| **Language** | [TypeScript 5.7](https://www.typescriptlang.org/) | Strict typing across components, data & utils |
| **Bundler** | [Vite 6](https://vite.dev/) | Fast HMR dev server & optimized code-split build |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com/) | Theme tokens (`@theme`), responsive grids, print CSS |
| **Routing** | [React Router DOM 7](https://reactrouter.com/) | Multi-page SPA routing with lazy-loaded pages |
| **Animations** | [Framer Motion 12](https://motion.dev/) | Subtle entrance, modal, drawer & page transitions |
| **Icons** | [Lucide React](https://lucide.dev/) | Consistent lightweight interface iconography |
| **Persistence** | Browser `localStorage` | Cart items, last-order snapshot & language choice |
| **Ordering** | WhatsApp `wa.me` Deep Link | Pre-filled `encodeURIComponent()` order & enquiry text |
| **Hosting** | [Vercel](https://vercel.com/) | Static CDN hosting with SPA rewrites (`vercel.json`) |

---

## Website Pages and Navigation

| Route | Page | Highlights |
| :--- | :--- | :--- |
| `/` | **Home** | Announcement bar, hero, category shortcuts, bestsellers, combo banner, Why Choose Narayani, featured items, gallery preview, testimonials slot, map & visit card |
| `/menu` | **Menu** | Category pills, search, spice/bestseller filters, dine-in QR mode (`?mode=dinein&table=`), pizza customizer, Order Again, Print Menu |
| `/offers` | **Offers** | Featured cafe pairing highlight + combo, family, student, and seasonal template cards |
| `/about` | **About Us** | Brand introduction, food philosophy, quality pillars, cafe mood gallery preview |
| `/gallery` | **Gallery** | 6-category photo filter + 13 unique illustrative frames with keyboard lightbox |
| `/contact` | **Contact** | Verified address, live store status badge, WhatsApp (`+91 86988 98457`), Google Maps embed & directions, Party/Bulk enquiry form, FAQ accordion |
| `/privacy` | **Privacy & Terms** | Transparent summary of `localStorage` keys, zero server storage & WhatsApp ordering terms |
| `*` | **404 Not Found** | Branded bilingual recovery page linking back to Home and Menu |

---

## Shopping Cart Functionality

Managed globally via `CartContext` (`src/context/CartContext.tsx`) and accessed through `useCart()`:

- Add simple items or customized pizzas (with distinct size, crust & add-on combinations tracked via composite `cartKey`).
- Adding an identical item/customization increments quantity instead of creating duplicate lines.
- Increase, decrease, remove individual entries, or clear the bag with inline confirmation.
- Automatic item totals and subtotal formatted in Indian Rupees (`en-IN`) via `Intl.NumberFormat`.
- Automatic persistence and restoration via `localStorage`:
  - `narayani_pizza_cafe_cart_v1` — active shopping bag
  - `narayani_last_order_v1` — snapshot saved when preparing an order, enabling one-click **Order Again**
  - `narayani_lang_v1` — preferred UI language (`en` or `mr`)
- Never automatically clears the cart before the customer sends the message in WhatsApp.

---

## WhatsApp Ordering Workflow

Configured with the verified business WhatsApp number **`+91 86988 98457`** (`918698898457`) inside `src/config/site.ts` (overridable via `VITE_WHATSAPP_NUMBER`).

```text
Browse Menu  ──►  Customize / Add to Bag  ──►  Open Cart Drawer
                                                    │
                                                    ▼
Store Replies & Confirms  ◄──  User Taps Send  ◄──  Validate Form & Open wa.me Link
```

**Included in the encoded WhatsApp message:**
- Restaurant name & verified Shivaji Nagar, Mangalwedha address
- Customer name, mobile number, and **Store Pickup** or **Home Delivery** selection
- Optional **Dine-In Table Number** (pickup/dine-in) or required **Delivery Address** (delivery)
- Numbered itemized list with customizations, quantities, unit prices, and line totals in INR
- Estimated subtotal & optional special instructions
- Transparent reminder when placeholder pricing (`*`) applies

> **Important:** Orders are **not** automatically placed, paid, or tracked online. Customers must tap **Send** inside WhatsApp, and orders are confirmed only after Narayani Pizza House & Cafe replies.

---

## Project Folder Structure

```text
narayani-pizza-cafe/
├── public/
│   ├── icons/                   # PWA PNG icons (180, 192, 512)
│   ├── images/
│   │   ├── branding/            # Custom Narayani monogram SVG
│   │   ├── gallery/             # Local gallery photography
│   │   ├── hero/                # Hero & cafe interior photography
│   │   ├── menu/                # Dish photography by item
│   │   └── offers/              # Combo showcase photography
│   ├── favicon.svg              # Browser tab favicon
│   ├── manifest.webmanifest     # PWA manifest
│   ├── robots.txt               # Search engine directives
│   ├── sitemap.xml              # Route sitemap (update domain on deploy)
│   └── sw.js                    # Production-only offline shell service worker
├── screenshots/                 # Genuine Chrome screenshots used in README
├── src/
│   ├── components/
│   │   ├── cart/                # CartDrawer, CartItem, CheckoutForm
│   │   ├── common/              # BrandLogo, DietaryIndicator, EmptyState, ErrorBoundary,
│   │   │                        # LoadingState, ScrollToTop, SectionHeading, StoreStatusBadge, WhatsAppButton
│   │   ├── contact/             # FaqSection, PartyEnquirySection
│   │   ├── home/                # BestsellerSection, GalleryGrid, HeroSection, OfferBanner, Testimonials
│   │   ├── layout/              # AnnouncementBar, Footer, MobileNavigation, Navbar, SeasonalBanner
│   │   └── menu/                # CategoryCard, CustomizationModal, FoodCard
│   ├── config/
│   │   └── site.ts              # Centralized business info, WhatsApp, flags & nav links
│   ├── context/
│   │   ├── CartContext.tsx      # Cart state, customizations, Order Again & LocalStorage
│   │   └── LanguageContext.tsx  # English / Marathi UI state & LocalStorage
│   ├── data/
│   │   ├── categories.ts        # Configurable menu categories
│   │   ├── faq.ts               # Bilingual FAQ items
│   │   ├── gallery.ts           # Gallery metadata & category labels
│   │   ├── menu.ts              # Menu items, spice levels & pizza customization presets
│   │   ├── offers.ts            # Editable combo & offer showcase templates
│   │   ├── reviews.ts           # Verified customer reviews only (empty by default)
│   │   └── translations.ts      # English & Marathi UI strings (68 keys each)
│   ├── hooks/
│   │   └── useCart.ts           # Typed cart hook
│   ├── pages/
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── Gallery.tsx
│   │   ├── Home.tsx
│   │   ├── Menu.tsx
│   │   ├── NotFound.tsx
│   │   ├── Offers.tsx
│   │   └── Privacy.tsx
│   ├── styles/
│   │   └── globals.css          # Tailwind v4 @theme tokens, typography & print styles
│   ├── types/
│   │   └── index.ts             # Shared TypeScript interfaces
│   ├── utils/
│   │   ├── currency.ts          # en-IN INR formatter
│   │   ├── seo.ts               # Per-route document title & meta hook
│   │   ├── storage.ts           # Safe LocalStorage wrapper
│   │   ├── storeHours.ts        # IST open/closed evaluator
│   │   └── whatsapp.ts          # Order/enquiry validators & URL builders
│   ├── App.tsx                  # Route tree, transitions & global layout shell
│   ├── main.tsx                 # App root, ErrorBoundary, providers & SW registration
│   └── vite-env.d.ts
├── .env.example                 # Optional VITE_* runtime overrides template
├── .gitignore
├── index.html                   # Google Fonts, OG/Twitter tags, verified JSON-LD
├── package.json
├── package-lock.json
├── run.bat                      # Windows one-click launcher (fresh port 5174 + cache clear)
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vercel.json                  # SPA fallback rewrites & image caching headers
└── vite.config.ts               # Manual vendor/motion/icons chunk splitting
```

---

## Installation and Setup

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or newer (includes `npm`)
- Git

### Clone & Install

```bash
git clone https://github.com/shivampatil4972/narayani-pizza-cafe.git
cd narayani-pizza-cafe
npm install
```

### Optional Environment Overrides

Copy `.env.example` to `.env` if you want to supply values without editing `src/config/site.ts`:

```env
VITE_BUSINESS_PHONE=
VITE_WHATSAPP_NUMBER=918698898457
VITE_INSTAGRAM_URL=
VITE_GOOGLE_MAPS_EMBED_URL=
VITE_GOOGLE_MAPS_DIRECTIONS_URL=
VITE_GOOGLE_REVIEW_URL=
VITE_MENU_PDF_URL=
VITE_SITE_URL=
```

---

## Local Development

```bash
npm run dev
```

Or on **Windows**, double-click **`run.bat`** in the project root — it verifies Node/`npm.cmd`, installs dependencies on first launch if needed, clears any stale `node_modules\.vite` cache, and opens **`http://localhost:5174`** in your default browser.

> If PowerShell blocks `npm.ps1` due to execution policy, use `npm.cmd run dev` or run `run.bat`.

---

## Production Build

```bash
npm run typecheck   # Strict TypeScript check
npm run build       # Type-check & output static assets to dist/
npm run preview     # Serve dist/ locally for verification
```

---

## Deployment Using Vercel

`vercel.json` is preconfigured with SPA fallback rewrites (`/(.*) -> /index.html`) and immutable cache headers for `/images/*`.

1. Sign in to [Vercel](https://vercel.com/) and click **Add New → Project**.
2. Import **`shivampatil4972/narayani-pizza-cafe`**.
3. Keep the detected **Vite** settings:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Add any verified `VITE_*` variables from `.env.example` under **Project Settings → Environment Variables**.
5. Click **Deploy**.
6. After your production domain is live, replace `https://your-domain.example` in `public/robots.txt` and `public/sitemap.xml`.

---

## Owner Pre-Launch Checklist

Before promoting the deployed site as the official live store website, confirm and update:

- [ ] **Real menu items, sizes, crusts, add-ons & INR prices** in `src/data/menu.ts`, then set `isPricePlaceholder: false` and `siteConfig.verification.hasPlaceholderPrices = false`.
- [ ] **Verified offers & combo bundles** in `src/data/offers.ts`, then set `isVerifiedActive: true` and `siteConfig.verification.hasPlaceholderOffers = false`.
- [ ] **Voice calling phone number** (`VITE_BUSINESS_PHONE` / `contact.phone`) if different from or same as WhatsApp (`+91 86988 98457`).
- [ ] **Opening hours** in `src/config/site.ts` (include `daysOfWeek`, `openTime`, `closeTime` for the live IST Open/Closed badge).
- [ ] **Instagram URL & Google Review link** (`VITE_INSTAGRAM_URL`, `VITE_GOOGLE_REVIEW_URL`).
- [ ] **Exact Google Maps pin** (`VITE_GOOGLE_MAPS_EMBED_URL`, `VITE_GOOGLE_MAPS_DIRECTIONS_URL`).
- [ ] **Authentic food & cafe photographs** replacing the illustrative files in `public/images/`, then flip `isIllustrativeImage` / `isIllustrative` / `hasIllustrativeImages` to `false`.
- [ ] **Verified customer reviews** in `src/data/reviews.ts` (only genuine customer quotes).
- [ ] **Production domain** updated in `public/robots.txt` and `public/sitemap.xml`.

---

## Future Roadmap

- Replace bundled optimized JPEGs with **WebP/AVIF** responsive `srcset` assets when authentic photos arrive
- Owner-editable menu CMS / dashboard (if order volume warrants a backend)
- Online UPI / Razorpay payments for prepaid orders (optional future upgrade)
- Live kitchen order queue and delivery status tracking
- Coupon codes & repeat-customer loyalty stamps

---

## Contribution Guidelines

1. Fork this repository and create a feature branch: `git checkout -b feat/your-change`.
2. Keep edits clean, typed, and consistent with existing Tailwind tokens and folder structure.
3. Never commit `.env` secrets, API keys, fabricated reviews, or unverified pricing/contact details.
4. Run `npm run typecheck` and `npm run build` before opening a Pull Request.

---

## Author Information

<div align="center">

**Shivam Patil**

[![GitHub Profile](https://img.shields.io/badge/GitHub-shivampatil4972-282321?style=for-the-badge&logo=github&logoColor=F8F0E3)](https://github.com/shivampatil4972)
[![Repository](https://img.shields.io/badge/Repo-narayani--pizza--cafe-B8202D?style=for-the-badge&logo=github&logoColor=F8F0E3)](https://github.com/shivampatil4972/narayani-pizza-cafe)

*Built for **Narayani Pizza House &amp; Cafe**, Old Water Tank, Shivaji Nagar, Mangalwedha, Solapur, Maharashtra – 413305, India.*

</div>
