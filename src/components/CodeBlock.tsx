import { useEffect, useRef } from "react";
import { highlightLumen } from "../lib/highlight";
import { Check, Copy } from "lucide-react";
import { useState } from "react";

// A Lumen code block with copy button. `code` is raw source.
export function CodeBlock({ code, lang }: { code: string; lang?: string }) {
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
    <div className="group relative my-5 overflow-hidden rounded-xl border border-border bg-bg-soft">
      <div className="flex items-center justify-between border-b border-border-soft px-4 py-2">
        <span className="text-xs font-medium text-fg-dim">{lang || "lumen"}</span>
        <button
          onClick={copy}
          className="flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-fg-muted transition hover:bg-white/5 hover:text-fg"
          aria-label="Copy code"
        >
          {copied ? <Check size={13} className="text-brand" /> : <Copy size={13} />}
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
