// Lo que cuesta vivir aquí: el tiempo de cada cosa, la cuenta del hotel (y perder), la ronda, las frases al mejorar y lo que pesa. node tests/vida.mjs
import fs from 'node:fs'; import { play } from './harness.mjs'; import { bot } from './bot.mjs';
const save = fs.readFileSync(new URL('./partidas/cap3.json', import.meta.url), 'utf8');
await play(async (p, ok) => {
  await p.evaluate(bot);
  const R = await p.evaluate(async (save) => {
    const g = game, T = window.T, out = [], di = (c, t) => out.push([!!c, t]), { frase, CAUSAS } = await import('/js/frases.js'), P = await import('/js/pension.js'), peso = await import('/js/peso.js'), bar = await import('/js/bar.js');
    const pon = async () => { g.S = JSON.parse(save); g.arranca(); g.S.q = {}; g.avisos = []; g.sala = null; g.int.mete(null); g.mode = 'play'; g.ocupado = 0; g.S.hour = 9; g.player.st = g.maxSt(); g.S.flags.libre = 0; delete g.S.obra.cama; for (const k of ['rox', 'clara', 'vera', 'nell']) if (!g.S.rel[k]?.met) g.presenta(k); g.vec.reset(); g.sync(); await T.quieto(); }; await pon();
    // frases: todas las causas tienen texto, y el nombre es el de quien estaba delante
    for (const k in CAUSAS) for (const c in CAUSAS[k]) for (let i = 0; i < CAUSAS[k][c].length; i++) { const t = frase(g, k, c, 'clara'); if (!t || /undefined|NaN/.test(t)) di(0, `frase vacía: ${k}/${c}`); }
    g.S.frs = {}; di([0, 1, 2, 3].every(() => { const t = frase(g, 'labia', 'habla', 'clara'); return /Clara/.test(t) && !/lonja|colina/.test(t); }), 'al mejorar hablando con Clara, la frase habla de Clara');
    // el tiempo
    for (const [id, h] of [['vera', 8.2], ['clara', 9.5]]) { await pon(); g.S.hour = h; g.S.rel[id].hoy = null; g.S.rel[id].ult = g.S.day; g.vec.reset(); const a = g.S.day * 24 + g.S.hour; await T.habla(id); const b = g.S.day * 24 + g.S.hour - a; di(b >= 0.1 && b < 2.6, `hablar con ${id} ocupa ${Math.round(b * 60)} minutos`); }
    // la cuenta
    await pon(); g.cobra = 1; const S0 = () => g.S; g.S.money = 20; g.S.flags.cobrado = g.S.day - 1; g.S.flags.noches = 0; g.S.flags.debe = 0; di(/hoy por pagar/.test(P.cuenta(g)), 'la cuenta se ve en pantalla: ' + P.cuenta(g)); await g.duerme({ h: 7.5 }); await T.quieto(); di(g.S.money === 14 && !g.S.flags.debe, 'cada noche cuesta seis dólares');
    P.salda(g, 2); await g.duerme({ h: 7.5 }); await T.quieto(); di(g.S.money === 14 && g.S.flags.noches === 1, 'con noches pagadas no se cobra'); g.S.flags.noches = 0; g.foto = 1; g.save(); const buena = g.S.day;
    // arreglar paga noches y se come el día
    const av = g.cosas.av.find((e) => !e.off); if (av) { if (!g.S.tools.includes('caja')) g.S.tools.push('caja'); g.S.hour = 10; g.player.st = g.maxSt(); T.op = ['noche']; const h = g.S.hour, st = g.player.st; await g.cosas.u_averia(av); await T.quieto(); T.op = null; di(g.S.flags.noches === 1 && g.S.hour >= h + 1 && g.player.st < st, `un arreglo paga una noche y se lleva ${(g.S.hour - h).toFixed(1)} horas`); } else di(0, 'no hay averías');
    g.S.flags.noches = 0; g.S.money = 0; g.noGuarda = 1; let n0 = g.perdido || 0; for (let i = 1; i <= 2; i++) { await g.duerme({ h: 7.5 }); await T.quieto(); g.S.money = 0; di(g.S.flags.debe === i, `sin dinero se debe (${i})`); } g.noGuarda = 0;
    await g.duerme({ h: 7.5 }); await T.quieto(3000); di((g.perdido || 0) === n0 + 1, 'a la tercera noche sin pagar se pierde'); di(g.mode === 'play' && !g.S.flags.debe && g.S.day <= buena, `y se vuelve a la última mañana sin deudas (día ${g.S.day})`); g.S.flags.libre = 1; di(P.gratis(g) && P.cuenta(g) === '', 'cuando Clara deja de apuntarla, ya no cuesta'); g.cobra = 0;
    // la ronda: la pagan los que están, y sirve
    await pon(); g.S.day += (2 - ((g.S.day - 1) % 7) + 7) % 7; g.S.hour = 20.8; g.S.money = 20; g.vec.reset(); await T.ve('bar'); await g.vec.traePublico(); T.paso(20); const E = bar.enElBar(g), r0 = E.conocidos.map((k) => g.S.rel[k].p), h1 = g.S.hour; di(bar.sirve(g.S) && E.otros.includes('hugo'), 'los miércoles sirve Hugo'); T.op = ['tiempo']; await g.conversa(() => bar.ronda(g)); await T.quieto(); T.op = null; di(g.S.money === 14 && g.S.hour > h1 + 0.5 && E.conocidos.every((k, i) => g.S.rel[k].p > r0[i]), `invitar acerca a los que están (${E.conocidos.join(', ')})`);
    let gente = 0, vacio = 0; for (let d = 0; d < 21; d++) { g.S.day++; g.S.hour = 21; bar.presentes(g.S).length ? gente++ : vacio++; } di(gente > 8 && vacio > 1, `unas noches hay gente y otras no (${gente} y ${vacio})`); const V = new Set(); for (let d = 0; d < 6; d++) for (const id of ['pilar', 'noemi', 'mateo', 'aldo', 'tom']) { g.S.day++; g.S.hecho = {}; g.S.hour = 21; const t = bar.rumor(g, id); if (/undefined|NaN/.test(t || '')) di(0, 'rumor roto ' + id); if (t) V.add(t); } di(V.size > 8, `en el bar se oyen ${V.size} cosas distintas`);
    // lo que pesa
    await pon(); for (const k in peso.PESO) { const x = peso.PESO[k]; if (!x.ya?.length || !x.carta?.op?.length || !Object.keys(x.con).length) di(0, 'peso incompleto: ' + k); } peso.golpea(g, 'c1:3'); di(peso.pesa(g) === 'tel' || !!g.S.flags.g_tel, 'lo de la 307 se le queda dentro'); await T.quieto(3000); const d = peso.desahogo(g, 'nell'); di(d, 'y se lo puede contar a Nell'); if (d) { await g.conversa(() => peso.cuenta(g, 'nell', d)); await T.quieto(); } T.op = ['0']; await peso.carta(g); await T.quieto(); T.op = null; di(peso.cuantas(g.S) === 1 && peso.enTumba(g.S).length && peso.alFinal(g.S), 'la carta que escribe vuelve a salir al final');
    g.susto(1); T.paso(3); di(g.miedo, 'los sustos mueven el cuerpo'); T.paso(120); di(!g.miedo, 'y se pasan'); return out;
  }, save);
  for (const [c, t] of R) ok(c, t);
}, { fast: 12 });
