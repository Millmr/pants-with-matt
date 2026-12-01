# Pants with Matt

A React + TypeScript + Vite app dedicated to folding pants. Seven folds —
for the drawer, the closet, the suitcase and the shelf — each drawn step by
step with SVG illustrations, led by Matt's Way (the department-store
table fold), plus a "pairs folded" tally kept in your browser.

No backend: it's a static site, so it deploys to Render as a Static Site.

## Run it locally (Docker)

```bash
docker compose up
```

Open http://localhost:5174 (5174, so it can run next to slow-pitch-frontend
on 5173). The first start runs `npm install`, which creates
`package-lock.json` — commit it.

### Without Docker

Needs Node 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Type-check or build:

```bash
npm run typecheck
npm run build
```

## Deploying to Render (static site)

**Option A — Blueprint (uses `render.yaml`):** New → Blueprint, connect
this repo, apply. Render creates the `pants-with-matt` static site with the
build command, publish directory and rewrite rule already set.

**Option B — by hand,** same as slow-pitch-frontend:

- **New → Static Site**, connect this repo
- **Build command:** `npm install && npm run build`
- **Publish directory:** `dist`
- **Redirects/Rewrites:** add a rewrite from `/*` to `/index.html` so links
  like `/fold/ranger-roll` work on refresh

No environment variables needed.

## Structure

```
src/
  components/   PantsIllustration (every pose + fold arrows as SVG), Layout
  data/         methods.ts — the folds, their steps and tips
  lib/          foldLog.ts — the "pairs folded" tally in localStorage
  pages/        Home, Guide (step-by-step), NotFound
```

| Route | Page |
|---|---|
| `/` | All folds, filter by where the pants are going, ground rules |
| `/fold/:methodId` | Step-by-step guide (`?step=3` jumps to a step; ← → keys work) |

### Adding a fold

Add an entry to `METHODS` in `src/data/methods.ts`. Each step picks a
`shape` (how the pants look) and an optional `arrow` (what your hands do
next) from the lists at the top of `src/components/PantsIllustration.tsx`.
The shared opening steps (`layFlat`, `legOverLeg`, `tuckCrotch`) are there to
reuse.
