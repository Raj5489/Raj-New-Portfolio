# Raj Vankar — Living 3D Scroll Portfolio

A full-screen, scroll-driven 3D portfolio for **Raj Dhirubhai Vankar** (QA Engineer /
Software Tester). Built with **Vite + React + TypeScript (strict)**, **Tailwind CSS v4**,
**Lenis** smooth scroll, and (in later phases) **Three.js / react-three-fiber**.

> **Status — Phase 7 (Tests & Launch):** testing is in place — **Vitest** (17 unit tests:
> validators, data integrity, FAQ matcher) and **Playwright** (6 e2e smoke tests: load,
> nav, dots, form validation, form success, Ask Raj). A GitHub Actions workflow runs lint →
> typecheck → Vitest → build → Playwright and deploys to GitHub Pages only when all pass.
> `TEST_PLAN.md` documents scope/cases. The site is ready for the custom domain + DNS steps
> below.

---

## Quick start

```bash
npm install          # install dependencies
npm run dev          # start dev server (Vite)
```

Open the local URL Vite prints (usually `http://localhost:5173`).

### Other commands

| Command | Purpose |
|---|---|
| `npm run typecheck` | TypeScript strict type check (project references) |
| `npm run lint` | ESLint (flat config, typescript-eslint, no `any`) |
| `npm run build` | Type-check then build a static site into `dist/` |
| `npm run preview` | Serve the built `dist/` locally |

---

## Tech & versions (resolved)

| Package | Version |
|---|---|
| vite | 8.4.0 |
| react / react-dom | 19.3.1 |
| typescript | 6.0.3 |
| tailwindcss | 4.3.5 |
| lenis | 1.3.29 |
| zustand | 5.1.0 |
| @fontsource/space-grotesk, @fontsource/inter | 5.3.0 |
| @vitejs/plugin-react | 6.3.0 |
| eslint | 10.16.0 |

---

## Folder structure (Phase 1)

```
src/
  data/             portfolio.ts (single source of truth), sections.config.ts, faq.ts
  lib/              validators.ts, lenis.ts (smooth-scroll singleton)
  hooks/            useMediaQuery, useReducedMotion, useScrollProgress,
                    useSmoothScroll, useActiveSection
  store/            useUIStore.ts (Zustand: active section, quality, motion)
  components/
    ui/             Button, Card, Badge, SectionHeading, StatCounter, Navbar,
                    QualityToggle, Loader, ScrollProgress, SectionDots
    sections/       Hero, About, QAMindset, Skills, Experience, Projects,
                    Toolbox, Credentials, Contact, Footer
    projects/       ProjectCard, ProjectModal
    contact/        ContactForm
  App.tsx, main.tsx, index.css, vite-env.d.ts
public/             favicon.svg, robots.txt, sitemap.xml, CNAME (empty until domain set)
```

**Content:** everything is driven by `src/data/portfolio.ts` — update it once and the
whole site updates.

---

## Environment variables

For local development, create `.env.local` in the project root:

| Variable | Purpose |
|---|---|
| `VITE_FORM_ENDPOINT` | Optional Web3Forms endpoint override; defaults to `https://api.web3forms.com/submit`. |
| `VITE_WEB3FORMS_ACCESS_KEY` | Web3Forms browser access key required for contact form delivery. |
| `VITE_CONTACT_EMAIL` | Reply-to email for the form provider (optional). |

The Web3Forms access key is included in the browser bundle by design. Use only its
browser-facing access key, never a private/admin credential. Do not commit `.env.local`.

---

## Custom domain / deployment

The CI pipeline (`.github/workflows/deploy.yml`) builds, tests, and deploys to GitHub
Pages on push to `main`. To go live on your own domain:

1. Create a GitHub repo (`main` branch) and push this project. In **Settings → Pages →
   Source**, select **GitHub Actions**.
2. The workflow runs `npm ci → lint → typecheck → Vitest → build → Playwright`, and only
   then uploads `dist/` and calls `actions/deploy-pages`.
3. Put your domain on one line in `public/CNAME` (kept across deploys). Vite `base` is `/`.
4. In Settings → Pages, enter the domain and tick **Enforce HTTPS** once the certificate
   issues. Verify the domain in your GitHub account Pages settings (prevents takeover).
5. DNS at your registrar:
   - **apex** → four `A` records: `185.199.108.153`, `185.199.109.153`,
     `185.199.110.153`, `185.199.111.153` (optionally the matching `AAAA` records).
   - **www** → a `CNAME` to `<username>.github.io`.
   - Propagation can take up to 24h. Verify against GitHub's current "Managing a custom
     domain" docs before applying.
6. Optional: put Cloudflare (free) in front for CDN caching. GitHub Pages limits: ~1 GB
   soft, files < 100 MB, ~100 GB/month bandwidth.

**Form delivery before launch:** add `VITE_WEB3FORMS_ACCESS_KEY` under **Settings →
Secrets and variables → Actions**. The deployment workflow injects it at build time.
The form shows success only when Web3Forms reports that the submission was accepted.

---

## What you still need to supply (later phases)

- **Models** — glTF/GLB files for the 3D world (hero robot, laptop, bug, magnifier,
  checklist, shield, rocket, phone, server rack, database, git nodes, trophy, grad cap,
  globe, camera, paper plane, desk scene…). Or I'll use procedural fallbacks until you add them.
- **Form key** — Web3Forms browser access key for `VITE_WEB3FORMS_ACCESS_KEY`.
- **Project screenshots** — for the 3D project carousel / cards (optional for now).
- **Resume PDF** — `public/resume/Raj_Vankar_Resume.pdf`.
- **Custom domain** — for the `CNAME` and DNS records.
