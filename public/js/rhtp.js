/* the RHTP page's threshold tool: slide the size of the work and see which stretch of road it lands on.
   Three stretches, from the federal grant rules (2 CFR 200.320): up to the micro-purchase threshold, no quotes; from there to the
   simplified acquisition threshold ($350,000, 48 CFR 2.101), quotes; above it, a formal bid. */
(function () {
  var box = document.getElementById('thr');
  if (!box) return;
  var size = document.getElementById('thrSize'), out = document.getElementById('thrOut');
  var dot = document.getElementById('thrDot');
  var kind = document.getElementById('thrKind'), res = document.getElementById('thrRes'), go = document.getElementById('thrGo');
  var MIN = 1000, MAX = 500000, MPT = 15000, SAT = 350000, shown = '';   /* the federal micro-purchase and simplified acquisition thresholds */
  function money(n) { return '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  /* the road is not to scale: fixed marks along it, with the amounts between two marks spread by ratio, so every stretch has room */
  var MARKS = [[1000, 0], [15000, 36], [350000, 84], [500000, 100]];
  function place(v) {
    for (var i = 1; i < MARKS.length; i++) if (v <= MARKS[i][0]) {
      var a = MARKS[i - 1], b = MARKS[i];
      return a[1] + (b[1] - a[1]) * Math.log(v / a[0]) / Math.log(b[0] / a[0]);
    }
    return 100;
  }
  function amount(p) {
    for (var i = 1; i < MARKS.length; i++) if (p <= MARKS[i][1]) {
      var a = MARKS[i - 1], b = MARKS[i], v = a[0] * Math.pow(b[0] / a[0], (p - a[1]) / (b[1] - a[1]));
      var step = v < 20000 ? 500 : v < 100000 ? 1000 : 5000;
      return Math.min(MAX, Math.max(MIN, Math.round(v / step) * step));
    }
    return MAX;
  }
  /* what the federal grant rules say for each stretch. Never what "your policy" says: a hospital's own policy can differ, and we have not read it */
  var SAY = {
    1: ['A micro-purchase', '<strong>No quotes needed under the federal grant rules,</strong> as long as the price is reasonable and the reason is on file. With Scale Street that is a quick project or monthly advisory, at a fixed price.', 'Ask for a fixed price'],
    2: ['A small purchase', '<strong>The federal grant rules call for price quotes</strong> from more than one qualified source, and no formal bid. Ask us for ours: a written scope and price to set beside the others.', 'Ask for a quote'],
    3: ['A formal bid', '<strong>The federal grant rules call for sealed bids or proposals,</strong> with public notice. For larger initiatives and staffing, send us the RFP and we respond.', 'Send us your RFP']
  };
  function draw() {
    var v = amount(+size.value), zone = v <= MPT ? 1 : v <= SAT ? 2 : 3;
    out.textContent = money(v); size.setAttribute('aria-valuetext', money(v));
    dot.style.left = place(v) + '%';
    if (shown === String(zone)) return;
    shown = String(zone); box.setAttribute('data-zone', shown);
    kind.textContent = SAY[zone][0]; res.innerHTML = SAY[zone][1]; go.textContent = SAY[zone][2];
  }
  size.addEventListener('input', draw);
  draw();
})();
