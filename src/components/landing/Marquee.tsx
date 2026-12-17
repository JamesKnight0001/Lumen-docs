import { Sparkle } from "lucide-react";

const ITEMS = [
  "Indentation blocks",
  "Closures",
  "f-strings",
  "Comprehensions",
  "Pattern matching",
  "Structs & enums",
  "C FFI",
  "LLVM backend",
  "x86-64 assembly backend",
  "REPL",
  "Package manager",
  "WebAssembly target",
  "Freestanding kernels",
];

// A flat brand-colored band of scrolling feature names. Pauses on hover.
export function Marquee() {
  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden}>
      {ITEMS.map((t) => (
        <span key={t} className="flex items-center gap-6 px-6 text-lg font-bold tracking-tight text-on-brand sm:text-xl">
          {t}
          <Sparkle size={18} className="spin-slow" fill="currentColor" />
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee relative -rotate-1 overflow-hidden bg-brand py-4">
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
