import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Filter, X } from "lucide-react";
import { navGroups, titleOf } from "../lib/docs";

// Docs navigation: a filter box, collapsible groups, and a slide-in drawer
// on small screens.
export function Sidebar({ open, onNav }: { open: boolean; onNav: () => void }) {
  const [q, setQ] = useState("");
  const [closed, setClosed] = useState<Record<string, boolean>>({});
  const { pathname } = useLocation();

  // Lock page scroll while the mobile drawer is open.
  useEffect(() => {
    const drawer = window.matchMedia("(max-width: 1023px)").matches;
    document.body.style.overflow = open && drawer ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const needle = q.trim().toLowerCase();
  const groups = navGroups
    .map((g) => ({
      ...g,
      slugs: g.slugs.filter((s) => !needle || s.includes(needle) || titleOf(s).toLowerCase().includes(needle)),
    }))
    .filter((g) => g.slugs.length > 0);

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onNav}
      />
      <aside
        className={`fixed left-0 top-0 z-50 h-screen w-72 shrink-0 overflow-y-auto border-r border-line bg-bg px-4 pb-10 pt-5 transition-transform duration-500 ease-[var(--ease-out-expo)] lg:sticky lg:top-16 lg:z-0 lg:h-[calc(100vh-4rem)] lg:translate-x-0 lg:pt-8 ${
          open ? "translate-x-0" : "-translate-x-full invisible lg:visible"
        }`}
        aria-label="Documentation"
      >
        <div className="mb-4 flex items-center justify-between lg:hidden">
          <span className="font-semibold text-fg-strong">Documentation</span>
          <button onClick={onNav} className="press rounded-lg p-1.5 text-fg-muted hover:bg-surface-2" aria-label="Close menu">
            <X size={18} />
          </button>
        </div>

        <label className="mb-6 flex items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2 text-sm transition-colors focus-within:border-brand">
          <Filter size={14} className="text-fg-dim" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Filter pages"
            className="w-full bg-transparent text-fg outline-none placeholder:text-fg-dim"
            aria-label="Filter pages"
          />
          {q && (
            <button onClick={() => setQ("")} className="text-fg-dim hover:text-fg" aria-label="Clear filter">
              <X size={14} />
            </button>
          )}
        </label>

        {groups.length === 0 && <p className="px-3 text-sm text-fg-dim">No pages match “{q}”.</p>}

        {groups.map((g) => {
          const isClosed = !needle && closed[g.label];
          return (
            <div key={g.label} className="mb-5">
              <button
                onClick={() => setClosed((c) => ({ ...c, [g.label]: !c[g.label] }))}
                className="mb-1.5 flex w-full items-center justify-between rounded-lg px-3 py-1 text-xs font-semibold uppercase tracking-widest text-fg-dim hover:text-fg"
                aria-expanded={!isClosed}
              >
                {g.label}
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-300 ${isClosed ? "-rotate-90" : ""}`}
                />
              </button>
              <div
                className={`grid transition-[grid-template-rows] duration-400 ease-[var(--ease-out-expo)] ${
                  isClosed ? "grid-rows-[0fr]" : "grid-rows-[1fr]"
                }`}
              >
                <ul className="min-h-0 space-y-0.5 overflow-hidden">
                  {g.slugs.map((slug) => {
                    const active = pathname === `/docs/${slug}`;
                    return (
                      <li key={slug}>
                        <NavLink
                          to={`/docs/${slug}`}
                          onClick={onNav}
                          className={`group relative flex items-center rounded-xl px-3 py-2 text-sm transition-all duration-200 ${
                            active
                              ? "bg-brand/15 font-semibold text-brand-ink"
                              : "text-fg-muted hover:bg-surface-2 hover:pl-4 hover:text-fg-strong"
                          }`}
                        >
                          {titleOf(slug)}
                        </NavLink>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          );
        })}
      </aside>
    </>
  );
}
