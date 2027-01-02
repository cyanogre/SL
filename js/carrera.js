// La carrera de Eddie: del taxi parado en la plaza al barranco de La Curva, por la carretera de verdad. Se calcula una vez (muelles, derrapes, botes) y
// luego todo es una tabla: a cada segundo de la canción le toca un sitio, una inclinación y unas ruedas.
import * as THREE from '../vendor/three.module.min.js';
import { heightAt } from './terrain.js';
import { clamp, lerp } from './util.js';
import { cuenta } from './partitura.js';

const PI = Math.PI, sin = Math.sin, cos = Math.cos, V = (x, y, z) => new THREE.Vector3(x, y, z), su = (u) => ((u = clamp(u)), u * u * (3 - 2 * u)), giro = (a, b) => Math.atan2(sin(b - a), cos(b - a)), bulto = (T, a, w) => Math.exp(-(((T - a) / w) ** 2));
export const SALE = 8, BORDE = 50.294, LUNA = 56.95; // arranca; se acaba la tierra; pasa por delante de la luna
const RAMPA = [97.55, -25.4]; // el labio de los tablones, delante del camino anegado
// por dónde pasa: [x, z, a qué segundo]
const VIA = [[33.2, 117.2, SALE], [37, 117.2], [41, 116.4], [43.1, 113.8], [41.2, 111.2], [36.5, 110.9, 10.75], [28, 111.7], [10, 112], [-3, 111], [-20, 109.5], [-40, 107.3], [-60, 106.6], [-72, 108, 17.35], [-80, 109.2], [-87, 110.6], [-90, 113.4], [-87, 116], [-81, 114.8], [-74, 110.8, 20.5], [-60, 107.2], [-40, 107.8], [-20, 110], [0, 112], [20, 112.6], [33, 112.5, 27.3], [50, 111.6], [65, 111], [78, 109.2], [89, 105], [98, 98], [103.5, 89], [105.4, 78], [103.9, 67], [98.3, 57], [92.6, 46], [90.3, 34], [89.8, 20, 38.1], [94, 7], [97.8, -6], [98.5, -17], [...RAMPA, 41.75], [96.6, -35], [91.8, -43.8], [83, -51.7], [74, -61], [66, -69.6], [57, -72.3], [50.5, -75], [46.5, -81], [43.5, -88], [37, -95], [29, -98.3], [21, -97, 48.2], [14.6, -99.6], [10.8, -105.5], [5, -112.4], [-3, -119.8, BORDE]];
// y por el aire: [segundo, x, y, z, morro (positivo, abajo), vuelco]
const AIRE = [[BORDE], [51.0, -10.5, 1.2, -128.5, 0.1, 0.1], [51.75, -17, -5.2, -136.5, 0.72, -0.12], [52.45, -22.5, -15.5, -143, 1.12, 0.1], [53.06, -28, -24.6, -151, 0.42, 0], [53.6, -36, -25.3, -161, -0.06, -0.04], [54.45, -52, -22, -173, -0.24, -0.3], [55.4, -76, -11, -170, -0.42, -0.42], [56.3, -90, 2, -150, -0.4, -0.3], [57.2, -88, 15, -126, -0.36, -0.1]];
const N = 120, T0 = 6.9;

