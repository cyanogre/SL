// Habitantes: personas con esqueleto modeladas a partir de las láminas de arte/referencias, y los gatos de la isla.
import * as THREE from '../vendor/three.module.min.js';
import { Mesher } from './mesher.js';
import { PixelPass, px } from './pixel.js';
import { clamp, damp, lerp } from './util.js';

let mats, outline;
export function initActors(m) {
  mats = { base: m.base, glow: m.glow, sway: m.sway };
  // contorno de un píxel exacto, con el color de cada pieza oscurecido
  outline = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide });
  outline.onBeforeCompile = (s) => { s.uniforms.uPx = px.uPx; s.vertexShader = 'uniform vec2 uPx;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n vec4 on=projectionMatrix*modelViewMatrix*vec4(normal,0.); gl_Position.xy+=normalize(on.xy+1e-5)*uPx*gl_Position.w; vColor*=vec3(.20,.13,.20);'); };
}
const PI = Math.PI, GD = [3.4, 2.3, 1.9, 2.2]; // duración de los gestos de espera
const suave = (u) => { const x = clamp(u); return x * x * (3 - 2 * x); }, giro = (a, b) => { let d = (b - a) % (PI * 2); if (d > PI) d -= PI * 2; if (d < -PI) d += PI * 2; return d; };
const V3 = (x, y, z) => new THREE.Vector3(x, y, z), Q4 = () => new THREE.Quaternion();
const BONES = ['pelvis', 'spine1', 'spine2', 'spine3', 'neck', 'head', 'clavL', 'armL', 'foreL', 'handL', 'fingL', 'clavR', 'armR', 'foreR', 'handR', 'fingR', 'thighL', 'calfL', 'footL', 'ballL', 'thighR', 'calfR', 'footR', 'ballR', 'mangaL', 'mangaR', 'peloA', 'peloB', 'medL', 'punL', 'medR', 'punR'];
const UP = [-1, 0, 1, 2, 3, 4, 3, 6, 7, 8, 9, 3, 11, 12, 13, 14, 0, 16, 17, 18, 0, 20, 21, 22, 8, 13, 5, 5, 10, 28, 15, 30];
// Hechuras: separación de los brazos en reposo, zancada (falda) y balanceo de la cabeza
const HECHURA = {
  leo: { ab: 0.17, paso: 1 }, vera: { ab: 0.24, paso: 0.9 }, rox: { ab: 0.17, paso: 0.95 }, iris: { ab: 0.24, paso: 0.8 }, odile: { ab: 0.22, paso: 0.6, giro: 0.8 }, clara: { ab: 0.2, paso: 0.72 }, sunny: { ab: 0.2, paso: 1.05 },
  lena: { ab: 0.24, paso: 0.62, giro: 0.7 }, bell: { ab: 0.26, paso: 0.78 }, gus: { ab: 0.22, paso: 0.78 }, nell: { ab: 0.28, paso: 0.5 }, benny: { ab: 0.2, paso: 0.95 }, lasalle: { ab: 0.18, paso: 0.62 }, dorian: { ab: 0.24, paso: 0.95 }, vivian: { ab: 0.2, paso: 0.66, giro: 1.2 },
};
export const GENTE = ['leo', 'vera', 'odile', 'rox', 'clara', 'iris', 'sunny', 'lena', 'bell', 'gus', 'nell', 'benny', 'lasalle', 'dorian'];
// quien no tiene modelo propio comparte cuerpo con otro (y textura propia si está en PROPIA)
export const COMO = { sereno: 'lasalle', vivian: 'lena' }, PROPIA = [];
const DATA = {}; let hull;

