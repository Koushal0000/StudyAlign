# StudyAlign

**Discover your future. Find your fit.**

StudyAlign is an independent educational demonstration project for student profile evaluation and international course matching. It currently includes a polished editorial landing page (Milestones 1 & 1.1) and a functional Course Discovery & Profile Evaluation engine (Milestones 2 & 2.1).

> **Disclaimer:** StudyAlign is an independent educational demonstration project. All course names, institutions, tuition figures, intake windows, and entry requirements are fictional and provided for illustrative purposes only.

## Tech Stack

- **React 19** with **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router DOM v7**
- **Lucide React**
- **Framer Motion v12**

## Routes

- `/` — Editorial landing page
- `/courses` — Course Discovery & Profile Evaluation workspace
  - `/courses?mode=evaluate` — Opens directly in Profile Evaluation mode
  - `/courses?course=<id>` — Highlights the selected featured course in Browse mode
- `/compare` — Placeholder page displaying preserved comparison selections (max 2 courses)
- `/counselling` — Placeholder for Mock Counselling
- `/destinations` — Placeholder for Destination Guide (accepts `#united-kingdom`, `#united-states`, `#canada`, `#australia` hash links)

## Scripts

```bash
npm install      # Install dependencies
npm run dev      # Start local development server
npm test         # Run automated unit tests (node:test)
npm run build    # Build production bundle into dist/
npm run preview  # Preview the production build locally
```

## Deploying to Vercel

This project includes a [`vercel.json`](vercel.json) configured for client-side React Router SPA rewrites so direct requests and refreshes on `/courses`, `/compare`, `/counselling`, and `/destinations` (including query parameters and hash fragments) resolve to `index.html`.

### Option 1: Vercel Dashboard (Git Import)

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Open [vercel.com/new](https://vercel.com/new) and import the repository.
3. Confirm Vercel detects:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**. No environment variables are required.

### Option 2: Vercel CLI

```bash
npm install -g vercel
vercel            # Preview deployment
vercel --prod     # Production deployment
```

## Asset Credits

All visual assets in `src/assets/` are documented in [`src/assets/IMAGE_CREDITS.md`](src/assets/IMAGE_CREDITS.md).
