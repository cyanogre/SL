// Lo que da uso al pescado, al dinero y al tiempo: pizarra, entrega en mano, nasa, freír, ronda, banco y separación de las canciones. node tests/encargos.mjs
import fs from 'node:fs'; import { play } from './harness.mjs'; import { bot } from './bot.mjs';
const save = fs.readFileSync(new URL('./partidas/cap5.json', import.meta.url), 'utf8');
await play(async (p, ok) => {
  await p.evaluate(bot);
  const R = await p.evaluate(async (save) => {
    const g = game, T = window.T, out = [], di = (c, t) => out.push([!!c, t]); g.S = JSON.parse(save); g.arranca(); g.S.q = {}; g.sala = null; g.int.mete(null); g.mode = 'play'; const S = g.S; S.hour = 10; g.player.st = g.maxSt(); S.enc = null; S.encD = null; S.encU = {}; g.vec.reset(); await T.quieto();
    const { PEDIDOS, repone, notas } = await import('/js/encargos.js'), { puede } = await import('/js/nana.js'), { ITEMS, FISHMAP } = await import('/js/data.js');
    for (const x of PEDIDOS) di(x.k === '*pez' || ITEMS[x.k] || FISHMAP[x.k], `se pide algo que existe: ${x.id}`); di(PEDIDOS.every((x) => !FISHMAP[x.k] || x.q === 'gus' || x.p > FISHMAP[x.k].p * x.n * 1.12), 'el encargo paga más que vender al peso');
    let mx = 0, vis = new Set(), rep = 0; for (let d = 0, prev = []; d < 60; d++) { S.day++; repone(g); const L = notas(g).map((x) => x.id); mx = Math.max(mx, L.length); L.forEach((i) => vis.add(i)); if (!L.length) rep++; prev = L; } di(mx <= 3 && !rep, `entre una y tres notas cada día (${mx})`); di(vis.size > 14, `en dos meses salen ${vis.size} encargos distintos`);
    // en la lonja y en mano
    S.enc = [{ i: 'l1', d: S.day }]; S.inv.sardina = 5; let m = S.money; T.op = null; const lis = g.ui.lista; g.ui.lista = async (t, L) => L[0].v; await T.usa('pizarra'); di(S.money === m + 6.5 && !S.inv.sardina && !S.enc.length, 'dejarlo en la lonja paga y se lleva el pescado');
    S.enc = [{ i: 'l1', d: S.day }]; await T.usa('pizarra'); di(S.enc[0].ok === 1, 'sin el pescado, se apunta'); g.ui.abre && 0; S.enc = [{ i: 'n1', d: S.day }]; S.inv.jurel = 2; m = S.money; const p0 = S.rel.nell.p; S.hour = 12; g.vec.reset(); await T.habla('nell'); di(S.money === m + 5 && !S.inv.jurel && S.rel.nell.p >= p0 + 3, 'en mano paga y acerca');
    // Nell lo fríe
    S.hour = 12; S.hecho = {}; g.vec.reset(); S.inv.lubina = 1; g.player.st = 5; T.op = ['f']; await T.usa(g.G.world.inter.find((e) => e.kind === 'comida').id, 'comida'); di(!S.inv.lubina && S.flags.pescado === S.day && g.player.st > 40, 'Nell fríe lo que le llevas y se aguanta más'); const du = g.hora.dura(); S.flags.pescado = -9; di(du === g.hora.dura() + 30, 'y la hora perdida dura más');
    // nasa
    S.inv.nasa = 1; S.nasa = null; g.sync(); T.op = null; await T.usa('nasa'); di(S.nasa === S.day, 'la nasa se echa'); const n0 = Object.values(S.inv).reduce((a, b) => a + b, 0); S.day += 2; await T.usa('nasa'); di(Object.values(S.inv).reduce((a, b) => a + b, 0) >= n0 + 2, 'y a los dos días trae pescado');
    // parada
    S.enc = [{ i: 'z1', d: S.day }]; S.inv.sardina = 1; const k = S.min.length + (g.hora.min?.length || 0); await T.usa(g.G.world.inter.find((e) => e.kind === 'parada').id); di(!S.enc.length && S.min.length > 0, 'el pescado de la parada se paga con un minuto');
    // ronda
    S.hour = 21; S.hecho = {}; S.money = 20; g.vec.reset(); T.op = ['ronda']; await T.usa(g.G.world.inter.find((e) => e.kind === 'bar').id, 'bar'); di(S.money === 14 && S.flags.ronda === S.day, 'invitar a una ronda cuesta seis y queda apuntado');
    // locales: cada uno da lo suyo
    for (const k of ['vera', 'iris', 'benny']) if (!S.rel[k]?.met) g.presenta(k); for (const k of ['c1', 'c4']) if (!S.done.includes(k)) S.done.push(k); const saca = (k) => { for (const f of ['repaso', 'denuncias', 'parte', 'consulta', 'cabina', 'vela']) delete S.flags[f], delete S.flags['h_' + f]; S.hecho = {}; T.op = null; };
    S.money = 40; g.player.st = g.maxSt(); saca(); S.hour = 9; await T.ve('poli'); g.vec.reset(); g.vec.list.vera.esp = 'poli'; let h0 = S.hour; g.sync(); await T.usa('repaso'); di(S.flags.repaso === S.day && S.hour > h0 + 0.9, 'comisaría: repasar el caso'); m = S.money; await T.usa('archivador'); di(S.money === m + 4.5, 'comisaría: pasar denuncias paga');
    S.hour = 10; const { pica, extra } = await import('/js/locales.js'); await T.usa('radioaf'); di(pica(S) > 1, 'tienda: el parte dice dónde pican');
    S.hour = 9.5; await T.ve('clinica'); g.vec.reset(); g.vec.list.iris.esp = 'clinica'; g.player.st = 8; await T.usa('camilla'); di(g.player.st > 30, `clínica: la doctora te pone en pie (${g.player.st.toFixed(0)})`);
    S.hour = 17; const e0 = extra(S); await T.usa('velas'); di(extra(S) === e0 + 20, 'capilla: la vela alarga la hora perdida'); S.day++; S.hour = 3; di(extra(S) >= 20, 'y vale para esa noche'); S.hour = 16; di(extra(S) === e0, 'pero no para la siguiente');
    S.flags.b_valla = 1; delete S.flags.emitido; S.inv.transistor = 1; g.player.st = g.maxSt(); await T.usa('mesamezcla'); di(S.flags.cabina === S.day, 'radio: limpiar el transistor'); saca(); S.flags.emitido = 1; m = S.money; await T.usa('mesamezcla'); di(S.money === m - 2, 'radio: dedicar un disco'); delete S.flags.emitido;
    S.hour = 12; S.q.c5 = { p: 1, n: 0, d: {}, dia: S.day }; if (!S.done.includes('c5')) S.done.push('c5'); await T.usa('linternafaro'); di(S.flags.vista === S.day, 'faro: desde arriba se ve la tierra removida');
    // banco: el tiempo pasa y se descansa
    await T.ve(null); S.hour = 9; S.money = 5; const b = g.G.world.inter.find((e) => e.kind === 'bench' && !e.sala); T.tp(b.x, b.z + 0.8); g.player.st = 10; const h = S.hour; g.autoOp0 = g.autoOp; g.autoOp = () => 1; g.focus = b; const w = g.cosas.usa(b); for (let i = 0; i < 400 && !(g.sit && g.sit.left === 0 && i > 60); i++) { T.paso(1, 1 / 30); await new Promise((r) => setTimeout(r, 2)); } di(S.hour > h + 0.95 && S.hour < h + 1.6 && g.player.st > 12, `una hora de banco es una hora (${(S.hour - h).toFixed(2)}, energía ${g.player.st.toFixed(0)})`); g.autoOp = g.autoOp0; await Promise.race([w, new Promise((r) => setTimeout(r, 3000))]); if (g.mode === 'sit') g.standUp(); await T.quieto(); di(g.mode === 'play' && !g.ocupado, 'y se levanta uno sin quedarse atascado');
    // canciones
    g.sala = 'hotel'; S.hour = 21; delete S.flags.nana; if (!S.pistas.includes('centralita')) S.pistas.push('centralita'); S.rel.rox.met = S.day; S.flags.gala = S.day; const dias = []; for (let i = 0; i < 9; i++) { if (puede(g)) dias.push(i); S.day++; } di(dias[0] === 6, `la nana no suena hasta seis días después de la canción de Rox (${dias.join()})`); g.ui.lista = lis;
    { const { llevo } = await import('/js/llevo.js'), { ITEMS } = await import('/js/data.js'), q0 = S.q, f0 = S.flags.rcaja, tiene = (q, c) => { S.q = q; S.flags.rcaja = c; return llevo(S); }; di(tiene({ r1: { p: 1 } }, 'foto').includes('fotorox') && !tiene({ r1: { p: 1 } }, 'todo').includes('fotorox') && !tiene({}, 'foto').includes('fotorox'), 'la foto de Rox está en los bolsillos mientras la lleva Leo'); di(['cajarox', 'fotorox', 'cartairis', 'maletaviv', 'fotobenny', 'carbon'].every((k) => ITEMS[k]?.d), 'lo que se lleva por una misión tiene ficha'); S.q = q0; S.flags.rcaja = f0; }
    { const { CAREOS } = await import('/js/careos.js'), c = CAREOS.dorian, N = [[0, 'registro'], [0, 'registro'], [1, 'tarjeta']], careo = g.ui.careo, dd = g.trama.di; let n = 0, v = []; g.ui.careo = async (D, e) => { v.push(e.vida); const [i, p] = N[n++]; return { i, a: 'pista', p }; }; g.trama.di = async () => '1'; const r = await g.trama.careo(c); g.ui.careo = careo; g.trama.di = dd; di(r === true && v[2] === v[0], 'en un careo, insistir en lo ya resuelto no quita crédito'); }
    return out;
  }, save);
  for (const [c, t] of R) if (!c || !/existe/.test(t)) ok(c, t);
});
