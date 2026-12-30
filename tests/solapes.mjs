// Que nada se pise: nunca dos diálogos a la vez, y retrato, nombre, texto y opciones sin solaparse
// con los textos y las opciones más largos del juego. Uso: node tests/solapes.mjs [ancho alto]
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { play, helpers } from './harness.mjs';
const TAM = [[390, 780], [360, 640], [844, 390], [1280, 720], [1920, 1080]], [w, h] = process.argv.slice(2).map(Number);
if (!w) {
  const cola = [...TAM], mal = [];
  const corre = async () => {
    while (cola.length) {
      const t = cola.shift();
      await new Promise((r) => {
        let o = ''; const k = spawn(process.execPath, [fileURLToPath(import.meta.url), ...t]);
        k.stdout.on('data', (d) => (o += d)); k.stderr.on('data', (d) => (o += d));
        k.on('close', (c) => { console.log(`== ${t.join('×')}\n${o}`); if (c) mal.push(t.join('×')); r(); });
      });
    }
  };
  await Promise.all([corre(), corre(), corre()]); console.log(mal.length ? 'Con solapes: ' + mal : 'Sin solapes'); process.exit(mal.length ? 1 : 0);
}

// dentro de la página
const medir = async () => {
  for (let i = 0; i < 60 && !game.S.q.llegada; i++) await T.idle();
  const espera = (ms) => new Promise((r) => setTimeout(r, ms)), todos = (s) => [...document.querySelectorAll(s)], fallos = [], S = game.S;
  // textos y opciones de todo el juego
  const M = await Promise.all(['data', 'historia', 'amor', 'momentos'].map((m) => import(`/js/${m}.js`))), lineas = new Set(), grupos = [], visto = new Set();
  const mira = (v, n = 0) => {
    if (n > 9 || v == null) return;
    if (typeof v === 'string') { if (/[ .]/.test(v) && v.length > 40) lineas.add(v); return; }
    if (typeof v === 'function') { try { mira(v(S), n + 1); } catch { /* necesita otros datos */ } return; }
    if (typeof v !== 'object' || visto.has(v)) return;
    visto.add(v); if (Array.isArray(v) && v.length > 1 && v.every((o) => o && typeof o.t === 'string' && 'v' in o)) grupos.push(v.map((o) => ({ t: o.t, v: o.v })));
    for (const k in v) mira(v[k], n + 1);
  };
  M.forEach((m) => mira({ ...m }));
  const L = [...lineas].map((t) => t.replace(/^~?(\^[a-z])?/, '')).filter((t) => t.length < 330).sort((a, b) => b.length - a.length), largas = [L[0], L[5], L[40]];
  grupos.push([{ t: 'Comprar y vender' }, { t: 'Charlar' }, { t: 'Hacer un regalo' }, { t: 'Hasta luego' }]);

  const rect = (e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; };
  const letra = (e) => { const g = document.createRange(); g.selectNodeContents(e); return rect(g); };
  const pisa = (a, b) => Math.min(a[2], b[2]) - Math.max(a[0], b[0]) > 2 && Math.min(a[3], b[3]) - Math.max(a[1], b[1]) > 2;
  const fuera = (a) => a[0] < -1 || a[1] < -1 || a[2] > innerWidth + 1 || a[3] > innerHeight + 1;
  const mide = (que) => {
    const d = todos('.dlg'); if (d.length !== 1) { fallos.push(`${que}: ${d.length} diálogos a la vez`); return; }
    const q = (s) => d[0].querySelector(s), se = (e) => e && !e.hidden && getComputedStyle(e).display !== 'none', P = [['texto', letra(q('p'))]];
    if (se(q('.ret'))) P.push(['retrato', rect(q('.ret'))]);
    if (se(q('.who'))) P.push(['nombre', rect(q('.who'))]);
    if (q('.nx').style.visibility !== 'hidden') P.push(['flecha', rect(q('.nx'))]);
    d[0].querySelectorAll('.opts button').forEach((b, i) => P.push(['opción ' + (i + 1), rect(b)]));
    const rj = document.querySelector('.clock'); if (+getComputedStyle(rj).opacity > 0) P.push(['reloj', rect(rj)]);
    const B = rect(q('.box')); if (fuera(B)) fallos.push(`${que}: la caja se sale`);
    P.forEach(([n, r], i) => {
      if (fuera(r)) fallos.push(`${que}: ${n} se sale de la pantalla`);
      if (/opción|reloj/.test(n) && pisa(r, B)) fallos.push(`${que}: ${n} pisa la caja`);
      for (const [m, s] of P.slice(i + 1)) if (pisa(r, s)) fallos.push(`${que}: ${n} pisa ${m}`);
    });
  };
  const abre = async (id, t, o, que) => {
    const pr = id ? game.ui.say(id, t, o) : game.narr(t, o); await espera(40);
    if (document.querySelector('.dlg .nx')?.style.visibility === 'hidden' && !document.querySelector('.dlg .opts')) document.querySelector('.dlg')?.click();
    game.mode = 'dialog'; game.step(1 / 60); await espera(420); for (const a of document.getAnimations()) try { a.finish(); } catch { /* las que no acaban nunca */ }
    mide(que); (o ? todos('.dlg .opts button').pop() : document.querySelector('.dlg')).click(); await pr;
  };
  let n = 0;
  for (const id of ['sachi', 'tadashi', 'emi', 'locutora', null]) for (const t of largas) { await abre(id, t, null, `${id || 'narración'}, ${t.length} letras`); n++; }
  for (const o of grupos) for (const id of ['chiyo', null]) { await abre(id, largas[1], o, `${id || 'narración'} con «${o[0].t}»`); n++; }

  // tres conversaciones pedidas a la vez: van en fila, y al acabar se puede seguir jugando
  game.mode = 'dialog'; const orden = []; let max = 0;
  const a = game.ui.say('emi', 'Uno.').then(() => { orden.push(1); game.mode = 'play'; }), b = game.ui.say('tadashi', 'Dos.').then(() => orden.push(2)), c = game.narr('Tres.').then(() => orden.push(3));
  for (let i = 0; i < 80 && orden.length < 3; i++) { max = Math.max(max, todos('.dlg').length, todos('.dlg .ret:not([hidden])').length); document.querySelector('.dlg')?.click(); await espera(60); }
  await Promise.all([a, b, c]);
  return { n, grupos: grupos.length, larga: largas[0].length, fallos, max, orden, m: game.mode, quedan: todos('.dlg').length };
};

await play(async (p, ok) => {
  await p.evaluate(helpers); await p.evaluate(() => { game.manual = true; document.querySelector('[data-a=n]').click(); }); await p.fill('#nm', 'Haru'); await p.click('[data-go]');
  const r = await p.evaluate(medir);
  console.log(`     ${r.n} diálogos medidos, ${r.grupos} grupos de opciones, texto más largo ${r.larga}`);
  for (const f of [...new Set(r.fallos)].slice(0, 30)) console.log('  ', f);
  ok(!r.fallos.length, 'nada se pisa');
  ok(r.max === 1 && r.orden.join() === '1,2,3' && r.m === 'play' && !r.quedan, 'los diálogos guardan turno ' + JSON.stringify([r.max, r.orden, r.m, r.quedan]));
}, { w, h });
