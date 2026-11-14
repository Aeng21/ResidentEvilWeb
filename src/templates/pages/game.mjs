import { layout, esc } from '../layout.mjs';
import { container, badge, youtube, dl } from '../components.mjs';
import { mainSeries } from '../../data/main-series.mjs';

export function gamePage(g) {
  const base = '../';
  const i = mainSeries.indexOf(g);
  const prev = mainSeries[i - 1];
  const next = mainSeries[i + 1];

  const sectionTitle = (eyebrow, title) => `<p class="eyebrow">${eyebrow}</p>
          <h2 class="mt-3 font-display text-3xl font-semibold uppercase tracking-wide text-white">${title}</h2>`;

  const body = `
    <!-- HERO -->
    <section class="relative isolate flex min-h-[70svh] items-end overflow-hidden border-b border-white/10">
      <img src="${base}assets/img/bg/${g.id}.webp" alt="" class="absolute inset-0 -z-20 size-full object-cover opacity-35" fetchpriority="high">
      <div class="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/80 to-black/55"></div>
      <div class="grain absolute inset-0 -z-10"></div>
      <span aria-hidden="true" class="pointer-events-none absolute -right-6 bottom-0 -z-10 font-display text-[16rem] font-bold leading-[0.75] text-white/[0.06] sm:text-[24rem]">${g.no}</span>
      <div class="${container} w-full pb-14 pt-24">
        <nav aria-label="Breadcrumb" class="text-xs uppercase tracking-[0.2em] text-neutral-500">
          <a href="${base}index.html" class="hover:text-white">Beranda</a> <span class="mx-2 text-neutral-700">/</span>
          <a href="${base}series.html" class="hover:text-white">Seri Utama</a> <span class="mx-2 text-neutral-700">/</span>
          <span class="text-neutral-300">RE ${g.no}</span>
        </nav>
        <p class="eyebrow mt-8">${g.latest ? 'Seri terbaru · ' : ''}${esc(g.jp)} · ${g.year}</p>
        <h1 class="mt-4 max-w-4xl font-display text-5xl font-bold uppercase leading-[0.95] tracking-wide text-white sm:text-7xl">${esc(g.title)}</h1>
        <p class="mt-5 max-w-2xl text-lg italic text-neutral-300">“${esc(g.tagline)}”</p>
        <div class="mt-8 flex flex-wrap gap-2">
          ${g.highlights.map((h) => `<span class="chip">${esc(h)}</span>`).join('')}
        </div>
      </div>
    </section>

    <div class="${container} grid gap-14 py-16 lg:grid-cols-[1fr_22rem] lg:gap-16">
      <!-- KONTEN -->
      <div class="min-w-0 space-y-20">
        <section id="cerita" class="scroll-mt-24" data-reveal>
          ${sectionTitle('Berkas cerita', 'Sinopsis')}
          <div class="prose-dark mt-6">${g.story.map((p) => `<p>${esc(p)}</p>`).join('\n')}</div>
        </section>

        <section id="gameplay" class="scroll-mt-24" data-reveal>
          ${sectionTitle('Mekanik', 'Gameplay')}
          <div class="prose-dark mt-6">${g.gameplay.map((p) => `<p>${esc(p)}</p>`).join('\n')}</div>
        </section>

        <section id="ekstra" class="scroll-mt-24">
          <div data-reveal>
            ${sectionTitle('Konten tambahan', 'Mini game, DLC &amp; mode')}
            <p class="mt-4 text-neutral-400">${g.extras.length} konten di luar cerita utama ${esc(g.title)}.</p>
          </div>
          <div class="mt-8 grid gap-4 sm:grid-cols-2">
            ${g.extras
              .map(
                (x) => `<article class="flex flex-col border border-white/10 bg-neutral-950 p-6 transition hover:border-white/30 ${x.type === 'Mini Game' ? 'border-l-2 border-l-blood' : ''}" data-reveal>
              <div class="flex flex-wrap items-center gap-2">${badge(x.type)}</div>
              <h3 class="mt-4 font-display text-xl uppercase tracking-wide text-white">${esc(x.name)}</h3>
              <p class="mt-1 text-xs uppercase tracking-[0.15em] text-neutral-500">${esc(x.from)}</p>
              <p class="mt-4 text-sm leading-relaxed text-neutral-400">${esc(x.desc)}</p>
            </article>`
              )
              .join('\n            ')}
          </div>
        </section>

        <section id="karakter" class="scroll-mt-24" data-reveal>
          ${sectionTitle('Daftar personel', 'Karakter penting')}
          <ul class="mt-8 grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2">
            ${g.characters
              .map(
                (c) => `<li class="bg-black p-5 sm:last:odd:col-span-2">
              <p class="font-display text-lg uppercase tracking-wide text-white">${esc(c.name)}</p>
              <p class="mt-1 text-sm text-neutral-400">${esc(c.role)}</p>
            </li>`
              )
              .join('\n            ')}
          </ul>
        </section>

        ${
          g.trailer
            ? `<section id="trailer" class="scroll-mt-24" data-reveal>
          ${sectionTitle('Rekaman', 'Trailer')}
          <div class="mt-8">${youtube(g.trailer, g.title)}</div>
        </section>`
            : ''
        }
      </div>

      <!-- SIDEBAR -->
      <aside class="lg:sticky lg:top-24 lg:self-start">
        <img src="${base}assets/img/cover/${g.id}.webp" alt="${esc(g.title)}" width="1280" height="720" loading="lazy" class="aspect-video w-full border border-white/10 object-cover">
        <h2 class="mt-8 font-display text-xs uppercase tracking-[0.3em] text-blood">Data berkas</h2>
        <div class="mt-4">
          ${dl([
            ['Latar waktu', esc(g.chrono)],
            ['Lokasi', esc(g.setting)],
            ['Sutradara', esc(g.director)],
            ['Protagonis', g.protagonists.map(esc).join(', ')],
            ['Antagonis', g.antagonists.map(esc).join(', ')],
            ['Bos terakhir', g.finalBoss.map(esc).join(', ')],
            ['Ancaman', esc(g.virus)],
          ])}
        </div>
        <h2 class="mt-10 font-display text-xs uppercase tracking-[0.3em] text-blood">Rilis</h2>
        <ul class="mt-4 space-y-3">
          ${g.releases
            .map(
              (r) => `<li class="border border-white/10 p-4 text-sm">
            <p class="font-display uppercase tracking-wide text-white">${esc(r.label)} <span class="text-neutral-500">· ${esc(r.date)}</span></p>
            <p class="mt-1 text-neutral-400">${esc(r.platform)}</p>
          </li>`
            )
            .join('\n          ')}
        </ul>
        <nav class="mt-10 hidden border-t border-white/10 pt-6 lg:block" aria-label="Isi halaman">
          <p class="font-display text-xs uppercase tracking-[0.3em] text-neutral-500">Di halaman ini</p>
          <ul class="mt-3 space-y-2 text-sm">
            <li><a href="#cerita" class="text-neutral-400 hover:text-white">Sinopsis</a></li>
            <li><a href="#gameplay" class="text-neutral-400 hover:text-white">Gameplay</a></li>
            <li><a href="#ekstra" class="text-neutral-400 hover:text-white">Mini game, DLC &amp; mode</a></li>
            <li><a href="#karakter" class="text-neutral-400 hover:text-white">Karakter</a></li>
            ${g.trailer ? '<li><a href="#trailer" class="text-neutral-400 hover:text-white">Trailer</a></li>' : ''}
          </ul>
        </nav>
      </aside>
    </div>

    <!-- NAVIGASI ANTAR SERI -->
    <nav class="${container}" aria-label="Seri lain">
      <div class="grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2">
        ${
          prev
            ? `<a href="${prev.id}.html" class="group bg-black p-6 transition hover:bg-neutral-950">
          <p class="text-xs uppercase tracking-[0.25em] text-neutral-500">← Sebelumnya</p>
          <p class="mt-2 font-display text-xl uppercase tracking-wide text-white group-hover:text-blood">${esc(prev.title)}</p>
        </a>`
            : `<a href="${base}series.html" class="group bg-black p-6 transition hover:bg-neutral-950">
          <p class="text-xs uppercase tracking-[0.25em] text-neutral-500">← Kembali</p>
          <p class="mt-2 font-display text-xl uppercase tracking-wide text-white group-hover:text-blood">Semua seri utama</p>
        </a>`
        }
        ${
          next
            ? `<a href="${next.id}.html" class="group bg-black p-6 text-right transition hover:bg-neutral-950">
          <p class="text-xs uppercase tracking-[0.25em] text-neutral-500">Berikutnya →</p>
          <p class="mt-2 font-display text-xl uppercase tracking-wide text-white group-hover:text-blood">${esc(next.title)}</p>
        </a>`
            : `<a href="${base}spin-off.html" class="group bg-black p-6 text-right transition hover:bg-neutral-950">
          <p class="text-xs uppercase tracking-[0.25em] text-neutral-500">Lanjut →</p>
          <p class="mt-2 font-display text-xl uppercase tracking-wide text-white group-hover:text-blood">Jelajahi spin-off</p>
        </a>`
        }
      </div>
    </nav>
  `;

  return layout({
    title: `${g.title} (RE ${g.no})`,
    description: `${g.title} (${g.year}): ${g.summary} Lengkap dengan mini game, DLC, dan mode tambahan.`,
    path: `series/${g.id}.html`,
    active: 'series',
    body,
  });
}
