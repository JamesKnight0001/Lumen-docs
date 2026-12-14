import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Sidebar } from "./components/Sidebar";
import { CommandPalette } from "./components/CommandPalette";
import { ScrollProgress } from "./components/ScrollProgress";
import { Landing } from "./pages/Landing";
import { DocsPage } from "./pages/DocsPage";
import { NotFound } from "./pages/NotFound";

export default function App() {
  const [palette, setPalette] = useState(false);
  const [menu, setMenu] = useState(false);
  const { pathname } = useLocation();
  const onDocs = pathname.startsWith("/docs");

  // Ctrl/Cmd-K opens search anywhere.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPalette((p) => !p);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar onSearch={() => setPalette(true)} onMenu={() => setMenu((m) => !m)} />
      <CommandPalette open={palette} onClose={() => setPalette(false)} />

      {onDocs ? (
        <>
          <ScrollProgress />
          <div className="mx-auto flex max-w-7xl">
            <Sidebar open={menu} onNav={() => setMenu(false)} />
            <main className="min-w-0 flex-1">
              <Routes>
                <Route path="/docs/:slug?" element={<DocsPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
          </div>
        </>
      ) : (
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      )}
    </div>
  );
}
