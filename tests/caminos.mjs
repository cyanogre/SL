// Camina de verdad (con colisiones, cuestas y energía) desde casa hasta cada lugar de la isla.
import { play, helpers } from './harness.mjs';
await play(async (p, ok) => {
  await p.evaluate(helpers); const R = await p.evaluate(async () => {
    const { route, PLACES } = await import('/js/terrain.js'), g = game, out = []; g.manual = true; g.started = true; g.mode = 'play'; g.S.seen = Object.keys(PLACES); document.querySelector('#title').remove();
    for (const k in PLACES) { const e = g.G.world.inter.find((e) => e.id === k && e.kind !== 'barca') || g.G.world.inter.find((e) => e.kind === 'stamp' && e.id === k), tx = e ? e.x : PLACES[k].x, tz = e ? e.z : PLACES[k].z; T.tp(-30, 104, 0); g.player.st = 100; const P = g.player, path = route(-30, 104, tx, tz); let t = 0, stuck = 0, min = 100, worst = 0; const at = [];
      while (path.length && t < 400) { const [x, z] = path[0], d = Math.hypot(x - P.pos.x, z - P.pos.z); if (d < 1.6) { path.shift(); stuck = 0; continue; } g.cam.yaw = Math.atan2(x - P.pos.x, z - P.pos.z) + Math.PI; g.cam.idle = 0; g.inp.x = 0; g.inp.y = 1; g.inp.run = P.st > 30; g.step(1 / 30); t += 1 / 30; stuck += 1 / 30; min = Math.min(min, P.st); if (g.mode !== 'play') { at.push('modo ' + g.mode); break; } if (stuck > 9) { at.push([+P.pos.x.toFixed(1), +P.pos.z.toFixed(1), x | 0, z | 0]); path.shift(); stuck = 0; if (at.length > 5) break; } }
      out.push([k, +t.toFixed(0), +Math.hypot(P.pos.x - tx, P.pos.z - tz).toFixed(1), +min.toFixed(0), at]); g.inp.y = 0; } return out; });
  for (const r of R) ok(r[2] < 6 && !r[4].length, `${r[0]}: ${r[1]} s, queda a ${r[2]} m, energía mínima ${r[3]} ${r[4].length ? 'ATASCO ' + JSON.stringify(r[4]) : ''}`);
});
