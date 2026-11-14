// Generator situs statis: menulis semua halaman HTML ke docs/ dan menyalin aset.
// CSS dibuat terpisah oleh Tailwind CLI (lihat "build:css" di package.json).
import { mkdir, writeFile, cp, rm, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { site } from '../src/data/site.mjs';
import { mainSeries } from '../src/data/main-series.mjs';
import { homePage } from '../src/templates/pages/home.mjs';
import { seriesPage } from '../src/templates/pages/series.mjs';
import { gamePage } from '../src/templates/pages/game.mjs';
import { spinOffPage } from '../src/templates/pages/spinoff.mjs';
import { aboutPage } from '../src/templates/pages/about.mjs';
import { notFoundPage } from '../src/templates/pages/notfound.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'docs');

const pages = [
  ['index.html', homePage()],
  ['series.html', seriesPage()],
  ['spin-off.html', spinOffPage()],
  ['tentang.html', aboutPage()],
  ['404.html', notFoundPage()],
  ...mainSeries.map((g) => [`series/${g.id}.html`, gamePage(g)]),
];

async function write(rel, content) {
  const file = join(out, rel);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, content, 'utf8');
}

// Bersihkan output lama, kecuali CSS (dibuat ulang oleh Tailwind sesudahnya)
if (existsSync(out)) {
  for (const entry of await readdir(out)) {
    if (entry === 'assets') continue;
    await rm(join(out, entry), { recursive: true, force: true });
  }
  for (const entry of ['img', 'js', 'audio']) {
    await rm(join(out, 'assets', entry), { recursive: true, force: true });
  }
}

for (const [rel, html] of pages) await write(rel, html);

// Aset statis
await cp(join(root, 'public'), out, { recursive: true });
await cp(join(root, 'src', 'js'), join(out, 'assets', 'js'), { recursive: true });

// File pendukung hosting
await write('.nojekyll', '');
await write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site.url}sitemap.xml\n`);
const today = new Date().toISOString().slice(0, 10);
const urls = pages
  .filter(([rel]) => rel !== '404.html')
  .map(([rel]) => `  <url><loc>${site.url}${rel === 'index.html' ? '' : rel}</loc><lastmod>${today}</lastmod></url>`)
  .join('\n');
await write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);

console.log(`✔ ${pages.length} halaman ditulis ke docs/`);
