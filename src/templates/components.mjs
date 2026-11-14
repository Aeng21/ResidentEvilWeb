import { esc } from './layout.mjs';

export const container = 'mx-auto max-w-7xl px-4 sm:px-6';

/** Judul section: label kecil merah + judul besar + deskripsi opsional */
export function heading({ eyebrow, title, desc, center = false, as = 'h2' }) {
  return `<div class="${center ? 'mx-auto text-center' : ''} max-w-3xl" data-reveal>
      ${eyebrow ? `<p class="eyebrow ${center ? 'justify-center' : ''}">${esc(eyebrow)}</p>` : ''}
      <${as} class="mt-3 font-display text-3xl font-semibold uppercase leading-tight tracking-wide text-white sm:text-4xl">${title}</${as}>
      ${desc ? `<p class="mt-4 text-base leading-relaxed text-neutral-400">${desc}</p>` : ''}
    </div>`;
}

const badgeStyles = {
  'Mini Game': 'bg-blood text-white border-blood',
  DLC: 'bg-white text-black border-white',
  Mode: 'border-white/40 text-white',
  Skenario: 'border-blood text-blood',
  Multiplayer: 'border-white/20 bg-white/10 text-white',
  Segera: 'border-dashed border-white/40 text-neutral-400',
};

export function badge(type) {
  return `<span class="inline-flex items-center border px-2 py-0.5 font-display text-[11px] uppercase tracking-[0.18em] ${
    badgeStyles[type] || badgeStyles.Mode
  }">${esc(type)}</span>`;
}

/** Kartu game seri utama (dipakai di beranda & halaman seri) */
export function gameCard(g, base) {
  return `<a href="${base}series/${g.id}.html" class="group relative flex flex-col overflow-hidden border border-white/10 bg-neutral-950 transition duration-300 hover:-translate-y-1 hover:border-blood focus-visible:border-blood" data-reveal>
      <div class="relative aspect-video overflow-hidden">
        <img src="${base}assets/img/thumb/${g.id}.webp" alt="${esc(g.title)}" width="640" height="360" loading="lazy" decoding="async" class="size-full object-cover grayscale-[60%] transition duration-500 group-hover:scale-105 group-hover:grayscale-0">
        <div class="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent"></div>
        <span class="absolute left-3 top-3 bg-black/80 px-2 py-1 font-display text-xs tracking-[0.2em] text-white">${g.year}</span>
        ${g.latest ? '<span class="absolute right-3 top-3 bg-blood px-2 py-1 font-display text-xs uppercase tracking-[0.2em] text-white">Terbaru</span>' : ''}
        <span aria-hidden="true" class="absolute -bottom-6 right-2 font-display text-8xl font-bold leading-none text-white/10 transition group-hover:text-blood/40">${g.no}</span>
      </div>
      <div class="flex flex-1 flex-col p-5">
        <h3 class="font-display text-xl font-semibold uppercase tracking-wide text-white">${esc(g.title)}</h3>
        <p class="mt-1 text-xs uppercase tracking-[0.2em] text-neutral-500">${esc(g.chrono)} · ${g.extras.length} konten tambahan</p>
        <p class="mt-3 line-clamp-3 text-sm leading-relaxed text-neutral-400">${esc(g.summary)}</p>
        <span class="mt-auto pt-5 font-display text-xs uppercase tracking-[0.25em] text-blood transition group-hover:tracking-[0.35em]">Buka berkas →</span>
      </div>
    </a>`;
}

/** Embed YouTube ringan: gambar dulu, iframe baru dimuat saat diklik */
export function youtube(id, title) {
  return `<div class="relative aspect-video overflow-hidden border border-white/10 bg-neutral-900" data-youtube="${esc(id)}" data-title="${esc(title)}">
      <img src="https://i.ytimg.com/vi/${esc(id)}/hqdefault.jpg" alt="Trailer ${esc(title)}" loading="lazy" class="size-full object-cover opacity-70">
      <button type="button" class="group absolute inset-0 grid place-items-center" aria-label="Putar trailer ${esc(title)}">
        <span class="grid size-20 place-items-center rounded-full bg-blood/90 text-white shadow-2xl shadow-blood/40 transition group-hover:scale-110 group-hover:bg-blood">
          <svg class="ml-1 size-8" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
        </span>
      </button>
      <noscript><a class="absolute inset-0 grid place-items-center bg-black/60 text-white underline" href="https://www.youtube.com/watch?v=${esc(id)}">Tonton di YouTube</a></noscript>
    </div>`;
}

export function dl(rows) {
  return `<dl class="divide-y divide-white/10 border-y border-white/10 text-sm">
      ${rows
        .filter(([, v]) => v)
        .map(
          ([k, v]) => `<div class="grid grid-cols-[7.5rem_1fr] gap-4 py-3">
        <dt class="font-display text-xs uppercase tracking-[0.2em] text-neutral-500">${esc(k)}</dt>
        <dd class="text-neutral-200">${v}</dd>
      </div>`
        )
        .join('\n      ')}
    </dl>`;
}
