// Coches: la carrocería (de serie para aparcados y en marcha), el tráfico de la carretera y el coche que se conduce.
import * as THREE from '../vendor/three.module.min.js';
import { heightAt, splatAt, TRAILS } from './terrain.js';
import { waterLevel } from './fishing.js';
import * as audio from './audio.js';
import { clamp, damp, lerp, angDiff } from './util.js';
import { hueca, dentro, tiritas } from './habitaculo.js';

const PI = Math.PI, sfx = audio.sfx, CR = '#c9c7bb', GOMA = '#26292d', memo = {};
const una = (k, f) => (memo[k] ||= f());
// perfil de lado (z, y) estirado a lo ancho, con el canto matado
const perfil = (k, fn, w, b = 0.05) => una(k, () => { const s = new THREE.Shape(); fn(s); const g = new THREE.ExtrudeGeometry(s, { depth: w - b * 2, bevelEnabled: true, bevelThickness: b, bevelSize: b * 0.7, bevelSegments: 2, curveSegments: 5 }); g.translate(0, 0, b - w / 2); g.rotateY(-PI / 2); return g; });
const bajos = (s) => { s.moveTo(-2.24, 0.4); s.lineTo(-2.27, 0.78); s.quadraticCurveTo(-2.27, 0.89, -2.12, 0.9); s.lineTo(-1.5, 0.93); s.lineTo(0.9, 0.93); s.quadraticCurveTo(1.6, 0.92, 2.08, 0.84); s.quadraticCurveTo(2.27, 0.8, 2.28, 0.68); s.lineTo(2.27, 0.42); s.quadraticCurveTo(2.25, 0.34, 2.16, 0.33); s.lineTo(1.86, 0.33); s.absarc(1.42, 0.34, 0.44, 0, PI, false); s.lineTo(-0.98, 0.33); s.absarc(-1.42, 0.34, 0.44, 0, PI, false); s.lineTo(-2.16, 0.33); s.quadraticCurveTo(-2.23, 0.34, -2.24, 0.4); };
// los montantes se meten hacia dentro según suben
const mete = (g, y0, y1, k) => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) * lerp(1, k, clamp((p.getY(i) - y0) / (y1 - y0)))); g.computeVertexNormals(); return g; };
const barra = (m, a, b, w, c, d = w) => { const x = b[0] - a[0], y = b[1] - a[1], z = b[2] - a[2], L = Math.hypot(x, y, z); m.at(a[0], a[1], a[2], Math.atan2(x, z), (m) => m.box(w, L, d, c, 0, 0, 0, { j: 0 }), Math.acos(y / L)); };
// z del cristal de atrás y de delante, abajo y arriba
const CAB = { sedan: [-1.52, -1.0, 0.24, 0.92], camioneta: [-0.52, -0.44, 0.3, 0.96], familiar: [-2.1, -1.92, 0.24, 0.92] };
export const luna = (t) => una('luna' + t, () => { const [a, b, c, d] = CAB[t]; return mete(perfil('l' + t, (s) => { s.moveTo(a, 0.94); s.lineTo(b, 1.47); s.lineTo(c, 1.47); s.lineTo(d, 0.94); s.lineTo(a, 0.94); }, 1.56, 0.03), 0.94, 1.47, 0.84); });
// o: {t: tipo, c2: techo, poli, extra, hueco: sin cristal (lo pone quien lo conduce), ruedas: false}
export function carro(m, c, o = {}) {
  const t = o.t || 'sedan', [a, b, d, e] = CAB[t], t2 = o.poli ? '#e6dfcb' : o.c2 || c, N = { j: 0 };
  if (o.abierto) hueca(m, c, perfil); else { m.add(perfil('bajos', bajos, 1.84, 0.07), c, 0, 0, 0, N); m.box(1.3, 0.3, 4.1, '#1c1e22', 0, 0.26, 0, N); } if (o.hueco && !o.abierto) m.box(1.5, 0.02, e - a - 0.06, '#1f2125', 0, 0.955, (a + e) / 2, N);
  if (!o.hueco) m.add(luna(t), '#35464c', 0, 0, 0, N);
  m.add(una('techo' + t, () => perfil('t' + t, (s) => { s.moveTo(b - 0.06, 1.49); s.quadraticCurveTo((b + d) / 2, 1.57, d + 0.08, 1.48); s.lineTo(d + 0.06, 1.45); s.lineTo(b - 0.04, 1.45); s.lineTo(b - 0.06, 1.49); }, 1.38, 0.04)), t2, 0, 0, 0, N);
  for (const s of [-1, 1]) { const x = s * 0.775, X = s * 0.66; barra(m, [x, 0.94, a], [X, 1.49, b], 0.06, t2, 0.1); barra(m, [x, 0.94, e], [X, 1.49, d], 0.05, t2); const q = t === 'camioneta' ? [] : t === 'familiar' ? [-0.32, -1.16] : [-0.34]; for (const z of q) barra(m, [x, 0.94, z], [X, 1.49, z], 0.05, t2, 0.07); m.box(0.03, 0.04, e - a, CR, s * 0.785, 0.945, (a + e) / 2, N); }
  // cromados, calandra y faros
  for (const q of [-1, 1]) { m.tube(0.075, 0.075, 1.86, CR, 0.93, 0.42, q * 2.33, { r: [0, 0, PI / 2], n: 8 }); for (const s of [-1, 1]) m.sph(0.078, CR, s * 0.92, 0.42, q * 2.33, { n: 8 }); m.box(0.5, 0.13, 0.02, '#e6dabb', 0, 0.5, q * 2.37, N); }
  m.box(0.98, 0.17, 0.04, '#2b2e32', 0, 0.58, 2.285, N); for (let i = 0; i < 4; i++) m.box(0.98, 0.014, 0.02, CR, 0, 0.6 + i * 0.04, 2.31, N);
  for (const s of [-1, 1]) { m.tube(0.125, 0.125, 0.06, CR, s * 0.68, 0.66, 2.25, { r: [PI / 2, 0, 0], n: 14 }); m.tube(0.1, 0.1, 0.05, '#ffe9b0', s * 0.68, 0.66, 2.275, { r: [PI / 2, 0, 0], n: 14, mat: 'glow' }); m.box(0.4, 0.13, 0.04, '#a8352a', s * 0.62, 0.68, -2.285, N); m.box(0.1, 0.13, 0.045, '#d8a24a', s * 0.84, 0.68, -2.28, N);
    m.box(0.02, 0.03, 4.1, CR, s * 0.925, 0.6, 0, N); for (const z of t === 'camioneta' ? [-0.5, 0.82] : [-1.02, -0.34, 0.84]) m.box(0.008, 0.5, 0.014, '#1c1e22', s * 0.921, 0.4, z, N); for (const z of t === 'camioneta' ? [-0.34] : [-0.2, -0.9]) m.box(0.03, 0.025, 0.16, CR, s * 0.93, 0.78, z, N); if (!o.abierto) { m.box(0.14, 0.025, 0.03, CR, s * 0.87, 0.97, 0.74, N); m.box(0.16, 0.1, 0.05, CR, s * 0.95, 0.99, 0.74, { j: 0, canto: 0.02 }); }
    if (o.ruedas !== false) for (const z of [-1.42, 1.42]) rueda(m, s * 0.8, 0.35, z); }
  if (t === 'camioneta') { m.box(1.56, 0.03, 1.66, '#3a3026', 0, 0.94, -1.38, N); for (const s of [-1, 1]) m.box(0.07, 0.3, 1.74, c, s * 0.85, 0.92, -1.38, N); m.box(1.7, 0.3, 0.07, c, 0, 0.92, -2.24, N); m.box(1.7, 0.3, 0.07, c, 0, 0.92, -0.56, N); }
  if (o.extra) o.extra(m);
}
export function rueda(m, x, y, z) { const g = { r: [0, 0, PI / 2], n: 16 }; m.tube(0.35, 0.35, 0.22, GOMA, x + 0.11, y, z, g); m.tube(0.21, 0.21, 0.235, CR, x + 0.1175, y, z, { ...g, n: 12 }); m.tube(0.1, 0.1, 0.25, '#8d8f8a', x + 0.125, y, z, { ...g, n: 8 }); for (let i = 0; i < 5; i++) { const a = i * 1.257; for (const s of [-1, 1]) m.sph(0.022, GOMA, x + s * 0.118, y + Math.cos(a) * 0.15, z + Math.sin(a) * 0.15, { n: 4 }); } }

