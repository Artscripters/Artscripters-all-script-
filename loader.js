(function () {
  var css = document.createElement("style");
  css.textContent =
    "#vload{position:fixed;inset:0;z-index:99999;background:#050b1f;display:flex;flex-direction:column;align-items:center;justify-content:center;transition:opacity .4s}" +
    "#vload.hide{opacity:0;pointer-events:none}" +
    "#vload .ring{width:64px;height:64px;border-radius:50%;border:4px solid #12264f;border-top-color:#3d8bff;box-shadow:0 0 24px #3d8bff88;animation:vspin 1s linear infinite}" +
    "#vload p{color:#8fb4ff;font:600 15px sans-serif;margin-top:18px;animation:vpulse 1.4s ease-in-out infinite}" +
    "@keyframes vspin{to{transform:rotate(360deg)}}" +
    "@keyframes vpulse{50%{opacity:.4}}";
  document.documentElement.appendChild(css);
  var box = document.createElement("div");
  box.id = "vload";
  box.innerHTML = '<div class="ring"></div><p>Loading Vault...</p>';
  document.documentElement.appendChild(box);
  var done = false;
  function hide() {
    if (done) return;
    done = true;
    box.classList.add("hide");
    setTimeout(function () { box.remove(); }, 500);
  }
  var t = setInterval(function () {
    if (window.VAULT_BOXES) { clearInterval(t); setTimeout(hide, 300); }
  }, 100);
  setTimeout(hide, 10000);
})();
