// Geografía de la isla: alturas, senderos, máscara de suelos y malla del terreno.
import * as THREE from '../vendor/three.module.min.js';
import { clamp, lerp, smooth, noise, fbm, distSeg, smax, spline } from './util.js';

export const SIZE = 420, CELLS = 280, N = CELLS + 1, STEP = SIZE / CELLS;
export const POND = { x: 68, z: -16, r: 17, level: 19.45 };
// Desplazamiento de cada paraje respecto al plano con que se construyó: así la isla queda recogida alrededor del pueblo
export const QUAY = { x0: -12, x1: 72, z0: 95, z1: 143 };

// [x, z, radio, altura, difuminado]
const PADS = {
  home: [-30, 96, 11, 3.8, 9], shrine: [10, 47, 17, 17, 12], farm: [102, 44, 11, 12.4, 9], pond: [68, -16, 22, 20, 7],
  light: [146, 16, 14, 15, 8], onsen: [-58, -88, 14, 25, 10], beach: [-116, 72, 19, 1.35, 16], hut: [-100, 61, 6, 1.7, 9], crane: [28, -102, 8, 21, 8],
  wind: [-96, -22, 7, 21, 9], summit: [-20, -46, 8, 62, 7], bamboo: [-62, 21, 5, 13, 14],
  curva: [-10, -101, 17, 26.5, 10], granja: [93.5, 20, 6, 10.5, 6],
  escuela: [-88, 100, 13, 3.4, 9], meteo: [60, -80, 9.5, 22, 8], cementerio: [-16, 60, 7.5, 13.5, 7], te: [44, 62, 9, 11, 8],
};
export const POOL = { x: -70.5, z: 96.75, w: 9.5, d: 5, y: 3.46 }; // centrada en la malla: los vértices hundidos caen todos dentro del vaso
// la cascada: un espolón de la montaña llega hasta la orilla y por encima corre el arroyo. s: metros desde el centro del estanque hacia el Pico; w: a un lado y a otro
export const ARROYO = { a: Math.atan2(-18, -28), pie: 14.2, labio: 16.9, fin: 37, y: [] };
const arr = (x, z) => { const c = Math.cos(ARROYO.a), n = Math.sin(ARROYO.a), dx = x - POND.x, dz = z - POND.z; return [dx * c + dz * n, dz * c - dx * n]; };
export const arrXZ = (s, w) => [POND.x + Math.cos(ARROYO.a) * s - Math.sin(ARROYO.a) * w, POND.z + Math.sin(ARROYO.a) * s + Math.cos(ARROYO.a) * w];
const TERRACES = [[70, 72, 15, 7, 5.6], [68, 55, 15, 7, 7.6], [70, 38, 14, 7, 9.8]]; // x z semiancho semifondo altura
// casas en cuesta: el terreno se allana bajo la planta y delante de la puerta, a la altura de la calle [x, z, giro, ancho, fondo]
const SOLARES = [[86, 96.6, -0.35, 9, 7], [-52, 96, 0, 7, 6], [-55.5, 84, 0.4, 6, 5.4], [-36, 84, -0.2, 6, 5.4], [-47.6, 62.5, 1.3, 6, 5.4], [-32, 57.6, 0.55, 6.4, 5.6], [136, 7, 0, 6.5, 5], [60, -83.5, 0, 11, 6],
  [-17, 100.3, -0.19, 6, 5.4], [94.6, 85.5, 1.19, 5.6, 5.4], [34.8, 67.7, 1.51, 6.4, 5.4], [51.2, 120.7, -3.12, 6, 5.2]]; // Vera, Iris, Rox y Benny
export const PADDIES = TERRACES;

export const PLACES = {
  puerto: { x: 20, z: 122, name: 'Puerto Merrow', k: 'Fin del trayecto' }, hotel: { x: 30, z: 107, name: 'Hotel Lasalle', k: 'Habitaciones con vistas' },
  cabana: { x: -30, z: 103, name: 'La cabaña de Ada', k: 'Doce años cerrada' }, capilla: { x: 12, z: 50, name: 'Santa Cecilia', k: 'Patrona de los músicos' },
  playa: { x: -110, z: 74, name: 'Playa de la Feria', k: 'Cerrada por temporada' }, abedules: { x: -62, z: 21, name: 'Los abedules', k: 'Camino de abajo' },
  estanque: { x: 68, z: 5, name: 'Estanque Negro', k: 'Prohibido bañarse' }, faro: { x: 138, z: 18, name: 'Faro de Punta Merrow', k: 'Doce millas' },
  banos: { x: -56, z: -80, name: 'Baños de Santa Brígida', k: 'Agua a cuarenta grados' }, perpetua: { x: 28, z: -100, name: 'Mirador del Perpetua', k: 'Cinco hombres' },
  curva: { x: -10, z: -97, name: 'La Curva', k: 'Última gasolina antes del mar' }, viento: { x: -95, z: -21, name: 'Roca del Viento', k: 'Desde aquí se ve venir a cualquiera' }, cima: { x: -20, z: -44, name: 'El Pico', k: 'Campana de niebla' },
  campo: { x: 98, z: 54, name: 'Las calabazas', k: 'Granja Harrow' }, motel: { x: -88, z: 104, name: 'Motel Siesta', k: 'Habitaciones libres' },
  radio: { x: 60, z: -78, name: 'Radio Merrow', k: '88.9 FM' }, cementerio: { x: -16, z: 60, name: 'Cementerio', k: 'Cuarenta nombres' },
};

