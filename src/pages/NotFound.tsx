import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export function NotFound() {
  return (
    <div className="page-enter flex min-h-[75vh] flex-col items-center justify-center px-6 text-center">
      <p className="float select-none text-[9rem] font-black leading-none tracking-tighter text-brand sm:text-[12rem]">
        404
      </p>
      <p className="mt-2 text-2xl font-bold text-fg-strong">This page took the asm backend and got lost.</p>
      <p className="mt-2 text-fg-muted">The link may be old, or the page may have moved.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="press flex items-center gap-2 rounded-xl bg-brand px-5 py-3 font-semibold text-on-brand hover:bg-fg-strong hover:text-bg"
        >
          <ArrowLeft size={16} /> Back home
        </Link>
        <Link
          to="/docs/start"
          className="press rounded-xl border border-line px-5 py-3 font-semibold text-fg-strong hover:border-fg-dim"
        >
          Open the docs
        </Link>
      </div>
    </div>
  );
}
