# Inline SVG icons (stroke-based, Lucide/Feather style). currentColor so they
# inherit the gradient icon-tile text color.
def _svg(body):
    return ('<svg viewBox="0 0 24 24" width="22" height="22" fill="none" '
            'stroke="currentColor" stroke-width="1.9" stroke-linecap="round" '
            'stroke-linejoin="round" aria-hidden="true">' + body + '</svg>')

ICON = {
    "bolt":   _svg('<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'),
    "link":   _svg('<path d="M9 12h6"/><path d="M10 7H7a5 5 0 0 0 0 10h3"/><path d="M14 7h3a5 5 0 0 1 0 10h-3"/>'),
    "gauge":  _svg('<path d="M12 14 18 8"/><path d="M3 18a9 9 0 1 1 18 0"/><circle cx="12" cy="14" r="1.4" fill="currentColor" stroke="none"/>'),
    "puzzle": _svg('<path d="M19 11V8a2 2 0 0 0-2-2h-3a2 2 0 1 0-4 0H7a2 2 0 0 0-2 2v3a2 2 0 1 0 0 4v3a2 2 0 0 0 2 2h3a2 2 0 1 1 4 0h3a2 2 0 0 0 2-2v-3a2 2 0 1 1 0-4z"/>'),
    "plug":   _svg('<path d="M9 2v6"/><path d="M15 2v6"/><path d="M6 8h12v3a6 6 0 0 1-12 0z"/><path d="M12 17v5"/>'),
    "alert":  _svg('<path d="M12 9v4"/><path d="M12 17h.01"/><path d="M10.3 3.9 2 18a2 2 0 0 0 1.7 3h16.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>'),
    "compass":_svg('<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>'),
    "scale":  _svg('<path d="M12 3v18"/><path d="M7 7h10"/><path d="m5 7-3 6h6z"/><path d="m19 7-3 6h6z"/><path d="M8 21h8"/>'),
    "book":   _svg('<path d="M4 4a2 2 0 0 1 2-2h13v18H6a2 2 0 0 0-2 2z"/><path d="M19 16H6a2 2 0 0 0-2 2"/>'),
    "toolbox":_svg('<path d="M3 9h18v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M8 9V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3"/><path d="M3 13h6v2h6v-2h6"/>'),
}

