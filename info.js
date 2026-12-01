(function () {
  var O = window.VOverlay;
  var nav = document.querySelector('.bottomnav');
  if (!O || !nav) return;
  var el = O.el;

  function infoPage(title, intro, items) {
    var p = el('div');
    p.appendChild(el('h1', 'vtitle', title));
    p.appendChild(el('p', 'vnote', intro));
    items.forEach(function (it) {
      var c = el('div', 'vcard');
      c.appendChild(el('h3', '', it[0]));
      c.appendChild(el('p', '', it[1]));
      p.appendChild(c);
    });
    return p;
  }

  var guides = [
    ['How to copy a script', 'Tap a script, press Get Script, finish the unlock step, then tap Copy script.'],
    ['How to run a script', 'Paste the copied script into your executor and run it while you are inside the game. Steps differ by executor, so follow its own instructions.'],
    ['Common errors and fixes', 'If nothing happens, make sure you copied the whole script, the game is the one the script was made for, and the script is still marked Working.'],
    ['Stay safe', 'Never share your password, cookies or login codes with anyone. No script on this site needs them.']
  ];
  var trust = [
    ['Free to use', 'Every script in the Vault is free to copy.'],
    ['No logins', 'We never ask for your Roblox password, cookies or any personal details.'],
    ['Links and ads', 'Some buttons go through Linkvertise, which helps keep the Vault running.'],
    ['Use at your own risk', 'Scripts can break game rules and may put your account at risk. Art Scripters is not affiliated with Roblox.']
  ];

  var tabs = [
    ['🏠', 'Home', function () { O.hide(); window.scrollTo(0, 0); }],
    ['📜', 'Scripts', function () { O.hide(); var l = document.getElementById('list'); if (l) l.scrollIntoView({ behavior: 'smooth' }); }],
    ['📖', 'Guides', function () { O.show(infoPage('Guides', 'Simple tips for using scripts.', guides)); }],
    ['🛡️', 'Trust', function () { O.show(infoPage('Trust & Safety', 'What you can expect from Art Scripters Vault.', trust)); }]
  ];

  nav.innerHTML = '';
  var btns = [];
  tabs.forEach(function (t, i) {
    var b = document.createElement('button');
    b.appendChild(document.createTextNode(t[0]));
    var s = document.createElement('span'); s.textContent = t[1]; b.appendChild(s);
    b.onclick = function () {
      btns.forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      t[2]();
    };
    btns.push(b); nav.appendChild(b);
  });
  btns[0].classList.add('on');
})();
