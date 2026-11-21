// Vendor Lumen's own docs markdown into src/content so the site never drifts
// and Vercel builds without the sibling repo. Synced files are committed.
import { existsSync, mkdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");
const docs = join(root, "..", "Lumen", "docs");
const out = join(root, "src", "content", "docs");

// slug -> source md, relative to Lumen/docs. Order = sidebar order.
const pages = [
  ["overview", "lumen/overview.md"],
  ["running", "lumen/running.md"],
  ["two-backends", "lumen/two-backends.md"],
  ["toolchain", "lumen/toolchain.md"],
  ["performance", "lumen/performance.md"],
  ["memory", "lumen/memory.md"],
  ["ffi", "lumen/ffi.md"],
  ["dlls", "lumen/dlls.md"],
  ["drivers-and-kernels", "lumen/drivers-and-kernels.md"],
  ["diagnostics", "lumen/diagnostics.md"],
  ["limitations", "lumen/limitations.md"],
  ["basics", "syntax/basics.md"],
  ["values", "syntax/values.md"],
  ["variables", "syntax/variables.md"],
  ["control-flow", "syntax/control-flow.md"],
  ["functions", "syntax/functions.md"],
  ["strings", "syntax/strings.md"],
  ["lists", "syntax/lists.md"],
  ["maps", "syntax/maps.md"],
  ["structs", "syntax/structs.md"],
  ["systems-and-memory", "syntax/systems-and-memory.md"],
  ["errors", "syntax/errors.md"],
  ["imports", "syntax/imports.md"],
  ["stdlib", "syntax/stdlib.md"],
];

const known = new Set(pages.map(([s]) => s));

// Rewrite doc-relative links: ./foo.md, ../lumen/foo.md#a -> /docs/foo#a.
function fixLinks(md) {
  return md.replace(/\]\(([^)]+)\)/g, (whole, target) => {
    if (/^(https?:|mailto:|#)/.test(target)) return whole;
    const [path, hash] = target.split("#");
    const base = path.replace(/^.*\//, "").replace(/\.md$/, "");
    if (!base) return hash ? `](#${hash})` : whole;
    if (!known.has(base)) return whole;
    return `](/docs/${base}${hash ? "#" + hash : ""})`;
  });
}

// First H1 -> title; drop it from the body (the page renders its own header).
function splitTitle(md, fallback) {
  const m = md.match(/^#\s+(.+)$/m);
  const title = m ? m[1].trim() : fallback;
  const body = m ? md.replace(m[0], "").trimStart() : md;
  return { title, body };
}

if (existsSync(out)) rmSync(out, { recursive: true });
mkdirSync(out, { recursive: true });

const index = [];
for (const [slug, rel] of pages) {
  const src = join(docs, rel);
  if (!existsSync(src)) {
    console.warn("missing doc:", rel);
    continue;
  }
  const raw = readFileSync(src, "utf8");
  const { title, body } = splitTitle(fixLinks(raw), slug);
  writeFileSync(join(out, `${slug}.md`), body);
  index.push({ slug, title });
}

writeFileSync(join(out, "index.json"), JSON.stringify(index, null, 2));
console.log(`synced ${index.length} docs`);
