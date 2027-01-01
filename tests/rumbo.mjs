// Lo que se apunta estando dentro del hotel: nada que pase en la misma casa puede decir «Fuera de aquí».
import { play } from './harness.mjs'; import { bot } from './bot.mjs'; import fs from 'node:fs';
await play(async (p, ok) => {
  await p.evaluate(bot); const r = await p.evaluate(async (save) => {
    const g = game; g.S = JSON.parse(save); g.noGuarda = 1; g.arranca(); g.avisos = []; g.auto = 1; g.manual = 1; const T = g.trama, casa = ['hotel', 'h306', 'h307', 'despacho', 'bodega'], mal = []; let n = 0; g.S.hour = 11; for (const id in g.vec.list) (g.S.rel[id] ||= { p: 0, e: 1 }).met ||= 1;
    for (const q of Object.values(T.map)) for (let i = 0; i < q.pasos.length; i++) { const e = q.pasos[i].en || {}; g.S.q = { [q.id]: { p: i, n: 0, d: {}, dia: -9, ya: 1 } }; let w = null; if (e.sala) w = e.sala; else if (e.it) w = [].concat(e.it).map((k) => g.it(k)?.sala).find((s) => casa.includes(s)); else if (e.npc && g.vec.esta(e.npc)) { g.vec.reset(); w = g.vec.list[e.npc].esp; } if (!casa.includes(w)) continue;
      for (const s of casa) { g.sala = s; n++; const t = T.rumbo(q); if (t === 'Fuera de aquí' || (s === w && t && t !== 'Aquí mismo')) mal.push(`${q.id}.${i} desde ${s}: ${t}`); } } g.sala = null; return { n, mal };
  }, fs.readFileSync(new URL('./partidas/cap5.json', import.meta.url), 'utf8'));
  ok(r.n > 60, `comprobados ${r.n} rumbos dentro del hotel`); ok(!r.mal.length, 'ninguno manda fuera lo que pasa en casa' + (r.mal.length ? ': ' + r.mal.slice(0, 12).join(' · ') : ''));
});
