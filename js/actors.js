// Personajes y animales construidos con piezas simples y animados por código.
import * as THREE from '../vendor/three.module.min.js';
import { Mesher } from './mesher.js';
import { clamp, damp, dampAng, lerp, rng } from './util.js';

let mats, outline;
export function initActors(m) {
  mats = { base: m.base, glow: m.glow, sway: m.sway };
  outline = new THREE.MeshBasicMaterial({ color: '#33252b', side: THREE.BackSide });
  outline.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed=position+normalize(normal)*.011;'); };
}
function faceTexture(o) {
  const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'), eye = o.eye || '#3a2620';
  for (let f = 0; f < 4; f++) {
    x.save(); x.translate((f % 2) * 256, (f >> 1) * 256); x.lineCap = 'round'; const ink = '#4a2e28', E = 62, Y = 132;
    x.fillStyle = 'rgba(240,110,95,.32)'; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(128 + s * 84, 168, 22, 13, 0, 0, 7); x.fill(); }
    for (const s of [-1, 1]) {
      const ex = 128 + s * E;
      if (f === 1 || f === 3) { x.strokeStyle = ink; x.lineWidth = 7; x.beginPath(); f === 1 ? x.arc(ex, Y - 8, 19, 0.35, Math.PI - 0.35) : x.arc(ex, Y + 12, 20, Math.PI + 0.35, -0.35); x.stroke(); }
      else if (o.old) { x.fillStyle = ink; x.beginPath(); x.ellipse(ex, Y, 11, 14, 0, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(ex + 4, Y - 5, 3.6, 0, 7); x.fill(); x.strokeStyle = 'rgba(90,50,40,.45)'; x.lineWidth = 4; x.beginPath(); x.moveTo(ex + s * 24, Y - 2); x.lineTo(ex + s * 35, Y - 7); x.moveTo(ex + s * 24, Y + 7); x.lineTo(ex + s * 34, Y + 9); x.stroke(); }
      else { x.fillStyle = '#fff'; x.beginPath(); x.ellipse(ex, Y, 20, 27, 0, 0, 7); x.fill(); x.fillStyle = eye; x.beginPath(); x.ellipse(ex - s * 1, Y + 1, 16, 24, 0, 0, 7); x.fill(); x.fillStyle = '#1c1214'; x.beginPath(); x.ellipse(ex - s * 1, Y, 9, 14, 0, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.ellipse(ex + 5, Y - 10, 6.5, 8, 0, 0, 7); x.ellipse(ex - 6, Y + 12, 3.5, 4, 0, 0, 7); x.fill(); x.strokeStyle = ink; x.lineWidth = 7.5; x.beginPath(); x.moveTo(ex - s * 20, Y - 16); x.quadraticCurveTo(ex, Y - 37, ex + s * 23, Y - 14); x.stroke(); }
      x.strokeStyle = o.brow || o.hair; x.lineWidth = o.old ? 9 : 7; x.beginPath(); x.moveTo(ex - s * 17, Y - 48 + (f === 2 ? -4 : 0)); x.quadraticCurveTo(ex + s * 4, Y - 57 + (f === 2 ? -5 : 0), ex + s * 22, Y - 46); x.stroke();
      if (o.glasses) { x.strokeStyle = '#2f3a4a'; x.lineWidth = 5; x.beginPath(); x.ellipse(ex, Y, 33, 32, 0, 0, 7); x.stroke(); }
    }
    if (o.glasses) { x.beginPath(); x.moveTo(98, Y - 4); x.lineTo(158, Y - 4); x.stroke(); }
    x.fillStyle = 'rgba(190,95,70,.5)'; x.beginPath(); x.ellipse(128, 164, 6, 4, 0, 0, 7); x.fill();
    if (f === 2 || f === 3) { x.fillStyle = '#8f3a3a'; x.beginPath(); x.moveTo(107, 188); x.quadraticCurveTo(128, f === 2 ? 224 : 230, 149, 188); x.quadraticCurveTo(128, 194, 107, 188); x.fill(); x.fillStyle = '#ec8f88'; x.beginPath(); x.ellipse(128, 207, 9, 5, 0, 0, 7); x.fill(); } else { x.strokeStyle = ink; x.lineWidth = 5.5; x.beginPath(); x.moveTo(112, 192); x.quadraticCurveTo(128, 203, 144, 192); x.stroke(); }
    x.restore();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
let faceGeo;
const faceGeos = () => (faceGeo ||= [0, 1, 2, 3].map((f) => { const g = new THREE.SphereGeometry(0.306, 18, 14, Math.PI / 2 - 1.02, 2.04, Math.PI / 2 - 0.72, 1.44), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, (u.getX(i) + (f % 2)) / 2, 1 - ((f >> 1) + 1 - u.getY(i)) / 2); return g; }));

export class Person {
  constructor(o) {
    this.o = o; this.root = new THREE.Group(); this.s = o.h || 1; this.root.scale.set(this.s * (o.wide || 1), this.s, this.s * (o.wide || 1)); this.lines = []; this.t = Math.random() * 9; this.blink = 2; this.yaw = 0; this.mood = 0; this.moodT = 0; this.w = {};
    const part = (parent, x, y, z, fn, noLine) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); const m = new Mesher(); m.jitter = 0; fn(m); const b = m.build(mats); g.add(b); if (!noLine) for (const c of b.children) if (c.userData.mat === 'base') { const l = new THREE.Mesh(c.geometry, outline); this.lines.push(l); g.add(l); } return g; };
    const { skin, hair, top, bottom } = o, shoe = o.boots || (o.kimono ? '#e9dcc2' : '#5b4038'), K = o.kimono || o.long;
    this.hip = new THREE.Group(); this.hip.position.y = 0.6; this.root.add(this.hip);
    const leg = (s) => part(this.hip, s * 0.105, 0, 0, (m) => { m.tube(0.075, 0.1, 0.5, o.skirt || K ? skin : bottom, 0, -0.5, 0); if (o.short) m.tube(0.078, 0.082, 0.24, skin, 0, -0.5, 0); m.sph(0.1, shoe, 0, -0.53, 0.035, { s: [0.95, 0.72, 1.45] }); if (o.boots) m.tube(0.1, 0.105, 0.2, shoe, 0, -0.52, 0); });
    this.lL = leg(-1); this.lR = leg(1);
    this.torso = part(this.hip, 0, 0, 0, (m) => {
      m.tube(0.215, 0.165, 0.5, top, 0, -0.03, 0, { n: 12 }); m.sph(0.165, top, 0, 0.46, 0, { s: [1.08, 0.5, 1], n: 12 }); m.tube(0.085, 0.08, 0.12, skin, 0, 0.47, 0);
      if (!K && !o.skirt) m.tube(0.205, 0.215, 0.13, bottom, 0, -0.09, 0, { n: 12 });
      if (o.kimono) { m.tube(0.265, 0.2, 0.52, o.hakama ? bottom : top, 0, -0.46, 0, { n: 14 }); m.tube(0.21, 0.195, 0.17, o.obi, 0, 0.06, 0, { n: 12 }); if (!o.hakama) m.box(0.22, 0.2, 0.1, o.obi, 0, 0.05, -0.2); for (const s of [-1, 1]) m.box(0.05, 0.3, 0.03, '#fffaf0', s * 0.055, 0.24, 0.155, { r: [-0.13, 0, s * 0.36] }); }
      if (o.skirt) m.tube(o.long ? 0.3 : 0.31, 0.19, o.long ? 0.46 : 0.3, bottom, 0, o.long ? -0.42 : -0.22, 0, { n: 14 });
      if (o.apron) { m.box(0.28, 0.5, 0.03, o.apron, 0, -0.26, 0.225, { r: [0.12, 0, 0] }); m.box(0.24, 0.24, 0.03, o.apron, 0, 0.2, 0.185, { r: [-0.1, 0, 0] }); m.tube(0.222, 0.21, 0.05, o.apron, 0, 0.17, 0, { n: 12 }); }
      if (o.coat) { m.tube(0.27, 0.2, 0.34, top, 0, -0.28, 0, { n: 12 }); for (let i = 0; i < 3; i++) for (const s of [-1, 1]) m.sph(0.018, '#e6c04a', s * 0.06, 0.08 + i * 0.12, 0.2 - i * 0.012, { n: 5 }); }
      if (o.scarf) { m.tube(0.13, 0.125, 0.1, o.scarf, 0, 0.44, 0, { n: 10 }); m.box(0.09, 0.2, 0.04, o.scarf, 0.06, 0.28, 0.17, { r: [-0.15, 0, 0.1] }); }
      if (o.pack) { for (const s of [-1, 1]) m.box(0.05, 0.42, 0.03, '#4a3a30', s * 0.12, 0.05, 0.185, { r: [-0.1, 0, 0] }); }
      if (o.bag) { m.box(0.26, 0.2, 0.1, o.bag, 0, 0.12, -0.21); }
      if (o.stripes) for (let i = 0; i < 3; i++) m.tube(0.203 - i * 0.012, 0.199 - i * 0.012, 0.045, o.stripes, 0, 0.1 + i * 0.12, 0, { n: 12 });
    });
    const arm = (s) => { const g = part(this.torso, s * 0.2, 0.43, 0, (m) => { const w = o.kimono ? 0.1 : 0.058; m.sph(0.068, top, 0, -0.01, 0); m.tube(o.kimono ? w : 0.06, 0.066, o.sleeve ? 0.17 : 0.34, top, 0, o.sleeve ? -0.17 : -0.34, 0); if (o.sleeve) m.tube(0.044, 0.05, 0.2, skin, 0, -0.36, 0); m.sph(0.062, skin, 0, -0.4, 0, { s: [0.9, 1.1, 0.9] }); }); return g; };
    this.aL = arm(-1); this.aR = arm(1);
    this.head = part(this.torso, 0, 0.53, 0, (m) => {
      m.sph(0.3, skin, 0, 0.25, 0, { n: 18, s: [1, 0.97, 0.96] }); for (const s of [-1, 1]) m.sph(0.06, skin, s * 0.29, 0.21, 0, { n: 6 });
      const capG = (r, th) => new THREE.SphereGeometry(r, 18, 12, 0, 6.2832, 0, th), cap = (r = 0.328, th = 1.72, rx = -0.52) => m.add(capG(r, th), hair, 0, 0.255, -0.012, { r: [rx, 0, 0] });
      const lock = (x, y, z, l, w, rx, rz, ry = 0) => m.sph(w, hair, x, y, z, { n: 7, s: [1, l / w, 0.7], r: [rx, ry, rz] }), S = o.style;
      if (S !== 'bald') cap();
      if (S === 'short') { for (let i = 0; i < 5; i++) lock(-0.2 + i * 0.1, 0.46 - Math.abs(i - 2) * 0.02, 0.215 - Math.abs(i - 2) * 0.03, 0.09, 0.06, -0.5, (i - 2) * -0.2); for (const s of [-1, 1]) lock(s * 0.29, 0.25, 0.04, 0.09, 0.05, 0, 0); }
      if (S === 'spiky') { for (let i = 0; i < 6; i++) lock(-0.22 + i * 0.09, 0.44 - Math.abs(i - 2.5) * 0.015, 0.23 - Math.abs(i - 2.5) * 0.025, 0.12, 0.055, -0.4, 0.35 - i * 0.1); for (let i = 0; i < 9; i++) { const a = i * 0.7; lock(Math.cos(a) * 0.17, 0.55, Math.sin(a) * 0.17 - 0.05, 0.12, 0.07, Math.sin(a) * 0.9, -Math.cos(a) * 0.9); } for (const s of [-1, 1]) lock(s * 0.3, 0.27, 0.05, 0.1, 0.045, 0, 0); }
      if (['bob', 'long', 'pigtails', 'pony', 'bun'].includes(S)) { for (let i = 0; i < 6; i++) lock(-0.21 + i * 0.084, 0.44 - Math.abs(i - 2.5) * 0.02, 0.235 - Math.abs(i - 2.5) * 0.03, 0.11, 0.055, -0.32, 0.12 - i * 0.05); }
      if (S === 'bob' || S === 'long') { for (const s of [-1, 1]) { lock(s * 0.285, 0.16, 0.06, 0.2, 0.075, 0.05, s * -0.06); lock(s * 0.26, 0.1, -0.12, 0.22, 0.1, 0, 0); } m.sph(0.27, hair, 0, 0.1, -0.11, { s: [1.05, 1, 0.75], n: 12 }); }
      if (S === 'long') { m.tube(0.17, 0.25, 0.5, hair, 0, -0.38, -0.17, { n: 10 }); m.sph(0.17, hair, 0, -0.37, -0.17, { s: [1, 0.6, 1] }); }
      if (S === 'bun') { m.sph(0.14, hair, 0, 0.56, -0.16, { n: 12 }); for (const s of [-1, 1]) lock(s * 0.29, 0.22, 0.05, 0.1, 0.045, 0, 0); if (o.pin) { m.tube(0.012, 0.012, 0.42, o.pin, -0.2, 0.6, -0.16, { r: [0, 0, -1.4] }); m.sph(0.045, '#e0604a', 0.2, 0.66, -0.16); } }
      if (S === 'pony') { m.sph(0.1, hair, 0, 0.42, -0.33); m.at(0, 0.42, -0.36, 0, (m) => m.tube(0.03, 0.095, 0.42, hair, 0, -0.42, 0), 0.35); for (const s of [-1, 1]) lock(s * 0.29, 0.2, 0.07, 0.13, 0.045, 0, 0); }
      if (S === 'pigtails') for (const s of [-1, 1]) { m.sph(0.05, '#e0604a', s * 0.3, 0.33, -0.1); m.at(s * 0.34, 0.3, -0.1, 0, (m) => { m.tube(0.03, 0.085, 0.3, hair, 0, -0.3, 0); m.sph(0.085, hair); }, 0, s * 0.35); lock(s * 0.29, 0.22, 0.08, 0.1, 0.045, 0, 0); }
      if (o.beard) { m.sph(0.2, o.beard, 0, 0.075, 0.13, { s: [1.05, 0.72, 0.85], n: 12 }); for (const s of [-1, 1]) { m.sph(0.07, o.beard, s * 0.21, 0.13, 0.13, { s: [0.7, 1.4, 1] }); m.sph(0.055, o.beard, s * 0.05, 0.135, 0.28, { s: [1.3, 0.55, 0.6], r: [0, 0, s * -0.3] }); } }
      const H = o.hat; if (H === 'straw') { m.tube(0.52, 0.3, 0.09, '#e2c072', 0, 0.42, -0.02, { n: 18 }); m.sph(0.29, '#e2c072', 0, 0.47, -0.02, { s: [1, 0.72, 1], n: 14 }); m.tube(0.305, 0.3, 0.06, o.band || '#c8452f', 0, 0.49, -0.02, { n: 16 }); }
      if (H === 'captain') { m.tube(0.31, 0.36, 0.13, '#f7f5ee', 0, 0.5, -0.02, { n: 16 }); m.tube(0.33, 0.33, 0.09, '#2c3e5c', 0, 0.42, -0.02, { n: 16 }); m.sph(0.17, '#1f2937', 0, 0.43, 0.27, { s: [1.3, 0.2, 0.8], r: [0.25, 0, 0] }); m.sph(0.04, '#e6c04a', 0, 0.5, 0.33); }
      if (H === 'towel') { m.tube(0.335, 0.325, 0.09, '#fbfaf4', 0, 0.38, -0.01, { n: 16, r: [-0.1, 0, 0] }); m.sph(0.07, '#fbfaf4', 0.16, 0.44, 0.27, { s: [1.3, 0.7, 0.7] }); m.sph(0.06, '#2f5f8a', 0.06, 0.45, 0.31, { s: [0.5, 0.4, 0.4] }); }
      if (H === 'eboshi') { m.tube(0.26, 0.2, 0.3, '#22242e', 0, 0.48, -0.08, { n: 12, r: [-0.15, 0, 0] }); m.sph(0.2, '#22242e', 0, 0.77, -0.125, { s: [1, 0.5, 1] }); }
      if (H === 'beret') { m.sph(0.3, '#c8452f', 0.05, 0.53, -0.04, { s: [1.1, 0.38, 1.1], r: [0, 0, -0.18], n: 14 }); m.tube(0.012, 0.012, 0.07, '#c8452f', 0.07, 0.63, -0.04); }
      if (H === 'cap') { m.add(new THREE.SphereGeometry(0.335, 16, 8, 0, 6.283, 0, 1.45), '#e8e2d2', 0, 0.28, -0.01, { r: [-0.15, 0, 0] }); m.sph(0.19, '#c8452f', 0, 0.36, 0.29, { s: [1.15, 0.16, 0.95], r: [0.2, 0, 0] }); }
    });
    this.face = new THREE.Mesh(faceGeos()[0], new THREE.MeshToonMaterial({ map: faceTexture(o), transparent: true, gradientMap: mats.base.gradientMap, polygonOffset: true, polygonOffsetFactor: -2 })); this.face.position.y = 0.25; this.face.scale.set(1, 0.97, 0.965); this.head.add(this.face);
    if (o.pack) this.pack = part(this.torso, 0, 0, 0, (m) => { m.box(0.32, 0.42, 0.2, o.pack, 0, 0.04, -0.27); m.box(0.24, 0.17, 0.08, o.pack, 0, 0.08, -0.4, { j: 0.2 }); m.tube(0.07, 0.07, 0.42, '#e8dcc0', 0.21, 0.5, -0.27, { r: [0, 0, 1.57] }); });
    this.hand = new THREE.Group(); this.hand.position.set(0, -0.4, 0.02); this.aR.add(this.hand);
  }
  setFace(f) { if (this._f !== f) { this._f = f; this.face.geometry = faceGeos()[f]; } }
  smile(t = 2) { this.moodT = t; }
  // a: {speed, air, swim, sit, fish, talk, wave, sweep}
  update(dt, a = {}) {
    this.t += dt; const t = this.t, w = this.w, k = (n, v, r = 10) => (w[n] = damp(w[n] ?? 0, v, r, dt));
    const sp = k('sp', a.speed || 0, 12), run = clamp((sp - 3.4) / 3), mv = clamp(sp / 1.4), sit = k('sit', a.sit ? 1 : 0, 8), swim = k('swim', a.swim ? 1 : 0, 8), air = k('air', a.air ? 1 : 0, 14), fish = k('fish', a.fish ? 1 : 0, 9), talk = k('talk', a.talk ? 1 : 0, 8), wave = k('wave', a.wave ? 1 : 0, 9), up = k('up', a.show ? 1 : 0, 9);
    if (this.pack) this.pack.visible = !a.swim && !a.bath;
    this.ph = (this.ph || 0) + dt * (sp * 2.15 / this.s + swim * 3); const p = this.ph, s = Math.sin(p), c = Math.cos(p), A = mv * lerp(0.55, 0.95, run) * (1 - swim) * (1 - sit) * (this.o.kimono ? 0.7 : 1);
    this.hip.position.y = 0.6 + Math.abs(c) * 0.05 * mv * (1 - swim) * (1 - sit) - sit * 0.17 + Math.sin(t * 1.8) * 0.004; this.hip.rotation.x = lerp(run * 0.16 + mv * 0.04, 1.35, swim); this.hip.rotation.z = s * 0.03 * mv;
    const sk = swim * Math.sin(p * 2) * 0.35; this.lL.rotation.x = s * A - sit * 1.5 - air * 0.5 + sk; this.lR.rotation.x = -s * A - sit * 1.5 + air * 0.35 - sk; this.torso.rotation.y = s * 0.12 * mv; this.torso.scale.y = 1 + Math.sin(t * 1.8) * 0.008;
    const g = talk * (1 - fish); let al = -s * A * 0.95 - run * 0.15 - air * 1.2 - swim * (1.9 + Math.sin(p) * 1.1) - g * (0.35 + 0.35 * Math.sin(t * 3.1)) - sit * 0.55, ar = s * A * 0.95 - run * 0.15 - air * 1.2 - swim * (1.9 - Math.sin(p) * 1.1) - g * (0.25 + 0.3 * Math.sin(t * 2.3 + 1)) - sit * 0.55;
    if (a.sweep) { al = -0.9 + Math.sin(t * 2.2) * 0.25; ar = -0.8 + Math.sin(t * 2.2) * 0.25; this.torso.rotation.y += Math.sin(t * 2.2) * 0.25; }
    al = lerp(al, -1.05, fish); ar = lerp(ar, -1.25 + (a.pull || 0), fish); al = lerp(al, -2.5, up); ar = lerp(ar, -2.5, up);
    this.aL.rotation.set(al, 0, -0.14 - air * 0.6 + fish * 0.5 - run * 0.1); this.aR.rotation.set(lerp(ar, -2.75, wave), 0, 0.14 + air * 0.6 - fish * 0.35 + run * 0.1 + wave * (Math.sin(t * 9) * 0.35 + 0.1));
    this.head.rotation.x = damp(this.head.rotation.x, -run * 0.12 - swim * 1.15 + (a.look?.[1] || 0) + talk * Math.sin(t * 4.2) * 0.05, 9, dt); this.head.rotation.y = damp(this.head.rotation.y, a.look?.[0] || 0, 7, dt); this.head.rotation.z = Math.sin(t * 0.8) * 0.02;
    this.blink -= dt; this.moodT -= dt; if (this.blink < -0.12) this.blink = 1.5 + Math.random() * 3.5; this.setFace(this.blink < 0 ? 1 : a.talk && Math.sin(t * 17) > -0.1 ? 2 : this.moodT > 0 ? 3 : 0);
    this.root.rotation.y = this.yaw;
  }
  detail(on) { for (const l of this.lines) l.visible = on; }
}

