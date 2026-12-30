// Nadie ocupa el sitio de otro: siete días, cada media hora, con sol y con lluvia, al principio y al final de la historia. node tests/rutinas.mjs
import fs from 'node:fs'; import { play } from './harness.mjs';
const save = fs.readFileSync(new URL('./partida.json', import.meta.url), 'utf8');
await play(async (p, ok) => {
  const R = await p.evaluate((save) => {
    const g = game, V = g.vec, M = new Map(); let n = 0; g.S = JSON.parse(save); g.arranca(); const S = g.S, done = S.done.slice(); S.q = {};
    for (const fase of [0, 1, 2]) { S.done = fase === 2 ? done : done.filter((d) => !/^c/.test(d) || +d.slice(1) <= fase * 4); Object.assign(S.flags, { dorian: 1, vivian: fase ? 1 : 0, sinbell: fase === 2 ? 1 : 0 });
      for (let d = 1; d <= 7; d++) for (let h = 5; h < 26; h += 0.5) for (const w of ['sol', 'lluvia']) { S.day = d; S.hour = h; g.llueve = w === 'lluvia'; V.reset(); n++; const L = Object.values(V.list).filter((v) => V.esta(v.id) && !v.home && v.D);
        for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const a = L[i], b = L[j]; if ((a.esp || null) !== (b.esp || null)) continue; const q = Math.hypot(a.pos.x - b.pos.x, a.pos.z - b.pos.z); if (q < 0.55) { if (g.llueve !== (w === 'lluvia')) throw Error('la lluvia no se ha fijado'); const k = `${a.id} y ${b.id} en ${a.k} / ${b.k}`; if (!M.has(k)) M.set(k, []); M.get(k).push(`d${d} ${h}h ${w} f${fase}`); } } } }
    return { n, L: [...M].map(([k, v]) => `${k}: ${v.length} veces (${v.slice(0, 4).join(', ')})`) };
  }, save);
  console.log('momentos', R.n); for (const l of R.L) console.log('  ', l); ok(R.n > 1000 && !R.L.length, 'nadie pisa el sitio de otro');
});
