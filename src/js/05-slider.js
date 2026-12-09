/* ---------- Hero slider ---------- */
document.querySelectorAll('[data-slider]').forEach(function (root) {
  var slides = Array.prototype.slice.call(root.querySelectorAll('.sy-slide'));
  var dots = Array.prototype.slice.call(root.querySelectorAll('.sy-dot-btn'));
  var now = root.querySelector('[data-now]');
  var pauseBtn = root.querySelector('[data-pause]');
  var track = root.querySelector('.sy-slides');
  var INTERVAL = 6500;
  var index = 0, timer = null, userStopped = !!reduced, hovering = false, focusing = false;
  root.style.setProperty('--dur', INTERVAL + 'ms');
  root.classList.toggle('is-stopped', userStopped);

  function restartProgress() {
    var d = dots[index];
    d.removeAttribute('aria-current');
    void d.offsetWidth;
    d.setAttribute('aria-current', 'true');
  }
  function schedule() {
    clearTimeout(timer);
    if (userStopped || hovering || focusing || document.hidden) return;
    timer = setTimeout(function () { go(index + 1); }, INTERVAL);
  }
  function go(n) {
    index = (n + slides.length) % slides.length;
    slides.forEach(function (s, k) {
      var on = k === index;
      s.classList.toggle('is-active', on);
      if (on) s.removeAttribute('aria-hidden'); else s.setAttribute('aria-hidden', 'true');
    });
    dots.forEach(function (d, k) {
      if (k === index) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
    });
    if (now) now.textContent = ('0' + (index + 1)).slice(-2);
    restartProgress();
    schedule();
  }
  function setPaused(p) {
    root.classList.toggle('is-paused', p);
    schedule();
  }
  function setStopped(stop) {
    userStopped = stop;
    root.classList.toggle('is-stopped', stop);
    track.setAttribute('aria-live', stop ? 'polite' : 'off');
    pauseBtn.setAttribute('aria-label', stop ? 'Play slideshow' : 'Pause slideshow');
    pauseBtn.innerHTML = '<span data-icon="' + (stop ? 'play' : 'pause') + '"></span>';
    renderIcons(pauseBtn);
    if (!stop) restartProgress();
    schedule();
  }

  dots.forEach(function (d, k) { d.addEventListener('click', function () { go(k); }); });
  root.querySelector('[data-prev]').addEventListener('click', function () { go(index - 1); });
  root.querySelector('[data-next]').addEventListener('click', function () { go(index + 1); });
  pauseBtn.addEventListener('click', function () { setStopped(!userStopped); });

  root.addEventListener('mouseenter', function () { hovering = true; setPaused(true); });
  root.addEventListener('mouseleave', function () { hovering = false; setPaused(focusing); });
  root.addEventListener('focusin', function () { focusing = true; setPaused(true); });
  root.addEventListener('focusout', function (e) { if (!root.contains(e.relatedTarget)) { focusing = false; setPaused(hovering); } });
  root.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { go(index - 1); }
    else if (e.key === 'ArrowRight') { go(index + 1); }
  });
  var x0 = null;
  root.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  root.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
  });
  document.addEventListener('visibilitychange', function () { if (document.hidden) clearTimeout(timer); else { restartProgress(); schedule(); } });

  track.setAttribute('aria-live', userStopped ? 'polite' : 'off');
  if (userStopped) { pauseBtn.setAttribute('aria-label', 'Play slideshow'); pauseBtn.innerHTML = '<span data-icon="play"></span>'; renderIcons(pauseBtn); }
  window.addEventListener('load', function () {
    slides.forEach(function (sl) { var im = sl.querySelector('img'); if (im) im.loading = 'eager'; });
  });
  schedule();
});
