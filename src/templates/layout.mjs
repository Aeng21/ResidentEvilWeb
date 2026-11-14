import { site, nav } from '../data/site.mjs';

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * Bungkus halaman dengan <head>, header, dan footer.
 * @param {object} o
 * @param {string} o.title       judul halaman (tanpa nama situs)
 * @param {string} o.description meta description
 * @param {string} o.path        path output relatif terhadap docs/, mis. 'series/re4.html'
 * @param {string} o.active      key nav yang aktif
 * @param {string} o.body        isi <main>
 * @param {string} [o.base]      prefix path aset; default dihitung dari kedalaman path
 * @param {string} [o.image]     gambar Open Graph (relatif terhadap docs/)
 * @param {string} [o.scripts]   tag <script> tambahan
 */
export function layout(o) {
  const depth = o.path.split('/').length - 1;
  const base = o.base ?? '../'.repeat(depth);
  const fullTitle = o.title ? `${o.title} — ${site.name}` : `${site.name} — ${site.tagline}`;
  const canonical = site.url + (o.path === 'index.html' ? '' : o.path);
  const ogImage = site.url + (o.image || 'assets/img/og-image.jpg');

  return `<!DOCTYPE html>
<html lang="${site.lang}" class="scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(o.description || site.description)}">
  <meta name="author" content="${esc(site.author)}">
  <meta name="theme-color" content="#000000">
  ${o.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${canonical}">`}
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${esc(site.name)}">
  <meta property="og:title" content="${esc(fullTitle)}">
  <meta property="og:description" content="${esc(o.description || site.description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${ogImage}">
  <meta property="og:locale" content="id_ID">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/png" href="${base}favicon.png">
  <link rel="apple-touch-icon" href="${base}apple-touch-icon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Oswald:wght@500;600;700&display=swap">
  <link rel="stylesheet" href="${base}assets/css/style.css">
  <script>document.documentElement.classList.add('js')</script>
</head>
<body class="min-h-screen bg-black font-sans text-neutral-300 antialiased selection:bg-blood selection:text-white">
  <a href="#konten" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-blood focus:px-4 focus:py-2 focus:text-white">Lewati ke konten</a>
  ${header(o.active, base)}
  <main id="konten">
${o.body}
  </main>
  ${footer(base)}
  <button type="button" data-to-top aria-label="Kembali ke atas" class="fixed bottom-5 right-5 z-40 grid size-11 translate-y-4 place-items-center border border-white/15 bg-black/80 text-white opacity-0 backdrop-blur transition hover:border-blood hover:bg-blood pointer-events-none">
    <svg class="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
  </button>
  <audio id="bgm" src="${base}assets/audio/backsound.mp3" preload="none" loop></audio>
  <script src="${base}assets/js/main.js" defer></script>
  ${o.scripts || ''}
</body>
</html>
`;
}

function header(active, base) {
  const links = nav
    .map((n) => {
      const on = n.key === active;
      return `<a href="${base}${n.href}" ${on ? 'aria-current="page"' : ''} class="relative px-1 py-2 font-display text-sm uppercase tracking-[0.18em] transition ${
        on ? 'text-white after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:bg-blood' : 'text-neutral-400 hover:text-white'
      }">${n.label}</a>`;
    })
    .join('\n        ');
  const mobileLinks = nav
    .map(
      (n) =>
        `<a href="${base}${n.href}" ${n.key === active ? 'aria-current="page"' : ''} class="flex items-center justify-between border-b border-white/10 py-4 font-display text-lg uppercase tracking-widest ${
          n.key === active ? 'text-blood' : 'text-white'
        }">${n.label}<span aria-hidden="true" class="text-neutral-600">→</span></a>`
    )
    .join('\n      ');

  return `<header class="sticky top-0 z-50 border-b border-white/10 bg-black/85 backdrop-blur-md">
    <div class="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
      <a href="${base}index.html" class="group flex items-center gap-3">
        <img src="${base}assets/img/brand/umbrella-icon.webp" alt="" width="32" height="32" class="size-8 transition duration-700 group-hover:rotate-[180deg]">
        <span class="font-display text-lg font-semibold uppercase tracking-[0.2em] text-white">Biohazard<span class="text-blood">Fans</span></span>
      </a>
      <nav class="hidden items-center gap-7 md:flex" aria-label="Navigasi utama">
        ${links}
      </nav>
      <div class="flex items-center gap-2">
        <button type="button" data-music aria-pressed="false" aria-label="Putar musik latar" title="Musik latar" class="grid size-10 place-items-center border border-white/10 text-neutral-400 transition hover:border-blood hover:text-white aria-pressed:border-blood aria-pressed:text-blood">
          <svg data-music-off class="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="m22 9-6 6M16 9l6 6"/></svg>
          <svg data-music-on class="hidden size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>
        </button>
        <button type="button" data-menu-toggle aria-expanded="false" aria-controls="menu-mobile" aria-label="Buka menu" class="grid size-10 place-items-center border border-white/10 text-white md:hidden">
          <svg class="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path data-menu-icon d="M4 7h16M4 12h16M4 17h16"/></svg>
        </button>
      </div>
    </div>
    <nav id="menu-mobile" class="hidden border-t border-white/10 bg-black px-4 pb-6 md:hidden" aria-label="Navigasi seluler">
      ${mobileLinks}
    </nav>
  </header>`;
}

function footer(base) {
  return `<footer class="mt-24 border-t border-white/10 bg-neutral-950">
    <div class="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
      <div>
        <a href="${base}index.html" class="inline-flex items-center gap-3">
          <img src="${base}assets/img/brand/umbrella-icon.webp" alt="" width="28" height="28" class="size-7" loading="lazy">
          <span class="font-display text-base font-semibold uppercase tracking-[0.2em] text-white">Biohazard<span class="text-blood">Fans</span></span>
        </a>
        <p class="mt-4 max-w-sm text-sm leading-relaxed text-neutral-500">${esc(site.tagline)}. Dibuat oleh penggemar, untuk penggemar.</p>
      </div>
      <div>
        <h2 class="font-display text-xs uppercase tracking-[0.3em] text-blood">Jelajahi</h2>
        <ul class="mt-4 space-y-2 text-sm">
          ${nav.map((n) => `<li><a href="${base}${n.href}" class="text-neutral-400 transition hover:text-white">${n.label}</a></li>`).join('\n          ')}
        </ul>
      </div>
      <div>
        <h2 class="font-display text-xs uppercase tracking-[0.3em] text-blood">Kredit</h2>
        <p class="mt-4 text-sm leading-relaxed text-neutral-400">Author: <span class="text-white">${esc(site.author)}</span><br>Maskot: <span class="text-white">Ayam Jocrong</span></p>
        <p class="mt-3 text-sm"><a href="${site.repo}" class="text-neutral-400 underline decoration-white/20 underline-offset-4 transition hover:text-white hover:decoration-blood" rel="noopener">Kode sumber di GitHub</a></p>
      </div>
    </div>
    <div class="border-t border-white/5">
      <p class="mx-auto max-w-7xl px-4 py-6 text-xs leading-relaxed text-neutral-600 sm:px-6">
        Situs penggemar non-komersial dan tidak berafiliasi dengan CAPCOM. Resident Evil, Biohazard, serta seluruh nama, logo, dan gambar terkait adalah milik CAPCOM CO., LTD. dan pemiliknya masing-masing. © <span data-year>2026</span> ${esc(site.author)}.
      </p>
    </div>
  </footer>`;
}
