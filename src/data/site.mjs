// Konfigurasi umum situs.
// Jika nama repo GitHub berubah, cukup ganti `url` dan `basePath` di bawah.
export const site = {
  name: 'Biohazard Fans',
  tagline: 'Arsip penggemar Resident Evil berbahasa Indonesia',
  description:
    'Biohazard Fans — arsip penggemar Resident Evil berbahasa Indonesia: seri utama Resident Evil 0 sampai Resident Evil Requiem (RE9), mini game, DLC, dan spin-off.',
  // URL publik GitHub Pages (dipakai untuk sitemap, canonical, dan Open Graph)
  url: 'https://aeng21.github.io/Resident-Evil-Web/',
  // Path dasar situs di GitHub Pages (dipakai oleh halaman 404)
  basePath: '/Resident-Evil-Web/',
  lang: 'id',
  author: 'Ahmad Musthafa Kamal',
  repo: 'https://github.com/Aeng21/Resident-Evil-Web',
  updated: 'November 2026',
};

export const nav = [
  { href: 'index.html', label: 'Beranda', key: 'home' },
  { href: 'series.html', label: 'Seri Utama', key: 'series' },
  { href: 'spin-off.html', label: 'Spin-Off', key: 'spinoff' },
  { href: 'tentang.html', label: 'Tentang Kami', key: 'about' },
];
