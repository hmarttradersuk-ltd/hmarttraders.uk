# H Mart Traders Limited — Official Website

Production web application for **H Mart Traders Limited** (`https://hmarttraders.uk/`), a UK-registered Software & Digital Services engineering company serving clients since 2022.

- **Official Website:** `https://hmarttraders.uk/`
- **Official Inquiries Email:** `inquiry@hmarttraders.uk`
- **Support Hours:** Monday – Friday, 09:00 – 18:00 GMT / BST

---

## Technology Stack

- **Framework:** React 19 + TypeScript (strict JSX transform, zero dev helpers in production builds)
- **Bundler:** Vite 8 (vendor chunking for `react-vendor` and `lenis-vendor`, route-based lazy loading)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Motion & Scroll:** Smooth scroll integration via `lenis` and compositor-only CSS/SVG animations with full `prefers-reduced-motion` support
- **Icons:** `lucide-react`

---

## Project Structure

```text
├── index.html                  # Root HTML, meta tags, Open Graph, Twitter Card & JSON-LD bootstrap
├── package.json                # Production scripts & dependencies
├── package-lock.json           # Deterministic npm lockfile for CI & Cloudflare Pages
├── tsconfig.json               # TypeScript compiler configuration
├── vite.config.ts              # Vite build, alias & vendor chunk configuration
├── public/
│   ├── _headers                # Cloudflare Pages security & caching headers
│   ├── robots.txt              # Search & AI crawler directives + Sitemap location
│   ├── sitemap.xml             # Canonical homepage, 7 guides & 5 legal pages
│   ├── site.webmanifest        # Web App Manifest
│   ├── llms.txt                # Concise machine-readable company & service summary
│   ├── og-image.png / .webp    # 1200×630 Open Graph / Twitter share previews
│   └── favicon.* / icons       # SVG, ICO, 16/32/48px, Apple Touch & Android Chrome icons
└── src/
    ├── App.tsx                 # Client-side router, dynamic SEO meta/JSON-LD & homepage sections
    ├── index.css               # Tailwind v4 entry, font tokens & compositor animations
    ├── data/
    │   ├── company.ts          # Company identity, services & offerings metadata
    │   ├── seoRoutes.ts        # Canonical paths, per-route SEO copy & Schema.org JSON-LD graphs
    │   ├── solutionGuides.ts   # Seven dedicated engineering & solution guides
    │   └── legalPolicies.ts    # Privacy, Terms, Disclaimer, Cookie & Refund policies
    └── components/             # Modular UI sections, interactive demos & subpages
```

---

## Local Development & Verification

1. **Install dependencies:**
   ```bash
   npm ci
   ```
2. **Start development server (port 3000):**
   ```bash
   npm run dev
   ```
3. **Type-check:**
   ```bash
   npm run lint
   ```
4. **Build for production:**
   ```bash
   npm run build
   ```
5. **Preview production build locally:**
   ```bash
   npm run preview
   ```

---

## Routes Covered

- `/` — Main landing page
- `/guides/software-development`
- `/guides/mobile-applications`
- `/guides/shopify-ecommerce`
- `/guides/supplier-technology`
- `/guides/plugins-integrations`
- `/guides/digital-products`
- `/guides/engineering-process`
- `/privacy-policy`
- `/terms-and-conditions`
- `/disclaimer`
- `/cookie-policy`
- `/refund-policy`

---

## Deployment

See [`DEPLOYMENT.md`](./DEPLOYMENT.md) for the complete GitHub + Cloudflare Pages setup, DNS/email checklist, and Google Search Console / Bing Webmaster indexing guide.