const TRAIL_DEF = [
  { id: 'calle', w: 2.7, asf: 1, p: [[-62, 106], [-46, 107], [-30, 107.5], [-8, 111], [20, 111.5], [62, 111], [84, 106.8], [93.6, 102], [100.4, 95]] },
  { id: 'capilla', w: 2, p: [[10, 112], [10, 100], [10, 89], [10, 64], [10, 50]] },
  { id: 'cima', w: 1.5, p: [[10, 50], [3.4, 47], [0.6, 38], [-3.5, 30], [-12, 24], [-31, 14], [-24, 0], [6, -3], [28, -14], [15, -27], [-10, -21], [-38, -25], [-47, -44], [-37, -63], [-14, -67], [-4, -56], [-9.6, -51.4], [-13, -46], [-20, -44.4]] },
  { id: 'abedules', w: 1.5, p: [[-31, 14], [-46, 18], [-62, 21], [-78, 35], [-86, 52], [-94, 68]] },
  { id: 'playa', w: 2.2, asf: 1, p: [[-62, 106], [-76, 109], [-88, 108], [-97.4, 102], [-100.9, 95], [-100.7, 88], [-98, 80], [-94, 68], [-102, 70]] },
  { id: 'campo', w: 2.3, asf: 1, p: [[100.4, 95], [106, 76], [98, 56], [93, 48.6], [90.6, 36], [89, 20]] },
  { id: 'linde', w: 1.8, p: [[89, 20], [75, 9], [53, 6], [28, -14]] },
  { id: 'faro', w: 1.7, p: [[98, 56], [112, 42], [122, 30], [132, 22], [144, 18]] },
  { id: 'banos', w: 1.5, p: [[-47, -44], [-64, -49], [-73, -64], [-66, -78], [-58, -82]] },
  { id: 'area', w: 3.4, asf: 1, p: [[-30, -91.4], [-22, -96.6], [-10, -97.2], [2, -96.6], [9, -93]] },
  { id: 'norte', w: 2.3, asf: 1, p: [[-58, -82], [-38, -90], [-8, -92], [14, -94], [28, -98.5], [40, -92], [45.4, -85], [47.2, -77.5], [51.2, -72.9], [57.5, -71.8], [64.5, -69.8], [78, -56], [96, -36], [99, -14], [95, 4], [89, 20]] },
  { id: 'huerta', w: 1.6, p: [[44.5, 111], [44.5, 101], [44, 90], [43, 76], [44, 62], [52, 46], [53, 28], [53, 6]] },
  { id: 'cementerio', w: 1.5, p: [[10, 64], [0, 65.4], [-9, 67.6], [-15, 67.2], [-16, 64.5], [-16, 60]] },
  { id: 'viento', w: 1.5, p: [[-73, -64], [-86, -48], [-94, -24], [-83, -12], [-91, 0], [-84, 16], [-78, 35]] },
  { id: 'barrio', w: 1.8, p: [[-44, 107], [-43.5, 96], [-46, 85], [-42, 76], [-31, 68], [-16, 61]] },
  { id: 'atajo', w: 1.4, p: [[-42, 76], [-55, 63], [-57, 44], [-62, 21]] },
];
const VIRTUAL = [ // sólo para que los vecinos encuentren camino
  [[20, 112], [20, 126], [20, 142], [20, 156], [20, 170], [20, 183]], [[20, 126], [46, 129], [62, 118], [62, 109.9]], [[52, 129], [60, 138.5]], [[46, 129], [52, 129], [52.9, 144.3], [54.2, 147], [54.6, 160]], [[-30, 107], [-30, 102]], [[20, 126], [4, 134]],
];
export let TRAILS = [], NODES = [];

const H = new Float32Array(N * N);
const SN = 640, SPLAT = new Uint8Array(SN * SN * 4); // R sendero, G arrozal, B hierba, A pavimento

