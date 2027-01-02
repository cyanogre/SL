// Que no se formen atascos: con Leo plantado delante de los coches y el suyo mal aparcado en la calzada, el tráfico acaba saliendo solo. node tests/atasco.mjs [semilla …]
import fs from 'node:fs'; import { play } from './harness.mjs';
const save = fs.readFileSync(new URL('./partida.json', import.meta.url), 'utf8'), sem = process.argv.slice(2).map(Number).filter(Boolean);
await play(async (p, ok) => {
  for (const s of sem.length ? sem : [2, 3]) {
    const R = await p.evaluate(async ([save, sem]) => {
      const { heightAt } = await import('/js/terrain.js'), g = game, C = g.coches; let se = sem * 7919, pisa = 0; const az = () => ((se = (se * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
      g.noGuarda = 1; g.manual = 1; g.S = { ...g.S, ...JSON.parse(save) }; g.S.flags = { ...g.S.flags, b_barro: sem % 2 }; g.arranca(); g.auto = 1; g.S.day = sem; g.S.hour = 12; g.mode = 'play'; g.cut = null; g.sala = null; g.int.mete(null); g.vec.reset(); C.pon(); const P = g.player, R = C.ruta, q = C.L.map(() => 0), mx = C.L.map(() => 0);
      for (let t = 0, k = 0; t < 1800; t += 1 / 15) {
        if (t >= k) { k = t + 20 + az() * 20; P.pos.set(500, 0, 500); if (az() < 0.6) { const c = C.L[Math.floor(az() * 4)], [x, z] = C.en_(R, c.s + 9 + az() * 8); P.pos.set(x, heightAt(x, z), z); } else if (az() < 0.5) { const a = C.sitio(), [x, z] = C.en_(R, az() * R.L); Object.assign(a, { x, z, ry: az() * 6 }); if (C.L.some((c) => Math.hypot(c.x - x, c.z - z) < 9)) Object.assign(a, { x: 300, z: 300 }); C.pinta(); } }
        C.update(1 / 15); C.L.forEach((c, i) => { if (c.v === 0 && !(c.es > 0) && Math.hypot(c.x - P.pos.x, c.z - P.pos.z) > 30) mx[i] = Math.max(mx[i], (q[i] += 1 / 15)); else if (c.v > 0) q[i] = 0; for (const d of C.L) if (d !== c && C.pisa(c, d, -0.1)) pisa++; });
      }
      return { mx: mx.map(Math.round), pisa };
    }, [save, s]);
    ok(Math.max(...R.mx) < 130 && !R.pisa, `semilla ${s}: parados como mucho ${R.mx} s, ${R.pisa} encimados`);
  }
});
