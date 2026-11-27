(function () {
  var NEED = 30;
  var css = '.ul-wrap{position:fixed;inset:0;z-index:9999;overflow:auto;background:#050b1f;color:#e8f0ff;font-family:system-ui,sans-serif;padding:14px 14px 40px}'
    + '.ul-top{display:flex;align-items:center;gap:10px;margin-bottom:14px}.ul-top h1{font-size:17px;margin:0}'
    + '.ul-card{background:#0a1633;border:1px solid #1d4ed8;border-radius:16px;padding:14px;margin-bottom:14px;box-shadow:0 0 18px rgba(37,99,235,.35)}'
    + '.ul-card h2{margin:0 0 6px;font-size:18px}.ul-card p{margin:0 0 10px;color:#a9bce0;font-size:14px}'
    + '.ul-video{position:relative;padding-top:56.25%;border-radius:12px;overflow:hidden;background:#000}'
    + '.ul-video>*{position:absolute;inset:0;width:100%;height:100%}'
    + '.ul-bar{height:6px;border-radius:6px;background:#17264d;overflow:hidden}.ul-bar i{display:block;height:100%;width:0;background:#22c55e;transition:width .4s}'
    + '.ul-btn{width:100%;border:0;border-radius:999px;padding:13px;font-size:16px;font-weight:700;color:#06122e;background:linear-gradient(90deg,#38bdf8,#fbbf24)}'
    + '.ul-btn:disabled{opacity:.55}.ul-back{border:1px solid #1d4ed8;background:transparent;color:#e8f0ff;border-radius:10px;padding:8px 12px;font-size:15px}'
    + '.ul-code{background:#050b1f;border:1px solid #1d4ed8;border-radius:10px;padding:10px;font:13px monospace;white-space:pre-wrap;word-break:break-all;max-height:220px;overflow:auto;margin-bottom:10px}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }
  function ytId(u) {
    var m = String(u || '').match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([A-Za-z0-9_-]{11})/);
    return m ? m[1] : '';
  }
  function loadYT(cb) {
    if (window.YT && window.YT.Player) return cb();
    var prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = function () { if (prev) prev(); cb(); };
    if (!document.getElementById('yt-api')) {
      var s = document.createElement('script');
      s.id = 'yt-api'; s.src = 'https://www.youtube.com/iframe_api';
      document.head.appendChild(s);
    }
  }
  function copyText(t, done) {
    function fb() {
      var ta = document.createElement('textarea');
      ta.value = t; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta); done();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, fb);
    else fb();
  }

  window.openUnlock = function (b) {
    var secs = 0, playing = false, fallback = false, finished = false, player = null;
    var wrap = el('div', 'ul-wrap');
    var top = el('div', 'ul-top');
    var back = el('button', 'ul-back', '\u2190 Back');
    top.appendChild(back); top.appendChild(el('h1', '', b.title || 'Script'));
    wrap.appendChild(top);

    var vcard = el('div', 'ul-card');
    var vbox = el('div', 'ul-video'); var pdiv = el('div'); vbox.appendChild(pdiv);
    vcard.appendChild(vbox);
    var stepTitle = el('h2', '', 'Watch Video'); stepTitle.style.marginTop = '12px';
    var status = el('p', '', 'Press play. Watching... 0 / ' + NEED + ' seconds');
    var bar = el('div', 'ul-bar'); var fill = el('i'); bar.appendChild(fill);
    vcard.appendChild(stepTitle); vcard.appendChild(status); vcard.appendChild(bar);
    wrap.appendChild(vcard);

    var gcard = el('div', 'ul-card');
    gcard.appendChild(el('h2', '', 'Get This Script'));
    gcard.appendChild(el('p', '', 'Watch the video for ' + NEED + ' seconds, then tap the button to unlock the script. The script is free.'));
    var gbtn = el('button', 'ul-btn', 'Watch the video to unlock'); gbtn.disabled = true;
    gcard.appendChild(gbtn); wrap.appendChild(gcard);

    var ucard = el('div', 'ul-card'); ucard.style.display = 'none';
    ucard.appendChild(el('h2', '', 'Script unlocked!'));
    ucard.appendChild(el('p', '', b.title || ''));
    ucard.appendChild(el('div', 'ul-code', b.text || ''));
    var cbtn = el('button', 'ul-btn', 'Copy script');
    cbtn.onclick = function () {
      copyText(b.text || '', function () { cbtn.textContent = 'Copied!'; setTimeout(function () { cbtn.textContent = 'Copy script'; }, 1500); });
    };
    ucard.appendChild(cbtn); wrap.appendChild(ucard);

    var link = /^https?:\/\//i.test(b.link || '') ? b.link : '';
    function finish() {
      finished = true; clearInterval(timer);
      stepTitle.textContent = 'Watch Video \u2713'; status.textContent = 'Completed';
      fill.style.width = '100%';
      gbtn.disabled = false; gbtn.textContent = 'Get This Script';
      if (player && player.pauseVideo) { try { player.pauseVideo(); } catch (e) {} }
    }
    gbtn.onclick = function () {
      if (link) { window.location.href = link; return; }
      gcard.style.display = 'none'; ucard.style.display = 'block';
      ucard.scrollIntoView();
    };
    var timer = setInterval(function () {
      if (finished || !(playing || fallback)) return;
      secs++;
      fill.style.width = Math.round(secs / NEED * 100) + '%';
      status.textContent = 'Watching... ' + secs + ' / ' + NEED + ' seconds';
      if (secs >= NEED) finish();
    }, 1000);

    var id = ytId(b.video);
    if (!id) { fallback = true; vcard.removeChild(vbox); }
    else {
      loadYT(function () {
        player = new window.YT.Player(pdiv, {
          videoId: id, playerVars: { playsinline: 1, rel: 0 },
          events: {
            onStateChange: function (e) {
              playing = e.data === 1;
              if (!finished && !playing && secs > 0) status.textContent = 'Paused. Keep the video playing (' + secs + ' / ' + NEED + ' seconds)';
            },
            onError: function () { fallback = true; }
          }
        });
      });
      setTimeout(function () { if (!(window.YT && window.YT.Player)) fallback = true; }, 6000);
    }

    back.onclick = function () {
      clearInterval(timer);
      if (player && player.destroy) { try { player.destroy(); } catch (e) {} }
      document.body.removeChild(wrap);
      document.body.style.overflow = '';
    };
    document.body.style.overflow = 'hidden';
    document.body.appendChild(wrap);
  };
})();
