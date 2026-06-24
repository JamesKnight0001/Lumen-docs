import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

// Thin progress bar (top) + a back-to-top button that fades in after scrolling.
export function ScrollProgress() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    function onScroll() {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setPct(max > 0 ? (h.scrollTop / max) * 100 : 0);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="fixed left-0 top-0 z-50 h-0.5 bg-brand transition-[width]" style={{ width: `${pct}%` }} />
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-40 rounded-full border border-border bg-bg-soft p-2.5 text-fg-muted shadow-lg transition hover:border-brand/40 hover:text-brand ${
          pct > 8 ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <ArrowUp size={18} />
      </button>
    </>
  );
}
