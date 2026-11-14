import { layout } from '../layout.mjs';
import { site } from '../../data/site.mjs';

// GitHub Pages menampilkan 404.html untuk URL apa pun yang tidak ada,
// jadi halaman ini memakai path absolut (site.basePath), bukan relatif.
export function notFoundPage() {
  const base = site.basePath;
  const body = `
    <section class="relative isolate grid min-h-[75svh] place-items-center overflow-hidden px-4 text-center">
      <div class="grain absolute inset-0 -z-10"></div>
      <div>
        <img src="${base}assets/img/jocrong/jocrong.webp" alt="Maskot Jocrong kebingungan" width="286" height="367" class="mx-auto h-44 w-auto -rotate-6">
        <p class="mt-8 font-display text-sm uppercase tracking-[0.4em] text-blood">Error 404</p>
        <h1 class="mt-3 font-display text-6xl font-bold uppercase tracking-wide text-white sm:text-8xl">You Died</h1>
        <p class="mx-auto mt-5 max-w-md text-neutral-400">Halaman yang kamu cari sudah termakan zombie, atau memang tidak pernah ada. Jocrong pun ikut bingung.</p>
        <div class="mt-10 flex flex-wrap justify-center gap-3">
          <a href="${base}index.html" class="btn-primary">Continue? — Ke beranda</a>
          <a href="${base}series.html" class="btn-ghost">Lihat seri utama</a>
        </div>
      </div>
    </section>
  `;
  return layout({ title: 'Halaman tidak ditemukan', path: '404.html', base, active: '', body, noindex: true });
}
