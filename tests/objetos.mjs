// Abre cada objeto de cerca y pulsa todos sus sitios con el ratón o el dedo, como quien juega. node tests/objetos.mjs [ids] [movil] [carpeta de capturas]
import { spawn } from 'node:child_process'; import { createRequire } from 'node:module'; import { serve } from './server.mjs';
const [a, modo, dir] = process.argv.slice(2);
if (!a) { // en cuatro procesos: dos de ratón y dos de dedo
  const { readFileSync } = await import('node:fs'), ids = [...readFileSync(new URL('../js/piezas.js', import.meta.url), 'utf8').matchAll(/^ {2}(\w+): \{$/gm)].map((m) => m[1]), g = [[], []]; ids.forEach((id, i) => g[i % 2].push(id));
  const R = await Promise.all(g.flatMap((L) => ['raton', 'movil'].map((m) => new Promise((r) => { let o = ''; const k = spawn(process.execPath, [process.argv[1], L.join(','), m]); k.stdout.on('data', (d) => (o += d)); k.stderr.on('data', (d) => (o += d)); k.on('close', (e) => { console.log(o.trim()); r(e); }); })))); process.exit(R.some(Boolean) ? 1 : 0);
}
const { chromium } = createRequire(import.meta.url)('playwright'), movil = modo === 'movil', [W, H] = movil ? [390, 780] : [960, 540], port = 9900 + Math.floor(Math.random() * 900), srv = await serve(port), b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), c = await b.newContext({ viewport: { width: W, height: H }, hasTouch: movil, isMobile: movil }), p = await c.newPage(), errs = [], mal = [];
p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => ['error', 'warning'].includes(m.type()) && /objeto|TypeError|Error:/.test(m.text()) && errs.push(m.text().slice(0, 200))); p.on('response', (r) => r.status() >= 400 && /objetos|cuadros/.test(r.url()) && errs.push(r.status() + ' ' + r.url()));
await p.goto(`http://localhost:${port}/?q=0`); await p.waitForFunction("window.game?.mode==='title'", null, { timeout: 60000 });
await p.evaluate(() => {
  const g = game; document.querySelector('#title').className = 'off'; g.manual = true; g.started = true; g.S.flags.llegada = 1; g.S.hour = 13; g.mode = 'play'; g.rapido = true; g.ui.fade = async () => {}; for (const k of ['vera', 'clara', 'gus', 'iris']) g.S.rel[k] = { met: 1, p: 0, e: 0 }; g.maxSt();
  window.anda = (n = 1) => { for (let i = 0; i < n; i++) g.step(1 / 30); }; const esp = () => new Promise((r) => setTimeout(r, 0));
  window.libre = async () => { const L = g.lupa; for (let i = 0; i < 1500 && L.on && L.ocup; i++) { anda(2); g.ui.key('ok'); await esp(); } for (let i = 0; i < 80 && document.querySelector('.dlg'); i++) await new Promise((r) => setTimeout(r, 20)); anda(20); return !L.ocup; };
  window.sitio = async () => { // el siguiente sin ver: se gira hasta que da la cara
    const L = g.lupa; for (let i = 0; i < 72; i++) { anda(i ? 14 : 2); const q = L.B.find((q) => !L.v.has(q.p.id) && !q.b.hidden && (q.p.id !== window.no)); if (q) { const r = q.b.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2, t = document.elementFromPoint(x, y), d = x > 4 && y > 4 && x < innerWidth - 4 && y < innerHeight - 4 && t && (q.b.contains(t) || t === q.b); if (d) return { id: q.p.id, x, y, m: !!q.p.mant }; window.tapa = `${q.p.id} tapado por ${t?.className || t?.tagName} en ${x | 0},${y | 0}`; } L.gira(0.42, i % 12 === 11 ? (i < 24 ? 0.8 : -1.1) : 0); } return null;
  };
});
for (const id of a.split(',')) {
  const n = await p.evaluate(async (id) => { const g = game; window.tapa = ''; g.S.vistos = {}; g.lupa.cierra = null; window.PR = g.lupa.abre(id); for (let i = 0; i < 200 && !g.lupa.on; i++) await new Promise((r) => setTimeout(r, 30)); if (!g.lupa.on) return -1; for (let i = 0; i < 1500 && !g.lupa.cierra; i++) { anda(2); g.ui.key('ok'); await new Promise((r) => setTimeout(r, 0)); } await libre(); return g.lupa.D.puntos.length; }, id);
  if (n < 0) { mal.push(id + ' no abre'); continue; } const vistos = [];
  for (let k = 0; k < n * 2; k++) {
    const s = await p.evaluate(() => sitio()); if (!s) break; if (dir) { await p.evaluate(() => game.draw()); await p.screenshot({ path: `${dir}/ob_${id}_${modo}_${k}.png` }); }
    if (s.m) { await p.mouse.move(s.x, s.y); await p.mouse.down(); const ok = await p.evaluate((id) => { const L = game.lupa; for (let i = 0; i < 150 && !L.ocup; i++) anda(1); return !!L.ocup; }, s.id); await p.mouse.up(); if (!ok) mal.push(`${id}.${s.id} no responde a mantener pulsado`); }
    else { if (movil) await p.touchscreen.tap(s.x, s.y); else await p.mouse.click(s.x, s.y); if (!(await p.evaluate(() => !!game.lupa.ocup))) mal.push(`${id}.${s.id} no responde al pulsar`); }
    if (dir) { await p.evaluate(async () => { const L = game.lupa; for (let i = 0; i < 40; i++) { anda(2); await new Promise((r) => setTimeout(r, 0)); } game.draw(); }); await p.screenshot({ path: `${dir}/ob_${id}_${modo}_${k}b.png` }); }
    if (!(await p.evaluate(() => libre()))) mal.push(`${id}.${s.id} se queda colgado`); vistos.push(s.id); await p.evaluate((x) => { window.no = game.lupa.v.has(x) ? '' : x; }, s.id);
  }
  const f = await p.evaluate(async () => { const g = game, L = g.lupa, faltan = L.B.filter((q) => !L.v.has(q.p.id)).map((q) => q.p.id); const b = L.dej, r = b.getBoundingClientRect(), t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return { faltan, tapa: window.tapa, ya: b.textContent, dej: b === t || b.contains(t), x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
  if (f.faltan.length) mal.push(`${id}: sin poder pulsar ${f.faltan.join(', ')} ${f.tapa}`); if (!f.dej) mal.push(`${id}: el botón de dejarlo está tapado`); if (movil) await p.touchscreen.tap(f.x, f.y); else await p.mouse.click(f.x, f.y);
  const fin = await p.evaluate(() => Promise.race([(async () => { for (let i = 0; i < 100 && game.lupa.on; i++) { anda(1); await new Promise((r) => setTimeout(r, 5)); } await PR; return game.mode === 'play' && !document.body.classList.contains('lupa'); })(), new Promise((r) => setTimeout(() => r(false), 4000))])); if (!fin) { mal.push(id + ' no se cierra'); break; }
  console.log(`${modo} ${id}: ${vistos.join(', ')}`);
}
for (const e of [...new Set(errs)]) mal.push('error: ' + e); console.log(mal.length ? `MAL (${modo})\n  ` + mal.join('\n  ') : `bien (${modo})`); await b.close(); srv.close(); process.exit(mal.length ? 1 : 0);
