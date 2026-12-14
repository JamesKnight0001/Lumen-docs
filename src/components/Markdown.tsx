import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Link } from "react-router-dom";
import { CodeBlock } from "./CodeBlock";

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function textOf(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (node && typeof node === "object" && "props" in (node as any))
    return textOf((node as any).props.children);
  return "";
}

// Renders synced doc markdown. Headings get slug ids (for TOC + deep links),
// fenced code routes to the Lumen-highlighted CodeBlock, internal /docs links
// use the router.
export function Markdown({ source }: { source: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        h2: ({ children }) => {
          const id = slugify(textOf(children));
          return (
            <h2 id={id}>
              <a href={`#${id}`} className="anchor" aria-label="Link to section">
                #
              </a>
              {children}
            </h2>
          );
        },
        h3: ({ children }) => {
          const id = slugify(textOf(children));
          return (
            <h3 id={id}>
              <a href={`#${id}`} className="anchor" aria-label="Link to section">
                #
              </a>
              {children}
            </h3>
          );
        },
        a: ({ href, children }) => {
          const h = href ?? "";
          if (h.startsWith("/")) return <Link to={h}>{children}</Link>;
          if (h.startsWith("#")) return <a href={h}>{children}</a>;
          return (
            <a href={h} target="_blank" rel="noreferrer">
              {children}
            </a>
          );
        },
        code: ({ className, children, ...props }) => {
          const text = String(children ?? "").replace(/\n$/, "");
          const m = /language-(\w+)/.exec(className ?? "");
          // Inline code (no language, single line) stays inline.
          if (!m && !text.includes("\n")) {
            return <code {...props}>{children}</code>;
          }
          return <CodeBlock code={text} lang={m?.[1]} />;
        },
        pre: ({ children }) => <>{children}</>,
      }}
    >
      {source}
    </ReactMarkdown>
  );
}
