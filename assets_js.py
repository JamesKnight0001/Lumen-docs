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
      // safety net: anything still hidden after 2.5s gets shown
      setTimeout(function(){
        rev.forEach(function(el){
          var r = el.getBoundingClientRect();
          if (r.top < window.innerHeight + 200) el.classList.add('in');
        });
      }, 2500);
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
})();
"""
