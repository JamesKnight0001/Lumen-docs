import { useState } from "react";
import { useInView } from "../../lib/useInView";
import { useCountUp } from "../../lib/useCountUp";

// Recorded Windows x86-64 best-of-five wall-clock results, from
// Lumen/docs/lumen/performance.md ("Historical benchmark results").
const LANGS = ["Lumen", "C -O2", "Rust -O", "Java", "Node", "Python"] as const;
const WORKLOADS = [
  { id: "fib", label: "fib(35)", detail: "Recursive calls", ms: [35, 21, 29, 96, 178, 1244] },
  { id: "float", label: "Float reduce", detail: "50 million iterations", ms: [54, 53, 53, 184, 110, 4684] },
  { id: "int", label: "Int loop", detail: "Loop and modulo, 50 million iterations", ms: [56, 54, 57, 133, 164, 4900] },
  { id: "map", label: "Map", detail: "1M updates over 100k keys, then 100k lookups", ms: [19, 12, 28, 115, 109, 170] },
];

// Bars use a log scale so 20 ms and 5,000 ms both stay readable.
function widthFor(ms: number, max: number) {
  const lo = Math.log10(5);
  return Math.max(4, ((Math.log10(ms) - lo) / (Math.log10(max) - lo)) * 100);
}

export function PerfBars() {
  const [w, setW] = useState(0);
  const [ref, seen] = useInView<HTMLDivElement>(0.3);
  const work = WORKLOADS[w];
  const max = Math.max(...work.ms);

  return (
    <div ref={ref} className="rounded-3xl border border-line bg-surface p-5 sm:p-8">
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Benchmark workload">
        {WORKLOADS.map((x, i) => (
          <button
            key={x.id}
            role="tab"
            aria-selected={i === w}
            onClick={() => setW(i)}
            className={`press rounded-xl px-4 py-2 text-sm font-semibold ${
              i === w ? "bg-fg-strong text-bg" : "bg-surface-2 text-fg-muted hover:text-fg-strong"
            }`}
          >
            {x.label}
          </button>
        ))}
        <span className="ml-auto self-center text-sm text-fg-dim">{work.detail}</span>
      </div>

      <div className="space-y-3.5">
        {LANGS.map((lang, i) => {
          const ms = work.ms[i];
          const lumen = i === 0;
          return (
            <div key={lang} className="grid grid-cols-[5.5rem_1fr] items-center gap-3 sm:grid-cols-[7rem_1fr]">
              <span className={`text-sm font-semibold ${lumen ? "text-fg-strong" : "text-fg-muted"}`}>{lang}</span>
              <div className="relative h-9 overflow-hidden rounded-xl bg-surface-2">
                <div
                  className={`flex h-full items-center justify-end rounded-xl pr-3 transition-[width] duration-[1100ms] ease-[var(--ease-out-expo)] ${
                    lumen ? "bg-brand" : "bg-fg-dim/35"
                  }`}
                  style={{
                    width: seen ? `${widthFor(ms, max)}%` : "0%",
                    transitionDelay: `${i * 70}ms`,
                  }}
                />
                <span
                  className={`absolute inset-y-0 right-3 flex items-center font-mono text-sm font-semibold tabular-nums ${
                    lumen ? "text-fg-strong" : "text-fg-muted"
                  }`}
                >
                  <Count key={`${work.id}-${seen}`} value={ms} />
                </span>
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-6 text-xs leading-relaxed text-fg-dim">
        Shorter is faster. Log scale. Windows x86-64, best of five, wall clock. LLVM/Clang 21.1.6, GCC 16.1, Rust 1.96,
        OpenJDK 25, Node 24, CPython 3.14.
      </p>
    </div>
  );
}

function Count({ value }: { value: number }) {
  const [n, ref] = useCountUp(value, 900);
  return <span ref={ref as React.RefObject<HTMLSpanElement>}>{n.toLocaleString("en-US")} ms</span>;
}
