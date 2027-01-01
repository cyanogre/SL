// Nadie se apaga ni se enciende a la vista: se sale por la puerta, andando y fundiéndose. Y se baja a la piscina y se sale de ella. node tests/presencia.mjs
import fs from 'node:fs'; import { play } from './harness.mjs';
const save = fs.readFileSync(new URL('./partida.json', import.meta.url), 'utf8');
await play(async (p, ok) => {
  const R = await p.evaluate(async (save) => {
    const g = game, V = g.vec; g.noGuarda = 1; g.S = JSON.parse(save); g.arranca(); const S = g.S, P = g.player; S.q = {}; g.auto = 0; g.update0 = g.update; g.update = () => {}; await V.traePublico(); S.flags.dorian = S.flags.vivian = 1; g.mode = 'play'; g.ui.negro = false; g.rain = 0; g.llueve = false; V.ruidos = () => {};
    const out = { saltos: [], salen: 0, entran: 0, bar: 0, escena: [], n: 0 }, todos = () => [...Object.values(V.list), ...Object.values(V.pub)]; let antes = new Map();
    const paso = (txt, dt = 1 / 20) => { g.time += dt; V.update(dt); out.n++; for (const n of todos()) { const a = n.p.root.visible ? n.al : 0, b = antes.get(n.id), q = n.p.root.position, d = Math.hypot(q.x - P.pos.x, q.z - P.pos.z); if (b !== undefined && d < 60 && Math.abs(a - b[0]) > 0.3) out.saltos.push(`${txt}: ${n.id} ${b[0].toFixed(2)}>${a.toFixed(2)} d${d.toFixed(0)}`); if (b && a && b[0] && Math.hypot(q.x - b[1], q.z - b[2]) > 0.9) out.saltos.push(`${txt}: ${n.id} salta ${Math.hypot(q.x - b[1], q.z - b[2]).toFixed(1)} m`); if (b && b[0] === 1 && a < 1) out.salen++; if (b && b[0] === 0 && a > 0) out.entran++; antes.set(n.id, [a, q.x, q.z]); } };
    const ve = (sala, x, z) => { g.sala = sala; g.int.mete(sala); if (sala) { const e = g.int.entrada(sala); P.pos.set(e.x, 80, e.z); } else P.pos.set(x, 3, z); g.ui.negro = true; V.reset(); V.update(0.02); g.ui.negro = false; antes = new Map(); };
    // por la calle y en las salas, con el reloj corriendo
    for (const [sala, x, z] of [[null, 20, 128], [null, -40, 100], [null, 60, 130], ['hotel'], ['benny'], ['poli'], ['bar'], ['capilla']]) for (const d of [3, 5]) { S.day = d; S.hour = 7; ve(sala, x, z); for (; S.hour < 23.5; S.hour += 0.012) paso(`${sala || x} d${d} ${S.hour.toFixed(1)}h`); }
    // el bar se vacía con Leo dentro
    S.day = 5; S.hour = 22; S.rel.rox.met = 1; ve('bar'); const lleno = Object.values(V.pub).filter((n) => n.p.root.visible).length; for (let i = 0; i < 40; i++) paso('bar lleno'); S.hour = 2.5; for (let i = 0; i < 700; i++) paso('cierra el bar'); out.bar = [lleno, Object.values(V.pub).filter((n) => n.p.root.visible).length];
    // una escena con alguien que no va con ella
    S.day = 3; S.hour = 13.2; ve('hotel'); const L = Object.values(V.list).filter((n) => n.p.root.visible); const e = g.int.entrada('hotel'); g.G.camera.position.set(e.x + 3, 82, e.z); g.G.camera.lookAt(e.x, 81, e.z); for (let i = 0; i < 20; i++) paso('antes'); g.actores = { [L[0].id]: { esp: 'hotel', x: L[0].pos.x, z: L[0].pos.z, yaw: 0 } }; for (let i = 0; i < 40; i++) paso('escena'); out.escena = [L.length, L.filter((n) => n.p.root.visible).length]; g.actores = null; S.hour += 2; V.reset([L[0].id]); for (let i = 0; i < 60; i++) paso('después');
    // la piscina
    const c = g.G.col, q = { x: -77.2, y: 3.5, z: 97.5 }, anda = (dx, n) => { for (let i = 0; i < n; i++) { q.x += dx; c.resolve(q, 0.3); q.y = c.ground(q.x, q.z, q.y); } return q.y; }; out.pis = [anda(0.08, 100), anda(-0.08, 110)]; g.update = g.update0; return out;
  }, save);
  console.log('fotogramas', R.n, '· salen', R.salen, '· entran', R.entran, '· bar', R.bar, '· escena', R.escena, '· piscina', R.pis); for (const l of R.saltos.slice(0, 25)) console.log('  ', l);
  ok(R.n > 15000 && R.salen > 20 && !R.saltos.length, `nadie aparece ni desaparece de golpe (${R.saltos.length})`); ok(R.bar[0] > 2 && R.bar[1] === 0, 'el público se marcha del bar andando'); ok(R.escena[0] > 1 && R.escena[1] >= R.escena[0] - 1, 'en una escena los demás siguen en su sitio'); ok(R.pis[0] < 2 && R.pis[1] > 3.3, 'se baja a la piscina y se sale');
});
