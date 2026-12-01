# H Mart Traders Limited — GitHub + Cloudflare Deployment Guide

**Project:** H Mart Traders Limited
**Domain:** `hmarttraders.uk`
**Repository:** https://github.com/hmarttradersuk-ltd/hmarttraders.uk
**Guide status:** Initial preparation (pre-ZIP). Values marked **[VERIFIED]** were
confirmed by read-only checks. Values marked **[NEEDS CONFIRMATION]** or **[TBD AFTER ZIP]**
require the website package or your decision.

---

## 1. Repository connection details

| Item | Value | Status |
|------|-------|--------|
| Owner / repo | `hmarttradersuk-ltd/hmarttraders.uk` | [VERIFIED] |
| URL | https://github.com/hmarttradersuk-ltd/hmarttraders.uk | [VERIFIED] |
| Visibility | Public | [VERIFIED] |
| Size / contents | Empty (0 KB, no branches, no commits) | [VERIFIED] |
| Default branch | `main` | [VERIFIED] |
| Local working dir | `F:\hmarttraders.uk` | [VERIFIED] |
| Local remote | `origin` → `https://github.com/hmarttradersuk-ltd/hmarttraders.uk.git` | [VERIFIED] |
| Local repo state | `git init` on `main`, remote added, **no commits yet** | [VERIFIED] |

The repository is **genuinely empty** — there are no hidden files or commits. Nothing
needs to be preserved from the remote. The initial import will be the first commit.

## 2. Authentication status

| Capability | Status | Detail |
|------------|--------|--------|
| Read access (clone/fetch) | **PASS** | Repo is public; `git ls-remote` succeeded without auth. |
| GitHub CLI (`gh`) | Not installed | `gh` is not on PATH. |
| Git Credential Manager | Installed | `C:\Program Files\Git\ucrt64\bin\git-credential-manager.exe`; system `credential.helper=manager`. |
| Stored GitHub credentials | Present | Windows Credential Manager holds `git:https://github.com` (accounts `globecareeronline`, `easyworktoolsonline-ux`). |
| Push access to this repo | **[NEEDS CONFIRMATION]** | Cannot be verified without a write attempt (not performed). Depends on whether a stored account is a collaborator/owner of `hmarttradersuk-ltd`. |
| Browser sign-in required | **No** (for read). Possibly a one-time GCM popup for push. | Local browser Google login is unreliable and not required. |

**No PAT is required in chat.** A future push can authenticate through GCM using the
stored credentials (with an interactive approval the first time). If GCM cannot
authenticate, the fallback is a **fine-grained PAT** limited to this single repo with
`Contents: Read and write` — to be entered only via GCM's secure prompt, never pasted in chat.

## 3. Required permissions

- **Read:** none (public repo).
- **Push (later, on your authorization):** a GitHub account with **write** access to
  `hmarttradersuk-ltd/hmarttraders.uk`, authenticated via GCM (preferred) or a
  single-repo fine-grained PAT (`Contents: Read and write`).
- **Cloudflare (later):** an account with permission to create a Pages project and
  attach a custom domain. **[NEEDS CONFIRMATION]** which account / whether the domain
  is already on Cloudflare.

## 4. ZIP import procedure (to run when you provide the ZIP)

1. Place the ZIP anywhere and tell me its path.
2. I extract into `F:\hmarttraders.uk` (staging into a temp subfolder first, then
   promote the actual web root — so we never clobber config files blindly).
3. I inspect the full tree, identify the **actual production web root** (e.g. `dist/`,
   `build/`, `_site/`, or repo root for plain HTML).
4. Detect **static vs. framework** (presence of `package.json`, `next.config.*`,
   `astro.config.*`, `_config.yml`, etc.).
5. Identify **build command** and **output directory**.
6. Check asset paths / routing (relative vs absolute, SPA fallback needs).
7. Scan for **secrets** (`.env`, keys, tokens) and exclude them.
8. Compare against repo and report what will be added/changed **before** any commit.

## 5. Repository file structure (current + planned)

Current local files (preparation scaffolding, safe / non-production):

```
F:\hmarttraders.uk\
├─ .gitignore
├─ README.md
├─ robots.txt                (static default; relocate if framework)
├─ _headers                  (Cloudflare Pages; relocate to output dir if framework)
├─ _redirects                (Cloudflare Pages; relocate to output dir if framework)
├─ H-Mart-Traders-GitHub-Cloudflare-Deployment-Guide.md
└─ _migration_screens/       (ignored; local only)
```

