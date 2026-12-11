/* The "Ask AI to" box: press a thing and the box types what you could ask. It plays through once when it first comes into view. */
(function () {
  var ask = document.getElementById('ask'); if (!ask) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var askText = document.getElementById('askText'), picks = ask.querySelectorAll('.pick'), timer = 0, auto = false;
  function run(i, then) {
    clearTimeout(timer);
    var b = picks[i], text = b.getAttribute('data-ask'), n = 0;
    Array.prototype.forEach.call(picks, function (p) { p.setAttribute('aria-pressed', p === b ? 'true' : 'false'); });
    if (reduce) { askText.textContent = text; b.classList.add('done'); return; }
    ask.setAttribute('data-state', 'typing'); askText.textContent = '';
    (function tick() {
      askText.textContent = text.slice(0, ++n);
      if (n < text.length) { timer = setTimeout(tick, 28); return; }
      timer = setTimeout(function () {
        ask.setAttribute('data-state', 'ready'); b.classList.add('done');
        if (then) timer = setTimeout(then, 1300);
      }, 450);
    })();
  }
  Array.prototype.forEach.call(picks, function (p, i) { p.addEventListener('click', function () { auto = false; run(i); }); });
  if (!reduce && window.IntersectionObserver) {
    var io = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return;
      io.disconnect(); auto = true;
      Array.prototype.forEach.call(picks, function (p) { p.classList.remove('done'); });
      var k = 0;
      (function next() { if (!auto) return; var i = k++; run(i, k < picks.length ? next : null); })();
    }, { threshold: 0.6 });
    io.observe(ask);
  }
})();
