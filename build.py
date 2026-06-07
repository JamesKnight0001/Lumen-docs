#!/usr/bin/env python3
"""build.py - generate the Lumen documentation website from the repo's markdown.

Reads docs/ + README from the Lumen repo, converts each markdown file to a
styled, navigable HTML page, and writes a static site into site/ ready for
GitHub Pages. No external dependencies: the markdown + Lumen highlighter are
hand-rolled below.
"""
import html
import json
import os
import re
import shutil

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.normpath(os.path.join(HERE, "..", "Lumen"))
DOCS = os.path.join(REPO, "docs")
OUT = os.path.join(HERE, "site")

SITE_TITLE = "Lumen"
TAGLINE = "A small, fast language with Python-like syntax that compiles to native x86-64."
GITHUB = "https://github.com/JamesKnight0001/Lumen"

# ---------------------------------------------------------------------------
# Navigation: (section label, [(title, source-md-relative-to-docs, out-slug)])
# Order mirrors the docs' own README index.
# ---------------------------------------------------------------------------
NAV = [
    ("Get started", [
        ("Introduction", None, "index"),          # custom landing, built separately
        ("Overview", "lumen/overview.md", "overview"),
        ("Running & building", "lumen/running.md", "running"),
    ]),
    ("Language guide", [
        ("The two backends", "lumen/two-backends.md", "two-backends"),
        ("Memory model", "lumen/memory.md", "memory"),
        ("Performance", "lumen/performance.md", "performance"),
        ("C FFI", "lumen/ffi.md", "ffi"),
        ("Limitations", "lumen/limitations.md", "limitations"),
    ]),
    ("Syntax reference", [
        ("Basics", "syntax/basics.md", "basics"),
        ("Values & types", "syntax/values.md", "values"),
        ("Variables", "syntax/variables.md", "variables"),
        ("Control flow", "syntax/control-flow.md", "control-flow"),
        ("Functions", "syntax/functions.md", "functions"),
        ("Errors", "syntax/errors.md", "errors"),
        ("Strings", "syntax/strings.md", "strings"),
        ("Lists", "syntax/lists.md", "lists"),
        ("Maps", "syntax/maps.md", "maps"),
        ("Structs", "syntax/structs.md", "structs"),
        ("Imports", "syntax/imports.md", "imports"),
        ("Standard library", "syntax/stdlib.md", "stdlib"),
    ]),
]

# slug -> output filename
def page_file(slug):
    return "index.html" if slug == "index" else f"{slug}.html"

# Map a docs-relative .md link target to the right output page slug.
MD_TO_SLUG = {}
for _sec, items in NAV:
    for _title, src, slug in items:
        if src:
            MD_TO_SLUG[src] = slug
            MD_TO_SLUG[os.path.basename(src)] = slug

# Flat ordered page list (for prev/next) + slug -> section label map.
FLAT = []
SECTION_OF = {}
for _sec, items in NAV:
    for _title, _src, _slug in items:
        FLAT.append((_title, _slug))
        SECTION_OF[_slug] = _sec

# ---------------------------------------------------------------------------
# Lumen syntax highlighter (token-based, good enough for doc snippets).
# ---------------------------------------------------------------------------
KEYWORDS = {
    "fn", "let", "mut", "return", "if", "elif", "else", "while", "for", "in",
    "break", "continue", "match", "case", "struct", "enum", "trait", "impl",
    "import", "from", "as", "export", "extern", "dynamic", "weak", "and", "or",
    "not", "true", "false", "nil", "self", "raise", "try", "catch", "do", "end",
    "with",
}
BUILTINS = {
    "print", "len", "str", "int", "float", "type", "input", "range", "sum",
    "min", "max", "abs", "ord", "chr", "is_digit", "is_alpha", "is_space",
    "assert", "drop", "math", "os", "rand", "time", "json", "net", "cffi",
}

