// La Curva: al otro lado de la isla. Gasolinera con marquesina, comedor de carretera y conservera. Lo de fuera, lo de dentro y para qué sirve.
import { heightAt, clearGrass } from './terrain.js';
import { C, neon, letrero, antena } from './arquitectura.js';
import { mesa, silla, taburete } from './muebles.js';
import { FISHMAP } from './data.js';
import * as audio from './audio.js';

const PI = Math.PI, sfx = audio.sfx, CR = '#c9c7bb', N = { j: 0 }, ROJO = '#a93d2e', CREMA = '#e6dabb', NEGRO = '#26231f';

export function curva({ m, K, add, obs, entra, solid, lamp }) {
  const { edificio, farola, coche, cubos, banco } = K, y = heightAt(-10, -99);
  // ---------- el comedor ----------
  edificio(-2.5, -106.5, 0, { y, w: 13, d: 7, pl: 1, hp: 3.5, tx: 'tablas', c: CREMA, marco: ROJO, techo: 'plano', nv: 5, vw: 1.7, vh: 1.5, px: 0, pc: ROJO, luces: 1, lc: '#ffb070', extra: (m, T, F) => {
    for (const [h, c] of [[0.5, ROJO], [0.62, CR], [T - 0.3, ROJO]]) m.box(13.1, 0.09, 0.05, c, 0, h, F + 0.03, N); neon(m, 'LA CURVA', -2.9, T + 1.55, F - 0.4, 0.92, '#ff7a55'); neon(m, 'COMIDAS', 3.4, T + 1.2, F - 0.4, 0.5, '#58d8cc'); for (const x of [-4.1, -1.7, 2.4, 4.4]) m.box(0.08, 1.5, 0.08, C.hierro, x, T, F - 0.52, N);
    m.tube(0.34, 0.3, 1.1, '#8d8f8a', 4.6, T, -1.8, { n: 12 }); m.tube(0.44, 0.1, 0.22, '#7a7c78', 4.6, T + 1.18, -1.8, { n: 12 }); for (const a of [0, 2.1, 4.2]) m.box(0.03, 0.14, 0.03, C.hierro, 4.6 + Math.cos(a) * 0.3, T + 1.06, -1.8 + Math.sin(a) * 0.3, N); m.box(1.3, 0.8, 1, '#a9aaa2', -4, T, -1.9, N); antena(m, -5.6, T, -2.6, 2.2);
  } }); entra('fonda', -2.5, -102.4, 'La Curva', 0, { y });
  // ---------- la conservera ----------
  edificio(-19, -106, 0, { y, w: 9, d: 6, pl: 1, hp: 3.9, tx: 'ladrillo', c: '#7d8a86', marco: '#d8d2bf', techo: 'aguas', tc: '#6a5a4c', nv: 3, px: 1.5, pc: '#3b6a80', luces: 0.7, extra: (m, T, F) => {
    letrero(m, 'CONSERVAS MERROW', -1.4, T - 0.35, F + 0.05, 0.56, { bg: '#26404c', fg: CREMA, size: 54, caja: '#1d2c34' }); m.tube(0.42, 0.34, 5.4, '#8a5a48', -3.2, T - 0.6, -1.6, { n: 14 }); for (const h of [1.2, 3, 4.5]) m.tube(0.45 - h * 0.012, 0.45 - h * 0.012, 0.12, '#5f3d31', -3.2, T - 0.6 + h, -1.6, { n: 14 });
    for (let i = 0; i < 4; i++) { const a = -3.9 + i * 0.72; m.tube(0.28, 0.3, 0.42, '#7a5a40', a, 0, F + 0.55, { n: 12 }); m.tube(0.3, 0.28, 0.42, '#7a5a40', a, 0.42, F + 0.55, { n: 12 }); for (const h of [0.1, 0.42, 0.72]) m.tube(0.305, 0.305, 0.05, C.hierro, a, h, F + 0.55, { n: 12 }); m.tube(0.26, 0.26, 0.02, '#a98a5c', a, 0.83, F + 0.55, { n: 12 }); }
  } }); entra('conserva', -17.5, -102.4, 'Conservas Merrow', 0, { y }); solid(-21.8, -102.45, 1.45, 0.3, 0, y - 0.5, y + 0.85);
  // ---------- surtidores y marquesina ----------
  const P = [-2.5, -100.15], gy = (x, z) => heightAt(x, z); clearGrass(-10, -98.5, 15, 4, 0);
  m.at(P[0], gy(...P), P[1], 0, (m) => {
    m.box(6.8, 0.2, 0.86, '#a8a59a', 0, -0.06, 0, { canto: 0.05, j: 0 }); for (const s of [-1, 1]) { m.tube(0.43, 0.43, 0.2, '#a8a59a', s * 3.4, -0.06, 0, { n: 16 }); m.tube(0.14, 0.11, 4.1, CREMA, s * 2.9, 0.1, 0, { n: 12 }); m.tube(0.2, 0.2, 0.5, ROJO, s * 2.9, 0.13, 0, { n: 12 }); m.tube(0.11, 0.26, 0.34, CREMA, s * 2.9, 3.86, 0, { n: 12 }); }
    m.box(9.2, 0.34, 5.2, CREMA, 0, 4.18, 0.25, { canto: 0.1, j: 0 }); m.box(9.3, 0.12, 5.3, ROJO, 0, 4.27, 0.25, N); m.box(8.8, 0.04, 4.8, '#f4ecd6', 0, 4.15, 0.25, N); for (const a of [-2.2, 2.2]) m.box(0.3, 0.05, 2.4, '#fff3d0', a, 4.1, 0.9, { mat: 'luz', j: 0 }); letrero(m, 'GASOLINA', 0, 4.58, 2.95, 0.42, { bg: CREMA, fg: ROJO, size: 60 });
    for (const [x, c] of [[-1.1, ROJO], [1.1, '#3f6b60']]) m.at(x, 0.14, 0, 0, (m) => { // surtidor de los de bola
      m.box(0.66, 0.12, 0.5, NEGRO, 0, 0, 0, N); m.box(0.58, 1.2, 0.42, c, 0, 0.12, 0, { canto: 0.07, j: 0 }); m.tube(0.29, 0.29, 0.42, c, 0, 1.34, -0.21, { r: [PI / 2, 0, 0], n: 20 }); m.tube(0.24, 0.24, 0.45, CR, 0, 1.34, -0.225, { r: [PI / 2, 0, 0], n: 20 }); m.tube(0.2, 0.2, 0.47, '#f4ecd6', 0, 1.34, -0.235, { r: [PI / 2, 0, 0], n: 20 }); for (const q of [-1, 1]) { m.box(0.018, 0.16, 0.012, NEGRO, 0.03, 1.35, q * 0.238, { r: [0, 0, -0.5], j: 0 }); letrero(m, '3.07', 0, 1.05, q * 0.216, 0.14, { bg: '#1d2025', fg: '#f4d9a0', size: 44, ry: q < 0 ? PI : 0 }); }
      m.tube(0.05, 0.05, 0.1, CR, 0, 1.6, 0, { n: 8 }); m.sph(0.17, '#fff0c8', 0, 1.85, 0, { mat: 'luz', n: 14 }); // manguera
      let a = [0.3, 1.1, 0.06]; for (const b of [[0.42, 0.72, 0.1], [0.46, 0.36, 0.12], [0.4, 0.16, 0.12], [0.33, 0.3, 0.1], [0.32, 0.82, 0.08]]) { const d = b.map((v, i) => v - a[i]), L = Math.hypot(...d); m.at(...a, Math.atan2(d[0], d[2]), (m) => m.tube(0.022, 0.022, L + 0.01, NEGRO, 0, 0, 0, { n: 6 }), Math.acos(d[1] / L)); a = b; } m.box(0.05, 0.22, 0.06, CR, 0.325, 0.78, 0.08, { j: 0 });
    });
    m.tube(0.13, 0.15, 0.26, '#cfe0d4', 2.1, 0.14, 0, { n: 10 }); m.tube(0.1, 0.1, 0.05, ROJO, 2.1, 0.4, 0, { n: 10 }); m.box(0.06, 0.9, 0.06, '#6b5036', -2.1, 0.14, 0, N); m.box(0.62, 0.4, 0.04, '#e6dabb', -2.1, 0.86, 0.04, N); letrero(m, 'LE ESTOY VIENDO', -2.1, 1.04, 0.065, 0.1, { bg: CREMA, fg: NEGRO, size: 40 }); for (const s of [-1, 1]) { m.sph(0.06, '#ffffff', -2.1 + s * 0.12, 1.16, 0.062, { n: 8, s: [1.3, 0.8, 0.2] }); m.sph(0.028, NEGRO, -2.1 + s * 0.12 + 0.01, 1.16, 0.074, { n: 6, s: [1, 1, 0.3] }); }
  });
  const py = gy(...P); solid(P[0], P[1], 3.8, 0.43, 0, py - 0.4, py + 0.14); for (const a of [-2.9, 2.9]) solid(P[0] + a, P[1], 0.15, 0.15, 0, py, py + 4); for (const a of [-1.1, 1.1]) solid(P[0] + a, P[1], 0.34, 0.26, 0, py, py + 1.9, true); lamp(P[0] - 2.2, py + 3.7, P[1] + 0.9, '#fff0cf', 1.2); lamp(P[0] + 2.2, py + 3.7, P[1] + 0.9, '#fff0cf', 1.2);
  add('surtidor', 'surtidor', P[0], P[1] + 1, 'Echar gasolina', { r: 2.2, y: py });
  // ---------- el poste que se ve desde la carretera ----------
  m.at(8.6, gy(8.6, -98.6), -98.6, -0.5, (m) => { m.box(1.3, 0.5, 0.7, '#8f8b82', 0, -0.25, 0, N); for (const s of [-1, 1]) m.tube(0.09, 0.08, 6.6, CREMA, s * 0.42, 0.2, 0, { n: 10 }); m.tube(1.02, 1.02, 0.3, ROJO, 0, 5.7, -0.15, { r: [PI / 2, 0, 0], n: 32 }); m.tube(0.9, 0.9, 0.34, CREMA, 0, 5.7, -0.17, { r: [PI / 2, 0, 0], n: 32 }); for (const q of [0, PI]) m.at(0, 0, 0, q, (m) => { letrero(m, 'LA', 0, 6.34, 0.185, 0.3, { bg: CREMA, fg: ROJO, size: 60 }); letrero(m, 'CURVA', 0, 5.96, 0.185, 0.42, { bg: CREMA, fg: ROJO, size: 60 }); letrero(m, 'última antes del mar', 0, 5.44, 0.185, 0.16, { bg: CREMA, fg: NEGRO, size: 34 }); }); neon(m, 'ABIERTO', 0, 4.36, 0.1, 0.36, '#58d8cc'); }); solid(8.6, -98.6, 0.65, 0.35, -0.5, gy(8.6, -98.6) - 1, gy(8.6, -98.6) + 6);
  coche(-11.8, -105.6, 0.06, '#7c8a6a', { t: 'camioneta', extra: (m) => { for (let i = 0; i < 5; i++) m.tube(0.24, 0.26, 0.5, i % 2 ? '#7a5a40' : '#8a6a4a', -0.45 + (i % 2) * 0.62 + (i > 3 ? 0.2 : 0), 0.97, -2 + ((i / 2) | 0) * 0.56, { n: 10 }); } });
  farola(-26.4, -95.6); farola(-9.6, -101.6); cubos(5.2, -104.6, 0.1); banco(-7.2, -102.1, 0); obs('mirador', 6.6, -110.4, 'El borde del acantilado', { r: 2 }); obs('tarro', P[0] + 2.1, P[1] + 0.3, 'El tarro de la gasolina', { r: 1 });
}

