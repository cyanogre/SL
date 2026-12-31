// Servidor estático mínimo: node tests/server.mjs [puerto] [raíz extra]
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), extra = process.argv[3];
const T = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.png': 'image/png', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.jpg': 'image/jpeg', '.json': 'application/json' };
export const serve = (port = 8080) => new Promise((ok) => {
  const s = http.createServer((q, r) => {
    let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
    for (const base of [root, extra].filter(Boolean)) { const f = path.join(base, path.normalize(p)); if (f.startsWith(base) && fs.existsSync(f) && fs.statSync(f).isFile()) { r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' }); return fs.createReadStream(f).pipe(r); } }
    r.writeHead(404); r.end();
  }).listen(port, () => ok(s));
});
if (process.argv[1] === fileURLToPath(import.meta.url)) { const p = +process.argv[2] || 8080; await serve(p); console.log(`Las tres y siete, en http://localhost:${p}`); }
