import { useEffect, useState } from "react";

// A looping, self-typing terminal session for the hero.
type Step = { cmd: string; out: string[] };

const SCRIPT: Step[] = [
  { cmd: "lumen run hello.lm", out: ["Hello from Lumen!"] },
  { cmd: 'lumen -c "print(2 ** 10)"', out: ["1024"] },
  { cmd: "lumen build hello.lm -o hello.exe", out: ["built hello.exe  (llvm ir: hello.ll)"] },
  { cmd: "./hello.exe", out: ["Hello from Lumen!"] },
];

const TYPE_MS = 42;
const PAUSE_MS = 900;

export function Terminal() {
  const [step, setStep] = useState(0);
  const [chars, setChars] = useState(0);
  const [shown, setShown] = useState(false);
  const reduced =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (reduced) return;
    const cur = SCRIPT[step];
    let t: number;
    if (chars < cur.cmd.length) {
      t = window.setTimeout(() => setChars((c) => c + 1), TYPE_MS + Math.random() * 40);
    } else if (!shown) {
      t = window.setTimeout(() => setShown(true), 250);
    } else {
      t = window.setTimeout(() => {
        setStep((s) => (s + 1) % SCRIPT.length);
        setChars(0);
        setShown(false);
      }, PAUSE_MS + 900);
    }
    return () => clearTimeout(t);
  }, [step, chars, shown, reduced]);

  // History: every step before the current one, fully typed.
  const history = reduced ? SCRIPT : SCRIPT.slice(0, step);
  const cur = SCRIPT[step];

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-code text-left">
      <div className="flex items-center gap-2 border-b border-line-soft px-4 py-2.5">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">terminal</span>
      </div>
      <div className="h-[300px] overflow-hidden p-5 font-mono text-[0.86rem] leading-7" aria-live="off">
        {history.map((s, i) => (
          <Block key={i} cmd={s.cmd} out={s.out} />
        ))}
        {!reduced && (
          <div>
            <div>
              <span className="select-none text-brand-ink">❯ </span>
              <span className="text-fg-strong">{cur.cmd.slice(0, chars)}</span>
              {!shown && <span className="caret ml-0.5" />}
            </div>
            {shown &&
              cur.out.map((o) => (
                <div key={o} className="code-line text-fg-muted">
                  {o}
                </div>
              ))}
            {shown && (
              <div>
                <span className="select-none text-brand-ink">❯ </span>
                <span className="caret" />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function Block({ cmd, out }: Step) {
  return (
    <div>
      <div>
        <span className="select-none text-brand-ink">❯ </span>
        <span className="text-fg-strong">{cmd}</span>
      </div>
      {out.map((o) => (
        <div key={o} className="text-fg-muted">
          {o}
        </div>
      ))}
    </div>
  );
}
