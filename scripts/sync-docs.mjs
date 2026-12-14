// Vendor Lumen's own docs markdown into src/content so the site never drifts
// and Vercel builds without the sibling repo. Synced files are committed.
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { dirname, join, posix } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");
const docs = join(root, "..", "Lumen", "docs");
const out = join(root, "src", "content", "docs");

// slug -> source md, relative to Lumen/docs. Order = sidebar order.
const pages = [
  ["start", "README.md"],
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
  ["writing-lumen", "ai/WRITING_LUMEN.md"],
  ["compiler", "ai/COMPILER.md"],
  ["verification", "ai/VERIFICATION.md"],
];

const slugByPath = new Map(pages.map(([slug, file]) => [file, slug]));
const repository = "https://github.com/JamesKnight0001/Lumen";

// Preserve fenced examples and inline code, including calls such as fs[0](n).
function fixLinks(md, source) {
  return md.replace(/^```[^\n]*\n[\s\S]*?^```[ \t]*\r?$|`[^`\n]+`|\]\(([^()\s]+)\)/gm, (whole, target) => {
    if (!target || /^(?:[a-z][\w+.-]*:|[\/#])/i.test(target)) return whole;
    const [path, hash] = target.split("#");
    const relative = posix.join(posix.dirname(source), path);
    const suffix = hash ? `#${hash}` : "";
    const slug = slugByPath.get(relative);
    if (slug) return `](/docs/${slug}${suffix})`;

    const file = join(docs, relative);
    const repoPath = posix.join("docs", relative);
    if (repoPath === ".." || repoPath.startsWith("../") || !existsSync(file)) return whole;
    const kind = statSync(file).isDirectory() ? "tree" : "blob";
    return `](${repository}/${kind}/main/${repoPath}${suffix})`;
  });
}

// First H1 -> title; drop it from the body (the page renders its own header).
function splitTitle(md, fallback) {
  const m = md.match(/^#\s+(.+)$/m);
  const title = m ? m[1].trim() : fallback;
  const body = m ? md.replace(m[0], "").trimStart() : md;
  return { title, body };
}

const indexPath = join(out, "index.json");
if (!existsSync(docs)) {
  const index = existsSync(indexPath) ? JSON.parse(readFileSync(indexPath, "utf8")) : [];
  const available = new Set(index.map(({ slug }) => slug));
  for (const [slug] of pages) {
    if (!available.has(slug) || !existsSync(join(out, `${slug}.md`))) {
      throw new Error(`Missing vendored page "${slug}". Run sync with the Lumen checkout beside Lumen_web.`);
    }
  }
  console.log(`using ${pages.length} vendored docs`);
  process.exit(0);
}

const articles = pages.map(([slug, rel]) => {
  const raw = readFileSync(join(docs, rel), "utf8");
  return { slug, ...splitTitle(fixLinks(raw, rel), slug) };
});
mkdirSync(out, { recursive: true });
for (const { slug, body } of articles) {
  writeFileSync(join(out, `${slug}.md`), body);
}
const index = articles.map(({ slug, title }) => ({ slug, title }));
writeFileSync(indexPath, JSON.stringify(index, null, 2));
const published = new Set(articles.map(({ slug }) => `${slug}.md`));
for (const file of readdirSync(out)) {
  if (file.endsWith(".md") && !published.has(file)) unlinkSync(join(out, file));
}
console.log(`synced ${index.length} docs`);
