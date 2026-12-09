/* ---------- Motion: scroll reveal, counters, parallax ---------- */
function countUp(el) {
  var target = parseInt(el.getAttribute('data-count') || el.textContent, 10);
  if (isNaN(target) || reduced) return;
  var start = null, dur = 1400;
  el.setAttribute('data-count', target);
  function step(ts) {
    if (start === null) start = ts;
    var t = Math.min((ts - start) / dur, 1);
    var eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(target * eased);
    if (t < 1) requestAnimationFrame(step); else el.textContent = target;
  }
  el.textContent = '0';
  requestAnimationFrame(step);
}

var revealEls = document.querySelectorAll('[data-reveal], .sy-stack');
function show(el) {
  el.classList.add('is-in');
  el.querySelectorAll('[data-countup]').forEach(countUp);
  if (el.hasAttribute('data-countup')) countUp(el);
}
if (reduced || !('IntersectionObserver' in window)) {
  revealEls.forEach(function (el) { el.classList.add('is-in'); });
} else {
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { show(e.target); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  revealEls.forEach(function (el) { io.observe(el); });
}

var parallax = reduced ? [] : Array.prototype.slice.call(document.querySelectorAll('.sy-slide__bg, .sy-page-hero__bg, .sy-volband__bg'));
if (parallax.length) {
  var ticking = false;
  var update = function () {
    var vh = window.innerHeight;
    parallax.forEach(function (el) {
      var r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      var max = r.height * 0.04;
      var shift = Math.max(-max, Math.min(max, (r.top + r.height / 2 - vh / 2) * -0.12));
      el.style.setProperty('--py', shift.toFixed(1) + 'px');
    });
    ticking = false;
  };
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener('resize', update);
  update();
}
