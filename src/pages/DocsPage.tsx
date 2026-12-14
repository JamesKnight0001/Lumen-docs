import { useEffect } from "react";
import { Link, useLocation, useParams, Navigate } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { docBody, titleOf, orderedSlugs } from "../lib/docs";
import { Markdown } from "../components/Markdown";
import { Toc } from "../components/Toc";

export function DocsPage() {
  const { slug } = useParams<{ slug: string }>();
  const { hash } = useLocation();
  const body = slug ? docBody(slug) : null;

  // Deep-link to a heading once the body is on the page.
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [slug, hash]);

  if (!slug) return <Navigate to="/docs/start" replace />;
  if (body == null)
    return (
      <div className="px-8 py-16 text-fg-muted">
        Page not found. <Link to="/docs/start" className="text-brand">Back to docs</Link>.
      </div>
    );

  const i = orderedSlugs.indexOf(slug);
  const prev = i > 0 ? orderedSlugs[i - 1] : null;
  const next = i >= 0 && i < orderedSlugs.length - 1 ? orderedSlugs[i + 1] : null;

  return (
    <div className="mx-auto flex max-w-5xl gap-10 px-6 py-10 lg:px-10">
      <article className="min-w-0 flex-1">
        <p className="mb-2 text-sm font-medium text-brand">Documentation</p>
        <h1 className="mb-6 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {titleOf(slug)}
        </h1>
        <div className="prose max-w-none">
          <Markdown source={body} />
        </div>

        <nav className="mt-12 grid grid-cols-2 gap-4 border-t border-border-soft pt-6">
          {prev ? (
            <Link
              to={`/docs/${prev}`}
              className="group rounded-xl border border-border-soft p-4 transition hover:border-brand/40"
            >
              <span className="flex items-center gap-1 text-xs text-fg-dim">
                <ArrowLeft size={13} /> Previous
              </span>
              <span className="mt-1 block font-medium text-fg group-hover:text-brand">
                {titleOf(prev)}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              to={`/docs/${next}`}
              className="group rounded-xl border border-border-soft p-4 text-right transition hover:border-brand/40"
            >
              <span className="flex items-center justify-end gap-1 text-xs text-fg-dim">
                Next <ArrowRight size={13} />
              </span>
              <span className="mt-1 block font-medium text-fg group-hover:text-brand">
                {titleOf(next)}
              </span>
            </Link>
          )}
        </nav>
      </article>

      <Toc source={body} />
    </div>
  );
}
