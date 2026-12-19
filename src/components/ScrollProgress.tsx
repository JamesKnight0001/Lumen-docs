import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

// Thin progress bar along the top, plus a back-to-top button whose ring
// fills as the reader scrolls.
export function ScrollProgress() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let frame = 0;
    function onScroll() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const h = document.documentElement;
        const max = h.scrollHeight - h.clientHeight;
        setPct(max > 0 ? (h.scrollTop / max) * 100 : 0);
      });
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const r = 20;
  const c = 2 * Math.PI * r;

  return (
    <>
      <div
        className="fixed left-0 top-0 z-[60] h-[3px] origin-left bg-brand"
        style={{ transform: `scaleX(${pct / 100})`, width: "100%" }}
      />
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
        aria-label="Back to top"
        disabled={pct <= 6}
        className={`press fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center rounded-full bg-surface text-fg-muted transition-all duration-500 ease-[var(--ease-out-expo)] hover:text-fg-strong ${
          pct > 6 ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
        }`}
      >
        <svg className="absolute inset-0 -rotate-90" viewBox="0 0 48 48" aria-hidden>
          <circle cx="24" cy="24" r={r} fill="none" stroke="var(--line)" strokeWidth="3" />
          <circle
            cx="24"
            cy="24"
            r={r}
            fill="none"
            stroke="var(--brand)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={c * (1 - pct / 100)}
          />
        </svg>
        <ArrowUp size={18} />
      </button>
    </>
  );
}
