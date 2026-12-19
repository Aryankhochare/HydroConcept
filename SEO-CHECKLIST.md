# Hydro Concept — Master SEO Checklist

**Scope:** Full-site technical, on-page, structured data, local SEO, performance, and AI Search (GEO/AEO) checklist for **HYDRO CONCEPT** (`Next.js 15` App Router).  
**Last Updated:** 2026-12-17

---

## 1. Technical SEO & Crawlability
- [x] **Robots.txt (`app/robots.ts`)** — Allow search engines (`Googlebot`, `Bingbot`) and AI search crawlers (`GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `PerplexityBot`, `Applebot`); disallow `/studio` and `/api`. Reference `/sitemap.xml`.
- [x] **XML Sitemap (`app/sitemap.ts`)** — Generate `/sitemap.xml` via `MetadataRoute.Sitemap` covering all 15 public routes with accurate `priority` and `changeFrequency` values; exclude `/studio`.
- [x] **Production `metadataBase` (`app/layout.tsx`, `lib/seo.ts`)** — Replace `http://localhost:3000` with `NEXT_PUBLIC_SITE_URL` (`https://hydroconcept.com` fallback) so canonical URLs and OG image URLs resolve to the live domain.
- [x] **Canonical URLs (`alternates.canonical`)** — Self-referencing canonical URL verified on all 15 public routes (`/`, `/services`, `/gallery`, `/configurator`, `/about`, `/contact`, `/location`, `/faqs`, `/testimonials`, `/warranty`, `/blog`, `/careers`, `/privacy`, `/terms`, `/sitemap`).
- [x] **Crawlable Navigation Links (`components/Navigation.tsx`)** — Replaced JS-only `<button onClick>` route triggers with semantic `<Link href="...">` elements across desktop and mobile navigation so crawlers discover all core pages directly.
- [x] **Security Headers (`next.config.mjs`)** — Added `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and `Strict-Transport-Security`, plus `poweredByHeader: false`.
- [x] **Web App Manifest & Icons (`app/manifest.ts`, `app/layout.tsx`)** — Configured favicon, Apple touch icon, and web manifest metadata using brand assets in `public/images/`.

## 2. On-Page SEO & Metadata Architecture
- [x] **Server-Rendered Route Metadata** — Refactored all 15 client-only `page.tsx` routes into Server Component `page.tsx` wrappers exporting unique Next.js `metadata` (`title`, `description`, `openGraph`, `twitter`, `alternates.canonical`) and rendering interactive `*Client.tsx` components.
- [x] **Title Tags (30–60 chars)** — Verified unique keyword-first titles across all 15 routes (48–56 characters rendered).
- [x] **Meta Descriptions (120–160 chars)** — Verified unique, action-oriented meta descriptions across all 15 routes (134–153 characters).
- [x] **Open Graph & Twitter Cards** — Verified `og:type`, `og:locale` (`en_IN`), `og:site_name`, `og:title`, `og:description`, `og:image`, and `twitter:card: summary_large_image` on all 15 routes.
- [x] **Heading Hierarchy (`H1 -> H2 -> H3`)** — Verified exactly 1 descriptive `<h1>` on every route (fixed missing `<h1>` on `/about` and `/configurator`, and fixed skipped heading levels in `Footer.tsx`, `ServicesClient.tsx`, `CareersClient.tsx`, `FaqsClient.tsx`, `WarrantyClient.tsx`, `LocationClient.tsx`).
- [x] **SSR Content Visibility & Data Hydration (`app/HomeClient.tsx`, `lib/studio-fallbacks.ts`, `sanity/lib/fetchers.ts`)** — Removed `opacity-0` hiding `<main>` during initial loader and added authentic fallback hydration so `/`, `/services`, `/about`, `/gallery`, and `/blog` render full copy and images in initial SSR HTML even without live Sanity env vars.

## 3. Structured Data (JSON-LD Only — Schema.org v29.4)
- [x] **Global AutoRepair & WebSite Schemas (`app/layout.tsx`, `lib/seo.ts`)** — Injected valid top-level `AutoRepair` (`LocalBusiness` subtype) + `WebSite` JSON-LD with verified Dombivli address, hours, services catalog, and Instagram `sameAs`.
- [x] **BreadcrumbList Schema** — Verified `BreadcrumbList` JSON-LD on all 14 inner routes.
- [x] **Service / OfferCatalog Schema (`/services`)** — Structured data for Hydro Dipping, Ceramic Coating, Paint Protection Film (PPF), Custom Paint, Detailing, and Alloy Restoration.
- [x] **Page-Specific & Speakable Schemas** — Added `WebApplication` (`/configurator`), `CollectionPage` (`/gallery`), `AboutPage` + founder `Person` (`/about`), `ContactPage` (`/contact`), `Blog` (`/blog`), `SpeakableSpecification` (`/`, `/services`, `/about`, `/faqs`, `/location`), and `WebPage` (`/testimonials`, `/warranty`, `/careers`, `/sitemap`, `/privacy`, `/terms`).
- [x] **Restricted/Deprecated Schema Compliance** — Avoided restricted `FAQPage` schema on `/faqs` and all deprecated types (`HowTo`, `VehicleListing`); validated every route with `validate_schema.py` (0 errors, 0 warnings).

## 4. Local SEO & NAP Consistency
- [x] **Unified Business Address (NAP)** — Updated `/location` from placeholder `Bay 3, Apex Automotive Boulevard` to the real studio address: `HYDRO CONCEPT Studio, Kalyan Shil Road, Katai Naka Rd, beside Vijay Sagar Hotel, Dombivli, Maharashtra 421204`.
- [x] **Unified WhatsApp & Map Links** — Updated `Footer.tsx` WhatsApp link from `919999999999` to `+91 8356906948` (`https://wa.me/918356906948`) and aligned Google Maps links on `/location` and `/contact`.
- [ ] **Owner Action — Replace Placeholder Voice Phone** — Replace remaining `+91 99999 99999` voice number in `sections/ContactSection.tsx` and `app/contact/ContactClient.tsx` with the studio's active phone number.
- [ ] **Owner Action — Google Business Profile & Search Console** — Verify Google Business Profile for Dombivli / Thane / Mumbai Metro and submit `https://hydroconcept.com/sitemap.xml` to Google Search Console & Bing Webmaster Tools.

## 5. AI Search (GEO) & Answer Engine Optimization (AEO)
- [x] **`public/llms.txt`** — Added structured `/llms.txt` summarizing brand identity, Dombivli location, cleanroom services, and canonical URLs for LLMs and AI answer engines.
- [x] **AI Search Crawler Access (`app/robots.ts`)** — Explicitly allowed `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `PerplexityBot`, and `Applebot`.
- [x] **GEO Passage Blocks, Comparison Tables & Full FAQ SSR (`app/services`, `app/faqs`, `app/location`)** — Rendered all 10 FAQ answers in initial SSR HTML, added direct-answer `.geo-answer-block` passages, added `PPF vs. 9H Ceramic Coating vs. Hydro Dipping` comparison tables, and generated [GEO-ANALYSIS.md](GEO-ANALYSIS.md).
- [ ] **Owner Action — Off-Site Authority & Full Blog Posts** — Publish dedicated `/blog/[slug]` long-form technical articles and link verified YouTube/LinkedIn/Google Business Profile URLs in `sameAs`.

## 6. Verification & Post-Deploy Actions
- [x] **Production Build (`npm run build`)** — Passed with 21/21 static routes generated cleanly.
- [x] **Rendered HTML, Schema & Header Audit** — Verified HTTP 200, security headers, canonicals, OG/Twitter tags, `H1` counts, and JSON-LD validity across all 15 routes.
- [ ] **Owner Action — Production Environment & Live CWV** — Set `NEXT_PUBLIC_SITE_URL` and Sanity CMS env vars (`NEXT_PUBLIC_SANITY_PROJECT_ID`) in hosting, then run PageSpeed Insights / Google Rich Results Test against the live HTTPS domain.
