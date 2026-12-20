(function () {
  var GATE_LINK = 'https://link-target.net/9477529/0O6N4rewDhe2';
  var WAIT = 10;
  var KEY = 'vaultUnlockedAt';
  if (location.hash === '#admin') return;
  if (location.hash === '#done') { try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {} return; }
  try { if (Date.now() - parseInt(localStorage.getItem(KEY) || '0', 10) < 30 * 60 * 1000) return; } catch (e) {}
  if (!/^https?:\/\//i.test(GATE_LINK)) return;

  var st = document.createElement('style');
  st.textContent = [
    '#gate{position:fixed;inset:0;z-index:9999;background:radial-gradient(circle at 50% 20%,#0d2250,#050b1f 70%);display:flex;align-items:center;justify-content:center;padding:16px;font-family:system-ui,sans-serif;color:#e8eefc}',
    '#gate .gc{max-width:400px;width:100%;background:#0a1330;border:1px solid #1f3a7a;border-radius:18px;padding:24px 20px;text-align:center;box-shadow:0 0 40px #2f6bff40;animation:gin .5s ease}',
    '#gate .gl{width:64px;height:64px;margin:0 auto 12px;border-radius:50%;background:#12264f;display:flex;align-items:center;justify-content:center;font-size:30px;box-shadow:0 0 24px #3d8bff88;animation:gpulse 2s ease-in-out infinite}',
    '#gate h2{margin:0 0 6px;font-size:1.4rem}',
    '#gate .gt{color:#8fb4ff;margin:0 0 14px;font-size:.95rem}',
    '#gate .gs{display:flex;align-items:center;gap:12px;text-align:left;background:#0e1a3d;border:1px solid #1a2f66;border-radius:12px;padding:10px 12px;margin-top:10px;opacity:.5;transition:.3s}',
    '#gate .gs.on{opacity:1;border-color:#3d8bff;box-shadow:0 0 14px #3d8bff55}',
    '#gate .gs.ok{opacity:1;border-color:#2fd48a}',
    '#gate .gn{width:28px;height:28px;border-radius:50%;background:#1a2f66;display:flex;align-items:center;justify-content:center;font-weight:700;flex:none}',
    '#gate .gs.ok .gn{background:#2fd48a;color:#04210f}',
    '#gate .gx{flex:1;font-size:.95rem}',
    '#gate .gbar{height:8px;background:#12264f;border-radius:8px;overflow:hidden;margin-top:8px}',
    '#gate .gbar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#3d8bff,#7fb2ff);border-radius:8px;box-shadow:0 0 10px #3d8bff}',
    '#gate .gb{display:block;width:100%;border:0;border-radius:12px;padding:14px;font-size:1rem;font-weight:700;color:#fff;margin-top:14px;background:linear-gradient(90deg,#2f6bff,#5aa2ff);box-shadow:0 0 20px #2f6bff88;cursor:pointer}',
    '#gate .gb:disabled{background:#16223f;box-shadow:none;opacity:.6;cursor:default}',
    '#gate .gb.ready{animation:gpulse 1.4s ease-in-out infinite}',
    '@keyframes gin{from{opacity:0;transform:translateY(16px) scale(.97)}}',
    '@keyframes gpulse{50%{box-shadow:0 0 34px #5aa2ffcc}}'
  ].join('');
  document.head.appendChild(st);

  var o = document.createElement('div');
  o.id = 'gate';
  o.innerHTML = '<div class="gc"><div class="gl">&#128274;</div>' +
    '<h2>Unlock the Vault</h2>' +
    '<p class="gt">Complete the steps below to continue.</p>' +
    '<div class="gs on" id="gs1"><span class="gn">1</span><span class="gx">Open the link</span></div>' +
    '<div class="gs" id="gs2"><span class="gn">2</span><span class="gx"><span id="gTxt">Wait for it to finish</span><div class="gbar"><i id="gBar"></i></div></span></div>' +
    '<div class="gs" id="gs3"><span class="gn">3</span><span class="gx">Continue to the Vault</span></div>' +
    '<button id="gStep" class="gb">Open link</button>' +
    '<button id="gGo" class="gb" disabled>Continue</button></div>';
  document.body.appendChild(o);

  var step = document.getElementById('gStep'), go = document.getElementById('gGo'), started = false;
  var s1 = document.getElementById('gs1'), s2 = document.getElementById('gs2'), s3 = document.getElementById('gs3');
  var bar = document.getElementById('gBar'), txt = document.getElementById('gTxt');
  function ok(el) { el.className = 'gs ok'; el.querySelector('.gn').textContent = '\u2713'; }

  step.onclick = function () {
    window.open(GATE_LINK, '_blank');
    step.textContent = 'Open link again';
    if (started) return;
    started = true;
    ok(s1);
    s2.className = 'gs on';
    bar.style.transition = 'width ' + WAIT + 's linear';
    setTimeout(function () { bar.style.width = '100%'; }, 50);
    var n = WAIT;
    txt.textContent = 'Please wait ' + n + 's';
    var iv = setInterval(function () {
      n--;
      if (n > 0) { txt.textContent = 'Please wait ' + n + 's'; return; }
      clearInterval(iv);
      txt.textContent = 'Done!';
      ok(s2);
      s3.className = 'gs on';
      go.disabled = false;
      go.className = 'gb ready';
    }, 1000);
  };
  go.onclick = function () {
    try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {}
    o.remove();
  };
})();(function () {
  var data = null;
  function apply() {
    var list = document.getElementById('list');
    if (!list || !data || location.hash === '#admin') return;
    var cards = list.children;
    for (var i = 0; i < cards.length && i < data.length; i++) {
      var b = data[i], c = cards[i];
      if (!b || !b.text || !/^https?:\/\//i.test(b.link || '') || c.querySelector('.desc')) continue;
      var h = c.querySelector('h2');
      if (!h) continue;
      var p = document.createElement('p');
      p.className = 'desc';
      p.textContent = b.text;
      p.style.cssText = 'color:#8b90a0;margin:0 0 10px;white-space:pre-wrap;';
      h.insertAdjacentElement('afterend', p);
    }
  }
  fetch('/api/boxes', { cache: 'no-store' })
    .then(function (r) { return r.json(); })
    .then(function (d) { data = Array.isArray(d) ? d : []; apply(); })
    .catch(function () {});
  var list = document.getElementById('list');
  if (list) new MutationObserver(apply).observe(list, { childList: true });
})();
