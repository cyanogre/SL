// Nadie manda a Leo a un sitio que no conoce sin decirle cómo se va; el mapa no enseña lo que no sabe; y Benny explica la hora perdida antes de vivirla.
import { play } from './harness.mjs'; import fs from 'node:fs';
const save = fs.readFileSync(new URL('./partidas/cap3.json', import.meta.url), 'utf8');
await play(async (p, ok) => {
  const r = await p.evaluate(async (save) => {
    const g = game, C = await import('/js/caminos.js'), P = await import('/js/pensar.js'); g.noGuarda = 1; g.S = { ...g.S, ...JSON.parse(save) }; g.arranca(); g.manual = 1; g.auto = 1; const T = g.trama, o = { callan: [], sin: [] }, di = T.di; let L = [];
    T.di = async (id, t) => { L.push(id + ' ' + [].concat(t).join('\n')); return 'si'; };
    for (const q of Object.values(T.map)) q.pasos.forEach((s, i) => { o.n = (o.n || 0) + 1; g.S.q = { [q.id]: { p: i, n: 0, d: {}, dia: -9, ya: 1 } }; const k = C.deAhora(g, q); if ((s.en?.zona || s.en?.sala) && !k) o.sin.push(q.id + '.' + i); });
    for (const q of Object.values(T.map)) if (q.q) { g.S.q = { [q.id]: { p: 0, n: 0, d: {}, dia: 0, ya: 1 } }; const k = C.deAhora(g, q); g.S.sab = {}; L = []; await C.explica(g, q.q, q, 0); if (k && !L.length) o.callan.push(q.id); }
    // el cementerio, sin haber estado: ni flecha ni alfiler hasta que alguien lo explica o se mira el plano
    g.S.q = { b1: { p: 0, n: 0, d: {}, dia: 0 } }; g.S.sab = {}; g.S.hour = 12; g.sala = null; const q = T.map.b1; o.antes = [T.rumbo(q), T.conoceSitio(q)]; await C.explica(g, 'bell', q, 0); o.luego = [T.rumbo(q), T.conoceSitio(q)]; o.cap = L.at(-1); g.S.sab = {}; o.plano = C.plano(g, q); o.plano2 = C.plano(g, q);
    // la hora perdida
    T.di = di; L = []; const lin = g.ui.linea; g.ui.linea = async (id, t) => { L.push(t); }; g.S.q = { c3: { p: 4, n: 0, d: {}, dia: 0 } }; g.S.inv.transistor = 1; o.aun = T.aunNo(); T.tres(); o.entra = g.hora.on; o.t = T.texto(T.map.c3); await T.corre(T.map.c3); g.ui.linea = lin; o.ya = [T.aunNo(), T.texto(T.map.c3), L.some((t) => /hora perdida/.test(t)), L.some((t) => /sereno/.test(t))]; return o;
  }, save); console.log(JSON.stringify(r, null, 1));
  ok(!r.sin.length, `los ${r.n} pasos saben a qué sitio mandan`); ok(!r.callan.length, 'quien encarga algo explica el camino'); ok(!r.antes[0] && !r.antes[1] && r.luego[0] && r.luego[1] && /cementerio/.test(r.cap), 'sin indicaciones no hay flecha; con ellas, sí'); ok(/plano/.test(r.plano) && !r.plano2, 'a solas mira el plano, una vez'); ok(r.aun && !r.entra && /Benny/.test(r.t) && !r.ya[0] && /tres/.test(r.ya[1]) && r.ya[2] && r.ya[3], 'Benny explica la hora perdida antes de la primera noche');
}, { fast: 1 });
