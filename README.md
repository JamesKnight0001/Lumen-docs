# Lumen website

Marketing + documentation site for [Lumen](https://github.com/JamesKnight0001/Lumen).
Vite + React + TypeScript + Tailwind v4. Light and dark themes with reduced-motion support. Deploys to Vercel.

The documentation opens at `/docs/`. The sidebar and search include the user reference and the AI guides for writing Lumen, changing the compiler, and verifying behavior.

## Edit the documentation

With `Lumen/` and `Lumen_web/` checked out side by side, edit the canonical Markdown under `Lumen/docs/`. Run `npm run sync` from this website repository to regenerate `src/content/docs/`. The sync maps guide links to website routes and source-file links to the Lumen repository. [Canonical documentation](https://github.com/JamesKnight0001/Lumen/tree/main/docs)

New guide routes are listed in `scripts/sync-docs.mjs` and grouped in `src/lib/docs.ts`. The generated Markdown and page index travel with this repository so a standalone checkout can build the same documentation.

## Develop

```sh
npm ci
npm run dev
```

## Build

```sh
npm run build    # -> dist/
npm run preview
```

## Verify the site

Run `npm run typecheck` and `node scripts/check-site.mjs` to verify types, documentation search and the benchmark table. Pass the compiler path to check the homepage examples against their displayed output.

```sh
node scripts/check-site.mjs ../Lumen/compiler/target/release/lumen.exe
```

## Deploy

Vercel runs `vite build` on the vendored pages and serves `dist/`. Deep links such as `/docs/writing-lumen` use the SPA rewrite in `vercel.json`.
