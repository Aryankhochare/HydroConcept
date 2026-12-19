# Hydro Concept — Prioritized SEO Action Plan

## Phase 1: Immediate Blockers (Executing Now)
1. **Create centralized SEO config & JSON-LD builders (`lib/seo.ts` & `components/JsonLd.tsx`)**
   - Production `SITE_URL` via `NEXT_PUBLIC_SITE_URL` fallback `https://hydroconcept.com`.
   - Verified studio NAP, geo/service areas (Dombivli, Kalyan, Thane, Navi Mumbai, Mumbai), social links, and reusable `BreadcrumbList`, `AutoRepair`, `Service`, `WebSite`, `AboutPage`, `ContactPage` JSON-LD generators.
2. **Add crawl & discovery files**
   - `app/robots.ts` (`/robots.txt`) — Allow Googlebot, Bingbot, and AI search crawlers (`GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `PerplexityBot`); disallow `/studio` and `/api`.
   - `app/sitemap.ts` (`/sitemap.xml`) — All 15 public routes with priorities & change frequencies.
   - `app/manifest.ts` (`/manifest.webmanifest`) — App manifest & icons.
   - `public/llms.txt` — Structured AI search / GEO summary.
3. **Fix global metadata & security headers**
   - Update `app/layout.tsx` with production `metadataBase`, `title.template`, Open Graph, Twitter Card, `robots`, `icons`, and global `AutoRepair` + `WebSite` JSON-LD.
   - Update `next.config.mjs` with `poweredByHeader: false` and security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`).
   - Document `NEXT_PUBLIC_SITE_URL` in `.env.example`.

## Phase 2: Route-Level On-Page SEO & Crawlability (Executing Now)
4. **Make navigation crawlable (`components/Navigation.tsx`)**
   - Convert route buttons (`Home`, `Services`, `Gallery`, `Technology`, `About Us`, `Contact`, `3D Studio Build`) to semantic `<Link href="...">` tags while preserving smooth in-page scroll on `/`.
5. **Convert all 15 `page.tsx` routes to Server Components + `*Client.tsx`**
   - Export unique `metadata` (`title`, `description`, `keywords`, `alternates.canonical`, `openGraph`, `twitter`) and render route-specific JSON-LD on every page:
     - `/` (`HomeClient.tsx`) — Fix `opacity-0` on `<main>` during loader so SSR content is immediately visible.
     - `/services`, `/gallery`, `/configurator`, `/about`, `/contact`, `/location`, `/faqs`, `/testimonials`, `/warranty`, `/blog`, `/careers`, `/privacy`, `/terms`, `/sitemap`.
6. **Fix semantic headings & Local SEO NAP**
   - Promote `/about` studio heading to `<h1>` (`sections/AboutSection.tsx`) and add semantic `<h1>` on `/configurator`.
   - Unify `/location` address to `HYDRO CONCEPT Studio, Kalyan Shil Road, Katai Naka Rd, beside Vijay Sagar Hotel, Dombivli, Maharashtra 421204` and `Footer.tsx` WhatsApp to `+91 8356906948`.

## Phase 3: Verification & Post-Deploy Owner Tasks
7. **Automated Verification (Executing After Edits)**
   - Run `npm run build` and inspect generated routes (`/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`).
   - Run `Agentic-SEO-Skill` verification scripts (`parse_html.py`, `validate_schema.py`, `robots_checker.py`, `llms_txt_checker.py`, `security_headers.py`, `social_meta.py`, `crawl_audit.py`) against local production server (`next start`).
8. **Owner Post-Deploy Checklist**
   - Set `NEXT_PUBLIC_SITE_URL` in production `.env` (Vercel/hosting).
   - Replace placeholder phone `+91 99999 99999` in `ContactSection.tsx`, `app/contact/ContactClient.tsx`, and `app/location/LocationClient.tsx` with active voice number.
   - Connect Sanity CMS env vars (`NEXT_PUBLIC_SANITY_PROJECT_ID`) so SSR/client fetches serve live gallery, services, and blog posts.
   - Submit `/sitemap.xml` in Google Search Console & Bing Webmaster Tools, verify Google Business Profile for Dombivli, and run PageSpeed Insights on production URL.
