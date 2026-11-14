import { layout, esc } from '../layout.mjs';
import { container, heading, gameCard } from '../components.mjs';
import { mainSeries } from '../../data/main-series.mjs';
import { spinOffs } from '../../data/spin-offs.mjs';

const founders = [
  {
    img: 'spencer',
    name: 'Ozwell E. Spencer',
    role: 'Pendiri & Presiden Umbrella',
    field: 'Strategi, politik & pendanaan',
    bio: 'Bangsawan Eropa yang terobsesi menciptakan manusia unggul dan menjadi “dewa” bagi dunia baru. Dialah otak di balik berdirinya Umbrella. Ia tewas di tangan Albert Wesker pada 2006, seperti dikisahkan dalam DLC Lost in Nightmares (RE5).',
  },
  {
    img: 'marcus',
    name: 'Dr. James Marcus',
    role: 'Salah satu pendiri Umbrella',
    field: 'Virologi & genetika',
    bio: 'Ilmuwan jenius yang memimpin Fasilitas Pelatihan Umbrella dan menciptakan T-Virus dengan menggabungkan virus Progenitor dan DNA lintah. Dibunuh pada 1988 atas perintah Spencer oleh dua muridnya, Wesker dan Birkin — lalu bangkit kembali di Resident Evil 0.',
  },
  {
    img: 'ashford',
    name: 'Edward Ashford',
    role: 'Salah satu pendiri Umbrella',
    field: 'Genetika & bioteknologi',
    bio: 'Bangsawan sekaligus ilmuwan yang ikut menemukan virus Progenitor. Ia meninggal pada 1968, tak lama setelah Umbrella berdiri. Keturunannya — Alexander, Alfred, dan Alexia Ashford — menjadi pusat cerita Code: Veronica.',
  },
];

const eras = [
  { years: '1996 – 2003', name: 'Era Klasik', text: 'Kamera fixed angle, kontrol tank, ink ribbon, dan teka-teki mansion. Dari Resident Evil pertama hingga RE0 dan Code: Veronica.' },
  { years: '2005 – 2012', name: 'Era Aksi', text: 'RE4 memperkenalkan kamera over-the-shoulder. RE5 dan RE6 membawa skala global, co-op, dan pertarungan sinematik.' },
  { years: '2017 – kini', name: 'Era Kebangkitan Horor', text: 'RE7 kembali ke horor personal dengan sudut pandang orang pertama, disusul remake RE2, RE3, RE4, Village, dan Requiem.' },
];

