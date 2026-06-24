import { Link } from "react-router-dom";
import {
  ArrowRight,
  Zap,
  Cpu,
  Feather,
  Boxes,
  ShieldCheck,
  Terminal,
  Github,
  Play,
  Hammer,
} from "lucide-react";
import { CodeBlock } from "../components/CodeBlock";
import { Footer } from "../components/Footer";
import { Reveal } from "../components/Reveal";

const GITHUB = "https://github.com/JamesKnight0001/Lumen";
const INSTALLER = "https://github.com/JamesKnight0001/Lumen_installer";

const SAMPLE = `fn make_counter():
    let count = 0
    return fn():
        count = count + 1
        return count

fn main():
    let next = make_counter()
    print(next())          # 1
    print(next())          # 2
    print(2 ** 10)         # 1024
    print("ell" in "hello")`;

const FEATURES = [
  { icon: Zap, title: "Tied with C on hot loops", body: "A whole-program pass proves int/float locals and keeps them unboxed. Tight numeric loops land within ~3% of C." },
  { icon: Cpu, title: "Two native backends", body: "LLVM by default (clang + lld), a hand-written x86-64 backend as fallback. Byte-identical output, guaranteed." },
  { icon: Feather, title: "Python-like syntax", body: "Indentation blocks, f-strings, closures, comprehensions. A Lua-sized core you can read in an afternoon." },
  { icon: Boxes, title: "Batteries included", body: "Structs, modules, relative imports, default args, a package manager, and math / os / json / rand / time / net." },
  { icon: ShieldCheck, title: "Safe by construction", body: "NaN-boxed values, a precise GC, and non-escaping collections arena-allocated off the heap." },
  { icon: Terminal, title: "Native C FFI", body: "Call into C with extern. Build real executables with lumen build, or iterate fast with lumen run." },
];

const PERF = [
  ["fib(35) recursion", "57 ms", "22 ms", "30 ms", "177 ms", "1212 ms"],
  ["float reduce, 5e7", "56 ms", "54 ms", "56 ms", "111 ms", "4684 ms"],
  ["int loop + modulo, 5e7", "60 ms", "56 ms", "58 ms", "168 ms", "4900 ms"],
  ["hash-map, 1e6", "57 ms", "15 ms", "46 ms", "111 ms", "170 ms"],
];

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand">{children}</p>
  );
}