Production files will be added from the ZIP in step 4. **[TBD AFTER ZIP]**

## 6. Build command

**[TBD AFTER ZIP]**
- If **static HTML**: no build command; output directory = web root.
- If **framework**: command (e.g. `npm run build`) and output dir detected from config.

## 7. Build output directory

**[TBD AFTER ZIP]** — one of: repo root (static), `dist/`, `build/`, `out/`, `_site/`.

## 8. GitHub push instructions (only after ZIP + your explicit approval)

```bash
# from F:\hmarttraders.uk
git add -A
git status            # review staged files
git diff --cached     # review exact changes; confirm no secrets
git commit -m "Initial production website import for hmarttraders.uk"
git push -u origin main
```

A pre-push checklist (secrets scan, correct remote, diff review) is mandatory. **No push
will occur until you authorize it.**

## 9. Cloudflare Pages setup

Recommended: **Direct Upload** first (fastest, no GitHub permission coupling), then
optionally switch to **Git integration** for auto-deploy.

- **Project name:** `hmarttraders-uk` (suggested)
- **Framework preset:** `None` (static) or detected preset **[TBD AFTER ZIP]**
- **Build command:** **[TBD AFTER ZIP]**
- **Build output directory:** **[TBD AFTER ZIP]**
- **Root directory (monorepo):** repo root
- **Environment variables:** none known yet **[TBD AFTER ZIP]**

Direct Upload via Wrangler (after ZIP, on your approval):

```bash
npx wrangler pages deploy <OUTPUT_DIR> --project-name=hmarttraders-uk
```

## 10. Custom domain setup requirements

- Domain `hmarttraders.uk` must be a **Cloudflare zone** (nameservers pointed to
  Cloudflare) before/with attaching it to Pages. This is the separate DNS migration
  (Names.co.uk → Cloudflare) — **not performed here**.
- In Pages: **Custom domains → Set up a custom domain → `hmarttraders.uk`**.
- HTTPS is automatic via Cloudflare universal SSL.
- **[NEEDS CONFIRMATION]** Cloudflare nameservers currently assigned to `hmarttraders.uk`.

## 11. Required environment variables

None identified yet. **[TBD AFTER ZIP]** — will be listed if the build needs any
(kept out of source; set in Cloudflare Pages settings or via `.dev.vars` locally, which is git-ignored).

## 12. Deployment verification

- `https://<project>.pages.dev` loads and assets resolve (no 404s).
- Custom domain `https://hmarttraders.uk` serves with valid HTTPS.
- `_headers` / `_redirects` honored (security headers present; redirects 301).
- `robots.txt` and `sitemap.xml` reachable.
- No console errors; canonical tags point to `https://hmarttraders.uk`.

## 13. Rollback procedure

- **Cloudflare Pages:** Deployments → select a previous deployment → **Rollback to this
  deployment**. Instant, no rebuild.
- **Git:** `git revert <sha>` for a tracked change, or reset the branch (only with your approval).
- **DNS:** do not change; rollback is not expected to require DNS changes.

## 14. Google Search Console & sitemap submission

1. Verify ownership of `https://hmarttraders.uk` (DNS TXT on Cloudflare, or HTML file/tag).
2. Submit `https://hmarttraders.uk/sitemap.xml` under **Sitemaps**.
3. Use **URL Inspection → Request indexing** for key pages (no instant-index guarantee).
4. **Bing Webmaster Tools:** import from GSC or verify via DNS/XML.
5. Ensure canonical production URLs are used (preview `.pages.dev` URLs must not be canonical).

## 15. Remaining blockers / information required from you

1. **The production website ZIP** (to import, detect build, and finalize config).
2. **Push authorization** (explicit) once the ZIP is validated.
3. **Confirm GitHub write access**: which stored account (or a new fine-grained PAT via
   GCM prompt) should push to `hmarttradersuk-ltd/hmarttraders.uk`.
4. **Cloudflare access**: confirm the account/zone for `hmarttraders.uk` and whether the
   Names.co.uk → Cloudflare nameserver migration has been completed.
5. Decisions on **custom domain** (`hmarttraders.uk` vs `www`) and redirect preference.

---

*No commits, pushes, deployments, DNS, registrar, or production changes have been made.
This guide is preparation only and stops for your explicit authorization.*