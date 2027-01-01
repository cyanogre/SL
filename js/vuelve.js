// «What Time Will You Be Home»: el bar cerrado, dos taburetes, y Rox cantándosela a Leo. Lo último no lo canta: se lo pregunta.
import * as audio from './audio.js';
import { damp } from './util.js';

const PI = Math.PI, URL_ = new URL('../musica/vuelve.mp3', import.meta.url).href, DURA = 86.9;
// [entra, sale, como se canta, lo que dice]
export const VERSOS = [
  [1.65, 5.9, "I left the light on in the hall", "Dejé la luz del pasillo encendida"],
  [9.6, 13.6, "I left your coat upon the chair", "Dejé tu abrigo encima de la silla"],
  [17.2, 20.15, "I told the clock against the wall", "Le dije al reloj de la pared"],
  [20.2, 27.2, "to walk as if it didn't care", "que anduviera como si no le importase"],
  [28.6, 32.4, "The last boat blew and no one came", "Pitó el último barco y no vino nadie"],
  [32.66, 36.4, "I washed one glass, I dried it twice", "Lavé un vaso y lo sequé dos veces"],
  [37.8, 40.5, "I nearly called you by your name", "Estuve a punto de llamarte por tu nombre"],
  [40.65, 44.4, "The kettle said it would be nice", "La tetera dijo que estaría bien"],
  [45.9, 51.2, "I won't ask where you have been", "No voy a preguntarte dónde has estado"],
  [53.0, 59, "I won't ask who walked you home", "Ni quién te ha acompañado a casa"],
  [61.2, 63.7, "I only want to know one thing", "Sólo quiero saber una cosa"],
  [63.75, 69.3, "before I put away the comb", "antes de guardar el peine"],
  [71.0, 75.6, "What time will you be home?", "¿A qué hora vuelves?"],
  [77.55, 82.5, "What time will you be home… Leo?", "¿A qué hora vuelves… Leo?"],
];
// bocas: segundo en que empieza cada una y cuál es (sacadas de los tiempos de cada palabra)
const BOCA = [[0,0],[1.65,1],[1.75,4],[2.2,1],[2.7,4],[2.88,6],[3.68,4],[4.14,1],[4.36,6],[5.65,0],[9.6,1],[9.71,4],[10.1,6],[10.76,1],[10.93,0],[11.09,6],[11.26,1],[11.92,4],[12.34,1],[12.91,0],[17.2,1],[17.27,4],[17.34,6],[17.7,1],[18.04,6],[18.34,1],[18.59,4],[18.84,1],[19.18,2],[19.66,6],[20.24,2],[22.43,6],[22.8,1],[23.2,4],[26.05,1],[26.69,0],[28.6,1],[29.16,0],[29.35,6],[29.54,0],[29.8,2],[30.06,1],[30.86,6],[31.14,2],[31.26,1],[31.38,4],[31.68,0],[32.66,1],[32.75,4],[32.84,2],[33.07,6],[33.3,2],[33.47,1],[34.35,0],[34.52,1],[34.56,4],[34.6,1],[34.74,4],[35.24,2],[35.4,1],[35.56,4],[35.87,0],[37.8,1],[37.9,4],[38.26,6],[38.68,2],[38.9,0],[38.97,1],[39.05,4],[39.12,6],[39.4,4],[39.69,0],[40.65,1],[40.92,4],[41.06,6],[41.2,4],[41.92,2],[42.1,0],[42.23,4],[42.36,1],[42.68,4],[43.15,0],[45.8,1],[45.91,4],[46.02,2],[46.21,6],[46.4,1],[46.82,2],[47.14,4],[47.46,2],[47.96,1],[48.2,0],[48.65,4],[49.25,0],[53.0,1],[53.1,4],[53.2,2],[53.57,6],[53.94,1],[54.34,2],[55.05,6],[55.38,2],[55.7,6],[56.3,0],[61.1,1],[61.25,4],[61.4,6],[61.6,4],[61.8,2],[61.94,6],[62.08,2],[62.24,6],[62.66,2],[62.83,1],[63.0,4],[63.72,0],[64.21,4],[64.69,6],[65.18,1],[65.43,4],[65.68,0],[65.8,2],[65.92,1],[66.17,2],[66.43,4],[66.68,1],[67.24,6],[67.67,0],[70.9,2],[71.04,1],[71.58,0],[71.98,2],[72.19,4],[72.4,2],[72.62,0],[72.86,4],[73.1,6],[73.54,0],[77.55,2],[77.64,1],[78.01,0],[78.28,2],[78.4,4],[78.52,2],[78.64,0],[78.75,4],[78.86,6],[79.08,0],[79.35,4],[79.65,6],[80.1,0]];
const boca = (t) => { let b = 0; for (const [q, v] of BOCA) { if (q > t) break; b = v; } return b; };
const CIERRA = [[5, 7.5], [12.5, 15], [25.4, 27.8], [35.5, 37], [48.4, 51], [56, 59.5], [67.2, 69.5]], entre = (u) => CIERRA.some(([a, b]) => u >= a && u < b);