// ---------- el recorrido ----------
const pts = (id, r) => { const p = TRAILS.find((t) => t.id === id).pts; return r ? [...p].reverse() : [...p]; };
export const FONDA = { z: -98.1, x0: 5, x1: -21 }; // la explanada de La Curva: quien va hacia los Baños pasa junto a los surtidores
function carril(P, des = 1.35) { return P.map((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [p[0] - ((b[1] - a[1]) / L) * des, p[1] + ((b[0] - a[0]) / L) * des]; }); }
// para dar la vuelta hace falta un sitio llano y despejado cerca del final
function vuelta(col, x, z) { let M = null; for (let i = 0; i < 500; i++) { const a = i * 2.4, d = Math.sqrt(i) * 0.45, X = x + Math.cos(a) * d, Z = z + Math.sin(a) * d; let lo = 1e9, hi = -1e9, mal = 0; for (let k = 0; k < 16; k++) { const u = k * 0.3927, px = X + Math.cos(u) * 3.5, pz = Z + Math.sin(u) * 3.5, h = heightAt(px, pz); lo = Math.min(lo, h); hi = Math.max(hi, h); if (col.blocked(px, pz, 1.15)) mal++; } const n = mal * 3 + (hi - lo) * 2 + d * 0.12; if (!M || n < M[0]) M = [n, X, Z]; if (!mal && hi - lo < 0.5) break; } return [M[1], M[2]]; }
function anillo(col, tramos, fonda) {
  const P = []; for (const [id, r] of tramos) for (const q of pts(id, r)) if ((id !== 'playa' || q[1] > 100) && (!P.length || Math.hypot(q[0] - P.at(-1)[0], q[1] - P.at(-1)[1]) > 0.8)) P.push(q);
  const gira = (A, B, c) => { const a = Math.atan2(A[1] - c[1], A[0] - c[0]), L = []; let b = Math.atan2(B[1] - c[1], B[0] - c[0]); while (b < a + 2.2) b += 2 * PI; const n = Math.ceil((b - a) * 2.5); for (let i = 1; i < n; i++) { const u = a + ((b - a) * i) / n; L.push([c[0] + Math.cos(u) * 3.5, c[1] + Math.sin(u) * 3.5]); } return L; };
  let ida = carril(P), vta = carril([...P].reverse(), 1.15); const c1 = vuelta(col, ...P.at(-1)), c0 = vuelta(col, ...P[0]), corta = (L, c, fin) => L.filter((p) => Math.hypot(p[0] - c[0], p[1] - c[1]) > 4.6);
  if (fonda) ida = ida.map((p) => { if (p[1] > -85) return p; const k = clamp(Math.min(FONDA.x0 + 4 - p[0], p[0] - FONDA.x1 + 4) / 6), e = k * k * (3 - 2 * k); return [p[0], lerp(p[1], FONDA.z, e)]; });
  ida = corta(corta(ida, c1), c0); vta = corta(corta(vta, c0), c1); let L = [...ida, ...gira(ida.at(-1), vta[0], c1), ...vta, ...gira(vta.at(-1), ida[0], c0)];
  const re = (L) => { const R = []; let s = 0; for (let i = 0; i < L.length; i++) { const a = L[i], b = L[(i + 1) % L.length], d = Math.hypot(b[0] - a[0], b[1] - a[1]); while (s < d) { R.push([lerp(a[0], b[0], s / d), lerp(a[1], b[1], s / d)]); s += 1; } s -= d; } return R; };
  L = re(L); for (let k = 0; k < 8; k++) L = L.map((p, i) => { const a = L[(i + L.length - 1) % L.length], b = L[(i + 1) % L.length]; return [(a[0] + p[0] * 2 + b[0]) / 4, (a[1] + p[1] * 2 + b[1]) / 4]; });
  L = re(L);
  // las rotondas de los extremos: dentro sólo cabe un coche, y quien llega espera antes de entrar
  const zona = (c) => { const d = (i) => { const p = L[((i % L.length) + L.length) % L.length]; return Math.hypot(p[0] - c[0], p[1] - c[1]); }; let m = 0; L.forEach((p, i) => { if (d(i) < d(m)) m = i; }); let a = m, b = m; while (d(a - 1) < 7.5 && m - a < 40) a--; while (d(b + 1) < 7.5 && b - m < 40) b++; return [(a + L.length) % L.length, b - a]; };
  return { p: L, L: L.length, c0, c1, zonas: [zona(c0), zona(c1)] };
}
const cerca = (R, x, z) => { let b = 1e9, k = 0; R.p.forEach((p, i) => { const d = Math.hypot(p[0] - x, p[1] - z); if (d < b) { b = d; k = i; } }); return k; };

