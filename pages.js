(function () {
  var isAdmin = location.hash === '#admin';
  var css = document.createElement('style');
  css.textContent = [
    '#vov{position:fixed;top:0;left:0;right:0;bottom:0;z-index:40;background:#050d1f;overflow-y:auto;padding:0 14px 110px;color:#e6efff}',
    '.bottomnav{z-index:100!important}.bottomnav button.on{color:#facc15}',
    '.vbar{position:sticky;top:0;padding:12px 0;background:#050d1f;z-index:2}',
    '.vback{background:transparent;border:1px solid #2a5bff;color:#9cc2ff;border-radius:12px;padding:8px 14px;font-weight:700}',
    '.vhero{width:100%;max-height:240px;object-fit:cover;border-radius:16px;margin-bottom:12px}',
    '.vtitle{font-size:22px;line-height:1.25;margin:6px 0 10px}',
    '.vbadges{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 10px}',
    '.vb{font-size:12px;font-weight:700;padding:4px 10px;border-radius:999px;border:1px solid}',
    '.vb-ok{color:#4ade80;border-color:#16a34a;background:rgba(22,163,74,.15)}',
    '.vb-bad{color:#f87171;border-color:#dc2626;background:rgba(220,38,38,.15)}',
    '.vb-key{color:#7db4ff;border-color:#2a5bff;background:rgba(42,91,255,.15)}',
    '.vnote{opacity:.8;font-size:14px}',
    '.vget{width:100%;margin:10px 0;padding:14px;border:0;border-radius:14px;font-weight:800;font-size:16px;color:#04101f;background:linear-gradient(90deg,#38bdf8,#facc15)}',
    '.vpre{background:#0a1630;border:1px solid #1c3b7a;border-radius:12px;padding:12px;max-height:260px;overflow:auto;white-space:pre-wrap;word-break:break-all;font-size:12px}',
    '.vh2{font-size:18px;margin:22px 0 10px}',
    '.vgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px}',
    '.vrel{background:#0a1630;border:1px solid #1c3b7a;border-radius:14px;padding:8px}',
    '.vrel img{width:100%;height:90px;object-fit:cover;border-radius:10px}',
    '.vrel div{font-size:13px;margin-top:6px;overflow:hidden;max-height:36px}',
    '.vcard{background:#0a1630;border:1px solid #1c3b7a;border-radius:14px;padding:14px;margin-bottom:10px}',
    '.vcard h3{margin:0 0 6px;font-size:16px}.vcard p{margin:0;font-size:14px;opacity:.85}',
    '.vchips{display:flex;gap:8px;overflow-x:auto;padding:4px 0 10px}',
    '.vchip{flex:0 0 auto;padding:8px 14px;border-radius:999px;border:1px solid #1c3b7a;background:#0a1630;color:#e6efff;font-weight:600}',
    '.vchip.on{border-color:#facc15;color:#facc15}',
    '.vsel{display:flex;gap:8px}.vsel select{flex:1}'
  ].join('');
  document.head.appendChild(css);

  function el(t, c, txt) {
    var e = document.createElement(t);
    if (c) e.className = c;
    if (txt != null) e.textContent = txt;
    return e;
  }
  function boxes() { return window.VAULT_BOXES || []; }
  function okImg(b) { return typeof b.img === 'string' && b.img.indexOf('data:image/') === 0; }

  var ov = el('div'); ov.id = 'vov'; ov.style.display = 'none';
  document.body.appendChild(ov);
  var open = false;
  function show(node) {
    ov.innerHTML = '';
    var bar = el('div', 'vbar');
    var back = el('button', 'vback', '← Back');
    back.onclick = function () { hide(); };
    bar.appendChild(back); ov.appendChild(bar); ov.appendChild(node);
    ov.style.display = 'block'; ov.scrollTop = 0;
    document.body.style.overflow = 'hidden';
    if (!open) { open = true; history.pushState({ v: 1 }, ''); }
  }
  function hide(fromPop) {
    var was = open; open = false;
    ov.style.display = 'none'; ov.innerHTML = '';
    document.body.style.overflow = '';
    if (was && !fromPop) history.back();
  }
  window.addEventListener('popstate', function () { if (open) hide(true); });
  window.VOverlay = { show: show, hide: hide, el: el };

  function badges(b) {
    var r = el('div', 'vbadges');
    var s = b.status || 'Working';
    r.appendChild(el('span', 'vb ' + (s === 'Working' ? 'vb-ok' : 'vb-bad'), (s === 'Working' ? '✓ ' : '✕ ') + s));
    r.appendChild(el('span', 'vb vb-key', b.key || 'No Key'));
    return r;
  }

  function copyText(t, btn) {
    function done() { btn.textContent = 'Copied!'; setTimeout(function () { btn.textContent = 'Copy script'; }, 1500); }
    function fb() {
      var ta = document.createElement('textarea');
      ta.value = t; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta); done();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, fb);
    else fb();
  }

  function showText(b, out) {
    out.appendChild(el('h2', 'vh2', 'Script unlocked!'));
    out.appendChild(el('pre', 'vpre', b.text || ''));
    var cp = el('button', 'vget', 'Copy script');
    cp.onclick = function () { copyText(b.text || '', cp); };
    var dl = el('button', 'vback', 'Download .txt');
    dl.onclick = function () {
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([b.text || ''], { type: 'text/plain' }));
      a.download = (b.title || 'script').replace(/[^a-z0-9_-]+/gi, '_') + '.txt';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
    };
    out.appendChild(cp); out.appendChild(dl);
  }
    function openPage(b) {
    var p = el('div');
    if (okImg(b)) { var im = el('img', 'vhero'); im.src = b.img; p.appendChild(im); }
    p.appendChild(el('h1', 'vtitle', b.title || 'Untitled'));
    p.appendChild(badges(b));
    p.appendChild(el('p', 'vnote', 'Tap Get Script below to unlock this script. It is free.'));
    var go = el('button', 'vget', '⬇ Get Script');
    var out = el('div');
    go.onclick = function () {
      var link = /^https?:\/\//i.test(b.link || '') ? b.link : '';
      if (b.video && window.openUnlock) { hide(); window.openUnlock(b); }
      else if (link) { window.location.href = link; }
      else { go.style.display = 'none'; showText(b, out); }
    };
    p.appendChild(go); p.appendChild(out);
    var rel = boxes().filter(function (x) { return x !== b; }).slice(0, 6);
    if (rel.length) {
      p.appendChild(el('h2', 'vh2', 'Related Scripts'));
      var g = el('div', 'vgrid');
      rel.forEach(function (x) {
        var c = el('div', 'vrel');
        if (okImg(x)) { var i2 = el('img'); i2.src = x.img; c.appendChild(i2); }
        c.appendChild(el('div', '', x.title || 'Untitled'));
        c.onclick = function () { openPage(x); };
        g.appendChild(c);
      });
      p.appendChild(g);
    }
    show(p);
  }

  function mk(opts, val, fn) {
    var s = document.createElement('select');
    opts.forEach(function (o) { var op = el('option', '', o); op.value = o; s.appendChild(op); });
    s.value = val; s.onchange = function () { fn(s.value); };
    return s;
  }

  function enhance(card, b) {
    card.setAttribute('data-e', '1');
    if (isAdmin) {
      var vid = card.querySelector('input[placeholder^="YouTube"]');
      if (!vid) return;
      var w = el('div', 'vsel');
      w.appendChild(mk(['Working', 'Not working'], b.status || 'Working', function (v) { b.status = v; }));
      w.appendChild(mk(['No Key', 'Key'], b.key || 'No Key', function (v) { b.key = v; }));
      vid.parentNode.insertBefore(w, vid.nextSibling);
      return;
    }
    var h = card.querySelector('h2');
    if (h) h.parentNode.insertBefore(badges(b), h.nextSibling);
    var pre = card.querySelector('pre'); if (pre) pre.style.display = 'none';
    var bt = card.querySelectorAll('button');
    if (bt.length > 1) Array.prototype.forEach.call(bt, function (x) { if (x.textContent === 'Copy') x.style.display = 'none'; });
    card.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation(); openPage(b);
    }, true);
  }

  var chipSig = '';
  function chips() {
    var q = document.getElementById('q');
    if (isAdmin || !q) return;
    var names = [];
    boxes().forEach(function (b) {
      var n = (b.title || '').split(/ - | \| /)[0].split(' ').slice(0, 2).join(' ').trim();
      if (n && names.indexOf(n) < 0 && names.length < 6) names.push(n);
    });
    var sig = names.join('|');
    if (sig === chipSig) return;
    chipSig = sig;
    var wrap = document.getElementById('vchips');
    if (!wrap) {
      wrap = el('div', 'vchips'); wrap.id = 'vchips';
      q.parentNode.parentNode.insertBefore(wrap, q.parentNode.nextSibling);
    }
    wrap.innerHTML = '';
    names.forEach(function (n) {
      var c = el('button', 'vchip', n);
      c.onclick = function () {
        var on = q.value === n;
        q.value = on ? '' : n;
        q.dispatchEvent(new Event('input'));
        Array.prototype.forEach.call(wrap.children, function (x) { x.classList.remove('on'); });
        if (!on) c.classList.add('on');
      };
      wrap.appendChild(c);
    });
  }

  function scan() {
    var list = document.getElementById('list');
    var latest = document.getElementById('latest');
    [list, latest].forEach(function (box) {
      if (!box) return;
      Array.prototype.forEach.call(box.children, function (card, i) {
        if (card.getAttribute('data-e') || !card.classList.contains('box')) return;
        var b = box === list ? boxes()[i] : null;
        if (!b) {
          var t = (card.querySelector('h2') || {}).textContent;
          b = boxes().filter(function (x) { return (x.title || 'Untitled') === t; })[0];
        }
        if (b) enhance(card, b);
      });
    });
    chips();
  }
  var mo = new MutationObserver(scan);
  ['list', 'latest'].forEach(function (id) {
    var n = document.getElementById(id);
    if (n) mo.observe(n, { childList: true });
  });  var YT = /(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/;
  function vid(s) { var m = YT.exec(s || ''); return m ? m[1] : ''; }
  (function () {
    if (isAdmin) return;
    var id = vid(new URLSearchParams(location.search).get('video'));
    try {
      if (id) localStorage.setItem('vaultGoVideo', id + '|' + Date.now());
      else if (location.hash === '#done') {
        var s = (localStorage.getItem('vaultGoVideo') || '').split('|');
        if (Date.now() - Number(s[1]) < 7200000) id = s[0];
      }
    } catch (e) {}
    if (!id) return;
    var tries = 0;
    var t = setInterval(function () {
      var b = boxes().filter(function (x) { return vid(x.video) === id; })[0];
      if (b) openPage(b);
      if (b || ++tries > 50) clearInterval(t);
    }, 300);
  })();
  scan();
})();
