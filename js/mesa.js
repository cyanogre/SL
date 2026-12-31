// Comer y beber de verdad: la cuchara entra en el plato, sale llena y llega a la boca. Las manos siguen a los cubiertos.
import * as THREE from '../vendor/three.module.min.js';
import { Mesher } from './mesher.js';
import { clamp, lerp } from './util.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), UP = V(0, 1, 0);
// pieza torneada: perfil [radio, altura, color]
export function torno(mats, P, n = 22) {
  const g = new THREE.LatheGeometry(P.map(([r, y]) => new THREE.Vector2(r, y)), n), C = new Float32Array(g.attributes.position.count * 3), c = new THREE.Color(); for (let i = 0, k = 0; i <= n; i++) for (const p of P) { c.set(p[2]); C[k++] = c.r; C[k++] = c.g; C[k++] = c.b; } g.setAttribute('color', new THREE.BufferAttribute(C, 3)); const m = new THREE.Mesh(g, mats.base); m.castShadow = m.receiveShadow = true; return m;
}
const LOZA = '#efe9d8', SOMBRA = '#dcd3bd', FILO = '#a93d2e', CALDO = '#c98a35';
// curva suave que pasa por todos los puntos; «q» marca los que se paran
function curva(K, u) {
  let i = 1; while (i < K.length - 1 && K[i].t < u) i++; const a = K[i - 1], b = K[i], z = K[i - 2], c = K[i + 1], h = b.t - a.t, s = clamp((u - a.t) / h), s2 = s * s, s3 = s2 * s, A = 2 * s3 - 3 * s2 + 1, B = s3 - 2 * s2 + s, C = 3 * s2 - 2 * s3, D = s3 - s2;
  const f = (p, q, r, w) => { const ta = a.q || !z ? 0 : ((q - p) / (a.t - z.t) + (r - q) / h) / 2, tb = b.q || !c ? 0 : ((r - q) / h + (w - r) / (c.t - b.t)) / 2; return A * q + B * h * ta + C * r + D * h * tb; };
  return ['x', 'y', 'z', 'g', 'i'].reduce((o, k) => { o[k] = f(z?.[k] ?? 0, a[k], b[k], c?.[k] ?? 0); return o; }, {});
}
export class Mesa {
  constructor(g) {
    this.g = g; const M = g.G.mats, sc = g.scene, hz = (f) => { const m = new Mesher(20); m.jitter = 0; f(m); return m.build(M); }, pon = (o) => { o.visible = false; sc.add(o); return o; };
    // plato hondo, hueco, sobre uno llano, con el caldo aparte para que baje
    const B = new THREE.Group(); B.add(torno(M, [[0, 0, SOMBRA], [0.1, 0, SOMBRA], [0.165, 0.013, LOZA], [0.17, 0.016, LOZA], [0.163, 0.019, LOZA], [0.1, 0.009, SOMBRA], [0, 0.009, SOMBRA]]), torno(M, [[0.05, 0.009, SOMBRA], [0.054, 0.016, SOMBRA], [0.1, 0.034, LOZA], [0.124, 0.06, LOZA], [0.128, 0.066, FILO], [0.128, 0.068, FILO], [0.122, 0.068, FILO], [0.119, 0.062, LOZA], [0.094, 0.036, LOZA], [0.05, 0.021, SOMBRA], [0, 0.019, SOMBRA]]));
    this.caldo = new THREE.Group(); this.caldo.add(torno(M, [[0.95, 0, '#b87a2c'], [1, 0.001, CALDO], [0.6, 0.0014, CALDO], [0, 0.0014, '#d49a45']])); this.tropo = hz((m) => { for (let i = 0; i < 7; i++) m.box(0.018, 0.009, 0.018, ['#e2b25a', '#7a8a4a', '#d9793a'][i % 3], Math.cos(i * 2.4) * 0.028 * Math.sqrt(i + 0.4), 0, Math.sin(i * 2.4) * 0.028 * Math.sqrt(i + 0.4), { r: [0, i, 0], j: 0 }); }); B.add(this.caldo, this.tropo); this.bol = pon(B); this.nivel(1);
    // cuchara: pala hueca a nivel y mango que sube hacia la mano; el cero es el centro de la pala
    const cuch = () => { const G = new THREE.Group(), p = torno(M, [[0, -0.007, '#a5a8a8'], [0.013, -0.0055, '#b3b6b5'], [0.02, 0, '#d3d6d4'], [0.018, 0.0005, '#d3d6d4'], [0.011, -0.004, '#8d9091'], [0, -0.0052, '#8d9091']], 14); p.scale.set(0.92, 1, 1.4); G.add(p, this.mango()); return G; }, L = (k) => { const G = new THREE.Group(), p = torno(M, [[0.95, 0, CALDO], [1, 0.0006, CALDO], [0, 0.0016, '#d9a04c']], 12); p.scale.set(0.0165, 1, 0.0245); G.add(p); void k; return G; };
    this.cuch = pon(cuch()); this.cuch.scale.setScalar(1.45); this.carga = L(); this.cuch.add(this.carga); this.carga.visible = false;
    this.tene = pon((() => { const G = hz((m) => { m.box(0.017, 0.003, 0.016, '#c4c8c6', 0, -0.0015, -0.018, { j: 0 }); for (let i = -1.5; i < 2; i++) m.box(0.0026, 0.0028, 0.034, '#d3d6d4', i * 0.0048, -0.0012, 0.006, { j: 0 }); }), W = new THREE.Group(); W.add(G, this.mango()); return W; })()); this.tene.scale.setScalar(1.45); this.trozo = hz((m) => { m.box(0.018, 0.014, 0.018, '#ffffff', 0, -0.004, 0.012, { j: 0 }); }); this.tene.add(this.trozo); this.trozo.visible = false;
    // servicio puesto en la mesa: servilleta y cubierto
    this.serv = pon(hz((m) => { m.box(0.12, 0.004, 0.2, '#efe6cf', 0, 0, 0, { j: 0 }); m.box(0.12, 0.0045, 0.008, FILO, 0, 0, 0.085, { j: 0 }); }));
    // vaso bajo, de cristal, con lo que quede dentro
    this.vaso = pon(new THREE.Group()); const cr = torno(M, [[0, 0.004, '#93a7a6'], [0.029, 0, '#a9bcba'], [0.034, 0.02, '#c3d2cf'], [0.037, 0.088, '#dfe9e6'], [0.034, 0.088, '#dfe9e6'], [0.031, 0.02, '#93a7a6'], [0, 0.016, '#93a7a6']], 14); this.licor = torno(M, [[0.0325, 0, '#a5541f'], [0.033, 0.001, '#c4702c'], [0, 0.001, '#d28a45']], 14); this.vaso.add(cr, this.licor);
  }
  mango() { const m = new Mesher(20); m.jitter = 0; let y = 0.001, z = -0.024; for (let i = 0; i < 6; i++) { const a = [0.62, 0.5, 0.3, 0.2, 0.12, 0.06][i], l = 0.02; m.at(0, y + (Math.sin(a) * l) / 2, z - (Math.cos(a) * l) / 2, 0, (m) => m.box([0.006, 0.0055, 0.006, 0.008, 0.01, 0.011][i], 0.0032, l + 0.003, i > 4 ? '#c9cccb' : '#b9bcbb', 0, -0.0016, 0, { j: 0 }), a); y += Math.sin(a) * l; z -= Math.cos(a) * l; } this.puno = V(0, y - 0.012, z + 0.026); return m.build(this.g.G.mats); }
  nivel(k) { this.lleno = k; const y = lerp(0.026, 0.055, k), r = lerp(0.062, 0.112, k ** 0.8); this.caldo.position.y = y; this.caldo.scale.set(r, 1, r); this.caldo.visible = k > 0.02; this.tropo.visible = k > 0.3; this.tropo.position.y = y - 0.004; this.tropo.scale.setScalar(lerp(0.6, 1, k)); }
  ejes() { const y = this.g.player.yaw; return [V(Math.sin(y), 0, Math.cos(y)), V(Math.cos(y), 0, -Math.sin(y))]; } // delante, izquierda
  // servilleta y cubierto puestos, a la derecha del plato
  pone(B, k) { const [f, l] = this.ejes(), y = this.g.player.yaw, c = this.con(k); this.B = V(...B); this.k = k; this.serv.visible = !!c; if (c) { this.serv.position.copy(this.B).addScaledVector(l, -0.24); this.serv.rotation.set(0, y, 0); c.visible = true; c.position.copy(this.serv.position).addScaledVector(f, 0.06); c.position.y += 0.012; c.rotation.set(0, y, 0); } }
  con(k) { return k === 'hamburguesa' ? null : /^(bol|guiso|compota)/.test(k) ? this.cuch : this.tene; }
  quita() { for (const o of [this.cuch, this.tene, this.serv, this.vaso]) o.visible = false; this.carga.visible = this.trozo.visible = false; this.t = null; }
  empieza(color) { this.t = 0; this.n = 0; if (color) this.trozo.traverse((o) => { if (o.geometry) { const a = o.geometry.attributes.color, c = new THREE.Color(color); for (let i = 0; i < a.count; i++) a.setXYZ(i, c.r, c.g, c.b); a.needsUpdate = true; } }); }
  coloca(o, tip, gi, inc, f, l) { // pala en «tip», mirando a «gi» (0 al frente, positivo a la izquierda) e inclinada «inc»
    const d = f.clone().multiplyScalar(Math.cos(gi)).addScaledVector(l, Math.sin(gi)).multiplyScalar(Math.cos(inc)).addScaledVector(UP, Math.sin(inc)), x = UP.clone().cross(d).normalize(), y = d.clone().cross(x); o.position.copy(tip); o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, d)); o.updateMatrixWorld(true); return o.localToWorld(this.puno.clone());
  }
  // una cucharada: entra por el lado de acá, barre hacia allá, sube a nivel, va a la boca y vuelve
  get T() { return 3.3; }
  cucharada(dt) {
    const u = ((this.t += dt) % this.T) / this.T, bol = this.k === 'bol' || /guiso|compota/.test(this.k), o = this.con(this.k), B = this.B; let abre = 0;
    const cae = clamp((u - 0.5) / 0.08) * clamp((0.74 - u) / 0.1), mano = (p) => {
      const [f, l] = this.ejes(), M = p.boca(), A = (t, P, g, i, q) => ({ t, x: P.x, y: P.y, z: P.z, g, i, q }), b = (y, z, x = 0) => B.clone().addScaledVector(UP, y).addScaledVector(f, z).addScaledVector(l, x), bo = (z, y = 0) => M.clone().addScaledVector(f, z).addScaledVector(UP, y), h = lerp(0.03, 0.05, this.lleno);
      const K = bol ? [A(0, b(0.13, -0.03, -0.02), 0.5, -0.25, 1), A(0.1, b(h, -0.045), 0.45, -0.5), A(0.21, b(h, 0.035), 0.5, -0.34), A(0.31, b(0.12, 0.02), 0.7, 0), A(0.5, bo(0.09, -0.02), 2.0, 0), A(0.58, bo(0.016, -0.004), 2.1, 0.06, 1), A(0.66, bo(0.02, 0.002), 2.1, 0.16, 1), A(0.74, bo(0.1, -0.02), 1.9, -0.05), A(1, b(0.13, -0.03, -0.02), 0.5, -0.25, 1)] : [A(0, b(0.12, -0.03, -0.02), 0.5, -0.45, 1), A(0.13, b(0.034, -0.02 + this.n * 0.012), 0.45, -0.85, 1), A(0.19, b(0.036, -0.02 + this.n * 0.012), 0.45, -0.8, 1), A(0.3, b(0.12, 0), 0.7, -0.1), A(0.5, bo(0.09, -0.015), 2.0, 0), A(0.58, bo(0.008, -0.002), 2.1, 0.04, 1), A(0.65, bo(0.008, 0), 2.1, 0.06, 1), A(0.73, bo(0.1, -0.02), 1.9, -0.05), A(1, b(0.12, -0.03, -0.02), 0.5, -0.45, 1)];
      const c = curva(K, u), R = this.coloca(o, V(c.x, c.y, c.z), c.g, c.i, f, l), izq = B.clone().addScaledVector(l, 0.2).addScaledVector(f, -0.07); return { R, pL: { T: izq, up: UP, dir: f.clone().addScaledVector(l, -0.75) }, codo: 0.42 };
    };
    const ca = bol ? this.carga : this.trozo; ca.visible = u > 0.17 && u < 0.62; abre = u > 0.47 && u < 0.6 ? 1 : 0; if (bol && u > 0.2 && this.sorbo !== Math.floor(this.t / this.T)) { this.sorbo = Math.floor(this.t / this.T); this.nivel(Math.max(0, this.lleno - 0.17)); } this.n = Math.floor(this.t / this.T);
    const cerca = clamp((u - 0.3) / 0.22) * clamp((0.9 - u) / 0.2), s = cerca * cerca * (3 - 2 * cerca); return { sit: 1, bow: lerp(0.17, 0.3, s), look: [0, lerp(0.34, 0.1, s) + cae * 0.05], arms: [-0.6, -0.06, -1.1, 0, -0.6, -0.1, -1.0, 0, 1.95, 0.35], mano, abre };
  }
  // la hamburguesa, con las dos manos
  bocado(dt, pan) {
    const u = ((this.t += dt) % this.T) / this.T, K0 = clamp((u - 0.12) / 0.32), K1 = clamp((0.95 - u) / 0.3), s = Math.min(K0 * K0 * (3 - 2 * K0), K1 * K1 * (3 - 2 * K1)), mano = (p) => { const [f, l] = this.ejes(), M = p.boca(), C = this.B.clone().addScaledVector(UP, 0.15).addScaledVector(f, -0.05).lerp(M.addScaledVector(f, 0.052).addScaledVector(UP, -0.012), s); pan.position.copy(C).addScaledVector(UP, -0.045); pan.rotation.set(0, this.g.player.yaw, 0); pan.rotateX(-0.28 * s); return { R: C.clone().addScaledVector(l, -0.075).addScaledVector(UP, -0.012), L: C.clone().addScaledVector(l, 0.075).addScaledVector(UP, -0.012), codo: 0.75 }; };
    return { sit: 1, bow: lerp(0.14, 0.24, s), look: [0, lerp(0.26, 0.06, s)], arms: [-0.7, 0.05, -1.3, 0.2, -0.7, 0.05, -1.3, 0.2, 0.75, 0.75], mano, abre: u > 0.33 && u < 0.5 };
  }
  // un trago despacio: del mostrador a la boca, y el vaso se inclina lo que le queda dentro
  trago(dt, T = 4.2) {
    const u = ((this.t += dt) % T) / T, K = (a, b) => { const k = clamp((u - a) / (b - a)); return k * k * (3 - 2 * k); }, s = K(0.12, 0.4) * (1 - K(0.62, 0.92)), inc = K(0.36, 0.48) * (1 - K(0.56, 0.68)), q = this.quedan ?? 1; if (inc > 0.6 && !this.beb) { this.beb = 1; this.quedan = Math.max(0.15, q - 0.28); } if (inc < 0.1) this.beb = 0; this.licor.position.y = 0.018 + 0.05 * q; this.licor.scale.setScalar(1); this.licor.scale.y = 1;
    const mano = (p) => { const [f, l] = this.ejes(), M = p.boca(), a = 0.12 * s + inc * lerp(0.95, 0.55, q), up = UP.clone().multiplyScalar(Math.cos(a)).addScaledVector(f, -Math.sin(a)), fr = f.clone().multiplyScalar(Math.cos(a)).addScaledVector(UP, Math.sin(a)), alto = M.clone().addScaledVector(f, 0.012 + (1 - inc) * 0.03).addScaledVector(UP, -0.006 - (1 - inc) * 0.02).addScaledVector(up, -0.088).addScaledVector(fr, 0.036), P = this.B.clone().lerp(alto, s), o = this.vaso; o.position.copy(P); o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(l, up, fr.clone())); return { R: P.clone().addScaledVector(up, 0.042).addScaledVector(l, -0.034).addScaledVector(fr, 0.004), pL: { T: this.B.clone().addScaledVector(l, 0.2).addScaledVector(f, 0), up: UP, dir: f.clone().addScaledVector(l, -1.4) }, codo: 0.6 }; };
    return { sit: 1, bow: 0.14 * (1 - s * 0.7), look: [0, 0.12 * (1 - s) - 0.2 * inc], arms: [-0.7, 0, -1.2, 0, -0.7, -0.1, -1.0, 0, 1.15, 0.35], mano };
  }
}
