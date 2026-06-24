# Lumen website

Marketing + documentation site for [Lumen](https://github.com/JamesKnight0001/Lumen).
Vite + React + TypeScript + Tailwind v4. Dark themed. Deploys to Vercel.

The docs are vendored from the Lumen repo's own `docs/` markdown by
`scripts/sync-docs.mjs` (run automatically before `dev`/`build`), so the site
never drifts from the language.

## Develop

```sh
npm install
npm run dev      # syncs docs, starts Vite
```

## Build

```sh
npm run build    # -> dist/
npm run preview
```

## Deploy

Vercel: framework preset Vite, build `npm run build`, output `dist`.
`vercel.json` rewrites all routes to `index.html` for client-side routing.
