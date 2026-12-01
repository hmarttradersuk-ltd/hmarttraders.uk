# Deployment Guide — GitHub & Cloudflare Pages
**Project:** H Mart Traders Limited (`https://hmarttraders.uk/`)

This package is pre-configured for zero-friction static hosting on **Cloudflare Pages** via **GitHub**.

---

## 1. Pre-Deployment Checklist

- Confirm `inquiry@hmarttraders.uk` has valid DNS MX, SPF, DKIM, and DMARC records at your DNS/email provider so incoming client mail from `mailto:inquiry@hmarttraders.uk` delivers reliably.
- Note on Contact Form: Because Cloudflare Pages hosts static assets without a server backend, submitting the **Contact & Quote** form validates all fields, assigns a reference code (`HMT-xxxxxx`), and offers a pre-filled **Send via Email App** button (`mailto:inquiry@hmarttraders.uk`) so inquiries work immediately without exposing third-party API secrets. If you later wish to add serverless form delivery (e.g. Cloudflare Pages Functions + Resend/Mailchannels), add an endpoint under `/functions/api/contact.ts`.
- Note on WhatsApp Business: No unverified phone number is included in the codebase. Company identity across all headers, footers, legal policies, and metadata is strictly `H Mart Traders Limited`.

---

## 2. Push to GitHub

From the root of the extracted project folder:

```bash
git init
git add .
git commit -m "Production release: H Mart Traders Limited website"
git branch -M main
git remote add origin https://github.com/<your-org-or-username>/<your-repo>.git
git push -u origin main
```

---

## 3. Configure Cloudflare Pages

1. Open **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
2. Select your GitHub repository and `main` branch.
3. Set the build settings:
   - **Framework preset:** `Vite` (or `None`)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Root directory:** `/` (leave empty)
4. **Environment Variables (Production & Preview):**
   - `NODE_VERSION` = `22` (recommended for Vite 8; `NODE_ENV=production` is already enforced inside `package.json`).
   - No API secrets are required by the frontend bundle.
5. Click **Save and Deploy**.

### How SPA Routing & Security Headers Work on Cloudflare Pages

- **Clean SPA Subroutes:** `dist/` intentionally omits `404.html` so Cloudflare Pages serves `/index.html` with HTTP `200` for direct visits and hard refreshes on `/guides/*` and legal policy routes (`/privacy-policy`, `/terms-and-conditions`, etc.). Invalid paths render `NotFoundPage` with `<meta name="robots" content="noindex, nofollow" />`.
- **HTTP Headers (`public/_headers`):** Automatically copied to `dist/_headers` during `npm run build` to enforce `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`, HSTS, and 1-year immutable caching on hashed `/assets/*` files.

---

## 4. Custom Domain & SSL (`hmarttraders.uk`)

1. Inside the Cloudflare Pages project, open **Custom domains → Set up a custom domain**.
2. Add `hmarttraders.uk` (and optionally redirect `www.hmarttraders.uk` → `https://hmarttraders.uk/` via Cloudflare Bulk Redirects or Page Rules so canonical URLs stay unified).
3. Ensure Cloudflare SSL/TLS encryption mode is **Full (strict)** with **Always Use HTTPS** enabled.

---

## 5. Post-Deploy Verification & Search Engine Indexing

1. Verify live endpoints after DNS propagation:
   - `https://hmarttraders.uk/`
   - `https://hmarttraders.uk/robots.txt`
   - `https://hmarttraders.uk/sitemap.xml`
   - `https://hmarttraders.uk/llms.txt`
   - `https://hmarttraders.uk/og-image.png`
   - `https://hmarttraders.uk/guides/software-development` (hard reload)
   - `https://hmarttraders.uk/privacy-policy` (hard reload)
2. Verify HTTP headers:
   ```bash
   curl -I https://hmarttraders.uk/
   ```
3. **Google Search Console:**
   - Verify domain property `hmarttraders.uk` via Cloudflare DNS TXT record.
   - Submit sitemap URL: `https://hmarttraders.uk/sitemap.xml`.
   - Use **URL Inspection** to test live rendering and request indexing for `/` and primary `/guides/*` pages.
4. **Bing Webmaster Tools:**
   - Import from Search Console or verify DNS TXT, then submit `https://hmarttraders.uk/sitemap.xml`.
