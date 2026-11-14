import { layout, esc } from '../layout.mjs';
import { container, dl } from '../components.mjs';
import { spinOffs, spinOffCategories } from '../../data/spin-offs.mjs';

const catLabel = Object.fromEntries(spinOffCategories.map((c) => [c.key, c.label]));

function card(s) {
  return `<article id="${s.id}" data-category="${s.category}" class="group flex scroll-mt-24 flex-col border border-white/10 bg-neutral-950 transition target:border-blood hover:border-white/30" data-reveal>
      <header class="flex items-start justify-between gap-4 border-b border-white/10 p-6">
        <div>
          <p class="font-display text-xs uppercase tracking-[0.25em] text-blood">${esc(catLabel[s.category])}</p>
          <h3 class="mt-2 font-display text-2xl uppercase leading-tight tracking-wide text-white">${esc(s.title)}</h3>
        </div>
        <span class="font-display text-3xl font-bold text-white/20 transition group-hover:text-white">${s.year}</span>
      </header>
      <div class="flex flex-1 flex-col p-6">
        <p class="text-sm leading-relaxed text-neutral-400">${esc(s.desc)}</p>
        <div class="mt-6">
          ${dl([
            ['Platform', esc(s.platforms)],
            ['Protagonis', esc(s.protagonists)],
            ['Latar', esc(s.setting)],
            ['Antagonis', s.antagonist !== '—' ? esc(s.antagonist) : ''],
          ])}
        </div>
        ${
          s.modes.length
            ? `<div class="mt-5 flex flex-wrap gap-2">${s.modes.map((m) => `<span class="chip text-[11px]">${esc(m)}</span>`).join('')}</div>`
            : ''
        }
        ${s.note ? `<p class="mt-5 border-l-2 border-blood bg-blood/10 p-4 text-sm leading-relaxed text-neutral-200"><strong class="font-display uppercase tracking-wider text-white">Kabar terbaru:</strong> ${esc(s.note)}</p>` : ''}
      </div>
    </article>`;
}

export function spinOffPage() {
  const sorted = [...spinOffs].sort((a, b) => a.year - b.year);
  const featured = spinOffs.find((s) => s.featured);

  const body = `
    <section class="relative isolate overflow-hidden border-b border-white/10">
      <img src="assets/img/bg/re3.webp" alt="" class="absolute inset-0 -z-20 size-full object-cover opacity-20">
      <div class="absolute inset-0 -z-10 bg-gradient-to-b from-black/40 to-black"></div>
      <div class="${container} py-20 sm:py-28">
        <p class="eyebrow">Arsip · Kisah Sampingan</p>
        <h1 class="mt-4 max-w-3xl font-display text-5xl font-bold uppercase leading-none tracking-wide text-white sm:text-7xl">Spin-<span class="text-blood">Off</span></h1>
        <p class="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-400">${spinOffs.length} judul di luar seri bernomor: dari <span class="text-white">Code: Veronica</span> dan <span class="text-white">Revelations</span> yang penting bagi kanon, hingga rail shooter, game online, dan judul konsol genggam.</p>
      </div>
    </section>

    <section class="${container} py-16">
      <a href="#${featured.id}" class="group relative block overflow-hidden border border-blood/60 bg-gradient-to-br from-blood/20 via-black to-black p-8 sm:p-12" data-reveal>
        <span aria-hidden="true" class="pointer-events-none absolute -right-4 -top-10 font-display text-[10rem] font-bold leading-none text-white/[0.04] sm:text-[14rem]">CV</span>
        <p class="eyebrow">Sorotan</p>
        <h2 class="mt-3 font-display text-4xl font-bold uppercase tracking-wide text-white sm:text-5xl">${esc(featured.title)}</h2>
        <p class="mt-4 max-w-2xl text-neutral-300">${esc(featured.note)}</p>
        <span class="mt-6 inline-block font-display text-xs uppercase tracking-[0.25em] text-blood transition group-hover:tracking-[0.35em]">Baca berkas →</span>
      </a>

      <div class="mt-16 flex flex-wrap items-center gap-2" role="toolbar" aria-label="Filter kategori" data-filter-bar>
        <button type="button" class="filter-btn" data-filter="all" aria-pressed="true">Semua <span class="text-neutral-500">${spinOffs.length}</span></button>
        ${spinOffCategories
          .map(
            (c) =>
              `<button type="button" class="filter-btn" data-filter="${c.key}" aria-pressed="false" title="${esc(c.desc)}">${esc(c.label)} <span class="text-neutral-500">${spinOffs.filter((s) => s.category === c.key).length}</span></button>`
          )
          .join('\n        ')}
      </div>

      <div class="mt-8 grid gap-6 lg:grid-cols-2" data-filter-grid>
        ${sorted.map(card).join('\n')}
      </div>
    </section>
  `;

  return layout({
    title: 'Spin-Off Resident Evil',
    description:
      'Daftar spin-off Resident Evil: Code: Veronica, Revelations 1 & 2, Survivor, Dead Aim, Outbreak, Umbrella Chronicles, Operation Raccoon City, Resistance, Re:Verse, dan lainnya.',
    path: 'spin-off.html',
    active: 'spinoff',
    body,
  });
}
