import { Link, useLocation } from "react-router-dom";
import { Github, Search, Menu } from "lucide-react";
import { Logo } from "./Logo";

const GITHUB = "https://github.com/JamesKnight0001/Lumen";

export function Navbar({
  onSearch,
  onMenu,
}: {
  onSearch: () => void;
  onMenu: () => void;
}) {
  const { pathname } = useLocation();
  const onDocs = pathname.startsWith("/docs");

  return (
    <header className="sticky top-0 z-40 border-b border-border-soft bg-bg/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-4 px-4 sm:px-6">
        {onDocs && (
          <button
            onClick={onMenu}
            className="rounded-md p-1.5 text-fg-muted hover:bg-white/5 lg:hidden"
            aria-label="Menu"
          >
            <Menu size={20} />
          </button>
        )}
        <Logo />

        <nav className="ml-4 hidden items-center gap-1 text-sm md:flex">
          <Link
            to="/docs/overview"
            className={`rounded-md px-3 py-1.5 transition hover:text-white ${
              onDocs ? "text-white" : "text-fg-muted"
            }`}
          >
            Docs
          </Link>
          <Link
            to="/docs/performance"
            className="rounded-md px-3 py-1.5 text-fg-muted transition hover:text-white"
          >
            Performance
          </Link>
          <Link
            to="/docs/stdlib"
            className="rounded-md px-3 py-1.5 text-fg-muted transition hover:text-white"
          >
            Stdlib
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={onSearch}
            className="flex items-center gap-2 rounded-lg border border-border bg-bg-soft px-3 py-1.5 text-sm text-fg-dim transition hover:border-fg-dim/60"
          >
            <Search size={15} />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden rounded border border-border px-1.5 text-[10px] sm:inline">
              Ctrl K
            </kbd>
          </button>
          <a
            href={GITHUB}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg p-2 text-fg-muted transition hover:bg-white/5 hover:text-white"
            aria-label="GitHub"
          >
            <Github size={19} />
          </a>
        </div>
      </div>
    </header>
  );
}
