import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, FileText, Hash, CornerDownLeft, ArrowUp, ArrowDown, Sparkles } from "lucide-react";
import { search, type Hit } from "../lib/search";
import { titleOf } from "../lib/docs";

// Shown before the reader types anything.
const QUICK: Hit[] = ["start", "basics", "functions", "structs", "stdlib", "running", "ffi", "performance"].map(
  (slug) => ({ slug, title: titleOf(slug) }),
);

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const nav = useNavigate();
  const list = useRef<HTMLDivElement>(null);
  const hits = useMemo(() => (q.trim() ? search(q) : QUICK), [q]);

  useEffect(() => setSel(0), [q]);
  useEffect(() => {
    if (!open) setQ("");
  }, [open]);

  // Keep the selected row visible while arrowing through results.
  useEffect(() => {
    list.current?.querySelector<HTMLElement>(`[data-i="${sel}"]`)?.scrollIntoView({ block: "nearest" });
  }, [sel]);

  function go(i: number) {
    const h = hits[i];
    if (!h) return;
    nav(`/docs/${h.slug}${h.hash ? "#" + h.hash : ""}`);
    onClose();
  }

  function onKey(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSel((s) => Math.min(s + 1, hits.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSel((s) => Math.max(s - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      go(sel);
    } else if (e.key === "Escape") {
      onClose();
    }
  }

  if (!open) return null;
  return (
    <div
      className="fade fixed inset-0 z-[70] flex items-start justify-center bg-black/55 px-4 pt-[12vh]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search documentation"
    >
      <div
        className="pop w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-surface"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search size={18} className="text-brand-ink" />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={onKey}
            placeholder="Search pages and headings…"
            className="w-full bg-transparent py-4 text-[0.95rem] text-fg-strong outline-none placeholder:text-fg-dim"
            aria-label="Search"
          />
          <button
            onClick={onClose}
            className="rounded-md bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-fg-dim hover:text-fg"
          >
            ESC
          </button>
        </div>

        <div ref={list} className="max-h-[52vh] overflow-y-auto p-2">
          {!q.trim() && (
            <p className="flex items-center gap-1.5 px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-widest text-fg-dim">
              <Sparkles size={12} /> Popular pages
            </p>
          )}
          {q.trim() && hits.length === 0 && (
            <div className="px-3 py-10 text-center">
              <p className="text-sm text-fg-muted">No results for “{q}”.</p>
              <p className="mt-1 text-xs text-fg-dim">Try a keyword like “closure”, “map” or “build”.</p>
            </div>
          )}
          {hits.map((h, i) => (
            <button
              key={`${h.slug}-${h.hash ?? "top"}-${i}`}
              data-i={i}
              onMouseMove={() => setSel(i)}
              onClick={() => go(i)}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors duration-150 ${
                i === sel ? "bg-brand text-on-brand" : "text-fg-muted"
              }`}
            >
              {h.heading ? (
                <Hash size={15} className="shrink-0 opacity-60" />
              ) : (
                <FileText size={15} className="shrink-0 opacity-80" />
              )}
              <span className="truncate font-medium">{h.heading ?? h.title}</span>
              {h.heading && <span className="ml-auto truncate text-xs opacity-60">{h.title}</span>}
              {i === sel && !h.heading && <CornerDownLeft size={14} className="ml-auto shrink-0 opacity-70" />}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 border-t border-line px-4 py-2.5 text-[11px] text-fg-dim">
          <span className="flex items-center gap-1">
            <ArrowUp size={12} />
            <ArrowDown size={12} /> move
          </span>
          <span className="flex items-center gap-1">
            <CornerDownLeft size={12} /> open
          </span>
          <span>esc close</span>
        </div>
      </div>
    </div>
  );
}
