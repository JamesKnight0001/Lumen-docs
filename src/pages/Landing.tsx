import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Zap,
  Cpu,
  Feather,
  Boxes,
  ShieldCheck,
  Plug,
  Github,
  BookOpen,
  Library,
  Code2,
  Download,
  PenLine,
  Play,
  Hammer,
  type LucideIcon,
} from "lucide-react";
import { Footer } from "../components/Footer";
import { Reveal } from "../components/Reveal";
import { Terminal } from "../components/landing/Terminal";
import { CodeShowcase } from "../components/landing/CodeShowcase";
import { PerfBars } from "../components/landing/PerfBars";
import { InstallTabs } from "../components/landing/InstallTabs";
import { Marquee } from "../components/landing/Marquee";
import { useCountUp } from "../lib/useCountUp";
import { useInView } from "../lib/useInView";
import { EXTENSION, GITHUB, INSTALLER, VERSION } from "../lib/site";

const TARGETS = ["Windows", "Linux", "macOS", "WebAssembly"];

const FEATURES = [
  {
    icon: Feather,
    title: "Reads like Python",
    body: "Indentation blocks, f-strings, closures, comprehensions and pattern matching. A small core you can learn in an afternoon.",
  },
  {
    icon: Zap,
    title: "Unboxed numeric loops",
    body: "Integer and float locals stay unboxed, so arithmetic lowers straight to native instructions.",
  },
  {
    icon: Cpu,
    title: "Two native backends",
    body: "LLVM through clang and lld, or the built-in x86-64 assembly backend with --backend asm.",
  },
  {
    icon: Plug,
    title: "C FFI, both ways",
    body: "Call C with typed extern blocks and repr(C) layouts, or build your own DLL or shared library.",
  },
  {
    icon: ShieldCheck,
    title: "Managed memory",
    body: "A garbage collector for managed objects, plus per-call arenas for eligible temporary collections.",
  },
  {
    icon: Boxes,
    title: "Batteries included",
    body: "Structs, enums, modules, default args, packages, and math, os, json, rand, time and net modules.",
  },
];

const STEPS = [
  { icon: Download, title: "Install", body: "Run the Windows installer, or the install script on Linux.", code: "lumen doctor" },
  { icon: PenLine, title: "Write", body: "Create a .lm file. Indentation is the only block syntax.", code: 'print("Hello from Lumen!")' },
  { icon: Play, title: "Run", body: "Interpret it instantly, or try ideas in the REPL.", code: "lumen run hello.lm" },
  { icon: Hammer, title: "Ship", body: "Compile the same file to a standalone native executable.", code: "lumen build hello.lm -o hello.exe" },
];

const NEXT = [
  { icon: BookOpen, title: "Get started", body: "Install, run, and build your first program.", to: "/docs/start" },
  { icon: Code2, title: "Language tour", body: "Values, functions, structs, errors and imports.", to: "/docs/basics" },
  { icon: Library, title: "Standard library", body: "Every built-in module and function.", to: "/docs/stdlib" },
];