function islandSD(x, z) {
  const a = Math.atan2(z - 6, x), c = Math.cos(a), s = Math.sin(a);
  let d = 121 + 20 * (fbm(c * 1.7 + 5, s * 1.7 + 5, 3) - 0.5) + 8 * (noise(c * 7 + 40, s * 7 + 40) - 0.5) - Math.hypot(x, z - 6);
  d = smax(d, 25 + 5 * noise(x * 0.06, z * 0.06) - distSeg(x, z, 96, 22, 150, 15), 12);
  d = smax(d, 46 + 6 * noise(x * 0.05, 3) - Math.hypot(x + 92, z - 64), 12);
  d = smax(d, 36 + 5 * noise(3, z * 0.05) - Math.hypot(x - 90, z - 88), 12);
  d = smax(d, 38 - Math.hypot(x + 58, z - 92), 12);
  d = smax(d, 9.5 - Math.hypot(x - 114, z - 150), 3); // islote
  for (const k of ['crane', 'onsen', 'wind']) { const p = PADS[k]; d = smax(d, p[2] + 9 - Math.hypot(x - p[0], z - p[1]), 8); }
  return d;
}
function baseHeight(x, z) {
  const sd = islandSD(x, z);
  let cliff = smooth(-14, -52, z) * smooth(-126, -76, x + z * -0.2 + 16);
  cliff = Math.max(cliff, smooth(104, 118, x) * smooth(74, 58, z), smooth(-84, -102, x) * smooth(6, -14, z));
  cliff *= 0.6 + 0.4 * noise(x * 0.03 + 9, z * 0.03);
  if (sd < 0) return -Math.min(13, -sd * lerp(0.13, 0.7, cliff) + Math.max(0, -sd - 14) * 0.25) - 0.15;
  let h = lerp(3.4 * smooth(0, 30, sd), 13 * smooth(0, 8, sd), cliff);
  h += 9 * fbm(x * 0.014 + 3, z * 0.014 + 7) * smooth(14, 60, sd);
  const dm = Math.hypot(x + 20, z + 46), n = fbm(x * 0.022 + 30, z * 0.022 + 11, 4);
  let m = Math.pow(clamp(1 - dm / (93 + 18 * (n - 0.5))), 1.5) * 53;
  if (m > 8) { const t = 9, q = m / t, f = q - Math.floor(q); m = lerp(m, (Math.floor(q) + smooth(0.45, 0.95, f)) * t, 0.55 * smooth(8, 20, m)); }
  h += m * (0.86 + 0.28 * n);
  h += 11 * Math.exp(-(((x - 8) ** 2 + (z - 36) ** 2) / 1500));
  h += 15 * Math.exp(-(((x - 40) ** 2 + (z + 34) ** 2) / 330));
  h += 7 * Math.exp(-(((x - 86) ** 2 + (z - 16) ** 2) / 1300));
  return h;
}
const wx = (i) => i * STEP - SIZE / 2;
export function heightAt(x, z) {
  const u = clamp((x + SIZE / 2) / STEP, 0, CELLS - 0.001), v = clamp((z + SIZE / 2) / STEP, 0, CELLS - 0.001);
  const i = u | 0, j = v | 0, f = u - i, g = v - j, o = j * N + i;
  // misma diagonal que la malla
  return f + g < 1 ? H[o] + (H[o + 1] - H[o]) * f + (H[o + N] - H[o]) * g : H[o + N + 1] + (H[o + N] - H[o + N + 1]) * (1 - f) + (H[o + 1] - H[o + N + 1]) * (1 - g);
}
export function normalAt(x, z, e = 1.2) { const n = new THREE.Vector3(heightAt(x - e, z) - heightAt(x + e, z), 2 * e, heightAt(x, z - e) - heightAt(x, z + e)); return n.normalize(); }
export function splatAt(x, z, ch) { const i = clamp(((x / SIZE + 0.5) * SN) | 0, 0, SN - 1), j = clamp(((z / SIZE + 0.5) * SN) | 0, 0, SN - 1); return SPLAT[(j * SN + i) * 4 + ch] / 255; }

function region(x0, x1, z0, z1, fn) {
  const a = Math.max(0, Math.floor((x0 + SIZE / 2) / STEP)), b = Math.min(CELLS, Math.ceil((x1 + SIZE / 2) / STEP));
  const c = Math.max(0, Math.floor((z0 + SIZE / 2) / STEP)), d = Math.min(CELLS, Math.ceil((z1 + SIZE / 2) / STEP));
  for (let j = c; j <= d; j++) for (let i = a; i <= b; i++) { const o = j * N + i; H[o] = fn(wx(i), wx(j), H[o]); }
}
const pad = ([x, z, r, h, f]) => region(x - r - f, x + r + f, z - r - f, z + r + f, (px, pz, c) => lerp(h, c, smooth(r, r + f, Math.hypot(px - x, pz - z))));
const rectPad = (x0, x1, z0, z1, h, f) => region(x0 - f, x1 + f, z0 - f, z1 + f, (px, pz, c) => lerp(h, c, smooth(0, f, Math.hypot(Math.max(x0 - px, 0, px - x1), Math.max(z0 - pz, 0, pz - z1)))));

