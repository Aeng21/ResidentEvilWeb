# Biohazard Fans

Arsip penggemar **Resident Evil** berbahasa Indonesia, berupa situs statis yang dibangun dengan **Tailwind CSS v4**.

- **Seri utama**: Resident Evil 0 sampai Resident Evil Requiem (RE9). Setiap game punya halaman sendiri berisi sinopsis, gameplay, karakter, trailer, serta **semua mini game, DLC, dan mode tambahan** (Leon Must Die Forever, Ethan Must Die, The Mercenaries, The 4th Survivor, Separate Ways, Shadows of Rose, dll.).
- **Spin-off**: Code: Veronica, Revelations 1 & 2, Survivor, Dead Aim, Outbreak, Umbrella Chronicles, Resistance, Re:Verse, dan lainnya, lengkap dengan filter kategori.
- **Tentang Kami**: author **Ahmad Musthafa Kamal** dan maskot interaktif **Ayam Jocrong**.

Tema: hitam & putih untuk kesan kelam, dengan aksen merah darah khas Resident Evil.

## Struktur folder

```
src/
  data/          ← SEMUA konten ada di sini (edit file ini untuk mengubah isi situs)
    site.mjs         nama situs, URL, author
    main-series.mjs  data RE 0 – RE 9 + mini game/DLC
    spin-offs.mjs    data spin-off
  templates/     ← tampilan HTML (layout, komponen, tiap halaman)
  styles/main.css← Tailwind CSS + warna tema
  js/            ← interaksi (menu, musik, filter, maskot Jocrong)
public/          ← gambar, audio, favicon (disalin apa adanya)
scripts/         ← build.mjs (generator HTML) & serve.mjs (preview lokal)
design/          ← file asli maskot (tidak ikut di-deploy)
docs/            ← HASIL BUILD, inilah yang dipublikasikan GitHub Pages
```

## Menjalankan di komputer

Butuh [Node.js](https://nodejs.org) 18 ke atas.

```bash
npm install        # sekali saja
npm run dev        # build + buka preview di http://localhost:4173/Resident-Evil-Web/
```

Perintah lain:

| Perintah | Fungsi |
| --- | --- |
| `npm run build` | Membuat ulang seluruh isi `docs/` (HTML + CSS) |
| `npm run preview` | Menjalankan preview tanpa build ulang |
| `npm run watch:css` | Build ulang CSS otomatis saat class Tailwind berubah |

> Setiap kali mengubah file di `src/` atau `public/`, jalankan `npm run build` lalu commit folder `docs/`.

## Hosting di GitHub Pages

1. Jalankan `npm run build`, lalu commit dan push semuanya (termasuk folder `docs/`) ke branch `main`.
2. Di GitHub, buka **Settings → Pages**.
3. Pada **Build and deployment**, pilih **Source: Deploy from a branch**, lalu **Branch: `main`** dan folder **`/docs`**. Klik **Save**.
4. Setelah 1–2 menit, situs tersedia di `https://aeng21.github.io/Resident-Evil-Web/`.

Jika nama repo atau username berubah, ganti `url` dan `basePath` di [src/data/site.mjs](src/data/site.mjs), lalu build ulang. Keduanya dipakai untuk sitemap, link canonical, dan halaman 404.

## Menambah atau mengubah konten

Contoh menambah mini game baru di RE9: buka `src/data/main-series.mjs`, cari `id: 're9'`, lalu tambahkan item di `extras`:

```js
{ name: 'Nama Mode', type: 'Mini Game', from: 'Update gratis (tanggal)', desc: 'Penjelasan singkat.' },
```

Pilihan `type`: `Mini Game`, `DLC`, `Mode`, `Skenario`, `Multiplayer`, `Segera`.

## Kredit & penafian

Dibuat oleh **Ahmad Musthafa Kamal**, dengan maskot **Ayam Jocrong**.

Situs penggemar non-komersial yang tidak berafiliasi dengan CAPCOM. Resident Evil, Biohazard, serta semua nama, logo, karakter, dan gambar terkait adalah milik CAPCOM CO., LTD.
