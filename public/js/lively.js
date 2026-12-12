/* Numbers count up once when they scroll into view. */
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  var els = [].slice.call(document.querySelectorAll('.proof4 b'));
  var jobs = [];
  els.forEach(function (el) {
    var m = /^([^\d]*)([\d,]+)(.*)$/.exec(el.textContent.trim());
    if (!m) return;
    var end = parseInt(m[2].replace(/,/g, ''), 10);
    if (!(end >= 10)) return;
    jobs.push({ el: el, pre: m[1], end: end, post: m[3], comma: m[2].indexOf(',') > -1, text: el.textContent });
    el.style.fontVariantNumeric = 'tabular-nums';
  });
  function fmt(j, n) { return j.pre + (j.comma ? n.toLocaleString('en-US') : String(n)) + j.post; }
  function run(j) {
    var t0 = null, dur = 1100;
    function step(t) {
      if (t0 === null) t0 = t;
      var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      j.el.textContent = p < 1 ? fmt(j, Math.round(j.end * e)) : j.text;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      jobs.forEach(function (j) { if (j.el === en.target) run(j); });
    });
  }, { threshold: 0.6 });
  jobs.forEach(function (j) { io.observe(j.el); });
})();
