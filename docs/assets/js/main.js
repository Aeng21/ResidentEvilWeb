/* Biohazard Fans — interaksi kecil situs (tanpa dependensi) */
(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.add('js');

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Menu seluler ----------
  var toggle = document.querySelector('[data-menu-toggle]');
  var menu = document.getElementById('menu-mobile');
  var icon = document.querySelector('[data-menu-icon]');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('hidden') === false;
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
      if (icon) icon.setAttribute('d', open ? 'M6 6l12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16');
    });
  }

  // ---------- Musik latar (tidak pernah autoplay) ----------
  var audio = document.getElementById('bgm');
  var musicBtn = document.querySelector('[data-music]');
  if (audio && musicBtn) {
    audio.volume = 0.35;
    var setState = function (on) {
      musicBtn.setAttribute('aria-pressed', String(on));
      musicBtn.setAttribute('aria-label', on ? 'Matikan musik latar' : 'Putar musik latar');
      musicBtn.querySelector('[data-music-on]').classList.toggle('hidden', !on);
      musicBtn.querySelector('[data-music-off]').classList.toggle('hidden', on);
    };
    musicBtn.addEventListener('click', function () {
      if (audio.paused) {
        var p = audio.play();
        if (p && p.catch) p.catch(function () { setState(false); });
        setState(true);
      } else {
        audio.pause();
        setState(false);
      }
    });
  }

  // ---------- Tombol kembali ke atas ----------
  var toTop = document.querySelector('[data-to-top]');
  if (toTop) {
    var onScroll = function () {
      toTop.classList.toggle('is-visible', window.scrollY > 700);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  // ---------- Animasi muncul saat scroll ----------
  var revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // ---------- Trailer YouTube (dimuat saat diklik) ----------
  document.querySelectorAll('[data-youtube]').forEach(function (box) {
    var btn = box.querySelector('button');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + box.dataset.youtube + '?autoplay=1&rel=0';
      iframe.title = 'Trailer ' + (box.dataset.title || '');
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.className = 'absolute inset-0 size-full';
      box.innerHTML = '';
      box.appendChild(iframe);
    });
  });

  // ---------- Filter kategori (halaman spin-off) ----------
  var bar = document.querySelector('[data-filter-bar]');
  var grid = document.querySelector('[data-filter-grid]');
  if (bar && grid) {
    var buttons = bar.querySelectorAll('[data-filter]');
    var apply = function (key) {
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.filter === key)); });
      grid.querySelectorAll('[data-category]').forEach(function (card) {
        var show = key === 'all' || card.dataset.category === key;
        card.hidden = !show;
        if (show) card.classList.add('is-visible');
      });
    };
    buttons.forEach(function (b) {
      b.addEventListener('click', function () { apply(b.dataset.filter); });
    });
  }

  // ---------- Tahun di footer ----------
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
