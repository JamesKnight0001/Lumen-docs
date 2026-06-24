import { Logo } from "./Logo";

const GITHUB = "https://github.com/JamesKnight0001/Lumen";

export function Footer() {
  return (
    <footer className="border-t border-border-soft">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <Logo />
        <p className="text-sm text-fg-dim">
          Built with Lumen. Fast, small, native.
        </p>
        <a
          href={GITHUB}
          target="_blank"
          rel="noreferrer"
          className="text-sm text-fg-muted transition hover:text-brand"
        >
          GitHub
        </a>
      </div>
    </footer>
  );
}