def highlight_lumen(code):
    out = []
    i, n = 0, len(code)
    while i < n:
        c = code[i]
        # block comment #[ ... ]# (may span lines)
        if c == "#" and i + 1 < n and code[i + 1] == "[":
            j = code.find("]#", i + 2)
            j = n if j == -1 else j + 2
            out.append(f'<span class="c">{html.escape(code[i:j])}</span>')
            i = j
            continue
        # line comment
        if c == "#":
            j = code.find("\n", i)
            j = n if j == -1 else j
            out.append(f'<span class="c">{html.escape(code[i:j])}</span>')
            i = j
            continue
        # strings (", ', f"...)
        if c in '"\'' or (c in "fF" and i + 1 < n and code[i+1] in '"\''):
            start = i
            if c in "fF":
                i += 1
            q = code[i]
            i += 1
            while i < n and code[i] != q:
                if code[i] == "\\":
                    i += 1
                i += 1
            i += 1 if i < n else 0
            out.append(f'<span class="s">{html.escape(code[start:i])}</span>')
            continue
        # numbers
        if c.isdigit():
            j = i
            while j < n and (code[j].isdigit() or code[j] in ".eE_"):
                j += 1
            out.append(f'<span class="n">{html.escape(code[i:j])}</span>')
            i = j
            continue
        # identifiers / keywords
        if c.isalpha() or c == "_":
            j = i
            while j < n and (code[j].isalnum() or code[j] == "_"):
                j += 1
            word = code[i:j]
            esc = html.escape(word)
            if word in KEYWORDS:
                out.append(f'<span class="k">{esc}</span>')
            elif word in BUILTINS:
                out.append(f'<span class="b">{esc}</span>')
            else:
                out.append(esc)
            i = j
            continue
        out.append(html.escape(c))
        i += 1
    return "".join(out)

# ---------------------------------------------------------------------------
# Minimal markdown -> HTML.
# ---------------------------------------------------------------------------
def inline(text):
    # escape first, then re-introduce our markup
    text = html.escape(text)
    # inline code
    text = re.sub(r"`([^`]+)`", lambda m: f"<code>{m.group(1)}</code>", text)
    # bold
    text = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", text)
    # italic (single * not adjacent to another *)
    text = re.sub(r"(?<!\*)\*([^*\n]+)\*(?!\*)", r"<em>\1</em>", text)
    # links [text](url)
    def link(m):
        label, url = m.group(1), m.group(2)
        # rewrite .md links to site pages
        bare = url.split("#")[0]
        anchor = ("#" + url.split("#")[1]) if "#" in url else ""
        key = bare.lstrip("./")
        key = key.replace("../", "")
        if key in MD_TO_SLUG:
            url = page_file(MD_TO_SLUG[key]) + anchor
        elif bare.endswith(".md"):
            # unknown md link -> drop to homepage section
            url = "index.html" + anchor
        ext = ' target="_blank" rel="noopener"' if url.startswith("http") else ""
        return f'<a href="{url}"{ext}>{label}</a>'
    text = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", link, text)
    return text

def slugify(s):
    s = re.sub(r"<[^>]+>", "", s)
    s = re.sub(r"[^\w\s-]", "", s).strip().lower()
    return re.sub(r"[\s]+", "-", s)

# Plain-text excerpt of a markdown page for the search index: strip code fences,
# markup, and headings down to prose, then cap the length.
def _search_text(md):
    md = re.sub(r"```.*?```", " ", md, flags=re.S)
    md = re.sub(r"`[^`]*`", " ", md)
    md = re.sub(r"[#>*_|\-\[\]()]", " ", md)
    md = re.sub(r"https?://\S+", " ", md)
    md = re.sub(r"\s+", " ", md).strip()
    return md[:600]

