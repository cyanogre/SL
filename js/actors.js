// Habitantes: animales antropomórficos con esqueleto articulado, y los gatos de la isla.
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
const PI = Math.PI, lathes = new Map();
const lathe = (pts, n) => { const k = pts.join() + n; if (!lathes.has(k)) lathes.set(k, new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(Math.max(r, 0.001), y)), n)); return lathes.get(k); };
const lat = (m, c, pts, o = {}) => m.add(lathe(pts, o.n || 12), c, o.x || 0, o.y || 0, o.z || 0, { r: o.r, s: [1, 1, o.f || 1], mat: o.mat }); // perfil torneado, f = aplanado en profundidad
const STEP = 1 / 12; // las poses avanzan a doce fotogramas por segundo, como una hoja de sprites

export class Person {
  constructor(o) {
    this.o = o; this.root = new THREE.Group(); this.s = o.h || 1; this.root.scale.set(this.s * (o.wide || 1), this.s, this.s * (o.wide || 1)); this.lines = []; this.t = Math.random() * 9; this.acc = 1; this.blink = 2; this.yaw = 0; this.moodT = 0; this.w = {};
    const part = (parent, x, y, z, fn) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); const m = new Mesher(); m.jitter = 0; fn(m); const b = m.build(mats); g.add(b); for (const c of b.children) { c.castShadow = true; if (c.userData.mat === 'base') { const l = new THREE.Mesh(c.geometry, outline); this.lines.push(l); g.add(l); } } return g; };
    const { fur, fur2, top, bottom } = o, paw = o.paw || fur, K = o.kimono, dress = K || o.skirt, trouser = dress && !o.hakama ? fur : bottom, S = o.sp;
    this.hip = new THREE.Group(); this.root.add(this.hip);
    // ---------- piernas ----------
    const leg = (s) => {
      const a = part(this.hip, s * 0.092, 0, 0, (m) => lat(m, trouser, [[0.05, -0.38], [0.066, -0.34], [0.083, -0.16], [0.096, -0.02], [0.07, 0.05]], { n: 10, f: 1.06 }));
      const b = part(a, 0, -0.36, 0, (m) => { const bare = o.short || (dress && !o.hakama); lat(m, bare ? fur : trouser, [[0.04, -0.34], [0.041, -0.3], [0.06, -0.12], [0.056, 0], [0.03, 0.04]], { n: 10 }); if (o.short) { lat(m, trouser, [[0.074, -0.05], [0.07, 0.03]], { n: 10 }); lat(m, o.cuff || '#a9c4dc', [[0.078, -0.075], [0.077, -0.045]], { n: 10 }); } else if (!bare && !o.boots) lat(m, trouser, [[0.056, -0.33], [0.06, -0.27]], { n: 10 }); if (o.boots) lat(m, o.boots, [[0.052, -0.36], [0.066, -0.1], [0.075, -0.09]], { n: 10 }); const sh = o.boots || o.shoe || paw; m.sph(0.07, sh, 0, -0.365, 0.045, { s: [0.86, 0.68, 1.6], n: 10 }); if (!o.boots) m.box(0.115, 0.03, 0.22, o.sole || '#e9dcc2', 0, -0.42, 0.045); });
      return [a, b];
    };
    [this.lL, this.kL] = leg(-1); [this.lR, this.kR] = leg(1);
    // ---------- torso ----------
    this.torso = part(this.hip, 0, 0, 0, (m) => {
      const B = o.belly || 0; lat(m, top, [[0.12, -0.05], [0.158 + B, 0.02], [0.142 + B, 0.16], [0.152 + B * 0.6, 0.29], [0.156, 0.35], [0.136, 0.405], [0.092, 0.45], [0.055, 0.49]], { n: 16, f: 0.8 });
      lat(m, fur, [[0.075, 0.42], [0.062, 0.5], [0.068, 0.57]], { n: 10 }); lat(m, o.collar || (dress ? '#fffaf0' : top), [[0.098, 0.435], [0.086, 0.475]], { n: 12, f: 0.85 }); m.sph(0.07, fur2, 0, 0.43, 0.06, { s: [0.9, 0.9, 0.7], n: 10 });
      if (!dress) { lat(m, bottom, [[0.13, -0.08], [0.168 + B, -0.02], [0.156 + B, 0.075]], { n: 16, f: 0.82 }); lat(m, '#4a3a34', [[0.158 + B, 0.055], [0.156 + B, 0.085]], { n: 16, f: 0.83 }); }
      if (K) { const h = o.hakama ? bottom : top; lat(m, h, o.hakama ? [[0.25, -0.62], [0.2, -0.3], [0.165 + B, 0.06]] : [[0.165, -0.64], [0.19 + B * 0.5, -0.3], [0.17 + B, 0.02], [0.15 + B, 0.1]], { n: 16, f: 0.86 }); lat(m, o.obi, [[0.165 + B, 0.05], [0.158 + B, 0.12], [0.156 + B, 0.2]], { n: 16, f: 0.84 }); if (!o.hakama) { m.box(0.2, 0.17, 0.09, o.obi, 0, 0.05, -0.17); lat(m, '#fff6e0', [[0.168 + B, 0.115], [0.166 + B, 0.14]], { n: 16, f: 0.84 }); } for (const s of [-1, 1]) m.box(0.042, 0.26, 0.03, '#fffaf0', s * 0.05, 0.24, 0.118, { r: [-0.1, 0, s * 0.36] }); }
      if (o.skirt) lat(m, bottom, o.long ? [[0.25, -0.5], [0.225, -0.3], [0.17, -0.02], [0.145, 0.07]] : [[0.24, -0.24], [0.2, -0.1], [0.145, 0.07]], { n: 16, f: 0.9 });
      if (o.apron) { // delantal curvo que envuelve la cadera
        const ap = (pts, w) => m.add(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), 8, -w, w * 2), o.apron, 0, 0, 0, { s: [1, 1, 0.88] }), wr = K ? 0.2 : 0.18; ap([[wr + 0.03 + B, -0.36], [wr + 0.012 + B, -0.15], [0.182 + B, 0.02], [0.172 + B, 0.08]], 1.25); ap([[0.172 + B, 0.07], [0.158 + B, 0.17], [0.168 + B * 0.6, 0.31]], 0.62); lat(m, o.apron, [[0.176 + B, 0.045], [0.174 + B, 0.08]], { n: 16, f: 0.84 }); m.box(0.09, 0.07, 0.014, o.pocket || o.obi || '#fff3dc', 0.06, -0.12, wr * 0.88 + 0.012 + B); for (const s of [-1, 1]) m.box(0.022, 0.16, 0.02, o.apron, s * 0.076, 0.3, 0.115 + B * 0.4, { r: [-0.35, 0, s * 0.12] }); }
      if (o.coat) { lat(m, top, [[0.215, -0.34], [0.19, -0.1], [0.17 + B, 0.1]], { n: 16, f: 0.84 }); for (let i = 0; i < 3; i++) for (const s of [-1, 1]) m.sph(0.017, '#f0cc55', s * 0.055, 0.09 + i * 0.11, 0.148 + B * 0.7, { n: 6 }); }
      if (o.vest) for (const s of [-1, 1]) lat(m, o.vest, [[0.062, 0.04], [0.075, 0.2], [0.06, 0.42]], { n: 8, x: s * 0.092, z: 0.06 });
      if (o.scarf) { lat(m, o.scarf, [[0.1, 0.42], [0.112, 0.46], [0.08, 0.51]], { n: 12 }); m.box(0.075, 0.19, 0.03, o.scarf, 0.055, 0.25, 0.14, { r: [-0.12, 0, 0.1] }); }
      if (o.pack || o.strap) for (const s of [-1, 1]) m.box(0.024, 0.33, 0.03, o.strap || '#8a5a3e', s * 0.082, 0.08, 0.118, { r: [-0.05, 0, s * -0.03] });
      if (o.stripes) for (const [y, r] of [[0.13, 0.151], [0.23, 0.156], [0.33, 0.168]]) lat(m, o.stripes, [[r, y], [r + 0.002, y + 0.045]], { n: 16, f: 0.81 });
    });
    if (o.pack) this.pack = part(this.torso, 0, 0, 0, (m) => { m.box(0.27, 0.36, 0.15, o.pack, 0, 0.05, -0.205); m.box(0.2, 0.14, 0.06, o.pack2 || '#e8dcc0', 0, 0.08, -0.3); m.box(0.285, 0.08, 0.17, o.pack2 || '#e8dcc0', 0, 0.35, -0.205); m.tube(0.055, 0.055, 0.34, '#f1e6cc', 0.17, 0.48, -0.2, { r: [0, 0, PI / 2] }); });
    if (o.bag) this.pack = part(this.torso, 0, 0, 0, (m) => m.box(0.24, 0.22, 0.1, o.bag, 0, 0.1, -0.18));
    // ---------- brazos ----------
    const arm = (s) => {
      const a = part(this.torso, s * 0.152, 0.378, 0, (m) => { lat(m, o.sleeve ? fur : top, [[0.036, -0.26], [0.045, -0.13], [0.055, 0]], { n: 10 }); if (o.sleeve) lat(m, top, [[0.07, -0.13], [0.062, -0.06], [0.048, 0.02], [0.01, 0.044]], { n: 10 }); else m.sph(0.054, top, 0, -0.004, 0, { n: 10 }); if (K) lat(m, top, [[0.09, -0.25], [0.07, -0.02]], { n: 10 }); });
      const b = part(a, 0, -0.245, 0, (m) => { const c = o.sleeve ? fur : top; lat(m, c, [[0.027, -0.2], [0.039, -0.08], [0.036, 0.01], [0.02, 0.035]], { n: 10 }); if (K) lat(m, top, [[0.115, -0.15], [0.085, 0.03]], { n: 10, f: 0.7 }); m.sph(0.045, paw, 0, -0.235, 0.004, { s: [0.72, 1.12, 0.9], n: 9 }); m.sph(0.02, paw, -s * 0.03, -0.215, 0.025, { n: 6 }); });
      return [a, b];
    };
    [this.aL, this.eL] = arm(-1); [this.aR, this.eR] = arm(1);
    // ---------- cola ----------
    const T = { zorro: [[0.045, 0.095], [0.095, 0.125], [0.125, 0.02], 0.21, 1], lobo: [[0.045, 0.08], [0.08, 0.09], [0.09, 0.02], 0.17, 1], tanuki: [[0.055, 0.09], [0.09, 0.1], [0.1, 0.04], 0.15, 0], panda: [[0.055, 0.08], [0.08, 0.085], [0.085, 0.04], 0.21, 0], nutria: [[0.075, 0.06], [0.06, 0.042], [0.042, 0.01], 0.19, 0], ardilla: [[0.045, 0.09], [0.09, 0.125], [0.125, 0.05], 0.2, 2], macaco: [[0.035, 0.03], [0.03, 0.02], [0.02, 0.01], 0.06, 0], shiba: [[0.05, 0.07], [0.07, 0.075], [0.075, 0.03], 0.13, 3], buho: [[0.09, 0.1], [0.1, 0.08], [0.08, 0.03], 0.09, 0] }[S];
    this.tail = []; if (T) { let par = this.hip; const D = T[3]; this.curl = [[0.95, 0.12, 0.2], [1.1, -0.1, -0.35], [2.2, 0.45, 0.6], [2.5, 0.75, 0.9]][T[4]].map((a) => -a); this.curl[0] = -(PI - [0.95, 0.75, 2.75, 2.7][T[4]]); if (T[4] === 0) this.curl = [-2.15, 0.12, 0.1]; if (T[4] === 1) this.curl = [-2.3, 0.35, 0.45]; if (T[4] === 2) this.curl = [-0.75, 0.3, 0.05]; if (T[4] === 3) this.curl = [-0.9, 0.95, 1.15];
      for (let i = 0; i < 3; i++) { const [a, b] = T[i], c = S === 'panda' ? [fur, o.fur3, fur][i] : i === 2 ? o.tip || fur : fur; par = part(par, 0, i ? D : 0.02, i ? 0 : -0.1, (m) => { m.sph(a, i === 2 ? fur : c, 0, 0, 0, { n: 9 }); lat(m, c, [[a, 0], [(a + b) / 2 + 0.012, D * 0.5], [b, D]], { n: 10 }); if (i === 2) m.sph(b * 1.02, c, 0, D, 0, { s: [1, 1.5, 1], n: 9 }); if (S === 'panda') lat(m, o.fur3, [[(a + b) / 2 + 0.014, D * 0.35], [(a + b) / 2 + 0.014, D * 0.62]], { n: 10 }); }); this.tail.push(par); } }
    else if (S === 'conejo' || S === 'oso' || S === 'ciervo') part(this.hip, 0, 0.03, -0.15, (m) => m.sph(S === 'oso' ? 0.055 : 0.07, S === 'oso' ? fur : fur2, 0, 0, 0, { n: 9 }));
    // ---------- cabeza ----------
    this.head = part(this.torso, 0, 0.53, 0.005, (m) => {
      const tri = (x, y, h, w, c, c2, lean, tip) => { for (const s of [-1, 1]) m.at(s * x, y, -0.01, s * 0.25, (m) => { m.tube(w, 0.006, h, c, 0, 0, 0, { n: 8 }); m.at(0, 0.012, w * 0.42, 0, (m) => m.tube(w * 0.6, 0.004, h * 0.72, c2, 0, 0, 0, { n: 6 })); if (tip) m.tube(w * 0.42, 0.006, h * 0.4, tip, 0, h * 0.62, 0, { n: 8 }); }, -0.05, s * -lean); };
      const round = (x, y, r, c, c2) => { for (const s of [-1, 1]) { m.sph(r, c, s * x, y, -0.02, { s: [1, 1, 0.55], n: 10 }); m.sph(r * 0.62, c2, s * x, y, 0.012, { s: [1, 1, 0.5], n: 8 }); } };
      const skull = (c, w = 1) => m.sph(0.185, c, 0, 0.19, 0, { s: [1.02 * w, 0.95, 0.98], n: 16 }), cheek = (c, r = 0.085, y = 0.12) => { for (const s of [-1, 1]) m.sph(r, c, s * 0.115, y, 0.045, { s: [1, 0.85, 1.05], n: 10 }); };
      const snout = (c, l, r, y = 0.115, nr = 0.026, nc = '#2a2028') => { m.sph(r, c, 0, y, 0.13 + l * 0.35, { s: [1, 0.78, 1 + l * 6], n: 12 }); m.sph(nr, nc, 0, y + r * 0.42, 0.13 + l * 0.35 + r * (1 + l * 6) - nr * 0.5, { s: [1.25, 0.85, 0.8], n: 8 }); };
      const E = o.ear2 || '#f0a99a';
      if (S === 'zorro') { skull(fur); cheek(fur2, 0.092, 0.115); snout(fur2, 0.09, 0.062); m.sph(0.05, fur, 0, 0.155, 0.185, { s: [0.75, 0.6, 1.5], n: 8 }); tri(0.105, 0.29, 0.2, 0.078, fur, E, 0.24, o.eartip || '#3a2a30'); }
      if (S === 'lobo') { skull(fur); cheek(fur2, 0.095, 0.11); snout(fur2, 0.08, 0.068, 0.115, 0.03); m.sph(0.055, fur, 0, 0.16, 0.18, { s: [0.8, 0.6, 1.5], n: 8 }); tri(0.105, 0.3, 0.16, 0.07, fur, E, 0.16); for (const s of [-1, 1]) m.sph(0.022, fur2, s * 0.075, 0.262, 0.15, { s: [1.3, 0.7, 0.6], n: 6 }); }
      if (S === 'shiba') { skull(fur); cheek(fur2, 0.1, 0.11); snout(fur2, 0.045, 0.066, 0.11, 0.028); tri(0.112, 0.3, 0.13, 0.066, fur, E, 0.2); for (const s of [-1, 1]) m.sph(0.02, fur2, s * 0.072, 0.268, 0.152, { s: [1.3, 0.8, 0.6], n: 6 }); }
      if (S === 'tanuki') { skull(fur, 1.04); cheek(fur, 0.09, 0.11); for (const s of [-1, 1]) m.sph(0.07, o.fur3, s * 0.085, 0.172, 0.12, { s: [1.15, 0.72, 0.75], r: [0, 0, s * -0.4], n: 10 }); m.sph(0.07, fur2, 0, 0.255, 0.13, { s: [1.5, 0.5, 0.6], n: 8 }); snout(fur2, 0.045, 0.06, 0.11, 0.027); round(0.13, 0.335, 0.062, o.fur3, fur2); }
      if (S === 'panda') { skull(fur, 1.05); cheek(fur2, 0.085, 0.115); snout(fur2, 0.03, 0.058, 0.11, 0.024); for (const s of [-1, 1]) { m.sph(0.03, fur2, s * 0.078, 0.265, 0.148, { s: [1.2, 0.75, 0.6], n: 7 }); m.sph(0.03, o.fur3, s * 0.1, 0.12, 0.13, { s: [0.7, 1.4, 0.7], n: 7 }); } tri(0.125, 0.29, 0.13, 0.075, fur2, o.fur3, 0.4); }
      if (S === 'nutria') { skull(fur, 1.05); m.sph(0.088, fur2, 0, 0.105, 0.115, { s: [1.3, 0.8, 0.95], n: 12 }); m.sph(0.034, '#3a2a30', 0, 0.148, 0.205, { s: [1.2, 0.75, 0.6], n: 8 }); round(0.17, 0.29, 0.038, fur, E); }
      if (S === 'conejo') { skull(fur); cheek(fur2, 0.08, 0.11); m.sph(0.055, fur2, 0, 0.115, 0.15, { s: [1.15, 0.8, 0.9], n: 10 }); m.sph(0.018, '#e8828a', 0, 0.14, 0.2, { s: [1.2, 0.8, 0.7], n: 7 }); for (const s of [-1, 1]) m.at(s * 0.075, 0.33, -0.02, 0, (m) => { lat(m, fur, [[0.03, 0], [0.056, 0.12], [0.05, 0.24], [0.012, 0.34]], { n: 9, f: 0.55 }); lat(m, E, [[0.012, 0.03], [0.034, 0.12], [0.03, 0.22], [0.006, 0.29]], { n: 8, f: 0.4, z: 0.02 }); }, -0.12, s * -0.17); }
      if (S === 'ardilla') { skull(fur); cheek(fur2, 0.09, 0.105); m.sph(0.055, fur2, 0, 0.115, 0.155, { s: [1.1, 0.8, 1], n: 10 }); m.sph(0.02, '#4a2a2c', 0, 0.143, 0.207, { s: [1.2, 0.8, 0.7], n: 7 }); tri(0.11, 0.3, 0.17, 0.05, fur, E, 0.18, o.fur3); }
      if (S === 'ciervo') { skull(fur, 0.95); m.sph(0.066, fur, 0, 0.13, 0.15, { s: [0.95, 0.85, 1.4], n: 11 }); m.sph(0.055, fur2, 0, 0.1, 0.205, { s: [1, 0.72, 0.9], n: 10 }); m.sph(0.03, '#33252b', 0, 0.132, 0.25, { s: [1.15, 0.8, 0.6], n: 8 }); for (const s of [-1, 1]) m.at(s * 0.155, 0.25, -0.03, 0, (m) => { lat(m, fur, [[0.018, 0], [0.052, 0.08], [0.036, 0.16], [0.006, 0.2]], { n: 8, f: 0.5 }); lat(m, E, [[0.006, 0.02], [0.03, 0.08], [0.005, 0.16]], { n: 7, f: 0.4, z: 0.016 }); }, 0, s * -1.25); for (let i = 0; i < 5; i++) m.sph(0.012, fur2, -0.08 + i * 0.04, 0.35 - Math.abs(i - 2) * 0.01, 0.07 - (i % 2) * 0.05, { n: 5 }); }
      if (S === 'oso') { skull(fur, 1.08); cheek(fur, 0.095, 0.115); snout(fur2, 0.04, 0.076, 0.11, 0.034); round(0.145, 0.33, 0.062, fur, fur2); }
      if (S === 'macaco') { m.sph(0.2, fur, 0, 0.19, -0.02, { s: [1.05, 1, 0.92], n: 16 }); m.sph(0.15, o.face, 0, 0.17, 0.06, { s: [0.98, 0.98, 0.87], n: 14 }); m.sph(0.08, o.face, 0, 0.1, 0.13, { s: [1.05, 0.72, 0.85], n: 11 }); for (const s of [-1, 1]) { m.sph(0.045, o.face, s * 0.2, 0.17, 0, { s: [0.5, 1, 0.8], n: 8 }); m.sph(0.008, '#5a2430', s * 0.014, 0.135, 0.2, { n: 5 }); } }
      if (S === 'buho') { m.sph(0.2, fur, 0, 0.19, -0.01, { s: [1.06, 0.98, 0.94], n: 16 }); for (const s of [-1, 1]) { m.sph(0.1, fur2, s * 0.076, 0.185, 0.11, { s: [1, 1.08, 0.72], n: 12 }); m.at(s * 0.12, 0.33, 0, 0, (m) => m.tube(0.045, 0.005, 0.12, fur, 0, 0, 0, { n: 6 }), 0, s * -0.4); } m.at(0, 0.155, 0.19, 0, (m) => m.tube(0.03, 0.004, 0.085, '#e8a83a', 0, 0, 0, { n: 6 }), 2.5); }
      // flequillos, moños y barbas de pelaje
      const tuft = (x, y, z, l, w, rx, rz, c = o.hair) => m.sph(w, c, x, y, z, { n: 8, s: [1, l / w, 0.75], r: [rx, 0, rz] });
      if (o.style === 'tuft') for (const [x, rz] of [[-0.045, 0.6], [0, 0.1], [0.05, -0.5]]) tuft(x, 0.375, 0.06, 0.075, 0.034, 0.5, rz);
      if (o.style === 'spiky') { for (let i = 0; i < 5; i++) tuft(-0.09 + i * 0.045, 0.345 - Math.abs(i - 2) * 0.012, 0.115, 0.08, 0.034, -0.5, 0.5 - i * 0.24); for (let i = 0; i < 4; i++) tuft(-0.08 + i * 0.052, 0.38, -0.02, 0.08, 0.042, -0.6, 0.5 - i * 0.33); }
      if (o.style === 'bangs') { for (let i = 0; i < 5; i++) tuft(-0.11 + i * 0.05, 0.315 - Math.abs(i - 2) * 0.008, 0.135, 0.07, 0.036, -0.3, 0.3 - i * 0.12); for (const s of [-1, 1]) tuft(s * 0.175, 0.17, 0.045, 0.13, 0.04, 0, s * 0.08); }
      if (o.style === 'bun') { m.sph(0.085, o.hair, 0, 0.42, -0.09, { n: 12 }); tuft(-0.05, 0.345, 0.11, 0.08, 0.045, -0.4, 0.6); tuft(0.05, 0.345, 0.11, 0.08, 0.045, -0.4, -0.6); if (o.pin) { m.tube(0.009, 0.009, 0.28, o.pin, -0.14, 0.44, -0.09, { r: [0, 0, -1.4] }); m.sph(0.03, '#e8604a', 0.14, 0.49, -0.09); } }
      if (o.style === 'long') { for (let i = 0; i < 4; i++) tuft(-0.09 + i * 0.05, 0.325, 0.125, 0.07, 0.04, -0.3, 0.7 - i * 0.2); m.sph(0.13, o.hair, 0, 0.08, -0.13, { s: [1.05, 1.5, 0.6], n: 12 }); lat(m, o.hair, [[0.03, -0.32], [0.085, -0.2], [0.11, 0.05]], { n: 10, z: -0.15, f: 0.6 }); }
      if (o.beard) { m.sph(0.095, o.beard, 0, 0.03, 0.105, { s: [1.05, 0.95, 0.75], n: 12 }); for (const s of [-1, 1]) { m.sph(0.05, o.beard, s * 0.105, 0.075, 0.085, { s: [0.8, 1.2, 0.9], n: 8 }); m.sph(0.034, o.beard, s * 0.035, 0.083, 0.2, { s: [1.3, 0.55, 0.6], r: [0, 0, s * -0.35], n: 7 }); } }
      // sombreros
      const H = o.hat; if (H === 'straw') { lat(m, '#e6c475', [[0.37, 0.27], [0.36, 0.285], [0.18, 0.335], [0.165, 0.43], [0.1, 0.47], [0, 0.475]], { n: 18, z: -0.02 }); lat(m, o.band || '#c8452f', [[0.183, 0.335], [0.176, 0.375]], { n: 18, z: -0.02 }); }
      if (H === 'captain') { lat(m, '#22344f', [[0.165, 0.315], [0.17, 0.365]], { n: 16 }); lat(m, '#fbf8ee', [[0.17, 0.36], [0.205, 0.41], [0.18, 0.445], [0, 0.45]], { n: 16 }); m.sph(0.1, '#1b2436', 0, 0.318, 0.155, { s: [1.25, 0.16, 0.75], r: [0.2, 0, 0], n: 9 }); m.sph(0.026, '#f0cc55', 0, 0.362, 0.17, { n: 6 }); }
      if (H === 'towel') { lat(m, '#fbfaf2', [[0.183, 0.27], [0.176, 0.325], [0.14, 0.34]], { n: 16, r: [-0.12, 0, 0] }); m.sph(0.045, '#fbfaf2', 0.1, 0.32, 0.145, { s: [1.3, 0.7, 0.7], n: 8 }); m.sph(0.04, '#3f7fb5', -0.03, 0.3, 0.17, { s: [1.2, 0.5, 0.4], n: 7 }); }
      if (H === 'eboshi') { lat(m, '#262833', [[0.135, 0.33], [0.13, 0.42], [0.1, 0.54], [0.04, 0.585], [0, 0.59]], { n: 14, r: [-0.1, 0, 0] }); }
      if (H === 'beret') { m.sph(0.16, '#d04a38', 0.035, 0.375, 0, { s: [1.12, 0.36, 1.1], r: [0, 0, -0.16], n: 14 }); m.tube(0.009, 0.009, 0.05, '#d04a38', 0.045, 0.42, 0); }
      if (H === 'cap') { m.add(new THREE.SphereGeometry(0.192, 14, 7, 0, 6.283, 0, 1.3), '#fbf6e6', 0, 0.205, -0.005); m.sph(0.11, '#d04a38', 0, 0.275, 0.17, { s: [1.15, 0.14, 0.95], r: [0.12, 0, 0], n: 10 }); }
    });
    // ---------- cara: ojos grandes legibles a pocos píxeles ----------
    const ex = o.ex || { buho: 0.076, macaco: 0.058, ciervo: 0.092, nutria: 0.088 }[S] || 0.076, ey = { buho: 0.195, macaco: 0.195 }[S] || 0.195, ez = { buho: 0.175, macaco: 0.172, oso: 0.157, tanuki: 0.163, ciervo: 0.137 }[S] || 0.155, ink = '#2a1c24', eye = o.eye || '#5a3a2a';
    const fp = (fn) => { const g = new THREE.Group(), m = new Mesher(); m.jitter = 0; m.mat = 'glow'; fn(m); const b = m.build(mats); for (const c of b.children) c.castShadow = false; g.add(b); this.head.add(g); return g; };
    this.fOpen = fp((m) => { for (const s of [-1, 1]) m.at(s * ex, ey, ez, s * 0.38, (m) => { if (!o.old) m.sph(0.04, '#fffdf6', 0, 0, 0, { s: [0.86, 1.12, 0.36], n: 9 }); m.sph(0.033, o.old ? ink : eye, s * -0.004, -0.002, 0.009, { s: [0.86, 1.2, 0.36], n: 9 }); if (!o.old) m.sph(0.02, ink, s * -0.004, -0.002, 0.018, { s: [0.9, 1.35, 0.3], n: 7 }); m.sph(0.012, '#ffffff', 0.011, 0.018, 0.022, { n: 6, s: [1, 1.1, 0.5] }); m.box(0.06, 0.012, 0.012, o.old ? fur2 : ink, 0, o.old ? 0.052 : 0.038, 0.006, { r: [0, 0, s * -0.1] }); }); });
    this.fShut = fp((m) => { for (const s of [-1, 1]) m.at(s * ex, ey - 0.006, ez + 0.008, s * 0.38, (m) => m.box(0.062, 0.014, 0.012, ink, 0, 0, 0.006)); });
    this.fHappy = fp((m) => { for (const s of [-1, 1]) m.at(s * ex, ey, ez + 0.008, s * 0.38, (m) => { for (const k of [-1, 1]) m.box(0.04, 0.014, 0.012, ink, k * 0.016, 0, 0.006, { r: [0, 0, k * -0.6] }); }); });
    const mz = { zorro: 0.235, lobo: 0.225, shiba: 0.195, tanuki: 0.19, panda: 0.185, nutria: 0.197, oso: 0.21, ciervo: 0.245, macaco: 0.2 }[S] || 0.2; this.fTalk = fp((m) => { if (S !== 'buho') { m.sph(0.024, '#7a2c36', 0, 0.068, mz - 0.012, { s: [1, 0.95, 0.6], n: 8 }); m.sph(0.014, '#f08a88', 0, 0.06, mz + 0.001, { s: [1, 0.6, 0.5], n: 6 }); } });
    if (o.glasses) part(this.head, 0, 0, 0, (m) => { for (const s of [-1, 1]) m.add(new THREE.TorusGeometry(0.058, 0.008, 5, 14), '#3a4a63', s * ex, ey, ez + 0.03, { r: [0, s * 0.25, 0] }); m.box(0.05, 0.012, 0.012, '#3a4a63', 0, ey, ez + 0.045); });
    this.hand = new THREE.Group(); this.hand.position.set(0, -0.225, 0.02); this.eR.add(this.hand); this.setFace(0); this.pose(STEP, {});
  }
  setFace(f) { if (this._f === f) return; this._f = f; this.fOpen.visible = f === 0 || f === 2; this.fShut.visible = f === 1; this.fHappy.visible = f === 3; this.fTalk.visible = f === 2 || f === 3; }
  smile(t = 2) { this.moodT = t; }
  // a: {speed, air, swim, sit, fish, talk, wave, sweep}
  update(dt, a = {}) { this.acc += dt; if (this.acc >= STEP) { this.pose(Math.min(this.acc, 0.2), a); this.acc = 0; } this.root.rotation.y = this.yaw; }
  pose(dt, a) {
    this.t += dt; const t = this.t, w = this.w, k = (n, v, r = 10) => (w[n] = damp(w[n] ?? 0, v, r, dt)), cl = (v) => Math.max(0, v);
    const sp = k('sp', a.speed || 0, 14), run = clamp((sp - 3.6) / 3), mv = clamp(sp / 1.4), sit = k('sit', a.sit ? 1 : 0, 12), swim = k('swim', a.swim ? 1 : 0, 10), air = k('air', a.air ? 1 : 0, 18), fish = k('fish', a.fish ? 1 : 0, 12), talk = k('talk', a.talk ? 1 : 0, 9), wave = k('wave', a.wave ? 1 : 0, 12), up = k('up', a.show ? 1 : 0, 12);
    if (this.pack) this.pack.visible = !a.swim && !a.bath;
    this.ph = (this.ph || 0) + dt * (sp * 1.95 / this.s + swim * 3); const p = this.ph, s = Math.sin(p), c = Math.cos(p), gr = (1 - swim) * (1 - sit), A = mv * lerp(0.5, 0.85, run) * gr * (this.o.kimono ? 0.62 : 1);
    this.hip.position.y = lerp(0.79 + Math.abs(c) * 0.04 * mv * gr - run * 0.03 - sit * 0.29, 0.62, swim) + Math.sin(t * 1.8) * 0.004; this.hip.rotation.x = lerp(run * 0.2 + mv * 0.05, 1.35, swim); this.hip.rotation.z = s * 0.025 * mv; this.hip.rotation.y = -s * 0.09 * mv * gr;
    const sk = swim * Math.sin(p * 2) * 0.35, bend = lerp(0.75, 1.35, run) * mv * gr; this.lL.rotation.x = -s * A - sit * 1.5 - air * 0.7 + sk; this.lR.rotation.x = s * A - sit * 1.5 + air * 0.15 - sk; this.kL.rotation.x = cl(-c) * bend * 0.75 + 0.05 + sit * 1.42 + air * 0.9 + cl(sk) * 0.5; this.kR.rotation.x = cl(c) * bend * 0.75 + 0.05 + sit * 1.42 + air * 0.5 + cl(-sk) * 0.5;
    this.torso.rotation.y = s * 0.17 * mv; this.torso.rotation.x = sit * 0.05; this.torso.scale.y = 1 + Math.sin(t * 1.8) * 0.01;
    const g = talk * (1 - fish); let al = s * A * 0.9 - run * 0.1 - air * 1.1 - swim * (1.9 + Math.sin(p) * 1.1) - g * (0.35 + 0.3 * Math.sin(t * 3.1)) - sit * 0.35, ar = -s * A * 0.9 - run * 0.1 - air * 1.1 - swim * (1.9 - Math.sin(p) * 1.1) - g * (0.25 + 0.28 * Math.sin(t * 2.3 + 1)) - sit * 0.35, el = -0.18 - run * 1.25 - mv * 0.2 - sit * 0.75 - g * 0.9 - air * 0.5, er = el;
    if (a.sweep) { al = -0.65 + Math.sin(t * 2.2) * 0.25; ar = -0.55 + Math.sin(t * 2.2) * 0.25; el = er = -0.5; this.torso.rotation.y += Math.sin(t * 2.2) * 0.25; }
    el *= 1 - swim * 0.8; al = lerp(al, -0.6, fish); el = lerp(el, -0.75, fish); ar = lerp(ar, -0.6 + (a.pull || 0) * 0.6, fish); er = lerp(er, -0.65 + (a.pull || 0) * 0.4, fish); al = lerp(al, -2.75, up); ar = lerp(ar, -2.75, up); el = lerp(el, -0.25, up); er = lerp(er, -0.25, up);
    this.aL.rotation.set(al, 0, -0.17 - air * 0.6 + fish * 0.45 - run * 0.12); this.aR.rotation.set(lerp(ar, -2.5, wave), 0, 0.17 + air * 0.6 - fish * 0.3 + run * 0.12 + wave * 0.35); this.eL.rotation.x = el; this.eR.rotation.x = lerp(er, -0.35, wave); this.eR.rotation.z = wave * Math.sin(t * 9) * 0.5;
    this.tail.forEach((q, i) => { q.rotation.x = this.curl[i] + Math.sin(t * 1.6 - i * 0.7) * 0.05 + (i ? 0 : -mv * 0.12 * (1 - swim)) + (i ? 0 : sit * 1.6); q.rotation.z = Math.sin(t * (1.7 + mv * 3 + (this.moodT > 0 ? 6 : 0)) - i * 0.8) * (0.1 + mv * 0.09 + (this.moodT > 0 ? 0.12 : 0)); });
    this.head.rotation.x = damp(this.head.rotation.x, -run * 0.18 - swim * 1.15 + (a.look?.[1] || 0) + talk * Math.sin(t * 4.2) * 0.05, 12, dt); this.head.rotation.y = damp(this.head.rotation.y, a.look?.[0] || 0, 9, dt); this.head.rotation.z = Math.sin(t * 0.8) * 0.025;
    this.blink -= dt; this.moodT -= dt; if (this.blink < -0.12) this.blink = 1.5 + Math.random() * 3.5; this.setFace(this.blink < 0 ? 1 : a.talk && Math.sin(t * 17) > -0.1 ? 2 : this.moodT > 0 ? 3 : 0);
  }
  detail(on) { for (const l of this.lines) l.visible = on; }
}

