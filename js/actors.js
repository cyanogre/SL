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
const PI = Math.PI, STEP = 1 / 12; // las poses avanzan a doce fotogramas por segundo, como una hoja de sprites
const V3 = (x, y, z) => new THREE.Vector3(x, y, z), Q4 = () => new THREE.Quaternion();
const BONES = ['pelvis', 'spine1', 'spine2', 'spine3', 'neck', 'head', 'clavL', 'armL', 'foreL', 'handL', 'fingL', 'clavR', 'armR', 'foreR', 'handR', 'fingR', 'thighL', 'calfL', 'footL', 'ballL', 'thighR', 'calfR', 'footR', 'ballR', 'mangaL', 'mangaR', 'peloA', 'peloB'];
const UP = [-1, 0, 1, 2, 3, 4, 3, 6, 7, 8, 9, 3, 11, 12, 13, 14, 0, 16, 17, 18, 0, 20, 21, 22, 8, 13, 5, 5];
// Hechuras: separación de los brazos en reposo, zancada (falda) y balanceo de la cabeza
const HECHURA = { tadashi: { ab: 0.42, paso: 0.75 }, chiyo: { ab: 0.4, paso: 0.4 }, sachi: { ab: 0.3, paso: 0.5 }, emi: { ab: 0.24, paso: 0.62, giro: 0.55 }, isamu: { ab: 0.24, paso: 0.8 }, gen: { ab: 0.26, paso: 0.8 }, nao: { ab: 0.17, paso: 0.85 }, riku: { ab: 0.2 }, mio: { ab: 0.17 } };
export const GENTE = ['haru', 'aoi', 'sora', 'ren', 'sachi', 'gen', 'nao', 'mio', 'riku', 'tadashi', 'hana', 'isamu', 'chiyo', 'emi'];
// comparten hechura con otra persona y sólo cambian de textura (tools/variantes.py)
const COMO = { locutora: 'emi', aki: 'haru', shun: 'riku' };
const DATA = {}; let hull;

async function picture(url, near) { const i = new Image(); i.src = url; await i.decode(); const t = new THREE.Texture(i); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.magFilter = near ? THREE.NearestFilter : THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; t.needsUpdate = true; return t; }
// Descomprime un modelo: malla con pesos, calcomanías de ojos y boca, y articulaciones
function unpack(d) {
  const raw = atob(d.b), u = new Uint8Array(raw.length); for (let i = 0; i < u.length; i++) u[i] = raw.charCodeAt(i); let o = 0; const pad = () => { o = (o + 3) & ~3; }, take = (C, n) => { const a = new C(u.buffer, o, n); o += n * C.BYTES_PER_ELEMENT; return a; };
  const mesh = (n, k) => { const g = new THREE.BufferGeometry(), p = take(Int16Array, n * 3), P = new Float32Array(n * 3); for (let i = 0; i < P.length; i++) P[i] = p[i] / 16000; pad(); const N = take(Int8Array, n * 3); pad(); const U = take(Uint16Array, n * 2); pad(); const I = take(Uint16Array, k); pad(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3, true)); g.setAttribute('uv', new THREE.BufferAttribute(U, 2, true)); g.setIndex(new THREE.BufferAttribute(I, 1)); return g; };
  const [nv, ni, main, en, ei, mn, mi] = d.n, body = mesh(nv, ni); body.setAttribute('skinIndex', new THREE.BufferAttribute(take(Uint8Array, nv * 4), 4)); body.setAttribute('skinWeight', new THREE.BufferAttribute(take(Uint8Array, nv * 4), 4, true)); const eyes = mesh(en, ei), mouth = mesh(mn, mi), J = []; for (let i = 0; i < BONES.length; i++) J.push(V3(...d.j.slice(i * 3, i * 3 + 3)));
  // ocho casillas de gestos por hoja: 4 columnas, ojos en las filas 0-1 y bocas en las 2-3
  const cells = (g, row) => { const b = g.attributes.uv, n = b.count; return Array.from({ length: 8 }, (_, c) => { const a = new Float32Array(n * 2); for (let i = 0; i < n; i++) { a[i * 2] = (b.getX(i) + (c % 4)) / 4; a[i * 2 + 1] = (b.getY(i) + row + (c >> 2)) / 4; } return new THREE.BufferAttribute(a, 2); }); };
  const local = (g) => { g.translate(-J[5].x, -J[5].y, -J[5].z); return g; }; body.boundingSphere = new THREE.Sphere(V3(0, 0.9, 0), 1.5);
  let top = 0; for (let i = 1, a = body.attributes.position.array; i < a.length; i += 3) top = Math.max(top, a[i]); return { body, main, top, all: ni, eyes: local(eyes), mouth: local(mouth), eU: cells(eyes, 0), mU: cells(mouth, 2), J };
}
export async function loadPeople(on) { let k = 0; const at = (f) => new URL('../gente/' + f, import.meta.url).href; await Promise.all(GENTE.map(async (id) => { const [m, t, f] = await Promise.all([import(at(id + '.js')), picture(at(id + '.png'), true), picture(at(id + '-cara.png'))]); on?.(++k / GENTE.length); DATA[id] = Object.assign(unpack(m.default), { t, f }); })); await Promise.all(Object.entries(COMO).map(async ([id, de]) => { DATA[id] = { ...DATA[de], t: await picture(at(id + '.png'), true) }; })); }
const e_ = new THREE.Euler(), q_ = Q4();