export function Landing() {
  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[600px] grid-bg" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[600px] glow" />

      {/* Hero */}
      <section className="relative mx-auto max-w-5xl px-6 pb-20 pt-20 text-center sm:pt-28">
        <a
          href={GITHUB}
          target="_blank"
          rel="noreferrer"
          className="fade-up inline-flex items-center gap-2 rounded-full border border-border bg-bg-soft px-3 py-1 text-xs text-fg-muted transition hover:border-brand/40 hover:text-fg"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-brand" style={{ boxShadow: "0 0 8px var(--color-brand)" }} />
          Lumen BETA v0.78 is out
          <ArrowRight size={12} />
        </a>

        <h1 className="fade-up mt-6 text-balance text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl">
          A small, fast language
          <br />
          that compiles to{" "}
          <span className="text-brand" style={{ textShadow: "0 0 30px color-mix(in srgb, var(--color-brand) 50%, transparent)" }}>
            native
          </span>
        </h1>

        <p className="fade-up mx-auto mt-6 max-w-2xl text-pretty text-lg text-fg-muted">
          Python-like syntax, a Lua-sized core, and two native backends that emit
          byte-identical x86-64. Interpret to iterate, compile to ship.
        </p>

        <div className="fade-up mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/docs/overview"
            className="group flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-black transition hover:brightness-110"
          >
            Get started
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
          <a
            href={INSTALLER}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-border bg-bg-soft px-5 py-2.5 text-sm font-semibold text-fg transition hover:border-fg-dim/60"
          >
            Download installer
          </a>
        </div>

        <div className="fade-up mx-auto mt-14 max-w-2xl text-left">
          <CodeBlock code={SAMPLE} lang="lumen" />
        </div>
      </section>

      {/* Two ways to run */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <Reveal className="mb-10 text-center">
          <Eyebrow>One language, two modes</Eyebrow>
          <h2 className="text-3xl font-bold tracking-tight text-white">Interpret, then compile</h2>
          <p className="mx-auto mt-3 max-w-xl text-fg-muted">
            The same source runs under the interpreter or compiles to a native
            binary, and a differential suite proves they agree to the byte.
          </p>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2">
          <Reveal delay={0}>
            <div className="h-full rounded-2xl border border-border-soft bg-bg-soft p-6">
              <div className="mb-4 inline-flex rounded-lg border border-border bg-bg p-2.5 text-brand">
                <Play size={20} />
              </div>
              <h3 className="mb-1.5 text-lg font-semibold text-white">lumen run</h3>
              <p className="mb-4 text-sm leading-relaxed text-fg-muted">
                Instant feedback. Interpret a file, drop into a REPL, or run inline
                source with no build step.
              </p>
              <CodeBlock code={`lumen run app.lm\nlumen repl`} lang="sh" />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="h-full rounded-2xl border border-border-soft bg-bg-soft p-6">
              <div className="mb-4 inline-flex rounded-lg border border-border bg-bg p-2.5 text-brand">
                <Hammer size={20} />
              </div>
              <h3 className="mb-1.5 text-lg font-semibold text-white">lumen build</h3>
              <p className="mb-4 text-sm leading-relaxed text-fg-muted">
                Ship a standalone executable. LLVM by default, gcc fallback, same
                output either way.
              </p>
              <CodeBlock code={`lumen build app.lm -o app.exe\n./app.exe`} lang="sh" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <Reveal className="mb-10 text-center">
          <Eyebrow>Why Lumen</Eyebrow>
          <h2 className="text-3xl font-bold tracking-tight text-white">Small core, real power</h2>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 80}>
              <div className="group h-full rounded-xl border border-border-soft bg-bg-soft p-5 transition hover:-translate-y-0.5 hover:border-brand/30">
                <div className="mb-3 inline-flex rounded-lg border border-border bg-bg p-2.5 text-brand transition group-hover:scale-105">
                  <f.icon size={20} />
                </div>
                <h3 className="mb-1.5 font-semibold text-white">{f.title}</h3>
                <p className="text-sm leading-relaxed text-fg-muted">{f.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Performance */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <Reveal className="mb-8 text-center">
          <Eyebrow>Benchmarks</Eyebrow>
          <h2 className="text-3xl font-bold tracking-tight text-white">Built for speed</h2>
          <p className="mx-auto mt-3 max-w-xl text-fg-muted">
            Best-of-5 wall-clock, identical output across every language. Tied with C
            on tight loops, far ahead of every interpreter.
          </p>
        </Reveal>
        <Reveal>
          <div className="overflow-hidden rounded-xl border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-bg-soft text-left">
                  {["Workload", "Lumen", "C", "Rust", "Node", "Python"].map((h, i) => (
                    <th
                      key={h}
                      className={`px-4 py-3 font-semibold ${i === 1 ? "text-brand" : "text-white"}`}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="font-mono text-[0.82rem]">
                {PERF.map((row) => (
                  <tr
                    key={row[0]}
                    className="border-b border-border-soft transition last:border-0 hover:bg-white/[0.02]"
                  >
                    {row.map((cell, i) => (
                      <td
                        key={i}
                        className={`px-4 py-2.5 ${i === 0 ? "font-sans text-fg" : "tabular-nums"} ${
                          i === 1 ? "font-semibold text-brand" : "text-fg-muted"
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-center text-xs text-fg-dim">
            LLVM/clang 21, gcc 16, rustc 1.96, OpenJDK 25, Node 24, CPython 3.14.
          </p>
        </Reveal>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-3xl px-6 py-20 text-center">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight text-white">Ready in two commands</h2>
          <div className="mx-auto mt-8 max-w-xl text-left">
            <CodeBlock
              code={`lumen run hello.lm
lumen build hello.lm -o hello.exe`}
              lang="sh"
            />
          </div>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              to="/docs/running"
              className="rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-black transition hover:brightness-110"
            >
              Read the docs
            </Link>
            <a
              href={GITHUB}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-lg border border-border bg-bg-soft px-5 py-2.5 text-sm font-semibold text-fg transition hover:border-fg-dim/60"
            >
              <Github size={16} /> Star on GitHub
            </a>
          </div>
        </Reveal>
      </section>

      <Footer />
    </div>
  );
}