export const PLAYER_LOOKS = [
  { sp: 'zorro', fur: '#e8843c', fur2: '#fff3dc', tip: '#fff3dc', paw: '#4a3038', hair: '#f3a055', style: 'tuft', top: '#fdfaf2', stripes: '#3f7fb5', bottom: '#44658f', short: 1, sleeve: 1, pack: '#d8432f', eye: '#3f8a5a', h: 0.95 },
  { sp: 'conejo', fur: '#f4ead8', fur2: '#fffdf6', hair: '#fffdf6', style: 'tuft', top: '#f4c23f', bottom: '#4a6a94', short: 1, sleeve: 1, pack: '#3f8f8a', eye: '#b8404a', h: 0.92 },
  { sp: 'tanuki', fur: '#a5805c', fur2: '#ecd9b8', fur3: '#4a3834', paw: '#4a3834', tip: '#4a3834', hair: '#8a6848', top: '#ef7f6a', bottom: '#f2ead8', short: 1, sleeve: 1, pack: '#3f6fa3', eye: '#8a5a24', h: 0.94 },
  { sp: 'shiba', fur: '#d99a4e', fur2: '#fff2da', tip: '#fff2da', hair: '#d99a4e', top: '#4fa07a', bottom: '#d9c49a', short: 1, sleeve: 1, hat: 'cap', pack: '#e0a63a', eye: '#5a3420', h: 0.95 },
];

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
  const S = 72, scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(22, 1, 0.1, 10), out = {}, sun = new THREE.DirectionalLight('#fff3dc', 2.7); sun.position.set(1.6, 2.6, 3); scene.add(sun, new THREE.HemisphereLight('#e4f0ff', '#a89a9a', 1.9));
  const pass = new PixelPass(), rt = new THREE.WebGLRenderTarget(S, S), buf = new Uint8Array(S * S * 4), c = document.createElement('canvas'); pass.size(S, S); pass.m.uniforms.edge.value = 0; c.width = c.height = S; const x = c.getContext('2d'); renderer.setClearColor(0, 0);
  for (const [id, p] of people) { const par = p.root.parent, sc = p.root.scale.clone(), pos = p.root.position.clone(), y = p.yaw; scene.add(p.root); p.root.scale.setScalar(1); p.root.position.set(0, 0, 0); p.yaw = 0.42; p.moodT = 0; p.blink = 2; p.acc = 1; p.update(0.02, {}); const big = ['conejo'].includes(p.o.sp) || p.o.hat === 'eboshi' ? 0.09 : 0; cam.position.set(0, 1.5 + big * 0.6, 2.5 + big * 3); cam.lookAt(0, 1.45 + big, 0);
    pass.render(renderer, scene, cam, rt); renderer.readRenderTargetPixels(rt, 0, 0, S, S, buf); const im = x.createImageData(S, S); for (let j = 0; j < S; j++) im.data.set(buf.subarray((S - 1 - j) * S * 4, (S - j) * S * 4), j * S * 4); x.putImageData(im, 0, 0); out[id] = c.toDataURL();
    p.root.scale.copy(sc); p.root.position.copy(pos); p.yaw = y; par ? par.add(p.root) : scene.remove(p.root); }
  rt.dispose(); pass.rt.dispose(); return out;
}