export function calcula(pos0, yaw0) {
  // el trazado, medido paso a paso, y a qué altura de él va en cada segundo (sin saltos de velocidad)
  const K = new THREE.CatmullRomCurve3(VIA.map(([x, z]) => V(x, 0, z)), false, 'centripetal'), M = 9000, P = [], S = [0]; for (let i = 0; i <= M; i++) { const p = K.getPoint(i / M); P.push([p.x, p.z]); if (i) S.push(S[i - 1] + Math.hypot(p.x - P[i - 1][0], p.z - P[i - 1][1])); }
  const H = []; VIA.forEach((v, i) => { if (v[2] != null) H.push([v[2], S[Math.round((i / (VIA.length - 1)) * M)]]); }); const n = H.length, d = [], m = []; for (let i = 0; i < n - 1; i++) d.push((H[i + 1][1] - H[i][1]) / (H[i + 1][0] - H[i][0])); for (let i = 0; i < n; i++) m.push(i === 0 ? 0 : i === n - 1 ? 16.5 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i])); m[1] = 11; m[2] = 11.5; m[3] = 11;
  const sDe = (T) => { if (T <= SALE) return 0; let i = 0; while (i < n - 2 && H[i + 1][0] <= T) i++; const h = H[i + 1][0] - H[i][0], u = clamp((T - H[i][0]) / h), a = u * u * (3 - 2 * u); return H[i][1] * (1 - a) + H[i + 1][1] * a + h * (m[i] * u * (1 - u) ** 2 - m[i + 1] * u * u * (1 - u)); };
  let j = 0; const punto = (s) => { s = clamp(s, 0, S[M]); while (j > 0 && S[j] > s) j--; while (j < M - 1 && S[j + 1] < s) j++; const u = (s - S[j]) / (S[j + 1] - S[j] || 1); return [lerp(P[j][0], P[j + 1][0], u), lerp(P[j][1], P[j + 1][1], u)]; };
  const rs = sDe(41.75), suelo = (x, z, s) => { const r = s - rs + 3.2; return heightAt(x, z) + (r > 0 && r < 3.3 ? 0.62 * Math.min(1, r / 3.2) : 0); };
  // los bandazos: uno por compás, a tiempo; más grandes cuando suelta el volante, y dos volantazos con motivo
  const lado = (T) => 0.62 * sin((PI * cuenta(T)) / 2) * su((T - 11.3) / 1.5) * (1 - 0.8 * bulto(T, 19.2, 1.7)) * (1 + 0.95 * bulto(T, 32.4, 1.4)) * (1 - 0.85 * bulto(T, 41.9, 1.3)) * (1 - su((T - 47.2) / 0.8)) - 1.5 * bulto(T, 23.2, 0.55) + 1.35 * bulto(T, 24.35, 0.6);
  const sitio = (T) => { const s = sDe(T), a = punto(s - 0.4), b = punto(s + 0.4), L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, w = lado(T), p = punto(s); return [p[0] + ((b[1] - a[1]) / L) * w, p[1] - ((b[0] - a[0]) / L) * w, s]; };
  const F = [], h = 1 / N; let y = pos0.y, vy = 0, rz = 0, wz = 0, rx = 0, wx = 0, yw = yaw0, wy = 0, v0 = 0, rum0 = yaw0, ph = 0, gant = pos0.y, aire = 0;
  for (let i = 0, k = Math.round((BORDE - T0) * N); i <= k; i++) {
    const T = T0 + i * h, [x, z, s] = sitio(T), q = sitio(T + 0.03), o = sitio(T - 0.03), dx = q[0] - o[0], dz = q[1] - o[1], L = Math.hypot(dx, dz), v = L / 0.06, rum = L > 0.004 ? Math.atan2(dx, dz) : yaw0, cur = giro(rum0, rum) / h; rum0 = rum;
    const ax = (v - v0) / h, ay = clamp(v * cur, -16, 16); v0 = v; const sn = sin(yw), cs = cos(yw), G = [[0.8, 1.42], [-0.8, 1.42], [0.8, -1.42], [-0.8, -1.42]].map(([u, w]) => suelo(x + u * cs + w * sn, z - u * sn + w * cs, s + w));
    const gm = (G[0] + G[1] + G[2] + G[3]) / 4 + (T > SALE ? 0.014 * sin(s * 1.9) + 0.01 * sin(s * 3.7 + 1) : 0.005 * sin(T * 46)) * clamp(T - T0), gv = clamp((gm - gant) / h, -9, 9); gant = gm;
    // cae por su peso; cuando las ruedas tocan, empuja el muelle
    const hun = gm - y, f = hun > -0.1 ? 210 * (hun + 0.0467) + 13 * (gv - vy) : 0; aire = hun > -0.1 ? 0 : aire + h; vy += (Math.max(f, 0) - 9.8 - (hun < -0.1 ? 3 : 0)) * h; y += vy * h; if (y < gm - 0.13) { y = gm - 0.13; vy = Math.max(vy, gv); }
    const derr = clamp(cur * 0.16, -0.16, 0.16) + Math.sign(cur) * 0.75 * clamp((Math.abs(cur) - 0.95) / 1.2) + 0.34 * bulto(T, 48.95, 0.4), ty = rum + derr; wy += (150 * giro(yw, ty) - 15 * wy) * h; yw += (wy + cur * 0.0) * h;
    const prx = -Math.atan((G[0] + G[1] - G[2] - G[3]) / 5.68), prz = Math.atan((G[1 - 1] + G[2] - G[1] - G[3]) / 3.2), tx = (aire > 0.05 ? clamp(-vy * 0.045, -0.25, 0.2) : prx) - clamp(ax, -14, 12) * 0.0058, tz = (aire > 0.05 ? 0.1 : prz) + ay * 0.0125;
    wx += (130 * (tx - rx) - 8.5 * wx) * h; rx += wx * h; wz += (62 * (tz - rz) - 5.6 * wz) * h; rz += wz * h; ph += (v * h) / 0.35 * (T > 7.4 && T < 9 ? 1.6 : 1) + (T > 7.5 && T < 8.2 ? 30 * h : 0);
    F.push([x, y, z, yw, rx, clamp(rz, -0.2, 0.2), clamp(giro(yw, rum) + cur * 0.19, -0.6, 0.6), ph, ay, v, gm, aire, derr]);
  }
  // el vuelo enlaza con lo último que llevaba puesto
  const u = F.length - 1, a = F[u], b = F[u - 6], A = AIRE.map((q, i) => (i ? [q[0], [q[1], q[2] + 26.5, q[3], q[4], q[5]]] : [q[0], [a[0], a[1], a[2], a[4], a[5]]])), t0 = a.slice(0, 3).map((v, i) => ((v - b[i]) * N) / 6), D = A.map(([t, p], i) => (i === 0 ? [t0[0], 2.6, t0[2], 0, 0] : i === A.length - 1 ? p.map((v, k) => (v - A[i - 1][1][k]) / (t - A[i - 1][0])) : p.map((v, k) => (A[i + 1][1][k] - A[i - 1][1][k]) / (A[i + 1][0] - A[i - 1][0]))));
  const vuela = (T) => { let i = 0; while (i < A.length - 2 && A[i + 1][0] <= T) i++; const w = A[i + 1][0] - A[i][0], u = clamp((T - A[i][0]) / w), c = u * u * (3 - 2 * u), e = w * u * (1 - u) ** 2, f = -w * u * u * (1 - u); return A[i][1].map((v, k) => v * (1 - c) + A[i + 1][1][k] * c + D[i][k] * e + D[i + 1][k] * f); };
  const yaws = a[3], estado = (T) => { if (T <= BORDE) { const q = clamp((T - T0) * N, 0, F.length - 1.001), i = q | 0, w = q - i, A = F[i], B = F[i + 1]; return A.map((v, k) => lerp(v, B[k], w)); } const p = vuela(T), q = vuela(T + 0.06), o = vuela(Math.max(BORDE, T - 0.06)), r = Math.atan2(q[0] - o[0], q[2] - o[2]); return [p[0], p[1], p[2], yaws + giro(yaws, r) * su((T - BORDE) / 1.2), p[3], p[4], 0, a[7] + (T - BORDE) * 30, 0, 17, -99, T - BORDE, 0]; };
  return { estado, F, largo: S[M], rampa: [RAMPA[0], RAMPA[1]], sDe };
}

