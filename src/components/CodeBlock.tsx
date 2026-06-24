import { useEffect, useRef, useState } from "react";
import { highlightLumen } from "../lib/highlight";
import { Check, Copy } from "lucide-react";

// A Lumen/shell code block with copy button. `code` is raw source.
// `dots` shows macOS-style window dots (nice for the hero).
export function CodeBlock({ code, lang, dots }: { code: string; lang?: string; dots?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (ref.current) {
      ref.current.innerHTML =
        lang === "lumen" || lang === undefined || lang === "lm"
          ? highlightLumen(code)
          : escapeHtml(code);
    }
  }, [code, lang]);

  function copy() {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    });
  }

  return (
    <div className="group relative my-5 overflow-hidden rounded-xl border border-border bg-bg-soft transition hover:border-border/80 hover:shadow-[0_12px_40px_-16px_rgba(0,0,0,0.6)]">
      <div className="flex items-center justify-between border-b border-border-soft px-4 py-2">
        <div className="flex items-center gap-2">
          {dots && (
            <div className="mr-1 flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            </div>
          )}
          <span className="text-xs font-medium text-fg-dim">{lang || "lumen"}</span>
        </div>
        <button
          onClick={copy}
          className="flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-fg-muted transition hover:bg-white/5 hover:text-fg"
          aria-label="Copy code"
        >
          <span className="relative inline-flex h-[13px] w-[13px] items-center justify-center">
            <Copy
              size={13}
              className={`absolute transition-all duration-200 ${copied ? "scale-0 opacity-0" : "scale-100 opacity-100"}`}
            />
            <Check
              size={13}
              className={`absolute text-brand transition-all duration-200 ${copied ? "scale-100 opacity-100" : "scale-0 opacity-0"}`}
            />
          </span>
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-[0.85rem] leading-relaxed">
        <code ref={ref} className="font-mono" />
      </pre>
    </div>
  );
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