export function Landing() {
  return (
    <div className="page-enter overflow-x-clip">
      <Hero />
      <Marquee />

      {/* Live examples */}
      <Section
        id="examples"
        eyebrow="See it run"
        title={
          <>
            Familiar syntax. <Mark>Real output.</Mark>
          </>
        }
        lead="Pick an example and press Run. Each output below is what lumen run prints for that exact program."
      >
        <Reveal scale>
          <CodeShowcase />
        </Reveal>
      </Section>

      {/* Features */}
      <Section
        eyebrow="Why Lumen"
        title={
          <>
            Small core. <Mark>Real power.</Mark>
          </>
        }
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 90} scale>
              <FeatureCard {...f} highlight={i === 0} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* How it works */}
      <Section
        eyebrow="How it works"
        title={
          <>
            From idea to <Mark>.exe</Mark> in four steps
          </>
        }
        lead="The same source file runs in the interpreter and compiles to native code. You never rewrite it."
      >
        <Steps />
      </Section>

      {/* Performance */}
      <Section
        id="performance"
        eyebrow="Benchmarks"
        title={
          <>
            Close to C. <Mark>Far ahead</Mark> of interpreters.
          </>
        }
        lead="Recorded results from the performance guide. Pick a workload to compare."
      >
        <Stats />
        <Reveal scale>
          <PerfBars />
        </Reveal>
        <Reveal className="mt-5 text-center">
          <Link to="/docs/performance" className="link-grow pb-0.5 text-sm font-semibold text-fg-strong">
            Read the full performance guide →
          </Link>
        </Reveal>
      </Section>

      {/* Install */}
      <Section
        id="install"
        eyebrow="Install"
        title={
          <>
            Up and running in <Mark>minutes</Mark>
          </>
        }
      >
        <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          <Reveal scale>
            <InstallTabs />
          </Reveal>
          <div className="flex flex-col gap-4">
            {NEXT.map((n, i) => (
              <Reveal key={n.title} delay={i * 90}>
                <Link
                  to={n.to}
                  className="press group flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors duration-300 hover:border-brand hover:bg-brand"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-surface-2 text-fg-strong transition-colors duration-300 group-hover:bg-on-brand group-hover:text-brand">
                    <n.icon size={20} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-bold text-fg-strong group-hover:text-on-brand">{n.title}</span>
                    <span className="block text-sm text-fg-muted group-hover:text-on-brand/75">{n.body}</span>
                  </span>
                  <ArrowRight
                    size={18}
                    className="shrink-0 text-fg-dim transition-transform duration-300 group-hover:translate-x-1 group-hover:text-on-brand"
                  />
                </Link>
              </Reveal>
            ))}
            <Reveal delay={300}>
              <a
                href={EXTENSION}
                target="_blank"
                rel="noreferrer"
                className="press group flex items-center justify-between rounded-2xl bg-surface-2 p-5 text-sm text-fg-muted hover:text-fg-strong"
              >
                <span>
                  <span className="font-semibold text-fg-strong">VS Code extension</span> with syntax highlighting and a
                  language server
                </span>
                <ArrowUpRight size={16} className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Reveal>
          </div>
        </div>
      </Section>

      <Cta />
      <Footer />
    </div>
  );
}

/* ------------------------------------------------------------------ Hero */

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="dot-grid pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-12 sm:pt-20 lg:grid-cols-[1.1fr_1fr] lg:pb-28">
        <div>
          <a
            href={GITHUB}
            target="_blank"
            rel="noreferrer"
            className="rise group inline-flex items-center gap-2 rounded-full border border-line bg-surface py-1 pl-1 pr-3 text-xs font-medium text-fg-muted transition-colors hover:border-brand hover:text-fg-strong"
          >
            <span className="rounded-full bg-brand px-2 py-0.5 font-bold text-on-brand">New</span>
            Lumen v{VERSION} for Windows &amp; Linux
            <ArrowRight size={12} className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>

          <h1 className="mt-7 text-[2.9rem] font-black leading-[1.02] tracking-[-0.035em] text-fg-strong sm:text-7xl lg:text-[5.2rem]">
            <Words text="Write it simply." start={100} />
            <br />
            <Words text="Run it" start={350} />{" "}
            <span className="word">
              <span className="word-inner relative" style={{ animationDelay: "550ms" }}>
                <span className="absolute inset-x-0 bottom-[0.06em] top-[0.16em] origin-left animate-[highlight_0.9s_0.9s_var(--ease-out-expo)_both] rounded-lg bg-brand" />
                <span className="relative px-[0.08em] text-on-brand">natively.</span>
              </span>
            </span>
          </h1>

          <p className="rise mt-7 max-w-xl text-pretty text-lg leading-relaxed text-fg-muted" style={{ animationDelay: "650ms" }}>
            Lumen is a small language with Python-like syntax. Run a script in the interpreter, then compile the same
            file to a fast native executable for <Rotator words={TARGETS} />
          </p>

          <div className="rise mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: "800ms" }}>
            <Link
              to="/docs/start"
              className="press group flex items-center gap-2 rounded-2xl bg-brand px-6 py-3.5 font-bold text-on-brand hover:bg-fg-strong hover:text-bg"
            >
              Get started
              <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <a
              href={INSTALLER}
              target="_blank"
              rel="noreferrer"
              className="press flex items-center gap-2 rounded-2xl border border-line bg-surface px-6 py-3.5 font-bold text-fg-strong hover:border-fg-dim"
            >
              <Download size={18} /> Download
            </a>
            <a
              href="#examples"
              className="link-grow ml-1 pb-0.5 text-sm font-semibold text-fg-muted transition-colors hover:text-fg-strong"
            >
              See examples
            </a>
          </div>
        </div>

        <div className="rise relative" style={{ animationDelay: "500ms" }}>
          <div aria-hidden className="absolute -right-3 -top-3 hidden h-full w-full rounded-2xl bg-brand sm:block" />
          <div className="relative">
            <Terminal />
          </div>
        </div>
      </div>
    </section>
  );
}