async function picture(url, near) { const i = new Image(); i.src = url; await i.decode(); const t = new THREE.Texture(i); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.magFilter = near ? THREE.NearestFilter : THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; t.needsUpdate = true; return t; }
// los dedos vienen en una pieza: se parten en tres falanges para que la mano se cierre de verdad
function falanges(g, J) {
  const { position: P, skinIndex: I, skinWeight: W } = g.attributes, v = V3(0, 0, 0);
  for (const f of [10, 15]) { const o = J[f], d = o.clone().sub(J[f - 1]).normalize(), T = []; let L = 0; for (let k = 0; k < P.count; k++) for (let s = 0; s < 4; s++) if (I.getComponent(k, s) === f && W.getComponent(k, s) > 0.02) { const t = v.fromBufferAttribute(P, k).sub(o).dot(d); T.push([k, s, t]); L = Math.max(L, t); }
    const m = J.length, a = L * 0.36, b = L * 0.68; J.push(o.clone().addScaledVector(d, a), o.clone().addScaledVector(d, b));
    for (const [k, s, t] of T) { const w = W.getComponent(k, s), q = clamp((t - a) / (L * 0.16) + 0.5), r = clamp((t - b) / (L * 0.16) + 0.5), [x, y, u] = r > 0 ? [m, m + 1, r] : [f, m, q]; let l = -1; for (let j = 0; j < 4; j++) if (j !== s && W.getComponent(k, j) < 0.004) l = j; if (l < 0 || u === 0 || u === 1) { I.setComponent(k, s, u > 0.5 ? y : x); continue; } I.setComponent(k, s, x); W.setComponent(k, s, w * (1 - u)); I.setComponent(k, l, y); W.setComponent(k, l, w * u); } }
}
// Descomprime un modelo: malla con pesos, calcomanías de ojos y boca, y articulaciones
function unpack(d) {
  const raw = atob(d.b), u = new Uint8Array(raw.length); for (let i = 0; i < u.length; i++) u[i] = raw.charCodeAt(i); let o = 0; const pad = () => { o = (o + 3) & ~3; }, take = (C, n) => { const a = new C(u.buffer, o, n); o += n * C.BYTES_PER_ELEMENT; return a; };
  const mesh = (n, k) => { const g = new THREE.BufferGeometry(), p = take(Int16Array, n * 3), P = new Float32Array(n * 3); for (let i = 0; i < P.length; i++) P[i] = p[i] / 16000; pad(); const N = take(Int8Array, n * 3); pad(); const U = take(Uint16Array, n * 2); pad(); const I = take(Uint16Array, k); pad(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3, true)); g.setAttribute('uv', new THREE.BufferAttribute(U, 2, true)); g.setIndex(new THREE.BufferAttribute(I, 1)); return g; };
  const [nv, ni, main, en, ei, mn, mi] = d.n, body = mesh(nv, ni); body.setAttribute('skinIndex', new THREE.BufferAttribute(take(Uint8Array, nv * 4), 4)); body.setAttribute('skinWeight', new THREE.BufferAttribute(take(Uint8Array, nv * 4), 4, true)); const eyes = mesh(en, ei), mouth = mesh(mn, mi), J = []; for (let i = 0; i < 28; i++) J.push(V3(...d.j.slice(i * 3, i * 3 + 3))); falanges(body, J);
  // ocho casillas de gestos por hoja: 4 columnas, ojos en las filas 0-1 y bocas en las 2-3
  const cells = (g, row) => { const b = g.attributes.uv, n = b.count; return Array.from({ length: 8 }, (_, c) => { const a = new Float32Array(n * 2); for (let i = 0; i < n; i++) { a[i * 2] = (b.getX(i) + (c % 4)) / 4; a[i * 2 + 1] = (b.getY(i) + row + (c >> 2)) / 4; } return new THREE.BufferAttribute(a, 2); }); };
  const local = (g) => { g.translate(-J[5].x, -J[5].y, -J[5].z); return g; }; body.boundingSphere = new THREE.Sphere(V3(0, 0.9, 0), 1.5);
  let top = 0; for (let i = 1, a = body.attributes.position.array; i < a.length; i += 3) top = Math.max(top, a[i]); return { body, main, top, all: ni, eyes: local(eyes), mouth: local(mouth), eU: cells(eyes, 0), mU: cells(mouth, 2), J };
}
export async function loadPeople(on) { let k = 0; const at = (f) => new URL('../gente/' + f, import.meta.url).href; await Promise.all(GENTE.map(async (id) => { const [m, t, f] = await Promise.all([import(at(id + '.js')), picture(at(id + '.png'), true), picture(at(id + '-cara.png'))]); on?.(++k / GENTE.length); DATA[id] = Object.assign(unpack(m.default), { t, f }); })); await Promise.all(Object.entries(COMO).map(async ([id, de]) => { DATA[id] = PROPIA.includes(id) ? { ...DATA[de], t: await picture(at(id + '.png'), true) } : DATA[de]; })); }
const e_ = new THREE.Euler(), q_ = Q4();