def md_to_html(md):
    lines = md.split("\n")
    out = []
    toc = []
    i, n = 0, len(lines)
    while i < n:
        line = lines[i]
        # fenced code block
        m = re.match(r"^```(\w*)\s*$", line)
        if m:
            lang = m.group(1)
            i += 1
            buf = []
            while i < n and not re.match(r"^```\s*$", lines[i]):
                buf.append(lines[i])
                i += 1
            i += 1  # skip closing fence
            code = "\n".join(buf)
            if lang in ("lumen", "lm", ""):
                body = highlight_lumen(code)
            else:
                body = html.escape(code)
            label = {"lm": "lumen", "lumen": "lumen", "sh": "shell",
                     "bash": "shell", "console": "shell"}.get(lang, lang)
            attr = f' data-lang="{html.escape(label)}"' if label else ""
            out.append(f'<div class="codewrap"{attr}><pre class="code"><code>{body}</code></pre></div>')
            continue
        # headings
        m = re.match(r"^(#{1,6})\s+(.*)$", line)
        if m:
            level = len(m.group(1))
            txt = inline(m.group(2).strip())
            sid = slugify(m.group(2))
            if level == 1:
                out.append(f'<h1 id="{sid}">{txt}</h1>')
            else:
                if level == 2:
                    toc.append((sid, re.sub(r"<[^>]+>", "", txt)))
                out.append(f'<h{level} id="{sid}">{txt}'
                           f'<a class="anchor" href="#{sid}" aria-label="link">#</a></h{level}>')
            i += 1
            continue
        # tables
        if "|" in line and i + 1 < n and re.match(r"^\s*\|?[\s:|-]+\|?\s*$", lines[i+1]) and "-" in lines[i+1]:
            header = [c.strip() for c in line.strip().strip("|").split("|")]
            i += 2
            rows = []
            while i < n and "|" in lines[i] and lines[i].strip():
                rows.append([c.strip() for c in lines[i].strip().strip("|").split("|")])
                i += 1
            th = "".join(f"<th>{inline(c)}</th>" for c in header)
            trs = []
            for r in rows:
                tds = "".join(f"<td>{inline(c)}</td>" for c in r)
                trs.append(f"<tr>{tds}</tr>")
            out.append(f'<div class="table-wrap"><table><thead><tr>{th}</tr></thead>'
                       f'<tbody>{"".join(trs)}</tbody></table></div>')
            continue
        # blockquote
        if line.startswith(">"):
            buf = []
            while i < n and lines[i].startswith(">"):
                buf.append(lines[i].lstrip(">").strip())
                i += 1
            out.append(f"<blockquote>{inline(' '.join(buf))}</blockquote>")
            continue
        # lists (unordered / ordered)
        if re.match(r"^\s*[-*]\s+", line) or re.match(r"^\s*\d+\.\s+", line):
            ordered = bool(re.match(r"^\s*\d+\.\s+", line))
            tag = "ol" if ordered else "ul"
            buf = []
            while i < n and (re.match(r"^\s*[-*]\s+", lines[i]) or re.match(r"^\s*\d+\.\s+", lines[i])):
                item = re.sub(r"^\s*(?:[-*]|\d+\.)\s+", "", lines[i])
                buf.append(f"<li>{inline(item)}</li>")
                i += 1
            out.append(f"<{tag}>{''.join(buf)}</{tag}>")
            continue
        # blank
        if not line.strip():
            i += 1
            continue
        # paragraph (gather until blank/structural)
        buf = [line]
        i += 1
        while i < n and lines[i].strip() and not re.match(r"^(#{1,6}\s|```|>|\s*[-*]\s|\s*\d+\.\s)", lines[i]) and "|" not in lines[i]:
            buf.append(lines[i])
            i += 1
        out.append(f"<p>{inline(' '.join(buf))}</p>")
    return "\n".join(out), toc

# ---------------------------------------------------------------------------
# Page shell.
# ---------------------------------------------------------------------------
def render_nav(active_slug):
    parts = []
    for section, items in NAV:
        parts.append(f'<div class="nav-section">{section}</div>')
        parts.append("<ul>")
        for title, _src, slug in items:
            cls = ' class="active"' if slug == active_slug else ""
            parts.append(f'<li><a href="{page_file(slug)}"{cls}>{title}</a></li>')
        parts.append("</ul>")
    return "\n".join(parts)

def page(active_slug, title, body, toc=None):
    toc_html = ""
    if toc:
        items = "".join(f'<li><a href="#{sid}">{txt}</a></li>' for sid, txt in toc)
        toc_html = f'<aside class="toc"><div class="toc-title">On this page</div><ul>{items}</ul></aside>'

    # breadcrumb + prev/next pager (skip on the landing page)
    crumb_html = ""
    pager_html = ""
    if active_slug != "index":
        section = SECTION_OF.get(active_slug, "")
        crumb_html = (
            '<nav class="crumbs">'
            '<a href="index.html">Home</a><span>/</span>'
            f'<span>{html.escape(section)}</span><span>/</span>'
            f'<span class="cur">{html.escape(title)}</span></nav>'
        )
        slugs = [s for _t, s in FLAT]
        idx = slugs.index(active_slug) if active_slug in slugs else -1
        prev_a = next_a = ""
        if idx > 0:
            pt, ps = FLAT[idx - 1]
            prev_a = (f'<a class="pager-link prev" href="{page_file(ps)}">'
                      f'<span class="pl">Previous</span>'
                      f'<span class="pt">{html.escape(pt)}</span></a>')
        else:
            prev_a = "<span></span>"
        if 0 <= idx < len(FLAT) - 1:
            nt, ns = FLAT[idx + 1]
            next_a = (f'<a class="pager-link next" href="{page_file(ns)}">'
                      f'<span class="pl">Next</span>'
                      f'<span class="pt">{html.escape(nt)}</span></a>')
        else:
            next_a = "<span></span>"
        pager_html = f'<nav class="pager">{prev_a}{next_a}</nav>'

    full_title = f"{title} - {SITE_TITLE}" if title != SITE_TITLE else f"{SITE_TITLE} - docs"
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(full_title)}</title>
<meta name="description" content="{html.escape(TAGLINE)}">
<link rel="icon" type="image/png" href="icon.png">
<link rel="shortcut icon" href="icon.ico">
<link rel="apple-touch-icon" href="icon.png">
<script>document.documentElement.className='js';</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css">
</head>
<body>
<header class="topbar">
  <a class="brand" href="index.html"><img class="logo" src="icon.png" alt="" width="34" height="34"> Lumen</a>
  <button id="search-btn" class="search-trigger" aria-label="Search">
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
    <span>Search docs</span><kbd>&#8984;K</kbd>
  </button>
  <button id="menu-btn" aria-label="Toggle menu">&#9776;</button>
  <nav class="topnav">
    <a href="overview.html">Docs</a>
    <a href="stdlib.html">Stdlib</a>
    <a href="https://github.com/JamesKnight0001/Lumen_installer/releases/latest" target="_blank" rel="noopener">Download</a>
    <a class="gh" href="{GITHUB}" target="_blank" rel="noopener"><svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z"/></svg> GitHub</a>
  </nav>
