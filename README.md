## info
This shit is AI generated, im too lazy to make a docs site.

# Lumen documentation website

A static documentation site for [Lumen](https://github.com/JamesKnight0001/Lumen),
generated from the language's own `docs/` markdown so the site never drifts from
the source.

## How it works

`build.py` reads the markdown in `../Lumen/docs/`, converts each page to styled
HTML (with a hand-rolled Lumen syntax highlighter), and writes a complete static
site into `site/`. No external dependencies, just Python 3.

- `build.py` - the generator (markdown -> HTML, navigation, page shell)
- `assets_css.py` - the theme (dark, responsive, sidebar + on-page TOC)
- `assets_js.py` - mobile menu toggle and scroll-spy for the TOC
- `assets_landing.py` - the custom landing-page HTML
- `site/` - the generated output (this is what gets published)

## Build

```sh
cd Lumen_web
python build.py
```

Then open `site/index.html`, or serve it:

```sh
cd site
python -m http.server 8000
# http://localhost:8000
```

## Publish to GitHub Pages

The `site/` folder is self-contained and includes a `.nojekyll` marker so GitHub
serves the files as-is.

**Option A - publish the `site/` folder from this repo:**

1. Push `Lumen_web` to a GitHub repo.
2. Settings -> Pages -> Build and deployment -> Source: "Deploy from a branch".
3. Branch: `main`, folder: `/site` (you may need the `/docs` convention instead;
   if so, rename `site` to `docs`, or use a Pages action).

**Option B - publish to a `gh-pages` branch:**

```sh
python build.py
cd site
git init -b gh-pages
git add -A
git commit -m "Deploy Lumen docs site"
git remote add origin https://github.com/JamesKnight0001/<pages-repo>.git
git push -f origin gh-pages
```

Then set Pages source to the `gh-pages` branch (root).

**Option C - GitHub Actions** (regenerates on every push): add a workflow that
runs `python build.py` and uploads `site/` with `actions/upload-pages-artifact`.

## Updating

The site is generated, so to update content you edit the docs in the Lumen repo
(`../Lumen/docs/`) and re-run `python build.py`. To change layout or theme, edit
`assets_css.py` / `build.py` and rebuild.
