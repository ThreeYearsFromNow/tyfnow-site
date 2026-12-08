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

    var version = new URLSearchParams(location.search).get('splash') === 'b' ? 'b' : 'a';
    var lines = JSON.parse(el.getAttribute('data-lines'));
    var keep = (el.getAttribute('data-prefix') || '').length; // A: stays on screen between lines
    var closeLine = el.getAttribute('data-close');
    var nameEl = el.querySelector('[data-name]');
    var box = el.querySelector('[data-box]');
    var cur = el.querySelector('[data-cur]');
    var actions = el.querySelector('[data-actions]');
    var name = nameEl.textContent;
    var timers = [];

    function close() {
      timers.forEach(clearTimeout);
      el.hidden = true;
      html.classList.remove('splash-on');
      behind.forEach(function (n) { n.inert = false; });
      var m = document.getElementById('main');
      if (m) m.focus({ preventScroll: true });
    }
    el.querySelectorAll('[data-enter]').forEach(function (b) { b.addEventListener('click', close); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !el.hidden) close(); });
    el.tabIndex = -1; el.focus();

    // "How will your [brand] be seen?" renders with "brand" highlighted; n = characters shown.
    function len(line) { return line.replace(/[\[\]]/g, '').length; }
    function show(target, line, n) {
      var m = line.match(/^(.*)\[(.*)\](.*)$/) || [line, line, '', ''];
      var a = m[1], h = m[2], b = m[3];
      if (n === undefined) n = len(line);
      target.textContent = '';
      target.append(a.slice(0, n));
      if (n > a.length && h) { var s = document.createElement('span'); s.className = 'hl'; s.textContent = h.slice(0, n - a.length); target.append(s); }
      if (n > a.length + h.length) target.append(b.slice(0, n - a.length - h.length));
    }
    // Empty lines are laid out up front, so typing never moves anything.
    function row(cls) { var p = document.createElement('p'); p.className = 'q' + (cls ? ' ' + cls : ''); var t = document.createElement('span'); p.append(t); box.append(p); return t; }
    function moveCursor(t) { t.parentNode.append(cur); }

    var qTargets, closeTarget;
    box.textContent = '';
    if (version === 'b') { qTargets = lines.map(function () { return row(); }); }
    else { qTargets = [row()]; }
    closeTarget = row('close');
    // Copy the scoped style attribute Astro gave the original rows.
    var scope = Array.prototype.find.call(el.attributes, function (a) { return /^data-astro-cid/.test(a.name); });
    if (scope) box.querySelectorAll('p, span').forEach(function (n) { n.setAttribute(scope.name, ''); });

    function finalFrame() {
      if (version === 'b') lines.forEach(function (l, i) { show(qTargets[i], l); });
      else show(qTargets[0], lines[lines.length - 1]);
      show(closeTarget, closeLine);
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { finalFrame(); return; }

    var t = 500, TYPE = 70, DEL = 35, HOLD = 2000;
    function at(ms, fn) { timers.push(setTimeout(fn, ms)); }
    function type(target, line, from, start) {
      var L = len(line);
      for (var i = from + 1; i <= L; i++) (function (n, k) { at(start + k * TYPE, function () { show(target, line, n); }); })(i, i - from);
      return start + (L - from) * TYPE;
    }
    nameEl.textContent = '';
    actions.classList.add('wait');
    cur.classList.add('on');
    t = type(nameEl, name, 0, t) + 500;

    if (version === 'b') {
      lines.forEach(function (line, i) {
        at(t, function () { moveCursor(qTargets[i]); });
        t = type(qTargets[i], line, 0, t) + 900;
      });
    } else {
      at(t, function () { moveCursor(qTargets[0]); });
      lines.forEach(function (line, idx) {
        var L = len(line);
        t = type(qTargets[0], line, idx === 0 ? 0 : keep, t);
        if (idx < lines.length - 1) {
          t += HOLD;
          for (var j = L - 1; j >= keep; j--) (function (n, k) { at(t + k * DEL, function () { show(qTargets[0], line, n); }); })(j, L - j);
          t += (L - keep) * DEL + 300;
        } else t += 900;
      });
    }
    at(t, function () { moveCursor(closeTarget); });
    t = type(closeTarget, closeLine, 0, t);
    at(t + 500, function () { actions.classList.remove('wait'); });
  });
})();