function carve(points, w, heights, fade = 4.5) {
  const best = new Map(), R = w + fade;
  for (let k = 0; k < points.length - 1; k++) {
    const [ax, az] = points[k], [bx, bz] = points[k + 1], dx = bx - ax, dz = bz - az, L = dx * dx + dz * dz || 1;
    const i0 = Math.floor((Math.min(ax, bx) - R + SIZE / 2) / STEP), i1 = Math.ceil((Math.max(ax, bx) + R + SIZE / 2) / STEP);
    const j0 = Math.floor((Math.min(az, bz) - R + SIZE / 2) / STEP), j1 = Math.ceil((Math.max(az, bz) + R + SIZE / 2) / STEP);
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const px = wx(i), pz = wx(j), t = clamp(((px - ax) * dx + (pz - az) * dz) / L), d = Math.hypot(px - ax - dx * t, pz - az - dz * t);
      if (d > R) continue;
      const o = j * N + i, b = best.get(o);
      if (!b || d < b[0]) best.set(o, [d, lerp(heights[k], heights[k + 1], t)]);
    }
  }
  for (const [o, [d, h]] of best) H[o] = lerp(h, H[o], smooth(w, R, d));
}

const x0 = (s) => s * 0.3 + 4;
export const aguaA = (s) => { const y = ARROYO.y, i = clamp((s - ARROYO.labio) * 2, 0, y.length - 1.001), k = i | 0; return y[k] + (y[k + 1] - y[k]) * (i - k); }; // fondo del cauce
export function buildTerrainData() {
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) H[j * N + i] = baseHeight(wx(i), wx(j));
  rectPad(QUAY.x0, QUAY.x1, QUAY.z0, QUAY.z1 + 2, 2.2, 10);
  region(-30, 90, 143.5, 215, (x, z, c) => lerp(Math.min(c, -4.5), c, Math.max(smooth(76, 88, x), smooth(-16, -28, x), smooth(0, 1, (144 - z)))));
  for (const k in PADS) pad(PADS[k]);
  for (const [x, z, a, b, h] of TERRACES) rectPad(x - a, x + a, z - b, z + b, h, 2.4);
  // escalinata del santuario
  region(3, 17, 62, 92, (x, z, c) => lerp(lerp(17, 3.6, smooth(66, 88, z) * 0.35 + clamp((z - 66) / 22) * 0.65), c, smooth(3, 7, Math.abs(x - 10))));
  TRAILS = TRAIL_DEF.map((t) => {
    const pts = spline(t.p, 2); let hs = pts.map(([x, z]) => heightAt(x, z));
    const a = hs[0], b = hs[hs.length - 1];
    if (t.id !== 'capilla') {
      const fix = pts.map(([x, z]) => Object.values(PADS).some((p) => p !== PADS.pond && p !== PADS.beach && p !== PADS.bamboo && Math.hypot(x - p[0], z - p[1]) < p[2]));
      for (let it = 0; it < (t.asf ? 500 : 90); it++) hs = hs.map((h, i) => (i === 0 ? a : i === hs.length - 1 ? b : fix[i] ? h : (hs[i - 1] + h * 2 + hs[i + 1]) / 4));
      hs = hs.map((h) => Math.max(h, 1.45));
      carve(pts, t.w, hs);
    }
    return { ...t, pts };
  });
  region(POND.x - 24, POND.x + 24, POND.z - 24, POND.z + 24, (x, z, c) => { const d = Math.hypot(x - POND.x, (z - POND.z) * 1.12) + 2.4 * (noise(x * 0.2, z * 0.2) - 0.5); return Math.min(c, lerp(16.2, 20, smooth(5, 18, d))) * (d < 18 ? 1 : 0) + (d < 18 ? 0 : c); });
  {
    const A = ARROYO, caja = (f) => region(POND.x - 52, POND.x + 6, POND.z - 44, POND.z + 12, (x, z, c) => { const [s, w] = arr(x, z); return s < 9 || s > A.fin + 4 || Math.abs(w) > 16 ? c : f(s, w, c); });
    caja((s, w, c) => { const k = 1 - smooth(5, 12, Math.abs(w) + 1.6 * (noise(x0(s), w * 0.3) - 0.5)), t = 28.9 + Math.max(0, s - A.labio) * 0.12 + 1.4 * (noise(s * 0.3, w * 0.3 + 9) - 0.5); return Math.max(c, lerp(c, lerp(18.6, t, smooth(A.pie + 0.3, A.labio - 0.4, s)), k)); });
    caja((s, w, c) => { const d = Math.hypot(s - A.pie + 1.4, w * 0.8); return s < A.pie + 1 ? Math.min(c, lerp(17.6, c, smooth(2, 5, d))) : c; }); // la poza donde cae
    const h = []; for (let s = A.labio; s <= A.fin; s += 0.5) h.push(heightAt(...arrXZ(s, 0))); for (let i = h.length - 2; i >= 0; i--) h[i] = Math.min(h[i], h[i + 1]); A.y = h.map((v) => v - 0.75);
    caja((s, w, c) => (s < A.labio - 0.3 || s > A.fin ? c : Math.min(c, lerp(aguaA(s), c, smooth(1.2, 3, Math.abs(w)))))); // el cauce
  }
  for (const [x, z, ry, w, d] of SOLARES) {
    const c = Math.cos(ry), n = Math.sin(ry), h = heightAt(x + n * (d / 2 + 2.4), z + c * (d / 2 + 2.4)), R = Math.hypot(w, d) / 2 + 7;
    region(x - R, x + R, z - R, z + R, (px, pz, a) => {
      const dx = px - x, dz = pz - z, u = dx * c - dz * n, v = dx * n + dz * c, q = Math.hypot(Math.max(0, Math.abs(u) - w / 2 - 1.6), Math.max(0, -d / 2 - 1.6 - v, v - d / 2 - 2.6)); let k = 1 - smooth(0, 3.4, q);
      for (const t of TRAILS) for (let i = 0; i < t.pts.length - 1 && k > 0; i++) k *= smooth(t.w, t.w + 1.8, distSeg(px, pz, ...t.pts[i], ...t.pts[i + 1]));
      return lerp(a, h, k);
    });
  }
  { // piscina del motel: la ladera se nivela y el vaso se cava, con el talud escondido bajo el borde de losas
    const { x, z, w, d, y } = POOL;
    region(x - 14, x + 14, z - 12, z + 12, (px, pz, a) => { let k = 1 - smooth(0, 4.5, Math.hypot(Math.max(0, Math.abs(px - x) - w / 2 - 2.2), Math.max(0, Math.abs(pz - z) - d / 2 - 2.2))); for (const t of TRAILS) for (let i = 0; i < t.pts.length - 1 && k > 0; i++) k *= smooth(t.w, t.w + 1.8, distSeg(px, pz, ...t.pts[i], ...t.pts[i + 1])); return lerp(a, y - 0.06, k); });
    region(x - w / 2, x + w / 2, z - d / 2, z + d / 2, (px, pz, a) => (Math.abs(px - x) < w / 2 && Math.abs(pz - z) < d / 2 ? y - 2.3 : a));
  }
  buildSplat(); buildGraph();
}