export function homePage() {
  const base = '';
  const totalExtras = mainSeries.reduce((n, g) => n + g.extras.length, 0);
  const latest = mainSeries.find((g) => g.latest);

  const body = `
    <!-- HERO -->
    <section class="relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden">
      <img src="assets/img/bg/home.webp" alt="" class="absolute inset-0 -z-20 size-full object-cover opacity-40" fetchpriority="high">
      <div class="absolute inset-0 -z-10 bg-gradient-to-b from-black/60 via-black/70 to-black"></div>
      <div class="grain absolute inset-0 -z-10"></div>
      <div class="${container} w-full py-20 text-center">
        <p class="eyebrow justify-center">Arsip Penggemar · Sejak 1996</p>
        <h1 class="mt-6">
          <span class="sr-only">Resident Evil</span>
          <img src="assets/img/brand/re-logo.webp" alt="" width="1200" height="278" class="mx-auto w-full max-w-3xl drop-shadow-[0_10px_30px_rgba(0,0,0,0.9)]">
        </h1>
        <p class="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
          Menelusuri teror biologis Umbrella Corporation — dari mansion di Pegunungan Arklay hingga reruntuhan Raccoon City di <span class="text-white">Resident Evil Requiem</span>.
        </p>
        <div class="mt-10 flex flex-wrap justify-center gap-3">
          <a href="series.html" class="btn-primary">Jelajahi Seri Utama</a>
          <a href="spin-off.html" class="btn-ghost">Lihat Spin-Off</a>
        </div>
      </div>
      <a href="#sejarah" class="absolute bottom-6 left-1/2 -translate-x-1/2 text-neutral-500 transition hover:text-white" aria-label="Gulir ke bawah">
        <svg class="size-6 animate-bounce" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m6 9 6 6 6-6"/></svg>
      </a>
    </section>

    <!-- STATISTIK -->
    <section class="border-y border-white/10 bg-neutral-950">
      <dl class="${container} grid grid-cols-2 divide-white/10 md:grid-cols-4 md:divide-x">
        ${[
          [mainSeries.length, 'Seri utama'],
          [totalExtras, 'Mini game, DLC & mode'],
          [spinOffs.length, 'Judul spin-off'],
          [new Date().getFullYear() - 1996 + '+', 'Tahun teror'],
        ]
          .map(
            ([v, l]) => `<div class="flex flex-col-reverse px-4 py-8 text-center">
          <dt class="mt-1 text-xs uppercase tracking-[0.25em] text-neutral-500">${l}</dt>
          <dd class="font-display text-4xl font-bold text-white sm:text-5xl">${v}</dd>
        </div>`
          )
          .join('')}
      </dl>
    </section>

    <!-- SEJARAH -->
    <section id="sejarah" class="${container} scroll-mt-20 py-24">
      <div class="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          ${heading({ eyebrow: 'Berkas 01 — Asal-usul', title: 'Apa itu <span class="text-blood">Resident Evil</span>?' })}
          <div class="prose-dark mt-8" data-reveal>
            <p>Resident Evil — dikenal sebagai <em>Biohazard</em> (バイオハザード) di Jepang — adalah seri video game <strong>survival horror</strong> yang dikembangkan dan diterbitkan oleh Capcom. Game pertamanya dirilis pada 1996 untuk PlayStation dan sejak itu menjadi salah satu waralaba horor paling berpengaruh dalam sejarah video game.</p>
            <p>Nama <em>Biohazard</em> menggambarkan tema utamanya: ancaman biologis, eksperimen genetika, dan virus mematikan. Karena masalah merek dagang di Amerika Serikat, Capcom memakai nama <em>Resident Evil</em> untuk pasar internasional — terinspirasi dari latar game pertama, sebuah rumah besar yang “dihuni” kejahatan.</p>
            <p>Hampir semua tragedi dalam seri ini berakar pada <strong>Umbrella Corporation</strong>, perusahaan farmasi raksasa yang diam-diam mengembangkan senjata biologis (B.O.W.). Ketika Umbrella runtuh, risetnya tersebar ke kelompok teroris, perusahaan gelap, dan individu haus kekuasaan — membuat ancaman bioterorisme menyebar ke seluruh dunia.</p>
          </div>
        </div>
        <figure class="relative self-start" data-reveal>
          <img src="assets/img/misc/stairway-of-the-sun.webp" alt="Taman bunga Stairway of the Sun, sumber virus Progenitor" width="850" height="541" loading="lazy" class="w-full border border-white/10 object-cover">
          <figcaption class="mt-4 border-l-2 border-blood pl-4 text-sm leading-relaxed text-neutral-400">
            <span class="font-display uppercase tracking-[0.2em] text-white">Stairway of the Sun.</span>
            Bunga langka di Afrika yang menjadi inang virus <strong class="text-neutral-200">Progenitor</strong>. Dari sinilah lahir T-Virus, G-Virus, T-Veronica, Uroboros, dan berbagai senjata biologis lainnya.
          </figcaption>
        </figure>
      </div>

      <ol class="mt-20 grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-3">
        ${eras
          .map(
            (e, i) => `<li class="bg-black p-7" data-reveal>
          <p class="font-display text-sm tracking-[0.25em] text-blood">0${i + 1} · ${e.years}</p>
          <h3 class="mt-3 font-display text-2xl uppercase tracking-wide text-white">${e.name}</h3>
          <p class="mt-3 text-sm leading-relaxed text-neutral-400">${e.text}</p>
        </li>`
          )
          .join('')}
      </ol>
    </section>

    <!-- PENDIRI UMBRELLA -->
    <section class="relative border-y border-white/10 bg-neutral-950 py-24">
      <div class="${container}">
        <div class="flex flex-col items-center text-center" data-reveal>
          <p class="eyebrow justify-center">Berkas 02 — Rahasia Perusahaan</p>
          <h2 class="mt-3 font-display text-3xl font-semibold uppercase tracking-wide text-white sm:text-4xl">Para Pendiri <span class="text-blood">Umbrella Corporation</span></h2>
          <img src="assets/img/brand/umbrella-logo.webp" alt="Logo Umbrella Corporation" width="800" height="224" loading="lazy" class="mt-8 w-56 opacity-90 sm:w-72">
          <p class="mt-6 max-w-2xl text-neutral-400">Pada 1960-an, tiga orang menemukan virus Progenitor di Afrika. Pada 1968 mereka mendirikan Umbrella — perusahaan farmasi yang di balik layar menjadi pabrik senjata biologis.</p>
        </div>
        <div class="mt-14 grid gap-6 md:grid-cols-3">
          ${founders
            .map(
              (f) => `<article class="group flex flex-col border border-white/10 bg-black transition hover:border-blood" data-reveal>
            <div class="overflow-hidden border-b border-white/10">
              <img src="assets/img/founders/${f.img}.webp" alt="${esc(f.name)}" width="264" height="337" loading="lazy" class="mx-auto aspect-[264/337] w-full max-w-[18rem] object-cover grayscale transition duration-500 group-hover:grayscale-0">
            </div>
            <div class="flex flex-1 flex-col p-6">
              <h3 class="font-display text-xl uppercase tracking-wide text-white">${esc(f.name)}</h3>
              <p class="mt-1 text-xs uppercase tracking-[0.2em] text-blood">${esc(f.role)}</p>
              <p class="mt-1 text-xs text-neutral-500">Keahlian: ${esc(f.field)}</p>
              <p class="mt-4 text-sm leading-relaxed text-neutral-400">${esc(f.bio)}</p>
            </div>
          </article>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- SERI TERBARU -->
    <section class="${container} py-24">
      <a href="series/${latest.id}.html" class="group relative grid overflow-hidden border border-white/10 transition hover:border-blood lg:grid-cols-2" data-reveal>
        <div class="relative aspect-video lg:aspect-auto">
          <img src="assets/img/cover/${latest.id}.webp" alt="${esc(latest.title)}" width="1280" height="720" loading="lazy" class="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-105">
        </div>
        <div class="relative bg-neutral-950 p-8 sm:p-12">
          <p class="eyebrow">Seri terbaru · ${latest.releases[0].date}</p>
          <h2 class="mt-4 font-display text-4xl font-bold uppercase leading-none tracking-wide text-white sm:text-5xl">${esc(latest.title)}</h2>
          <p class="mt-5 leading-relaxed text-neutral-400">${esc(latest.summary)}</p>
          <ul class="mt-6 space-y-2 text-sm text-neutral-300">
            ${latest.highlights.map((h) => `<li class="flex gap-3"><span class="mt-2 size-1.5 shrink-0 bg-blood"></span>${esc(h)}</li>`).join('')}
          </ul>
          <span class="btn-primary mt-8">Baca berkas lengkap</span>
        </div>
      </a>
    </section>

    <!-- SEMUA SERI -->
    <section class="${container} pb-8">
      <div class="flex flex-wrap items-end justify-between gap-6">
        ${heading({ eyebrow: 'Berkas 03 — Seri Utama', title: 'Dari RE 0 sampai RE 9', desc: 'Sepuluh judul utama yang membentuk kisah besar Resident Evil, lengkap dengan mini game, DLC, dan mode tambahannya.' })}
        <a href="series.html" class="btn-ghost" data-reveal>Semua seri →</a>
      </div>
      <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        ${mainSeries.slice(0, 8).map((g) => gameCard(g, base)).join('\n')}
      </div>
    </section>

    <!-- AJAKAN -->
    <section class="${container} pt-16">
      <div class="grid gap-6 md:grid-cols-2">
        <a href="spin-off.html" class="group border border-white/10 p-8 transition hover:border-blood" data-reveal>
          <p class="eyebrow">Berkas 04</p>
          <h2 class="mt-3 font-display text-2xl uppercase tracking-wide text-white">Spin-Off &amp; Kisah Sampingan</h2>
          <p class="mt-3 text-sm leading-relaxed text-neutral-400">Code: Veronica, Revelations, Outbreak, hingga rail shooter dan game online — ${spinOffs.length} judul di luar seri bernomor.</p>
          <span class="mt-6 inline-block font-display text-xs uppercase tracking-[0.25em] text-blood">Buka arsip →</span>
        </a>
        <a href="tentang.html" class="group flex items-center gap-6 border border-white/10 bg-white p-8 text-black transition hover:border-blood" data-reveal>
          <img src="assets/img/jocrong/jocrong.webp" alt="Maskot Ayam Jocrong" width="286" height="367" loading="lazy" class="h-28 w-auto shrink-0 transition duration-300 group-hover:-rotate-6 sm:h-32">
          <div>
            <p class="font-display text-xs uppercase tracking-[0.3em] text-blood">Tentang Kami</p>
            <h2 class="mt-2 font-display text-2xl uppercase tracking-wide">Kenalan dengan Jocrong</h2>
            <p class="mt-2 text-sm leading-relaxed text-neutral-600">Maskot ayam penjaga arsip ini — dan orang di balik situs.</p>
          </div>
        </a>
      </div>
    </section>
  `;

  return layout({ title: '', path: 'index.html', active: 'home', body });
}
