// Cómo se mueve con la mano cada objeto que se mira de cerca. Los textos y los modelos están en piezas.js; aquí, por dónde se agarra y qué hace.
import { vuelta, recta } from './tirar.js';
import { PI, metal, LATON, en, cil, aro, bola } from './taller.js';
import * as THREE from '../vendor/three.module.min.js';
const clamp = (x) => Math.max(0, Math.min(1, x)), mez = (a, b, k) => a + (b - a) * k;
const tramos = (P) => (k) => { const u = clamp(k) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(u)), f = u - i; return P[i].map((v, j) => mez(v, P[i + 1][j], f)); };
const pon = (o, ejes) => { for (const c in ejes) o[c[0] === 'r' ? 'rotation' : 'position'][c.slice(-1)] = ejes[c]; };
const alMontar = (p, f) => { const a = p.m; p.m = async (l) => { const G = await a(l); await f(G, G.userData.pz || (G.userData.pz = {})); return G; }; };

export function maniobras(P) {
  const p = (o, id) => P[o].puntos.find((q) => q.id === id), tira = (o, id, t, x = {}) => { const q = p(o, id); delete q.mant; Object.assign(q, x, { tira: t }); };
  // ---------- cuadros ----------
  tira('retratoclara', 'borde', { pos: recta([0.215, -0.02, 0.05], [0.42, -0.02, 0.09]), vel: 1.1, abre: 'hoja', f: (L, k) => { const o = L.pz.lienzo; if (o && !L.quitado) pon(o, { x: k * 0.2, z: 0.014 + k * 0.05, ry: -k * 0.3 }); } });
  const GR = [[-1.5, 0.3], [-1.5, -0.3], [1.5, -0.3], [1.5, 0.3]].map(([x, y]) => [Math.sign(x) * 0.755, y, -0.09]), orden = [0, 1, 3, 2];
  tira('fotosbar', 'trasera', { pos: tramos([[-0.755, 0.42, -0.09], GR[0], GR[1], GR[2], GR[3]]), vel: 0.8, pasos: 4, s: 'clac', d: 2.6, f: (L, k) => { if (!L.abierta) L.pz.grapas?.children.forEach((o, i) => (o.rotation.z = clamp(k * 4 - orden[i]) * 1.57)); } }, { p: [-0.755, 0.42, -0.09] });
  // ---------- la carta ----------
  tira('sobre107', 'solapa', { pos: (k) => [0, 0.775 - 0.9 * Math.cos(2.6 * k), -0.05 - 0.9 * Math.sin(2.6 * k)], vel: 1.4, abre: 'hoja', f: (L, k) => { if (L.pz.solapa) L.pz.solapa.rotation.x = 2.6 * k; } }, { p: [0, -0.12, -0.05] });
  // ---------- el teléfono: se descuelga y se marca ----------
  tira('telefono307', 'auricular', { pos: recta([0, 1.86, -0.3], [0.05, 2.35, 0.05]), vel: 1.5, abre: 'clac', f: (L, k) => { const h = L.pz.auric; if (h) pon(h, { y: 1.68 + 0.44 * k, z: -0.4 + 0.2 * k, rz: 0.12 * k, rx: 0.15 * k }); } });
  const T = P.telefono307; T.guia = 1; const D = p('telefono307', 'disco'), Rx = -(PI / 2 - Math.atan2(0.78, 0.64)) - 0.12, agu = (i) => PI * 0.33 + (i * PI * 2) / 12.6;
  const marca = (i, g) => ({ pos: (k) => { const a = agu(i) - g * k, x = Math.cos(a) * 0.43, y = Math.sin(a) * 0.43, z = 0.13; return [x, 0.76 + y * Math.cos(Rx) - z * Math.sin(Rx), 0.66 + y * Math.sin(Rx) + z * Math.cos(Rx)]; }, vel: 1.4, d: 0.7 + g * 0.16, mu: 1.1, pasos: Math.max(2, Math.round(g * 1.8)), s: 'tic', abre: 'clac', f: (L, k) => { if (L.pz.rueda) L.pz.rueda.rotation.z = -g * k; } });
  const m1 = marca(0, agu(0) + 0.72), m0 = marca(9, agu(9) + 0.72), vuelve = async (L, s) => { L.sfx('disco'); await L.mueve('rueda', { rz: 0 }, s); }, n = D.n;
  for (const [m, g] of [[m1, agu(0) + 0.72], [m0, agu(9) + 0.72]]) Object.assign(m.pos, { vueltas: g / (2 * PI), c: [0, 0.76 - 0.13 * Math.sin(Rx), 0.66 + 0.13 * Math.cos(Rx)] });
  const nota = [{ id: 'uno', t: 'El uno', extra: 1, p: m1.pos(0), n, z: 1.7, foc: [0, 0.8, 0.66], vuelve: 0, si: (L) => !L.v.has('cero'), tira: m1, f: async (L) => { await vuelve(L, 0.5); await L.di('~ En los agujeros del uno y del cero se había ido el esmalte. Los otros ocho estaban nuevos.\n~ Probé con el dedo. Uno.'); } }, { id: 'cero', t: 'El cero', extra: 1, p: m0.pos(0), n, z: 1.7, foc: [0, 0.8, 0.66], vuelve: 0, si: (L) => L.v.has('uno'), tira: m0, f: async (L) => { await vuelve(L, 1.3); await L.di('~ Cero. El disco tardaba mucho en volver.'); } }];
  Object.assign(D, { t: 'Otra vez el uno', p: m1.pos(0), z: 1.7, foc: [0, 0.8, 0.66], si: (L) => L.v.has('cero'), tira: m1, f: async (L) => { await vuelve(L, 0.5); await L.di('~ Uno, cero, uno. Mi madre lo marcaba tanto que ya no le haría falta mirar.'); } }); T.puntos.splice(T.puntos.indexOf(D), 0, ...nota);
  // ---------- la maqueta ----------
  tira('maqueta', 'cubierta', { pos: recta([-18, 8.8, 1.5], [-20, 13.5, 5]), vel: 1.4, abre: 'clac', f: (L, k) => { const o = L.pz.cubierta; if (o) pon(o, { y: 7.55 + 4.2 * k, x: -18 - 2 * k, z: 4 * k, rz: 0.3 * k }); } });
  tira('maqueta', 'ancla', { pos: recta([25.5, 6, 3.6], [25.5, 0.5, 3.6]), vel: 1.1, mu: 0.9, pasos: 12, s: 'trinquete', f: (L, k) => { const a = L.pz.ancla, c = L.pz.cadena; if (a) a.position.y = 7.22 - 5.5 * k; if (c) c.scale.y = Math.max(0.001, 5.5 * k); } });
  alMontar(P.maqueta, (G, z) => { const a = z.ancla.position, c = (z.cadena = new THREE.Group()), h = metal('#70665b', { roughness: 0.46 }); c.add(en(cil(0.07, 0.07, 1, h, 8), 0, -0.5, 0)); en(c, a.x, a.y - 0.1, a.z); c.scale.y = 0.001; G.add(c); });
  // ---------- el transistor ----------
  tira('transistor', 'dial', { pos: vuelta([3.35, 1.86, 1.75], [0, 0, 1], 0.8, -4.4, PI / 2), vel: 0.7, mu: 1.2, pasos: 16, s: 'tic', f: (L, k) => { const a = L.pz.aguja, r = L.pz.rueda; if (a) a.position.x = -3.6 + k * 5.2; if (r) r.rotation.z = -k * 4.4; } }, { p: [3.35, 2.66, 1.75], n: [0, 0.1, 1] });
  tira('transistor', 'antena', { pos: (k) => [-3.9 - 4.5 * Math.sin(-0.16 + 1.05 * k), 3.12 + 4.5 * Math.cos(-0.16 + 1.05 * k), -0.3], vel: 1, mu: 0.8, pasos: 5, s: 'clac', f: (L, k) => { if (L.pz.antena) L.pz.antena.rotation.z = -0.16 + 1.05 * k; } });
  tira('transistor', 'tapa', { pos: (k) => [0, -2.67 + 5 * Math.cos(2.15 * k), -1.4 - 5 * Math.sin(2.15 * k)], queda: 1, vel: 1.1, abre: 'clac', cierra: 'golpe', f: (L, k) => { if (L.pz.tapa) L.pz.tapa.rotation.x = -2.15 * k; } });
  // ---------- el metrónomo ----------
  tira('metronomo', 'tapa', { pos: recta([0, 4, 5.4], [0, 6.5, 10]), queda: 1, vel: 1.3, abre: 'clac', f: (L, k) => { const o = L.pz.frente; if (!o) return; if (L.v.has('tapa')) o.visible = false; else pon(o, { z: 4.07 + 2.2 * k, y: 2.84 + 0.6 * k, rx: -0.16 * k }); } });
  P.metronomo.puntos.splice(2, 0, { id: 'cuerda', t: 'La llave', p: [6.3, 7.2, -0.42], n: [1, 0, 0.35], z: 2, extra: 1, tira: { pos: vuelta([6.4, 6.34, -0.42], [1, 0, 0], 1.1, 3), trinq: 1, vel: 0.35, d: 3.4, pasos: 24, s: 'trinquete', f: (L, k) => { if (L.pz.llave) L.pz.llave.rotation.x = 0.33 - k * 6 * PI; } }, f: (L) => L.di('~ Le di tres vueltas a la llave, hasta que apretó. Le quedaba cuerda de la última vez.') });
  tira('metronomo', 'pendulo', { pos: (k) => [-4.6 * Math.sin(0.5 * k), 4.934 + 9.5 * Math.cos(0.14 * k), 2.4], suelta: 1, vel: 1.4, mu: 3, d: 0.7, f: (L, k) => { if (L.pz.pendulo && !L.anda) L.pz.pendulo.rotation.z = 0.14 * k; } }, { p: [0, 14.4, 2.4] });
  tira('metronomo', 'cajon', { pos: recta([0, 1.6, 5.6], [0, 1.6, 10.6]), vel: 1.2, abre: 'puerta', f: (L, k) => { if (L.pz.cajon) L.pz.cajon.position.z = 4.6 * k; } }, { n: [0, 0.3, 1] });
  // ---------- cosas de bolsillo ----------
  tira('reina', 'fieltro', { pos: (k) => [0, -0.12 - 3.4 * Math.sin(2.3 * k), -1.82 + 3.4 * Math.cos(2.3 * k)], vel: 0.9, abre: 'hoja', f: (L, k) => { if (L.pz.fieltro) L.pz.fieltro.rotation.x = 2.3 * k; } }, { p: [0, -0.12, 1.58] });
  tira('petaca', 'tapon', { pos: vuelta([0, 1.42, 0], [0, 1, 0], 0.34, -2.5, PI / 2), vel: 0.6, mu: 0.8, d: 1.8, pasos: 10, s: 'tic', f: (L, k) => { const t = L.pz.tapon; if (t && !L.ab) pon(t, { ry: k * 5 * PI, y: 1.2 + k * 0.16 }); } }, { n: [0, 0.75, 0.75] });
  tira('mechero', 'rueda', { pos: recta([0.011, 0.0235, 0.004], [0.021, 0.0125, 0.004]), vel: 5, mu: 5, d: 0.35, pasos: 4, s: 'trinquete', f: (L, k) => { const r = L.pz.flintstone; if (r) r.rotation.z = -k * 3; } });
  P.mechero.puntos.unshift({ id: 'tapa', t: 'La tapa', extra: 1, p: [0.007, 0.03, 0.006], z: 1.5, tira: { pos: (k) => [-0.02 + 0.036 * Math.cos(0.72 + 1.9 * k), 0.006 + 0.036 * Math.sin(0.72 + 1.9 * k), 0.006], queda: 1, vel: 3, mu: 5, d: 0.5, cierra: 'clac', f: (L, k) => { if (L.pz.tapa) L.pz.tapa.rotation.z = 1.9 * k; } } });
  Object.assign(P.mechero, { ini: (L) => { if (L.pz.tapa) L.pz.tapa.rotation.z = 0; } }); p('mechero', 'rueda').si = (L) => L.v.has('tapa');
  // ---------- la bobina gira ----------
  tira('bobina', 'cola', { pos: (k) => { const a = 0.18 - 0.75 * k; return [Math.cos(a) * 1.15, 0.02 + Math.sin(a) * 1.15, 0.2]; }, vel: 0.8, mu: 0.9, pasos: 6, s: 'tic', f: (L, k) => { if (L.pz.rollo) L.pz.rollo.rotation.z = -0.75 * k; } });
  // ---------- el reloj de la emisora: la tapita del mecanismo ----------
  alMontar(P.relojradio, (G, z) => { const L = LATON(), t = (z.tapita = new THREE.Group()); t.add(en(cil(0.086, 0.086, 0.004, L, 40), 0, -0.088, 0, PI / 2, 0, 0), en(aro(0.084, 0.003, L), 0, -0.088, 0.002), en(bola(0.007, metal('#8d8a80')), 0, 0, 0.002), en(bola(0.008, L), 0, -0.158, 0.004)); t.add(en(cil(0.005, 0.005, 0.026, L, 12), 0, 0, -0.012, PI / 2, 0, 0)); en(t, 0, 0.088, -0.028, 0, PI, 0); G.add(t); });
  P.relojradio.puntos.splice(1, 0, { id: 'tapita', t: 'La tapa de atrás', p: [0, -0.07, -0.04], n: [0, 0, -1], z: 1.8, extra: 1, tira: { pos: (k) => [-0.158 * Math.sin(1.75 * k), 0.088 - 0.158 * Math.cos(1.75 * k), -0.036], queda: 1, vel: 1.1, abre: 'gozne', f: (L, k) => { if (L.pz.tapita) L.pz.tapita.rotation.z = 1.75 * k; } } });
  tira('relojradio', 'horquilla', { pos: recta([-0.03, 0.02, -0.03], [-0.095, 0.055, -0.06]), vel: 0.7, mu: 3, pasos: 5, s: 'trinquete', f: (L, k) => { const h = L.pz.horq; if (h && !L.fuera) { const u = k * k; pon(h, { x: 0.014 + u * 0.03, y: 0.022 + u * 0.012, z: 0.016 + u * 0.02, rz: 0.18 + Math.sin(k * 24) * 0.05 * (1 - k * 0.5) }); if (L.pz.r1) { L.pz.r1.rotation.z = Math.sin(k * 24) * 0.02; L.pz.r2.rotation.z = -Math.sin(k * 24) * 0.03; } } } }, { si: (L) => L.v.has('tapita') || L.v.has('horquilla') });
  // ---------- los libros llegan cerrados ----------
  for (const [id, w] of [['libro', 1.5], ['diariofaro', 1.5], ['manifiesto', 1.45], ['amarres', 1.4]]) {
    const D = P[id]; for (const q of D.puntos) { const s = q.si; q.si = (L) => L.v.has('abrir') && (!s || s(L)); }
    D.puntos.unshift({ id: 'abrir', t: 'La cubierta', extra: 1, p: [w, -0.2, 0.3], z: 1.1, tira: { pos: (k) => [w * 0.95 * Math.cos(PI * k), -0.2, 0.26 * (1 - k) + 0.1 + w * 0.95 * Math.sin(PI * k)], queda: 1, vel: 1, d: 1.4, abre: 'hoja', cierra: 'sordo', f: (L, k) => { if (L.pz.tapa) L.pz.tapa.rotation.y = PI * (1 - k); } } });
  }
}
