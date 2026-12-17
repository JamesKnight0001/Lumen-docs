import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { CodeBlock } from "../CodeBlock";
import { useInView } from "../../lib/useInView";

// Each sample was run with `lumen run`; `out` is its exact output.
const SAMPLES = [
  {
    id: "closures",
    label: "Closures",
    code: `fn make_counter():
    let count = 0
    return fn():
        count = count + 1
        return count

fn main():
    let next = make_counter()
    print(next())
    print(next())
    print([n * n for n in 1..5])`,
    out: ["1", "2", "[1, 4, 9, 16]"],
  },
  {
    id: "structs",
    label: "Structs",
    code: `struct Point:
    x: i64
    y: i64

impl Point:
    fn dist_sq(self):
        return self.x * self.x + self.y * self.y

fn main():
    let p = Point(3, 4)
    print(p.dist_sq())
    print(f"({p.x}, {p.y})")`,
    out: ["25", "(3, 4)"],
  },
  {
    id: "match",
    label: "Pattern match",
    code: `fn classify(n):
    match n:
        case 0:
            return "zero"
        case 1, 2, 3:
            return "small"
        case _ if n < 0:
            return "negative"
        case _:
            return "big"

fn main():
    for n in [0, 2, -5, 100]:
        print(classify(n))`,
    out: ["zero", "small", "negative", "big"],
  },
  {
    id: "maps",
    label: "Maps",
    code: `fn main():
    let stock = {"apples": 3, "pears": 0}
    stock["plums"] = 7
    for name, count in stock.items():
        if count > 0:
            print(f"{name}: {count}")
    print(len(stock))`,
    out: ["apples: 3", "plums: 7", "3"],
  },
];

// Tabbed code samples with a simulated run that prints the real output.
export function CodeShowcase() {
  const [tab, setTab] = useState(0);
  const [printed, setPrinted] = useState(0);
  const [running, setRunning] = useState(false);
  const sample = SAMPLES[tab];

  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pill, setPill] = useState({ left: 0, width: 0 });

  useLayoutEffect(() => {
    const measure = () => {
      const el = tabRefs.current[tab];
      if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth });
    };
    measure();
    // Web fonts can change tab widths after first paint.
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [tab]);

  // Print output lines one at a time while "running".
  useEffect(() => {
    if (!running) return;
    if (printed >= sample.out.length) {
      setRunning(false);
      return;
    }
    const t = setTimeout(() => setPrinted((p) => p + 1), printed === 0 ? 450 : 220);
    return () => clearTimeout(t);
  }, [running, printed, sample.out.length]);

  function run() {
    setPrinted(0);
    setRunning(true);
  }

  function pick(i: number) {
    setTab(i);
    setPrinted(0);
    setRunning(false);
  }

  // Auto-run the first sample when it scrolls into view.
  const [root, seen] = useInView<HTMLDivElement>(0.35);
  useEffect(() => {
    if (!seen) return;
    const t = setTimeout(run, 500);
    return () => clearTimeout(t);
  }, [seen]);

  const done = !running && printed > 0;

  return (
    <div ref={root}>
      <div className="relative mx-auto mb-6 flex w-fit max-w-full overflow-x-auto rounded-2xl bg-surface-2 p-1.5" role="tablist">
        <span
          aria-hidden
          className="absolute bottom-1.5 top-1.5 rounded-xl bg-brand transition-all duration-500 ease-[var(--ease-out-expo)]"
          style={{ left: pill.left, width: pill.width }}
        />
        {SAMPLES.map((s, i) => (
          <button
            key={s.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            role="tab"
            aria-selected={i === tab}
            onClick={() => pick(i)}
            className={`relative whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold transition-colors duration-300 ${
              i === tab ? "text-on-brand" : "text-fg-muted hover:text-fg-strong"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <CodeBlock key={sample.id} code={sample.code} lang="lumen" title={`${sample.id}.lm`} animate className="!my-0" />

        <div className="flex flex-col overflow-hidden rounded-2xl border border-line bg-code">
          <div className="flex items-center justify-between border-b border-line-soft px-4 py-2">
            <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-fg-dim">output</span>
            <button
              onClick={run}
              disabled={running}
              className="press flex items-center gap-1.5 rounded-lg bg-brand px-3 py-1 text-xs font-bold text-on-brand disabled:opacity-60"
            >
              {done ? <RotateCcw size={12} /> : <Play size={12} fill="currentColor" />}
              {running ? "Running…" : done ? "Run again" : "Run"}
            </button>
          </div>
          <div className="min-h-[160px] flex-1 p-4 font-mono text-[0.85rem] leading-relaxed">
            <div className="mb-2 text-fg-dim">
              <span className="text-brand-ink">❯</span> lumen run {sample.id}.lm
            </div>
            {sample.out.slice(0, printed).map((line, i) => (
              <div key={`${sample.id}-${i}`} className="code-line text-fg-strong">
                {line}
              </div>
            ))}
            {running && <span className="caret mt-1" />}
            {done && (
              <div className="code-line mt-3 inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-2.5 py-0.5 font-sans text-xs text-fg-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" /> exited with code 0
              </div>
            )}
            {!running && printed === 0 && <p className="font-sans text-sm text-fg-dim">Press Run to see the output.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
