// Arranca el juego en Chromium sin pantalla. `fast` acelera los temporizadores de la interfaz.
import { createRequire } from 'node:module';
import { serve } from './server.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
export async function play(fn, { fast = 12, w = 480, h = 300, port = 8200 + Math.floor(Math.random() * 700) } = {}) {
  const srv = await serve(port), b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  const p = await b.newPage({ viewport: { width: w, height: h } }), errs = [];
  p.on('pageerror', (e) => { errs.push(e.message); console.log('ERROR', e.stack); });
  p.on('console', (m) => { if (m.type() === 'error') { errs.push(m.text()); console.log('CONSOLE', m.text().slice(0, 500)); } });
  if (fast > 1) await p.addInitScript((k) => { const a = window.setTimeout, i = window.setInterval; window.setTimeout = (f, t = 0, ...x) => a(f, t / k, ...x); window.setInterval = (f, t = 0, ...x) => i(f, t / k, ...x); }, fast);
  await p.goto(`http://localhost:${port}/?q=0`); await p.waitForFunction("window.game?.mode==='title'", null, { timeout: 90000 });
  let bad = 0; const ok = (c, t) => { console.log(c ? 'ok  ' : 'MAL ', t); if (!c) bad++; };
  try { await fn(p, ok); } catch (e) { bad++; console.log('FALLO', e.message.slice(0, 1500)); }
  await b.close(); srv.close(); bad += errs.length; console.log(bad ? `${bad} problemas` : 'Todo correcto'); process.exit(bad ? 1 : 0);
}
// Utilidades dentro de la página
export const helpers = () => {
  const g = game, wait = (ms) => new Promise((r) => setTimeout(r, ms)), T = (window.T = { log: [] });
  T.idle = async () => { T.q = 0; for (let i = 0; i < 4200; i++) { const eb = T.elige && [...document.querySelectorAll('.opts button')].find((b) => T.elige.some((r) => b.textContent.includes(r))); if (eb) eb.click(); else if (g.ui.keys.length) { g.ui.key([...document.querySelectorAll('.opts button')].some((b) => /Hasta luego/.test(b.textContent)) ? 'esc' : 'ok'); if (document.querySelector('.panel')) g.ui.key('esc'); } else if (g.mode === 'play' && ++T.q > 4) return true; if (g.mode !== 'play' || g.ui.keys.length) T.q = 0; g.step(1 / 30); await wait(24); } return false; };
  T.tp = (x, z, yaw) => { const p = g.player; p.pos.set(x, g.G.col.ground(x, z, 200, 300), z); p.swim = false; p.vy = 0; p.ground = true; if (yaw != null) p.yaw = yaw; g.cam.snap = 1; };
  // coloca al jugador junto a algo, mirando hacia ello, y comprueba que el juego lo ofrece
  T.at = (x, z, test, y) => { for (const r of [1.3, 1.7, 1, 2.1, 0.5]) for (let a = 0; a < 6.28; a += 0.52) { const px = x + Math.sin(a) * r, pz = z + Math.cos(a) * r; T.tp(px, pz, a + Math.PI); const c = g.player.pos.clone(); g.G.col.resolve(c, 0.32); if (c.distanceTo(g.player.pos) > 0.02 || (y != null && Math.abs(c.y - y) > 1.5)) continue; g.step(1 / 30); const f = g.near(); if (f && test(f)) { g.focus = f; return true; } } return false; };
  T.talk = async (id) => { const n = g.vil.list[id]; for (let i = 0; n.home && i < 40; i++) { g.S.hour = (g.S.hour + 0.6) % 24; g.vil.reset(); g.step(1 / 30); } if (n.home) throw Error(id + ' nunca sale'); if (!T.at(n.pos.x, n.pos.z, (f) => f.kind === 'npc' && f.id === id, n.pos.y)) throw Error('no se puede hablar con ' + id + ' en ' + n.pos.toArray()); g.act(); if (!(await T.idle())) throw Error('diálogo atascado ' + id); };
  T.use = async (id) => { const e = g.it(id); if (!T.at(e.x, e.z, (f) => f.id === id || f === e)) throw Error('no alcanzable ' + id); g.act(); if (!(await T.idle())) throw Error('atascado ' + id); };
  T.fish = async (x, z, yaw, want) => { for (let n = 0; n < 150; n++) { T.tp(x, z, yaw); g.step(1 / 30); g.step(1 / 30); if (!g.canFish) throw Error('no se puede pescar ' + [x, z]); g.fishKey(); const F = g.fishing; let t = 0; while (F.state && F.state !== 'show' && t < 90) { if (F.state === 'bite' && F.t > 0.25) g.fishing.press(); g.inp.hold = F.state === 'reel' && !F.run && F.T < 0.72; g.step(1 / 30); t += 1 / 30; if (((t * 30) | 0) % 300 === 0) await wait(0); } const id = F.id, won = F.state === 'show'; T.log.push([id, won, +t.toFixed(1)]); if (won) await wait(6500); await T.idle(); g.player.st = 100; if (won && id === want) return n + 1; } throw Error('no pica ' + want); };
};
