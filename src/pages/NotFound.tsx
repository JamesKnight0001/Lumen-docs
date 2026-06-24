import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="text-7xl font-bold text-brand">404</p>
      <p className="mt-4 text-lg text-fg-muted">This page took the asm backend and got lost.</p>
      <Link
        to="/"
        className="mt-8 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-black transition hover:brightness-110"
      >
        Back home
      </Link>
    </div>
  );
}
