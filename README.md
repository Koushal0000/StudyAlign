# StudyAlign

**Discover your future. Find your fit.**

StudyAlign is an independent educational demonstration project for student profile evaluation, international course discovery, side-by-side comparison, mock counselling preparation, and destination guidance. Built with React 19, Vite 6, Tailwind CSS v4, React Router DOM v7, Lucide React, and Framer Motion v12 — with no backend, database, authentication, or external API dependencies.

> **Disclaimer:** StudyAlign is an independent educational demonstration project. All course names, institutions, tuition figures, intake windows, and entry requirements are fictional and provided for illustrative purposes only.

## Features

- **Editorial Landing Page (`/`)** — Warm Ivory, Royal Indigo, Deep Aubergine, Soft Lavender, Warm Sand, and Champagne Gold design system with Plus Jakarta Sans + Manrope typography, bespoke local campus photography, a compact 3-step visual journey, featured courses, staggered destination gallery, and direct **Try Sample Comparison** launch.
- **Course Discovery & Profile Evaluation (`/courses`)** — 12 fictional courses across the UK, US, Canada, and Australia with normalized USD full-course tuition, missing-value handling (`Not listed`), live search, faceted filters, deterministic rule-based academic evaluation, interactive **Recommendation Category Filtering** (`All courses`, `Strong Fit`, `Potential Fit`, `Limited Fit`) linked to clickable summary tiles, dirty-profile invalidation, and a persistent in-memory comparison tray (max 2 courses).
  - `/courses?mode=evaluate` — Opens directly in Profile Evaluation mode.
  - `/courses?course=<id>` — Scrolls to and highlights a featured course.
  - `/courses?country=<slug>` — Synchronizes the destination filter (`united-kingdom`, `united-states`, `canada`, `australia`).
- **Interactive Course Comparison (`/compare`)** — Independent Course A / Course B selectors synchronized with `CompareContext`, **one-click Load Sample Comparison** (`SA-01` vs. `SA-02`), Swap/Reset/Remove actions, duplicate prevention, zero-based CSS horizontal comparison bars for normalized full-course tuition and duration (never treating missing tuition as `$0`), a 15-row semantic matrix with **Differences only** filtering, and validated `/counselling?course=<id>` handoff.
  - `/compare?sample=true` — Loads the validated sample comparison (`SA-01` & `SA-02`) directly without overwriting selections on normal `/compare` navigation.
- **Mock Counselling (`/counselling`)** — Validated `?course=<id>` preselection, sticky Warm Sand course summary, accessible fictional-only enquiry form (`Load sample enquiry`, `Reset`, live 500-char limit, `role="alert"` inline validation with automatic focus move), and an in-memory confirmation state that transmits or stores nothing.
- **Destination Guide (`/destinations`)** — Indicative academic overviews for `#united-kingdom`, `#united-states`, `#canada`, and `#australia`, dynamically computed catalogue course counts, working `/courses?country=<slug>` links, and official public education portal references (Study UK, EducationUSA, EduCanada, Study Australia).

## Tech Stack

- **React 19** with **Vite 6** (route-level code splitting via `React.lazy` & `Suspense`)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router DOM v7**
- **Lucide React**
- **Framer Motion v12** (restrained transitions with `prefers-reduced-motion` support and zero `opacity: 0` blank-section traps)

## Scripts

```bash
npm install      # Install dependencies
npm run dev      # Start local development server
npm test         # Run automated unit tests (node:test)
npm run build    # Build production bundle into dist/
npm run preview  # Preview the production build locally
```

## Deploying to Vercel

This project includes [`vercel.json`](vercel.json) configured for client-side React Router SPA rewrites so direct requests and refreshes on `/courses`, `/compare`, `/counselling`, and `/destinations` (including query parameters and hash fragments) resolve cleanly to `index.html`.

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import it in [vercel.com/new](https://vercel.com/new) (Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`).
3. Deploy — no environment variables are required.

## Asset Credits

All visual assets in `src/assets/` are documented in [`src/assets/IMAGE_CREDITS.md`](src/assets/IMAGE_CREDITS.md).