export class Person {
  constructor(o) {
    const D = (this.D = DATA[o.id]), J = D.J, H = (this.H = { ab: 0.14, paso: 1, giro: 0.9, ...(HECHURA[o.id] || HECHURA[COMO[o.id]]) }); this.o = o; this.root = new THREE.Group(); this.s = o.h || 1; this.root.scale.setScalar(this.s); this.t = Math.random() * 9; this.acc = 1; this.blink = 2; this.yaw = 0; this.moodT = 0; this.w = {}; this.sway = [0, 0, 0, 0];
    if (!hull) { hull = new THREE.MeshBasicMaterial({ color: '#2a1a22', side: THREE.BackSide }); hull.onBeforeCompile = (s) => { s.uniforms.uPx = px.uPx; s.vertexShader = 'uniform vec2 uPx;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n vec4 on=projectionMatrix*vec4(transformedNormal,0.); gl_Position.xy+=normalize(on.xy+1e-5)*uPx*.8*gl_Position.w; gl_Position.z+=.0016*gl_Position.w;'); }; }
    const gradientMap = mats.base.gradientMap; D.skin ||= new THREE.MeshToonMaterial({ map: D.t, gradientMap, side: THREE.DoubleSide, shadowSide: THREE.FrontSide }); if (!D.decal) { D.decal = new THREE.MeshToonMaterial({ map: D.f, gradientMap, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); D.decal.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', 'vec4 dc = texture2D(map, vMapUv, -.9); diffuseColor *= vec4(dc.rgb * dc.rgb * (1.7 - .7 * dc.rgb), smoothstep(.12, .7, dc.a));'); }; } // rasgos más nítidos y con más tinta de lejos
    // esqueleto: los huesos nacen en la postura de la lámina y cada uno guarda el giro que lo lleva al reposo
    const B = (this.B = {}), bones = BONES.map((n, i) => { const b = new THREE.Bone(); b.name = n; b.position.copy(J[i]); if (UP[i] >= 0) b.position.sub(J[UP[i]]); return (B[n] = b); }); bones.forEach((b, i) => (UP[i] < 0 ? this.root : bones[UP[i]]).add(b)); this.rest = {}; for (const n of BONES) this.rest[n] = Q4();
    const dir = (a, b) => J[BONES.indexOf(b)].clone().sub(J[BONES.indexOf(a)]).normalize(), R = this.rest, tw = (m, a) => Q4().setFromAxisAngle(V3(0, 1, 0), -m * a);
    for (const [k, m] of [['L', 1], ['R', -1]]) {
      const ab = H.ab; R['arm' + k].setFromUnitVectors(dir('arm' + k, 'fore' + k), V3(m * Math.sin(ab), -Math.cos(ab), -0.02).normalize()); R['fore' + k].setFromUnitVectors(dir('fore' + k, 'hand' + k), V3(m * Math.sin(ab * 0.45), -1, 0.16).normalize()).premultiply(tw(m, 0)); R['hand' + k].setFromUnitVectors(dir('hand' + k, 'fing' + k), V3(m * 0.04, -1, 0.1).normalize()).premultiply(tw(m, -0.15)); for (const f of ['fing', 'med', 'pun']) R[f + k].copy(R['hand' + k]);
      const th = dir('thigh' + k, 'calf' + k), cf = dir('calf' + k, 'foot' + k); R['thigh' + k].setFromUnitVectors(th, V3(th.x * 0.55, th.y, th.z).normalize()); R['calf' + k].setFromUnitVectors(cf, V3(cf.x * 0.45, cf.y, cf.z).normalize());
    }
    this.inv = {}; BONES.forEach((n, i) => { this.inv[n] = UP[i] < 0 ? Q4() : R[BONES[UP[i]]].clone().invert(); });
    const sk = new THREE.Skeleton(bones, J.map((v) => new THREE.Matrix4().makeTranslation(-v.x, -v.y, -v.z))), mk = (mat) => { const g = new THREE.BufferGeometry(); g.attributes = D.body.attributes; g.index = D.body.index; g.boundingSphere = D.body.boundingSphere; const m = new THREE.SkinnedMesh(g, mat); m.boundingSphere = D.body.boundingSphere; m.bind(sk, new THREE.Matrix4()); this.root.add(m); return m; };
    this.mesh = mk(D.skin); this.mesh.castShadow = true; const l = mk(hull); this.lines = [l]; this.pack = D.main < D.all; this.eyes = new THREE.Mesh(D.eyes, D.decal); this.mouth = new THREE.Mesh(D.mouth, D.decal); B.head.add(this.eyes, this.mouth); this.eyes.renderOrder = this.mouth.renderOrder = 1;
    this.hy = J[0].y; const at = (b, x, y, z, q) => { const g = new THREE.Group(); g.position.set(x, y, z); if (q) g.quaternion.copy(q).invert(); b.add(g); return g; };
    this.torso = at(B.spine1, 0, 0.94 - J[1].y, 0); this.head = B.head; const hj = J[9].clone().lerp(J[10], 0.75).sub(J[8]); this.hand = at(B.foreL, hj.x, hj.y, hj.z, R.foreL); const hr = J[14].clone().lerp(J[15], 0.75).sub(J[13]); this.handR = at(B.foreR, hr.x, hr.y, hr.z, R.foreR); this.hy0 = J[0].y; this.face(0, 0); this.pose(1 / 60, {});
  }
  // gira un hueso respecto a su reposo, en los ejes del cuerpo
  set(n, x = 0, y = 0, z = 0) { this.B[n].quaternion.copy(this.inv[n]).multiply(q_.setFromEuler(e_.set(x, y, z))).multiply(this.rest[n]); }
  face(e, m) { if (this._e !== e) { this._e = e; this.eyes.geometry.setAttribute('uv', this.D.eU[e]); } if (this._m !== m) { this._m = m; this.mouth.geometry.setAttribute('uv', this.D.mU[m]); } }
  smile(t = 2) { this.moodT = t; }
  // a: {speed, air, vy, swim, sit, fish, talk, wave, sweep, bike, moto, bow, crouch, axe, guard, punch, show, look, pull, carry, arms, para, inc}
  // arms: [derecho x, z, codo x, y · izquierdo x, z, codo x, y · puño derecho, puño izquierdo]; null deja ese brazo a su aire
  // para: 1 sujeta un paraguas con la izquierda, con el mango siempre a plomo
  update(dt, a = {}) { this.acc += dt; if (this.acc >= (this.lejos ? 1 / 24 : 0)) { this.pose(Math.min(this.acc, 0.1), a); this.acc = 0; } this.root.rotation.y = this.yaw; }
  // El cuerpo se mueve de continuo: los pies se apoyan de verdad (la cadera baja lo que piden las piernas), brazos y cabeza
  // llegan un poco después que el tronco, y todo cambio de velocidad, giro o caída se nota en el peso.
  pose(dt, a) {
    this.t += dt; const t = this.t, w = this.w, H = this.H, B = this.B, D = this.D, k = (n, v, r = 10) => (w[n] = damp(w[n] ?? 0, v, r, dt)), cl = (v) => (v > 0 ? v : 0), sin = Math.sin, cos = Math.cos;
    const G = (D.G ||= (() => { const J = D.J, d = (i, j) => J[i].distanceTo(J[j]); return { a: d(20, 21), b: d(21, 22), x: Math.sign(J[20].x) || -1 }; })());
    // --- de dónde sale el movimiento: velocidad, aceleración y giro
    const v0 = w.sp ?? 0, sp = k('sp', a.speed || 0, 13), ac = k('ac', clamp((sp - v0) / Math.max(dt, 0.004) / 16, -1, 1), 8), yr = k('yr', clamp(giro(this._y ?? this.yaw, this.yaw) / Math.max(dt, 0.004), -6, 6), 9); this._y = this.yaw;
    const sit = k('sit', a.sit ? 1 : 0, 7), swim = k('swim', a.swim ? 1 : 0, 6), air = k('air', a.air ? 1 : 0, a.air ? 16 : 22), sube = k('sube', a.air ? clamp((a.vy || 0) / 4, -1, 1) : 0, 10), fish = k('fish', a.fish ? 1 : 0, 9), talk = k('talk', a.talk ? 1 : 0, 6), wave = k('wave', a.wave ? 1 : 0, 9), up = k('up', a.show ? 1 : 0, 9), swp = k('swp', a.sweep ? 1 : 0, 7), bk = k('bk', a.bike || a.moto ? 1 : 0, 10), mo = k('mo', a.moto ? 1 : 0, 10), bow = k('bow', a.bow || 0, 7), hw = k('hw', a.axe != null ? 1 : 0, 12), hx_ = k('hx', a.axe ?? 0, a.axe < 0 ? 34 : 12), gd = k('gd', a.guard ? 1 : 0, 10), pz = k('pz', a.punch || 0, a.punch ? 46 : 14), ca = k('ca', a.carry ? 1 : 0, 9);
    const pie = (1 - swim) * (1 - sit) * (1 - bk) * (1 - air), run = clamp((sp - 4.7) / 2.3), giraQ = clamp((Math.abs(yr) - 0.5) / 3) * (1 - clamp(sp)), mv = clamp(Math.max(sp / 1.2, giraQ * 0.55)), wk = clamp(Math.max(sp, giraQ * 1.6) / 4.5);
    // caída: estira al saltar, aplasta al caer
    if (a.air && !this._a) this.sv = (this.sv || 0) + (a.vy > 0 ? 2.6 : 0); if (!a.air && this._a) { const q = clamp((this._vy || 0) / -8, 0.25, 1.3); this.sv = (this.sv || 0) - 3.1 * q; this.caida = Math.min(0.75, 0.6 * q); } this._a = a.air; if (a.air) this._vy = a.vy || 0; this.caida = damp(this.caida || 0, 0, 7.5, dt);
    for (let n = Math.ceil(dt / 0.012), h = dt / n; n-- > 0; ) { this.sv = (this.sv || 0) + (-(this.sq || 0) * 300 - (this.sv || 0) * 19) * h; this.sq = clamp((this.sq || 0) + this.sv * h, -0.2, 0.2); } const e = this.sq + sin(t * 1.9) * 0.0025 * (1 - mv); this.root.scale.set(this.s * (1 - e * 0.55), this.s * (1 + e), this.s * (1 - e * 0.55));
    // --- ciclo de la zancada
    const hz = (0.86 + 0.245 * Math.max(sp, giraQ * 2.4)) / Math.sqrt(this.s); this.ph = (this.ph || 0) + dt * (bk > 0.5 ? (mo > 0.5 ? 0 : sp * 0.95) : swim > 0.5 ? 2.2 + sp * 1.5 : 6.283 * hz * (mv > 0.01 ? 1 : 0)); const p = this.ph, s = sin(p), c = cos(p), br = sin(t * 1.9), ritmo = mv * pie, am = lerp(0.24, 0.6, wk) * ritmo * H.paso, Am = lerp(am, 0.74 * ritmo * H.paso, run), cro = clamp(Math.max(k('cr', a.crouch || 0, 10), this.caida * (1 - air)) * (1 - swim) * (1 - sit) * (1 - bk));
    // una pierna: q = fase; el pie se planta por delante, rueda, despega con la punta y la rodilla sube al pasar
    const pierna = (q) => { const S = sin(q), pasa = Math.pow(cl(cos(q + 0.45)), 1.25), carga = Math.pow(cl(cos(q - 2.15)), 2), punta = Math.pow(cl(cos(q - 4.45)), 2), talon = Math.pow(cl(cos(q - 1.35)), 3); let th = -Am * (S * (1 - 0.12 * run) + 0.1 * run + pasa * 0.34 * run), kn = 0.05 + ritmo * H.paso * (pasa * lerp(lerp(0.46, 0.7, wk), 1.5, run) + carga * lerp(0.16, 0.34, run)), fo = 0; const plano = -(th + kn), apoyo = clamp(-cos(q) * 1.4 + 0.35); fo = plano * lerp(1, 0.25 + 0.75 * apoyo, ritmo) + ritmo * (punta * 0.6 + pasa * 0.25 - talon * 0.3); return { th, kn, fo, ba: punta * ritmo * 0.5, pt: punta * ritmo }; };
    const L = pierna(p), R = pierna(p + PI); for (const [q, m] of [[L, 1], [R, -1]]) {
      const ss = swim * sin(p * 2 + (m > 0 ? 0 : PI)) * 0.38, ta = m > 0 ? -1.05 * cl(sube) - 0.42 * (1 - cl(sube)) : 0.18 * cl(sube) - 0.1 * (1 - cl(sube)), ka = m > 0 ? 1.35 * cl(sube) + 0.55 : 0.85 * cl(sube) + 0.3; q.th = lerp(q.th, ta, air); q.kn = lerp(q.kn, ka, air); q.fo = lerp(q.fo, 0.45, air); // en el aire
      q.th = lerp(q.th, -1.5 + 0.02 * m, sit); q.kn = lerp(q.kn, 1.44 + sin(t * 1.3 + m) * 0.05, sit); q.fo = lerp(q.fo, 0.06, sit); q.th = lerp(q.th, ss, swim); q.kn = lerp(q.kn, 0.2 + cl(ss) * 1.1, swim); q.fo = lerp(q.fo, 0.85, swim);
      const pd = m * (1 - mo); q.th = lerp(q.th, lerp(-0.98 - 0.34 * sin(p) * pd, -1.12, mo), bk); q.kn = lerp(q.kn, lerp(1.12 + 0.42 * cos(p) * pd, 1.5, mo), bk); q.fo = lerp(q.fo, 0.1, bk); q.th -= cro * (1.62 + 0.12 * m); q.kn += cro * (2.25 + 0.1 * m); q.fo -= cro * 0.6 * (1 - 0.3 * m); }
    const alcance = (q) => G.a * cos(q.th) + G.b * cos(q.th + q.kn) + q.pt * 0.085, rA = alcance(L), rB = alcance(R), mx = Math.max(rA, rB) + 0.012 * Math.exp(-Math.abs(rA - rB) * 30), baja = G.a + G.b - mx, rebote = Math.pow(Math.abs(s), 1.4);
    const andaY = -baja * lerp(0.8, 1, cro), corre = (-0.055 + 0.125 * rebote) * ritmo; let py = this.hy + lerp(andaY, corre, run * (1 - cro)) + br * 0.0028; py = lerp(py, this.hy, air); py = lerp(py, 0.55, sit); py = lerp(py, 0.94, swim); py = lerp(py, 1.0 / this.s - 0.02, bk); B.pelvis.position.y = py;
    // --- tronco: se echa hacia donde va, se contiene al frenar y se tumba en las curvas
    const idle = (1 - mv) * pie * (1 - fish) * (1 - hw) * (1 - cro), pesa = sin(t * 0.55) * idle, tumba = clamp(-yr * 0.055 * (0.35 + sp * 0.12), -0.3, 0.3) * (1 - swim) * (1 - sit) * (1 - bk), lado = -c * ritmo * (1 - run * 0.6), inc = (mv * 0.035 + run * 0.17 + ac * 0.2) * pie + k('inc', a.inc || 0, 7); B.pelvis.position.x = D.J[0].x + G.x * lado * 0.024 + pesa * 0.016;
    this.set('pelvis', inc + bk * (0.12 - mo * 0.1) + swim * 1.35 + bow * 0.42 + cro * 0.5 - air * 0.06 * sube + hw * cl(-hx_) * 0.42, -s * 0.15 * ritmo + pz * 0.5, G.x * lado * 0.05 + tumba + pesa * 0.022);
    const sw = swp * sin(t * 2.2) * 0.25, con = sin(p - 0.22) * ritmo * lerp(0.2, 0.32, run) + sw - pz * 0.35; this.set('spine1', sit * 0.04 + run * 0.05 * pie + bk * (0.2 - mo * 0.08) + bow * 0.2 + cro * 0.16 + fish * 0.03, con * 0.4, -G.x * lado * 0.03 - tumba * 0.35 - pesa * 0.02); this.set('spine2', br * 0.012 - sit * 0.03 + bow * 0.12 - hw * cl(hx_) * 0.12 + ac * 0.05, con * 0.45, -G.x * lado * 0.02 - tumba * 0.25); this.set('spine3', br * 0.014 - up * 0.1 + bow * 0.08 - hw * cl(hx_) * 0.14 + rebote * run * ritmo * 0.05, con * 0.4, 0);
    this.set('thighR', L.th - (inc + tumba * 0) * 0.9, 0, -tumba * 0.8); this.set('thighL', R.th - inc * 0.9, 0, -tumba * 0.8); this.set('calfR', L.kn, 0, 0); this.set('calfL', R.kn, 0, 0); this.set('footR', clamp(L.fo + inc * 0.5, -0.8, 1), 0, 0); this.set('footL', clamp(R.fo + inc * 0.5, -0.8, 1), 0, 0); this.set('ballR', -L.ba); this.set('ballL', -R.ba);
    // --- gestos de estar: mirar alrededor, estirarse, rascarse la nuca, dar con la punta del pie
    if (idle > 0.9 && !a.arms && !a.para && !a.talk && !a.wave && !a.sit && !a.show && !a.bow && !a.sweep) { this.ocio = (this.ocio ?? 3 + Math.random() * 5) - dt; if (this.ocio < 0) { this.ocio = 7 + Math.random() * 8; this.ges = (Math.random() * 4) | 0; this.gt = 0; } } else { this.ocio = 3 + Math.random() * 4; if (this.gt != null) this.gt = Math.max(this.gt, GD[this.ges] - 0.4); }
    let est = 0, ras = 0, mir = 0, tap = 0; if (this.gt != null) { this.gt += dt; const d = GD[this.ges], u = this.gt; if (u > d) this.gt = null; else { const ev = suave(u / 0.5) * suave((d - u) / 0.45); if (this.ges === 0) mir = ev * sin((u / d) * 6.283) * 0.8; else if (this.ges === 1) est = ev; else if (this.ges === 2) ras = ev; else tap = ev; } } if (tap) this.set('footR', clamp(L.fo - tap * 0.3 * cl(sin(t * 9)), -0.8, 1), 0, 0);
    // --- brazos: acompañan a la pierna contraria con retraso; R es el derecho y con el izquierdo se sujeta la caña
    const g = talk * (1 - fish), Aa = lerp(lerp(0.12, 0.36, wk), 0.62, run) * ritmo, sr = sin(p - 0.25), fr = sin(p - 0.6), bas = (0.05 + 0.13 * run) * ritmo - sit * 0.4 - swim * 1.9, ga = g * (0.3 + 0.2 * sin(t * 2.6) + 0.12 * sin(t * 4.1)), gb = g * (0.18 + 0.2 * cl(sin(t * 1.7 + 1))); let al = sr * Aa + bas - ga + ac * 0.18 * pie + swim * s * 1.1, ar = -sr * Aa + bas - gb + ac * 0.18 * pie - swim * s * 1.1;
    let el = -ritmo * (0.1 + 1.3 * run) - cl(-fr) * ritmo * lerp(0.2, 0.3, run) + cl(fr) * ritmo * run * 0.35 - sit * 0.55 - g * (0.95 + 0.25 * sin(t * 2.6 - 0.6)) - idle * 0.06, er = -ritmo * (0.1 + 1.3 * run) - cl(fr) * ritmo * lerp(0.2, 0.3, run) + cl(-fr) * ritmo * run * 0.35 - sit * 0.55 - g * (0.6 + 0.3 * sin(t * 1.7 + 0.5)) - idle * 0.1; el *= 1 - swim * 0.8; er *= 1 - swim * 0.8; const su = cl(sube), ba = 1 - su, pl = a.pull || 0;
    al = lerp(al, -0.9 * su - 0.35 * ba, air); ar = lerp(ar, -1.5 * su - 0.5 * ba, air); el = lerp(el, -0.9 * su - 0.5 * ba, air); er = lerp(er, -0.7 * su - 0.5 * ba, air); al = lerp(al, -0.65 + sw, swp); ar = lerp(ar, -0.55 + sw, swp); el = lerp(el, -0.55, swp); er = lerp(er, -0.55, swp);
    al = lerp(al, -0.62, fish); el = lerp(el, -0.75, fish); ar = lerp(ar, -0.6 + pl * 0.6, fish); er = lerp(er, -0.65 + pl * 0.4, fish); const arr = Math.max(up, est); al = lerp(al, -2.75, arr); ar = lerp(ar, -2.75, arr); el = lerp(el, -0.28, arr); er = lerp(er, -0.28, arr); al = lerp(al, -1.15 + cro * 0.1, cro * (1 - hw)); ar = lerp(ar, -1.05, cro * (1 - hw)); el = lerp(el, -0.5, cro * (1 - hw)); er = lerp(er, -0.6, cro * (1 - hw));
    al = lerp(al, lerp(-0.92, -1.0, mo), bk); ar = lerp(ar, lerp(-0.92, -1.0, mo), bk); el = lerp(el, -0.42, bk); er = lerp(er, -0.42, bk); al = lerp(al, -0.12, bow); ar = lerp(ar, -0.12, bow); const ha = hx_ >= 0 ? lerp(-0.9, -2.75, hx_) : lerp(-0.9, -0.55, -hx_), he = hx_ >= 0 ? lerp(-0.7, -1.1, hx_) : -0.12; al = lerp(al, ha, hw); ar = lerp(ar, ha, hw); el = lerp(el, he, hw); er = lerp(er, he, hw);
    al = lerp(al, lerp(-1.05, -1.62, cl(-pz)), gd); el = lerp(el, lerp(-2.0, -0.05, cl(-pz)), gd); ar = lerp(ar, lerp(-1.05, -1.62, cl(pz)), gd); er = lerp(er, lerp(-2.0, -0.05, cl(pz)), gd); al = lerp(al, -0.95, ca); ar = lerp(ar, -0.95, ca); el = lerp(el, -0.85, ca); er = lerp(er, -0.85, ca);
    const ab = run * 0.1 * ritmo + rebote * 0.02 * ritmo + air * (0.75 - 0.35 * su) + br * 0.012 + arr * 0.42 + bk * mo * 0.16, wv = wave * sin(t * 8.5); let rl = -ab + fish * 0.42 + hw * 0.34 + ca * 0.12, rr = ab - fish * 0.28 + wave * 0.3 - hw * 0.34 - ca * 0.12, xr = lerp(lerp(ar, -2.45, wave), -2.35, ras), yr_ = lerp(lerp(er, -0.45, wave), -2.05 + sin(t * 13) * 0.09 * ras, ras);
    const de = sit * 0.35 + g * 0.3 + hw * 0.3 + run * ritmo * 0.42; let deR = de, deL = -de; const Ar = a.arms, pr = a.para, tR = Ar?.[0] != null, tL = pr || Ar?.[4] != null, cR = k('cbR', tR ? 1 : 0, 8), cL = k('cbL', tL ? 1 : 0, 8), Q = (this.br ||= new Float32Array(10)); if (tR || tL) { const V = [tR ? Ar[0] : null, tR ? Ar[1] : 0, tR ? Ar[2] : 0, tR ? Ar[3] : 0, tL ? (pr ? -0.62 + sr * 0.05 * ritmo : Ar[4]) : null, pr ? 0.02 : tL ? Ar[5] : 0, pr ? -1.72 + rebote * ritmo * 0.05 : tL ? Ar[6] : 0, pr ? -0.12 : tL ? Ar[7] : 0, Ar?.[8] ?? 0.3, pr ? 1.7 : Ar?.[9] ?? 0.3]; for (let i = 0; i < 10; i++) if (V[i < 4 || i === 8 ? 0 : 4] != null) Q[i] = (i < 4 || i === 8 ? cR : cL) < 0.02 ? V[i] : damp(Q[i], V[i], 11, dt); }
    if (cR > 0.01) { al = lerp(al, Q[0], cR); rl = lerp(rl, Q[1], cR); el = lerp(el, Q[2], cR); deR = lerp(deR, Q[3], cR); } if (cL > 0.01) { xr = lerp(xr, Q[4], cL); rr = lerp(rr, Q[5], cL); yr_ = lerp(yr_, Q[6], cL); deL = lerp(deL, Q[7], cL); }
    this.set('clavR', 0, sr * Aa * -0.12, arr * -0.25 - air * 0.12 - rebote * ritmo * run * 0.05 - br * 0.012); this.set('clavL', 0, sr * Aa * -0.12, arr * 0.25 + wave * 0.28 + air * 0.12 + rebote * ritmo * run * 0.05 + br * 0.012); this.set('armR', al, 0, rl); this.set('armL', xr, 0, rr); this.set('foreR', el, deR, 0); this.set('foreL', yr_, deL, wv * 0.5);
    this.set('handR', 0.14 - run * ritmo * 0.24 + g * sin(t * 2.6 - 1) * 0.16, 0, 0); this.set('handL', 0.14 - run * ritmo * 0.24, wave * -1.1, wv * 0.35); const cu = 0.3 + (run * 1.25 + ritmo * 0.22) * (1 - bk) + bk * 1.2 + hw * 1.3 + gd * 1.5 + ca * 0.5, fg = Math.max(cu * (1 - wave), fish * 1.5); for (const [k, m, c] of [['R', 1, lerp(Math.max(cu, fish * 1.5) * (1 - arr), Q[8], cR)], ['L', -1, lerp(fg * (1 - arr), Q[9], cL)]]) { this.set('fing' + k, 0, 0, m * Math.min(1.45, c * 0.72)); this.set('med' + k, 0, 0, m * Math.min(1.6, c * 0.95)); this.set('pun' + k, 0, 0, m * Math.min(1.1, c * 0.62)); B['fing' + k].scale.z = 1 - 0.3 * clamp(c / 1.6); }
    // la manga de kimono cuelga siempre hacia el suelo: deshace el giro de su brazo
    for (const [m, f, u, x, z, y] of [['mangaR', 'foreR', 'armR', al, rl, el], ['mangaL', 'foreL', 'armL', xr, rr, yr_]]) { const b = B[m]; b.quaternion.copy(B[u].quaternion).multiply(B[f].quaternion).invert(); q_.setFromEuler(e_.set((x + y) * 0.35 + sin(p - 0.9) * 0.16 * ritmo, 0, z * 0.5)); b.quaternion.multiply(q_); }
    // --- cabeza: compensa el tronco, mira a la curva y llega un poco tarde
    const hx = (w.hxx = damp(w.hxx ?? 0, -inc * 0.75 - swim * 1.1 + (a.look?.[1] || 0) + g * sin(t * 3.4) * 0.05 - bow * 0.1 - cro * 0.25 + ras * 0.18 - est * 0.3 - air * sube * 0.18 - bk * mo * 0.12, 11, dt)) + rebote * ritmo * lerp(0.02, 0.05, run) - (this.sq || 0) * 0.8, hy = (w.hy = damp(w.hy ?? 0, clamp((a.look?.[0] || 0) + mir + clamp(yr * 0.13, -0.4, 0.4) * (1 - bk * 0.5) - con * 0.55, -H.giro, H.giro), 8, dt)), hz2 = sin(t * 0.8) * 0.02 * (1 - mv) + g * sin(t * 1.7) * 0.05 - tumba * 0.35 - pesa * 0.03 + ras * 0.12; this.set('neck', hx * 0.4, hy * 0.35, hz2 * 0.4); this.set('head', hx * 0.6, hy * 0.65, hz2 * 0.6);
    // pelo: un muelle que tarda en enterarse
    const S = this.sway, v = (hy + this.yaw * 0 - (this._hy ?? hy)) / Math.max(dt, 0.01) + yr * 0.8, ty2 = clamp(-v * 0.08, -0.34, 0.34) + sin(p - 0.5) * 0.07 * ritmo, tx = -clamp(sp / 7) * 0.24 - (rebote - 0.5) * ritmo * 0.13 - hx * 0.5 + br * 0.01 + (this.sv || 0) * 0.04 + clamp(-(a.air ? a.vy || 0 : 0) * 0.03, -0.2, 0.25); this._hy = hy; for (let n = Math.ceil(dt / 0.012), h = dt / n; n-- > 0; ) { S[2] += ((ty2 - S[0]) * 75 - S[2] * 7.5) * h; S[0] += S[2] * h; S[3] += ((tx - S[1]) * 75 - S[3] * 7.5) * h; S[1] += S[3] * h; } this.set('peloA', clamp(-S[1], -0.12, 0.42), 0, clamp(S[0], -0.36, 0.36)); this.set('peloB', clamp(-S[1], -0.12, 0.42) * 0.8, 0, clamp(S[0], -0.36, 0.36));
    // --- cara
    this.blink -= dt; this.moodT -= dt; if (this.blink < -0.15) this.blink = Math.random() < 0.18 ? 0.12 : 1.4 + Math.random() * 3.4; const gl = a.look?.[0] || 0, happy = this.moodT > 0;
    this.face(happy ? 3 : this.blink < 0 ? (this.blink < -0.035 && this.blink > -0.115 ? 2 : 1) : a.pull > 0.6 || (air > 0.7 && sube < -0.3) ? 6 : Math.abs(gl + mir) > 0.5 && Math.abs(gl + mir) > Math.abs(hy) + 0.12 ? (gl + mir > 0 ? 5 : 4) : 0, a.talk ? [1, 2, 4, 5, 1, 6, 0, 2][Math.floor(t * 9) % 8] : happy ? 5 : a.pull > 0.6 || est > 0.6 ? 3 : air > 0.7 ? 6 : 0);
    if (this.pack) { const n = this.o.ligero || a.swim || a.bath || a.sit ? D.main : Infinity; for (const m of [this.mesh, this.lines[0]]) m.geometry.setDrawRange(0, n); }
  }
  // deja un objeto de la mano a plomo, mire a donde mire el brazo; il lo inclina hacia la cabeza
  plomo(o, il = 0) { const h = o.parent; this.root.updateMatrixWorld(true); h.getWorldQuaternion(q_).invert(); o.quaternion.copy(q_).multiply(Q4().setFromEuler(e_.set(-il * 0.5, this.yaw, il, 'YXZ'))); }
  detail(on) { this.lejos = !on; for (const l of this.lines) l.visible = on; }
}
export const LEO = { id: 'leo', h: 1 };

export function makeRod(color = '#b98f4a') { const m = new Mesher(); m.jitter = 0; m.at(0, 0, 0, 0, (m) => { m.tube(0.024, 0.02, 0.3, '#4a3a30', 0, -0.1, 0); m.tube(0.017, 0.006, 2, color, 0, 0.2, 0); m.tube(0.04, 0.04, 0.05, '#5d6670', 0.04, 0.16, 0, { r: [0, 0, 1.57] }); }, 1.95); const g = m.build(mats); g.userData.tip = new THREE.Vector3(0, 2.2 * Math.cos(1.95), 2.2 * Math.sin(1.95)); return g; }

export class Cat {
  constructor(c1, c2 = c1, patch) {
    this.root = new THREE.Group(); this.t = Math.random() * 9; this.yaw = 0; this.sp = 0; this.lines = [];
    const part = (p, x, y, z, fn) => { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); const m = new Mesher(); m.jitter = 0; fn(m); const b = m.build(mats); g.add(b); for (const c of b.children) { const l = new THREE.Mesh(c.geometry, outline); g.add(l); this.lines.push(l); } return g; };
    this.body = part(this.root, 0, 0.24, 0, (m) => { m.sph(0.15, c1, 0, 0, -0.03, { s: [0.95, 0.9, 1.55], n: 12 }); m.sph(0.11, c2, 0, -0.045, 0.02, { s: [0.95, 0.8, 1.6], n: 10 }); if (patch) { m.sph(0.09, patch, 0.05, 0.08, -0.12, { s: [1, 0.6, 1.2] }); m.sph(0.07, patch, -0.07, 0.07, 0.06, { s: [1, 0.6, 1] }); } });
    this.head = part(this.body, 0, 0.13, 0.22, (m) => { m.sph(0.135, c1, 0, 0, 0, { s: [1.1, 0.95, 0.95], n: 12 }); m.sph(0.06, c2, 0, -0.045, 0.1, { s: [1.1, 0.7, 0.8] }); for (const s of [-1, 1]) { m.tube(0.055, 0.004, 0.11, patch && s > 0 ? patch : c1, s * 0.085, 0.085, 0, { n: 4, r: [0, 0, s * -0.25] }); m.sph(0.022, '#2b2024', s * 0.055, 0.015, 0.118, { s: [0.8, 1.15, 0.5], n: 6 }); } m.sph(0.014, '#e58f8a', 0, -0.022, 0.148, { n: 5 }); });
    this.legs = [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([a, b]) => part(this.body, a * 0.075, -0.06, b * 0.13 - 0.02, (m) => { m.tube(0.03, 0.036, 0.17, c1, 0, -0.17, 0, { n: 6 }); m.sph(0.036, c2, 0, -0.165, 0.012, { n: 6, s: [1, 0.6, 1.2] }); }));
    this.tail = part(this.body, 0, 0.05, -0.24, (m) => { m.tube(0.03, 0.026, 0.2, c1, 0, 0, 0, { n: 6 }); m.at(0, 0.19, 0, 0, (m) => { m.tube(0.026, 0.02, 0.17, patch || c1, 0, 0, 0, { n: 6 }); m.sph(0.021, patch || c1, 0, 0.17, 0); }, 0.6); });
  }
  update(dt, { speed = 0, sit = true, happy = false } = {}) {
    this.t += dt; const t = this.t; this.sp = damp(this.sp, speed, 8, dt); const m = clamp(this.sp / 1), p = t * (6 + this.sp * 2.5), q = sit ? 1 - m : 0; this.k = damp(this.k ?? q, q, 6, dt); const K = this.k;
    this.legs.forEach((l, i) => { l.rotation.x = Math.sin(p + (i % 3 ? Math.PI : 0)) * 0.7 * m + (i > 1 ? -1.1 * K : 0.42 * K); }); this.body.rotation.x = -0.5 * K; this.body.position.y = 0.24 - 0.015 * K + Math.abs(Math.sin(p)) * 0.02 * m; this.head.rotation.x = 0.45 * K + (happy ? -0.3 : 0); this.head.rotation.y = happy ? 0 : Math.sin(t * 0.5) * 0.4 * K; this.head.rotation.z = happy ? Math.sin(t * 5) * 0.16 : 0;
    this.tail.rotation.set(-0.5 - K * 0.9 + Math.sin(t * 1.7) * 0.16, 0, Math.sin(t * 2.3) * 0.35); this.root.rotation.y = this.yaw;
  }
}
export const CATS = [
  ['Mochi', '#fffdf8', '#fff', null], ['Kinako', '#dba35c', '#f7e6c8', null], ['Goma', '#5b5a62', '#8b8a92', null], ['Mikan', '#e88a3c', '#fbe3c4', null], ['Nori', '#2f2c35', '#3f3b46', null], ['Mike', '#fbf6ea', '#fff', '#c97a3a'],
];

