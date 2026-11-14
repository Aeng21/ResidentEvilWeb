// Server statis kecil untuk melihat hasil build secara lokal: npm run preview
// Meniru GitHub Pages: situs disajikan di bawah basePath (mis. /Resident-Evil-Web/).
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from '../src/data/site.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'docs');
const port = Number(process.env.PORT) || 4173;
const base = site.basePath;

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.mp3': 'audio/mpeg',
};

const server = createServer(async (req, res) => {
  let url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (url === '/') {
    res.writeHead(302, { Location: base });
    return res.end();
  }
  if (url.startsWith(base)) url = '/' + url.slice(base.length);
  let file = normalize(join(root, url));
  if (!file.startsWith(root)) {
    res.writeHead(403);
    return res.end();
  }
  try {
    if ((await stat(file)).isDirectory()) file = join(file, 'index.html');
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404, { 'Content-Type': types['.html'] });
    res.end(await readFile(join(root, '404.html')).catch(() => 'Not found'));
  }
});

// Jika port sedang dipakai (mis. preview lain masih berjalan), coba port berikutnya.
function listen(p, triesLeft = 10) {
  server.once('error', (err) => {
    if (err.code === 'EADDRINUSE' && triesLeft > 0) {
      console.log(`Port ${p} sedang dipakai, mencoba ${p + 1}...`);
      listen(p + 1, triesLeft - 1);
    } else {
      throw err;
    }
  });
  server.listen(p);
}
server.once('listening', () => {
  server.removeAllListeners('error');
  console.log(`▶ Preview: http://localhost:${server.address().port}${base}  (Ctrl+C untuk berhenti)`);
});
listen(port);
