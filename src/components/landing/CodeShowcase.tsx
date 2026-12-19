import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Terminal } from "lucide-react";
import { CodeBlock } from "../CodeBlock";

// Each sample was run with `lumen run`; `out` is its exact output.
export const SAMPLES = [
  {
    id: "closures",
    label: "Closures",
    guide: "functions",
    note: "The inner function remembers count between calls. Each call to next adds one. The final line squares the numbers from 1 through 4.",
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
    guide: "structs",
    note: "Point groups two integers. Its dist_sq method squares both coordinates and adds them, so (3, 4) gives 25.",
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
    label: "Matching",
    guide: "control-flow",
    note: "Lumen checks cases in order. A guard tests for a negative number before the final case accepts everything else.",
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
    guide: "maps",
    note: "The loop skips fruit with no stock. The map still holds three entries, so len returns 3.",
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

export function CodeShowcase() {
  const [sample, setSample] = useState(SAMPLES[0]);

  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-surface">
      <div role="group" aria-label="Code example" className="choices">
        {SAMPLES.map((item) => (
          <button
            key={item.id}
            aria-pressed={sample === item}
            onClick={() => setSample(item)}
            className="press"
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="grid gap-5 p-3 sm:p-6 lg:grid-cols-[1.5fr_1fr]" key={sample.id}>
        <CodeBlock code={sample.code} lang="lumen" title={sample.id + ".lm"} animate className="!my-0 min-w-0" />
        <div className="rise flex flex-col justify-center px-3 pb-4 sm:p-5">
          <h3 className="flex items-center gap-2 font-mono text-sm text-fg-muted"><Terminal size={17}/> Output</h3>
          <pre className="my-4 text-sm leading-relaxed text-fg-strong">{sample.out.join("\n")}</pre>
          <p className="border-t border-line pt-5 text-sm leading-relaxed text-fg-muted">{sample.note}</p>
          <Link className="guide-link self-start text-sm" to={"/docs/" + sample.guide}>
            Read the guide <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}
