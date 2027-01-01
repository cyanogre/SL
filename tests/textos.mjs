// Ningún texto en blanco: prueba todas las puertas a todas las horas y mira todas las cosas a varias. node tests/textos.mjs
import fs from 'node:fs'; import { play } from './harness.mjs';
const save = fs.readFileSync(new URL('./partida.json', import.meta.url), 'utf8');
await play(async (p, ok) => {
  const R = await p.evaluate(async (save) => {
    const g = game, mal = new Set(), out = { puertas: 0, cosas: 0, lineas: 0 }, W = g.G.world; g.S = JSON.parse(save); g.arranca(); document.querySelector('#title').classList.add('off'); g.mode = 'cut'; g.ocupado = 1;
    const S = g.S, base = JSON.stringify(S), CIERRAN = ['bar', 'poli', 'benny', 'clinica', 'capilla', 'fonda', 'conserva']; let donde = '';
    const mira = (t) => { for (const l of [].concat(t)) { out.lineas++; if (l == null || /\b(undefined|NaN)\b|\[object/.test(l)) mal.add(`${donde}: ${l}`); } };
    g.trama.di = async (id, t) => { mira(t); return '0'; }; g.piensa = async (t) => { mira(t); }; g.ui.lee = async (t) => mira(t); g.ui.lista = async () => null; g.ui.toast = mira; let entra = 0; g.entra = async () => { entra = 1; }; g.lupa.abre = async () => {}; g.save = () => {};
    const puertas = W.inter.filter((e) => e.kind === 'puerta'), resto = W.inter.filter((e) => ['obs', 'servicio', 'averia', 'parada', 'lonja', 'recuerdo'].includes(e.kind));
    const estado = (k) => { Object.assign(g.S, JSON.parse(base)); const s = g.S; if (k === 1) { s.inv.llavero = 1; s.flags.b_valla = 1; for (const id in s.rel) s.rel[id].met = s.rel[id].met || 1; s.done = [...new Set([...s.done, 'c1', 'c2', 'c3', 'c4', 'c5'])]; } };
    for (const k of [0, 1]) for (let h = 0; h < 24; h += 0.5) for (const e of puertas) { estado(k); g.S.hour = h; donde = `puerta ${e.id} a las ${h}`; entra = 0; out.puertas++; await g.cosas.u_puerta(e); if (k === 1 && !entra && !CIERRAN.includes(e.id) && e.id !== 'faro') mal.add(`${donde}: no deja entrar`); if (k === 0 && e.id === 'hotel' && !entra) mal.add(`${donde}: el hotel no abre`); }
    for (const k of [0, 1]) for (const h of [1, 9, 15, 22]) for (const e of resto) { const f = e.kind === 'obs' ? 'mirar' : 'u_' + e.kind; if (!g.cosas[f]) continue; estado(k); g.S.hour = h; donde = `${e.kind} ${e.id} a las ${h}`; out.cosas++; try { await g.cosas[f](e); } catch (x) { mal.add(`${donde}: ${x.message}`); } }
    const F = await import('/js/faenas.js'); for (const [id, f] of Object.entries(F.FAENAS)) { donde = 'faena ' + id; mira([f.t, f.b, f.ya, ...f.l]); if (f.h) mira(f.no ?? '(la dice quien llama)'); } F.CHAPUZAS.forEach((c, i) => { donde = 'avería ' + i; mira([c.t, c.f, c.n]); }); for (const [id, f] of Object.entries(F.ENTERRADO.fijo)) { donde = 'hoyo ' + id; mira(f.t); }
    return { ...out, n: puertas.map((e) => e.id).join(' '), mal: [...mal] };
  }, save);
  console.log(`${R.puertas} puertas (${R.n}) · ${R.cosas} cosas · ${R.lineas} líneas`); for (const m of R.mal.slice(0, 40)) console.log('  ', m); ok(R.puertas > 300 && R.cosas > 100 && !R.mal.length, 'ningún texto en blanco');
}, { fast: 12 });