export const paved = []; // rectángulos sin hierba: [x, z, semiancho, semifondo, ry, pavimento?]
function buildSplat() {
  const s = SIZE / SN, P = new Float32Array(SN * SN).fill(99), Q = new Float32Array(SN * SN).fill(99); // Q: sólo asfalto
  for (const t of TRAILS) for (let k = 0; k < t.pts.length - 1; k++) {
    const [ax, az] = t.pts[k], [bx, bz] = t.pts[k + 1], R = t.w + 4;
    const i0 = ((Math.min(ax, bx) - R) / SIZE + 0.5) * SN | 0, i1 = ((Math.max(ax, bx) + R) / SIZE + 0.5) * SN | 0, j0 = ((Math.min(az, bz) - R) / SIZE + 0.5) * SN | 0, j1 = ((Math.max(az, bz) + R) / SIZE + 0.5) * SN | 0;
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const d = distSeg((i + 0.5) * s - SIZE / 2, (j + 0.5) * s - SIZE / 2, ax, az, bx, bz) - t.w; const o = j * SN + i; if (d < P[o]) P[o] = d; if (t.asf && d < Q[o]) Q[o] = d; }
  }
  for (let j = 0; j < SN; j++) for (let i = 0; i < SN; i++) {
    const x = (i + 0.5) * s - SIZE / 2, z = (j + 0.5) * s - SIZE / 2, o = j * SN + i, h = heightAt(x, z);
    let path = 1 - smooth(-0.9, 1.3, P[o]), paddy = 0, pave = 0, grass = smooth(0.4, 3, P[o]) * smooth(1.9, 2.6, h + (noise(x * 0.3, z * 0.3) - 0.5) * 0.8);
    for (const [px, pz, a, b] of TERRACES) if (Math.abs(x - px) < a - 0.7 && Math.abs(z - pz) < b - 0.7) { paddy = 1; grass = 0; }
    if (x > QUAY.x0 && x < QUAY.x1 && z > 114.4 && z < 146) { pave = 1; grass = 0; } if (x > QUAY.x0 && x < QUAY.x1 && z > 103.5 && z < 108.7 && (x < 7 || x > 13)) { pave = 1; grass = 0; } if (Q[o] < 1) { paddy = 1 - smooth(-0.4, 0.5, Q[o]); if (paddy > 0.5) pave = 0; }
    const sh = Math.hypot(x - 11, z - 50); if (sh < 10) { pave = Math.max(pave, 1 - smooth(8.5, 10, sh)); grass *= smooth(8.5, 11, sh); } if (0) { pave = Math.max(pave, 1 - smooth(13, 14.5, sh)); grass *= smooth(13, 16, sh); }
    if (Math.abs(x - 10) < 3 && z > 60 && z < 90) { pave = 1; grass = 0; }
    if (Math.hypot(x - POND.x, z - POND.z) < 24 && h < POND.level + 0.15) grass = 0;
    SPLAT.set([path * 255, paddy * 255, grass * 255, pave * 255], o * 4);
  }
}
export function clearGrass(x, z, hx, hz, ry = 0) { // bajo los edificios
  const r = Math.hypot(hx, hz) + 1, s = SIZE / SN, c = Math.cos(ry), n = Math.sin(ry);
  for (let j = ((z - r) / SIZE + 0.5) * SN | 0; j <= ((z + r) / SIZE + 0.5) * SN; j++) for (let i = ((x - r) / SIZE + 0.5) * SN | 0; i <= ((x + r) / SIZE + 0.5) * SN; i++) {
    const dx = (i + 0.5) * s - SIZE / 2 - x, dz = (j + 0.5) * s - SIZE / 2 - z, u = dx * c - dz * n, v = dx * n + dz * c;
    if (Math.abs(u) < hx + 0.4 && Math.abs(v) < hz + 0.4) SPLAT[(j * SN + i) * 4 + 2] = 0;
  }
}

