import { useCountUp } from "../lib/useCountUp";

// One animated "NN ms" cell. The first column (label) renders as plain text.
function Ms({ value, accent }: { value: number; accent?: boolean }) {
  const [n, ref] = useCountUp(value, 900);
  return (
    <span ref={ref as React.RefObject<HTMLSpanElement>} className={accent ? "text-brand" : ""}>
      {n} ms
    </span>
  );
}

type Row = { label: string; cells: number[] };
const COLS = ["Lumen", "C", "Rust", "Node", "Python"];
const ROWS: Row[] = [
  { label: "fib(35) recursion", cells: [57, 22, 30, 177, 1212] },
  { label: "float reduce, 5e7", cells: [56, 54, 56, 111, 4684] },
  { label: "int loop + modulo, 5e7", cells: [60, 56, 58, 168, 4900] },
  { label: "hash-map, 1e6", cells: [57, 15, 46, 111, 170] },
];

export function PerfTable() {
  return (
    <>
      {/* Table on sm+; stacked cards on mobile. */}
      <div className="hidden overflow-hidden rounded-xl border border-border sm:block">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-bg-soft text-left">
              <th className="px-4 py-3 font-semibold text-white">Workload</th>
              {COLS.map((c, i) => (
                <th key={c} className={`px-4 py-3 font-semibold ${i === 0 ? "text-brand" : "text-white"}`}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="font-mono text-[0.82rem]">
            {ROWS.map((r) => (
              <tr key={r.label} className="border-b border-border-soft transition last:border-0 hover:bg-white/[0.02]">
                <td className="px-4 py-2.5 font-sans text-fg">{r.label}</td>
                {r.cells.map((c, i) => (
                  <td key={i} className={`px-4 py-2.5 tabular-nums ${i === 0 ? "font-semibold" : "text-fg-muted"}`}>
                    <Ms value={c} accent={i === 0} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 sm:hidden">
        {ROWS.map((r) => (
          <div key={r.label} className="rounded-xl border border-border-soft bg-bg-soft p-4">
            <p className="mb-2 text-sm font-medium text-fg">{r.label}</p>
            <div className="grid grid-cols-2 gap-2 font-mono text-xs">
              {COLS.map((c, i) => (
                <div key={c} className="flex justify-between rounded-md bg-bg px-2.5 py-1.5">
                  <span className="text-fg-dim">{c}</span>
                  <Ms value={r.cells[i]} accent={i === 0} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
