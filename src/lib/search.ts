import { docMetas, docBody } from "./docs";

export type Hit = { slug: string; title: string; heading?: string; hash?: string };

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

// Build a flat list of pages + their H2/H3 headings for fuzzy search.
const entries: Hit[] = (() => {
  const out: Hit[] = [];
  for (const { slug, title } of docMetas) {
    out.push({ slug, title });
    const body = docBody(slug) ?? "";
    let inFence = false;
    for (const line of body.split("\n")) {
      if (line.startsWith("```")) inFence = !inFence;
      if (inFence) continue;
      const m = line.match(/^(#{2,3})\s+(.+)$/);
      if (m) {
        const heading = m[2].replace(/`/g, "").trim();
        out.push({ slug, title, heading, hash: slugify(heading) });
      }
    }
  }
  return out;
})();

export function search(q: string): Hit[] {
  const query = q.trim().toLowerCase();
  if (!query) return [];
  const terms = query.split(/\s+/);
  const scored: { hit: Hit; score: number }[] = [];
  for (const hit of entries) {
    const hay = `${hit.title} ${hit.heading ?? ""} ${hit.slug}`.toLowerCase();
    let score = !hit.heading && hit.slug === query ? 5 : 0;
    for (const t of terms) {
      const at = hay.indexOf(t);
      if (at < 0) {
        score = -1;
        break;
      }
      score += at === 0 ? 3 : 1;
    }
    if (score > 0) scored.push({ hit, score });
  }
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 12)
    .map((s) => s.hit);
}
