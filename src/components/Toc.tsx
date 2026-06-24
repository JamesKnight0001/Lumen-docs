import { useEffect, useState } from "react";

type Item = { id: string; text: string; level: number };

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

// On-page table of contents from the rendered body's H2/H3, with scroll-spy.
export function Toc({ source }: { source: string }) {
  const [items, setItems] = useState<Item[]>([]);
  const [active, setActive] = useState("");

  useEffect(() => {
    const out: Item[] = [];
    let inFence = false;
    for (const line of source.split("\n")) {
      if (line.startsWith("```")) inFence = !inFence;
      if (inFence) continue;
      const m = line.match(/^(#{2,3})\s+(.+)$/);
      if (m) {
        const text = m[2].replace(/`/g, "").trim();
        out.push({ id: slugify(text), text, level: m[1].length });
      }
    }
    setItems(out);
  }, [source]);

  useEffect(() => {
    if (!items.length) return;
    const obs = new IntersectionObserver(
      (es) => {
        for (const e of es) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-80px 0px -70% 0px" },
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [items]);

  if (items.length < 2) return null;
  return (
    <aside className="hidden w-56 shrink-0 xl:block">
      <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto py-2">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-fg-dim">
          On this page
        </p>
        <ul className="space-y-1 border-l border-border-soft text-sm">
          {items.map((i) => (
            <li key={i.id}>
              <a
                href={`#${i.id}`}
                className={`-ml-px block border-l-2 py-1 transition ${
                  i.level === 3 ? "pl-6" : "pl-3"
                } ${
                  active === i.id
                    ? "border-brand text-brand"
                    : "border-transparent text-fg-dim hover:text-fg"
                }`}
              >
                {i.text}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
