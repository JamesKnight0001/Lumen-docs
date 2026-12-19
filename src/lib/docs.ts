import index from "../content/docs/index.json";

// Eagerly bundle every synced doc as raw text. Keyed by slug.
const files = import.meta.glob("../content/docs/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

export type DocMeta = { slug: string; title: string };

export const docMetas: DocMeta[] = index.map(({ slug, title }) => ({ slug, title: title.replace(/`/g, "") }));

export function docBody(slug: string): string | null {
  const key = `../content/docs/${slug}.md`;
  return files[key]?.replace(/\r\n/g, "\n") ?? null;
}

// Sidebar groups. Slugs map into docMetas for the live title.
export const navGroups: { label: string; slugs: string[] }[] = [
  {
    label: "Guide",
    slugs: [
      "start",
      "overview",
      "running",
      "two-backends",
      "toolchain",
      "performance",
      "memory",
      "ffi",
      "dlls",
      "drivers-and-kernels",
      "diagnostics",
      "limitations",
    ],
  },
  {
    label: "Language",
    slugs: [
      "basics",
      "values",
      "variables",
      "control-flow",
      "functions",
      "strings",
      "lists",
      "maps",
      "structs",
      "systems-and-memory",
      "errors",
      "imports",
      "stdlib",
    ],
  },
  {
    label: "AI guides",
    slugs: ["writing-lumen", "compiler", "verification"],
  },
];

export function titleOf(slug: string): string {
  return docMetas.find((d) => d.slug === slug)?.title ?? slug;
}

// Sidebar group label for a slug, used in the breadcrumb.
export function groupOf(slug: string): string {
  return navGroups.find((g) => g.slugs.includes(slug))?.label ?? "Docs";
}

// Flat ordered slug list for prev/next paging.
export const orderedSlugs: string[] = navGroups.flatMap((g) => g.slugs);