export const PLAYER_LOOKS = [
  { skin: '#f0c6a0', hair: '#3b2a26', style: 'spiky', top: '#fdfaf2', stripes: '#3f7fb5', bottom: '#4a6a94', short: 1, sleeve: 1, pack: '#d8432f', eye: '#4a3426', h: 0.94 },
  { skin: '#f3cba6', hair: '#5a3326', style: 'bob', top: '#f4c94a', bottom: '#4a6a94', short: 1, sleeve: 1, pack: '#3f8f8a', eye: '#4a5a3a', h: 0.92 },
  { skin: '#b97f56', hair: '#1f1a1e', style: 'pony', top: '#ef7f6a', bottom: '#f2ead8', short: 1, sleeve: 1, pack: '#3f6fa3', eye: '#3a2418', h: 0.94 },
  { skin: '#e8b78e', hair: '#26222a', style: 'short', top: '#5fa07a', bottom: '#d9c49a', short: 1, sleeve: 1, hat: 'cap', pack: '#e0a63a', eye: '#3a2a24', h: 0.94 },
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

// retratos renderizados a partir del propio modelo
export function portraits(renderer, people) {
  const S = 256, scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(24, 1, 0.1, 10), out = {}, sun = new THREE.DirectionalLight('#fff3dc', 2.8); sun.position.set(1.6, 2.6, 3); scene.add(sun, new THREE.HemisphereLight('#d5ecff', '#a89a86', 1.9));
  const rt = new THREE.WebGLRenderTarget(S, S, { samples: 4 }); rt.texture.colorSpace = THREE.SRGBColorSpace; const buf = new Uint8Array(S * S * 4), c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d');
  for (const [id, p] of people) { const par = p.root.parent, sc = p.root.scale.clone(), pos = p.root.position.clone(), y = p.yaw; scene.add(p.root); p.root.scale.setScalar(1); p.root.position.set(0, 0, 0); p.yaw = 0.3; p.moodT = 0; p.blink = 2; p.update(0.01, {}); cam.position.set(0, 1.42, 2.55); cam.lookAt(0, 1.3, 0);
    renderer.setRenderTarget(rt); renderer.setClearColor(0, 0); renderer.clear(); renderer.render(scene, cam); renderer.readRenderTargetPixels(rt, 0, 0, S, S, buf); const im = x.createImageData(S, S), lut = (v) => v; for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { const a = ((S - 1 - j) * S + i) * 4, b = (j * S + i) * 4; for (let k = 0; k < 4; k++) im.data[b + k] = lut(buf[a + k]); } x.putImageData(im, 0, 0); out[id] = c.toDataURL();
    p.root.scale.copy(sc); p.root.position.copy(pos); p.yaw = y; par ? par.add(p.root) : scene.remove(p.root); }
  renderer.setRenderTarget(null); rt.dispose(); return out;
}
