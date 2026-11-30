(function () {
  var $ = function (id) { return document.getElementById(id); };
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* the things: a mess that stays a mess until the visitor presses the button */
  var hero = $('hero'), lot = $('lot'), btn = $('sortBtn');
  function set(state) {
    lot.dataset.state = state;
    hero.dataset.state = state;
    var sorted = state === 'sorted';
    btn.textContent = sorted ? 'Revert to chaos' : 'Bring order';
  }
  btn.addEventListener('click', function () {
    $('hint').classList.add('done');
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
    obtn.textContent = next === 'order' ? 'Revert to chaos' : 'Bring order';
    $('hint2').classList.toggle('done', next === 'order');
    if (reduce) return;
    Array.prototype.forEach.call(words, function (w, i) {
      w.style.transition = 'none';
      w.style.translate = (was[i][0] - w.offsetLeft) + 'px ' + (was[i][1] - w.offsetTop) + 'px';
    });
    void jumble.offsetWidth;
    Array.prototype.forEach.call(words, function (w) { w.style.transition = ''; w.style.translate = ''; });
  });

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