// posa el coche en el suelo por las cuatro ruedas
const E = new THREE.Euler(0, 0, 0, 'YXZ');
function asienta(g, x, z, ry, v = 0) { const c = Math.cos(ry), s = Math.sin(ry), h = (u, w) => heightAt(x + u * c + w * s, z - u * s + w * c), p = h(-0.8, 1.42), q = h(0.8, 1.42), r = h(-0.8, -1.42), t = h(0.8, -1.42), rx = -Math.atan((p + q - r - t) / 5.68), rz = Math.atan((q + t - p - r) / 3.2); g.position.set(x, (p + q + r + t) / 4, z); E.set(rx, ry, rz); g.quaternion.setFromEuler(E); return [rx, rz]; }

const FLOTA = [['#8a4a3a', { c2: '#d8cba8' }], ['#4f6a78', { t: 'camioneta' }], ['#6b6f4a', { t: 'familiar', c2: '#8a6a48' }], ['#b08a3a', {}]];
const ENTREGAS = [['motel', 'el Motel Siesta', -84, 111.5, '~ El del motel abrió con la servilleta puesta. Contó las fiambreras dos veces. «Faltan tenedores. Da igual. Comeré con la cuchara de ayer.»'], ['hotel', 'el Hotel Lasalle', 37.5, 109.4, '~ Nell levantó una tapa, olió y volvió a taparla. «Le pone demasiado laurel», dijo. Se llevó las cuatro.'], ['granja', 'la granja Harrow', 94.5, 21, '~ En la granja no había nadie. Dejé las fiambreras donde decía la nota: encima del pozo, con una piedra encima. Al volverme ya no estaba la piedra.']];
const PARADO = ['Detrás venía gente. Bueno, venía un coche.', 'Me pitó dos veces, sin enfadarse. Aquí se pita para saludar.'];