function buildGraph() {
  NODES = [];
  const near = (x, z, r) => { let b = -1, bd = r; NODES.forEach((n, i) => { const d = Math.hypot(n.x - x, n.z - z); if (d < bd) { bd = d; b = i; } }); return b; };
  for (const line of [...TRAILS.map((t) => t.pts), ...VIRTUAL.map((v) => spline(v, 2))]) {
    let prev = -1;
    line.forEach(([x, z], k) => {
      let id = k === 0 || k === line.length - 1 || line.length < 60 ? near(x, z, 2.4) : near(x, z, 1.1);
      if (id === prev && id >= 0) return;
      if (id < 0) { id = NODES.length; NODES.push({ x, z, e: [] }); }
      if (prev >= 0 && !NODES[id].e.includes(prev)) { NODES[id].e.push(prev); NODES[prev].e.push(id); }
      prev = id;
    });
  }
}
export function route(ax, az, bx, bz) { // Dijkstra sencillo sobre los senderos
  const pick = (x, z) => { let b = 0, bd = 1e9; NODES.forEach((n, i) => { const d = Math.hypot(n.x - x, n.z - z); if (d < bd) { bd = d; b = i; } }); return b; };
  if (Math.hypot(ax - bx, az - bz) < 7) return [[bx, bz]];
  const s = pick(ax, az), g = pick(bx, bz), D = new Float32Array(NODES.length).fill(1e9), P = new Int32Array(NODES.length).fill(-1), Q = new Set([s]); D[s] = 0;
  while (Q.size) {
    let u = -1; for (const q of Q) if (u < 0 || D[q] < D[u]) u = q;
    Q.delete(u); if (u === g) break;
    for (const v of NODES[u].e) { const d = D[u] + Math.hypot(NODES[u].x - NODES[v].x, NODES[u].z - NODES[v].z); if (d < D[v]) { D[v] = d; P[v] = u; Q.add(v); } }
  }
  const out = [[bx, bz]]; for (let u = g; u >= 0; u = P[u]) out.unshift([NODES[u].x, NODES[u].z]);
  return out;
}