// ---------- por dentro ----------
// kit: las ayudas de interiores.js (estante, ventana, letrero, colgante…)
export const salas = ({ ventana, colgante, letrero, estante, botellas, cuadro, caja, R }) => {
  const reserv = (m, x, z, ry) => m.at(x, 0, z, ry, (m) => { m.asiento(1.1, 0.47, -0.2, 0.1, 0, 0, 0); m.box(1.3, 0.34, 0.5, '#7c2f2a', 0, 0, 0.02, { canto: 0.03, j: 0 }); m.box(1.3, 0.14, 0.54, ROJO, 0, 0.33, 0.03, { canto: 0.06, j: 0 }); m.box(1.3, 0.72, 0.14, ROJO, 0, 0.42, -0.27, { canto: 0.06, j: 0 }); for (let i = 0; i < 5; i++) m.box(0.02, 0.5, 0.02, '#7c2f2a', -0.48 + i * 0.24, 0.52, -0.195, N); m.tube(0.03, 0.03, 1.32, CR, -0.66, 1.15, -0.27, { r: [0, 0, -PI / 2], n: 8 }); });
  const X = [-4.6, -1.5, 3.9];
  return {
    fonda: { n: 'La Curva', w: 12.6, d: 6.8, h: 3.2, piso: ['damero', '#b7b2a2'], muro: ['tablas', '#a9bdb2'], zoc: '#8f3f2f', sol: ['#fff0d0', 1.6], cielo: ['#d0c8b8', '#5a4a40', 1.2], luces: [[-3.4, 2.4, -0.8, '#ffe0a8', 1], [1, 2.4, -0.8, '#ffe0a8', 1], [5.4, 1.5, -2.2, '#ff9f7a', 1]],
      pon: (m) => {
        // barra curva con canto cromado
        m.box(6.2, 0.98, 0.56, ROJO, -2.6, 0, -1.4, N); m.tube(0.28, 0.28, 0.98, ROJO, 0.5, 0, -1.4, { n: 18 }); for (let i = 0; i < 12; i++) m.box(0.03, 0.8, 0.02, CREMA, -5.5 + i * 0.52, 0.1, -1.115, N); m.box(6.3, 0.06, 0.8, CREMA, -2.6, 0.98, -1.36, { j: 0 }); m.tube(0.4, 0.4, 0.06, CREMA, 0.55, 0.98, -1.36, { n: 22 }); m.box(6.3, 0.05, 0.03, CR, -2.6, 0.985, -0.955, N); m.tube(0.41, 0.41, 0.035, CR, 0.55, 0.99, -1.36, { n: 22 }); m.tube(0.025, 0.025, 6, CR, -5.6, 0.18, -1.02, { r: [0, 0, -PI / 2], n: 8 });
        for (let i = 0; i < 5; i++) taburete(m, -5 + i * 1.15, -0.45, ROJO);
        // campana de tartas, timbre, libreta, servilleteros
        m.tube(0.2, 0.2, 0.03, CR, -0.9, 1.04, -1.4, { n: 18 }); m.tube(0.16, 0.14, 0.07, '#c98a4a', -0.9, 1.07, -1.4, { n: 16 }); m.sph(0.19, '#dfeae4', -0.9, 1.1, -1.4, { n: 16, s: [1, 0.9, 1], mat: 'cristal' }); m.sph(0.02, CR, -0.9, 1.29, -1.4, { n: 6 }); m.tube(0.055, 0.05, 0.02, NEGRO, 0.3, 1.04, -1.2, { n: 12 }); m.sph(0.05, '#d9b04a', 0.3, 1.06, -1.2, { n: 12, s: [1, 0.75, 1] }); m.box(0.24, 0.025, 0.32, '#2d5558', -5.3, 1.04, -1.3, { r: [0, 0.2, 0], j: 0 }); m.box(0.22, 0.01, 0.3, '#f4ecd6', -5.3, 1.065, -1.3, { r: [0, 0.2, 0], j: 0 }); for (const x of [-3.4, -2]) { m.box(0.1, 0.13, 0.09, CR, x, 1.04, -1.5, N); m.tube(0.03, 0.025, 0.13, ROJO, x + 0.14, 1.04, -1.5, { n: 8 }); m.tube(0.03, 0.025, 0.13, '#d9b04a', x + 0.22, 1.04, -1.5, { n: 8 }); }
        // fondo: cafeteras, ventanilla a la cocina, pizarra
        m.box(6.4, 0.9, 0.5, '#a9aaa2', -2.6, 0, -3.1, N); m.box(6.5, 0.05, 0.54, CR, -2.6, 0.9, -3.08, N); for (const x of [-5.1, -4.5]) { m.tube(0.18, 0.18, 0.42, CR, x, 0.95, -3.1, { n: 16 }); m.tube(0.19, 0.06, 0.1, CR, x, 1.37, -3.1, { n: 16 }); m.tube(0.02, 0.02, 0.1, NEGRO, x, 1.02, -2.94, { r: [PI / 2, 0, 0], n: 6 }); } m.box(2.3, 1, 0.06, '#1d1a18', -2.3, 1.2, -3.36, N); m.box(2.3, 0.94, 0.02, '#e0a060', -2.3, 1.23, -3.325, { mat: 'glow', j: 0 }); for (const s of [-1, 1]) m.box(0.1, 1.16, 0.12, CR, -2.3 + s * 1.2, 1.12, -3.32, N); m.box(2.5, 0.1, 0.12, CR, -2.3, 2.2, -3.32, N); m.box(2.5, 0.05, 0.3, CR, -2.3, 1.12, -3.24, N); for (let i = 0; i < 4; i++) { m.box(0.1, 0.13, 0.006, CREMA, -3.1 + i * 0.5, 1.98, -3.26, { r: [0, 0, (i % 3) * 0.06 - 0.05], j: 0 }); } for (const x of [-2.9, -1.9]) { m.tube(0.13, 0.15, 0.025, '#efe6cf', x, 1.17, -3.22, { n: 14 }); } // la sombra de quien cocina: se ve, pero nunca entera
        m.sph(0.15, '#8a5a34', -2, 1.84, -3.315, { n: 12, s: [1, 1.1, 0.06] }); m.box(0.5, 0.42, 0.01, '#8a5a34', -2, 1.24, -3.312, { canto: 0, j: 0 });
        m.box(1.5, 0.95, 0.04, '#2b3a36', 1.4, 1.35, -3.36, N); for (const s of [-1, 1]) m.box(0.06, 1.05, 0.06, '#7c5a3c', 1.4 + s * 0.76, 1.3, -3.34, N); for (const h of [1.3, 2.3]) m.box(1.58, 0.06, 0.06, '#7c5a3c', 1.4, h, -3.34, N); letrero(m, 'HOY: LO QUE HAY', 1.4, 2.16, -3.33, 0.17, { bg: '#2b3a36', fg: CREMA, size: 44 }); for (let i = 0; i < 4; i++) m.box(0.5 + (i % 2) * 0.34, 0.03, 0.006, '#cfd6cf', 1.16 + (i % 2) * 0.1, 1.86 - i * 0.13, -3.335, N);
        // reservados junto a las ventanas y máquina de discos
        for (const s of [-1, 1]) reserv(m, 3.95 + s * 1.02, -2.2, -s * PI / 2); mesa(m, 3.95, -2.2, 0.72, 1.1, CREMA); for (const s of [-1, 1]) m.tube(0.05, 0.04, 0.09, '#efe6cf', 3.95 + s * 0.18, 0.76, -2.2 + s * 0.2, { n: 10 }); cuadro(m, 3.95, 1.5, -3.32, 1, 0.66, 'mar3', { g: 0.06 }); mesa(m, 3.6, 1.1, 1, 0.8, CREMA); silla(m, 2.8, 1.1, PI / 2, '#8a8d8a', ROJO); silla(m, 4.4, 1.1, -PI / 2, '#8a8d8a', ROJO);
        m.at(5.85, 0, 0.2, -PI / 2, (m) => { m.box(0.86, 0.86, 0.5, '#7c3f2c', 0, 0, 0, { canto: 0.05, j: 0 }); m.tube(0.43, 0.43, 0.5, '#7c3f2c', 0, 0.9, -0.25, { r: [PI / 2, 0, 0], n: 22 }); m.tube(0.36, 0.36, 0.52, '#ffb35c', 0, 0.9, -0.24, { r: [PI / 2, 0, 0], n: 22, mat: 'luz' }); m.tube(0.3, 0.3, 0.53, '#3a2a24', 0, 0.9, -0.23, { r: [PI / 2, 0, 0], n: 22 }); m.tube(0.2, 0.2, 0.53, '#1a1a1c', 0, 0.94, -0.22, { r: [PI / 2, 0, 0], n: 20 }); m.tube(0.06, 0.06, 0.53, ROJO, 0, 0.94, -0.21, { r: [PI / 2, 0, 0], n: 10 }); for (let i = 0; i < 6; i++) m.box(0.06, 0.4, 0.02, CR, -0.25 + i * 0.1, 0.14, 0.255, N); });
        for (const x of [-4.2, -1.4, 3.9]) colgante(m, x, 2.5, -0.9, ROJO, 0.7); ventana(m, 1.8, 1.3, -6.24, 1, 0.9, PI / 2, { colinas: 1 });
      },
      cosas: [['fonda', 'timbre', 0.3, -0.3, 'Tocar el timbre'], ['encargo', 'libreta', -5.3, 0, 'La libreta de los encargos', { r: 1.1 }], ['obs', 'sinfonola', 5, 0.2, 'La máquina de discos', { r: 1.1 }]],
      cajas: [[-2.5, -1.38, 3.35, 0.4, 1.04], [-2.6, -3.1, 3.2, 0.27, 1.4], [3.95, -2.2, 1.4, 0.68, 0.9], [3.6, 1.1, 0.5, 0.4, 0.8], [2.8, 1.1, 0.25, 0.25, 0.5], [4.4, 1.1, 0.25, 0.25, 0.5], [5.85, 0.2, 0.28, 0.45, 1.3], ...[0, 1, 2, 3, 4].map((i) => [-5 + i * 1.15, -0.45, 0.21, 0.21, 0.76])],
      sitios: { tab1: [-5, -0.45, PI, 2], tab2: [-3.85, -0.45, PI, 2], tab3: [-2.7, -0.45, PI, 2], tab4: [-1.55, -0.45, PI, 2], mesa1: [2.8, 1.1, PI / 2, 1], mesa2: [4.4, 1.1, -PI / 2, 1], centro: [0.6, 1.2, PI] } },
    conserva: { n: 'Conservas Merrow', ent: -2.2, w: 8.6, d: 5.8, h: 3.6, piso: ['sillar', '#8a918e'], muro: ['ladrillo', '#9aa39e'], zoc: '#3b6a80', sol: ['#e6f0ee', 1.3], cielo: ['#b4c4c4', '#4a5452', 1.1], luces: [[-1.8, 2.5, -1, '#e8f4ee', 1.1], [2.4, 2.5, -1, '#e8f4ee', 1]],
      pon: (m) => {
        // la cinta, con latas
        m.box(4.8, 0.08, 0.66, '#3a3d40', -1.3, 0.84, -1.5, N); for (const s of [-1, 1]) { m.box(4.9, 0.14, 0.05, '#7d8a86', -1.3, 0.8, -1.5 + s * 0.35, N); m.tube(0.07, 0.07, 0.7, CR, -1.3 + s * 2.42, 0.86, -1.85, { r: [PI / 2, 0, 0], n: 12 }); } for (const x of [-3.4, -1.3, 0.8]) for (const s of [-1, 1]) m.tube(0.035, 0.035, 0.82, '#7d8a86', x, 0, -1.5 + s * 0.28, { n: 8 }); for (let i = 0; i < 11; i++) { const x = -3.4 + i * 0.4; m.tube(0.085, 0.085, 0.07, CR, x, 0.92, -1.5 + (i % 2) * 0.04, { n: 14 }); m.tube(0.08, 0.08, 0.006, i < 6 ? '#c0705a' : '#b9b7ab', x, 0.985, -1.5 + (i % 2) * 0.04, { n: 14 }); }
        m.box(0.7, 1.4, 0.9, '#4f6a63', 1.5, 0, -1.55, { canto: 0.06, j: 0 }); m.tube(0.24, 0.24, 0.16, '#3b4f4a', 1.5, 1.4, -1.55, { n: 18 }); m.tube(0.05, 0.05, 0.5, CR, 1.5, 1.5, -1.55, { n: 8 }); m.tube(0.1, 0.1, 0.03, '#f4ecd6', 1.5, 1.08, -1.095, { r: [PI / 2, 0, 0], n: 14 }); m.box(0.12, 0.07, 0.03, ROJO, 1.72, 1.06, -1.09, N);
        // báscula de mostrador
        mesa(m, 3.3, -2.2, 1.5, 0.8, '#8a7355'); m.box(0.5, 0.1, 0.36, '#3b6a80', 3.2, 0.76, -2.2, { canto: 0.03, j: 0 }); m.box(0.12, 0.3, 0.1, '#3b6a80', 3.2, 0.84, -2.32, N); m.tube(0.2, 0.2, 0.08, CREMA, 3.2, 1.26, -2.32, { r: [PI / 2, 0, 0], n: 22 }); m.box(0.012, 0.15, 0.01, ROJO, 3.2, 1.28, -2.23, { r: [0, 0, -0.6], j: 0 }); m.tube(0.19, 0.24, 0.05, CR, 3.2, 0.87, -2.1, { n: 18 });
        estante(m, -1.9, 0.4, -2.66, 4, 4, 0.5, (m, i, y) => { for (let k = 0; k < 18; k++) { if (R() < 0.12) continue; const x = -3.72 + k * 0.212, c = ['#c9a24a', ROJO, '#3b6a80'][(i + ((k / 6) | 0)) % 3]; for (let h = 0; h < 2 + (k % 2); h++) { m.tube(0.08, 0.08, 0.075, CR, x, y + h * 0.08, -2.66, { n: 10 }); m.tube(0.082, 0.082, 0.05, c, x, y + h * 0.08 + 0.012, -2.66, { n: 10 }); } } });
        for (const [x, z] of [[-3.7, 1.6], [-3.1, 2], [-3.75, 2.25]]) { m.tube(0.25, 0.27, 0.4, '#7a5a40', x, 0, z, { n: 12 }); m.tube(0.27, 0.25, 0.4, '#7a5a40', x, 0.4, z, { n: 12 }); for (const h of [0.1, 0.4, 0.68]) m.tube(0.275, 0.275, 0.04, '#4b4f52', x, h, z, { n: 12 }); } caja(m, 3.4, 0, 1.9, 0.8, 0.4, 0.6, '#8a7355', 0.2); caja(m, 3.35, 0.4, 1.9, 0.7, 0.36, 0.55, '#7a6548', -0.1); mesa(m, 0.4, 1.3, 1.1, 0.7, '#8a7355'); silla(m, -0.45, 1.3, PI / 2, '#6b5036', '#3b6a80');
        letrero(m, 'LÁVESE LAS MANOS', 2.9, 2.5, -2.86, 0.2, { bg: CREMA, fg: '#26404c', size: 44 }); for (const x of [-1.8, 2.2]) colgante(m, x, 2.7, -1.1, '#4f6a63', 0.9); ventana(m, 1.4, 1.2, -4.24, 1.2, 0.2, PI / 2, { colinas: 1 });
      },
      cosas: [['bascula', 'bascula', 3.2, -1.2, 'La báscula'], ['cinta', 'cinta', -1.3, -0.6, 'La cinta de las latas', { r: 1.3 }]],
      cajas: [[-1.3, -1.5, 2.5, 0.4, 1], [1.5, -1.55, 0.36, 0.46, 1.5], [3.3, -2.2, 0.76, 0.42, 0.9], [-1.9, -2.66, 2.05, 0.18, 2.6], [-3.5, 1.95, 0.6, 0.6, 0.85], [3.4, 1.9, 0.45, 0.35, 0.8], [0.4, 1.3, 0.56, 0.36, 0.8], [-0.45, 1.3, 0.25, 0.25, 0.5]],
      sitios: { mesa: [-0.45, 1.3, PI / 2, 1], cinta: [-1.8, -0.75, PI], centro: [1.9, 0.4, PI] } },
  };
};