export async function vuelve(g) {
  const c = g.cine, P = g.player, q = (x, y, z) => c.sala('bar', x, y, z), F = g.amb.fl, F0 = [F.color.getHex(), F.distance, F.decay, ...F.position.toArray()]; let K = null, fuera = false, mira = 0; const t = () => (K ? K.t() : 0), m = { v: 0 };
  await c.rueda(async () => {
    g.musica = 'nada'; await g.ui.fade(true, '', 0.7); g.ui.cierra?.(true);
    // se sientan uno al lado del otro, girados a medias: ella mira al local vacío hasta que le mira a él
    const canta = () => { const u = t(); m.v = damp(m.v, mira, 2.2, g.dtf || 0.016); const s = Math.sin(u * 0.5); return { boca: K ? boca(u) : 0, ojos: K && entre(u) ? 2 : null, bow: 0.05 + 0.025 * Math.sin(u * 0.7), look: [0.3 * (1 - m.v) - 0.5 * m.v + 0.08 * Math.sin(u * 0.33) * (1 - m.v), 0.06 - 0.06 * m.v + 0.04 * Math.sin(u * 0.45)], arms: [-0.55 - 0.05 * s, 0.1, -0.75 - 0.08 * s, 0, -0.55 + 0.03 * s, 0.1, -0.75 + 0.04 * s, 0, 0.35, 0.3] }; };
    const pon = () => { g.sala = 'bar'; g.int.mete('bar'); P.oculto = 0; P.pos.set(...q(-2.3, 0, -0.7)); P.yaw = P.p.yaw = PI / 2 - 0.55; P.speed = 0; c.pone({ rox: { ...c.enSala('bar', { x: -1.2, z: -0.7, yaw: -PI / 2 + 0.75 }), sit: 1, pose: canta } }); };
    pon(); g.pposa = () => ({ sit: 1, look: [0.42, 0.02 + 0.015 * Math.sin(g.time)] }); F.color.set('#ffcf94'); F.distance = 7; F.decay = 1.2; F.position.set(...q(-1.6, 2.7, 0.5)); c.cada = () => { F.intensity = g.sala === 'bar' ? 4.2 : 0; };
    c.corta((u) => [...q(-4.6 + u * 0.07, 1.9, 3.3 - u * 0.05), ...q(-1.4, 1.05, -0.9)]); if (g.auto) return void (await g.ui.fade(false, '', 0.1));
    audio.calla(true); K = await audio.cancionLarga(URL_, DURA, 1.25); const L = g.ui.canto(VERSOS, t, () => K.para()), hasta = async (u) => { while (!K.acabo && t() < u) await new Promise((r) => setTimeout(r, 40)); }, corta = (f) => { if (!K.acabo) c.corta(f); };
    try {
      void g.ui.fade(false, '', 2); await hasta(9.3); // el local vacío y ellos dos al fondo
      corta((u) => [...q(-1.72 - u * 0.012, 1.42, 0.75), ...q(-1.2, 1.3, -0.72)]); await hasta(20); // ella
      corta((u) => [...q(-0.15 - u * 0.02, 1.45, 0.55), ...q(-2.25, 1.2, -0.72)]); await hasta(28.2); // él, escuchando
      if (!K.acabo) { await g.ui.fade(true, '', 0.3); fuera = true; P.oculto = 1; g.int.mete(null); g.sala = null; c.pone({}); c.corta((u) => [9 + u * 0.22, 5.2, 139, 21, 2.6, 178]); void g.ui.fade(false, '', 0.5); await hasta(32.2); await g.ui.fade(true, '', 0.3); fuera = false; pon(); if (!K.acabo) void g.ui.fade(false, '', 0.4); } // el pantalán, sin nadie
      corta((u) => [...q(-3.35 + u * 0.03, 1.5, 0.25), ...q(-1.3, 1.22, -0.72)]); await hasta(45.3); // por encima del hombro de él
      mira = 0.5; corta((u) => [...q(-1.55, 1.36 + u * 0.003, 0.5), ...q(-1.19, 1.32, -0.7)]); await hasta(60.6);
      corta((u) => [...q(-1.75 + Math.sin(u * 0.12) * 0.5, 1.5, 2.1 - u * 0.03), ...q(-1.75, 1.15, -0.75)]); await hasta(70.4); // los dos
      mira = 1; corta((u) => [...q(-1.98, 1.36, 0.28), ...q(-1.2, 1.31, -0.7)]); await hasta(80.6); // esto ya no lo canta
      corta((u) => [...q(-0.6, 1.38, 0.45), ...q(-2.28, 1.24, -0.72)]); await hasta(DURA - 2.2);
    } finally { L.quita(); K.para(); K = null; audio.calla(false); if (fuera) pon(); }
    await g.ui.fade(true, '', 0.6);
  }); F.intensity = 0; F.color.setHex(F0[0]); F.distance = F0[1]; F.decay = F0[2]; F.position.set(...F0.slice(3)); g.sala = 'bar'; g.int.mete('bar'); P.oculto = 0; P.pos.set(...q(-2.3, 0, 0.15)); P.yaw = P.p.yaw = P.md = PI / 2; g.vec.reset(); g.camara.corta(); await g.ui.fade(false, '', 0.5);
}
