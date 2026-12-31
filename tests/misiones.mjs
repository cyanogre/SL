// Juega la historia principal (en tres tramos) y todas las historias personales. node tests/misiones.mjs [tramo]; sin tramo, todos, de tres en tres.
import fs from 'node:fs'; import { spawn } from 'node:child_process'; import { play } from './harness.mjs'; import { bot, prepara, vidas } from './bot.mjs';
const TR = ['c0', 'c3', 'c5', 'v0', 'v1', 'v2', 'v3'], arg = process.argv[2], lee = (n) => fs.readFileSync(new URL(`./partidas/cap${n}.json`, import.meta.url), 'utf8');
if (!arg) {
  const cola = [...TR], mal = []; const corre = async () => { while (cola.length) { const n = cola.shift(); await new Promise((r) => { let o = ''; const k = spawn(process.execPath, [process.argv[1], n]); k.stdout.on('data', (d) => (o += d)); k.stderr.on('data', (d) => (o += d)); k.on('close', (e) => { console.log(`--- ${n}\n${o}`); if (e) mal.push(n); r(); }); }); } };
  await Promise.all([corre(), corre(), corre()]); console.log(mal.length ? 'Con fallos: ' + mal : 'Todas las historias se acaban'); process.exit(mal.length ? 1 : 0);
}
const HASTA = { c0: 'c2', c3: 'c4', c5: 'c8' };
await play(async (p, ok) => {
  await p.evaluate(bot); await p.evaluate(prepara); await p.evaluate(vidas);
  // nadie se sienta donde no hay asiento
  await p.evaluate(() => { const g = game, L = (window.AIRE = {}); g.player.p.constructor.aire = (q, dt) => { const r = q.root.position, s = g.sala && g.int.S[g.sala], id = q === g.player.p ? 'leo' : Object.keys(g.vec.list).find((k) => g.vec.list[k].p === q) || '?'; const k = `${id} · ${g.sala || 'calle'} · ${(r.x - (s ? s.cx : 0)).toFixed(1)}, ${(r.z - (s ? s.cz : 0)).toFixed(1)}`; L[k] = (L[k] || 0) + dt; }; });
  if (arg[0] === 'c') {
    const r = await p.evaluate(async ({ save, fin }) => {
      const g = game, T = window.T, t0 = performance.now(); if (save) await T.carga(save); else { document.querySelector('[data-a=n]').click(); for (let i = 0; i < 60 && g.mode === 'title'; i++) await new Promise((r) => setTimeout(r, 50)); }
      try { await T.quieto(4000); let n = 0; while (!g.S.done.includes(fin) && performance.now() - t0 < 280000 && n++ < 120) { let q = g.trama.principal(); for (let k = 0; k < 200 && !q; k++) { T.paso(2); await new Promise((r) => setTimeout(r, 20)); q = g.trama.principal(); } if (!q) break; await T.da(q); } } catch (e) { T.err.push(e.stack.slice(0, 500)); }
      return { log: T.log, err: T.err, done: g.S.done, dia: g.S.day };
    }, { save: arg === 'c0' ? null : lee(arg[1]), fin: HASTA[arg] });
    console.log(r.log.join('\n')); for (const e of r.err) console.log(e); ok(!r.err.length && r.done.includes(HASTA[arg]), `capítulos hechos: ${r.done.filter((d) => d[0] === 'c').join(', ')} (día ${r.dia})`);
  } else {
    const L = await p.evaluate(async (save) => { await T.carga(save); return Object.keys(game.trama.map).filter((k) => game.trama.map[k].q); }, lee(8)), mias = L.filter((_, i) => i % 4 === +arg[1]);
    await p.evaluate((s) => T.carga(s), lee(5)); const antes = await p.evaluate((L) => L.filter((k) => { const h = game.trama.map[k]; return h.si && h.si(game); }), mias); await p.evaluate((s) => T.carga(s), lee(8)); const pronto = await p.evaluate((L) => L.filter((k) => !game.trama.map[k].si(game)), antes); // las de quien se va antes del final se juegan con la partida del capítulo cinco
    for (const id of [...mias.filter((k) => !pronto.includes(k)), ...pronto]) { if (id === pronto[0]) await p.evaluate((s) => T.carga(s), lee(5)); const r = await p.evaluate((id) => T.vida1(id), id); ok(!r.e, `${id} · ${r.n}`); if (r.e) console.log(r.l.join('\n'), '\n', r.d, r.e); }
  }
  const aire = await p.evaluate(() => Object.entries(window.AIRE).filter((e) => e[1] > 0.6).map((e) => e[0])); ok(!aire.length, aire.length ? 'sentados en el aire: ' + aire.join(' | ') : 'todo el mundo se sienta en algo');
}, { fast: 12 });
