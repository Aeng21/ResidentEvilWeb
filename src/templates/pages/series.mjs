import { layout, esc } from '../layout.mjs';
import { container, heading, gameCard, badge } from '../components.mjs';
import { mainSeries } from '../../data/main-series.mjs';

// Urutan kronologi cerita (termasuk kisah sampingan kanon yang penting)
const chronology = [
  { when: 'Juli 1998', title: 'Resident Evil 0', id: 're0', note: 'Insiden Ecliptic Express' },
  { when: 'Juli 1998', title: 'Resident Evil', id: 're1', note: 'Insiden Spencer Mansion' },
  { when: 'Sep 1998', title: 'Resident Evil 3 (bagian awal)', id: 're3', note: 'Jill mulai melarikan diri' },
  { when: 'Sep 1998', title: 'Resident Evil 2', id: 're2', note: 'Kejatuhan Raccoon City' },
  { when: 'Okt 1998', title: 'Resident Evil 3 (akhir)', id: 're3', note: 'Raccoon City dihancurkan' },
  { when: 'Des 1998', title: 'Code: Veronica', href: 'spin-off.html#code-veronica', note: 'Pulau Rockfort & Antartika' },
  { when: '2004', title: 'Resident Evil 4', id: 're4', note: 'Misi penyelamatan di Spanyol' },
  { when: '2005', title: 'Revelations', href: 'spin-off.html#revelations', note: 'Kapal Queen Zenobia' },
  { when: '2009', title: 'Resident Evil 5', id: 're5', note: 'Akhir Albert Wesker' },
  { when: '2011', title: 'Revelations 2', href: 'spin-off.html#revelations-2', note: 'Pulau Sushestvovanie' },
  { when: '2012 – 2013', title: 'Resident Evil 6', id: 're6', note: 'Wabah C-Virus global' },
  { when: '2017', title: 'Resident Evil 7', id: 're7', note: 'Rumah keluarga Baker' },
  { when: '2021', title: 'Resident Evil Village', id: 're8', note: 'Desa Mother Miranda' },
  { when: 'Era modern', title: 'Resident Evil Requiem', id: 're9', note: 'Kembali ke Raccoon City' },
];

