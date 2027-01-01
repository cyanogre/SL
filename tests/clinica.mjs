// La clínica sin la doctora: cerrada con llave, quien está dentro sale con ella, o se esconde; y si vuelve, lo pilla. Y cada cual duerme en su casa. node tests/clinica.mjs
import fs from 'node:fs'; import { play } from './harness.mjs';
const save = fs.readFileSync(new URL('./partidas/cap3.json', import.meta.url), 'utf8');
await play(async (p, ok) => {
  const R = await p.evaluate(async (save) => {
    const g = game, out = {}, q = g.trama.map.c3, W = g.G.world; g.noGuarda = 1; g.S = JSON.parse(save); g.arranca(); document.querySelector('#title').classList.add('off'); const S = g.S, dicho = []; S.q = {}; g.avisos = []; S.flags.llegada = 1; g.presenta('iris'); g.presenta('vera'); S.rel.iris.met = S.rel.vera.met = 1; let op = null;
    const paso = Object.values(g.trama.map).flatMap((h) => h.pasos.map((x, i) => [h.id, i, x])).find((x) => x[2].en?.it === 'estanteria'), iris = g.vec.list.iris;
    g.di = async (id, t) => { dicho.push(t); return op; }; g.piensa = async (t) => { dicho.push(t); }; g.conversa = async (f) => f(); g.ui.fade = async () => {}; g.auto = 0; const espera = (ms) => new Promise((r) => setTimeout(r, ms));
    const hora = (d, h) => { S.day = d; S.hour = h; g.mode = 'play'; g.ocupado = 0; g.hora.on = 0; g.vec.reset(); }, mete = () => { g.sala = 'clinica'; g.int.mete('clinica'); const c = g.int.S.clinica; g.player.pos.set(c.cx, 80, c.cz + 1); }, puerta = W.inter.find((e) => e.kind === 'puerta' && e.id === 'clinica'), mira = async () => { dicho.length = 0; for (let i = 0; i < 3; i++) { await g.cosas.vigila(); await espera(30); } return dicho.join(' '); };
    hora(8, 9.5); mete(); out.consulta = [iris.esp, await mira(), g.sala]; hora(8, 10.95); S.hour = 11.05; out.cierra = [await mira(), g.sala];
    hora(8, 12); dicho.length = 0; g.sala = null; g.int.mete(null); await g.cosas.u_puerta(puerta); out.llave = [dicho.join(' '), g.sala];
    S.q[paso[0]] = { p: paso[1], n: 0, d: {}, dia: 1 }; op = 'no'; await g.cosas.u_puerta(puerta); out.no = g.sala; op = 'si'; await g.cosas.u_puerta(puerta); out.ventana = [g.sala, S.colado]; out.quieto = [await mira(), g.sala]; out.pide = !!g.trama.pide('estanteria');
    hora(8, 14.6); out.pillado = [await mira(), g.sala]; hora(8, 23.9); mete(); S.hour = 0.05; S.day = 9; op = 'dentro'; out.noche = [await mira(), g.sala, S.colado, iris.esp, !!g.trama.pide('estanteria')]; await espera(50);
    const { CASA } = await import('/js/rutinas.js'), trabajo = { vera: 'poli', rox: 'bar', iris: 'clinica', benny: 'benny', gus: 1, bell: 1, sunny: 1, odile: 1, nell: 1 }; out.casas = Object.keys(trabajo).filter((id) => typeof CASA[id] === 'string' || g.vec.list[id].pd === trabajo[id]); return out;
  }, save);
  ok(R.consulta[0] === 'clinica' && !R.consulta[1] && R.consulta[2] === 'clinica', 'en horas de consulta se puede estar dentro'); ok(/cerrar/.test(R.cierra[0]) && !R.cierra[1], 'al irse la doctora, Leo sale con ella'); ok(/Consulta/.test(R.llave[0]) && !R.llave[1], 'si no está, la puerta está cerrada y dice el horario');
  ok(!R.no && R.ventana[0] === 'clinica' && R.ventana[1] === 'clinica' && !R.quieto[0] && R.pide, 'por la ventana se entra y se encuentra la ficha'); ok(/Por dónde/.test(R.pillado[0]) && !R.pillado[1], 'si vuelve, lo echa'); ok(/biombo/.test(R.noche[0]) && R.noche[1] === 'clinica' && R.noche[2] === 'clinica' && R.noche[4], 'de madrugada, escondido, la ficha se puede coger'); ok(!R.casas.length, 'nadie duerme en el trabajo ' + R.casas); if (process.env.V) console.log(JSON.stringify(R, null, 1));
}, { fast: 12 });