// Splits a phrase into words that rise one after another.
function Words({ text, start = 0 }: { text: string; start?: number }) {
  return (
    <>
      {text.split(" ").map((w, i, all) => (
        <span key={i}>
          <span className="word">
            <span className="word-inner" style={{ animationDelay: `${start + i * 90}ms` }}>
              {w}
            </span>
          </span>
          {i < all.length - 1 && " "}
        </span>
      ))}
    </>
  );
}

// Cycles through words with a vertical slide.
function Rotator({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % words.length), 2200);
    return () => clearInterval(t);
  }, [words.length]);

  return (
    <span className="rotator font-semibold text-fg-strong" aria-live="polite">
      {words.map((w, k) => {
        const offset = (k - i + words.length) % words.length;
        const style =
          offset === 0
            ? { transform: "translateY(0)", opacity: 1 }
            : offset === words.length - 1
              ? { transform: "translateY(-110%)", opacity: 0 }
              : { transform: "translateY(110%)", opacity: 0 };
        return (
          <span key={w} style={style} aria-hidden={offset !== 0} className="underline decoration-brand decoration-[3px] underline-offset-4">
            {w}
          </span>
        );
      })}
    </span>
  );
}

/* ------------------------------------------------------------------ Pieces */

function Mark({ children }: { children: React.ReactNode }) {
  return <span className="text-fg-dim">{children}</span>;
}

function Section({
  id,
  eyebrow,
  title,
  lead,
  children,
}: {
  id?: string;
  eyebrow: string;
  title: React.ReactNode;
  lead?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20 sm:py-28">
      <Reveal className="mb-12 text-center">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-surface-2 px-3 py-1 text-xs font-bold uppercase tracking-widest text-fg-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-brand" />
          {eyebrow}
        </p>
        <h2 className="mx-auto max-w-3xl text-balance text-4xl font-black tracking-[-0.03em] text-fg-strong sm:text-5xl">
          {title}
        </h2>
        {lead && <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-fg-muted">{lead}</p>}
      </Reveal>
      {children}
    </section>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  body,
  highlight,
}: {
  icon: LucideIcon;
  title: string;
  body: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`group h-full rounded-3xl p-7 transition-all duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1.5 ${
        highlight
          ? "bg-brand text-on-brand"
          : "border border-line bg-surface hover:border-fg-dim/40"
      }`}
    >
      <span
        className={`mb-6 grid h-12 w-12 place-items-center rounded-2xl transition-transform duration-500 ease-[var(--ease-spring)] group-hover:-rotate-12 group-hover:scale-110 ${
          highlight ? "bg-on-brand text-brand" : "bg-surface-2 text-fg-strong group-hover:bg-brand group-hover:text-on-brand"
        }`}
      >
        <Icon size={22} />
      </span>
      <h3 className={`mb-2 text-xl font-bold tracking-tight ${highlight ? "" : "text-fg-strong"}`}>{title}</h3>
      <p className={`leading-relaxed ${highlight ? "text-on-brand/75" : "text-fg-muted"}`}>{body}</p>
    </div>
  );
}

