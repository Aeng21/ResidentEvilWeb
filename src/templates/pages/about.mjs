import { layout, esc } from '../layout.mjs';
import { container, heading } from '../components.mjs';
import { site } from '../../data/site.mjs';

const jocrongProfile = [
  ['Nama', 'Ayam Jocrong'],
  ['Jenis', 'Ayam pixel-art (strain tahan T-Virus)'],
  ['Ciri khas', 'Jambul merah menyala & mata yang selalu mengikuti kursormu'],
  ['Jabatan', 'Maskot & penjaga arsip Biohazard Fans'],
  ['Hobi', 'Ngoding sampai larut malam, menemani pembaca'],
  ['Motto', '“Tetap tenang, hemat amunisi, jangan lupa makan.”'],
];

export function aboutPage() {
  const body = `
    <section class="relative isolate overflow-hidden border-b border-white/10">
      <div class="grain absolute inset-0 -z-10"></div>
      <div class="${container} py-20 sm:py-28">
        <p class="eyebrow">Arsip · Personel</p>
        <h1 class="mt-4 font-display text-5xl font-bold uppercase leading-none tracking-wide text-white sm:text-7xl">Tentang <span class="text-blood">Kami</span></h1>
        <p class="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-400">${esc(site.name)} adalah arsip penggemar Resident Evil berbahasa Indonesia — tempat merangkum cerita, karakter, mini game, dan sejarah seri survival horror favorit kami dengan bahasa yang mudah dipahami.</p>
      </div>
    </section>

    <!-- AUTHOR -->
    <section class="${container} py-20">
      <div class="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <div class="relative border border-white/10 bg-neutral-950 p-8 sm:p-10" data-reveal>
          <span aria-hidden="true" class="absolute right-6 top-6 font-display text-xs uppercase tracking-[0.3em] text-neutral-600">ID-001</span>
          <div class="grid size-24 place-items-center bg-blood font-display text-4xl font-bold tracking-wider text-white">AMK</div>
          <p class="mt-8 font-display text-xs uppercase tracking-[0.3em] text-blood">Author</p>
          <h2 class="mt-2 font-display text-3xl font-semibold uppercase tracking-wide text-white sm:text-4xl">${esc(site.author)}</h2>
          <p class="mt-1 text-sm uppercase tracking-[0.2em] text-neutral-500">Penulis · Desainer · Developer</p>
          <p class="mt-6 leading-relaxed text-neutral-400">Penggemar Resident Evil yang menulis seluruh konten, merancang tampilan, dan membangun situs ini dari nol. Dari dokumen Umbrella sampai daftar mini game, semuanya dirangkum agar penggemar baru maupun lama bisa menikmati kisah Resident Evil dalam bahasa Indonesia.</p>
          <a href="${site.repo}" rel="noopener" class="btn-ghost mt-8">
            <svg class="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>
            Lihat di GitHub
          </a>
        </div>
        <div data-reveal>
          ${heading({ eyebrow: 'Misi', title: 'Kenapa situs ini dibuat?' })}
          <ul class="mt-8 space-y-6">
            ${[
              ['Merangkum dalam satu tempat', 'Seri utama RE 0 sampai RE 9, setiap mini game dan DLC-nya, serta spin-off — tersusun rapi dan mudah dicari.'],
              ['Berbahasa Indonesia', 'Sebagian besar referensi Resident Evil berbahasa Inggris atau Jepang. Kami ingin penggemar di Indonesia punya sumber yang ramah.'],
              ['Ringan & terbuka', 'Situs statis tanpa iklan dan pelacak, dibangun dengan HTML dan Tailwind CSS, dan kodenya terbuka di GitHub.'],
            ]
              .map(
                ([t, d], i) => `<li class="flex gap-5">
              <span class="font-display text-2xl font-bold text-blood">0${i + 1}</span>
              <div>
                <h3 class="font-display text-lg uppercase tracking-wide text-white">${t}</h3>
                <p class="mt-1 text-sm leading-relaxed text-neutral-400">${d}</p>
              </div>
            </li>`
              )
              .join('')}
          </ul>
        </div>
      </div>
    </section>

    <!-- MASKOT JOCRONG -->
    <section id="jocrong" class="scroll-mt-16 bg-white text-black">
      <div class="${container} py-20">
        <div class="max-w-3xl" data-reveal>
          <p class="eyebrow">Maskot resmi</p>
          <h2 class="mt-3 font-display text-4xl font-bold uppercase tracking-wide sm:text-5xl">Ayam <span class="text-blood">Jocrong</span></h2>
          <p class="mt-4 text-lg leading-relaxed text-neutral-600">Penjaga arsip Biohazard Fans. Ia selamat dari wabah berkat jambul merahnya yang konon kebal virus — dan sekarang sibuk menemani setiap pengunjung. Coba gerakkan kursor atau sentuh layar: Jocrong akan menoleh mengikutimu.</p>
        </div>

        <div class="mt-14 grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div class="relative isolate grid min-h-[22rem] place-items-center overflow-hidden border-2 border-black bg-neutral-100" data-reveal>
            <div class="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(193,18,31,0.12),transparent_65%)]"></div>
            <div id="jocrong-stage" class="relative z-0 flex items-center justify-center py-10" aria-live="off">
              <noscript><img src="assets/img/jocrong/jocrong.webp" alt="Maskot Ayam Jocrong" width="286" height="367" class="h-64 w-auto"></noscript>
            </div>
            <p class="absolute bottom-3 left-4 font-display text-[11px] uppercase tracking-[0.3em] text-neutral-500">Live · interaktif</p>
          </div>

          <div class="flex flex-col border-2 border-black" data-reveal>
            <dl class="divide-y divide-black/10">
              ${jocrongProfile
                .map(
                  ([k, v]) => `<div class="grid grid-cols-[7rem_1fr] gap-4 px-6 py-4">
                <dt class="font-display text-xs uppercase tracking-[0.2em] text-blood">${k}</dt>
                <dd class="text-sm text-neutral-800">${esc(v)}</dd>
              </div>`
                )
                .join('')}
            </dl>
            <p class="mt-auto border-t-2 border-black bg-black px-6 py-4 text-sm leading-relaxed text-neutral-300"><span class="font-display uppercase tracking-wider text-blood">Fakta unik:</span> di Resident Evil 4, ayam di desa Ganado bisa bertelur — dan telurnya memulihkan nyawa Leon. Jadi, ayam memang pahlawan yang terlupakan di dunia Resident Evil.</p>
          </div>
        </div>

        <figure class="mt-8 grid overflow-hidden border-2 border-black bg-black sm:grid-cols-[auto_1fr] sm:items-center" data-reveal>
          <img src="assets/img/jocrong/jocrong-ngoding.webp" alt="Animasi Jocrong sedang ngoding di depan laptop" width="500" height="395" loading="lazy" class="w-full max-w-sm [image-rendering:pixelated]">
          <figcaption class="p-8 text-neutral-300">
            <p class="font-display text-xs uppercase tracking-[0.3em] text-blood">Di balik layar</p>
            <p class="mt-3 font-display text-2xl uppercase tracking-wide text-white">Jocrong sedang ngoding</p>
            <p class="mt-3 text-sm leading-relaxed text-neutral-400">Setiap baris kode situs ini “ditemani” Jocrong — lengkap dengan secangkir kopi dan sebutir telur cadangan di bawah meja.</p>
          </figcaption>
        </figure>
      </div>
    </section>

    <!-- DISCLAIMER -->
    <section class="${container} py-20">
      <div class="grid gap-6 md:grid-cols-2">
        <div class="border border-white/10 p-8" data-reveal>
          <h2 class="font-display text-xl uppercase tracking-wide text-white">Penafian</h2>
          <p class="mt-4 text-sm leading-relaxed text-neutral-400">Biohazard Fans adalah situs penggemar non-komersial dan <strong class="text-neutral-200">tidak berafiliasi dengan CAPCOM</strong>. Resident Evil, Biohazard, dan semua nama, logo, karakter, serta gambar terkait adalah milik CAPCOM CO., LTD. Gambar dipakai hanya untuk keperluan informasi dan apresiasi.</p>
        </div>
        <div class="border border-white/10 p-8" data-reveal>
          <h2 class="font-display text-xl uppercase tracking-wide text-white">Menemukan kesalahan?</h2>
          <p class="mt-4 text-sm leading-relaxed text-neutral-400">Informasi diperbarui terakhir pada ${esc(site.updated)}. Jika ada data yang keliru atau sudah usang, silakan kirim masukan melalui <a href="${site.repo}/issues" rel="noopener" class="text-white underline decoration-blood underline-offset-4">GitHub Issues</a>.</p>
        </div>
      </div>
    </section>
  `;

  return layout({
    title: 'Tentang Kami',
    description: `Tentang Biohazard Fans: dibuat oleh ${site.author}, dengan maskot Ayam Jocrong.`,
    path: 'tentang.html',
    active: 'about',
    body,
    scripts: `<script src="assets/js/jocrong-mascot.js" data-manual></script>
  <script>
    (function () {
      var stage = document.getElementById('jocrong-stage');
      if (!stage || !window.JocrongMascot) return;
      var size = Math.min(240, Math.round(window.innerWidth * 0.55));
      window.JocrongMascot.mount(stage, { size: size, position: 'inline' });
    })();
  </script>`,
  });
}