// ---- GPU ----
export const shared = { uTime: { value: 0 }, uWind: { value: 1 }, tHeight: { value: null }, tSplat: { value: null }, tNoise: { value: null }, uPlayer: { value: new THREE.Vector3() }, uWet: { value: 0 } };
const lin = (hex) => { const c = new THREE.Color(hex); return `vec3(${c.r.toFixed(4)},${c.g.toFixed(4)},${c.b.toFixed(4)})`; };
export const GROUND_GLSL = /* glsl */ `
uniform sampler2D tHeight, tSplat, tNoise; uniform float uWet;
float nz(vec2 p){ return texture2D(tNoise, p).r; }
float hAt(vec2 p){ return texture2D(tHeight, (p/${SIZE}.0+.5)*${(CELLS / N).toFixed(6)}+${(0.5 / N).toFixed(6)}).r; }
vec3 grassColor(vec2 p, float h){
  float a = nz(p*.0045), b = nz(p*.021+.3), c = nz(p*.09);
  vec3 g = mix(${lin('#77773f')}, ${lin('#a08d46')}, smoothstep(.38,.62,a*.6+b*.4));
  g = mix(g, ${lin('#56653f')}, smoothstep(.55,.72,b)*.55);
  g = mix(g, ${lin('#b99a56')}, smoothstep(.62,.8,c)*.35);
  return mix(g, ${lin('#8c8356')}, smoothstep(38.,66.,h)*.6);
}
vec3 groundColor(vec3 p, vec3 n){
  vec4 s = texture2D(tSplat, p.xz/${SIZE}.0+.5);
  float b = nz(p.xz*.05), c = nz(p.xz*.21), f = nz(p.xz*.7);
  vec3 col = grassColor(p.xz, p.y);
  float beach = 1.-smoothstep(1.72,1.98,p.y+(b-.5)*.7+(c-.5)*.35);
  vec3 sand = mix(${lin('#cbb58c')}, ${lin('#dccaa3')}, smoothstep(.35,.65,c)); sand = mix(sand, ${lin('#93815f')}, 1.-smoothstep(-.1,.55,p.y));
  col = mix(col, sand, beach);
  float st = n.y+(c-.5)*.16+(b-.5)*.1;
  float strata = nz(vec2(p.y*.09+b*.12, p.x*.004+p.z*.003));
  vec3 rock = mix(${lin('#66656a')}, ${lin('#94887a')}, smoothstep(.35,.65,strata)); rock = mix(rock, ${lin('#474d58')}, smoothstep(.6,.72,c)*.5);
  col = mix(col, rock, (1.-smoothstep(.70,.78,st))*step(s.g+s.a,.9));
  vec3 dirt = mix(${lin('#8f7352')}, ${lin('#ab8e66')}, smoothstep(.35,.7,c*.6+f*.4)); dirt = mix(dirt, ${lin('#654c38')}, smoothstep(.66,.74,f)*.35);
  col = mix(col, dirt, smoothstep(.44,.54,s.r+(c-.5)*.5)*(1.-beach*.75));
  vec2 q = p.xz*vec2(.82,1.1); q.x += step(1., mod(q.y,2.))*.5; vec2 cell = fract(q), id = floor(q);
  float edge = smoothstep(.0,.06,min(min(cell.x,1.-cell.x),min(cell.y,1.-cell.y)));
  vec3 stone = mix(${lin('#7c7e7c')}, ${lin('#96948a')}, fract(sin(dot(id,vec2(12.9,78.2)))*43758.5)); stone = mix(${lin('#5c5f5f')}, stone, edge); stone *= .92+.16*c;
  col = mix(col, stone, smoothstep(.4,.6,s.a));
  vec3 asf=mix(${lin('#4c4e53')}, ${lin('#5d5e61')}, smoothstep(.35,.7,c*.5+f*.5)); asf=mix(asf, ${lin('#3b3d43')}, smoothstep(.62,.74,b)*.6);
  col = mix(col, mix(${lin('#6b5238')}, asf, smoothstep(.3,.5,s.r)), smoothstep(.4,.6,s.g));
  col = mix(col, ${lin('#2a5560')}, smoothstep(-.4,-7.,p.y)*.75);
  return col*(1.-.3*uWet*step(0.,p.y));
}`;

function noiseTexture() {
  const S = 256, d = new Uint8Array(S * S), per = (x, y, p) => { // ruido periódico
    const xi = Math.floor(x), yi = Math.floor(y), f = x - xi, g = y - yi, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), w = (n) => ((n % p) + p) % p;
    const h = (a, b) => { let t = Math.imul(w(a) + p * 7, 374761393) + Math.imul(w(b) + p * 3, 668265263); t = Math.imul(t ^ (t >>> 13), 1274126177); return ((t ^ (t >>> 16)) >>> 0) / 4294967296; };
    return lerp(lerp(h(xi, yi), h(xi + 1, yi), u), lerp(h(xi, yi + 1), h(xi + 1, yi + 1), u), v);
  };
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { let s = 0, a = 0.5; for (let o = 0; o < 4; o++) { const p = 8 << o; s += a * per((x / S) * p, (y / S) * p, p); a *= 0.5; } d[y * S + x] = clamp((s / 0.9375 - 0.5) * 1.5 + 0.5) * 255; }
  const t = new THREE.DataTexture(d, S, S, THREE.RedFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}
