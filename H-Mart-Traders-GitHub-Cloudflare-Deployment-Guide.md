# H Mart Traders Limited — GitHub + Cloudflare Deployment Guide

**Project:** H Mart Traders Limited
**Domain:** `hmarttraders.uk` (Cloudflare zone active; NS `ethan.ns.cloudflare.com`, `karina.ns.cloudflare.com`)
**Repository:** https://github.com/hmarttradersuk-ltd/hmarttraders.uk
**Official inquiries email:** `inquiry@hmarttraders.uk`

> Status: **GitHub push complete; Cloudflare Pages deployed to `*.pages.dev`; custom domain NOT yet serving (HTTP 521 — needs DNS approval).**
> [VERIFIED] = confirmed by checks. [PENDING] = awaiting your credentials/approval.

### Deployment record [VERIFIED]
- Pages project: `hmarttraders-uk`
- Deployment ID: `d6f2c407-330f-4170-9183-9dc16bbea712`
- Deployment URL: https://d6f2c407.hmarttraders-uk.pages.dev
- Production alias: https://hmarttraders-uk.pages.dev (all routes 200; headers active)
- Git commit deployed: `a0a54a5`
- Custom domain `hmarttraders.uk`: **not attached to Pages**; apex returns **521** (origin down). Attachment requires a DNS record change → **approval required**.

---

## 1. Repository connection details
| Item | Value |
|------|-------|
| Owner / repo | `hmarttradersuk-ltd/hmarttraders.uk` [VERIFIED] |
| Visibility | Public [VERIFIED] |
| Default branch | `main` [VERIFIED] |
| Local working dir | `F:\hmarttraders.uk` [VERIFIED] |
| Remote | `origin` → `https://github.com/hmarttradersuk-ltd/hmarttraders.uk.git` [VERIFIED] |
| Local identity (repo-only) | `H Mart Traders Limited <inquiry@hmarttraders.uk>` [VERIFIED] |

## 2. Authentication status
| Capability | Status |
|------------|--------|
| Read | PASS (public) |
| Push | **PASS** — pushed via Git Credential Manager (no PAT in chat) [VERIFIED] |
| Cloudflare deploy | **[PENDING]** — needs a scoped Cloudflare API token |

## 3. Required permissions
- GitHub push: account with write access (satisfied via GCM).
- Cloudflare (deploy): **Account → Cloudflare Pages → Edit**.
- Cloudflare (custom domain, later, with approval): **Zone → Read** + **DNS → Edit** for `hmarttraders.uk` (only if auto-creating the domain record).

## 4. ZIP import procedure (completed)
- Archive: `H-Mart-Traders-Limited-Final-Production-Website.zip` (877,968 bytes, SHA256 `46FC4C6D…95D6E`, 85 entries, 0 CRC errors).
- Extracted to staging inside workspace, promoted to repo root, staging removed. Original ZIP preserved (git-ignored).

## 5. Repository file structure (production)
Vite + React + TypeScript SPA.
```
index.html, package.json, package-lock.json, tsconfig.json, vite.config.ts
src/            (App, components/, data/)
public/         (static: robots.txt, sitemap.xml, _headers, icons, og-image, llms.txt, site.webmanifest)
dist/           (build output — git-ignored, rebuilt by Cloudflare)
.env.example    (placeholders only; no real secrets)
DEPLOYMENT.md, README.md, .gitignore, .gitattributes
```

## 6. Build command
`npm run build` (runs `vite build`). [VERIFIED — built locally, 1685 modules]

## 7. Build output directory
`dist` [VERIFIED]

## 8. GitHub push instructions (done)
Committed as `24c408c` (`24c408c1a2e71a826abd79abc3a7971b28ea5d67`) and pushed to `main`. Remote `main` == local HEAD. [VERIFIED]

## 9. Cloudflare Pages setup [PENDING token]
- Framework preset: **Vite**
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/`
- Env var: `NODE_VERSION=22`
- No runtime secrets required.
- Deploy (Direct Upload) or Git integration both supported.

## 10. Custom domain setup requirements [PENDING approval — DNS]
- Zone `hmarttraders.uk` already active on Cloudflare.
- Attach `hmarttraders.uk` in Pages → Custom domains (this may auto-create a DNS record → needs your approval).
- SSL/TLS: Full (strict), Always Use HTTPS.
- Optional: redirect `www` → apex.

## 11. Required environment variables
`NODE_VERSION=22` (build). No app secrets. [VERIFIED]

## 12. Deployment verification
Local preview passed: `/`, `/guides/*`, `/privacy-policy` → 200; robots/sitemap/assets served. Live Cloudflare checks [PENDING deploy].

## 13. Rollback procedure
Cloudflare Pages → Deployments → Rollback. Git: `git revert <sha>`.

## 14. Google Search Console & sitemap
Verify `hmarttraders.uk` via Cloudflare DNS TXT; submit `https://hmarttraders.uk/sitemap.xml`; Bing import/verify. [PENDING — needs your GSC/Bing access]

## 15. Remaining blockers / required from you
1. **Cloudflare API token** (scoped) to create/deploy the Pages project — see checklist provided in chat.
2. **Approval for the custom-domain DNS record** (or attach it yourself in the dashboard).
3. GSC/Bing verification access (optional, for indexing).

---
*No DNS, MX, nameserver, registrar, or email changes were made.*