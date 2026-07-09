(function () {
  'use strict';

  // ---- Mobile nav toggle ----
  var hamburgerBtn = document.getElementById('hamburgerBtn');
  var mobileNav = document.getElementById('mobileNav');

  function closeMenu() {
    mobileNav.hidden = true;
    hamburgerBtn.setAttribute('aria-expanded', 'false');
  }
  function toggleMenu() {
    var open = mobileNav.hidden;
    mobileNav.hidden = !open;
    hamburgerBtn.setAttribute('aria-expanded', String(open));
  }

  hamburgerBtn.addEventListener('click', toggleMenu);
  mobileNav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });
  window.addEventListener('resize', closeMenu);

  // ---- Hero carousel ----
  var slidesEl = document.getElementById('heroSlides');
  var slides = Array.prototype.slice.call(slidesEl.querySelectorAll('.hero-slide'));
  var dotsEl = document.getElementById('heroDots');
  var prevBtn = document.getElementById('heroPrev');
  var nextBtn = document.getElementById('heroNext');

  var current = 0;
  var AUTOPLAY_MS = 4500;
  var timer = null;

  slides.forEach(function (_, i) {
    var dot = document.createElement('button');
    dot.className = 'hero-dot';
    dot.setAttribute('aria-label', 'Ver imagem');
    dot.addEventListener('click', function () { goTo(i); });
    dotsEl.appendChild(dot);
  });
  var dots = Array.prototype.slice.call(dotsEl.querySelectorAll('.hero-dot'));

  function render() {
    slides.forEach(function (slide, i) { slide.classList.toggle('active', i === current); });
    dots.forEach(function (dot, i) { dot.classList.toggle('active', i === current); });
  }

  function restartAutoplay() {
    if (timer) clearInterval(timer);
    timer = setInterval(function () { goTo((current + 1) % slides.length); }, AUTOPLAY_MS);
  }

  function goTo(i) {
    current = (i + slides.length) % slides.length;
    render();
    restartAutoplay();
  }

  prevBtn.addEventListener('click', function () { goTo(current - 1); });
  nextBtn.addEventListener('click', function () { goTo(current + 1); });

  render();
  restartAutoplay();
})();
