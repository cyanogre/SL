// Nadie cae bien de entrada: el hielo, las citas que dicen que no, la metedura de pata y cómo se arregla. Y Eddie, Maud, Toby y el taxi. node tests/roces.mjs
import fs from 'node:fs'; import { play } from './harness.mjs'; import { bot } from './bot.mjs';
const save = fs.readFileSync(new URL('./partidas/cap5.json', import.meta.url), 'utf8');
await play(async (p, ok) => {
  await p.evaluate(bot);
  const R = await p.evaluate(async (save) => {
    const g = game, T = window.T, out = [], di = (c, t) => out.push([!!c, t]), C = await import('/js/citas.js'), Z = await import('/js/roces.js'), { AMORES } = await import('/js/data.js');
    g.S = JSON.parse(save); g.noGuarda = 1; g.arranca(); g.S.q = {}; g.avisos = []; g.S.flags.libre = 1; g.S.flags.hermana = 0; g.sala = null; g.int.mete(null); g.mode = 'play'; g.vec.reset(); g.sync(); await T.quieto();
    const habla = async (id) => { g.S.hour = 15; g.mode = 'play'; g.ocupado = 0; await g.trama.habla(id); await T.quieto(); };
    for (const id of AMORES) { const S = g.S; try {
      S.done = S.done.filter((x) => !g.trama.vidas[id].some((h) => h.id === x)); for (const k of ['hielo_', 'roto_', 'aun_', 'hecho_', 'nc_', 'ncs_']) delete S.flags[k + id]; S.citas = {}; S.cita = null; S.rel[id] = { p: 0, e: 0 }; g.presenta(id); const nota = [];
      if (Z.frio(g, id) !== 'hielo') nota.push('no empieza fría'); if (C.puede(g, id)) nota.push('acepta citas sin conocerlo');
      const p0 = S.rel[id].p; S.rel[id].p = 3; await g.conversa(() => C.niega(g, id)); await T.quieto(); if (S.rel[id].p >= 3 || S.cita) nota.push('no lo rechaza'); S.rel[id].p = p0;
      for (let i = 0; i < 6 && Z.frio(g, id); i++) { S.day++; S.cita = null; await habla(id); } if (Z.frio(g, id)) nota.push('no se rompe el hielo'); const pd = S.day;
      for (const h of g.trama.vidas[id].slice(0, 2)) S.done.push(h.id); S.rel[id].p = 14; S.rel[id].ult = S.day; g.etapa(id); S.day++; await habla(id); if (Z.frio(g, id) !== 'roto') nota.push('no mete la pata'); if (C.puede(g, id)) nota.push('sale con él enfadada');
      for (let i = 0; i < 4 && Z.frio(g, id); i++) { S.day++; await habla(id); } if (Z.frio(g, id) || !Z.arreglada(g, id)) nota.push('no se arregla'); S.q = {};
      di(!nota.length, `${id}: fría, rechaza, se ablanda, se rompe y se arregla ${nota.join(', ')}`); } catch (e) { di(0, id + ' ' + e.message.slice(0, 200)); } }
    // los nuevos: entrada, historias en orden y taxi
    for (const id of ['eddie', 'maud', 'toby']) { try { delete g.S.rel[id]; g.S.q = {}; g.S.hour = id === 'eddie' ? 8 : 11; g.S.day++; g.vec.reset(); await T.habla(id); await T.quieto(); di(g.S.rel[id]?.met, id + ' tiene entrada propia'); } catch (e) { di(0, id + ' ' + e.message.slice(0, 200)); } }
    try { g.sala = null; g.int.mete(null); g.S.money = 30; g.mode = 'play'; const L0 = g.ui.lista; g.ui.lista = async (t, L) => L[3].v; const e = g.G.world.inter.find((x) => x.kind === 'taxi'), a = g.player.pos.clone(); await g.cosas.u_taxi(e); await T.quieto(); g.ui.lista = L0; di(a.distanceTo(g.player.pos) > 15 && g.mode === 'play' && !g.G.col.blocked?.(g.player.pos.x, g.player.pos.z, 0.25), `el taxi lleva (${g.player.pos.x.toFixed(0)}, ${g.player.pos.z.toFixed(0)}; quedan $${g.S.money})`); } catch (e) { di(0, 'taxi ' + e.stack.slice(0, 300)); }
    return out;
  }, save);
  for (const [c, t] of R) ok(c, t);
}, { fast: 12 });
