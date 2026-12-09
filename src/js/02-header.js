/* ---------- Header: shadow on scroll ---------- */
var header = document.querySelector('.sy-header');
if (header) {
  var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------- Mobile menu ---------- */
var menuBtn = document.querySelector('.sy-menu-btn');
var nav = document.getElementById('sy-nav');
function setMenu(open) {
  if (!menuBtn || !nav) return;
  nav.classList.toggle('is-open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  menuBtn.innerHTML = '<span data-icon="' + (open ? 'x' : 'menu') + '"></span>';
  renderIcons(menuBtn);
}
if (menuBtn && nav) {
  menuBtn.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
}

/* ---------- Programs dropdown ---------- */
var dropItem = document.querySelector('.sy-nav__item--has-menu');
var dropBtn = dropItem && dropItem.querySelector('.sy-nav__toggle');
function setDrop(open) {
  if (!dropItem) return;
  dropItem.classList.toggle('is-open', open);
  dropBtn.setAttribute('aria-expanded', String(open));
}
if (dropBtn) {
  dropBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    setDrop(!dropItem.classList.contains('is-open'));
  });
  document.addEventListener('click', function (e) { if (!dropItem.contains(e.target)) setDrop(false); });
  dropItem.addEventListener('focusout', function (e) {
    if (window.matchMedia('(min-width: 960px)').matches && !dropItem.contains(e.relatedTarget)) setDrop(false);
  });
}
document.addEventListener('keydown', function (e) {
  if (e.key !== 'Escape') return;
  if (dropItem && dropItem.classList.contains('is-open')) { setDrop(false); dropBtn.focus(); }
  else if (nav && nav.classList.contains('is-open')) { setMenu(false); menuBtn.focus(); }
});