import { TAXI } from './trio.js';
export class Coches {
  constructor(g, Mesher) {
    this.g = g; this.col = g.G.col; const M = g.G.mats, W = g.G.world; this.vid = new THREE.MeshLambertMaterial({ color: '#2b3a40', transparent: true, opacity: 0.55, depthWrite: false }); this.vid2 = new THREE.MeshLambertMaterial({ color: '#50666c', transparent: true, opacity: 0.26, depthWrite: false });
    const arma = (c, o, quien) => {
      const G = new THREE.Group(), m = new Mesher(), T = o.t || 'sedan'; m.jitter = 0; carro(m, c, { ...o, hueco: 1, abierto: !quien, ruedas: false });
      if (!quien) dentro(m, o.int); else { for (const s of [0.36, -0.36]) { m.box(0.5, 0.16, 0.5, '#4a3a30', s, 0.72, -0.24, { j: 0 }); m.at(s, 0.84, -0.46, 0, (m) => m.box(0.48, 0.44, 0.12, '#5a4638', 0, 0, 0, { j: 0 }), -0.14); } m.add(una('vol', () => new THREE.TorusGeometry(0.17, 0.016, 6, 18)), '#1c1e22', 0.36, 1.08, 0.36, { r: [-0.5, 0, 0], j: 0 }); }
      if (quien) { const q = quien === 2; m.tube(0.19, 0.14, 0.42, q ? '#6b4a3a' : '#33383f', 0.36, 0.84, -0.3, { n: 10, s: [1, 1, 0.7] }); m.sph(0.17, q ? '#6b4a3a' : '#33383f', 0.36, 1.2, -0.3, { n: 10, s: [1.15, 0.5, 0.75] }); m.sph(0.1, '#a87f66', 0.36, 1.335, -0.27, { n: 12, s: [0.85, 1.12, 0.95] }); m.sph(0.108, q ? '#3a2a22' : '#26262a', 0.36, 1.37, -0.29, { n: 12, s: [0.95, 0.85, 1] }); for (const s of [-1, 1]) barra(m, [0.36 + s * 0.2, 1.16, -0.26], [0.36 + s * 0.13, 1.06, 0.26], 0.075, q ? '#6b4a3a' : '#33383f'); }
      const b = m.build(M); b.traverse((x) => { x.castShadow = true; x.userData.sinCaras = 1; }); G.add(b); const v = new THREE.Mesh(luna(T), quien ? this.vid : this.vid2); v.renderOrder = 2; G.add(v);
      const ru = [[0.8, 1.42], [-0.8, 1.42], [0.8, -1.42], [-0.8, -1.42]].map(([x, z]) => { const e = new THREE.Group(), q = new Mesher(); q.jitter = 0; rueda(q, 0, 0, 0); const r = q.build(M); r.traverse((x) => (x.userData.sinCaras = 1)); e.add(r); e.position.set(x, 0.35, z); G.add(e); return { e, r }; });
      const luz = { x: 0, y: -50, z: 0, c: new THREE.Color('#ffe2a8'), s: 0 }; W.lamps.push(luz); g.scene.add(G); return { G, ru, luz, v: 0, gi: 0 };
    };
    this.larga = anillo(this.col, [['playa', 1], ['calle'], ['campo'], ['norte', 1]], 1); this.corta = anillo(this.col, [['playa', 1], ['calle'], ['campo']]);
    this.L = FLOTA.map(([c, o], i) => ({ ...arma(c, o, 1 + (i % 2)), i, c, o, s: 0, es: 0, vmax: 8.4 + (i % 3) * 0.7, dt: 0 }));
    // el coche de Ada
    this.mio = arma('#3f6b60', { c2: '#e0d5b8' }, 0); this.caja = this.col.box(0, 0, 0.95, 2.35, 0, -9, -8, true); W.inter.push((this.e = { kind: 'coche', id: 'coche', x: 0, z: 0, y: 0, r: 2.9, label: 'El coche' })); this.en = ENTREGAS.map(([id, n, x, z, f]) => { const e = { kind: 'entrega', id, x, z, y: heightAt(x, z), r: 6, label: `Dejar las fiambreras`, off: true, n, f }; W.inter.push(e); return e; });
    // el taxi de Eddie, siempre en su sitio de la plaza
    const tx = (this.taxi = arma('#dba52c', { c2: '#2f3a36', int: { taxi: 1, tap: '#3f4a3c', tap2: '#55624d', puerta: '#4a4234' }, extra: (m) => { for (const s of [-1, 1]) for (let i = 0; i < 14; i++) m.box(0.012, 0.055, 0.1, i % 2 ? '#f0e6cf' : '#1d1f22', s * 0.926, 0.68, -1.3 + i * 0.1, { j: 0 }), m.box(0.012, 0.055, 0.1, i % 2 ? '#1d1f22' : '#f0e6cf', s * 0.926, 0.625, -1.3 + i * 0.1, { j: 0 }); } }, 0)); asienta(tx.G, ...TAXI); tx.ry = TAXI[2]; { const q = new Mesher(20); q.jitter = 0; tiritas(q); tx.tir = q.build(M); tx.tir.traverse((x) => (x.userData.sinCaras = 1)); tx.tir.visible = false; tx.G.add(tx.tir); } { const y = heightAt(TAXI[0], TAXI[1]); this.col.box(TAXI[0], TAXI[1], 0.95, 2.35, TAXI[2], y - 0.5, y + 1.35); }
    this.ruta = null; this.pon();
  }
  get S() { return this.g.S; }
  get on() { return !!this.g.coche; }
  sitio() { return (this.S.coche ||= { x: CASA_COCHE[0], z: CASA_COCHE[1], ry: CASA_COCHE[2], gas: 34 }); }
  // al empezar o al cambiar de partida
  pon() { const g = this.g; g.coche = false; this.taxi.tir.visible = !!g.S?.flags?.numero; this.pinta(); this.reparte(); }
  pinta() { const q = this.sitio(), [rx] = asienta(this.mio.G, q.x, q.z, q.ry); this.mio.rx = rx; this.mio.v = 0; const c = this.caja, y = heightAt(q.x, q.z); this.col.mueve(c, q.x, q.z, q.ry, y - 0.5, y + 1.35); Object.assign(this.e, { x: q.x, z: q.z, y }); this.e.label = this.S.tools?.includes('coche') ? 'Subir al coche' : 'El coche de mi madre'; for (const e of this.en) e.off = !(this.S.rep && this.S.rep.id === e.id); }
  abierta() { return !!this.S.flags?.b_barro; }
  reparte() {  const R = (this.ruta = this.abierta() ? this.larga : this.corta), n = this.L.length, act = this.activo(); this.par = [...(this.abierta() ? [[-2.5, FONDA.z]] : []), R.c1, [34, 113], R.c0].map(([x, z]) => cerca(R, x, z)); this.calle = this.par.length - 2; /* en la calle mayor sólo se aparca de noche: de día taparía el carril */ this.L.forEach((c, i) => { c.s = act ? ((i + 0.37) * R.L) / n + ((this.S.day || 0) * 37) % R.L : this.par[i % this.par.length] - (i >= this.par.length ? 13 : 0); c.s = ((c.s % R.L) + R.L) % R.L; c.v = act ? 6 : 0; c.rod = c.fijo = c.esp = 0; c.at = -9; c.es = act ? 0 : 1e9; c.ult = act ? -1 : i % this.par.length; c.lat = 0; this.coloca(c, 0); }); }
  activo() { const h = this.S.hour ?? 12; return h >= 6.4 && h < 22.2; }
  en_(R, s) { const i = Math.floor(s), f = s - i, a = R.p[((i % R.L) + R.L) % R.L], b = R.p[(((i + 1) % R.L) + R.L) % R.L]; return [lerp(a[0], b[0], f), lerp(a[1], b[1], f)]; }
  coloca(c, dt) {
    const R = this.ruta, a = this.en_(R, c.s - 1.42), b = this.en_(R, c.s + 1.42), ry = Math.atan2(b[0] - a[0], b[1] - a[1]), d = this.en_(R, c.s + 4), gi = clamp(angDiff(ry, Math.atan2(d[0] - b[0], d[1] - b[1])) * 1.1, -0.6, 0.6), w = c.lat || 0; c.x = (a[0] + b[0]) / 2 + Math.cos(ry) * w; c.z = (a[1] + b[1]) / 2 - Math.sin(ry) * w; c.ry = ry + (c.latv || 0) * 0.14; asienta(c.G, c.x, c.z, c.ry); this.gira(c, gi, dt);
  }
  gira(c, gi, dt) { c.gi = damp(c.gi, gi, 8, dt || 1); c.ph = (c.ph || 0) + (c.v * dt) / 0.35; c.ru.forEach((r, i) => { r.r.rotation.x = c.ph; if (i < 2) r.e.rotation.y = c.gi; }); const n = this.g.G.sky?.night ?? 0, h = this.S.hour ?? 12, on = (h < 7 || h > 18.3) && (c.v > 0.2 || c === this.mio && this.on); c.luz.s = on ? 1.5 : 0; if (on) { c.luz.x = c.G.position.x + Math.sin(c.ry) * 6; c.luz.z = c.G.position.z + Math.cos(c.ry) * 6; c.luz.y = heightAt(c.luz.x, c.luz.z) + 1.1; } void n; }
  // ¿se pisan dos coches? Las dos plantas giradas, con un palmo de holgura
  pisa(a, b, h = 0.03) { const A = this.planta(a), B = this.planta(b), dx = B.x - A.x, dz = B.z - A.z; if (dx * dx + dz * dz > 27) return false; for (const [u, v] of [[A.k, -A.s], [A.s, A.k], [B.k, -B.s], [B.s, B.k]]) { const r = (Q) => Math.abs(Q.k * u - Q.s * v) * 0.92 + Math.abs(Q.s * u + Q.k * v) * 2.34; if (Math.abs(dx * u + dz * v) > r(A) + r(B) + h) return false; } return true; }
  planta(c) { const ry = c.ry ?? this.sitio().ry; return { x: c.G.position.x, z: c.G.position.z, s: Math.sin(ry), k: Math.cos(ry) }; }
  // tal y como ha quedado, ¿toca a otro coche, a alguien de pie o a Leo? Sólo cuenta si con el paso se ha arrimado más
  choca(c, x0, z0) {
    for (const o of [...this.L, this.mio]) if (o !== c && this.pisa(c, o)) { const q = o.G.position; if (Math.hypot(c.x - q.x, c.z - q.z) < Math.hypot(x0 - q.x, z0 - q.z) - 1e-5) return o; }
    const g = this.g, s = Math.sin(c.ry), k = Math.cos(c.ry), t = (x, z) => { const dx = x - c.x, dz = z - c.z; return Math.abs(dx * k - dz * s) < 1.13 && Math.abs(dx * s + dz * k) < 2.58 && Math.hypot(dx, dz) < Math.hypot(x - x0, z - z0) - 1e-5; }; for (const n of g.vec?.todos || []) if (!n.esp && !n.home && n.p.root.visible && t(n.pos.x, n.pos.z)) return n; return !g.sala && !this.on && g.mode !== 'title' && t(g.player.pos.x, g.player.pos.z) ? 'leo' : null;
  }
  // rotonda ocupada, o con alguien esperando desde antes
  espera(c, R) { for (const [a, n] of R.zonas) { const f = (a - c.s - 2.7 + R.L * 2) % R.L, den = (o) => (o.s - a + R.L * 2) % R.L < n + 2.6 || (a - o.s + R.L * 2) % R.L < 2.6; if (f > 12 || den(c)) continue; if (this.L.some((o) => o !== c && den(o))) return f; } return 99; }
  // ¿viene alguien de cara en el tramo que haría falta para adelantar?
  deCara(c) { const s = Math.sin(c.ry), k = Math.cos(c.ry); return this.L.some((o) => { if (o === c) return false; const dx = o.x - c.x, dz = o.z - c.z, f = dx * s + dz * k; return f > -4 && Math.hypot(dx, dz) < (o.es > 1e8 ? 16 : 74) && Math.cos(angDiff(c.ry, o.ry)) < 0.2; }) || this.espera(c, this.ruta) < 12 || this.ruta.zonas.some(([a]) => (a - c.s + this.ruta.L * 2) % this.ruta.L < 22); }
  // lo que hay delante: gente, otros coches y el mío
  delante(c, w = 0) {
    const g = this.g, sn = Math.sin(c.ry), cs = Math.cos(c.ry); let D = 99, q = null; const ve = (x, z, r, k) => { const dx = x - c.x, dz = z - c.z, f = dx * sn + dz * cs, l = dx * cs - dz * sn - w; if (f > 0.5 && f < 20 && Math.abs(l) < 1.02 + r && f - r - 2.35 < D) { D = f - r - 2.35; q = k; } };
    if (!g.sala && g.mode !== 'title' && !this.on) ve(g.player.pos.x, g.player.pos.z, 0.35, 'leo'); for (const n of g.vec?.todos || []) if (!n.esp && !n.home && n.p.root.visible) ve(n.pos.x, n.pos.z, 0.3, n); for (const o of [...this.L, this.mio]) if (o !== c) { const x = o.G.position.x, z = o.G.position.z, r = o.ry ?? this.sitio().ry; for (const k of [-1.5, 0, 1.5]) ve(x + Math.sin(r) * k, z + Math.cos(r) * k, 0.95, o); } return [D, q];
  }
  update(dt) {
    if (this.quieto) return; /* los lleva numero.js */ const g = this.g, R = this.ruta, act = this.activo(); if (!this.S.flags) return; if (g.hora.on) { this.ruido(dt, 1e9); return; }
    if ((this.abierta() ? this.larga : this.corta) !== R && (g.sala || g.ui?.negro || g.auto)) return this.reparte();
    let cer = 1e9, qv = 0; const P = g.player.pos;
    for (const c of this.L) {
      const pr = this.en_(R, c.s + 9), h1 = Math.atan2(pr[0] - c.x, pr[1] - c.z), curva = Math.abs(angDiff(c.ry, h1)); let v = Math.min(c.vmax, curva > 0.9 ? 2.6 : curva > 0.35 ? 4.6 : 99); const [D, q] = this.delante(c); let pide = 0;
      if (c.es > 0) { if (act || c.es < 1e8) c.es -= dt; if (c.es > 1e8 && act) c.es = 2 + c.i * 7; v = 0; if (c.es < 0.1 && !act) c.es = 1e9; }
      else { if (D < 14) v = Math.min(v, Math.max(0, (D - 1.3) * 0.8)); if (D < 2 && c.v < 0.5) { c.esp = (c.esp || 0) + dt; if (c.esp > 2.5 && !c.pito) { c.pito = 1; if (q === 'leo' && !g.auto) { sfx('bocina', 0.7); if (!this.pitado && g.mode === 'play') { this.pitado = 1; g.ui.toast(PARADO[this.S.day % 2]); } } } if (c.esp > 3.5) pide = 1; } else { c.esp = Math.max(0, (c.esp || 0) - dt * 0.5); if (!c.esp) c.pito = 0; } }
      // rodear lo que no se aparta, si por el otro carril no viene nadie
      if (pide && !(c.rod > 0) && (!this.L.includes(q) || q.es > 1e8) && this.delante(c, 2.5)[0] > 11 && !this.alLado(c, 1) && !this.deCara(c)) c.rod = 3.2; if (c.rod > 0) { c.rod -= dt; if (this.delante(c, 2.5 - (c.lat || 0))[0] > 3) v = Math.max(v, 2.4); if (this.delante(c, -c.lat)[0] < 6) c.rod = Math.max(c.rod, 0.8); } const l0 = c.lat || 0; c.lat = l0 > 0.05 && !(c.rod > 0) && this.alLado(c) ? l0 : damp(l0, c.rod > 0 ? 2.5 : 0, 1.5, dt); c.latv = dt ? (c.lat - l0) / dt : 0;
      // de morros con otro a medio adelantar: marcha atrás hasta tener sitio, y a su carril
      c.fijo = c.v === 0 && !(c.es > 0) ? (c.fijo || 0) + dt : Math.max(0, (c.fijo || 0) - dt * 4); const cara = this.L.includes(q) && D < 3 && Math.cos(angDiff(c.ry, q.ry)) < -0.3; if (!(c.at > 0)) { c.at = (c.at || 0) - dt; if (c.at < -7 && (c.lat || 0) > 0.25 ? c.fijo > 2 : cara && c.fijo > 7) { c.at = 7; c.rod = 0; c.fijo = Math.min(c.fijo, 7); } }
      if (c.at > 0) { c.at -= dt; const x0 = c.x, z0 = c.z, s0 = c.s, l0 = c.lat, libre = this.delante(c, -l0)[0]; c.v = 0; if (libre > 3.5 && !this.alLado(c)) c.lat = Math.max(0, l0 - dt * 0.9); c.s = (c.s - 1.9 * dt + R.L) % R.L; this.coloca(c, 0); c.ph -= (1.9 * dt) / 0.35; if (this.choca(c, x0, z0)) { c.s = s0; c.lat = l0; this.coloca(c, 0); } if (c.lat < 0.05 && libre > 5) { c.at = 0; c.lat = 0; c.esp = 0; c.fijo = 0; } c.latv = 0; c.G.visible = Math.hypot(c.x - P.x, c.z - P.z) < 190; if (!g.sala && !this.on) this.empuja(c, P); continue; }
      if (c.fijo > 14 && (!act || this.lejos(c.x, c.z))) this.recoloca(c);
      const ro = this.espera(c, R); if (ro < 99) v = Math.min(v, Math.max(0, (ro - 0.3) * 0.8));
      for (let i = 0; i < this.par.length; i++) { const f = (this.par[i] - c.s + R.L) % R.L; if (f < 14 && c.ult !== i && !(c.es > 0) && !(act && i === this.calle)) { v = Math.min(v, f * 0.75 + 0.25); if (f < 0.5) { c.ult = i; c.es = act ? 9 + ((c.i * 13 + this.S.day * 7 + i * 5) % 17) : 1e9; if (Math.hypot(c.x - P.x, c.z - P.z) < 14 && !g.sala && !g.auto && g.mode === 'play') sfx('portazo', 0.35); } } }
      if (!act && !(c.es > 0) && c.ult < 0) c.ult = -1; c.v = damp(c.v, v, v > c.v ? 1.1 : 4.5, dt); if (c.v < 0.03) c.v = 0; const s0 = c.s, x0 = c.x, z0 = c.z; c.s = (c.s + c.v * dt) % R.L; if (c.v < 0.3) { c.lat = l0; c.latv = 0; } const d = Math.hypot(c.x - P.x, c.z - P.z); this.coloca(c, dt); if (c.v > 0 && this.choca(c, x0, z0)) { c.s = s0; c.lat = l0; c.v = 0; this.coloca(c, 0); } c.G.visible = d < 190 || g.mode === 'title'; if (d < cer && !(c.es > 0)) { cer = d; qv = c.v; } if (!g.sala && !this.on && d < 4) this.empuja(c, P);
    }
    if (!this.on) { asienta(this.mio.G, this.sitio().x, this.sitio().z, this.sitio().ry); } this.ruido(dt, this.on ? 0 : g.sala ? 1e9 : cer, this.on ? Math.abs(this.mio.v) : qv);
  }
  // ¿hay otro coche justo al lado, por dentro (-1) o por fuera (1)?
  alLado(c, k = -1) { const sn = Math.sin(c.ry), cs = Math.cos(c.ry); return [...this.L, this.mio].some((o) => { if (o === c) return false; const q = o.G.position, dx = q.x - c.x, dz = q.z - c.z, f = dx * sn + dz * cs, l = (dx * cs - dz * sn) * k; return Math.abs(f) < 5.4 && l > 0.2 && l < 3.8; }); }
  // que no se vea: lejos, o a la espalda de la cámara
  lejos(x, z) { const m = this.g.G.camera, e = m.matrixWorld.elements, dx = x - m.position.x, dz = z - m.position.z, d = Math.hypot(dx, dz); return this.g.sala ? true : d > 95 || (d > 22 && -(dx * e[8] + dz * e[10]) < -6); }
  // un coche atascado que nadie mira sigue su vuelta desde otro punto despejado
  recoloca(c) { const R = this.ruta, otros = [...this.L.filter((o) => o !== c), this.mio]; if (!this.activo()) { for (const [i, s] of this.par.entries()) { const [x, z] = this.en_(R, s); if (this.lejos(x, z) && otros.every((o) => Math.hypot(o.G.position.x - x, o.G.position.z - z) > 7)) { Object.assign(c, { s, lat: 0, latv: 0, rod: 0, at: -9, fijo: 0, esp: 0, v: 0, ult: i, es: 1e9 }); return this.coloca(c, 0); } } return void Object.assign(c, { v: 0, fijo: 0, es: 1e9 }); } /* de noche, a aparcar: en un sitio libre o donde le ha pillado */ for (let k = 40; k < R.L - 20; k += 7) { const s = (c.s + k) % R.L, [x, z] = this.en_(R, s); if (!this.lejos(x, z) || R.zonas.some(([a, n]) => (s - a + 6 + R.L) % R.L < n + 12) || otros.some((o) => Math.hypot(o.G.position.x - x, o.G.position.z - z) < 24) || (this.g.vec?.todos || []).some((n) => !n.home && Math.hypot(n.pos.x - x, n.pos.z - z) < 6)) continue; Object.assign(c, { s, lat: 0, latv: 0, rod: 0, at: -9, fijo: 0, esp: 0, v: 4, ult: -1 }); return this.coloca(c, 0); } c.fijo = 0; }
  empuja(c, p) { const dx = p.x - c.x, dz = p.z - c.z, cs = Math.cos(c.ry), sn = Math.sin(c.ry), u = dx * cs - dz * sn, w = dx * sn + dz * cs, a = 1.22 - Math.abs(u), b = 2.6 - Math.abs(w); if (a <= 0 || b <= 0 || p.y > c.G.position.y + 1.2) return; const U = a < b ? Math.sign(u || 1) * 1.22 : u, V = a < b ? w : Math.sign(w || 1) * 2.6; p.x = c.x + U * cs + V * sn; p.z = c.z - U * sn + V * cs; }
  ruido(dt, d, v = 0) { audio.motor?.(d > 60 || this.g.auto ? 0 : (this.on ? 0.05 : 0.09 / (1 + (d / 7) ** 2)), 38 + v * 5.2 - Math.floor(v / 5) * 15); }

