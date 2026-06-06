CSS = r"""
:root{
  --bg:#080a0f; --bg-2:#0b0e15; --panel:#0f131c; --panel-2:#141a25;
  --border:#1c2533; --border-soft:#161d28;
  --fg:#eef2f7; --fg-dim:#9bb0c4; --fg-faint:#5f7184;
  --accent:#5e9eff; --accent-2:#b07bff; --accent-3:#3ee0c4;
  --glow:rgba(94,158,255,.18); --glow-2:rgba(176,123,255,.16);
  --k:#ff7b8a; --s:#6ee7a8; --n:#ffd479; --b:#c4a5ff; --c:#566373; --op:#7fb4ff;
  --radius:14px; --radius-sm:9px; --maxw:800px;
  --shadow:0 14px 50px -12px rgba(0,0,0,.7);
}
*{box-sizing:border-box}
html{scroll-behavior:smooth; -webkit-text-size-adjust:100%}
body{
  margin:0; background:var(--bg); color:var(--fg);
  font-family:'Inter',system-ui,-apple-system,Segoe UI,Roboto,sans-serif;
  font-size:16px; line-height:1.7; -webkit-font-smoothing:antialiased;
  font-feature-settings:"cv02","cv03","cv04","ss01"; letter-spacing:-.003em;
}
/* ambient background glow + grid */
body::before{
  content:""; position:fixed; inset:0; z-index:-2; pointer-events:none;
  background:
    radial-gradient(700px 500px at 78% -8%, var(--glow-2), transparent 60%),
    radial-gradient(800px 600px at 12% 0%, var(--glow), transparent 55%);
}
body::after{
  content:""; position:fixed; inset:0; z-index:-1; pointer-events:none; opacity:.4;
  background-image:linear-gradient(var(--border-soft) 1px,transparent 1px),
    linear-gradient(90deg,var(--border-soft) 1px,transparent 1px);
  background-size:46px 46px;
  -webkit-mask-image:radial-gradient(ellipse 80% 50% at 50% 0%,#000 30%,transparent 75%);
  mask-image:radial-gradient(ellipse 80% 50% at 50% 0%,#000 30%,transparent 75%);
}
a{color:var(--accent); text-decoration:none; transition:color .15s}
a:hover{color:#8dc0ff}
code,pre,.code{font-family:'JetBrains Mono',ui-monospace,Menlo,Consolas,monospace}
::selection{background:rgba(94,158,255,.3); color:#fff}

/* scrollbars */
*::-webkit-scrollbar{width:10px;height:10px}
*::-webkit-scrollbar-thumb{background:#1d2735; border-radius:8px; border:2px solid var(--bg)}
*::-webkit-scrollbar-thumb:hover{background:#2a3950}

/* top bar */
.topbar{
  position:sticky; top:0; z-index:40; display:flex; align-items:center; gap:20px;
  padding:0 26px; height:62px; background:rgba(8,10,15,.72);
  backdrop-filter:blur(16px) saturate(160%); border-bottom:1px solid var(--border);
}
.brand{display:flex; align-items:center; gap:10px; font-weight:700; font-size:18.5px; color:var(--fg); letter-spacing:-.02em}
.brand:hover{color:var(--fg)}
.logo{
  width:38px; height:38px; object-fit:contain;
  filter:drop-shadow(0 0 12px rgba(255,255,90,.35));
}
.topnav{margin-left:auto; display:flex; gap:8px; align-items:center}
.topnav a{color:var(--fg-dim); font-weight:500; padding:7px 13px; border-radius:8px; font-size:14.5px}
.topnav a:hover{color:var(--fg); background:var(--panel)}
.topnav a.gh{border:1px solid var(--border); display:flex; gap:7px; align-items:center}
.topnav a.gh:hover{border-color:#2a3950}
#menu-btn{display:none; margin-left:auto; background:none; border:0; color:var(--fg); font-size:23px; cursor:pointer}

/* layout */
.layout{display:grid; grid-template-columns:264px minmax(0,1fr) 210px; max-width:1440px; margin:0 auto}
.sidebar{
  position:sticky; top:62px; align-self:start; height:calc(100vh - 62px);
  overflow-y:auto; padding:30px 16px 60px; border-right:1px solid var(--border);
}
.nav-section{font-size:11.5px; text-transform:uppercase; letter-spacing:.1em; color:var(--fg-faint); font-weight:700; margin:24px 10px 8px}
.nav-section:first-child{margin-top:0}
.sidebar ul{list-style:none; margin:0; padding:0}
.sidebar li a{display:block; padding:6px 12px; border-radius:8px; color:var(--fg-dim); font-size:14.5px; font-weight:450; transition:background .14s,color .14s,padding .14s}
.sidebar li a:hover{background:var(--panel); color:var(--fg); padding-left:16px}
.sidebar li a.active{background:linear-gradient(90deg,var(--glow),transparent); color:#cfe2ff; font-weight:600; box-shadow:inset 2px 0 0 var(--accent)}

.content{padding:48px 56px 96px; min-width:0}
.doc{max-width:var(--maxw); animation:rise .5s cubic-bezier(.2,.7,.3,1) both}
@keyframes rise{from{opacity:0; transform:translateY(10px)}to{opacity:1; transform:none}}

.toc{position:sticky; top:62px; align-self:start; height:calc(100vh - 62px); overflow-y:auto; padding:48px 16px; font-size:13px}
.toc-title{color:var(--fg-faint); text-transform:uppercase; letter-spacing:.09em; font-size:11px; font-weight:700; margin-bottom:12px}
.toc ul{list-style:none; margin:0; padding:0}
.toc li a{display:block; padding:4px 0 4px 14px; color:var(--fg-faint); border-left:2px solid var(--border); transition:all .15s}
.toc li a:hover{color:var(--fg)}
.toc li a.on{color:var(--accent); border-left-color:var(--accent)}

/* doc typography */
.doc h1{font-size:38px; font-weight:750; margin:0 0 20px; letter-spacing:-.035em; line-height:1.1}
.doc h2{font-size:25px; font-weight:680; margin:50px 0 16px; padding-top:30px; border-top:1px solid var(--border); letter-spacing:-.02em}
.doc h3{font-size:19px; font-weight:620; margin:32px 0 10px; letter-spacing:-.01em; color:#dce6f1}
.doc h4{font-size:16px; font-weight:600; margin:24px 0 8px; color:var(--fg-dim)}
.doc p{margin:15px 0; color:#cdd9e5}
.doc strong{color:#fff; font-weight:650}
.doc em{color:#dce6f1}
.doc ul,.doc ol{margin:15px 0; padding-left:26px}
.doc li{margin:7px 0; color:#cdd9e5}
.doc li::marker{color:var(--accent)}
.doc hr{border:0; border-top:1px solid var(--border); margin:36px 0}
.anchor{opacity:0; margin-left:10px; color:var(--fg-faint); font-weight:400; transition:opacity .15s}
.doc h2:hover .anchor,.doc h3:hover .anchor{opacity:1}
.doc h2:hover .anchor:hover,.doc h3:hover .anchor:hover{color:var(--accent)}

/* inline code */
.doc :not(pre)>code{background:var(--panel-2); border:1px solid var(--border); border-radius:6px; padding:.13em .42em; font-size:.86em; color:#ffcf8f; white-space:nowrap}

/* code blocks */
.codewrap{position:relative; margin:22px 0}
.doc pre.code{
  background:linear-gradient(180deg,#0c1018,#0a0d14);
  border:1px solid var(--border); border-radius:var(--radius);
  padding:18px 20px; overflow-x:auto; line-height:1.6; box-shadow:var(--shadow);
}
.doc pre.code::before{
  content:""; position:absolute; top:0; left:0; right:0; height:1px;
  background:linear-gradient(90deg,transparent,var(--accent),var(--accent-2),transparent); opacity:.5;
}
.doc pre.code code{background:none; border:0; padding:0; font-size:13.5px; color:#dbe5f0; white-space:pre}
.copy-btn{
  position:absolute; top:9px; right:9px; z-index:2; padding:5px 10px; font-size:12px;
  background:var(--panel-2); border:1px solid var(--border); border-radius:7px; color:var(--fg-dim);
  cursor:pointer; opacity:0; transition:opacity .15s,color .15s,border-color .15s; font-family:'Inter',sans-serif;
}
.codewrap:hover .copy-btn{opacity:1}
.copy-btn:hover{color:var(--fg); border-color:#2a3950}
.copy-btn.done{color:var(--accent-3); border-color:var(--accent-3)}

/* syntax colors */
.code .k,.window .k{color:var(--k); font-weight:500} .code .s,.window .s{color:var(--s)} .code .n,.window .n{color:var(--n)}
.code .b,.window .b{color:var(--b)} .code .c,.window .c{color:var(--c); font-style:italic} .code .o,.window .o{color:var(--op)}

/* tables */
.table-wrap{overflow-x:auto; margin:22px 0; border:1px solid var(--border); border-radius:var(--radius); box-shadow:var(--shadow)}
table{border-collapse:collapse; width:100%; font-size:14px}
th,td{text-align:left; padding:11px 16px; border-bottom:1px solid var(--border-soft)}
th{background:var(--panel-2); font-weight:650; color:#e8eef5; border-bottom:1px solid var(--border)}
td:first-child code,td:first-child{white-space:nowrap}
tr:last-child td{border-bottom:0}
tbody tr{transition:background .12s}
tbody tr:hover td{background:rgba(94,158,255,.045)}

blockquote{margin:22px 0; padding:14px 20px; border-left:3px solid var(--accent-2); background:linear-gradient(90deg,var(--glow-2),transparent); border-radius:0 10px 10px 0; color:var(--fg-dim)}
blockquote p{margin:0}

.footer{display:flex; justify-content:space-between; gap:14px; flex-wrap:wrap; padding:30px 56px; border-top:1px solid var(--border); color:var(--fg-faint); font-size:14px; max-width:1440px; margin:0 auto}
.footer a{color:var(--fg-dim)}

/* ===== landing ===== */
.hero{max-width:none; text-align:center; padding:54px 0 8px; animation:none}
.badge{
  display:inline-flex; align-items:center; gap:8px; padding:6px 15px; border:1px solid var(--border);
  border-radius:999px; font-size:13px; color:var(--fg-dim); margin-bottom:26px;
  background:var(--panel); backdrop-filter:blur(8px);
}
.badge .dot{width:7px; height:7px; border-radius:50%; background:var(--accent-3); box-shadow:0 0 10px var(--accent-3); animation:pulse 2s infinite}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
.hero h1{
  font-size:72px; line-height:1.02; letter-spacing:-.045em; margin:0 0 18px; font-weight:800;
  background:linear-gradient(180deg,#fff 35%,#9fb6cd);
  -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent;
}
.hero h1 .grad{background:linear-gradient(120deg,var(--accent),var(--accent-2) 60%,var(--accent-3));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.hero .sub{font-size:21px; color:var(--fg-dim); max-width:640px; margin:0 auto 32px; line-height:1.6}
.cta{display:flex; gap:13px; justify-content:center; flex-wrap:wrap}
.btn{display:inline-flex; align-items:center; gap:8px; padding:13px 26px; border-radius:11px; font-weight:600; font-size:15.5px; transition:transform .15s,box-shadow .2s,filter .2s,border-color .2s}
.btn:hover{transform:translateY(-2px)}
.btn-primary{background:linear-gradient(135deg,var(--accent),var(--accent-2)); color:#080a0f; box-shadow:0 8px 28px -8px var(--glow), inset 0 1px 0 rgba(255,255,255,.35)}
.btn-primary:hover{filter:brightness(1.08); box-shadow:0 14px 38px -8px var(--glow); color:#080a0f}
.btn-ghost{border:1px solid var(--border); color:var(--fg); background:var(--panel)}
.btn-ghost:hover{border-color:var(--accent); color:#fff}

.hero-code{max-width:660px; margin:42px auto 0; text-align:left}
.window{border:1px solid var(--border); border-radius:var(--radius); overflow:hidden; box-shadow:0 30px 80px -20px rgba(0,0,0,.8); background:#0a0d14}
.window-bar{display:flex; align-items:center; gap:7px; padding:11px 15px; background:var(--panel-2); border-bottom:1px solid var(--border)}
.window-bar i{width:11px; height:11px; border-radius:50%; display:inline-block}
.window-bar i:nth-child(1){background:#ff5f57}.window-bar i:nth-child(2){background:#febc2e}.window-bar i:nth-child(3){background:#28c840}
.window-bar span{margin-left:10px; color:var(--fg-faint); font-size:12.5px; font-family:'JetBrains Mono',monospace}
.window pre{margin:0; border:0; box-shadow:none; border-radius:0; background:transparent; padding:20px 22px; overflow-x:auto; font-family:'JetBrains Mono',monospace; font-size:13.5px; line-height:1.7; color:#dbe5f0}
.window pre::before{display:none}

.stats{display:flex; justify-content:center; gap:46px; flex-wrap:wrap; margin:56px 0 10px; max-width:none}
.stat{text-align:center}
.stat .num{font-size:34px; font-weight:780; letter-spacing:-.03em; background:linear-gradient(135deg,var(--accent),var(--accent-3));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.stat .lbl{color:var(--fg-faint); font-size:13.5px; margin-top:2px}

.section-head{text-align:center; margin:70px 0 6px; max-width:none}
.section-head h2{border:0; padding:0; font-size:30px; letter-spacing:-.025em; margin:0}
.section-head p{color:var(--fg-dim); margin:8px 0 0}

.features{display:grid; grid-template-columns:repeat(auto-fit,minmax(250px,1fr)); gap:18px; margin:34px 0 10px; max-width:none}
.feature{
  position:relative; background:var(--panel); border:1px solid var(--border); border-radius:var(--radius);
  padding:24px; overflow:hidden; transition:transform .2s,border-color .2s,box-shadow .2s;
}
.feature::before{content:""; position:absolute; inset:0; border-radius:var(--radius); padding:1px; background:linear-gradient(135deg,var(--accent),transparent 40%); -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0); -webkit-mask-composite:xor; mask-composite:exclude; opacity:0; transition:opacity .2s}
.feature:hover{transform:translateY(-4px); border-color:transparent; box-shadow:var(--shadow)}
.feature:hover::before{opacity:1}
.feature .ic{display:grid; place-items:center; width:44px; height:44px; border-radius:11px; background:linear-gradient(135deg,var(--glow),var(--glow-2)); color:#9fc6ff; margin-bottom:14px}
.feature .ic svg{width:22px; height:22px}
.feature h3{margin:0 0 7px; font-size:17px; color:#fff}
.feature p{margin:0; color:var(--fg-dim); font-size:14.5px; line-height:1.6}

/* scroll reveal: hidden until JS adds .in. Only hide when JS is active (the
   <html class="js"> flag), so no-JS users still see everything. JS also has a
   safety net so content never stays hidden. */
.js .reveal{opacity:0; transform:translateY(16px); transition:opacity .6s cubic-bezier(.2,.7,.3,1),transform .6s cubic-bezier(.2,.7,.3,1)}
.js .reveal.in{opacity:1; transform:none}
@media (prefers-reduced-motion:reduce){ .js .reveal{opacity:1; transform:none; transition:none} }

@media (max-width:1100px){
  .layout{grid-template-columns:248px minmax(0,1fr)}
  .toc{display:none}
}
@media (max-width:820px){
  .layout{grid-template-columns:1fr}
  .sidebar{position:fixed; left:0; top:62px; width:284px; background:var(--bg-2); transform:translateX(-100%); transition:transform .22s; z-index:35; box-shadow:0 0 50px rgba(0,0,0,.6)}
  .sidebar.open{transform:translateX(0)}
  #menu-btn{display:block}
  .topnav{display:none}
  .content{padding:32px 22px 70px}
  .hero{padding:34px 0 0}
  .hero h1{font-size:46px}
  .hero .sub{font-size:18px}
  .stats{gap:30px}
  .footer{padding:22px}
}
@media (max-width:480px){ .hero h1{font-size:38px} }
"""
