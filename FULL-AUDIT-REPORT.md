# Hydro Concept — Baseline SEO Audit Report

**Scope:** `full-site` codebase and local HTTP audit of the **HYDRO CONCEPT** Next.js 15 website (`app/`, `sections/`, `components/`, `public/`, `next.config.mjs`).  
**Date:** 2026-12-17

---

## A) Audit Summary

- **Business Type Detected:** Local Automotive Service Studio (`AutoRepair` / `LocalBusiness` — Hydro Dipping, 9H Ceramic Coating, Self-Healing PPF, Custom Paint, Detailing, Alloy Restoration) with a 3D WebGL Car Configurator and Sanity CMS blog/gallery.
- **Baseline Rating:** **Poor / Needs Immediate Foundation Work** (missing core crawl/indexation files, zero per-page metadata, zero JSON-LD structured data, client-only routing links, and inconsistent NAP data).
- **Top 3 Critical Issues:**
  1. **Zero Per-Page Metadata & Localhost `metadataBase`** (`app/layout.tsx`, all `app/**/page.tsx` are `"use client"`).
  2. **Missing `robots.txt`, `sitemap.xml`, and `llms.txt`**, plus `<button>`-only navigation in `components/Navigation.tsx` blocking crawler link discovery.
  3. **Zero JSON-LD Structured Data & Conflicting NAP** (`/location` lists a placeholder address `Bay 3, Apex Automotive Boulevard` while `/contact` lists `Kalyan Shil Road, Katai Naka rd, Dombivli, Maharashtra 421204`; `Footer.tsx` uses placeholder `919999999999` WhatsApp).
- **Top 3 Opportunities:**
  1. Convert route entrypoints (`app/**/page.tsx`) to Server Components exporting unique SEO metadata, canonical URLs, Open Graph/Twitter cards, and JSON-LD while keeping existing interactive client UIs intact.
  2. Capture high-intent Local SEO across Dombivli, Kalyan, Thane, Navi Mumbai, and Mumbai via `AutoRepair` schema + unified NAP + `/location` optimization.
  3. Make the site AI-Search (GEO/AEO) ready via `public/llms.txt`, `robots.ts` AI-crawler rules, and server-rendered semantic headings/content.

---

## B) Findings Table

| Area | Severity | Confidence | Finding | Evidence | Fix |
|------|----------|------------|---------|----------|-----|
| Technical SEO | Critical | Confirmed | `metadataBase` hardcoded to `http://localhost:3000` | `app/layout.tsx` line 22 | Use `NEXT_PUBLIC_SITE_URL` (`https://hydroconcept.com` fallback) in `lib/seo.ts` and `app/layout.tsx` |
| Technical SEO | Critical | Confirmed | Missing `robots.txt` (`app/robots.ts`) | Absent in `app/` and `public/` | Add `app/robots.ts` with search + AI crawler rules and `/studio` disallow |
| Technical SEO | Critical | Confirmed | Missing XML `sitemap.xml` (`app/sitemap.ts`) | Only HTML `/sitemap` page exists | Add `app/sitemap.ts` generating `MetadataRoute.Sitemap` for all 15 public routes |
| On-Page SEO | Critical | Confirmed | All 15 routes are `"use client"` with zero route-level `metadata` | `Select-String "use client"` matched all 15 `page.tsx` files | Split each route into Server `page.tsx` (metadata + JSON-LD) + `*Client.tsx` |
| Crawlability | Critical | Confirmed | Top nav uses `<button onClick>` instead of `<Link href>` | `components/Navigation.tsx` lines 88–109, 149–163 | Replace with semantic Next.js `<Link href="...">` elements |
| Structured Data | Critical | Confirmed | Zero JSON-LD `<script type="application/ld+json">` across site | Inspected `app/layout.tsx` and all route files | Add `AutoRepair`, `WebSite`, `Service`, `BreadcrumbList`, `ContactPage`, `AboutPage` JSON-LD |
| Local SEO | Critical | Confirmed | Conflicting studio address and placeholder WhatsApp | `app/location/page.tsx` (`Bay 3, Apex Automotive Blvd`) vs `app/contact/page.tsx` (`Dombivli 421204`); `Footer.tsx` (`919999999999`) | Unify NAP to `Kalyan Shil Road, Katai Naka Rd, beside Vijay Sagar Hotel, Dombivli, Maharashtra 421204` and `wa.me/918356906948` |
| On-Page / A11y | Warning | Confirmed | Missing `<h1>` on `/about` and `/configurator`; skipped heading levels | `sections/AboutSection.tsx` uses `<h2>`; `app/configurator/page.tsx` has no `<h1>` | Promote `/about` studio heading to `<h1>`; add accessible `<h1>` on `/configurator`; fix `<h4>` / `<h3>` jumps |
| Performance / CWV | Warning | Confirmed | Homepage wraps `<main>` in `opacity-0` during loader | `app/page.tsx` line 115 (`loading ? 'opacity-0' : 'opacity-100'`) | Keep `<main>` visible (`opacity-100`) behind loader so SSR content & LCP paint cleanly |
| Security | Warning | Confirmed | Missing security HTTP headers in `next.config.mjs` | `next.config.mjs` defines only `transpilePackages`, `reactStrictMode`, `images` | Add `headers()` for HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` |
| GEO / AI Search | Warning | Confirmed | Missing `public/llms.txt` | Absent in `public/` | Add structured `public/llms.txt` |
| Local / Contact | Info | Confirmed | Placeholder voice phone `+91 99999 99999` in contact UI | `ContactSection.tsx`, `app/contact/page.tsx`, `app/location/page.tsx` | Document in Action Plan for owner to replace with active studio voice line |

---

## C) Unknowns & Follow-ups

- **Live Production Domain & Hosting:** Codebase references `hydroconcept.com` in emails (`concierge@hydroconcept.com`, `warranty@hydroconcept.com`, `careers@hydroconcept.com`, `privacy@hydroconcept.com`). Set `NEXT_PUBLIC_SITE_URL` in production `.env` if the deployed domain differs (e.g., `.in` vs `.com`).
- **Sanity CMS Environment:** `.env.local` is not present locally (`isSanityConfigured` is `false`), so dynamic Sanity blog posts, team members, and gallery items are empty in local SSR unless seeded/connected.
- **Core Web Vitals (CrUX / PageSpeed Insights):** Field CWV metrics require a publicly reachable HTTPS deployment; local build & Lighthouse checks can validate lab metrics once deployed.
