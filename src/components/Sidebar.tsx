import { NavLink } from "react-router-dom";
import { navGroups, titleOf } from "../lib/docs";

export function Sidebar({ open, onNav }: { open: boolean; onNav: () => void }) {
  return (
    <>
      {open && <div className="fixed inset-0 z-30 bg-black/50 lg:hidden" onClick={onNav} />}
      <aside
        className={`fixed top-14 z-30 h-[calc(100vh-3.5rem)] w-64 shrink-0 overflow-y-auto border-r border-border-soft bg-bg px-3 py-6 transition-transform lg:sticky lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {navGroups.map((g) => (
          <div key={g.label} className="mb-6">
            <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-fg-dim">
              {g.label}
            </p>
            <ul className="space-y-0.5">
              {g.slugs.map((slug) => (
                <li key={slug}>
                  <NavLink
                    to={`/docs/${slug}`}
                    onClick={onNav}
                    className={({ isActive }) =>
                      `block rounded-md px-3 py-1.5 text-sm transition ${
                        isActive
                          ? "bg-brand/10 font-medium text-brand"
                          : "text-fg-muted hover:bg-white/5 hover:text-fg"
                      }`
                    }
                  >
                    {titleOf(slug)}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </aside>
    </>
  );
}