  // ---------- el mío ----------
  async usa() {
    const g = this.g, S = g.S, q = this.sitio(); if (this.on) return this.baja();
    if (!S.tools.includes('coche')) {
      if (!S.flags.cochevisto) { S.flags.cochevisto = 1; await g.piensa('~ El coche de mi madre seguía donde lo dejó, con dos ruedas encima de la hierba. En el asiento de atrás había una manta doblada y un mapa de la isla. Alguien había dibujado en el mapa una carretera que daba la vuelta entera.\n~ Giré la llave. No pasó nada. Miré el asiento de al lado, como si alguien fuera a decir algo.'); }
      if (!S.rel.sunny?.met) return g.piensa('~ La batería estaba muerta. Necesitaba a alguien que entendiera de motores.'); if (!(await g.cosas.si('~ Sunny me había dicho que una batería nueva costaba doce dólares. «Montarla es gratis. Me gusta cómo suenan cuando vuelven.»', 'Llamar a Sunny (1 hora, $12)', 'Otro día'))) return; if (S.money < 12) return g.piensa('~ Conté el dinero encima del capó. No me llegaba.');
      g.dinero(-12); await g.ui.fade(true, '', 0.5); g.avanza(1); sfx('clac'); await g.ui.lee(['Sunny vino en bicicleta con la batería en la cesta. Tardó menos en cambiarla que en quitarle el polvo al salpicadero.', '«Tu madre venía a que se lo mirase mi padre. Decía que hacía un ruido. No hacía ninguno. Yo creo que venía a hablar.»', 'El motor tosió tres veces y arrancó.']); await g.ui.fade(false, '', 0.5); S.tools.push('coche'); g.trama.toca?.('coche', 'arranca'); sfx('done'); g.ui.toast('Ya puedo conducir el coche de mi madre'); this.pinta(); return g.save();
    }
    if (q.gas <= 0) { if (!(await g.cosas.si('~ La aguja de la gasolina estaba tumbada del todo. Tarde o temprano pasaría alguien.', 'Esperar a que pase alguien (1 hora, $2)', 'Dejarlo aquí'))) return; if (S.money < 2) { await g.piensa('~ Pasó uno de los del pueblo y me llenó un bidón. No quiso mirar cuando le enseñé los bolsillos.'); } else g.dinero(-2); await g.ui.fade(true, '', 0.4); g.avanza(1); q.gas = 30; await g.ui.fade(false, '', 0.4); return g.save(); }
    return this.sube();
  }
  sube() { const g = this.g, P = g.player, q = this.sitio(); if (g.sala || g.mode !== 'play') return; g.juegos.apear(true); this.caja.off = true; g.coche = true; P.speed = 0; P.swim = false; this.mio.v = 0; this.mio.ry = q.ry; this.va = { x: q.x, z: q.z, ry: q.ry }; sfx('portazo', 0.5); this.asiento(1); g.cam.yaw = q.ry + PI; g.cam.idle = 9; if (!g.auto) setTimeout(() => this.on && sfx('arranque', 0.6), 260); }
  asiento(ini) { const P = this.g.player, V = this.va, t = new THREE.Vector3(0.36, 0.1, -0.33).applyQuaternion(this.mio.G.quaternion).add(this.mio.G.position); if (ini) this.g.desliza(t.x, t.y, t.z); P.pos.copy(t); P.yaw = P.md = V.ry; P.ground = true; P.vy = 0; }
  baja(q) {
    const g = this.g, P = g.player, V = this.va; if (!this.on) return; g.coche = false; g.ui.crono(null); Object.assign(this.sitio(), { x: V.x, z: V.z, ry: V.ry }); this.mio.v = 0; this.caja.off = false; this.pinta(); if (!q) sfx('portazo', 0.6);
    // por la puerta del conductor; si da contra algo, por la otra, y si no por detrás
    for (const [u, w] of [[1.5, 0.1], [-1.5, 0.1], [1.5, -1.6], [-1.5, -1.6], [0, -3], [0, 3]]) { const x = V.x + u * Math.cos(V.ry) + w * Math.sin(V.ry), z = V.z - u * Math.sin(V.ry) + w * Math.cos(V.ry), h = heightAt(x, z); if (this.col.blocked(x, z, 0.3) || h < waterLevel(x, z) || Math.abs(h - this.mio.G.position.y) > 1.2) continue; if (!q) g.desliza(x, h, z); P.pos.set(x, h, z); break; } P.p.root.rotation.set(0, P.yaw, 0); P.speed = 0;
  }
  // gas y freno con arriba y abajo; el volante, a los lados
  conduce(dt) {
    const g = this.g, I = g.inp, V = this.va, c = this.mio, q = this.sitio(), vivo = g.mode === 'play', gas = vivo && q.gas > 0 ? clamp(I.y, -1, 1) : 0, asf = this.firme(V.x, V.z), mx = (I.run ? 15 : 11) * (asf ? 1 : 0.42);
    if (gas > 0.08) c.v = damp(c.v, c.v < 0 ? 0 : mx * gas, c.v < 0 ? 5 : 0.85, dt); else if (gas < -0.08) c.v = c.v > 0.3 ? damp(c.v, -0.5, 3.4, dt) : damp(c.v, -3.6 * -gas, 1.6, dt); else { c.v = damp(c.v, 0, vivo ? 0.7 : 5, dt); if (Math.abs(c.v) < 0.12) c.v = 0; } if (c.v > mx) c.v = damp(c.v, mx, 2.2, dt);
    const vol = vivo ? -I.x : 0; c.vo = damp(c.vo || 0, vol, 6, dt); const giro = c.vo * lerp(0.56, 0.2, clamp(Math.abs(c.v) / 14)); V.ry += (Math.tan(giro) * c.v * dt) / 2.84; const s = Math.sin(V.ry), k = Math.cos(V.ry), ox = V.x, oz = V.z, or = V.ry; V.x += s * c.v * dt; V.z += k * c.v * dt;
    // tres círculos a lo largo: lo que toca, empuja y frena
    let cho = 0; for (const w of [1.5, -1.5, 0]) { const p = { x: V.x + s * w, y: c.G.position.y, z: V.z + k * w }, x = p.x, z = p.z; this.col.resolve(p, 0.92, 0.3); for (const o of this.L) { const dx = p.x - o.x, dz = p.z - o.z; if (Math.hypot(dx, dz) > 5) continue; for (const e of [-1.5, 0, 1.5]) { const ex = o.x + Math.sin(o.ry) * e, ez = o.z + Math.cos(o.ry) * e, d = Math.hypot(p.x - ex, p.z - ez); if (d < 1.85 && d > 0.01) { p.x = ex + ((p.x - ex) / d) * 1.85; p.z = ez + ((p.z - ez) / d) * 1.85; } } } const d = Math.hypot(p.x - x, p.z - z); if (d > 0.001) { V.x += p.x - x; V.z += p.z - z; cho = Math.max(cho, d); } }
    const ade = Math.sign(c.v || 1) * 2.5, hx = V.x + s * ade, hz = V.z + k * ade, dh = (heightAt(hx, hz) - heightAt(V.x, V.z)) / 2.5; if (waterLevel(hx, hz) > heightAt(hx, hz) + 0.12 || Math.abs(dh) > 0.72) { V.x = ox; V.z = oz; if (Math.abs(c.v) > 2) this.golpe(c.v); c.v *= -0.15; } else if (cho > 0.004) { const f = Math.hypot(V.x - ox, V.z - oz) / Math.max(1e-4, Math.abs(c.v * dt)); if (f < 0.75) { if (Math.abs(c.v) > 3) this.golpe(c.v); c.v *= f < 0.3 ? 0.3 : 0.9; } }
    // a la gente no se la atropella: el coche se para solo
    for (const n of g.vec.todos) if (!n.esp && !n.home && n.p.root.visible) { const dx = n.pos.x - V.x, dz = n.pos.z - V.z, f = (dx * s + dz * k) * Math.sign(c.v || 1), l = dx * k - dz * s; if (f > 0 && f < 3.3 + Math.abs(c.v) * 0.45 && Math.abs(l) < 1.35) { if (Math.abs(c.v) > 2.5 && g.time - (this.fr || -9) > 6) { this.fr = g.time; sfx('bocina', 0.5); } c.v = damp(c.v, 0, 9, dt); if (f < 3) { c.v = 0; V.x = ox; V.z = oz; V.ry = or; } } }
    c.ry = V.ry; asienta(c.G, V.x, V.z, V.ry); this.gira(c, giro, dt); this.asiento(); const P = g.player; P.speed = 0; q.x = V.x; q.z = V.z; q.ry = V.ry; if (Math.abs(c.v) > 0.3) { const a = q.gas; q.gas = Math.max(0, q.gas - Math.abs(c.v) * dt * 0.032); if (a > 12 && q.gas <= 12) g.ui.toast('Queda poca gasolina'); if (a > 0 && !q.gas) { sfx('no'); g.ui.toast('Me he quedado sin gasolina'); } if (!asf && Math.random() < dt * Math.abs(c.v) * 2) g.amb.puff(V.x - s * 1.8, c.G.position.y + 0.1, V.z - k * 1.8, 2, '#a99a7c', { v: 0.6, s: 0.16 }); }
    const f = Math.abs(c.v) > 1.5; if (f && g.cam.idle > 0.8) g.cam.yaw += angDiff(g.cam.yaw, V.ry + (c.v < 0 ? 0 : PI)) * Math.min(1, dt * (c.v < 0 ? 0 : 2.4)); if (Math.abs(I.x) + Math.abs(I.y) > 0.1) g.cam.idle = Math.max(g.cam.idle, 1); g.ui.crono(`${Math.round(Math.abs(c.v) * 3.6)} km/h`, `Gasolina ${Math.ceil(q.gas)} %`); this.g.lodo = false;
    P.p.update(dt, { sit: 1, look: [clamp(c.vo * 0.5, -0.6, 0.6), 0], arms: [-0.78 - c.vo * 0.2, -0.1, -0.5, 0, -0.78 + c.vo * 0.2, -0.1, -0.5, 0, 0.9, 0.9] });
  }
  firme(x, z) { const s = splatAt; return s(x, z, 1) > 0.4 || s(x, z, 3) > 0.4 || s(x, z, 0) > 0.5; }
  golpe(v) { if (this.g.time - (this.gt || -9) < 0.5) return; this.gt = this.g.time; sfx('golpe', clamp(Math.abs(v) / 9)); }
  // con el coche casi parado se puede bajar; si al lado hay un surtidor o una entrega, eso antes
  foco() { if (Math.abs(this.mio.v) > 3) return null; const V = this.va; for (const e of this.g.G.world.inter) if ((e.kind === 'surtidor' || e.kind === 'entrega') && !e.off && Math.hypot(e.x - V.x, e.z - V.z) < (e.kind === 'entrega' ? 8 : 5) && !(e.kind === 'surtidor' && this.sitio().gas > 96)) return e; return { kind: 'coche', id: 'coche', x: V.x, z: V.z, label: 'Bajar del coche' }; }
  get cabeza() { return this.mio.G.quaternion; }

