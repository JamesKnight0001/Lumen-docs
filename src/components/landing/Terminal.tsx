import { useState } from "react";
import { Check, Copy, Play, X } from "lucide-react";
import { highlightLumen } from "../../lib/highlight";

export const hello = `fn greet(name):
    return f"Hello, {name}!"

fn main():
    print(greet("Lumen"))`;

export function Terminal() {
  const [output, setOutput] = useState(false);
  const [copyLabel, setCopyLabel] = useState("Copy code");

  async function copy() {
    try {
      await navigator.clipboard.writeText(hello);
      setCopyLabel("Copied");
    } catch {
      setCopyLabel("Select code to copy");
    }
    setTimeout(() => setCopyLabel("Copy code"), 1800);
  }

  return (
    <div className="editor">
      <div className="editor-bar">
        <div className="lights" aria-hidden="true"><i/><i/><i/></div>
        <span className="filename">hello.lm</span>
        <button type="button" className="copy" onClick={copy} aria-label={copyLabel} title={copyLabel}>
          {copyLabel === "Copied" ? <Check size={16}/> : <Copy size={16}/>}
          {copyLabel !== "Copy code" && <span role="status">{copyLabel}</span>}
        </button>
        <button type="button" className="preview" onClick={() => setOutput(!output)} aria-expanded={output}>
          {output ? <X size={14}/> : <Play size={12} fill="currentColor"/>}
          {output ? "Hide output" : "Show output"}
        </button>
      </div>
      <pre><code>{hello.split("\n").map((line, i) =>
        <span className="code-line" key={i} style={{ animationDelay: `${400 + i * 85}ms` }}
          dangerouslySetInnerHTML={{ __html: highlightLumen(line) || " " }} />
      )}</code></pre>
      {output && (
        <div className="result rise" role="status">
          <span>❯ lumen run hello.lm</span>
          <p>Hello, Lumen!</p>
        </div>
      )}
    </div>
  );
}