_LANDING_TPL = r"""
<section class="hero">
  <span class="badge"><span class="dot"></span> Native x86-64 &middot; no LLVM &middot; MIT licensed</span>
  <h1>The language that<br>compiles to <span class="grad">native code</span></h1>
  <p class="sub">Lumen reads like Python and carries a Lua-sized core. Run it on a tree-walking
  interpreter, or compile straight to a standalone x86-64 executable.</p>
  <div class="cta">
    <a class="btn btn-primary" href="https://github.com/JamesKnight0001/Lumen_installer/releases/latest/download/LumenInstaller.exe">Download installer &darr;</a>
    <a class="btn btn-ghost" href="overview.html">Get started &rarr;</a>
    <a class="btn btn-ghost" href="https://github.com/JamesKnight0001/Lumen" target="_blank" rel="noopener">Star on GitHub</a>
  </div>

  <div class="hero-code">
    <div class="window">
      <div class="window-bar"><i></i><i></i><i></i><span>counter.lm</span></div>
      <pre><code><span class="k">fn</span> make_counter():
    <span class="k">let</span> count = <span class="n">0</span>
    <span class="k">return</span> <span class="k">fn</span>():
        count = count + <span class="n">1</span>
        <span class="k">return</span> count

<span class="k">fn</span> main():
    <span class="k">let</span> next = make_counter()
    <span class="b">print</span>(next())          <span class="c"># 1</span>
    <span class="b">print</span>(next())          <span class="c"># 2</span>
    <span class="b">print</span>(<span class="n">2</span> ** <span class="n">10</span>)         <span class="c"># 1024</span>
    <span class="b">print</span>(<span class="s">"ell"</span> <span class="k">in</span> <span class="s">"hello"</span>)  <span class="c"># true</span></code></pre>
    </div>
  </div>

  <div class="stats">
    <div class="stat"><div class="num">~1.0&times;</div><div class="lbl">of C on float loops</div></div>
    <div class="stat"><div class="num">0</div><div class="lbl">external dependencies</div></div>
    <div class="stat"><div class="num">2</div><div class="lbl">byte-identical backends</div></div>
    <div class="stat"><div class="num">x86-64</div><div class="lbl">native executables</div></div>
  </div>
</section>

<div class="section-head reveal">
  <h2>Why Lumen</h2>
  <p>Small enough to understand, fast enough to ship.</p>
</div>
<section class="features">
  <div class="feature reveal"><span class="ic">{ICON[bolt]}</span><h3>Compiles to native</h3>
    <p>A real x86-64 backend emits a standalone executable. No LLVM, no external IR, just a parser, optimizer, and code generator.</p></div>
  <div class="feature reveal"><span class="ic">{ICON[link]}</span><h3>Two backends, one result</h3>
    <p>A tree-walking interpreter and the native compiler are held to byte-identical output by a differential test suite.</p></div>
  <div class="feature reveal"><span class="ic">{ICON[gauge]}</span><h3>Fast where it counts</h3>
    <p>NaN-boxed values, and proven integers and floats stay unboxed in generated machine code, so numeric loops run close to C.</p></div>
  <div class="feature reveal"><span class="ic">{ICON[puzzle]}</span><h3>Familiar syntax</h3>
    <p>Indentation blocks, <code>fn</code>, closures, structs with methods, f-strings, modules, and a small standard library.</p></div>
  <div class="feature reveal"><span class="ic">{ICON[plug]}</span><h3>Native C FFI</h3>
    <p>Call into C and the Windows API with <code>extern</code>, including Win32 and COM, straight from Lumen.</p></div>
  <div class="feature reveal"><span class="ic">{ICON[alert]}</span><h3>Readable errors</h3>
    <p>Uncaught faults report the exact source line in both the interpreter and the compiled binary.</p></div>
</section>

<div class="section-head reveal">
  <h2>Up and running in a minute</h2>
  <p>Grab the installer, or build from source.</p>
</div>

<h3 id="install" class="reveal">Install on Windows</h3>
<p class="reveal">The quickest way: download the installer, run it, and it puts <code>lumen</code> on your
PATH (and can add the VS Code extension too). One click, no toolchain required.</p>
<p class="reveal">
  <a class="btn btn-primary" href="https://github.com/JamesKnight0001/Lumen_installer/releases/latest/download/LumenInstaller.exe">Download LumenInstaller.exe &darr;</a>
</p>

<h3 id="build" class="reveal">Build from source</h3>
<p class="reveal">Prefer to build it yourself? You need Rust (via rustup) and a C toolchain
(<code>gcc</code> or <code>clang</code>) for assembling and linking.</p>
<div class="codewrap reveal"><pre class="code"><code>git clone https://github.com/JamesKnight0001/Lumen
<span class="k">cd</span> Lumen/compiler
cargo build --release</code></pre></div>

<h3 id="hello" class="reveal">Run a program</h3>
<div class="codewrap reveal"><pre class="code"><code><span class="c"># interpret</span>
lumen run examples/01_hello.lm

<span class="c"># compile to a native executable</span>
lumen build examples/01_hello.lm -o hello.exe
./hello.exe

<span class="c"># or jump into the REPL</span>
lumen repl</code></pre></div>

<div class="section-head reveal">
  <h2>Keep reading</h2>
  <p>The docs cover the language end to end.</p>
</div>
<section class="features reveal">
  <a class="feature" href="overview.html"><span class="ic">{ICON[compass]}</span><h3>Overview &rarr;</h3><p>The language at a glance, with a quick tour of the syntax.</p></a>
  <a class="feature" href="two-backends.html"><span class="ic">{ICON[scale]}</span><h3>The two backends &rarr;</h3><p>How interpret and compile stay perfectly in sync.</p></a>
  <a class="feature" href="basics.html"><span class="ic">{ICON[book]}</span><h3>Syntax reference &rarr;</h3><p>Every feature, each with runnable examples.</p></a>
  <a class="feature" href="stdlib.html"><span class="ic">{ICON[toolbox]}</span><h3>Standard library &rarr;</h3><p><code>math</code>, <code>os</code>, <code>rand</code>, <code>json</code>, <code>time</code>, <code>net</code>, and the builtins.</p></a>
</section>
"""

LANDING = _LANDING_TPL.format(ICON=ICON)