export function buildTextures() {
  const hf = new Uint16Array(N * N); for (let i = 0; i < hf.length; i++) hf[i] = THREE.DataUtils.toHalfFloat(H[i]);
  const th = new THREE.DataTexture(hf, N, N, THREE.RedFormat, THREE.HalfFloatType); th.magFilter = th.minFilter = THREE.LinearFilter; th.needsUpdate = true; shared.tHeight.value = th;
  const ts = new THREE.DataTexture(SPLAT, SN, SN, THREE.RGBAFormat); ts.magFilter = ts.minFilter = THREE.LinearFilter; ts.needsUpdate = true; shared.tSplat.value = ts;
  shared.tNoise.value = noiseTexture();
}
// fosa abierta en el cementerio: el suelo y su sombra se recortan con el borde mordido. Centro y semilados
export const FOSA = { x: -10.2, z: 61.4, w: 0.56, d: 1.1 };
const CORTE = `vec2 fp=vWP.xz-vec2(${FOSA.x.toFixed(2)},${FOSA.z.toFixed(2)}); if(abs(fp.x)<.9&&abs(fp.y)<1.4){ float fm=sin(fp.x*17.+fp.y*9.)*.018+sin(fp.y*23.-fp.x*5.)*.016+sin(fp.y*51.+fp.x*43.)*.008; if(abs(fp.x)<${FOSA.w.toFixed(2)}+fm&&abs(fp.y)<${FOSA.d.toFixed(2)}+fm) discard; }`;
export function patchGround(m) {
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, shared);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP; varying vec3 vWN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWP=position; vWN=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP; varying vec3 vWN;\n' + GROUND_GLSL).replace('#include <color_fragment>', CORTE + '\ndiffuseColor.rgb = groundColor(vWP, normalize(vWN));');
  };
  return m;
}
export function terrainMesh() {
  const g = new THREE.Group(), mat = patchGround(new THREE.MeshLambertMaterial()), C = 40;
  for (let cj = 0; cj < CELLS / C; cj++) for (let ci = 0; ci < CELLS / C; ci++) {
    const pos = [], nor = [], idx = []; let top = -99;
    for (let j = 0; j <= C; j++) for (let i = 0; i <= C; i++) {
      const gi = ci * C + i, gj = cj * C + j, x = wx(gi), z = wx(gj), h = H[gj * N + gi]; top = Math.max(top, h);
      const l = H[gj * N + Math.max(0, gi - 1)], r = H[gj * N + Math.min(CELLS, gi + 1)], u = H[Math.max(0, gj - 1) * N + gi], d = H[Math.min(CELLS, gj + 1) * N + gi];
      const n = new THREE.Vector3(l - r, 2 * STEP, u - d).normalize(); pos.push(x, h, z); nor.push(n.x, n.y, n.z);
    }
    if (top < -11) continue;
    for (let j = 0; j < C; j++) for (let i = 0; i < C; i++) { const a = j * (C + 1) + i, b = a + 1, c = a + C + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); geo.setIndex(idx);
    const m = new THREE.Mesh(geo, mat); m.receiveShadow = true; m.castShadow = true; g.add(m); geo.computeBoundingBox(); if (geo.boundingBox.containsPoint(new THREE.Vector3(FOSA.x, heightAt(FOSA.x, FOSA.z), FOSA.z))) { const s = (m.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking })); s.onBeforeCompile = (q) => { q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWP=position;'); q.fragmentShader = q.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;').replace('#include <map_fragment>', CORTE + '\n#include <map_fragment>'); }; }
  }
  return g;
}
export function mapCanvas(S = 720) { // mapa ilustrado
  const c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'), im = x.createImageData(S, S), k = SIZE / S;
  const mix = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
    const px = (i + 0.5) * k - SIZE / 2, pz = (j + 0.5) * k - SIZE / 2, h = heightAt(px, pz); let col;
    if (h < 0) { col = mix([128, 158, 156], [70, 104, 112], smooth(0, -9, h)); if (h > -0.9) col = [196, 206, 192]; }
    else {
      col = h < 2.3 ? [226, 207, 164] : mix([188, 172, 112], [222, 208, 164], smooth(8, 68, h));
      const s = (heightAt(px - 1.5, pz - 1.5) - heightAt(px + 1.5, pz + 1.5)) * 11; col = col.map((v) => v - clamp(s, -34, 46));
      if (Math.floor(h / 8) !== Math.floor(heightAt(px + k, pz) / 8) || Math.floor(h / 8) !== Math.floor(heightAt(px, pz + k) / 8)) col = mix(col, [118, 98, 66], 0.35);
      if (Math.hypot(px - POND.x, pz - POND.z) < 20 && h < POND.level) col = [84, 116, 118];
      if (splatAt(px, pz, 1) > 0.5) col = splatAt(px, pz, 0) > 0.4 ? [96, 94, 92] : [176, 120, 66]; if (splatAt(px, pz, 3) > 0.5) col = [176, 170, 156];
    }
    const o = (j * S + i) * 4; im.data[o] = col[0]; im.data[o + 1] = col[1]; im.data[o + 2] = col[2]; im.data[o + 3] = 255;
  }
  x.putImageData(im, 0, 0);
  const T = (v) => (v / SIZE + 0.5) * S;
  for (const [st, w, dash] of [['#f1e4c4', 5, []], ['#7c3f2c', 2.2, [6, 4]]]) { x.strokeStyle = st; x.lineWidth = (w * S) / 720; x.setLineDash(dash); for (const t of TRAILS) { x.beginPath(); t.pts.forEach(([a, b], i) => x[i ? 'lineTo' : 'moveTo'](T(a), T(b))); x.stroke(); } }
  return c;
}

// Orilla real del estanque: radio por ángulo hasta donde el terreno supera el nivel del agua.
const PN = 72; let pondRs;
export function pondEdge(a) {
  pondRs ||= Array.from({ length: PN }, (_, i) => { const t = (i / PN) * Math.PI * 2; let r = 5; while (r < 22 && heightAt(POND.x + Math.cos(t) * r, POND.z + Math.sin(t) * r) < POND.level) r += 0.2; return r; });
  const u = (((a / (Math.PI * 2)) % 1) + 1) % 1 * PN, i = Math.floor(u) % PN; return pondRs[i] + (pondRs[(i + 1) % PN] - pondRs[i]) * (u - Math.floor(u));
}
export const inPond = (x, z) => { const d = Math.hypot(x - POND.x, z - POND.z); return d < 22 && d < pondEdge(Math.atan2(z - POND.z, x - POND.x)) + 0.4; };