</header>
<div class="layout">
  <nav class="sidebar" id="sidebar">{render_nav(active_slug)}</nav>
  <main class="content">
    <article class="doc">{crumb_html}{body}{pager_html}</article>
  </main>
  {toc_html}
</div>
<footer class="footer">
  <span>Lumen - MIT licensed.</span>
  <a href="{GITHUB}" target="_blank" rel="noopener">JamesKnight0001/Lumen</a>
</footer>
<div id="search-overlay" hidden>
  <div class="search-box" role="dialog" aria-modal="true" aria-label="Search docs">
    <div class="search-head">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
      <input id="search-input" type="text" placeholder="Search the docs&#8230;" autocomplete="off" spellcheck="false">
      <kbd>Esc</kbd>
    </div>
    <ul id="search-results"></ul>
    <div class="search-empty" id="search-empty" hidden>No matches.</div>
  </div>
</div>
<script src="search-index.js"></script>
<script src="app.js"></script>
</body>
</html>
"""

# ---------------------------------------------------------------------------
# Build.
# ---------------------------------------------------------------------------
def build():
    os.makedirs(OUT, exist_ok=True)
    # clear old generated files in place (avoids locks on the dir itself, e.g. a
    # running http.server or OneDrive holding a handle)
    for name in os.listdir(OUT):
        p = os.path.join(OUT, name)
        try:
            if os.path.isfile(p):
                os.remove(p)
        except OSError:
            pass

    # write static assets
    with open(os.path.join(OUT, "style.css"), "w", encoding="utf-8") as f:
        f.write(CSS)
    with open(os.path.join(OUT, "app.js"), "w", encoding="utf-8") as f:
        f.write(JS)
    # GitHub Pages: don't run Jekyll
    open(os.path.join(OUT, ".nojekyll"), "w").close()

    # copy the project icon (favicon + nav logo) from the Lumen repo's assets
    assets_src = os.path.join(REPO, "assets")
    for fn in ("icon.png", "icon.ico"):
        src = os.path.join(assets_src, fn)
        if os.path.exists(src):
            shutil.copy2(src, os.path.join(OUT, fn))

    built = []
    index = []
    for section, items in NAV:
        for title, src, slug in items:
            if slug == "index":
                html_doc = page("index", SITE_TITLE, LANDING, toc=None)
                index.append({"t": "Introduction", "s": section,
                              "u": page_file(slug), "x": TAGLINE})
            else:
                path = os.path.join(DOCS, src)
                md = open(path, encoding="utf-8").read()
                body, toc = md_to_html(md)
                html_doc = page(slug, title, body, toc)
                index.append({"t": title, "s": section, "u": page_file(slug),
                              "x": _search_text(md), "h": toc})
            with open(os.path.join(OUT, page_file(slug)), "w", encoding="utf-8") as f:
                f.write(html_doc)
            built.append(page_file(slug))

    # search index consumed by app.js (assigned to a global to dodge CORS on file://)
    with open(os.path.join(OUT, "search-index.js"), "w", encoding="utf-8") as f:
        f.write("window.SEARCH_INDEX=" + json.dumps(index, ensure_ascii=False) + ";")

    print(f"built {len(built)} pages into {OUT}")
    for b in built:
        print("  ", b)

# CSS, JS, and LANDING are defined in separate files and injected at build time.
from assets_css import CSS
from assets_js import JS
from assets_landing import LANDING

if __name__ == "__main__":
    build()
