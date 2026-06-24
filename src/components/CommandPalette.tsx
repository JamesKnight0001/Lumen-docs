import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, FileText, Hash } from "lucide-react";
import { search } from "../lib/search";

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const nav = useNavigate();
  const hits = useMemo(() => search(q), [q]);

  useEffect(() => {
    setSel(0);
  }, [q]);

  useEffect(() => {
    if (!open) setQ("");
  }, [open]);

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
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-bg-soft shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-border-soft px-4">
          <Search size={18} className="text-fg-dim" />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={onKey}
            placeholder="Search the docs..."
            className="w-full bg-transparent py-4 text-sm text-fg outline-none placeholder:text-fg-dim"
          />
          <kbd className="rounded border border-border px-1.5 py-0.5 text-[10px] text-fg-dim">
            ESC
          </kbd>
        </div>
        <div className="max-h-[50vh] overflow-y-auto p-2">
          {q && hits.length === 0 && (
            <p className="px-3 py-6 text-center text-sm text-fg-dim">No results.</p>
          )}
          {hits.map((h, i) => (
            <button
              key={`${h.slug}-${h.hash ?? "top"}-${i}`}
              onMouseEnter={() => setSel(i)}
              onClick={() => go(i)}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition ${
                i === sel ? "bg-brand/10 text-white" : "text-fg-muted"
              }`}
            >
              {h.heading ? (
                <Hash size={15} className="shrink-0 text-fg-dim" />
              ) : (
                <FileText size={15} className="shrink-0 text-brand" />
              )}
              <span className="truncate">{h.heading ?? h.title}</span>
              {h.heading && <span className="ml-auto truncate text-xs text-fg-dim">{h.title}</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