// los cacharros de la guantera: [sale, se deja, hueco en el salpicadero, cómo se hace]
export const CACHARROS = [
  [25.5, 26.75, [-0.62, 0.5], (m) => { const o = '#d9ae4a'; m.tube(0.075, 0.075, 0.03, o, 0, 0.085, 0, { r: [PI / 2, 0, 0], n: 20 }); m.tube(0.063, 0.063, 0.034, '#f6efd8', 0, 0.085, 0.001, { r: [PI / 2, 0, 0], n: 20 }); m.tube(0.012, 0.012, 0.03, o, 0, 0.165, 0, { n: 8 }); m.add(new THREE.TorusGeometry(0.018, 0.005, 6, 12), o, 0, 0.2, 0, { j: 0 }); m.box(0.008, 0.045, 0.006, '#1c1c22', 0, 0.085, 0.02, { j: 0 }); m.box(0.034, 0.008, 0.006, '#1c1c22', 0.015, 0.08, 0.02, { j: 0 }); for (let i = 0; i < 12; i++) m.box(0.005, 0.01, 0.004, '#1c1c22', sin(i * PI / 6) * 0.053, 0.08 + cos(i * PI / 6) * 0.053, 0.019, { j: 0 }); }],
  [26.95, 28.2, [-0.44, 0.56], (m) => { const c = '#b5723c', k = '#5a3020'; m.sph(0.055, c, 0, 0.13, 0, { n: 14, s: [1.5, 0.95, 0.8] }); for (const [x, z] of [[0.055, 0.025], [0.055, -0.025], [-0.055, 0.025], [-0.055, -0.025]]) m.tube(0.014, 0.012, 0.1, c, x, 0.02, z, { n: 8 }); m.tube(0.03, 0.022, 0.09, c, 0.07, 0.15, 0, { r: [0, 0, -0.5], n: 10 }); m.sph(0.028, c, 0.125, 0.235, 0, { n: 12, s: [1.5, 0.9, 0.85] }); m.tube(0.012, 0.004, 0.09, k, -0.085, 0.09, 0, { r: [0, 0, 0.35], n: 8 }); for (let i = 0; i < 4; i++) m.sph(0.014, k, 0.065 + i * 0.012, 0.175 + i * 0.024, 0, { n: 8 }); m.box(0.19, 0.012, 0.09, '#a8352a', 0, 0.006, 0, { j: 0 }); for (const s of [-1, 1]) m.add(new THREE.TorusGeometry(0.014, 0.003, 6, 12), '#1c1c22', 0.15, 0.242, s * 0.02, { j: 0 }); }],
  [28.45, 29.65, [-0.24, 0.5], (m) => { const s = new THREE.Shape(); s.absarc(0, 0, 0.09, 0.65, 2 * PI - 0.65, false); s.absarc(0.062, 0, 0.062, 2 * PI - 1.07, 1.07, true); m.add(new THREE.ExtrudeGeometry(s, { depth: 0.022, bevelEnabled: true, bevelSize: 0.005, bevelThickness: 0.005, bevelSegments: 2, curveSegments: 20 }).translate(0, 0, -0.011), '#ffd978', 0, 0.115, 0, { j: 0, mat: 'glow' }); m.tube(0.04, 0.045, 0.02, '#7a5a34', 0, 0, 0, { n: 14 }); }],
  [29.85, 31.1, [-0.06, 0.55], (m) => { m.box(0.1, 0.085, 0.045, '#c8973a', 0, 0, 0, { j: 0 }); m.box(0.104, 0.012, 0.049, '#8a6425', 0, 0.07, 0, { j: 0 }); m.add(new THREE.TorusGeometry(0.033, 0.009, 8, 16, PI), '#c9c7bb', 0, 0.09, 0, { j: 0 }); m.sph(0.011, '#2a1a12', 0, 0.045, 0.022, { n: 8, s: [1, 1, 0.4] }); m.box(0.007, 0.024, 0.006, '#2a1a12', 0, 0.018, 0.022, { j: 0 }); }],
  [36.45, 37.3, [-0.53, 0.66], (m) => { m.tube(0.036, 0.026, 0.07, '#c4c8cc', 0, 0, 0, { n: 16 }); m.sph(0.026, '#c4c8cc', 0, 0.07, 0, { n: 14, s: [1, 0.55, 1] }); m.tube(0.039, 0.039, 0.01, '#9aa0a6', 0, 0, 0, { n: 16 }); }],
  [37.5, 38.2, [-0.34, 0.68], (m) => { m.box(0.13, 0.03, 0.024, '#a3282e', 0, 0, 0, { j: 0 }); m.box(0.1, 0.02, 0.006, '#d8dde0', 0.045, 0.045, 0, { r: [0, 0, 0.75], j: 0 }); m.box(0.016, 0.032, 0.026, '#c9c7bb', 0.062, 0, 0, { j: 0 }); m.box(0.016, 0.032, 0.026, '#c9c7bb', -0.062, 0, 0, { j: 0 }); }],
  [38.35, 39.5, [-0.16, 0.7], (m) => { for (const s of [-1, 1]) { m.add(new THREE.TorusGeometry(0.036, 0.006, 8, 20), '#2a1c16', s * 0.045, 0.045, 0, { j: 0 }); m.box(0.005, 0.006, 0.12, '#2a1c16', s * 0.083, 0.05, -0.06, { j: 0 }); } m.box(0.02, 0.007, 0.007, '#2a1c16', 0, 0.05, 0, { j: 0 }); }],
];
// dónde está el cacharro i, visto desde el coche: [x, y, z, giro]; null si sigue en la guantera
export function cacharro(i, T, corre, flota) {
  const [a, b, [hx, hz]] = CACHARROS[i]; if (T < a) return null; const H = [-0.15, 1.11 + 0.012 * sin(T * 9), 0.3], u = su((T - a) / 0.22), k = su((T - b) / 0.3), A = [-0.08, 0.84, 0.44].map((v, j) => lerp(v, H[j], u)), D = [hx + corre * (0.8 + 0.1 * i), 0.972, hz], p = A.map((v, j) => lerp(v, D[j], k)); p[1] += 0.1 * sin(PI * k);
  if (flota > 0) { const f = flota, q = T * 1.7 + i * 1.9; p[0] += f * 0.07 * sin(q); p[1] += f * (0.13 + 0.05 * (i % 3) + 0.03 * sin(q * 1.3)); p[2] -= f * (0.16 + 0.03 * (i % 2)); }
  return [...p, (1 - k) * 0.25 * sin(T * 7) + 0.14 * sin(i * 2.3) * k + flota * sin(T * 1.9 + i), flota * (0.5 * sin(T * 2.3 + i * 2)), k];
}
