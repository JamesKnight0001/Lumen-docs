CSS = r"""
:root{
  --bg:#0b0d10; --bg-2:#0e1116; --panel:#13161c; --panel-2:#181c24;
  --border:#222831; --border-soft:#1a1f27; --ring:#2b3440;
  --fg:#e9edf2; --fg-dim:#a3afbd; --fg-faint:#67727f;
  --accent:#7c9cff; --accent-2:#a78bfa; --accent-3:#34d3b4;
  --accent-soft:rgba(124,156,255,.14); --accent-line:rgba(124,156,255,.5);
  --glow:rgba(124,156,255,.16); --glow-2:rgba(167,139,250,.13);
  --k:#ff8a9b; --s:#79e0a6; --n:#ffce73; --b:#c3acff; --c:#5d6b78; --op:#86b8ff;
  --radius:12px; --radius-sm:8px; --maxw:760px;
  --shadow:0 16px 48px -16px rgba(0,0,0,.7);
  --shadow-lg:0 30px 90px -24px rgba(0,0,0,.85);
}
*{box-sizing:border-box}
html{scroll-behavior:smooth; -webkit-text-size-adjust:100%; scroll-padding-top:86px}
body{
  margin:0; background:var(--bg); color:var(--fg);
  font-family:'Inter',system-ui,-apple-system,Segoe UI,Roboto,sans-serif;
  font-size:16px; line-height:1.72; -webkit-font-smoothing:antialiased;
  font-feature-settings:"cv02","cv03","cv04","ss01"; letter-spacing:-.003em;
}
/* subtle ambient wash, no grid - keeps it calm + modern */
body::before{
  content:""; position:fixed; inset:0; z-index:-1; pointer-events:none;
  background:
    radial-gradient(820px 520px at 82% -10%, var(--glow-2), transparent 62%),
    radial-gradient(900px 600px at 6% -6%, var(--glow), transparent 58%);
}
a{color:var(--accent); text-decoration:none; transition:color .15s}
a:hover{color:#a4bcff}
code,pre,.code,kbd{font-family:'JetBrains Mono',ui-monospace,Menlo,Consolas,monospace}
::selection{background:rgba(124,156,255,.28); color:#fff}

*::-webkit-scrollbar{width:11px;height:11px}
*::-webkit-scrollbar-thumb{background:#222a34; border-radius:8px; border:3px solid var(--bg)}
*::-webkit-scrollbar-thumb:hover{background:#2e3845}

/* ===== top bar ===== */
.topbar{
  position:sticky; top:0; z-index:40; display:flex; align-items:center; gap:18px;
  padding:0 24px; height:60px; background:rgba(11,13,16,.78);
  backdrop-filter:blur(18px) saturate(170%); border-bottom:1px solid var(--border);
}
.brand{display:flex; align-items:center; gap:10px; font-weight:750; font-size:17.5px; color:var(--fg); letter-spacing:-.02em}
.brand:hover{color:var(--fg)}
.logo{width:34px; height:34px; object-fit:contain; filter:drop-shadow(0 0 10px rgba(255,255,90,.3))}

/* command-palette style search trigger */
.search-trigger{
  display:flex; align-items:center; gap:9px; margin-left:14px; padding:7px 12px;
  min-width:230px; background:var(--panel); border:1px solid var(--border);
  border-radius:10px; color:var(--fg-faint); font-size:13.5px; cursor:pointer;
  font-family:inherit; transition:border-color .15s,background .15s,color .15s;
}
.search-trigger:hover{border-color:var(--ring); color:var(--fg-dim); background:var(--panel-2)}
.search-trigger svg{flex:none}
.search-trigger span{margin-right:auto}
.search-trigger kbd{
  font-size:11px; padding:2px 6px; border:1px solid var(--border); border-radius:5px;
  background:var(--bg-2); color:var(--fg-faint);
}

.topnav{margin-left:auto; display:flex; gap:6px; align-items:center}
.topnav a{color:var(--fg-dim); font-weight:500; padding:7px 12px; border-radius:8px; font-size:14.5px}
.topnav a:hover{color:var(--fg); background:var(--panel)}
.topnav a.gh{border:1px solid var(--border); display:flex; gap:7px; align-items:center}
.topnav a.gh:hover{border-color:var(--ring)}
#menu-btn{display:none; background:none; border:0; color:var(--fg); font-size:23px; cursor:pointer}

/* ===== layout ===== */
.layout{display:grid; grid-template-columns:270px minmax(0,1fr) 220px; max-width:1480px; margin:0 auto}
.sidebar{
  position:sticky; top:60px; align-self:start; height:calc(100vh - 60px);
  overflow-y:auto; padding:28px 16px 60px; border-right:1px solid var(--border);
}
.nav-section{font-size:11px; text-transform:uppercase; letter-spacing:.11em; color:var(--fg-faint); font-weight:700; margin:22px 12px 7px}
.nav-section:first-child{margin-top:0}
.sidebar ul{list-style:none; margin:0; padding:0}
.sidebar li a{
  display:block; padding:6.5px 13px; border-radius:8px; color:var(--fg-dim);
  font-size:14px; font-weight:450; transition:background .14s,color .14s;
}
.sidebar li a:hover{background:var(--panel); color:var(--fg)}
.sidebar li a.active{background:var(--accent-soft); color:#cdd9ff; font-weight:600; box-shadow:inset 2px 0 0 var(--accent)}

.content{padding:46px 60px 100px; min-width:0}
.doc{max-width:var(--maxw); animation:rise .45s cubic-bezier(.2,.7,.3,1) both}
@keyframes rise{from{opacity:0; transform:translateY(8px)}to{opacity:1; transform:none}}

/* breadcrumbs */
.crumbs{display:flex; align-items:center; gap:9px; font-size:13px; color:var(--fg-faint); margin:0 0 22px}
.crumbs a{color:var(--fg-faint)}
.crumbs a:hover{color:var(--fg-dim)}
.crumbs .cur{color:var(--fg-dim)}
.crumbs span{color:var(--border)}

/* on-page TOC */
.toc{position:sticky; top:60px; align-self:start; height:calc(100vh - 60px); overflow-y:auto; padding:46px 18px; font-size:13px}
.toc-title{color:var(--fg-faint); text-transform:uppercase; letter-spacing:.1em; font-size:10.5px; font-weight:700; margin-bottom:12px}
.toc ul{list-style:none; margin:0; padding:0}
.toc li a{display:block; padding:5px 0 5px 14px; color:var(--fg-faint); border-left:2px solid var(--border); transition:color .15s,border-color .15s; line-height:1.4}
.toc li a:hover{color:var(--fg-dim)}
.toc li a.on{color:var(--accent); border-left-color:var(--accent)}

/* ===== doc typography ===== */
.doc h1{font-size:37px; font-weight:780; margin:0 0 18px; letter-spacing:-.035em; line-height:1.12}
.doc h2{font-size:24px; font-weight:700; margin:48px 0 15px; padding-top:30px; border-top:1px solid var(--border); letter-spacing:-.02em}
.doc h3{font-size:18.5px; font-weight:640; margin:30px 0 9px; letter-spacing:-.01em; color:#dde6f0}
.doc h4{font-size:15.5px; font-weight:600; margin:22px 0 7px; color:var(--fg-dim)}
.doc p{margin:14px 0; color:#ccd6e1}
.doc strong{color:#fff; font-weight:640}
.doc em{color:#dde6f0}
.doc ul,.doc ol{margin:14px 0; padding-left:24px}
.doc li{margin:6px 0; color:#ccd6e1}
.doc li::marker{color:var(--accent)}
.doc hr{border:0; border-top:1px solid var(--border); margin:34px 0}
.anchor{opacity:0; margin-left:10px; color:var(--fg-faint); font-weight:400; transition:opacity .15s}
.doc h2:hover .anchor,.doc h3:hover .anchor{opacity:1}
.doc h2:hover .anchor:hover,.doc h3:hover .anchor:hover{color:var(--accent)}

/* inline code */
.doc :not(pre)>code{background:var(--panel-2); border:1px solid var(--border); border-radius:6px; padding:.13em .42em; font-size:.85em; color:#ffcf8f; white-space:nowrap}

/* ===== code blocks ===== */
.codewrap{position:relative; margin:22px 0}
.doc pre.code{
  background:#0c0f15; border:1px solid var(--border); border-radius:var(--radius);
  padding:18px 20px; overflow-x:auto; line-height:1.62; box-shadow:var(--shadow);
}
.doc pre.code code{background:none; border:0; padding:0; font-size:13.5px; color:#dbe5f0; white-space:pre}
/* language label (top-right, set from data-lang) */
.codewrap[data-lang]::before{
  content:attr(data-lang); position:absolute; top:0; right:14px; transform:translateY(-50%);
  font-family:'JetBrains Mono',monospace; font-size:10.5px; letter-spacing:.06em; text-transform:uppercase;
  color:var(--fg-faint); background:var(--panel-2); border:1px solid var(--border);
  padding:2px 9px; border-radius:999px;
}
.copy-btn{
  position:absolute; top:10px; right:10px; z-index:2; padding:5px 10px; font-size:12px;
  background:var(--panel-2); border:1px solid var(--border); border-radius:7px; color:var(--fg-dim);
  cursor:pointer; opacity:0; transition:opacity .15s,color .15s,border-color .15s; font-family:'Inter',sans-serif;
}
.codewrap:hover .copy-btn{opacity:1}
.copy-btn:hover{color:var(--fg); border-color:var(--ring)}
.copy-btn.done{color:var(--accent-3); border-color:var(--accent-3)}

/* syntax colors */
.code .k,.window .k{color:var(--k); font-weight:500} .code .s,.window .s{color:var(--s)} .code .n,.window .n{color:var(--n)}
.code .b,.window .b{color:var(--b)} .code .c,.window .c{color:var(--c); font-style:italic} .code .o,.window .o{color:var(--op)}

/* ===== tables ===== */
.table-wrap{overflow-x:auto; margin:22px 0; border:1px solid var(--border); border-radius:var(--radius)}
table{border-collapse:collapse; width:100%; font-size:14px}
th,td{text-align:left; padding:11px 16px; border-bottom:1px solid var(--border-soft)}
th{background:var(--panel-2); font-weight:640; color:#e8eef5; border-bottom:1px solid var(--border)}
td:first-child code,td:first-child{white-space:nowrap}
tr:last-child td{border-bottom:0}
tbody tr{transition:background .12s}
tbody tr:hover td{background:rgba(124,156,255,.04)}

blockquote{margin:22px 0; padding:13px 18px; border-left:3px solid var(--accent-2); background:var(--glow-2); border-radius:0 10px 10px 0; color:var(--fg-dim)}
blockquote p{margin:0}

/* ===== prev/next pager ===== */
.pager{display:grid; grid-template-columns:1fr 1fr; gap:14px; margin:56px 0 0; padding-top:30px; border-top:1px solid var(--border)}
.pager-link{
  display:flex; flex-direction:column; gap:3px; padding:15px 18px;
  border:1px solid var(--border); border-radius:var(--radius); background:var(--panel);
  transition:border-color .16s,background .16s,transform .16s;
}
.pager-link:hover{border-color:var(--ring); background:var(--panel-2); transform:translateY(-2px)}
.pager-link.next{text-align:right}
.pager-link .pl{font-size:12px; color:var(--fg-faint); font-weight:500}
.pager-link .pt{font-size:15px; color:var(--fg); font-weight:600}

.footer{display:flex; justify-content:space-between; gap:14px; flex-wrap:wrap; padding:28px 60px; border-top:1px solid var(--border); color:var(--fg-faint); font-size:14px; max-width:1480px; margin:0 auto}
.footer a{color:var(--fg-dim)}

/* ===== search modal ===== */
#search-overlay{position:fixed; inset:0; z-index:60; background:rgba(5,7,10,.62); backdrop-filter:blur(5px); display:flex; align-items:flex-start; justify-content:center; padding:14vh 20px 20px}
#search-overlay[hidden]{display:none}
.search-box{width:100%; max-width:600px; background:var(--bg-2); border:1px solid var(--ring); border-radius:14px; box-shadow:var(--shadow-lg); overflow:hidden; animation:pop .16s ease-out}
@keyframes pop{from{opacity:0; transform:translateY(-8px) scale(.98)}to{opacity:1; transform:none}}
.search-head{display:flex; align-items:center; gap:11px; padding:15px 17px; border-bottom:1px solid var(--border); color:var(--fg-faint)}
#search-input{flex:1; background:none; border:0; outline:0; color:var(--fg); font-size:16px; font-family:inherit}
#search-input::placeholder{color:var(--fg-faint)}
.search-head kbd{font-size:11px; padding:2px 7px; border:1px solid var(--border); border-radius:5px; background:var(--panel); color:var(--fg-faint)}
#search-results{list-style:none; margin:0; padding:8px; max-height:54vh; overflow-y:auto}
#search-results li{margin:0}
#search-results a{display:block; padding:11px 14px; border-radius:9px; color:var(--fg)}
#search-results a:hover,#search-results a.sel{background:var(--accent-soft)}
#search-results .r-sec{font-size:11px; color:var(--accent); text-transform:uppercase; letter-spacing:.07em; font-weight:600}
#search-results .r-title{font-size:15px; font-weight:600; margin:1px 0}
#search-results .r-ex{font-size:13px; color:var(--fg-faint); overflow:hidden; text-overflow:ellipsis; white-space:nowrap}
#search-results mark{background:rgba(124,156,255,.26); color:#fff; border-radius:3px; padding:0 1px}
.search-empty{padding:26px; text-align:center; color:var(--fg-faint); font-size:14px}

/* ===== landing ===== */
.hero{max-width:none; text-align:center; padding:56px 0 8px; animation:none}
.badge{
  display:inline-flex; align-items:center; gap:8px; padding:6px 15px; border:1px solid var(--border);
  border-radius:999px; font-size:13px; color:var(--fg-dim); margin-bottom:26px; background:var(--panel);
}
.badge .dot{width:7px; height:7px; border-radius:50%; background:var(--accent-3); box-shadow:0 0 10px var(--accent-3); animation:pulse 2s infinite}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
.hero h1{
  font-size:70px; line-height:1.04; letter-spacing:-.045em; margin:0 0 18px; font-weight:800;
  background:linear-gradient(180deg,#fff 38%,#9fb1c8);
  -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent;
}
.hero h1 .grad{background:linear-gradient(120deg,var(--accent),var(--accent-2) 58%,var(--accent-3));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.hero .sub{font-size:20px; color:var(--fg-dim); max-width:630px; margin:0 auto 32px; line-height:1.6}
.cta{display:flex; gap:12px; justify-content:center; flex-wrap:wrap}
.btn{display:inline-flex; align-items:center; gap:8px; padding:13px 25px; border-radius:11px; font-weight:600; font-size:15px; transition:transform .15s,box-shadow .2s,filter .2s,border-color .2s}
.btn:hover{transform:translateY(-2px)}
.btn-primary{background:linear-gradient(135deg,var(--accent),var(--accent-2)); color:#0b0d10; box-shadow:0 8px 26px -8px var(--glow), inset 0 1px 0 rgba(255,255,255,.32)}
.btn-primary:hover{filter:brightness(1.07); box-shadow:0 14px 36px -8px var(--glow); color:#0b0d10}
.btn-ghost{border:1px solid var(--border); color:var(--fg); background:var(--panel)}
.btn-ghost:hover{border-color:var(--accent); color:#fff}

.hero-code{max-width:650px; margin:42px auto 0; text-align:left}
.window{border:1px solid var(--border); border-radius:var(--radius); overflow:hidden; box-shadow:var(--shadow-lg); background:#0a0d14}
.window-bar{display:flex; align-items:center; gap:7px; padding:11px 15px; background:var(--panel-2); border-bottom:1px solid var(--border)}
.window-bar i{width:11px; height:11px; border-radius:50%; display:inline-block}
.window-bar i:nth-child(1){background:#ff5f57}.window-bar i:nth-child(2){background:#febc2e}.window-bar i:nth-child(3){background:#28c840}
.window-bar span{margin-left:10px; color:var(--fg-faint); font-size:12.5px; font-family:'JetBrains Mono',monospace}
.window pre{margin:0; border:0; box-shadow:none; border-radius:0; background:transparent; padding:20px 22px; overflow-x:auto; font-family:'JetBrains Mono',monospace; font-size:13.5px; line-height:1.7; color:#dbe5f0}

.stats{display:flex; justify-content:center; gap:46px; flex-wrap:wrap; margin:56px 0 10px; max-width:none}
.stat{text-align:center}
.stat .num{font-size:34px; font-weight:780; letter-spacing:-.03em; background:linear-gradient(135deg,var(--accent),var(--accent-3));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.stat .lbl{color:var(--fg-faint); font-size:13.5px; margin-top:2px}

.section-head{text-align:center; margin:70px 0 6px; max-width:none}
.section-head h2{border:0; padding:0; font-size:30px; letter-spacing:-.025em; margin:0}
.section-head p{color:var(--fg-dim); margin:8px 0 0}

.features{display:grid; grid-template-columns:repeat(auto-fit,minmax(250px,1fr)); gap:16px; margin:34px 0 10px; max-width:none}
.feature{
  position:relative; background:var(--panel); border:1px solid var(--border); border-radius:var(--radius);
  padding:23px; overflow:hidden; transition:transform .2s,border-color .2s,box-shadow .2s;
}
.feature::before{content:""; position:absolute; inset:0; border-radius:var(--radius); padding:1px; background:linear-gradient(135deg,var(--accent),transparent 42%); -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0); -webkit-mask-composite:xor; mask-composite:exclude; opacity:0; transition:opacity .2s}
.feature:hover{transform:translateY(-4px); border-color:transparent; box-shadow:var(--shadow)}
.feature:hover::before{opacity:1}
.feature .ic{display:grid; place-items:center; width:43px; height:43px; border-radius:11px; background:linear-gradient(135deg,var(--glow),var(--glow-2)); color:#9fc6ff; margin-bottom:14px}
.feature .ic svg{width:22px; height:22px}
.feature h3{margin:0 0 6px; font-size:16.5px; color:#fff}
.feature p{margin:0; color:var(--fg-dim); font-size:14.5px; line-height:1.6}

/* scroll reveal */
.js .reveal{opacity:0; transform:translateY(16px); transition:opacity .6s cubic-bezier(.2,.7,.3,1),transform .6s cubic-bezier(.2,.7,.3,1)}
.js .reveal.in{opacity:1; transform:none}
@media (prefers-reduced-motion:reduce){ .js .reveal{opacity:1; transform:none; transition:none} }

/* ===== responsive ===== */
@media (max-width:1120px){
  .layout{grid-template-columns:254px minmax(0,1fr)}
  .toc{display:none}
}
@media (max-width:860px){
  .layout{grid-template-columns:1fr}
  .sidebar{position:fixed; left:0; top:60px; width:286px; background:var(--bg-2); transform:translateX(-100%); transition:transform .22s; z-index:35; box-shadow:0 0 50px rgba(0,0,0,.6)}
  .sidebar.open{transform:translateX(0)}
  #menu-btn{display:block}
  .search-trigger{min-width:0; margin-left:auto}
  .search-trigger span,.search-trigger kbd{display:none}
  .topnav{display:none}
  .content{padding:30px 22px 72px}
  .pager{grid-template-columns:1fr}
  .hero{padding:34px 0 0}
  .hero h1{font-size:45px}
  .hero .sub{font-size:18px}
  .stats{gap:30px}
  .footer{padding:22px}
}
@media (max-width:480px){ .hero h1{font-size:37px} }
"""
