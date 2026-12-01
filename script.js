// Photo carousel: native scroll-snap, plus auto-advance, dots and a caption per photo.
(function () {
  'use strict';
  var root = document.getElementById('carousel');
  if (!root) return;
  var track = root.querySelector('.slides');
  var slides = track.children;
  var caption = root.querySelector('figcaption');
  var dots = root.querySelector('.dots');
  var count = slides.length;
  var current = 0;
  var paused = false;
  var timer = null;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  for (var i = 0; i < count; i++) {
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', 'Photo ' + (i + 1) + ' of ' + count);
    b.addEventListener('click', go.bind(null, i, true));
    dots.appendChild(b);
  }

  function show(i) {
    current = i;
    caption.textContent = slides[i].getAttribute('data-caption') || '';
    Array.prototype.forEach.call(dots.children, function (d, n) {
      if (n === i) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
    });
  }

  function go(i, fromUser) {
    if (fromUser) stop();
    track.scrollTo({ left: i * track.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
  }

  var ticking = false;
  track.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var i = Math.round(track.scrollLeft / track.clientWidth);
      if (i !== current && i >= 0 && i < count) show(i);
    });
  }, { passive: true });

  function start() {
    if (reduce || timer) return;
    timer = setInterval(function () {
      if (!paused && !document.hidden) go((current + 1) % count, false);
    }, 4500);
  }
  function stop() { if (timer) { clearInterval(timer); timer = null; } }

  // Pause while the visitor looks at, touches or focuses the photos; a deliberate choice stops autoplay.
  root.addEventListener('mouseenter', function () { paused = true; });
  root.addEventListener('mouseleave', function () { paused = false; });
  root.addEventListener('focusin', function () { paused = true; });
  root.addEventListener('focusout', function () { paused = false; });
  track.addEventListener('touchstart', stop, { passive: true });
  track.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(Math.min(current + 1, count - 1), true); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(Math.max(current - 1, 0), true); }
  });

  show(0);
  start();
})();