// ---------- para qué sirve ----------
const PLATOS = { plato: ['El plato del día', 5, 46, 0.7], tortitas: ['Tortitas', 3, 26, 0.4], cafe: ['Café, todo el que quiera', 1, 10, 0.25] };
const SALE = ['Dentro dijeron «¡va!». Por la ventanilla salió una mano mojada, dejó el plato y se volvió a meter.', 'Toqué el timbre una vez. Alguien en la cocina tocó otro igual. Al rato salió el plato solo, empujado con un cucharón.', 'La mano que puso el plato llevaba un reloj de hombre parado. Me dijo «quema» y se cerró la ventanilla.', 'Pregunté si había alguien. «Según para qué», dijeron desde la cocina. Para comer sí había.'];
const DEJA = ['Comí mirando la carretera. Pasaron dos coches. El segundo era el primero, de vuelta.', 'Rebañé con pan. En el fondo del plato había pintada una curva con una flecha.', 'Dejé el dinero debajo del salero. Al ponerme la chaqueta ya no estaba.', 'Estaba tan bueno que me quedé un rato con el tenedor en la mano, sin nada que pinchar.'];
export async function fonda(g) {
  const S = g.S, P = g.player; sfx('campana'); if (g.hora.on) return; const v = await g.conversa(() => g.di('~', `~ ${SALE[S.day % SALE.length].split('. ')[0]}. Esperé con la carta en la mano. Tenía tres cosas.\n${Object.entries(PLATOS).map(([k, [n, p]]) => `? ${n} ($${p}) | ${k}`).join('\n')}\n? Nada, gracias | n`)); if (!v || v === 'n') return; const [, p, st, h] = PLATOS[v]; if (S.money < p) return g.piensa('~ Me di cuenta a tiempo de que no llevaba bastante. Dejé la carta donde estaba, un poco torcida.');
  g.dinero(-p); sfx('plato'); await g.ui.fade(true, '', 0.5); g.avanza(h); P.st = Math.min(g.maxSt(), P.st + st); await g.ui.lee([SALE[(S.day + 1) % SALE.length], DEJA[(S.day * 3 + v.length) % DEJA.length]]); await g.ui.fade(false, '', 0.5);
}
// la conservera paga un tercio más que Benny
export async function bascula(g) {
  const S = g.S, K = Object.keys(S.inv).filter((k) => FISHMAP[k] && S.inv[k]), tot = Math.round(K.reduce((a, k) => a + g.precio(k) * S.inv[k], 0) * 1.35 * 20) / 20; if (!K.length) return g.piensa('~ La mujer de la báscula llevaba guantes hasta el codo. «Aquí se viene con pescado», dijo. «Sin pescado se viene a la cinta.»');
  if (await g.cosas.si(`~ La mujer de la báscula puso la mano plana en el aire hasta que la aguja obedeció. «$${tot.toFixed(2)}. En el puerto te darían menos y encima te contarían algo.»`, 'Venderlo todo', 'Quedármelo')) { for (const k of K) g.take(k, S.inv[k]); g.dinero(tot); g.trama.toca('vende', 'lonja'); }
}
const TURNO = ['Me pusieron entre dos mujeres que no se hablaban. Por encima de mí se pasaban las latas y las miradas.', 'Cada lata llevaba tres sardinas. Una salió con cuatro. La encargada la apartó «para quien la necesite».', 'A la hora y media sonó un timbre y todas dejaron las manos quietas en el aire. Luego volvió a sonar.'];
export async function cinta(g) {
  const S = g.S; if (S.flags.cinta === S.day) return g.piensa('~ Ya había hecho mi turno. Seguía notando la cinta moverse cuando miraba al suelo.'); if (S.hour > 17.5) return g.piensa('~ Estaban fregando la cinta. Al día siguiente habría otro turno.'); if (!g.cosas.puede(14)) return; if (!(await g.cosas.si('~ En la cinta faltaba alguien. Lo supe porque había un hueco, y un delantal colgado enfrente del hueco.', 'Hacer un turno (3 horas, cansa 14, $9)', 'Hoy no'))) return;
  await g.cosas.trabajo('trabaja', 14, 3, 'clac'); S.flags.cinta = S.day; await g.ui.fade(true, '', 0.5); g.avanza(3); await g.ui.lee([TURNO[S.day % TURNO.length]]); await g.ui.fade(false, '', 0.5); g.dinero(9);
}
