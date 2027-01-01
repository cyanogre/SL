// Camina de verdad (con colisiones y cuestas) desde la puerta del hotel hasta cada lugar de la isla, por los senderos. node tests/caminos.mjs
import fs from 'node:fs'; import { play } from './harness.mjs'; import { bot } from './bot.mjs';
const save = fs.readFileSync(new URL('./partidas/cap8.json', import.meta.url), 'utf8');
await play(async (p, ok) => {
  await p.evaluate(bot);
  const R = await p.evaluate(async (save) => {
    const { route, PLACES } = await import('/js/terrain.js'), g = game, T = window.T, out = []; g.S = JSON.parse(save); g.arranca(); const S = g.S; S.q = {}; S.tools = ['caja', 'cana', 'linterna', 'camara', 'botas', 'pala', 'hacha', 'cizalla']; for (const k of ['b_valla', 'b_arbol', 'b_derrumbe', 'b_barro', 'b_noches', 'noria']) S.flags[k] = 1; S.obs = []; for (const c of g.coches.L) { c.caja && (c.caja.off = true); c.G.visible = false; } g.coches.L = []; g.sync(); g.cosas.sync(); g.sala = null; g.int.mete(null); g.mode = 'play'; S.hour = 11; await T.quieto();
    for (const k in PLACES) {
      const tx = PLACES[k].x, tz = PLACES[k].z; T.tp(30, 110, null, 0); const P = g.player, path = route(30, 110, tx, tz); let t = 0, stuck = 0; const at = [];
      while (path.length && t < 400) { const [x, z] = path[0], d = Math.hypot(x - P.pos.x, z - P.pos.z); if (d < 1.6) { path.shift(); stuck = 0; continue; } S.hour = 11; P.st = g.maxSt(); g.cam.yaw = Math.atan2(x - P.pos.x, z - P.pos.z) + Math.PI; g.cam.idle = 0; g.inp.x = 0; g.inp.y = 1; g.inp.run = true; g.step(1 / 30); t += 1 / 30; stuck += 1 / 30; if (g.mode !== 'play') { g.inp.y = 0; await T.quieto(); } if (stuck > 9) { at.push([+P.pos.x.toFixed(1), +P.pos.z.toFixed(1), x | 0, z | 0]); path.shift(); stuck = 0; if (at.length > 5) break; } }
      g.inp.y = 0; out.push([k, +t.toFixed(0), +Math.hypot(P.pos.x - tx, P.pos.z - tz).toFixed(1), at]);
    }
    return out;
  }, save);
  for (const r of R) ok(r[2] < 7 && !r[3].length, `${r[0]}: ${r[1]} s corriendo, queda a ${r[2]} m ${r[3].length ? 'ATASCO ' + JSON.stringify(r[3]) : ''}`);
}, { fast: 1 });
