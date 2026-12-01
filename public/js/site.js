(function () {
  var $ = function (id) { return document.getElementById(id); };
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* the things: a mess that stays a mess until the visitor flips the switch */
  var hero = $('hero'), lot = $('lot'), btn = $('sortBtn');
  function set(state) {
    lot.dataset.state = state;
    hero.dataset.state = state;
    var sorted = state === 'sorted';
    btn.setAttribute('aria-checked', sorted ? 'true' : 'false');
  }
  btn.addEventListener('click', function () {
    $('hint').classList.add('done'); btn.classList.add('used');
    set(lot.dataset.state === 'sorted' ? 'mess' : 'sorted');
  });

  /* the closing sentence: its words are out of order until the visitor presses the button */
  var jumble = $('close-title'), obtn = $('orderBtn');
  /* keep the band the same height in both states, whichever wraps to more lines */
  function fit() {
    var st = jumble.dataset.state;
    jumble.classList.add('nofx');
    jumble.style.minHeight = '';
    jumble.dataset.state = 'mess'; var a = jumble.offsetHeight;
    jumble.dataset.state = 'order'; var b = jumble.offsetHeight;
    jumble.dataset.state = st;
    jumble.style.minHeight = Math.max(a, b) + 'px';
    void jumble.offsetWidth;
    jumble.classList.remove('nofx');
  }
  fit();
  window.addEventListener('resize', fit);
  /* measure again whenever the band's width changes, such as when the page is first shown */
  if (window.ResizeObserver) {
    var seen = 0;
    new ResizeObserver(function (es) { var w = Math.round(es[0].contentRect.width); if (w !== seen) { seen = w; fit(); } }).observe(jumble.parentNode);
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  obtn.addEventListener('click', function () {
    var words = jumble.querySelectorAll('.w');
    var was = Array.prototype.map.call(words, function (w) { return [w.offsetLeft, w.offsetTop]; });
    var next = jumble.dataset.state === 'mess' ? 'order' : 'mess';
    jumble.dataset.state = next;
    obtn.setAttribute('aria-checked', next === 'order' ? 'true' : 'false'); obtn.classList.add('used');
    $('hint2').classList.add('done');   /* like the hero's: once the button has been pressed, the arrow stays gone */
    if (reduce) return;
    Array.prototype.forEach.call(words, function (w, i) {
      w.style.transition = 'none';
      w.style.translate = (was[i][0] - w.offsetLeft) + 'px ' + (was[i][1] - w.offsetTop) + 'px';
    });
    void jumble.offsetWidth;
    Array.prototype.forEach.call(words, function (w) { w.style.transition = ''; w.style.translate = ''; });
  });

  /* the AI section: press a thing and the box types what you could ask. It plays through once when it first comes into view. */
  var ask = $('ask');
  if (ask) {
    var askText = $('askText'), picks = ask.querySelectorAll('.pick'), askTimer = 0, auto = false;
    var runAsk = function (i, then) {
      clearTimeout(askTimer);
      var b = picks[i], text = b.getAttribute('data-ask'), n = 0;
      Array.prototype.forEach.call(picks, function (p) { p.setAttribute('aria-pressed', p === b ? 'true' : 'false'); });
      if (reduce) { askText.textContent = text; b.classList.add('done'); return; }
      ask.dataset.state = 'typing'; askText.textContent = '';
      (function tick() {
        askText.textContent = text.slice(0, ++n);
        if (n < text.length) { askTimer = setTimeout(tick, 28); return; }
        askTimer = setTimeout(function () {
          ask.dataset.state = 'ready'; b.classList.add('done');
          if (then) askTimer = setTimeout(then, 1300);
        }, 450);
      })();
    };
    Array.prototype.forEach.call(picks, function (p, i) { p.addEventListener('click', function () { auto = false; runAsk(i); }); });
    if (!reduce && window.IntersectionObserver) {
      var io = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) return;
        io.disconnect(); auto = true;
        Array.prototype.forEach.call(picks, function (p) { p.classList.remove('done'); });
        var k = 0;
        (function next() { if (!auto) return; var i = k++; runAsk(i, k < picks.length ? next : null); })();
      }, { threshold: 0.6 });
      io.observe(ask);
    }
  }

  /* the four options: pressing one shows its details under the steps; pressing it again hides them */
  var rungs = $('ladder').querySelectorAll('.rung');
  Array.prototype.forEach.call(rungs, function (r) {
    r.addEventListener('click', function () {
      var open = r.getAttribute('aria-expanded') === 'true';
      Array.prototype.forEach.call(rungs, function (o) {
        o.setAttribute('aria-expanded', 'false');
        $(o.getAttribute('aria-controls')).hidden = true;
      });
      if (!open) {
        r.setAttribute('aria-expanded', 'true');
        $(r.getAttribute('aria-controls')).hidden = false;
      }
    });
  });

})();
