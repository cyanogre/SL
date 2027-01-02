// El coche por dentro: la carrocería hueca entre el salpicadero y la bandeja de atrás, con asientos, puertas forradas, volante y relojes. Sólo lo llevan los coches en los que se sube Leo.
import * as THREE from '../vendor/three.module.min.js';
const PI = Math.PI, N = { j: 0 }, CR = '#c9c7bb', NEG = '#1c1e22', A0 = -1.36, A1 = 0.82, ang = Math.acos((A0 + 1.42) / 0.44), yA = 0.34 + Math.sin(ang) * 0.44;
// la misma silueta de bajos, cortada en tres: morro, maletero y costados
const morro = (s) => { s.moveTo(A1, 0.33); s.lineTo(A1, 0.93); s.lineTo(0.9, 0.93); s.quadraticCurveTo(1.6, 0.92, 2.08, 0.84); s.quadraticCurveTo(2.27, 0.8, 2.28, 0.68); s.lineTo(2.27, 0.42); s.quadraticCurveTo(2.25, 0.34, 2.16, 0.33); s.lineTo(1.86, 0.33); s.absarc(1.42, 0.34, 0.44, 0, PI, false); s.lineTo(A1, 0.33); };
const cola = (s) => { s.moveTo(-2.24, 0.4); s.lineTo(-2.27, 0.78); s.quadraticCurveTo(-2.27, 0.89, -2.12, 0.9); s.lineTo(-1.5, 0.93); s.lineTo(A0, 0.93); s.lineTo(A0, yA); s.absarc(-1.42, 0.34, 0.44, ang, PI, false); s.lineTo(-2.16, 0.33); s.quadraticCurveTo(-2.23, 0.34, -2.24, 0.4); };
const costado = (s) => { s.moveTo(A0, yA); s.absarc(-1.42, 0.34, 0.44, ang, 0, true); s.lineTo(A1, 0.33); s.lineTo(A1, 0.93); s.lineTo(A0, 0.93); s.lineTo(A0, yA); };
export function hueca(m, c, perfil) {
  m.add(perfil('morro', morro, 1.84, 0.07), c, 0, 0, 0, N); m.add(perfil('cola', cola, 1.84, 0.07), c, 0, 0, 0, N); for (const s of [-1, 1]) m.add(perfil('costado', costado, 0.16, 0.07), c, s * 0.84, 0, 0, N);
  m.box(1.3, 0.3, 1.3, NEG, 0, 0.26, 1.42, N); m.box(1.3, 0.3, 0.8, NEG, 0, 0.26, -1.82, N); m.box(1.56, 0.08, 2.3, '#26221f', 0, 0.26, -0.28, N);
}
const blando = (r) => ({ j: 0, canto: r });
// o: {tap: tapicería, tap2: vivo, puerta: forro, taxi}
export function dentro(m, o = {}) {
  const T = o.tap || '#6d3b2c', T2 = o.tap2 || '#854b37', P = o.puerta || '#5a4030', S = o.salpi || '#3a3230';
  m.box(1.5, 0.02, 2.1, '#4a4038', 0, 0.34, -0.28, N); m.box(0.26, 0.13, 1.3, '#332c29', 0, 0.35, 0.1, blando(0.03)); // moqueta y túnel
  for (const s of [0.36, -0.36]) { // butacas: banqueta, respaldo con tres canales y reposacabezas
    m.box(0.56, 0.17, 0.56, T, s, 0.36, -0.25, blando(0.05)); for (const q of [-1, 0, 1]) m.box(0.145, 0.03, 0.44, T2, s + q * 0.155, 0.515, -0.24, blando(0.014));
    m.at(s, 0.46, -0.5, 0, (m) => { m.box(0.56, 0.7, 0.13, T, 0, 0, 0, blando(0.05)); for (const q of [-1, 0, 1]) m.box(0.145, 0.54, 0.03, T2, q * 0.155, 0.1, 0.062, blando(0.014)); for (const q of [-1, 1]) m.tube(0.008, 0.008, 0.08, CR, q * 0.07, 0.69, 0, { n: 6 }); m.box(0.28, 0.14, 0.09, T, 0, 0.75, 0, blando(0.04)); }, -0.12);
  }
  m.box(1.44, 0.2, 0.48, T, 0, 0.36, -1.03, blando(0.05)); m.at(0, 0.5, -1.27, 0, (m) => { m.box(1.44, 0.5, 0.1, T, 0, 0, 0, blando(0.04)); for (let i = -3; i <= 3; i++) m.box(0.17, 0.38, 0.02, T2, i * 0.195, 0.07, 0.052, blando(0.01)); }, -0.1);
  for (const s of [-1, 1]) { // puertas por dentro
    const x = s * 0.752; for (const [z, L] of [[0.24, 1.06], [-0.84, 0.94]]) { m.box(0.024, 0.48, L, P, x, 0.4, z, N); m.box(0.014, 0.13, L - 0.1, T2, x - s * 0.014, 0.7, z, N); m.box(0.016, 0.014, L - 0.06, CR, x - s * 0.014, 0.85, z, N); m.box(0.065, 0.045, 0.34, T, x - s * 0.04, 0.64, z - 0.08, blando(0.015)); m.tube(0.022, 0.022, 0.02, CR, x - s * 0.014, 0.57, z + 0.2, { r: [0, 0, s * PI / 2], n: 10 }); m.box(0.012, 0.012, 0.1, CR, x - s * 0.034, 0.564, z + 0.24, N); m.sph(0.014, NEG, x - s * 0.045, 0.57, z + 0.285, { n: 8 }); m.box(0.016, 0.02, 0.08, CR, x - s * 0.016, 0.79, z + 0.3, N); }
  }
  // salpicadero: el tablero acolchado, la guantera, la radio y los relojes detrás del volante
  m.box(1.52, 0.11, 0.38, S, 0, 0.858, 0.62, blando(0.035)); m.box(1.5, 0.27, 0.24, P, 0, 0.6, 0.67, blando(0.02)); m.box(1.48, 0.014, 0.01, CR, 0, 0.845, 0.545, N);
  m.box(0.42, 0.15, 0.012, T2, -0.45, 0.66, 0.546, N); m.box(0.05, 0.018, 0.016, CR, -0.45, 0.775, 0.54, N); // guantera
  m.box(0.24, 0.1, 0.014, NEG, -0.05, 0.72, 0.546, N); m.box(0.15, 0.03, 0.008, '#ffcf7a', -0.05, 0.765, 0.538, { j: 0, mat: 'glow' }); for (const q of [-1, 1]) m.tube(0.017, 0.015, 0.02, CR, -0.05 + q * 0.095, 0.755, 0.545, { r: [-PI / 2, 0, 0], n: 10 }); for (let i = 0; i < 5; i++) m.box(0.022, 0.016, 0.01, '#d8d2c0', -0.11 + i * 0.03, 0.732, 0.538, N);
  m.box(0.42, 0.07, 0.16, S, 0.36, 0.95, 0.59, blando(0.03)); for (const [q, r] of [[-0.11, 0.05], [0.02, 0.05], [0.125, 0.032]]) { m.tube(r + 0.006, r + 0.006, 0.012, CR, 0.36 + q, 0.91, 0.508, { r: [-PI / 2, 0, 0], n: 16 }); m.tube(r, r, 0.014, '#f0dfae', 0.36 + q, 0.91, 0.507, { r: [-PI / 2, 0, 0], n: 16, mat: 'glow' }); m.box(0.005, r * 0.8, 0.004, '#a93d2e', 0.36 + q, 0.91, 0.49, { r: [0, 0, 0.7 - q * 4], j: 0 }); }
  // volante con radios, buje y palanca
  m.at(0.36, 1.08, 0.36, 0, (m) => { m.add(new THREE.TorusGeometry(0.17, 0.015, 8, 28), NEG, 0, 0, 0, N); m.add(new THREE.TorusGeometry(0.1, 0.005, 6, 20), CR, 0, 0, 0.006, N); m.tube(0.045, 0.038, 0.035, NEG, 0, 0, 0.02, { r: [-PI / 2, 0, 0], n: 14 }); m.tube(0.02, 0.02, 0.04, CR, 0, 0, 0.018, { r: [-PI / 2, 0, 0], n: 12 }); for (const a of [0, PI, -PI / 2]) m.box(0.15, 0.026, 0.01, '#8d8f8a', Math.cos(a) * 0.092, Math.sin(a) * 0.092 - 0.013 * (Math.abs(Math.cos(a))), 0.004, { j: 0, r: [0, 0, a] }); m.tube(0.03, 0.036, 0.26, S, 0, 0, 0.02, { r: [PI / 2, 0, 0], n: 12 }); m.tube(0.007, 0.007, 0.17, CR, -0.02, -0.02, 0.06, { r: [0, 0, 1.15], n: 6 }); m.sph(0.016, NEG, -0.18, 0.05, 0.06, { n: 8 }); }, 0.5);
  for (const s of [-1, 1]) m.at(s * 0.9, 0.975, 0.68, s * -0.12, (m) => { m.box(0.03, 0.05, 0.03, CR, 0, 0, 0, N); m.box(0.15, 0.09, 0.05, CR, s * 0.035, 0.045, 0, blando(0.02)); m.box(0.12, 0.062, 0.006, '#9fb4bd', s * 0.035, 0.059, -0.026, N); });
  // techo forrado, viseras y retrovisor
  m.box(1.24, 0.012, 1.1, '#cdbf9f', 0, 1.43, -0.38, N); for (const s of [-1, 1]) m.box(0.44, 0.014, 0.13, '#bfae8a', s * 0.3, 1.41, 0.13, { j: 0, r: [0.14, 0, 0] }); m.tube(0.006, 0.006, 0.05, CR, 0, 1.4, 0.28, { n: 6 }); m.box(0.22, 0.055, 0.02, NEG, 0, 1.36, 0.285, blando(0.008)); m.box(0.2, 0.04, 0.004, '#a9bcc4', 0, 1.368, 0.274, N);
  if (o.taxi) taxi(m);
}
export function oveja(m) { const L = '#efe8d6', K = '#3a3230'; for (const s of [-1, 1]) for (const q of [-1, 1]) m.tube(0.011, 0.01, 0.045, K, s * 0.026, 0, q * 0.034, { n: 7 }); m.sph(0.052, L, 0, 0.078, 0, { n: 12, s: [0.95, 0.85, 1.25] }); for (let i = 0; i < 16; i++) { const a = i * 2.4, h = 1 - (i + 0.5) / 9.5, r = Math.sqrt(Math.max(0, 1 - h * h)); m.sph(0.023, i % 3 ? L : '#e2d8c0', Math.cos(a) * r * 0.045, 0.08 + h * 0.04, Math.sin(a) * r * 0.058, { n: 7 }); } m.sph(0.03, K, 0, 0.115, 0.076, { n: 10, s: [0.82, 0.95, 1.15] }); for (const s of [-1, 1]) { m.sph(0.014, K, s * 0.033, 0.122, 0.066, { n: 7, s: [1.5, 0.55, 0.8] }); m.sph(0.0068, '#fff8e8', s * 0.013, 0.123, 0.102, { n: 7 }); m.sph(0.0035, '#111', s * 0.013, 0.1235, 0.108, { n: 6 }); } for (const [x, y, z] of [[0, 0.143, 0.068], [-0.015, 0.138, 0.06], [0.015, 0.138, 0.06]]) m.sph(0.016, L, x, y, z, { n: 7 }); m.box(0.05, 0.01, 0.02, '#a93d2e', 0, 0.088, 0.062, { j: 0, r: [0.5, 0, 0] }); }
function taxi(m) {
  // la oveja, encima del salpicadero
  m.at(0.11, 0.968, 0.66, 0.35, oveja);
  // el taxímetro, con su bandera
  m.box(0.13, 0.1, 0.09, '#4a4f50', 0.63, 0.965, 0.62, blando(0.012)); m.box(0.1, 0.034, 0.006, '#ffe2a0', 0.63, 1.005, 0.573, { j: 0, mat: 'glow' }); for (let i = 0; i < 3; i++) m.box(0.003, 0.034, 0.004, NEG, 0.605 + i * 0.025, 1.005, 0.569, N); m.box(0.012, 0.05, 0.012, CR, 0.665, 1.06, 0.62, N); m.box(0.05, 0.03, 0.008, '#a93d2e', 0.64, 1.09, 0.62, N);
  // el letrero del techo, con sus letras
  m.box(0.6, 0.03, 0.22, '#26282c', 0, 1.53, -0.1, N); m.box(0.56, 0.17, 0.17, '#f3ead2', 0, 1.56, -0.1, { j: 0, mat: 'glow', canto: 0.02 }); const TRAZO = [[[-0.5, 1, 0.5, 1], [0, 1, 0, 0]], [[-0.5, 0, 0, 1], [0.5, 0, 0, 1], [-0.3, 0.36, 0.3, 0.36]], [[-0.5, 0, 0.5, 1], [-0.5, 1, 0.5, 0]], [[0, 0, 0, 1]]], DON = [-0.175, -0.05, 0.075, 0.175];
  for (const r of [0, 1]) m.at(0, 1.595, -0.1, r * PI, (m) => TRAZO.forEach((L, i) => L.forEach(([a, b, c, d]) => { const x0 = DON[i] + a * 0.085, x1 = DON[i] + c * 0.085, y0 = b * 0.1, y1 = d * 0.1; m.at((x0 + x1) / 2, (y0 + y1) / 2, 0.088, 0, (m) => m.box(Math.hypot(x1 - x0, y1 - y0) + 0.014, 0.02, 0.01, '#1d1f22', 0, -0.01, 0, N), 0, Math.atan2(y1 - y0, x1 - x0)); })));
}
// lo que le quedó del accidente: dos tiritas en el morro y una rama de hortensia en la calandra
export function tiritas(m) { m.at(-0.42, 0.975, 1.35, 0.35, (m) => { for (const r of [0.75, -0.75]) { m.box(0.36, 0.006, 0.085, '#e3b48c', 0, r > 0 ? 0 : 0.006, 0, { j: 0, r: [0, r, 0] }); m.box(0.1, 0.004, 0.07, '#f0d2b0', 0, r > 0 ? 0.006 : 0.012, 0, { j: 0, r: [0, r, 0] }); } }, 0.045); m.at(0.3, 0.6, 2.33, 0.3, (m) => { m.tube(0.008, 0.006, 0.26, '#5a4a30', 0, 0, 0, { n: 6, r: [0.3, 0, -0.5] }); for (const [x, y, z, r] of [[0.06, 0.1, 0.03, 0.5], [0.02, 0.15, 0.05, -0.8]]) m.sph(0.05, '#5f7a44', x, y, z, { n: 7, s: [1.3, 0.25, 0.8], r: [0.5, 0, r] }); for (let i = 0; i < 14; i++) { const a = i * 2.4, k = Math.sqrt(i / 14); m.sph(0.022, i % 3 ? '#8fa3cf' : '#b3a0d0', 0.13 + Math.cos(a) * k * 0.055, 0.22 + Math.sin(a) * k * 0.055, 0.07 + (1 - k * k) * 0.03, { n: 6 }); } }); }