// retratos en pixel art a partir del propio modelo
export function portraits(renderer, people) {
  const S = 80, scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(22, 1, 0.1, 10), out = {}, sun = new THREE.DirectionalLight('#fff3dc', 2.7); sun.position.set(1.6, 2.6, 3); scene.add(sun, new THREE.HemisphereLight('#e4f0ff', '#a89a9a', 1.9));
  const pass = new PixelPass(), rt = new THREE.WebGLRenderTarget(S, S), buf = new Uint8Array(S * S * 4), c = document.createElement('canvas'); pass.size(S, S); pass.m.uniforms.edge.value = 0; c.width = c.height = S; const x = c.getContext('2d'); renderer.setClearColor(0, 0);
  for (const [id, p] of people) { const par = p.root.parent, sc = p.root.scale.clone(), pos = p.root.position.clone(), y = p.yaw; scene.add(p.root); p.root.scale.setScalar(1); p.root.position.set(0, 0, 0); p.yaw = 0.42; p.moodT = 0; p.blink = 2; p.acc = 1; p.update(0.02, {}); const top = p.D.top, eye = p.D.J[5].y + 0.06, h = Math.max(0.5, (top - eye) * 1.75 + 0.14), y0 = top + 0.035 - h / 2; cam.position.set(0, y0 + 0.05, h / 2 / Math.tan((11 * PI) / 180)); cam.lookAt(0, y0, 0); // encuadre: del gorro al pecho
    pass.render(renderer, scene, cam, rt); renderer.readRenderTargetPixels(rt, 0, 0, S, S, buf); const im = x.createImageData(S, S); for (let j = 0; j < S; j++) im.data.set(buf.subarray((S - 1 - j) * S * 4, (S - j) * S * 4), j * S * 4); x.putImageData(im, 0, 0); out[id] = c.toDataURL();
    p.root.scale.copy(sc); p.root.position.copy(pos); p.yaw = y; par ? par.add(p.root) : scene.remove(p.root); }
  rt.dispose(); pass.rt.dispose(); return out;
}