export class Person {
  constructor(o) {
    const D = (this.D = DATA[o.id]), J = D.J, H = (this.H = { ab: 0.14, paso: 1, giro: 0.9, ...HECHURA[COMO[o.id] || o.id] }); this.o = o; this.root = new THREE.Group(); this.s = o.h || 1; this.root.scale.setScalar(this.s); this.t = Math.random() * 9; this.acc = 1; this.blink = 2; this.yaw = 0; this.moodT = 0; this.w = {}; this.sway = [0, 0, 0, 0];
    if (!hull) { hull = new THREE.MeshBasicMaterial({ color: '#2a1a22', side: THREE.BackSide }); hull.onBeforeCompile = (s) => { s.uniforms.uPx = px.uPx; s.vertexShader = 'uniform vec2 uPx;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n vec4 on=projectionMatrix*vec4(transformedNormal,0.); gl_Position.xy+=normalize(on.xy+1e-5)*uPx*.8*gl_Position.w; gl_Position.z+=.0016*gl_Position.w;'); }; }
    const gradientMap = mats.base.gradientMap; D.skin ||= new THREE.MeshToonMaterial({ map: D.t, gradientMap, side: THREE.DoubleSide, shadowSide: THREE.FrontSide }); if (!D.decal) { D.decal = new THREE.MeshToonMaterial({ map: D.f, gradientMap, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); D.decal.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', 'vec4 dc = texture2D(map, vMapUv, -.9); diffuseColor *= vec4(dc.rgb * dc.rgb * (1.7 - .7 * dc.rgb), smoothstep(.12, .7, dc.a));'); }; } // rasgos más nítidos y con más tinta de lejos
    // esqueleto: los huesos nacen en la postura de la lámina y cada uno guarda el giro que lo lleva al reposo
    const B = (this.B = {}), bones = BONES.map((n, i) => { const b = new THREE.Bone(); b.name = n; b.position.copy(J[i]); if (UP[i] >= 0) b.position.sub(J[UP[i]]); return (B[n] = b); }); bones.forEach((b, i) => (UP[i] < 0 ? this.root : bones[UP[i]]).add(b)); this.rest = {}; for (const n of BONES) this.rest[n] = Q4();
    const dir = (a, b) => J[BONES.indexOf(b)].clone().sub(J[BONES.indexOf(a)]).normalize(), R = this.rest, tw = (m, a) => Q4().setFromAxisAngle(V3(0, 1, 0), -m * a);
    for (const [k, m] of [['L', 1], ['R', -1]]) {
      const ab = H.ab; R['arm' + k].setFromUnitVectors(dir('arm' + k, 'fore' + k), V3(m * Math.sin(ab), -Math.cos(ab), -0.02).normalize()); R['fore' + k].setFromUnitVectors(dir('fore' + k, 'hand' + k), V3(m * Math.sin(ab * 0.45), -1, 0.16).normalize()).premultiply(tw(m, 0.55)); R['hand' + k].setFromUnitVectors(dir('hand' + k, 'fing' + k), V3(m * 0.04, -1, 0.1).normalize()).premultiply(tw(m, 1.2)); R['fing' + k].copy(R['hand' + k]);
      const th = dir('thigh' + k, 'calf' + k), cf = dir('calf' + k, 'foot' + k); R['thigh' + k].setFromUnitVectors(th, V3(th.x * 0.55, th.y, th.z).normalize()); R['calf' + k].setFromUnitVectors(cf, V3(cf.x * 0.45, cf.y, cf.z).normalize());
    }
    this.inv = {}; BONES.forEach((n, i) => { this.inv[n] = UP[i] < 0 ? Q4() : R[BONES[UP[i]]].clone().invert(); });
    const sk = new THREE.Skeleton(bones, J.map((v) => new THREE.Matrix4().makeTranslation(-v.x, -v.y, -v.z))), mk = (mat) => { const g = new THREE.BufferGeometry(); g.attributes = D.body.attributes; g.index = D.body.index; g.boundingSphere = D.body.boundingSphere; const m = new THREE.SkinnedMesh(g, mat); m.boundingSphere = D.body.boundingSphere; m.bind(sk, new THREE.Matrix4()); this.root.add(m); return m; };
    this.mesh = mk(D.skin); this.mesh.castShadow = true; const l = mk(hull); this.lines = [l]; this.pack = D.main < D.all; this.eyes = new THREE.Mesh(D.eyes, D.decal); this.mouth = new THREE.Mesh(D.mouth, D.decal); B.head.add(this.eyes, this.mouth); this.eyes.renderOrder = this.mouth.renderOrder = 1;
    this.hy = J[0].y; const at = (b, x, y, z, q) => { const g = new THREE.Group(); g.position.set(x, y, z); if (q) g.quaternion.copy(q).invert(); b.add(g); return g; };
    this.torso = at(B.spine1, 0, 0.94 - J[1].y, 0); this.head = B.head; const hj = J[9].clone().lerp(J[10], 0.75).sub(J[8]); this.hand = at(B.foreL, hj.x, hj.y, hj.z, R.foreL); this.hy0 = J[0].y; this.face(0, 0); this.pose(STEP, {});
  }
  // gira un hueso respecto a su reposo, en los ejes del cuerpo
  set(n, x = 0, y = 0, z = 0) { this.B[n].quaternion.copy(this.inv[n]).multiply(q_.setFromEuler(e_.set(x, y, z))).multiply(this.rest[n]); }
  face(e, m) { if (this._e !== e) { this._e = e; this.eyes.geometry.setAttribute('uv', this.D.eU[e]); } if (this._m !== m) { this._m = m; this.mouth.geometry.setAttribute('uv', this.D.mU[m]); } }
  smile(t = 2) { this.moodT = t; }
  // a: {speed, air, swim, sit, fish, talk, wave, sweep}
  update(dt, a = {}) { this.acc += dt; if (this.acc >= STEP) { this.pose(Math.min(this.acc, 0.2), a); this.acc = 0; } this.root.rotation.y = this.yaw; }
  pose(dt, a) {
    this.t += dt; const t = this.t, w = this.w, H = this.H, B = this.B, k = (n, v, r = 10) => (w[n] = damp(w[n] ?? 0, v, r, dt)), cl = (v) => Math.max(0, v);
    const sp = k('sp', a.speed || 0, 14), run = clamp((sp - 3.6) / 3), mv = clamp(sp / 1.4), sit = k('sit', a.sit ? 1 : 0, 12), swim = k('swim', a.swim ? 1 : 0, 10), air = k('air', a.air ? 1 : 0, 18), fish = k('fish', a.fish ? 1 : 0, 12), talk = k('talk', a.talk ? 1 : 0, 9), wave = k('wave', a.wave ? 1 : 0, 12), up = k('up', a.show ? 1 : 0, 12), swp = k('swp', a.sweep ? 1 : 0, 10), bk = k('bk', a.bike ? 1 : 0, 14);
    if (this.pack) { const n = a.swim || a.bath || a.sit ? this.D.main : Infinity; for (const m of [this.mesh, this.lines[0]]) m.geometry.setDrawRange(0, n); }
    this.ph = (this.ph || 0) + dt * (bk > 0.5 ? sp * 0.95 : sp * 1.95 / this.s + swim * 3); const p = this.ph, s = Math.sin(p), c = Math.cos(p), gr = (1 - swim) * (1 - sit) * (1 - bk), A = mv * lerp(0.42, 0.78, run) * gr * H.paso, br = Math.sin(t * 1.8);
    // cadera y columna
    B.pelvis.position.y = lerp(this.hy + Math.abs(c) * 0.03 * mv * gr - mv * 0.014 - sit * (this.hy - 0.55), 0.94, swim) + br * 0.0025; this.set('pelvis', (run * 0.13 + mv * 0.02) * (1 - bk) + bk * 0.12 + swim * 1.35, -s * 0.08 * mv * gr, s * 0.025 * mv);
    if (bk > 0.02) B.pelvis.position.y = lerp(B.pelvis.position.y, 1.0 / this.s - 0.02, bk); const sw = swp * Math.sin(t * 2.2) * 0.25, ty = s * 0.15 * mv + sw; this.set('spine1', sit * 0.04 + run * 0.03 * (1 - bk) + bk * 0.2, ty * 0.35, 0); this.set('spine2', br * 0.008 - sit * 0.03, ty * 0.35, -s * 0.015 * mv); this.set('spine3', br * 0.01 - up * 0.08, ty * 0.3, 0);
    // piernas
    let bL, bR, tL, tR; const ss = swim * Math.sin(p * 2) * 0.35, bend = lerp(0.72, 1.35, run) * mv * gr * H.paso, bL_ = cl(-c) * bend * 0.8 + sit * 1.42 + air * 0.9 + cl(ss) * 0.5, bR_ = cl(c) * bend * 0.8 + sit * 1.42 + air * 0.5 + cl(-ss) * 0.5, tL_ = -s * A - sit * 1.48 - air * 0.7 + ss, tR_ = s * A - sit * 1.48 + air * 0.15 - ss, pL = [-0.98 - 0.34 * s, 1.12 + 0.42 * c], pR = [-0.98 + 0.34 * s, 1.12 - 0.42 * c], ft = (th, kn) => clamp(-(th + kn) * 0.55 + swim * 0.9, -0.7, 0.9); tL = tL_; tR = tR_; bL = bL_; bR = bR_;
    if (bk > 0.02) { tL = lerp(tL, pL[0], bk); tR = lerp(tR, pR[0], bk); bL = lerp(bL, pL[1], bk); bR = lerp(bR, pR[1], bk); } this.set('thighR', tL, 0, 0); this.set('thighL', tR, 0, 0); this.set('calfR', bL, 0, 0); this.set('calfL', bR, 0, 0); this.set('footR', ft(tL, bL), 0, 0); this.set('footL', ft(tR, bR), 0, 0); this.set('ballR', cl(s) * mv * gr * 0.4); this.set('ballL', cl(-s) * mv * gr * 0.4);
    // brazos: R acompaña a la pierna L; con la mano izquierda (L) se sujeta la caña
    const g = talk * (1 - fish), idle = (1 - mv) * gr; let al = s * A * 0.85 - run * 0.1 - air * 1.1 - swim * (1.9 + s * 1.1) - g * (0.35 + 0.3 * Math.sin(t * 3.1)) - sit * 0.4, ar = -s * A * 0.85 - run * 0.1 - air * 1.1 - swim * (1.9 - s * 1.1) - g * (0.25 + 0.28 * Math.sin(t * 2.3 + 1)) - sit * 0.4, el = -run * 1.3 - mv * 0.22 - sit * 0.55 - g * 0.95 - air * 0.5 - idle * 0.06, er = el;
    al = lerp(al, -0.65 + sw, swp); ar = lerp(ar, -0.55 + sw, swp); el = lerp(el, -0.55, swp); er = lerp(er, -0.55, swp);
    el *= 1 - swim * 0.8; er *= 1 - swim * 0.8; const pl = a.pull || 0; al = lerp(al, -0.62, fish); el = lerp(el, -0.75, fish); ar = lerp(ar, -0.6 + pl * 0.6, fish); er = lerp(er, -0.65 + pl * 0.4, fish); al = lerp(al, -2.7, up); ar = lerp(ar, -2.7, up); el = lerp(el, -0.3, up); er = lerp(er, -0.3, up);
    if (bk > 0.02) { al = lerp(al, -0.92, bk); ar = lerp(ar, -0.92, bk); el = lerp(el, -0.42, bk); er = lerp(er, -0.42, bk); } const wv = wave * Math.sin(t * 9), rl = -air * 0.5 + fish * 0.42 - run * 0.06 + br * 0.008 - up * 0.42, rr = air * 0.5 - fish * 0.28 + run * 0.06 - br * 0.008 + wave * 0.3 + up * 0.42, xr = lerp(ar, -2.45, wave), yr = lerp(er, -0.45, wave);
    this.set('clavR', 0, 0, up * -0.25 - air * 0.1); this.set('clavL', 0, 0, up * 0.25 + wave * 0.28 + air * 0.1); this.set('armR', al, 0, rl); this.set('armL', xr, 0, rr); this.set('foreR', el, sit * 0.35 + g * 0.3, 0); this.set('foreL', yr, -sit * 0.35 - g * 0.3, wv * 0.5);
    this.set('handR', 0.06 + g * Math.sin(t * 3.1) * 0.15, 0, 0); this.set('handL', 0.06, wave * -1.1, wv * 0.25); const cu = 0.18 + run * 0.8 * (1 - bk) + bk * 1.1, fg = Math.max(cu * (1 - wave), fish * 1.25); this.set('fingR', 0, 0, -Math.max(cu, fish * 1.1) * (1 - up)); this.set('fingL', 0, 0, fg * (1 - up));
    // la manga de kimono cuelga siempre hacia el suelo: deshace el giro de su brazo
    for (const [m, f, u, x, z, y] of [['mangaR', 'foreR', 'armR', al, rl, el], ['mangaL', 'foreL', 'armL', xr, rr, yr]]) { const b = B[m]; b.quaternion.copy(B[u].quaternion).multiply(B[f].quaternion).invert(); q_.setFromEuler(e_.set((x + y) * 0.35 + s * 0.12 * mv, 0, z * 0.5)); b.quaternion.multiply(q_); }
    // cabeza, pelo y gestos
    const hx = (w.hx = damp(w.hx ?? 0, -run * 0.1 - swim * 1.1 + (a.look?.[1] || 0) + g * Math.sin(t * 4.2) * 0.04, 12, dt)), hy = (w.hy = damp(w.hy ?? 0, clamp(a.look?.[0] || 0, -H.giro, H.giro), 9, dt)), hz = Math.sin(t * 0.8) * 0.018 + g * Math.sin(t * 1.7) * 0.03; this.set('neck', hx * 0.4, hy * 0.35, hz * 0.4); this.set('head', hx * 0.6, hy * 0.65, hz * 0.6);
    const S = this.sway, v = (hy - (this._hy ?? hy)) / Math.max(dt, 0.01), ty2 = clamp(-v * 0.08, -0.3, 0.3) + Math.sin(p * 1) * 0.05 * mv, tx = -clamp(sp / 7) * 0.22 + Math.abs(c) * 0.05 * mv - hx * 0.6 + br * 0.008; this._hy = hy; S[2] += ((ty2 - S[0]) * 60 - S[2] * 7) * dt; S[0] += S[2] * dt; S[3] += ((tx - S[1]) * 60 - S[3] * 7) * dt; S[1] += S[3] * dt; this.set('peloA', clamp(-S[1], -0.1, 0.4), 0, clamp(S[0], -0.35, 0.35)); this.set('peloB', clamp(-S[1], -0.1, 0.4) * 0.8, 0, clamp(S[0], -0.35, 0.35));
    this.blink -= dt; this.moodT -= dt; if (this.blink < -0.17) this.blink = 1.5 + Math.random() * 3.5; const gl = a.look?.[0] || 0, happy = this.moodT > 0;
    this.face(happy ? 3 : this.blink < 0 ? (this.blink < -0.04 && this.blink > -0.14 ? 2 : 1) : a.pull > 0.6 || air > 0.7 ? 6 : Math.abs(gl) > 0.55 && Math.abs(gl) > Math.abs(hy) + 0.12 ? (gl > 0 ? 5 : 4) : 0, a.talk ? [1, 2, 4, 5, 1, 6, 0, 2][Math.floor(t * 8.5) % 8] : happy ? 5 : a.pull > 0.6 ? 3 : air > 0.7 ? 6 : 0);
  }
  detail(on) { for (const l of this.lines) l.visible = on; }
}
export const PLAYER_LOOKS = [{ id: 'haru', h: 0.95 }, { id: 'aoi', h: 0.93 }, { id: 'sora', h: 0.95 }, { id: 'ren', h: 0.98 }];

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