  // ---------- la gasolinera y los recados ----------
  async surtidor() {
    const g = this.g, S = g.S, q = this.sitio(); if (!S.tools.includes('coche')) return g.piensa('~ El surtidor marcaba tres dólares con siete centavos. Nadie había puesto el contador a cero. Al lado, en un tarro de pepinillos, la gente dejaba el dinero.'); if (Math.hypot(q.x + 2.5, q.z + 99.3) > 9) return g.piensa('~ La manguera llegaba hasta donde llegaba. Tenía que arrimar el coche.'); if (q.gas > 96) return g.piensa('~ El depósito estaba lleno. Le di un golpecito al tarro, por educación.');
    const p = Math.max(0.5, Math.round((100 - q.gas) * 0.03 * 4) / 4); if (!(await g.cosas.si('~ «Sírvase usted y pague en el tarro. Le estoy viendo.» No había nadie. El cartel tenía pintados dos ojos.', `Llenar el depósito ($${p.toFixed(2)})`, 'Seguir con lo que hay'))) return; if (S.money < p) return g.piensa('~ No me llegaba. Los dos ojos del cartel no dijeron nada.'); sfx('agua', 0.5); g.dinero(-p); q.gas = 100; g.avanza(0.1); g.save();
  }
  async encargo() {
    const g = this.g, S = g.S; if (S.rep) return g.piensa(`~ Las fiambreras ya estaban en el maletero. Había que llevarlas a ${this.en.find((e) => e.id === S.rep.id).n}.`); if (S.flags.repdia === S.day) return g.piensa('~ En la libreta de los encargos había una raya y, debajo, la fecha de mañana.'); if (!S.tools.includes('coche')) return g.piensa('~ «SE BUSCA quien lleve comidas. Con coche. Con coche que arranque.» Lo segundo lo habían subrayado.'); if (S.hour > 19) return g.piensa('~ A esas horas ya no salían comidas.');
    const e = this.en[S.day % this.en.length]; if (!(await g.cosas.si(`~ En la libreta de los encargos ponía: «Cuatro fiambreras para ${e.n}. Que lleguen calientes. Que lleguen cuatro».`, 'Llevarlas ($5)', 'Hoy no'))) return; S.rep = { id: e.id, d: S.day }; S.flags.repdia = S.day; sfx('clac'); this.pinta(); g.ui.toast(`Entrega: ${e.n}`); g.save();
  }
  async entrega(e) { const g = this.g, S = g.S, q = this.sitio(); if (Math.hypot(q.x - e.x, q.z - e.z) > 16) return g.piensa('~ Las fiambreras estaban en el maletero, y el maletero estaba en otra parte.'); if (this.on) this.baja(); const frio = S.day !== S.rep.d; S.rep = null; this.pinta(); await g.piensa(e.f); g.dinero(frio ? 3 : 5); g.avanza(0.15); g.sube('labia', 2, 'abuela'); g.save(); }
}
export const CASA_COCHE = [-62, 102.7, PI / 2]; // donde lo dejó ella, con dos ruedas en la hierba
