JS = r"""
(function(){
  // mobile menu
  var btn = document.getElementById('menu-btn');
  var sb = document.getElementById('sidebar');
  if (btn && sb){
    btn.addEventListener('click', function(){ sb.classList.toggle('open'); });
    sb.addEventListener('click', function(e){ if (e.target.tagName === 'A') sb.classList.remove('open'); });
  }

  // copy buttons on code blocks
  document.querySelectorAll('.doc pre.code').forEach(function(pre){
    if (pre.closest('.window')) return;            // skip hero window
    var wrap = pre.parentNode;
    if (!wrap.classList.contains('codewrap')){
      var w = document.createElement('div'); w.className = 'codewrap';
      pre.parentNode.insertBefore(w, pre); w.appendChild(pre); wrap = w;
    }
    var b = document.createElement('button');
    b.className = 'copy-btn'; b.textContent = 'Copy';
    b.addEventListener('click', function(){
      navigator.clipboard.writeText(pre.innerText).then(function(){
        b.textContent = 'Copied'; b.classList.add('done');
        setTimeout(function(){ b.textContent = 'Copy'; b.classList.remove('done'); }, 1400);
      });
    });
    wrap.appendChild(b);
  });

  // reveal on scroll (with safe fallback: never leave content hidden)
  var rev = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  function showAll(){ rev.forEach(function(el){ el.classList.add('in'); }); }
  if (rev.length){
    if (!('IntersectionObserver' in window) ||
        (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)){
      showAll();
    } else {
      var ro = new IntersectionObserver(function(es){
        es.forEach(function(e){ if (e.isIntersecting){ e.target.classList.add('in'); ro.unobserve(e.target); } });
      }, {rootMargin:'0px 0px -6% 0px'});
      rev.forEach(function(el){ ro.observe(el); });
      setTimeout(showAll, 1200);
    }
  }

  // TOC scroll-spy
  var heads = Array.prototype.slice.call(document.querySelectorAll('.doc h2[id]'));
  var links = {};
  document.querySelectorAll('.toc a').forEach(function(a){ links[a.getAttribute('href').slice(1)] = a; });
  if (heads.length){
    var obs = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        var a = links[en.target.id];
        if (a && en.isIntersecting){
          Object.values(links).forEach(function(x){ x.classList.remove('on'); });
          a.classList.add('on');
        }
      });
    }, {rootMargin:'-12% 0px -78% 0px'});
    heads.forEach(function(h){ obs.observe(h); });
  }

  // ===== command-palette search =====
  var idx = window.SEARCH_INDEX || [];
  var overlay = document.getElementById('search-overlay');
  var trigger = document.getElementById('search-btn');
  var input = document.getElementById('search-input');
  var list = document.getElementById('search-results');
  var empty = document.getElementById('search-empty');
  var sel = -1, hits = [];

  function esc(s){ return s.replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function mark(text, q){
    if (!q) return esc(text);
    var i = text.toLowerCase().indexOf(q.toLowerCase());
    if (i < 0) return esc(text);
    return esc(text.slice(0, i)) + '<mark>' + esc(text.slice(i, i + q.length)) + '</mark>' + esc(text.slice(i + q.length));
  }
  // excerpt centered on the first match
  function snip(text, q){
    if (!q) return text.slice(0, 90);
    var i = text.toLowerCase().indexOf(q.toLowerCase());
    if (i < 0) return text.slice(0, 90);
    var start = Math.max(0, i - 34);
    return (start ? '\u2026' : '') + text.slice(start, start + 90);
  }

  function search(q){
    q = q.trim();
    hits = [];
    if (q){
      var ql = q.toLowerCase();
      idx.forEach(function(p){
        var inTitle = p.t.toLowerCase().indexOf(ql);
        var inBody = (p.x || '').toLowerCase().indexOf(ql);
        var head = null;
        (p.h || []).forEach(function(h){ if (!head && h[1].toLowerCase().indexOf(ql) >= 0) head = h; });
        if (inTitle >= 0 || inBody >= 0 || head){
          // rank: title hit > heading hit > body hit
          var score = inTitle >= 0 ? 0 : head ? 1 : 2;
          hits.push({ p:p, score:score, head:head });
        }
      });
      hits.sort(function(a,b){ return a.score - b.score; });
      hits = hits.slice(0, 8);
    }
    render(q);
  }

  function render(q){
    list.innerHTML = '';
    sel = hits.length ? 0 : -1;
    if (!hits.length){ empty.hidden = !q; return; }
    empty.hidden = true;
    hits.forEach(function(h, i){
      var p = h.p;
      var url = h.head ? p.u + '#' + h.head[0] : p.u;
      var title = h.head ? p.t + ' \u203a ' + h.head[1] : p.t;
      var li = document.createElement('li');
      li.innerHTML = '<a href="' + url + '" class="' + (i === 0 ? 'sel' : '') + '">' +
        '<div class="r-sec">' + esc(p.s) + '</div>' +
        '<div class="r-title">' + mark(title, q) + '</div>' +
        '<div class="r-ex">' + mark(snip(p.x || '', q), q) + '</div></a>';
      list.appendChild(li);
    });
  }

  function open(){
    if (!overlay) return;
    overlay.hidden = false;
    input.value = ''; search('');
    setTimeout(function(){ input.focus(); }, 10);
  }
  function close(){ if (overlay) overlay.hidden = true; }

  function move(d){
    var as = list.querySelectorAll('a');
    if (!as.length) return;
    as[sel] && as[sel].classList.remove('sel');
    sel = (sel + d + as.length) % as.length;
    as[sel].classList.add('sel');
    as[sel].scrollIntoView({ block:'nearest' });
  }

  if (trigger) trigger.addEventListener('click', open);
  if (input){
    input.addEventListener('input', function(){ search(input.value); });
    overlay.addEventListener('click', function(e){ if (e.target === overlay) close(); });
  }
  document.addEventListener('keydown', function(e){
    var openNow = overlay && !overlay.hidden;
    if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)){ e.preventDefault(); openNow ? close() : open(); return; }
    if (e.key === '/' && !openNow && !/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)){ e.preventDefault(); open(); return; }
    if (!openNow) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowDown'){ e.preventDefault(); move(1); }
    else if (e.key === 'ArrowUp'){ e.preventDefault(); move(-1); }
    else if (e.key === 'Enter'){ var a = list.querySelectorAll('a')[sel]; if (a){ window.location.href = a.getAttribute('href'); } }
  });
})();
"""