function Steps() {
  const [ref, seen] = useInView<HTMLDivElement>(0.25);
  return (
    <div ref={ref} className="relative">
      {/* Connector line that draws itself across the steps. */}
      <div aria-hidden className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-1 rounded bg-surface-2 lg:block">
        <div
          className="h-full origin-left rounded bg-brand transition-transform duration-[1600ms] ease-[var(--ease-out-expo)]"
          style={{ transform: `scaleX(${seen ? 1 : 0})` }}
        />
      </div>
      <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s, i) => (
          <li
            key={s.title}
            className="text-center transition-all duration-700 ease-[var(--ease-out-expo)]"
            style={{
              opacity: seen ? 1 : 0,
              transform: seen ? "none" : "translateY(24px)",
              transitionDelay: `${200 + i * 250}ms`,
            }}
          >
            <span
              className={`mx-auto grid h-14 w-14 place-items-center rounded-2xl transition-colors duration-500 ${
                seen ? "bg-brand text-on-brand" : "bg-surface-2 text-fg-muted"
              }`}
              style={{ transitionDelay: `${400 + i * 300}ms` }}
            >
              <s.icon size={22} />
            </span>
            <p className="mt-5 font-mono text-xs font-bold text-fg-dim">STEP {i + 1}</p>
            <h3 className="mt-1 text-xl font-bold text-fg-strong">{s.title}</h3>
            <p className="mx-auto mt-2 max-w-[16rem] text-sm leading-relaxed text-fg-muted">{s.body}</p>
            <code className="mt-4 inline-block max-w-full truncate rounded-lg bg-surface-2 px-3 py-1.5 font-mono text-xs text-fg-strong">
              {s.code}
            </code>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Stat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const [n, ref] = useCountUp(value, 1200);
  return (
    <div className="rounded-3xl border border-line bg-surface p-6 text-center">
      <p className="font-black tracking-tight text-fg-strong">
        <span ref={ref as React.RefObject<HTMLSpanElement>} className="text-5xl tabular-nums">
          {n}
        </span>
        <span className="text-3xl text-fg-dim">{suffix}</span>
      </p>
      <p className="mt-2 text-sm text-fg-muted">{label}</p>
    </div>
  );
}

function Stats() {
  return (
    <div className="mb-6 grid gap-4 sm:grid-cols-3">
      <Reveal delay={0}>
        <Stat value={86} suffix="×" label="faster than CPython on a 50M-step float reduction" />
      </Reveal>
      <Reveal delay={100}>
        <Stat value={35} suffix="×" label="faster than CPython on recursive fib(35)" />
      </Reveal>
      <Reveal delay={200}>
        <Stat value={54} suffix=" ms" label="float reduction, vs 53 ms for C -O2" />
      </Reveal>
    </div>
  );
}

function Cta() {
  return (
    <section className="px-4 pb-20 sm:px-6">
      <Reveal scale>
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-brand px-6 py-16 text-center text-on-brand sm:px-12 sm:py-20">
          <img
            src="/logo.png"
            alt=""
            aria-hidden
            className="float pointer-events-none absolute -right-10 -top-10 w-56 opacity-20 sm:w-72"
          />
          <h2 className="relative text-balance text-4xl font-black tracking-[-0.03em] sm:text-6xl">
            Ready in two commands.
          </h2>
          <div className="relative mx-auto mt-8 max-w-md rounded-2xl bg-on-brand p-5 text-left font-mono text-sm leading-7 text-[#ececee]">
            <div>
              <span className="text-[#ffe000]">❯</span> lumen run hello.lm
            </div>
            <div>
              <span className="text-[#ffe000]">❯</span> lumen build hello.lm -o hello.exe
            </div>
          </div>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/docs/start"
              className="press group flex items-center gap-2 rounded-2xl bg-on-brand px-6 py-3.5 font-bold text-[#ffe000]"
            >
              Read the docs
              <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <a
              href={GITHUB}
              target="_blank"
              rel="noreferrer"
              className="press flex items-center gap-2 rounded-2xl border-2 border-on-brand px-6 py-3.5 font-bold hover:bg-on-brand hover:text-[#ffe000]"
            >
              <Github size={18} /> Star on GitHub
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
