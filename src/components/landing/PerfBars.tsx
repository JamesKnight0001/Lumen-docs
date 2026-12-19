import { useState } from "react";
import { useInView } from "../../lib/useInView";
import { useCountUp } from "../../lib/useCountUp";

// Historical wall-clock results from /docs/performance, in milliseconds.
const LANGS = ["Lumen LLVM", "C -O2", "Rust -O", "Java", "Node", "CPython"];
export const WORKLOADS = [
  { label: "Floats", detail: "50 million iterations of a floating-point reduction", ms: [54, 53, 53, 184, 110, 4684] },
  { label: "Integers", detail: "50 million integer loop iterations with modulo", ms: [56, 54, 57, 133, 164, 4900] },
  { label: "Recursion", detail: "Recursive Fibonacci at n = 35", ms: [35, 21, 29, 96, 178, 1244] },
  { label: "Maps", detail: "1 million updates across 100,000 keys, then 100,000 lookups", ms: [19, 12, 28, 115, 109, 170] },
];

export function PerfBars() {
  const [work, setWork] = useState(WORKLOADS[0]);
  const [ref, seen] = useInView<HTMLDivElement>();
  const [lumen, c, , , , python] = work.ms;
  const max = Math.max(...work.ms);

  return (
    <div ref={ref} className="overflow-hidden rounded-3xl border border-line bg-surface">
      <div className="choices" role="group" aria-label="Benchmark workload">
        {WORKLOADS.map((item) => (
          <button
            key={item.label}
            aria-pressed={item === work}
            onClick={() => setWork(item)}
            className="press"
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="grid items-center gap-8 px-5 py-8 sm:p-10 md:grid-cols-[.85fr_1.25fr] lg:gap-16 lg:p-14">
        <div className="text-center" aria-live="polite">
          <div key={work.label} className="rise">
            <p className="measure text-7xl font-semibold tracking-[-.07em] lg:text-8xl">
              {(python / lumen).toFixed(1)}×
            </p>
            <p className="mt-4 text-lg font-medium tracking-tight">as fast as CPython</p>
            <p className="mx-auto mt-4 max-w-xs text-sm leading-relaxed text-fg-muted">
              {work.detail} took <strong className="text-fg-strong">{lumen} ms</strong> in Lumen and {c} ms in C with -O2.
            </p>
          </div>
        </div>
        <div className="space-y-5">
          {LANGS.map((lang, i) => (
            <div key={lang} className="grid grid-cols-[5.5rem_1fr_4.6rem] items-center gap-2 text-xs sm:grid-cols-[6rem_1fr_5rem] sm:gap-4 sm:text-sm">
              <span className={i === 0 ? "font-semibold text-brand-ink" : "text-fg-muted"}>{lang}</span>
              <div className="h-3 rounded-full bg-surface-2">
                <div
                  className="h-full origin-left rounded-full transition-transform duration-1000 ease-[var(--ease-out-expo)]"
                  style={{
                    background: i === 0 ? "var(--tint)" : "var(--fg-dim)",
                    transform: `scaleX(${seen ? Math.log(work.ms[i]) / Math.log(max) : 0})`,
                    transitionDelay: `${i * 45}ms`,
                  }}
                />
              </div>
              <Count key={work.label} value={work.ms[i]} />
            </div>
          ))}
          <p className="text-right text-xs text-fg-dim">Shorter is faster · Log scale from 1 ms</p>
        </div>
      </div>
      <p className="border-t border-line px-5 py-5 text-center text-xs leading-relaxed text-fg-dim">
        Historical results on Windows x86-64 · Best wall time of five runs<br />
        LLVM/Clang 21.1.6, GCC 16.1, Rust 1.96, OpenJDK 25, Node 24, CPython 3.14
      </p>
    </div>
  );
}

function Count({ value }: { value: number }) {
  const [n, ref] = useCountUp(value, 800);
  return <span className="text-right font-mono tabular-nums" ref={ref as React.RefObject<HTMLSpanElement>}>{n.toLocaleString("en-US")} ms</span>;
}
