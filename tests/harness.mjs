// Arranca el juego en Chromium sin pantalla. `fast` acelera los temporizadores de la interfaz.
import { createRequire } from 'node:module';
import { serve } from './server.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
export async function play(fn, { fast = 12, w = 480, h = 300, port = 8200 + Math.floor(Math.random() * 700), q = '?q=0' } = {}) {
  const srv = await serve(port), b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  const p = await b.newPage({ viewport: { width: w, height: h } }), errs = [];
  p.on('pageerror', (e) => { errs.push(e.message); console.log('ERROR', e.stack); });
  p.on('console', (m) => { if (m.type() === 'error') { errs.push(m.text()); console.log('CONSOLE', m.text().slice(0, 500)); } });
  if (fast > 1) await p.addInitScript((k) => { const a = window.setTimeout, i = window.setInterval; window.setTimeout = (f, t = 0, ...x) => a(f, t / k, ...x); window.setInterval = (f, t = 0, ...x) => i(f, t / k, ...x); }, fast);
  await p.goto(`http://localhost:${port}/${q}`); await p.waitForFunction("window.game?.mode==='title'", null, { timeout: 90000 });
  let bad = 0; const ok = (c, t) => { console.log(c ? 'ok  ' : 'MAL ', t); if (!c) bad++; };
  try { await fn(p, ok); } catch (e) { bad++; console.log('FALLO', e.message.slice(0, 1500)); }
  await b.close(); srv.close(); bad += errs.length; console.log(bad ? `${bad} problemas` : 'Todo correcto'); process.exit(bad ? 1 : 0);
}
