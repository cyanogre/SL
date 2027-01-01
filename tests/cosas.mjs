// Usa todo lo que se puede usar en la isla, dos veces: diciendo que sí y diciendo que no. node tests/cosas.mjs [parte/total]
import fs from 'node:fs'; import { spawn } from 'node:child_process'; import { play } from './harness.mjs'; import { bot, prepara } from './bot.mjs';
const arg = process.argv[2], TOT = 8;
if (!arg) { // ocho partes, de cuatro en cuatro para no ahogar la máquina
  const cola = Array.from({ length: TOT }, (_, i) => i), R = []; const una = (i) => new Promise((r) => { let o = ''; const k = spawn(process.execPath, [process.argv[1], `${i}/${TOT}`]); k.stdout.on('data', (d) => (o += d)); k.on('close', (e) => { console.log(`--- parte ${i + 1}\n${o}`); R.push(e); r(); }); });
  await Promise.all(Array.from({ length: 4 }, async () => { while (cola.length) await una(cola.shift()); })); process.exit(R.some(Boolean) ? 1 : 0);
}
if (!/^\d+\/\d+$/.test(arg)) throw Error('uso: node tests/cosas.mjs [parte/total], por ejemplo 0/4');
const [k, n] = arg.split('/').map(Number), save = fs.readFileSync(new URL('./partida.json', import.meta.url), 'utf8');
await play(async (p, ok) => {
  await p.evaluate(bot); await p.evaluate(prepara);
  const R = await p.evaluate(async ({ save, k, n }) => {
    const g = game, T = window.T, out = { n: 0, mal: [], off: [], lentas: [] }, W = g.G.world; g.S = JSON.parse(save); g.arranca(); document.querySelector('#title').classList.add('off');
    const S = g.S; S.q = {}; S.done.push('c7', 'c8', 'i1'); S.tools = ['caja', 'cana', 'linterna', 'pala', 'cizalla', 'walkie', 'ganzuas', 'inglesa', 'camara', 'botas', 'hacha', 'bici', 'lancha']; Object.assign(S.flags, { emitido: 1, fin: 1, bodega: 1, noria: 1, libre: 1, vivian: 1, chapuzas: 1 }); S.money = 400; S.obra = { limpia: 1, cama: 1, cocina: 1, fuego: 1, vitrina: 1, radio: 1 }; g.sync(); g.cosas.sync(); g.mode = 'play'; g.sala = 'hotel'; g.int.mete('hotel'); await T.quieto();
    const L = W.inter.filter((e, i) => i % n === k && e.kind !== 'npc' && e.kind !== 'sale');
    const t0 = performance.now(); for (const e of L) for (const no of [0, 1]) {
      if (performance.now() - t0 > 95000) { out.mal.push('sin tiempo desde ' + e.id); return out; }
      const id = `${e.kind}:${e.id}${no ? ' (no)' : ''}`; if (e.off) { if (!no) out.off.push(id); continue; }
      const ao = g.autoOp, t1 = performance.now(); try { g.player.st = g.maxSt(); S.hour = 14; S.money = Math.max(S.money, 60); g.vec.reset(); await T.quieto(); await T.ve(e.sala || null); if (e.off) continue; if (no) g.autoOp = (o) => { const i = o.findIndex((x) => x.v === '0' || x.v === 'no' || x.no); return i < 0 ? o.length - 1 : i; }; if (!T.cerca(e.x, e.z, e.y, (f) => f === e, e.r || 1.4)) { out.mal.push(id + ' no alcanzable'); continue; } g.act(); await new Promise((r) => setTimeout(r, 2)); await T.quieto(); out.n++; } catch (x) { out.mal.push(id + ' ' + x.message.slice(0, 160)); g.ocupado = 0; g.ui.cierra(); g.ui.keys.length = 0; if (g.juegos.act) g.juegos.salir(); g.cut = null; g.actores = null; g.mode = 'play'; } finally { const dt = performance.now() - t1; if (dt > 4000) out.lentas.push(`${id} ${(dt / 1000).toFixed(1)} s`); g.autoOp = ao; if (g.coche) g.coches.baja(); if (g.bici) g.juegos.apear(true); }
    }
    return out;
  }, { save, k, n });
  console.log('usadas', R.n, '· apagadas', R.off.join(', ') || 'ninguna'); for (const m of R.mal) console.log('  ', m); if (R.lentas.length) console.log('lentas:', R.lentas.join(' · ')); ok(R.n > 0 && !R.mal.length, 'todo lo que se ofrece se puede usar');
}, { fast: 12 });
