// Splash screen (see src/components/Splash.astro). Loaded in <head> so the
// "skip" decision is made before the first paint. No storage, no cookies.
(function () {
  var html = document.documentElement;
  var internal = false;
  try { internal = document.referrer && new URL(document.referrer).origin === location.origin; } catch (e) {}
  if (internal || location.hash) { html.classList.add('no-splash'); return; }
  html.classList.add('splash-on');

  document.addEventListener('DOMContentLoaded', function () {
    var el = document.getElementById('splash');
    if (!el) { html.classList.remove('splash-on'); return; }
    var behind = document.querySelectorAll('body > :not(#splash)');
    behind.forEach(function (n) { n.inert = true; });
    var nameEl = el.querySelector('[data-name]');
    var qEl = el.querySelector('[data-q]');
    var c1 = el.querySelector('[data-cur1]');
    var c2 = el.querySelector('[data-cur2]');
    var actions = el.querySelector('[data-actions]');
    var lines = JSON.parse(el.getAttribute('data-lines'));
    var keep = (el.getAttribute('data-prefix') || '').length; // stays on screen between lines
    var name = nameEl.textContent;
    // A line like "How will your business [run]?" types with "run" highlighted.
    function show(line, n) {
      var m = line.match(/^(.*)\[(.*)\](.*)$/) || [line, line, '', ''];
      var a = m[1], h = m[2], b = m[3];
      qEl.textContent = '';
      qEl.append(a.slice(0, n));
      if (n > a.length && h) { var s = document.createElement('span'); s.className = 'hl'; s.textContent = h.slice(0, n - a.length); qEl.append(s); }
      if (n > a.length + h.length) qEl.append(b.slice(0, n - a.length - h.length));
    }
    function len(line) { return line.replace(/[\[\]]/g, '').length; }
    var timers = [];

    function close() {
      timers.forEach(clearTimeout);
      el.hidden = true;
      html.classList.remove('splash-on');
      behind.forEach(function (n) { n.inert = false; });
      var h = document.getElementById('main');
      if (h) h.focus({ preventScroll: true });
    }
    el.querySelectorAll('[data-enter]').forEach(function (b) { b.addEventListener('click', close); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !el.hidden) close(); });
    el.tabIndex = -1; el.focus();

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; // last frame is already in the HTML

    // Timeline in ms: type the name, then each line typed, held, deleted; the last one rests.
    var t = 500, TYPE = 70, DEL = 35, HOLD = 2000;
    function at(ms, fn) { timers.push(setTimeout(fn, ms)); }
    nameEl.textContent = ''; qEl.textContent = '';
    actions.classList.add('wait');
    c1.classList.add('on');
    for (var i = 1; i <= name.length; i++) (function (n) { at(t + n * TYPE, function () { nameEl.textContent = name.slice(0, n); }); })(i);
    t += name.length * TYPE + 500;
    at(t, function () { c1.classList.remove('on'); c2.classList.add('on'); });
    lines.forEach(function (line, idx) {
      var L = len(line);
      var from = idx === 0 ? 0 : keep;
      for (var i = from + 1; i <= L; i++) (function (n, k) { at(t + k * TYPE, function () { show(line, n); }); })(i, i - from);
      t += (L - from) * TYPE;
      if (idx < lines.length - 1) {
        t += HOLD;
        for (var j = L - 1; j >= keep; j--) (function (n, k) { at(t + k * DEL, function () { show(line, n); }); })(j, L - j);
        t += (L - keep) * DEL + 300;
      }
    });
    at(t + 500, function () { actions.classList.remove('wait'); });
  });
})();
