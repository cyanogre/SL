// Pegado a la hoja de una puerta se tiene que poder entrar: anda contra cada una, de frente y de lado, y mira si sigue saliendo la opción. node tests/puertas.mjs
import fs from 'node:fs'; import { play } from './harness.mjs'; import { bot } from './bot.mjs';
const save = fs.readFileSync(new URL('./partidas/cap5.json', import.meta.url), 'utf8');
await play(async (p, ok) => {
  await p.evaluate(bot);
  const R = await p.evaluate(async (save) => {
    const g = game, T = window.T, out = []; g.S = JSON.parse(save); g.arranca(); g.S.q = {}; g.mode = 'play'; g.ocupado = 0; g.S.hour = 11; g.sala = null; g.int.mete(null); g.vec.reset(); await T.quieto();
    for (const n of Object.values(g.vec.list)) n.p.root.visible = false; const P = g.player, W = g.G.world, col = g.G.col, vis = (n) => { for (const x of Object.values(g.vec.list)) x.p.root.visible = false; };
    const prueba = (e, ry) => { const s = Math.sin(ry), c = Math.cos(ry); let n = 0; const mal = [];
      for (const dx of [-0.8, -0.4, 0, 0.4, 0.8]) for (const gi of [-0.35, 0, 0.35]) { // sale de delante y empuja hacia la pared hasta que no avanza
        P.pos.set(e.x + c * dx + s * 0.9, e.y + 0.05, e.z - s * dx + c * 0.9); P.vel?.set(0, 0, 0); let q = 0; const a = ry + Math.PI + gi; g.mode = 'play';
        for (let i = 0; i < 90 && q < 8; i++) { const x = P.pos.x, z = P.pos.z; P.pos.x += Math.sin(a) * 0.06; P.pos.z += Math.cos(a) * 0.06; const y = col.ground(P.pos.x, P.pos.z, P.pos.y, 0.5); if (Number.isFinite(y)) P.pos.y = Math.max(y, e.y - 0.2); col.resolve(P.pos, 0.35, 0.5); q = Math.hypot(P.pos.x - x, P.pos.z - z) < 0.012 ? q + 1 : 0; vis(); n++;
          const f = g.near(), lat = Math.abs((P.pos.x - e.x) * c - (P.pos.z - e.z) * s), fo = (P.pos.x - e.x) * s + (P.pos.z - e.z) * c; if (lat < 0.9 && fo < 0.6 && f !== e) { mal.push(`a ${fo.toFixed(2)} de frente y ${lat.toFixed(2)} de lado, ${(P.pos.y - e.y).toFixed(2)} de alto: ${f ? f.label : 'nada'}`); } } }
      return { n, mal }; };
    for (const e of W.inter.filter((e) => e.kind === 'puerta')) out.push([`entrar en ${e.label}`, prueba(e, W.puertas[e.id]?.ry || 0)]);
    for (const e of W.inter.filter((e) => e.kind === 'sale')) { g.sala = e.sala; g.int.mete(e.sala); g.mode = 'play'; out.push([`salir de ${e.sala}`, prueba(e, Math.PI)]); } return out;
  }, save);
  for (const [t, r] of R) ok(!r.mal.length && r.n > 30, `${t}${r.mal.length ? ` — falla ${r.mal.length} de ${r.n}; ${r.mal[r.mal.length - 1]}` : ''}`);
}, { fast: 12 });