export function seriesPage() {
  const base = '';
  const totalExtras = mainSeries.reduce((n, g) => n + g.extras.length, 0);

  const body = `
    <section class="relative isolate overflow-hidden border-b border-white/10">
      <img src="assets/img/bg/re1.webp" alt="" class="absolute inset-0 -z-20 size-full object-cover opacity-25">
      <div class="absolute inset-0 -z-10 bg-gradient-to-b from-black/40 to-black"></div>
      <div class="${container} py-20 sm:py-28">
        <p class="eyebrow">Arsip · Seri Utama</p>
        <h1 class="mt-4 max-w-3xl font-display text-5xl font-bold uppercase leading-none tracking-wide text-white sm:text-7xl">Seri Utama <span class="text-blood">Resident Evil</span></h1>
        <p class="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-400">Sepuluh judul bernomor — dari prekuel Resident Evil 0 hingga Resident Evil Requiem (RE9) — beserta ${totalExtras} mini game, DLC, dan mode tambahan seperti <span class="text-white">Leon Must Die Forever</span>, <span class="text-white">Ethan Must Die</span>, dan <span class="text-white">The Mercenaries</span>.</p>
        <nav class="mt-10 flex flex-wrap gap-2" aria-label="Lompat ke bagian">
          <a href="#daftar" class="chip">Daftar game</a>
          <a href="#kronologi" class="chip">Kronologi cerita</a>
          <a href="#tabel" class="chip">Karakter &amp; bos</a>
          <a href="#mini-game" class="chip">Semua mini game &amp; DLC</a>
        </nav>
      </div>
    </section>

    <section id="daftar" class="${container} scroll-mt-20 py-20">
      ${heading({ eyebrow: 'Urutan rilis', title: 'Pilih berkas' })}
      <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        ${mainSeries.map((g) => gameCard(g, base)).join('\n')}
      </div>
    </section>

    <section id="kronologi" class="scroll-mt-20 border-y border-white/10 bg-neutral-950 py-20">
      <div class="${container}">
        ${heading({ eyebrow: 'Urutan cerita', title: 'Kronologi <span class="text-blood">di dalam cerita</span>', desc: 'Urutan rilis tidak sama dengan urutan cerita. Inilah garis waktu peristiwanya, termasuk kisah sampingan kanon yang penting.' })}
        <ol class="relative mt-14 border-l border-white/15 pl-8 sm:ml-4">
          ${chronology
            .map(
              (c) => `<li class="relative pb-10 last:pb-0" data-reveal>
            <span class="absolute -left-[37px] top-1.5 size-2.5 rotate-45 ${c.id ? 'bg-blood' : 'border border-white/60 bg-black'}"></span>
            <p class="font-display text-xs uppercase tracking-[0.25em] text-neutral-500">${esc(c.when)}</p>
            <a href="${c.id ? `series/${c.id}.html` : c.href}" class="mt-1 inline-block font-display text-xl uppercase tracking-wide text-white transition hover:text-blood">${esc(c.title)}</a>
            <p class="text-sm text-neutral-400">${esc(c.note)}${c.id ? '' : ' <span class="text-neutral-600">· spin-off</span>'}</p>
          </li>`
            )
            .join('\n          ')}
        </ol>
      </div>
    </section>

    <section id="tabel" class="${container} scroll-mt-20 py-20">
      ${heading({ eyebrow: 'Ringkasan', title: 'Protagonis &amp; bos terakhir' })}
      <div class="mt-10 overflow-x-auto border border-white/10" data-reveal>
        <table class="w-full min-w-[640px] text-left text-sm">
          <thead class="bg-white text-black">
            <tr>
              <th scope="col" class="px-4 py-3 font-display text-xs uppercase tracking-[0.2em]">Seri</th>
              <th scope="col" class="px-4 py-3 font-display text-xs uppercase tracking-[0.2em]">Tahun</th>
              <th scope="col" class="px-4 py-3 font-display text-xs uppercase tracking-[0.2em]">Protagonis</th>
              <th scope="col" class="px-4 py-3 font-display text-xs uppercase tracking-[0.2em]">Bos terakhir</th>
              <th scope="col" class="px-4 py-3 font-display text-xs uppercase tracking-[0.2em]">Ancaman</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/10">
            ${mainSeries
              .map(
                (g) => `<tr class="transition hover:bg-white/5">
              <th scope="row" class="px-4 py-4 align-top"><a href="series/${g.id}.html" class="font-display uppercase tracking-wide text-white hover:text-blood"><span class="text-blood">${g.no}</span> · ${esc(g.title)}</a></th>
              <td class="px-4 py-4 align-top text-neutral-400">${g.year}</td>
              <td class="px-4 py-4 align-top text-neutral-300">${g.protagonists.map(esc).join('<br>')}</td>
              <td class="px-4 py-4 align-top text-neutral-300">${g.finalBoss.map(esc).join('<br>')}</td>
              <td class="px-4 py-4 align-top text-neutral-400">${esc(g.virus)}</td>
            </tr>`
              )
              .join('\n            ')}
          </tbody>
        </table>
      </div>
    </section>

    <section id="mini-game" class="scroll-mt-20 border-t border-white/10 bg-neutral-950 py-20">
      <div class="${container}">
        ${heading({ eyebrow: 'Konten tambahan', title: 'Semua mini game, DLC &amp; mode', desc: 'Daftar lengkap konten di luar cerita utama dari setiap seri. Klik nama game untuk membaca penjelasan masing-masing.' })}
        <div class="mt-6 flex flex-wrap gap-2" data-reveal>${['Mini Game', 'DLC', 'Skenario', 'Mode', 'Multiplayer', 'Segera'].map(badge).join('')}</div>
        <div class="mt-12 grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-2">
          ${mainSeries
            .map(
              (g) => `<div class="bg-black p-6" data-reveal>
            <a href="series/${g.id}.html#ekstra" class="group flex items-baseline gap-3">
              <span class="font-display text-3xl font-bold text-blood">${g.no}</span>
              <h3 class="font-display text-lg uppercase tracking-wide text-white transition group-hover:text-blood">${esc(g.title)}</h3>
            </a>
            <ul class="mt-4 space-y-2">
              ${g.extras
                .map(
                  (x) => `<li class="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">${badge(x.type)}<span class="text-neutral-200">${esc(x.name)}</span></li>`
                )
                .join('\n              ')}
            </ul>
          </div>`
            )
            .join('\n          ')}
        </div>
      </div>
    </section>
  `;

  return layout({
    title: 'Seri Utama (RE 0 – RE 9)',
    description:
      'Daftar lengkap seri utama Resident Evil dari RE 0 sampai Resident Evil Requiem (RE9): kronologi cerita, protagonis, bos terakhir, serta semua mini game dan DLC seperti Leon Must Die Forever dan Ethan Must Die.',
    path: 'series.html',
    active: 'series',
    body,
  });
}
