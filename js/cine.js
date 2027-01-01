// Escenas filmadas: planos, movimientos de actores y los momentos grandes de la historia.
import { PARED } from './voces.js';
import { enTumba } from './peso.js';
import * as THREE from '../vendor/three.module.min.js';
import { Mesher } from './mesher.js';
import { fijo, viaje } from './camara.js';
import { AMORES, NPCS, NIV, ITEMS } from './data.js';
import { alivio } from './clara.js';
import { CARTA107 } from './caso.js';
import { HM } from './minutos.js';
import * as audio from './audio.js';
import { clamp, lerp, damp, dampAng } from './util.js';
import { fecha } from './ui.js';
import { CREDITOS, epilogo as textoEpilogo } from './final.js';
import { ESCENA } from './entradas.js';
import { Mesa } from './mesa.js';
import { gesto } from './pulso.js';
import { SOPAS, TRAGOS, PLATOS } from './charla.js';

const sfx = audio.sfx, PI = Math.PI;
export class Cine {
  constructor(g) {
    this.g = g; this.esp = []; this.A = {}; this.barco = null; const m = new Mesher(); m.jitter = 0; m.box(0.25, 0.33, 0.004, '#f6ecd2', 0, 0, 0, { j: 0 }); for (let i = 0; i < 9; i++) m.box(i % 4 === 3 ? 0.11 : 0.19, 0.006, 0.002, '#4d5568', i % 4 === 3 ? 0.04 : 0, 0.275 - i * 0.027, -0.003, { j: 0 }); m.box(0.25, 0.003, 0.006, '#cdbf9c', 0, 0.165, 0, { j: 0 }); this.papel = m.build(g.G.mats); this.papel.visible = false; g.player.p.root.add(this.papel); this.atrezo();
  }
  // cosas de mesa y de mano: el plato con su cuchara, el vaso con su trapo y el haz de la linterna
  atrezo() {
    const g = this.g, P = g.player.p, hz = (f) => { const m = new Mesher(20); m.jitter = 0; f(m); return m.build(g.G.mats); }, pon = (o) => { o.visible = false; g.scene.add(o); return o; };
    this.mesa = new Mesa(g); this.bol = this.mesa.bol;
    const llano = (m) => { m.tube(0.17, 0.12, 0.014, '#5f8296', 0, 0, 0, { n: 22 }); m.tube(0.163, 0.163, 0.004, '#f1ece0', 0, 0.0125, 0, { n: 22 }); m.tube(0.115, 0.115, 0.002, '#dfe3dd', 0, 0.0165, 0, { n: 22 }); }, pan = (m, y = 0) => { m.tube(0.062, 0.058, 0.024, '#c98a4a', 0, y, 0, { n: 14 }); m.tube(0.068, 0.068, 0.012, '#6f8f45', 0, y + 0.022, 0, { n: 9 }); m.tube(0.063, 0.063, 0.022, '#5a3422', 0, y + 0.032, 0, { n: 14 }); m.box(0.1, 0.005, 0.1, '#e8b545', 0, y + 0.053, 0, { r: [0, 0.5, 0], j: 0 }); m.sph(0.064, '#d2954f', 0, y + 0.06, 0, { n: 14, s: [1, 0.62, 1] }); };
    const P1 = { vacio: llano, hamburguesa: (m) => { llano(m); pan(m, 0.02); for (let i = 0; i < 9; i++) m.box(0.012, 0.012, 0.06, '#e2b25a', 0.09 + (i % 3) * 0.012, 0.024 + ((i / 3) | 0) * 0.012, -0.03 + (i % 4) * 0.02, { r: [0, i * 1.3, 0], j: 0 }); }, tarta: (m) => { llano(m); for (let i = 0; i < 5; i++) { const w = 0.13 * (1 - i / 5.4); m.box(w, 0.045, 0.034, '#d0762b', 0, 0.026, 0.06 - i * 0.033, { j: 0 }); m.box(w + 0.006, 0.01, 0.034, '#b98248', 0, 0.018, 0.06 - i * 0.033, { j: 0 }); } m.box(0.14, 0.06, 0.02, '#b98248', 0, 0.018, 0.083, { j: 0 }); m.sph(0.026, '#f4ecd9', 0, 0.08, 0.02, { n: 8, s: [1, 0.7, 1] }); }, asado: (m) => { llano(m); m.sph(0.05, '#a9764a', 0, 0.034, 0, { n: 10, s: [2, 0.5, 0.85] }); m.box(0.05, 0.012, 0.075, '#8a5a34', -0.108, 0.03, 0, { r: [0, 0.78, 0], j: 0 }); for (let i = 0; i < 4; i++) m.box(0.008, 0.006, 0.06, '#5a3422', -0.04 + i * 0.028, 0.056, 0, { r: [0, 0.4, 0], j: 0 }); m.sph(0.026, '#e8cf52', 0.05, 0.03, 0.075, { n: 8, s: [1, 0.6, 1] }); }, revuelto: (m) => { llano(m); for (let i = 0; i < 12; i++) m.sph(0.024, ['#e8c25a', '#a9764a', '#f0d886'][i % 3], Math.cos(i * 2.4) * 0.018 * Math.sqrt(i) * 1.3, 0.032, Math.sin(i * 2.4) * 0.018 * Math.sqrt(i) * 1.3, { n: 7, s: [1.1, 0.7, 1] }); } };
    this.platos = { bol: this.bol }; for (const k in P1) this.platos[k] = pon(hz(P1[k])); this.pan = pon(hz((m) => pan(m)));
    this.copa = hz((m) => { m.tube(0.036, 0.03, 0.1, '#b9ccc8', 0, -0.05, 0, { n: 12 }); }); this.copa.visible = false; P.hand.add(this.copa); this.trapo = hz((m) => { m.box(0.13, 0.02, 0.15, '#e6dabb', 0, 0, 0.02, { r: [0.3, 0.2, 0.1], j: 0 }); m.box(0.03, 0.022, 0.15, '#a93d2e', 0.03, 0.001, 0.02, { r: [0.3, 0.2, 0.1], j: 0 }); }); this.trapo.visible = false; P.handR.add(this.trapo);
    const B = (o) => new THREE.MeshBasicMaterial({ color: '#ffe2a0', transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }); this.rayo = new THREE.Group(); const k = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.42, 1, 20, 1, true), B(0.12)); k.position.y = -0.5; const l = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.24, 1, 20, 1, true), B(0.13)); l.position.y = -0.5; this.rayo.add(k, l); this.rayo.visible = false; g.scene.add(this.rayo); this.foco = new THREE.Mesh(new THREE.CircleGeometry(0.5, 24), B(0.3)); this.foco.visible = false; g.scene.add(this.foco);
  }
  plato(on, x, y, z, k = 'bol', yaw = PI / 2) { for (const q in this.platos) this.platos[q].visible = !!on && q === k; if (on) { const o = this.platos[k]; o.position.set(x, y, z); o.rotation.y = yaw + (k === 'bol' ? 0 : PI); if (k !== 'vacio') this.mesa.nivel(1); this.mesa.pone([x, y, z], k); } else { this.humo = null; this.pan.visible = false; this.mesa.quita(); } }
  // alguien trae el plato: una mano a cada lado, por debajo del borde, y no se suelta hasta que toca la mesa
  asas(yaw, b = this.bol) { const o = b.position, m = (l) => { const x = l * Math.cos(yaw), z = -l * Math.sin(yaw); return { T: new THREE.Vector3(o.x + x * 0.15, o.y + 0.004, o.z + z * 0.15), up: new THREE.Vector3(x * 0.75, -0.66, z * 0.75), dir: new THREE.Vector3(Math.sin(yaw) - x * 0.35, 0.1, Math.cos(yaw) - z * 0.35), suelo: null }; }; return { pL: m(1), pR: m(-1) }; }
  // la carta abierta delante del pecho, cogida por los dos lados; tiembla un poco con el aire
  leyendo() {
    // la hoja mira a los ojos: el pie cerca del pecho y la cabecera más lejos. Cada mano entra por su lado: los dedos por detrás, el pulgar por delante, sobre el margen
    const L = this.papel, p = this.g.player.p, t = performance.now() / 1000, s = p.s || 1; L.position.set(0, 1.07 * s + Math.sin(t * 1.3) * 0.004, 0.27 * s); L.rotation.set(0.62 + Math.sin(t * 7) * 0.012, 0, Math.sin(t * 0.9) * 0.02);
    return { look: [0, 0.42], mano: () => { L.updateWorldMatrix(true, false); const q = new THREE.Quaternion(); L.getWorldQuaternion(q); const m = (l) => ({ T: L.localToWorld(new THREE.Vector3(l * 0.11, 0.09, 0.004)), up: new THREE.Vector3(0, 0, 1).applyQuaternion(q), dir: new THREE.Vector3(-l, 0.35, 0).applyQuaternion(q), suelo: null, c: 0.06, pul: 0.55 }); return { pL: m(1), pR: m(-1) }; } };
  }
  lleva(id) { const a = this.A[id], n = this.g.vec.list[id].p, f = () => { this.bol.visible = true; this.bol.rotation.y = a.yaw; this.bol.position.set(a.x + Math.sin(a.yaw) * 0.37, (a.y ?? 80) + 0.93 * (n.s || 1), a.z + Math.cos(a.yaw) * 0.37); }; a.pose = { mano: () => this.asas(n.yaw), look: [0, 0.12] }; f(); this.cada = f; }
  async deja(id, x, y, z, bow = 1.05) { const a = this.A[id], n = this.g.vec.list[id].p, o = this.bol.position.clone(), T = new THREE.Vector3(x, y, z); a.pose = { bow, mano: () => this.asas(n.yaw), look: [0, -0.3] }; if (!this.g.auto) { let t = 0; await new Promise((r) => (this.cada = (dt) => { t = Math.min(1, t + dt / 1.05); const k = t * t * (3 - 2 * t); this.bol.position.lerpVectors(o, T, k); this.bol.position.y += Math.sin(Math.PI * k) * 0.03; if (t >= 1) r(); })); } this.cada = null; this.bol.position.copy(T); sfx('plato'); await this.pausa(0.3); a.pose = { bow: bow * 0.5 }; }
  vaso(on) { this.copa.visible = this.trapo.visible = !!on; }
  haz(on) { this.luzon = on; this.rayo.visible = this.foco.visible = !!on; }
  recoge() { this.plato(0); this.vaso(0); this.haz(0); this.cada = null; const g = this.g; g.apodo = null; document.body.classList.remove('sil'); document.querySelectorAll('.rot').forEach((e) => e.classList.add('out')); }
  // ---------- utillaje ----------
  pausa(s) { return this.g.auto ? Promise.resolve() : new Promise((r) => this.esp.push({ t: s, r })); }
  update(dt) {
    const g = this.g; this.cada?.(dt); if (this.humo && g.amb && (this.hu = (this.hu || 0) - dt) < 0) { this.hu = 0.32; g.amb.puff(...this.humo, 1, '#8d8578', { v: 0.02, up: 0.34, g: -0.08, l: 1.4, s: 0.05, a: 0.17 }); } if (this.luzon) { const h = g.player.p.handR.getWorldPosition(new THREE.Vector3()), o = new THREE.Vector3(...this.sala('hotel', -7.38, 1.0, -2.85)), d = o.clone().sub(h), L = d.length(); this.rayo.position.copy(h); this.rayo.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), d.normalize()); this.rayo.scale.set(1, L, 1); this.foco.position.copy(o); this.foco.position.x += 0.04; this.foco.rotation.y = PI / 2; }
    for (const e of this.esp) if ((e.t -= dt) <= 0) e.r(); this.esp = this.esp.filter((e) => e.t > 0); const b = this.barco;
    if (b) { if (b.v) { b.z += (b.dz || -1) * (b.tope ? Math.min(b.v, Math.max(0.12, (b.z - b.tope) * 0.075)) : b.v) * dt; if (b.fin != null && b.z <= b.fin) { b.z = b.fin; b.v = 0; b.llega?.(); } } if (b.leo) { const p = this.bor(...b.leo), P = g.player; P.pos.set(p[0], p[1], p[2]); P.yaw = P.p.yaw = b.ry + (b.leoY ?? 0); } }
    for (const id in this.A) { const a = this.A[id]; if (a.lx != null && b) { const p = this.bor(a.lx, 1.65, a.lz); a.x = p[0]; a.y = p[1]; a.z = p[2]; a.yaw = b.ry + a.ly; } if (a.go) { const [x, z, v, r] = a.go, dx = x - (a.lx ?? a.x), dz = z - (a.lz ?? a.z), d = Math.hypot(dx, dz); if (d < v * dt * 1.5) { a.go = null; a.v = 0; r(); } else { a.v = v; const k = (v * dt) / d; if (a.lx != null) { a.lx += dx * k; a.lz += dz * k; a.ly = dampAng(a.ly, Math.atan2(dx, dz), 8, dt); } else { a.x += dx * k; a.z += dz * k; a.yaw = dampAng(a.yaw ?? 0, Math.atan2(dx, dz), 8, dt); } } } if (a.gira != null && !a.go) { if (a.lx != null) a.ly = dampAng(a.ly, a.gira, 5, dt); else a.yaw = dampAng(a.yaw ?? 0, a.gira, 5, dt); } }
    const w = this.anda; if (w) { const P = g.player, dx = w.x - P.pos.x, dz = w.z - P.pos.z, d = Math.hypot(dx, dz); if (d < w.v * dt * 1.5) { this.anda = null; P.speed = 0; w.r(); } else { P.speed = w.v; P.pos.x += (dx / d) * w.v * dt; P.pos.z += (dz / d) * w.v * dt; P.yaw = dampAng(P.yaw, Math.atan2(dx, dz), 8, dt); const y = g.G.col.ground(P.pos.x, P.pos.z, P.pos.y + 0.4, 0.4); P.pos.y = lerp(P.pos.y, y, 0.4); } }
  }
  bor(x, y, z) { const b = this.barco, s = Math.sin(b.ry), c = Math.cos(b.ry); return [b.x + x * c + z * s, b.y + y, b.z - x * s + z * c]; } // de la cubierta al mundo
  borda(una) { // en la proa, con las manos puestas de verdad en la barandilla: las dos, o la derecha si está hablando con alguien
    const f = this.g.G.world.ferry, b = this.barco, x0 = b?.leo?.[0] ?? 0.35, en = (x) => { f.updateMatrixWorld(true); const q = f.localToWorld(new THREE.Vector3(x, 2.65, 13.17 - 0.08 * x * x)); return { T: q, up: new THREE.Vector3(0, 1, 0), dir: new THREE.Vector3(Math.sin(b.ry), 0, Math.cos(b.ry)) }; };
    return { bow: una ? 0.03 : 0.13, mano: () => (una ? { pR: en(x0 - 0.3) } : { pR: en(x0 - 0.25), pL: en(x0 + 0.25) }) };
  }
  palma(k, p) { const s = this.g.int.S.h306, T = new THREE.Vector3(s.cx + p[0] - (1 - k) * 0.3, 80 + p[1] - (1 - k) * 0.35, s.cz + p[2]); return k > 0.02 ? { look: [0, 0.08 * k], bow: 0.1 * k, mano: () => ({ pR: { T, up: new THREE.Vector3(-1, 0, 0), dir: new THREE.Vector3(0, 1, 0.1).normalize(), suelo: null } }) } : { look: [0, 0] }; } // la palma en la pared de la 307
  alborde() { // sentado al borde de la cama, medio dormido: espalda vencida, codos en los muslos y las manos colgando entre las rodillas. Si oye algo, levanta la cabeza
    const oye = clamp((this.oi = damp(this.oi || 0, this.mir ? 1 : 0, 3, this.g.dtf || 0.016)));
    return { sit: 1, piernas: [0.1, 0.05, -0.05, 0.42], bow: lerp(0.62, 0.42, oye), look: [this.mir || 0, lerp(0.22, -0.12, oye)], mano: (yo) => { const k = (l) => yo.B['calf' + l].getWorldPosition(new THREE.Vector3()), a = k('L'), b = k('R'), Y = yo.yaw, f = new THREE.Vector3(Math.sin(Y), 0, Math.cos(Y)), m = a.clone().add(b).multiplyScalar(0.5), u = b.sub(a).normalize(); return { L: m.clone().addScaledVector(f, 0.02).addScaledVector(u, -0.02).setY(m.y - 0.05), R: m.clone().addScaledVector(f, 0.08).addScaledVector(u, 0.015).setY(m.y - 0.07), codo: 0.75, gL: 0.5, gR: 0.7 }; } };
  }
  sala(id, x, y, z) { const s = this.g.int.S[id]; return [s.cx + x, 80 + y, s.cz + z]; }
  pone(o) { this.A = {}; for (const id in o) this.A[id] = { ...o[id] }; const L = (this.g.actores = {}); for (const id in this.A) L[id] = () => this.A[id]; return this.A; }
  enSala(id, e) { const p = this.sala(id, e.x, e.y || 0, e.z); return { x: p[0], y: p[1], z: p[2], yaw: e.yaw || 0, esp: id }; }
  va(id, x, z, v = 1.5) { const a = this.A[id]; if (this.g.auto) { if (a.lx != null) { a.lx = x; a.lz = z; } else { a.x = x; a.z = z; } return Promise.resolve(); } return new Promise((r) => (a.go = [x, z, v, r])); }
  leo(x, z, v = 1.6) { const P = this.g.player; if (this.g.auto) { P.pos.x = x; P.pos.z = z; P.pos.y = this.g.G.col.ground(x, z, P.pos.y + 1, 1); return Promise.resolve(); } return new Promise((r) => (this.anda = { x, z, v, r })); }
  corta(f) { this.g.cut = f; if (this.g.ui.negro) this.g.camara.corta(); } // a oscuras no hay barrido: se abre ya encuadrado
  async rueda(f, o = {}) { // envuelve una escena: bandas de cine, sin marcador, y todo en su sitio al acabar
    const g = this.g; g.ui.cierra(true); g.juegos.apear(true); g.mode = 'cut'; document.body.classList.add('cine'); g.ui.bandas(true); try { return await f(); } finally { void g.ui.lamina(); const quedan = g.auto ? [] : Object.keys(this.A).filter((id) => { const a = this.A[id], n = g.vec.list[id]; return n && !a.no && a.lx == null && !a.rx && n.p.root.visible && n.esp === (g.sala ?? null) && !g.ui.negro; }); for (const id of quedan) g.vec.list[id].sent = this.A[id].sit ? 1 : 0; document.body.classList.remove('cine'); g.ui.bandas(false); g.cut = null; g.pposa = null; g.musica = null; if (!o.quedan) { g.actores = null; this.A = {}; } this.anda = null; this.papel.visible = false; this.recoge(); if (g.mode === 'cut') g.mode = 'play'; g.vec.reset(quedan); g.camara.corta(); g.player.speed = 0; }
  }
  // subir al tercer piso: el tramo, el rellano, y se pierde por la izquierda
  async escalera() {
    const g = this.g, P = g.player; if (g.auto) return; const s = g.int.S.hotel, R = [[1.05, -0.45], [1.05, -4.45], [0.75, -4.8], [-1.2, -4.8]], alto = (x, z) => (z > -0.74 ? 0 : z > -3.84 ? 0.19 * (Math.floor((-0.74 - z) / 0.31) + 1) : x > 0.46 ? 1.9 : 1.9 + 0.19 * (Math.floor((0.46 - x) / 0.3) + 1)); let i = 0, fin; const ya = new Promise((r) => (fin = r));
    await this.rueda(async () => {
      g.pposa = () => ({ speed: P.speed }); const cx = P.pos.x - s.cx; this.corta((t) => [...this.sala('hotel', 0.9 + (cx - 0.9) * 0.3, 2.35 + Math.min(0.5, t * 0.16), 2.2 - Math.min(0.9, t * 0.3)), ...this.sala('hotel', 0.95, 1.3 + Math.min(1.35, t * 0.5), -3.4)]);
      this.cada = (dt) => { const [x, z] = R[i], dx = s.cx + x - P.pos.x, dz = s.cz + z - P.pos.z, d = Math.hypot(dx, dz), v = (P.speed = lerp(P.speed, 1.75, Math.min(1, dt * 6))); P.pos.x += (dx / d) * Math.min(d, v * dt); P.pos.z += (dz / d) * Math.min(d, v * dt); P.yaw = dampAng(P.yaw, Math.atan2(dx, dz), 9, dt); P.md = P.yaw; const y = 80 + alto(P.pos.x - s.cx, P.pos.z - s.cz), y0 = P.pos.y; P.pos.y = lerp(y0, y, 1 - Math.exp(-11 * dt)); const f = Math.floor(P.p.ph / Math.PI); if (f !== P.sf) { P.sf = f; sfx('step', 'wood'); } if (d < 0.12 && ++i === R.length - 1) fin(); if (i >= R.length) i = R.length - 1; };
      await ya; await this.pausa(0.35); await g.ui.fade(true, '', 0.4);
    }); this.cada = null;
  }
  // entradas de los personajes (entradas.js) y comidas
  entra(id) { return ESCENA[id](this, this.g); }
  libreEn(S) { const g = this.g, L = Object.values(g.vec.list).filter((n) => n.esp === g.sala && !n.home); return S.find(([k]) => { const p = g.int.punto(g.sala, k); return !L.some((n) => Math.hypot(n.pos.x - p.x, n.pos.z - p.z) < 0.7 || (n.D && Math.hypot(n.D.x - p.x, n.D.z - p.z) < 0.7)); }) || S[0]; }
  async sopa() { // la sopa de cada día: se sienta uno, y llega
    const g = this.g, P = g.player, S = g.S, [k, mx, mz] = this.libreEn([['mesa1', 5.3, -0.8], ['mesa2', 7.1, 1], ['mesa3', 7.7, 1], ['mesa1b', 5.9, -0.8]]), s = g.int.punto('hotel', k), q = (x, y, z) => this.sala('hotel', x, y, z), n = g.vec.list.nell, esta = n.esp === 'hotel' && /ventanilla/.test(n.k || ''), sg = Math.cos(s.yaw - PI / 2) > 0 ? 1 : -1;
    await this.rueda(async () => {
      await g.ui.fade(true, '', 0.35); P.pos.set(s.x, 80, s.z); P.yaw = P.p.yaw = s.yaw; const est = { sit: 1, arms: [-0.55, -0.1, -0.95, 0, -0.55, -0.1, -0.95, 0, 0.4, 0.4], look: [0, 0.1] }; g.pposa = () => est; if (esta) { const A = this.pone({ nell: { ...this.enSala('hotel', { x: mx + 0.08, z: mz - 0.67, yaw: -0.1 }), pose: { bow: 1.05, look: [0, -0.3], mano: () => this.asas(g.vec.list.nell.p.yaw) } } }); g.actores.resto = 1; setTimeout(() => { A.nell.pose = null; }, 1300); } this.plato(1, ...q(mx, 0.79, mz)); this.humo = q(mx, 0.88, mz); const x0 = mx + sg * 0.55; this.corta((t) => [...q(x0 + t * 0.012, 1.4, mz + 1.35), ...q(mx - sg * 0.2, 0.94, mz - 0.1)]); await g.ui.fade(false, '', 0.35); sfx('plato'); await this.pausa(0.7);
      const L = esta ? SOPAS.nell : SOPAS.sola; await this.voz([L[(S.day * 3 + (S.flags.nsopa = (S.flags.nsopa || 0) + 1)) % L.length]]); this.mesa.empieza(); g.pposa = () => this.mesa.cucharada(g.dtf); const st = P.st; for (let i = 0; i < 3; i++) { await this.pausa(1.95); sfx('sorbo'); await this.pausa(1.35); P.st = Math.min(g.maxSt(), st + 12 * (i + 1)); } P.st = Math.min(g.maxSt(), st + 36); await g.ui.fade(true, '', 0.4); g.avanza(0.4);
    }); P.pos.set(s.x + Math.sin(s.yaw + PI) * 0.1, 80, s.z + 0.75); P.yaw = P.md = 0; g.camara.corta(); await g.ui.fade(false, '', 0.4);
  }
  // comer sentado: en la barra de Benny, o en la mesa de Ada lo que sale de su libreta
  async come(k) {
    const g = this.g, P = g.player, S = g.S, it = ITEMS[k], cab = g.sala === 'cabana', id = g.sala, manos = k === 'hamburguesa', bol = /guiso|compota/.test(k), q = (x, y, z) => this.sala(id, x, y, z), o = g.int.S[id]; let s, x, B = null, ay = 0;
    if (cab) s = g.int.punto(id, 'mesab'); else { s = g.int.punto(id, this.libreEn([['tab2'], ['tab3'], ['tab1'], ['tab4']])?.[0] || 'tab2'); ay = 1; } x = s.x - o.cx; const n = g.vec.list.benny, esta = !cab && n.esp === 'benny' && !n.home, L = PLATOS[k], C = cab ? (t) => [...q(2.35 - t * 0.012, 1.42, 1.3), ...q(1.62, 0.95, -0.24)] : (t) => [...q(x + 1.6 - t * 0.015, 1.62, 0.75), ...q(x - 0.12, 1.2, -0.72)];
    await this.rueda(async () => {
      await g.ui.fade(true, '', 0.35); P.pos.set(s.x, 80, s.z); P.yaw = P.p.yaw = s.yaw; const est = { sit: 1, arms: [-0.55, -0.1, -0.95, 0, -0.55, -0.1, -0.95, 0, 0.4, 0.4], look: [0, 0.1] }; g.pposa = () => est; if (esta) { B = this.pone({ benny: { ...this.enSala(id, { x: x - 0.1, z: -1.9, yaw: 0 }), pose: { bow: 0.9, look: [0, -0.25], mano: () => this.asas(g.vec.list.benny.p.yaw, this.platos[bol ? 'bol' : k] || this.bol) } } }).benny; setTimeout(() => { B.pose = { look: [0, 0.1] }; }, 900); } else g.actores = {}; g.actores.resto = 1;
      const px = cab ? x + 0.25 : x, pz = cab ? -0.2 : -0.8, py = ay ? 1.075 : 0.765; this.plato(1, ...q(px, py, pz), bol ? 'bol' : k, s.yaw); if (k !== 'tarta') this.humo = q(px, py + 0.09, pz); this.corta(C); await g.ui.fade(false, '', 0.35); sfx('plato'); await this.pausa(0.7); if (L) await this.voz([L[(S.day + (S.flags.nplato = (S.flags.nplato || 0) + 1)) % L.length]]);
      this.mesa.empieza({ tarta: '#d0762b', asado: '#e9dfc8', revuelto: '#e8c25a' }[k]); if (manos) { this.platos[k].visible = false; this.plato(1, ...q(px, py, pz), 'vacio', s.yaw); this.mesa.serv.visible = false; this.mesa.tene.visible = false; this.pan.visible = true; g.pposa = () => this.mesa.bocado(g.dtf, this.pan); } else g.pposa = () => this.mesa.cucharada(g.dtf);
      const st = P.st, d = Math.min(g.maxSt(), st + it.st) - st; for (let i = 0; i < 3; i++) { await this.pausa(manos ? 1.5 : 1.95); sfx(bol ? 'sorbo' : 'eat'); await this.pausa(manos ? 1.8 : 1.35); P.st = st + (d * (i + 1)) / 3; } await g.ui.fade(true, '', 0.4); g.avanza(0.3);
    }); P.st = Math.min(g.maxSt(), P.st); if (cab) { P.pos.set(s.x - 0.1, 80, s.z + 0.85); P.yaw = P.md = 0; } else { P.pos.set(s.x + 0.1, 80, s.z + 0.75); P.yaw = P.md = 0; } g.camara.corta(); await g.ui.fade(false, '', 0.4); g.sync(); g.save();
  }
  async trago(v) { // en la barra, sentado, y despacio
    const g = this.g, P = g.player, S = g.S, [k] = this.libreEn([['tab4'], ['tab5'], ['tab3'], ['tab2'], ['tab1']]), s = g.int.punto('bar', k), o = this.g.int.S.bar, x = s.x - o.cx; await this.rueda(async () => {
      await g.ui.fade(true, '', 0.3); P.pos.set(s.x, 80, s.z); P.yaw = P.p.yaw = s.yaw; const M = this.mesa; M.pone(this.sala('bar', x - 0.12, 1.141, s.z - o.cz - 0.58), 'vaso'); M.quita(); M.vaso.visible = true; M.quedan = 1; M.empieza(); g.pposa = () => M.trago(g.dtf); this.corta((t) => [...this.sala('bar', x + 1.75 - t * 0.02, 1.62, 0.5), ...this.sala('bar', x - 0.25, 1.16, -1.2)]); (g.actores = {}).resto = 1; await g.ui.fade(false, '', 0.35); sfx('plato'); await this.pausa(1.6); sfx('sorbo'); await this.pausa(0.8); const L = TRAGOS[v]; await this.voz([L[S.day % L.length]]); await this.pausa(0.4);
    }); g.sienta({ x: s.x, y: 80, z: s.z, yaw: s.yaw, tope: 0.7 });
  }
  habla(id, t) { const g = this.g; return g.conversa(() => g.di(id, t), id); }
  voz(t, o) { return this.g.ui.lee(t, { cine: 1, ...o }); }

  // ================= LA LLEGADA =================
  async llegada() {
    const g = this.g, P = g.player, S = g.S; await this.rueda(async () => {
      g.musica = 'nada'; S.hour = 16.9; this.barco = { x: 26.4, y: 0, z: 430, ry: PI, v: 7, tope: 262, leo: [0.35, 1.65, 12.55], leoY: 0 }; g.sala = null; g.int.mete(null); P.speed = 0; g.pposa = () => this.leyendo(); this.papel.visible = true; this.pone({ bell: { lx: -1.6, lz: 4.7, ly: 0, sin: 0 } }); this.A.bell.no = 1; if (g.ui.negro || true) await g.ui.fade(true, '', 0.1);
      await g.ui.lee(['Mi madre me dejó con la abuela una temporada. Yo tenía tres años.', 'Me escribió ciento seis cartas. Las numeraba en la esquina, para que yo supiera si se había perdido alguna. En la primera me dibujó cómo se hace un lazo.', 'Cuando cumplí veintiuno le contesté por fin a una. Le dije que me explicara por qué se había ido, o que no me escribiera más.', 'No escribió más. Dos semanas después me llamó un hombre para decirme que se había ahogado. Era muy amable. Me dijo que respirara por la nariz. Cuando dejé de llorar, seguía al teléfono.', 'Eso fue en octubre de 1974. La carta ciento siete llegó hace once días.']);
      // el ferry, de lejos
      const b = this.barco; this.corta((t) => { const u = t * 0.02; return [b.x - 34 + u * 6, 5.5, b.z - 24, b.x + 4, 3.4, b.z - 2]; }); await this.pausa(0.1); sfx('horn'); g.musica = 'dusk'; await g.ui.fade(false, '', 2.2); await this.pausa(1.6); g.ui.lugar('Las tres y siete', 'Lunes, 6 de octubre de 1986'); await this.pausa(2.6);
      await this.voz(['Me llamo Leo Marsh. Tengo treinta y tres años y escribo manuales de electrodomésticos. Mi madre también daba instrucciones por escrito. Todavía cuezo los huevos por la carta catorce.', 'En una esquina del sobre hay un cerco de óxido. El matasellos se lee bien. Isla Merrow, 22 de septiembre de 1986.']);
      // en la proa, leyendo
      this.corta((t) => { const p = this.bor(-1.0 + t * 0.012, 3.2, 12.0 - t * 0.006), q = this.bor(0.34, 2.86, 12.78); return [...p, ...q]; }); await this.pausa(1.2);
      await g.ui.carta(CARTA107.t, CARTA107.c);
      await this.voz(['Lo último está a lápiz, deprisa, y se le sale del renglón. Después del tres no hay nada.', 'Llevo once días intentando acordarme de qué le pregunté.']);
      // el capitán
      this.A.bell.no = 0; this.papel.visible = false; b.leo = [0.35, 1.65, 12.9]; g.pposa = () => this.borda(); this.corta((t) => { const p = this.bor(-2.7, 3.1, 14.9), q = this.bor(0.1, 2.75, 9.6); return [...p, ...q]; }); sfx('puerta'); const go = this.va('bell', -0.95, 12.1, 1.5); await this.pausa(1.3); await go; this.A.bell.gira = 0.35; await this.pausa(0.5);
      this.corta((t) => { const p = this.bor(-0.35 + t * 0.004, 3.2, 14.7), q = this.bor(-0.32, 3.05, 11.7); return [...p, ...q]; }); this.A.bell.gira = 1.15; b.leoY = -0.5; g.pposa = () => this.borda(1);
      await this.habla('bell', `
        ^aSujete bien el sobre, que en cuanto doblemos viene el aire de frente.
        ~ Me lo guardé en el bolsillo de dentro. El capitán me hizo sitio a su lado, al socaire de la cabina.
        ^n¿Le esperan abajo? Si va al hotel, le puedo subir la maleta en la furgoneta del pan.
        - Gracias. Pesa poco.
        ^aEntonces se queda unos días.
        ? A descansar unos días | a
        ? Vengo por un asunto | b
        ? He recibido una carta | c
        =a
        ^aPues pida una de atrás, que a las cinco empiezan a descargar en la lonja. ^nVino otro señor a descansar hace tres semanas y dice que no pega ojo.
        =b
        ^nSi necesita hacer alguna gestión, hágala por la mañana. A mediodía se van todos a comer y ya no vuelven.
        =c
        ^a¡Anda! Pues habrá venido conmigo. También llevo el correo. ^n¿Le mandan llamar de casa?
        - Eso parece.
        ==
        ^nAugust Bell. Llevo este barco desde el cuarenta y seis.
        - Leo Marsh.
        ^s¿El hijo de Ada?
        ~ Me quité el guante para darle la mano. Él ya se había quitado el suyo.
        ^nMarsh sólo ha habido una en la isla. ^lY a usted lo traje yo una vez, de pequeño. ^aSe pasó el viaje en el puente. Quería saber hasta lo que ganaba yo.
        - De eso hace veintiséis años.
        ^nDe los que preguntan me acuerdo siempre.
        ~ Hacía mucho que nadie me acusaba de preguntar. Tenía una voz agradable. Me quedé pensando a quién me recordaba.
        - Me dijeron que mi madre se había ahogado. Pensé que a lo mejor estaba usted allí.
        ^tNo, hijo. Esa noche me pilló en el continente, durmiendo como un bendito. Me enteré por la mañana, cuando llegué con el pan.
        * dicho bell1
        ^pSe quedaron sin luz y encima se echó la niebla. Cuarenta minutos, ni uno más. ^tPara cuando se levantó, faltaban las dos.
        * dicho bell2
        - ¿Las dos?
        ^s¿No sabía lo de Lena?
        - A mí me llamaron por teléfono. Sólo me hablaron de mi madre.
        ^tClaro. ^nLena Marlowe. Trabajaba en la radio. Eran muy amigas.
        ~ Estuvimos un rato mirando el agua. Me froté las manos. Busqué el guante en los bolsillos hasta que me di cuenta de que lo tenía debajo del brazo.
        ^nTome. A ver si entra en calor.
        ~ Me dio una petaca de plata con un ancla grabada. Olía a ciruela.
        * give petaca
        ^aLo hago yo. Si ve un ciruelo al salir del puerto, ésa es mi casa. No hay otro en toda la isla.
        ? Darle un trago | a
        ? Guardarla para luego | b
        =a
        ~ Me hizo toser. Bell esperó a que se me pasara para preguntarme si estaba bueno.
        - Mucho.
        ^a¿Verdad que sí?
        =b
        ~ Le dije que me vendría bien para la noche.
        ^nPues déjela un rato fuera de la ventana. Se toma frío.
        ==
        - Se la devuelvo a la vuelta.
        ^aQuédese con ella, hombre. ^p¿Y qué es lo que quiere usted saber, después de tanto tiempo?
        - No lo sé. Lo que me cuenten.
        ^nPues pregunte despacio. Aquello nos dolió a todos. ^aEspere, que le ayudo a bajar.
        - Gracias, puedo solo.`);
      // entrando en el puerto
      b.tope = null; b.z = 262; b.v = 9; b.fin = 178; this.A.bell.no = 1; g.pposa = () => ({ ...this.borda(), look: [0.2, 0] }); b.leoY = 0; const lle = new Promise((r) => (b.llega = r)); this.corta((t) => [11 - t * 0.12, 4.4 + t * 0.06, 150 - t * 0.35, b.x - 1, 3.6, b.z - 6]); S.hour = 17.1; await this.pausa(0.8); sfx('horn');
      await this.voz(['La primera vez que vi esta isla tenía siete años y llevaba un cubo rojo. Iba a pasar el verano entero con mi madre. Duré dos semanas.', 'Una tarde pregunté algo en la cocina del hotel y al día siguiente estaba otra vez en el barco. No me riñó. Me abrochó el abrigo con los botones cambiados, y era agosto.', 'Se quedó en el muelle con la mano levantada, sin moverla, hasta que dejé de verla. Nunca he conseguido acordarme de qué fue lo que pregunté.']);
      if (!g.auto) await lle; b.v = 0; b.z = 178; await g.ui.fade(true, '', 0.6);
      // en el pantalán
      b.leo = null; P.pos.set(21.9, 2.35, 176); P.yaw = -PI / 2; P.pos.y = g.G.col.ground(21.5, 176, 3.4, 1); g.pposa = () => ({ speed: P.speed }); const V = this.pone({ vera: { x: 18.7, z: 147, yaw: 0.3, look: [0, 0] }, bell: { x: 21.9, z: 173.4, yaw: -0.6 } }); P.pos.x = 20.6; P.yaw = PI;
      this.corta(viaje([15.4, 4.5, 181.4], [16.6, 3.9, 173], [21.2, 3.2, 173.5], [20.2, 3.3, 158], 7)); await g.ui.fade(false, '', 0.8); V.bell.pose = { wave: 1 }; await this.pausa(0.9); V.bell.pose = null; const w = this.leo(20.1, 160, 1.7); await this.pausa(3.2);
      this.corta((t) => [17.3 + t * 0.03, 3.75, 144.6, 19.6, 3.35, 153]); await this.voz(['Llevaba una maleta y la máquina de escribir. En la editorial había dicho que me tomaba unos días.', 'Me palpé el bolsillo del abrigo. Al final del muelle había una mujer con gabardina. Volví a palparme el bolsillo.']); await w;
      this.corta((t) => [20.0 - t * 0.012, 3.95, 149.2, 18.35, 3.82, 146.7]); V.vera.gira = 0.25; await this.pausa(1.7); await this.voz(['Le asomaba un palito blanco entre los labios. Pensé que era un cigarrillo. Me miró los zapatos, luego la maleta y por último la cara. Ahí se quedó un poco más de lo normal. No dijo nada.']); await this.va('vera', 19.4, 139.6, 1.6);
      this.corta(viaje([20, 5.4, 164], [20, 7.5, 161], [20, 4.5, 140], [28, 9, 108], 6)); await this.pausa(2.4); await this.voz(['Detrás de los tejados se encendió un rótulo rojo. HOTEL. Mi madre trabajó dieciocho años ahí dentro. En las cartas decía que limpiaba habitaciones.']); await this.pausa(0.8); await g.ui.fade(true, '', 0.5); this.barco = null;
    });
    P.pos.set(20, 2.35, 160); P.pos.y = g.G.col.ground(20, 160, 3.4, 1); P.yaw = P.md = PI; g.cam.yaw = 0; g.cam.pitch = 0.16; S.flags.llegada = 1; S.hour = 17.3; g.camara.corta(); g.mode = 'play'; await g.ui.fade(false, '', 0.9); S.rel.bell = { p: 2, e: 0 }; g.presenta('bell'); await g.trama.empieza('c1'); g.ui.toast(g.touch ? 'Moverse con el pulgar izquierdo, mirar arrastrando a la derecha' : 'Moverse con WASD o las flechas, mirar con el ratón, correr con Mayúsculas');
  }

  // ================= UNO: el teléfono de la 307 =================
  async primeraNoche() {
    const g = this.g, P = g.player, S = g.S, q = (x, y, z) => this.sala('h306', x, y, z); await this.rueda(async () => {
      g.musica = 'nada'; await g.ui.fade(true, '', 1); await g.ui.lee(['Me dormí vestido, con la carta en la mano. Antes de acostarme había probado la llave de la 306 en la puerta de al lado.', 'A las tres y seis me despertó una radio. Se oía tan baja que tuve que arrimar la oreja a la pared.']); if (S.hour >= 5) S.day++; S.hour = 3.1; const c = q(-1.35, 0, -1.3); P.pos.set(c[0], 80, c[2]); P.yaw = PI / 2; g.pposa = () => this.alborde(); this.corta((t) => [...q(1.9 - t * 0.02, 1.65, 1.9), ...q(-1.1, 0.95, -1.6)]); await g.ui.fade(false, '', 1.4); await this.pausa(1.2);
      audio.radio(0.4, 0.3); await this.pausa(0.7); audio.radio(0, 0); this.mir = 0.6; await g.ui.susurro('…son las tres y siete. Aquí, Radio Merrow…', g.auto ? 5 : 2600); g.susto(0.5); sfx('clac', 0.6); await this.voz(['Me senté de golpe y le di con el codo a la lámpara.', 'Era una mujer. Hablaba desde la 307. En el vestíbulo, Nell me había dicho que allí no dormía nadie desde hacía doce años.', 'En el plano que me habían dado en el barco venía una foto de la emisora. La habían cerrado en el setenta y cuatro.']);
      for (let i = 0; i < 2; i++) { sfx('tel', 0.55); if (!i) g.susto(1); await this.pausa(1.7); } g.pposa = () => ({ speed: P.speed }); const w = this.leo(q(3.35, 0, -0.95)[0], q(0, 0, -0.95)[2], 1.3); this.corta((t) => [...q(1.4, 1.75, 1.6), ...q(3.5, 1.3, -1.6)]); for (let i = 0; i < 3; i++) { sfx('tel', 0.7); await this.pausa(1.7); } await w; P.yaw = PI / 2; g.pposa = () => ({ look: [0, 0] });
      await this.voz(['Entonces empezó a sonar un teléfono. En la 307, que llevaba doce años cerrada.', 'Con el primero había dado un salto que me dejó en mitad de la alfombra, descalzo de un pie. No lo cogía nadie.']); sfx('tel', 0.75); this.corta((t) => [...q(1.9 + t * 0.03, 1.6, 0.75), ...q(4, 1.35, -1.05)]); await this.pausa(1);
      let pa = 0; g.pposa = () => this.palma(pa, [4.17, 1.42, -0.8]); await gesto(g, 'Apoyar la mano en la pared', { s: 1.8, al: (k) => { pa = k; } }); pa = 1; await this.voz(['Estaba templada.']); sfx('tel', 0.8); await this.pausa(1.9); sfx('clac', 0.7); await this.pausa(g.auto ? 0 : 1.1); await this.voz(['Al séptimo, alguien descolgó.']); await this.pausa(0.9); audio.dice(PARED); await this.pausa(1.2); await g.ui.susurro('¿Leo?', g.auto ? 5 : 2600); g.pposa = null; g.susto(1); sfx('golpes', 0.5); await g.ui.fade(true, '', 0.06); await this.pausa(1.8); await g.ui.lee(['Tropecé con la silla y fui a parar contra el armario.', 'En aquella isla no me conocía nadie. Había llegado hacía nueve horas.', 'Salí al pasillo con la lámpara en la mano, desenchufada. En la 307 no había luz por debajo de la puerta. Moví el picaporte. Estaba cerrada con llave. Llamé con los nudillos y pregunté quién era. Me salió una voz de niño.', 'No contestó nadie. Volví andando hacia atrás, para no darle la espalda. Puse la silla contra la puerta de mi cuarto, y encima de la silla, la maleta.', 'Repasé lo que podía ser. Una cañería. Otro huésped. El vino del barco. En el barco no había bebido vino.', 'Hacia las cinco volví a acercarme a la pared.']);
      S.hour = 5; pa = 1; P.pos.set(q(3.7, 0, 0)[0], 80, q(0, 0, -0.95)[2]); P.yaw = PI / 2; g.pposa = () => this.palma(1, [4.17, 1.42, -0.8]); this.corta((t) => [...q(-2.6 + t * 0.05, 1.75, 2.1), ...q(3.2, 1.05, -1.2)]); await g.ui.fade(false, '', 1.6); await this.pausa(1.2); await gesto(g, 'Decir «Soy Leo»'); await g.ui.susurro('Soy Leo.', g.auto ? 5 : 1700); await this.pausa(2.2); await gesto(g, 'Decirlo más alto'); await g.ui.susurro('Soy Leo.', g.auto ? 5 : 1700); await this.pausa(3.4); sfx('clac', 0.12); await this.pausa(1.4); await g.ui.fade(true, '', 1.4); g.pposa = null; await g.ui.lee(['Al amanecer seguía allí, sentado en el suelo, con la lámpara encima de las piernas. Tenía la mejilla marcada con el dibujo del papel.']); this.mir = 0; const s = q(1.4, 0, 1.2); P.pos.set(s[0], 80, s[2]);
    }); await g.duerme({ h: 7.6, st: 0.9 });
  }

  // ================= TRES: la voz en la cinta =================
  async bobina() {
    const g = this.g, P = g.player, q = (x, y, z) => this.sala('h307', x, y, z); await this.rueda(async () => {
      g.musica = 'nada'; const c = q(2.3, 0, -1.35); P.pos.set(c[0], 80, c[2]); P.yaw = PI; g.pposa = () => ({ sit: 1, arms: [-0.6, 0.1, -0.9, 0, -0.6, 0.1, -0.9, 0, 0.4, 0.4], look: [0, 0.12] }); this.corta((t) => [...q(-0.4 + t * 0.012, 1.75, 1.2), ...q(2.4, 1.0, -1.8)]); sfx('cinta'); await this.pausa(1.8); await this.voz(['Me costó enhebrar la cinta. El aparato era viejo y yo no quería romper nada. Cerré la puerta con llave.']); await gesto(g, 'Darle al botón'); sfx('clac', 0.5); audio.radio(0.3, 0.6); await this.pausa(1.4); audio.radio(0, 0);
      await g.conversa(() => g.di('lena', `
        ^nDiecinueve de octubre de 1974. ^pEnsayo. Son las once de la noche del dieciocho, por si alguien se toma la molestia de escuchar esto.
        ~ Era la mujer que había oído al otro lado de la pared.
        ^nMe llamo Lena Marlowe.
        * susto
        * gesto 0 Parar la cinta
        * sfx clac
        * calla 1.6
        ~ La había parado de un manotazo. Se quedó dando vueltas el carrete solo.
        ~ Era el nombre que venía en el expediente. ^xLlevaba doce años muerta, y la primera noche me había dado la hora a través de la pared.
        ~ Me levanté a comprobar que la puerta seguía cerrada con llave. Seguía. Miré también debajo de la cama. Luego volví a sentarme y limpié el botón con la manga.
        * gesto 0 Volver a darle
        * sfx clac
        ^nEl once de octubre leí aquí un parte que decía «mar en calma».
        ^pDesde esta mesa se ve el espigón. El agua pasaba por encima. ^kY yo leí el parte dos veces. La segunda, más despacio, para que lo copiaran.
        ^nEsa noche salió el *Perpetua*. Se ahogaron Tom Abbott, Danny Harrow, Eli Pike, Sam Pike y…
        ~ Cogió aire. Oí el roce de un papel.
        ^tY Joseph Okafor.
        ^pAda, si estás oyendo esto, la otra cinta está en la caja B. ^nPonla tú si ves que yo…
        ~ Se abrió una puerta. Un hombre se echó a reír.
        ^s¡Qué susto me has dado! ^aAnda, pasa. Estaba calentando la voz.
        ~ Un clic. Después, sólo cinta.
        * calla 2.6
        ~ ^dMe di cuenta de que estaba mirando a la puerta yo también.`)); await g.pista('bobinaA'); this.corta((t) => [...q(1.1, 1.5, -0.6), ...q(2.5, 1.05, -2)]);
      await this.voz(['Volví atrás para oír cómo decía el nombre de mi madre. Me pasé y tuve que escuchar otra vez la lista entera. Tom Abbott era el marido de Nell.', 'A la tercera subí el volumen en la risa. Aquel hombre me sonaba. Me habría gustado oírle decir una palabra.']);
      await g.conversa(() => g.di('~', `
        ~ Debajo del magnetófono, sujeto con cinta aislante, había un transistor pequeño y un papel doblado. La letra era la de las cartas.
        ~ «A las tres. No te duermas.»
        * give transistor
        ~ No era para mí. A mí no me escribía notas sin número. Lo encendí y no cogía nada. Todavía no eran las tres.`)); await g.ui.fade(true, '', 0.6); const s = q(1.2, 0, 0.8); P.pos.set(s[0], 80, s[2]);
    }); await g.ui.fade(false, '', 0.6);
  }

  // ================= CUATRO: Vera en la verja =================
  async veraRadio() {
    const g = this.g, P = g.player, S = g.S; await this.rueda(async () => {
      this.pone({ vera: { x: 61.4, z: -71.6, yaw: -2.4 } }); this.corta((t) => [63.6 - t * 0.01, g.player.pos.y + 1.9, -69, 58.6, g.player.pos.y + 1.35, -77.4]); await this.pausa(0.6); this.corta((t) => { const v = this.A.vera, y = g.vec.list.vera.pos.y; return [P.pos.x - 0.9, y + 1.62, P.pos.z - 1.6, v.x, y + 1.42, v.z]; }); await this.habla('vera', `
        ^nHa cortado usted un candado municipal, Marsh.
        - Ya estaba oxidado.
        ^nLo puse yo el día uno. ^p¿Qué lleva en la mano?
        ~ Le di la horquilla.
        - El reloj está entero. En el informe pone que se rompió en el forcejeo. Lo pararon con esto, por detrás.
        ^p¿A las tres y siete?
        - Sí. Y de la estantería falta una caja. La B.
        ^n¿La de arriba, la que tiene una esquina rota?
        - ¿La ha visto?
        ^nPor esa ventana. Cuando cambié el candado.
        ~ Encendió la linterna y alumbró el hueco.
        ^pEl agente que hizo el informe se jubiló un mes después. Con treinta y ocho años. ^nLe escribí por lo del reloj. Me ha mandado una foto de sus rosales.
        ? Entonces me cree | a
        ? ¿Por qué me ha seguido? | b
        =a
        ^nSí. ^pNecesito que me lo repita mañana en comisaría. Tal cual.
        * rel vera 2
        =b
        ^nLe vi pasar con la cizalla. ^hY quería ver qué hacía con ella.
        * rel vera 2
        ==
        ^p¿A quién le dijo que venía a la isla?
        - A nadie. Pedí el billete del ferry por correo.
        ^n¿Se acuerda de qué día lo pidió?
        ~ Apuntó la fecha que le di en el dorso de la mano.
        ^nLlévese esto. Para hablar apriete aquí. Si no contesto a la primera, insista.
        * tool walkie
        ^nMañana vaya a ver a Lasalle. Entre las tres y las seis. Es cuando más se acuerda.`); g.trato('vera', 4); if (S.rel.vera) S.rel.vera.hoy = S.day;
    });
  }

  // ================= CINCO: ponerle nombre =================
  async nombre() {
    const g = this.g, P = g.player, S = g.S; await this.rueda(async () => {
      S.hour = 18.2; await g.ui.fade(true, '', 0.5); P.pos.set(-22.7, 0, 51.4); P.pos.y = g.G.col.ground(-22.7, 51.4, 40, 40); P.yaw = PI; const y = P.pos.y; g.pposa = () => ({ look: [0, 0.3] }); const N = (x, z) => Math.atan2(-22.6 - x, 48.2 - z), A = {}; for (const [id, x, z] of [['gus', -20.7, 49.8], ['odile', -24.5, 49.3], ['nell', -20.3, 51.3], ['clara', -24.6, 51.6]]) A[id] = { x, z, yaw: N(x, z), look: [0, 0.25] }; this.pone(A); g.musica = 'nada'; this.corta(viaje([-14.5, y + 4.6, 58], [-18.4, y + 2.6, 55.6], [-22.6, y + 1, 49], [-22.6, y + 1, 48.8], 11)); await g.ui.fade(false, '', 1.2); await this.pausa(2);
      await this.voz(['Gus había avisado a todas. Nell me contó que fue casa por casa, llamó a la puerta y dijo: «A las cinco, arriba. Es Ada». Y se fue a la siguiente.', 'Nell vino con el abrigo encima del delantal. Clara llegó la última y se quedó un poco aparte. Odile había traído el cincel.']); this.corta((t) => [-21.3, y + 1.75, 53.4, -22.3, y + 1.05, 49.4]);
      await this.habla('gus', `
        @nell ^nGus, mírame.
        ~ Se quitó el gorro. Tenía el pelo blanco y aplastado.
        @nell ^e¿Cuántas veces te habré dicho yo que, si aparecía, por lo menos la podríamos enterrar?
        ^kMe pidió que la enterrara aquí. Sin nombre.
        @nell ^j¡Pero a mí podías habérmelo dicho! Doce años poniéndote el plato.
        ^tSí.
        ~ Nell le sacó de dentro el cuello del impermeable de un tirón y se lo puso bien.
        ^kLa subí en brazos desde las rocas. ^kTuve que parar ahí, en la curva.
        @clara ^p¿A qué lado tiene la cabeza?
        ~ Gus le señaló el sitio. Clara se cambió de lado y se agachó a quitar unas hierbas.
        @odile ^lAda Marsh. ^iA los demás les digo el nombre cuando paso. A ti te decía «y a usted también».
        * lamina ada
        ~ Clara seguía agachada. Dijo algo en voz baja. Luego lo repitió un poco más alto.
        @clara ^kAda. Que ya está la cena.
        * calla 2.4
        ~ Me explicó después, bajando, que era lo que le gritaba de pequeña desde la puerta de la cabaña.`);
      const yl = g.G.col.ground(-21.9, 48.4, 40, 40); this.corta(viaje([-21.5, yl + 1.25, 49.85], [-21.75, yl + 1.05, 49.6], [-22.6, yl + 0.3, 48.2], [-22.6, yl + 0.34, 48.2], 6)); const v = await g.conversa(() => g.di('~', `
        ~ Odile me puso el cincel en la mano. «Esto te toca a ti», dijo.
        ~ Había tenido todo el día para pensarlo y no había pensado nada.
        ? ADA MARSH. Nunca quemó una tostada | tostada
        ? ADA MARSH. Tenía billete para el lunes | contesta
        ? ADA MARSH. Ven tú | ven`)); S.flags.lapida = v; const gp = async (n, t) => { await gesto(g, t); for (let i = 0; i < n; i++) { sfx('golpe'); g.susto(0.12); await this.pausa(0.42); } await this.pausa(0.7); }; g.musica = 'nada'; await this.pausa(1.2); await gp(1, 'Una A'); await gp(1, 'Una D'); await gp(1, 'Otra A'); await this.voz(['Tres letras. Se tarda menos de un minuto.']); await gp(5, 'Seguir'); g.musica = 'tristeza';
      await this.voz([{ tostada: 'Nell lo leyó y se tapó la boca con el delantal. Le temblaban los hombros. No supe si se reía, y me parece que ella tampoco.', contesta: 'Gus bajó la cabeza. Clara me preguntó si lo del billete era verdad y le dije que sí. Que iba a venir a verme.', ven: 'Las letras me salieron torcidas. Clara pasó el dedo por encima y dijo que parecía escrito con prisa. Le dije que lo estaba.' }[v], 'Pusimos las velas. Gus dejó las flores con su nudo de siempre. Le hice sitio a mi lado y nos quedamos hasta que se fueron las demás.', ...enTumba(S), 'En el setenta y cuatro mandé una corona. La encargué por teléfono. Cuando me preguntaron qué quería que pusieran en la cinta, dije que lo de siempre.', 'Se lo conté a Gus.']);
      audio.tema({ voz: 'piano', g: 0.1, hueco: 0 }); this.corta(viaje([-20.2, y + 2.4, 54.6], [-16.5, y + 5.6, 60.5], [-22.5, y + 0.9, 49.5], [-22, y + 2.2, 46], 14)); await this.pausa(2.5); await this.voz(['En la capilla no quedaba nadie. Odile estaba conmigo, abajo. Y aun así empezó a sonar el órgano.', 'Era la pieza que ella tocaba todas las tardes. Esta vez, con el fa sostenido en su sitio.', 'Odile me agarró de la manga. «Cuando toco sola, alguien me pasa las páginas —me dijo al oído—. Siempre llega un poco tarde. Hoy no.»']); await this.pausa(2); await g.ui.fade(true, '', 1.6); audio.tema(null);
      await g.ui.lee(['Cuarenta y una tumbas. Cuarenta y un nombres.', 'Al bajar, Clara fue contando los escalones en voz alta. Hay ciento siete. Yo también los iba contando, pero no dije nada hasta que llegó al último.']);
    }); P.pos.set(9.6, 0, 97.6); P.pos.y = g.G.col.ground(9.6, 97.6, 12, 12); P.yaw = 0; S.hour = Math.max(S.hour, 19.4); for (const id of ['gus', 'odile', 'nell', 'clara']) if (S.rel[id]) { S.rel[id].hoy = S.day; g.trato(id, 4); } g.camara.corta(); await g.ui.fade(false, '', 1);
  }

  async bancoClara() {
    const g = this.g, P = g.player, S = g.S; await this.rueda(async () => {
      await g.ui.fade(true, '', 0.5); const e = g.G.world.inter.find((x) => x.kind === 'bench' && x.id === 'roble'), y = e.y + 0.02; P.pos.set(e.sx - 0.45, y, e.sz); P.yaw = 0; g.pposa = () => ({ sit: 1, look: [0.25, 0] }); this.pone({ clara: { x: e.sx + 0.45, z: e.sz, y, yaw: 0, sit: 1, look: [-0.25, 0.1] } }); g.musica = 'tristeza'; this.corta((t) => [e.sx - 1.7 + t * 0.015, y + 1.45, e.sz + 3.6, e.sx, y + 0.95, e.sz]); await g.ui.fade(false, '', 0.8); await this.pausa(1);
      await this.habla('clara', `
        ^nHazme sitio. Está mojado por ese lado.
        ~ Se sentó pegada a mí y cogió el papel. Buscó la fecha antes de leer el resto.
        ^pDos de marzo del cincuenta y ocho. ^nSí, soy yo.
        ~ Apoyó el índice debajo del nombre de la madre.
        ^s¿Lena Marlowe?
        - Sí.
        ^p¿Y papá?
        - También está. Ahí abajo.
        * lamina banco
        ~ Alisó el doblez que cruzaba el nombre de Victor.
        ^tUna vez me sacaron una muela y vino a casa a verme. Me trajo caramelos de violeta. ^gMenuda bronca le echó Ada.
        - Clara, al final del programa, cuando daba las buenas noches…
        ^sA la niña que no se duerme.
        ~ Se volvió a mirarme.
        ^k¿Era yo?
        - Creo que sí.
        ^gYo a veces me dormía antes. ^tMe daba una rabia.
        ~ Le sujeté el papel mientras buscaba un pañuelo en la manga.
        ^pEntonces, cuando Ada dijo que yo era suya…
        - A Lena la habrían echado de la radio.
        ^nYa. ^pPero tú, ¿qué tenías que ver tú?
        - «Mamá, ¿de quién es la cuna?» Lo pregunté en la cocina. Delante de todos.
        ^sY al día siguiente te mandaron con tu abuela.
        - Sí.
        ^kLeo, si yo llego a saber…
        - Tenías dos años, Clara.
        * lamina
        ~ Me pidió el papel y lo dobló por donde estaba.
        ^p¿Sigues enfadado conmigo?
        - A ratos. Sobre todo cuando me cuentas cosas de la cabaña.
        ^tPues vaya. ^pTe iba a contar otra.
        - Cuéntamela.
        ~ Se guardó el papel en la libreta. Se quedó un rato con la goma estirada entre los dedos.
        ^cEspera. Si mi madre era Lena, tú y yo…
        - No somos hermanos.
        * calla 2${alivio(g)}
        ? No se me daba bien ser tu hermano | a
        ? Te seguiré pelando naranjas igual | b
        ? ¿Quieres que me vaya? | c
        =a
        ^vYo lo de llamarte hermano lo probé un día a solas. ^pMe sonaba rarísimo.
        * rel clara 3
        =b
        ^gCon el cuchillito ese que llevas. ^yMe gusta verte hacerlo.
        * rel clara 4
        =c
        ^sNo. ^nSi te vas, me tendrás que dejar el abrigo. ^vTengo frío por ese lado.
        * rel clara 3
        ==`); await this.voz(['Me contó que Ada, cuando escribía en la mesa de la cocina, le daba a ella un sobre para que dibujara. «A veces me lo daba usado. Le daba la vuelta y lo volvía a pegar.»', 'Se nos hizo de noche en el banco. En algún momento me cogió la mano.']); await gesto(g, 'Dejar la mano donde está', { s: 2.6 }); await this.pausa(1.2); await g.ui.fade(true, '', 1.2);
    }); S.flags.libre = 1; S.rel.clara.hoy = S.day; P.pos.set(9.4, 0, 126.6); P.pos.y = g.G.col.ground(9.4, 126.6, 8, 8); S.hour = Math.max(S.hour, 19.8); g.camara.corta(); await g.ui.fade(false, '', 1);
  }

  // ================= la llegada de Vivian =================
  async viuda() {
    const g = this.g, P = g.player, S = g.S, h0 = S.hour, st = g.player.st, q = (x, y, z) => this.sala('hotel', x, y, z), en = (x, z, yaw, o) => ({ ...this.enSala('hotel', { x, z, yaw }), ...o }), bell = !S.flags.sinbell; await this.rueda(async () => {
      g.musica = 'nada'; await g.ui.fade(true, '', 0.8); await g.ui.lee(['La llegada de Vivian la reconstruí más tarde. Yo sólo vi el final.', 'El principio me lo contaron en el muelle. Lo de Dorian me lo contó Dorian, una noche que había bebido.']);
      g.sala = null; g.int.mete(null); P.oculto = 1; P.pos.set(20, 2.35, 150); S.hour = 17.5; g.niebla = 0.22; this.barco = { x: 26.4, y: 0, z: 205, ry: PI, v: 6, fin: 178 }; const y = g.G.col.ground(20.6, 168, 3.4, 1);
      const A = this.pone({ vivian: { x: 20.7, z: 176, yaw: PI, no: 1, pose: { giro: 1 } }, dorian: { x: 18.2, z: 157.4, yaw: 0.5, no: 1 }, bell: { x: 21.4, z: 179.6, yaw: PI, no: 1 } }); this.corta((t) => [10.5 - t * 0.1, 3.4, 152 - t * 0.3, 25, 3.6, 176]); await g.ui.fade(false, '', 1.2); sfx('horn'); g.musica = 'dusk'; await this.pausa(2.6);
      await this.voz(['El ferry de la tarde traía el correo, el pan y una pasajera. El capitán le llevaba el equipaje.']); this.barco.z = 178; this.barco.v = 0; A.vivian.no = 0; A.bell.no = !bell;
      // los tacones
      this.corta((t) => [19.5, y + 0.2, 169.4 - t * 0.62, 20.8, y + 0.32, 173.4 - t * 0.95]); this.va('vivian', 20.6, 160.4, 1.0); this.va('bell', 21.2, 164.4, 0.95); await this.pausa(0.7); await this.voz(['La oyeron antes de verla. Nadie en su sano juicio se pone tacones para andar por un pantalán de tablas, y ella lo recorrió entero sin mirar al suelo.']);
      this.corta((t) => [19.3 + t * 0.03, y + 1.5, A.vivian.z - 2.9, A.vivian.x, y + 1.42, A.vivian.z]); await this.voz(['Un sombrero ancho, guantes hasta el codo, un cigarrillo apagado.', 'Los de la lonja dejaron de descargar. Uno se quitó la gorra sin saber por qué.']);
      // Dorian
      A.dorian.no = 0; this.corta((t) => [16.6 + t * 0.02, y + 1.62, 158.9, A.dorian.x, y + 1.5, A.dorian.z]); A.dorian.gira = 0.95; await this.pausa(0.8); await this.voz(['Dorian Wells estaba apoyado en la barandilla. Se le cayó el cigarrillo de la boca.', 'Dice que la llamó. Que dijo su nombre, no muy alto, y que ella no volvió la cabeza.']); Object.assign(A.vivian, { x: 20.5, z: 160.6, yaw: PI, go: null });
      this.corta((t) => [22.9, y + 1.5, 155.2 - t * 0.05, 19.4, y + 1.35, 158]); this.va('vivian', 20.2, 149, 1.15); A.dorian.gira = PI - 0.2; await this.voz(['Pasó a medio metro de él. «Dorian», le dijo, tan bajo que sólo la oyó él. Y siguió andando.']); await g.ui.fade(true, '', 0.7); this.barco = null; g.niebla = undefined;
      // el vestíbulo
      S.hour = h0; g.sala = 'hotel'; g.int.mete('hotel'); P.oculto = 0; const c = q(-1.2, 0, 0.9); P.pos.set(c[0], 80, c[2]); P.yaw = -2.3; g.pposa = () => ({ look: [0, 0] }); const B = this.pone({ clara: { ...g.int.punto('hotel', 'recepcion'), esp: 'hotel' }, vivian: en(-4.3, -0.55, PI), lasalle: en(2.6, 0.5, -PI / 2, { no: 1 }) }); this.corta((t) => [...q(-1.5 - t * 0.02, 1.72, 2.4), ...q(-4.5, 1.3, -1.3)]); await g.ui.fade(false, '', 0.8); sfx('timbre'); await this.pausa(0.7);
      await this.habla('clara', `
        ~ Tocó el timbre con un dedo y esperó a que Clara levantara la vista.
        @vivian ^nBuenas tardes. Vengo a ver a mi marido.
        ^n¿Está alojado aquí?
        @vivian ^aVive aquí. ^nEs el dueño.
        ~ Clara dejó el lápiz. La mujer sacó un papel doblado y se lo puso delante, vuelto hacia ella, para que pudiera leerlo bien.
        ^sAquí pone… Vivian Lasalle.
        @vivian ^nNos casamos hace dos años. ^kPor la cara que pones, no te lo ha dicho. ^pTú eres Clara. Me hablaba mucho de ti, los días buenos.
        ^pEn el ochenta y cuatro se fue tres semanas a la ciudad, a que lo vieran unos médicos. ^tVolvió con un anillo. Me dijo que se lo había encontrado.
        @vivian ^tSí. ^kEso suena a él.`); B.lasalle.no = 0; B.lasalle.gira = -PI / 2; const v = q(-2.7, 0, -0.25); this.va('lasalle', v[0], v[2], 0.8); this.corta((t) => [...q(-5.9, 1.6, 1.6), ...q(-2.4, 1.3, -0.1)]); B.vivian.gira = 1.3; await this.pausa(1.2);
      await this.habla('lasalle', `
        ~ Se oyó el bastón en el vestíbulo. Dos golpes y un paso. Victor llevaba la chaqueta mal abrochada. Al verla se puso derecho.
        ^s¡Por fin! ^aLa orquesta lleva una hora esperándola.
        ~ Vivian tardó un momento en contestar. Yo estaba al lado y lo vi.
        @vivian ^gHabía mucha cola, querido.
        ^aEstá usted helada. ^nClara, que le suban algo caliente a la señora. ^l¿No la conoces? Trabaja en la radio.
        ~ Clara me miró a mí, por si yo podía explicárselo. La mujer del sombrero seguía sonriéndole a él.
        @vivian ^tEso es. ^nEn la radio.`); this.corta((t) => [...q(-2.5 + t * 0.01, 1.62, 1.75), ...q(-4.1, 1.45, -0.5)]); B.vivian.gira = 0.9; P.yaw = -2;
      await this.habla('vivian', `
        ^n¿Usted trabaja aquí?
        - No. Soy el de la 306.
        ^hEntonces vamos a ser vecinos. ^nVivian Lasalle. ^pHasta hace dos años, Vivian Vale, por si me vio alguna vez en un cartel.
        - Leo Marsh.
        ~ Sacó un cigarrillo del guante, se lo puso en la boca y se quedó esperando.
        ^p¿Tiene fuego?
        ~ No fumo.
        * gesto 0 Buscar en el bolsillo derecho
        * gesto 0 Buscar en el izquierdo
        ~ Ella me dejó buscar.
        ^aNo se apure. ^nMe conformo con que lo haya intentado.
        ~ Subió la escalera. Clara levantó la primera maleta para llevársela y se quedó con ella en la mano, extrañada.
        @clara ^pEsto no pesa.
        - Traerá poca ropa.
        @clara ^nNo pesa nada, Leo. ^p¿Y no eran cinco? El capitán ha dicho cinco. Yo veo cuatro.
        ~ Lo apuntó en la libreta.`); await g.ui.fade(true, '', 0.8);
    }); S.flags.vivian = S.day; P.oculto = 0; g.sala = 'hotel'; g.int.mete('hotel'); const e = g.int.punto('hotel', 'centro'); P.pos.set(e.x, 80, e.z); P.yaw = P.md = PI; P.st = st; g.presenta('vivian'); S.rel.vivian.hoy = S.day; g.camara.corta(); await g.ui.fade(false, '', 0.8); g.ui.lugar(NPCS.vivian.n, NPCS.vivian.of); g.save();
  }

  // ================= SEIS: Victor, el apagón =================
  async victor() {
    const g = this.g, P = g.player, S = g.S, q = (x, y, z) => this.sala('despacho', x, y, z), en = (x, z, yaw, o) => { const p = q(x, 0, z); return { x: p[0], z: p[2], y: 80, yaw, esp: 'despacho', ...o }; }; await this.rueda(async () => {
      g.musica = 'nada'; this.pone({ lasalle: en(0, -2.3, 0, { sit: 1, look: [0.12, 0.62], sin: 1 }) }); const c = q(1.1, 0, 1.2); P.pos.set(c[0], 80, c[2]); P.yaw = PI + 0.4; g.pposa = () => ({ look: [0, 0.1] }); this.corta((t) => [...q(2.6 - t * 0.02, 1.8, 2.7), ...q(0, 1, -2.2)]); await this.pausa(1.4);
      await this.voz(['Estaba en su butaca, con una manta en las rodillas y la cabeza un poco ladeada. Pensé que dormía. Lo seguí pensando todo el rato que tardé en cruzar la habitación.', 'La lámpara estaba encendida. En la mesa había dos copas.']); this.corta((t) => [...q(1.2, 1.35, -0.4), ...q(0.1, 0.95, -2.2)]); await this.pausa(0.6); await gesto(g, 'Tocarle la mano', { s: 1.4 }); g.musica = 'nada'; await this.pausa(1.6); await this.voz(['Estaba fría.', 'Llevaba en la solapa una etiqueta de las suyas. «Clara, ha sido un honor.»']); g.musica = 'tristeza';
      this.A.clara = en(1.2, 2, PI); g.actores.clara = () => this.A.clara; sfx('puerta'); this.corta((t) => [...q(-1.8, 1.6, -0.8), ...q(1.1, 1.2, 1.6)]); P.yaw = 0.1; await this.pausa(0.8); await this.habla('clara', `
        ^s…
        ~ Me puse delante. No sirvió de nada.
        ^nTiene la manta al revés.
        ~ Se la quitó, le dio la vuelta y se la volvió a poner. Le arregló el cuello de la camisa. Entonces vio la etiqueta, la leyó y siguió arreglándole el cuello, aunque ya estaba bien.
        * calla 2.6
        ^b¿Qué hora es?
        * gesto 1.2 Taparme el reloj con la manga
        - Espera. Se me ha parado el reloj.
        * calla 1.4
        ^nBaja siempre a las ocho y cuarto. ^oHe estado una hora esperando en la puerta. Por no molestarle.`); await g.ui.fade(true, '', 1.2); await g.ui.lee(['Vera llegó en cuatro minutos y la doctora en seis. Llovía tanto que dejaron un charco en la alfombra.', 'El ferry no podía salir con aquel mar. Eso quería decir que quien hubiera estado con él seguía en la isla.', S.flags.vivian ? 'Vivian se quedó en el pasillo. No quiso entrar. Preguntó si alguien sabía si anoche le habían cantado, y como nadie la entendió no volvió a preguntarlo.' : '']);
      this.pone({ lasalle: en(0, -2.3, 0, { sit: 1, look: [0.12, 0.62], sin: 1 }), vera: en(1.7, 0.6, -2.3), iris: en(-0.5, -0.5, PI) }); P.yaw = PI; this.corta((t) => [...q(3.1, 1.75, 2.8), ...q(0.5, 1.1, -0.9)]); await g.ui.fade(false, '', 0.8);
      await this.habla('vera', `
        ^nQue nadie toque nada. ^pMarsh, ¿qué ha tocado?
        - La mano.
        @iris ^nEntre las dos y las cuatro de la madrugada.
        ^p¿Puede precisar más?
        @iris ^nNo. ^p¿Ve las dos copas? En ésta queda un poco de bebida. La otra está mojada hasta el pie.
        ~ Vera se agachó a mirar.
        ^nMarsh, tengo que hablar con Clara. Eche un vistazo. ^pLas manos en los bolsillos, por favor.`);
    }); g.sala = 'despacho'; g.int.mete('despacho');
  }
  async apagon() {
    const g = this.g, P = g.player, S = g.S, q = (x, y, z) => this.sala('hotel', x, y, z), en = (x, z, yaw, o) => { const p = q(x, 0, z); return { x: p[0], z: p[2], y: 80, yaw, esp: 'hotel', ...o }; }, sf = g.int.punto('hotel', 'sofa'); await this.rueda(async () => {
      await g.ui.fade(true, '', 0.5); const c = q(-0.2, 0, 1.6); P.pos.set(c[0], 80, c[2]); P.yaw = PI; this.pone({ vera: en(0.6, -0.1, 0.1), clara: { ...sf, esp: 'hotel', look: [0, 0.3] }, nell: en(4.3, 0.9, -0.9), rox: en(-2.5, 1.3, 0.9), sunny: en(-3.6, 1.7, 1.3), iris: en(2.1, 1.7, -2.2), odile: en(-1.7, -0.4, 0.4), gus: en(3.2, 2, -2.4), benny: en(-4.6, 0.8, 1.2), ...(S.rel.eddie?.met ? { eddie: en(-3.2, 2.9, 1.9) } : {}), bell: en(5.4, 1.7, -1.9), dorian: en(1.7, 0.2, 0.3), ...(S.flags.vivian ? { vivian: en(-0.5, -1.1, 0.2) } : {}) }); g.musica = 'nada'; this.corta(viaje(q(-3.4, 2.5, 5.3), q(2.4, 2.4, 5.3), q(-1.6, 1.1, 0), q(1.6, 1.1, 0), 12)); await g.ui.fade(false, '', 0.9); sfx('trueno'); await this.pausa(1.6);
      await this.voz(['Vera los mandó llamar a todos. Nunca los había visto juntos. Los abrigos goteaban en el suelo y nadie quería ser el primero en sentarse.', 'El capitán Bell había hecho café. Lo repartía él mismo, taza por taza, y a cada uno le decía algo en voz baja.']); this.corta((t) => [...q(1.9, 1.75, 2.9), ...q(0.4, 1.35, -0.2)]);
      await this.habla('vera', `
        ^nAnoche alguien estuvo tomando una copa con Victor Lasalle. ^pNecesito saber a qué hora se fue.
        ~ Sólo se oía la cucharilla de Benny. Rox se la quitó.
        @benny ^iEl de los seguros seguía aquí cuando cerraste, Rox. Yo lo vi.
        @dorian ^nEstaba esperando a que escampara. ^pMe fui a la una. Me acompañó usted hasta la puerta.${S.flags.vivian ? `
        @benny ^p¿Y su mujer? ^iPerdone, señora. Creía que se había quedado usted con él.
        @vivian ^kYo también creía que me iba a quedar con él.` : ''}
        @rox ^eBenny, deja que te pregunten.
        @bell ^tVera, ¿te importa que me lleve a Clara un rato a la cocina? ^nSe le ha quedado el café frío.
        @gus ^nDámelo.
        ~ Le cogió la taza al capitán y fue él quien se sentó al lado de Clara.`); sfx('trueno', 1.3); await this.pausa(0.4); g.apagon = S.flags.apagon = 1; sfx('palanca'); await this.pausa(0.9); await this.habla('sunny', `${S.rel.eddie?.met ? `
        @eddie ^s¡No he sido yo!
        @vera ^nNadie le ha preguntado, Pym.
        @eddie ^i…Es la costumbre.
        @rox ^eEddie, devuélvemelo.
        ~ Se oyó una pulsera. Luego, un broche de pulsera al cerrarse.` : ''}
        ^s¡Ay! ¿Quién me ha pisado?
        @odile ^iYo. Perdona. No veo nada.
        @clara ^nEl cuadro de la luz está en el sótano. Hay una trampilla detrás de la escalera. ^tMi padre no dejaba bajar a nadie. Decía que se inundaba.
        ^nEso es una tuerca, que se afloja con la humedad. Iría yo. ^mPero es que a oscuras no, de verdad, a oscuras no puedo. Toma la llave inglesa.
        * tool inglesa
        ~ La cogí a tientas. Alguien me puso la mano en el hombro. «Cuidado con el segundo escalón, muchacho —me dijo el capitán—. Está suelto.»`);
    }); S.flags.bodega = 1; g.sala = 'hotel'; g.int.mete('hotel');
  }

  // ================= SIETE: la emisión =================
  async emision() {
    const g = this.g, P = g.player, S = g.S, W = g.G.world, q = (x, y, z) => this.sala('radio', x, y, z), en = (x, z, yaw, o) => { const p = q(x, 0, z); return { x: p[0], z: p[2], y: 80, yaw, esp: 'radio', ...o }; }, casa = (sala, id, sitio, o = {}) => { const p = g.int.punto(sala, sitio); return { [id]: { ...p, esp: sala, sin: 1, ...o } }; }; await this.rueda(async () => {
      g.musica = 'nada'; await g.ui.fade(true, '', 0.6); const c = q(-2.6, 0, -2.35); P.pos.set(c[0], 80, c[2]); P.yaw = 0; g.pposa = () => ({ sit: 1, look: [0, 0.05], arms: [-0.55, 0.05, -0.9, 0, -0.55, 0.05, -0.9, 0, 0.3, 0.3] }); this.pone({ sunny: en(3.6, -0.2, -2.2), benny: en(2.4, -0.75, PI, { sit: 1 }), vera: en(0.9, 0.9, -2.2) }); S.hour = 2.9; this.corta((t) => [...q(0.6 - t * 0.012, 1.85, 2.4), ...q(-0.6, 1.05, -1.4)]); await g.ui.fade(false, '', 1);
      await this.habla('sunny', `
        ^z¡Ya está! ^nOye, bonito, tú aguántame ahora diez minutos y mañana te cambio lo que quieras.
        @benny ^s¡Tengo señal en las dos agujas!
        @vera ^nGus acaba de llamar. Está frente a casa de Bell. ^pSe ve luz en la cocina.
        - ¿Y aquí?
        ~ Vera apagó la luz. Desde la mesa se veía el pueblo entero.${S.flags.faros ? '\n        ~ Al pie de la cuesta había dos faros encendidos. Parpadearon una vez. Era Eddie, preguntando si bajaba alguien. Vera les dio a la linterna, una vez también. «Dígale que no. Y que está mal aparcado.»' : ''}
        @vera ^nLas dos y cincuenta y seis. ^pYo le aviso.
        ~ Dejé preparada la segunda cinta. Ensayé el cambio una vez más, a oscuras.`); this.corta((t) => [...q(-1.3, 1.45, -0.35), ...q(-2.6, 1.15, -2.3)]); const v = await g.conversa(() => g.di('~', `
        ~ Se encendió la luz roja. Las tres en punto.
        ? «Buenas noches. Aquí, Radio Merrow.» | a
        ? «Perdonen el retraso.» | b`)); await this.voz([v === 'a' ? 'Me salió la voz de otro. Una voz tranquila. Sunny me levantó el pulgar.' : 'Vera se dio la vuelta para que no la viera reírse. Cuando volvió a mirarme ya no se reía.', '«El diecinueve de octubre de 1974, a las tres de la mañana, una mujer iba a contar algo desde esta mesa. No la dejaron. Es lo que van a oír ahora.»']); await gesto(g, 'Bajar la palanca', { s: 1.1 }); sfx('palanca', 0.6); await this.pausa(0.5); sfx('cinta'); await this.pausa(1);
      // la isla escuchando
      const plano = async (sala, act, cam, t) => { await g.ui.fade(true, '', 0.35); if (sala !== 'fuera') { g.int.mete(sala); this.pone(act); g.sala = sala; } else { g.int.mete(null); g.sala = null; this.pone(act); } P.oculto = 1; this.corta(cam); await g.ui.fade(false, '', 0.5); if (!t) return void (await this.pausa(3.2)); await this.voz(t); await this.pausa(0.5); }, sq = (s) => (x, y, z) => this.sala(s, x, y, z); audio.tema({ voz: 'vibra', g: 0.055 });
      const h = sq('hotel'), b = sq('bar'), k = sq('capilla'), bn = sq('clinica'); await plano('hotel', { ...casa('hotel', 'nell', 'mesa2', { look: [0, 0.2] }), ...casa('hotel', 'clara', 'recepcion') }, (t) => [...h(4.6 - t * 0.03, 1.9, 4.6), ...h(3.2, 1, 0)], ['«Me llamo Lena Marlowe. El once de octubre leí aquí un parte que decía “mar en calma”.»', 'Nell me contó que había bajado a calentar leche. Al oír «Tom Abbott» subió el volumen. A la mañana siguiente aún tenía la cazuela en remojo.']);
      await plano('bar', { ...casa('bar', 'rox', 'barra'), ...casa('bar', 'dorian', 'piano', { look: [0, 0.2] }) }, (t) => [...b(-1.2 + t * 0.03, 1.9, 4), ...b(-1.6, 1.1, -1.4)], ['«Danny Harrow, Eli Pike, Sam Pike y…»', 'Sunny, a mi lado, dijo «papá» un poco antes de que se oyera «Y Joseph Okafor».']);
      await plano('clinica', casa('clinica', 'iris', 'mesa', { look: [0, 0.15] }), (t) => [...bn(-0.8 + t * 0.02, 1.7, 1.6), ...bn(-2.8, 1, -2)], ['Paré la cinta y puse la otra. Se me había dado mejor a oscuras.', '«¿Se oye bien así, Ada? Es que no quiero que se oiga en el pasillo.»']);
      await plano('capilla', casa('capilla', 'odile', 'organo', { pose: { bow: 0.12 } }), (t) => [...k(-0.6, 1.9 + t * 0.03, 1.8), ...k(1.6, 1.4, -3.4)], ['«El parte me lo dio en mano August Bell, el capitán del ferry. Me pidió que quitara el aviso de temporal. Con aviso salían los guardacostas, y esa noche él tenía que meter un alijo por la bodega del hotel.»', '«Me dijo que avisaría a los del *Perpetua* en el muelle. Desde que se hundieron me trae un café todas las noches. Se sienta ahí y espera a que me lo termine.»']);
      audio.tema(null); g.musica = 'nada'; await plano('benny', {}, (t) => [...sq('benny')(-0.4 + t * 0.04, 1.8, 2), ...sq('benny')(0.4, 1.1, -1.6)], null); await plano('hotel', { ...casa('hotel', 'nell', 'mesa2', { look: [0, 0.35] }), ...casa('hotel', 'clara', 'recepcion', { look: [0, 0.3] }) }, (t) => [...h(-1.9 - t * 0.03, 1.55, 1.2), ...h(-4.8, 1.2, -2.2)], null);
      await plano('fuera', { bell: { x: 66.5, z: 118.6, yaw: 0, look: [0, 0.35], sin: 1 }, gus: { x: 70.6, z: 124.4, yaw: -2.5, sin: 1 } }, (t) => { const y = g.vec.list.bell.pos.y; return [63.6 + t * 0.03, y + 1.75, 122.6, 66.4, y + 1.3, 118.6]; }, ['Gus me contó que el capitán salió a la puerta en mangas de camisa. La radio se oía en todas las casas a la vez. Se quedó allí de pie, escuchando su nombre.', '«No hizo nada por irse —me dijo Gus—. Me vio debajo del árbol y me preguntó si tenía frío.»']);
      // las tres y siete
      await g.ui.fade(true, '', 0.6); audio.tema(null); P.oculto = 0; g.sala = 'radio'; g.int.mete('radio'); this.pone({ lena: null }); g.actores = {}; P.pos.set(c[0], 80, c[2]); this.corta((t) => [...q(-1.1 + t * 0.01, 1.55, 0.9), ...q(-2.5, 1.1, -1.9)]); await g.ui.fade(false, '', 0.8); this.niebla(1); await this.voz(['La segunda cinta se acabó a las tres y siete.', 'Vera se llevó a los otros dos a la ventana del pasillo. Yo me quedé a apagar los aparatos.', 'Al ir a cortar la emisión oí arrastrar una silla.']); sfx('sordo'); await g.conversa(() => g.di('lena', `
        ^nUn momento, por favor.
        ~ Lena Marlowe se había sentado a mi lado. Llevaba la rebeca mal abrochada. Le sobraba un ojal arriba, igual que a mí aquel verano.
        ^p¿Seguimos en antena?
        - Sí.
        ^aMenos mal. ^nA ver, acércame un poco eso.
        ~ Le acerqué el micrófono. Puso un dedo en la base para que no se moviera.
        ^nSon las tres y siete. Aquí, Radio Merrow. ^aPerdonen la interrupción. Hemos tenido un poco de niebla.
        * lamina lena
        ~ Miró el reloj. Me tapó el micrófono con la mano.
        ^p¿Tú crees que estará despierta?
        - Sí. Seguro.
        ^gY para la niña que no se duerme…
        ~ Apenas se movía la aguja.
        * gesto 2.2 Subir el volumen
        ^gClara, cariño. ^gBuenas noches.
        * calla 3`)); this.niebla(0); await this.pausa(0.8); await this.voz(['En la silla quedó la rebeca, doblada.', { lam: 'radio' }, 'Nell me dijo que Clara, en cuanto oyó su nombre, contestó «buenas noches». Se había sentado en el suelo detrás del mostrador y se quedó dormida allí, con la radio en el regazo.', 'Nell le echó su abrigo por encima.', { lam: '' }]); audio.tema({ voz: 'piano', g: 0.12 }); await g.ui.fade(true, '', 2); await g.ui.lee(['Cuando bajé había dieciséis ventanas encendidas. Las conté.', 'La gente había salido a las puertas, en bata. Nadie hablaba. Miraban todos hacia la casa del capitán.']); audio.tema(null);
    }); S.flags.emitido = 1; delete S.q.e3; g.sala = 'h306'; g.int.mete('h306'); const e = g.int.punto('h306', 'cama'); P.pos.set(e.x, 80, e.z); S.hour = 4; await g.duerme({ h: 8, st: 0.9 });
  }
  niebla(v) { this.g.niebla = v ? 0.5 : undefined; this.g.hora.k = v ? 0.8 : 0; }

  // ================= OCHO: el ferry =================
  async ferry() {
    const g = this.g, P = g.player, S = g.S; const { CAREOS } = await import('./careos.js'); let gana = false; await this.rueda(async () => {
      g.musica = 'nada'; const bl = g.vec.list.bell.pos.clone(); this.pone({ bell: { x: 20.8, z: 181, yaw: PI } }); P.pos.set(20.2, 2.35, 178); P.pos.y = g.G.col.ground(20.2, 178, 3.4, 1); P.yaw = 0.2; this.barco = { x: 26.4, y: 0, z: 178, ry: 0, v: 0 }; this.corta((t) => [17, 4, 175.4, 20.8, 3.7, 180.6]); await this.pausa(1);
      await this.habla('bell', `
        ~ Estaba en el pantalán a su hora, con la gorra puesta. Había barrido la cubierta.
        ^nBuenos días. ^aSube. Vera me deja hacer el viaje. En el otro lado me espera un coche.
        - Podía haberse ido anoche. Tiene un barco.
        ^pLo pensé. ^nPero hoy toca el pan.
        ~ Me tendió la mano para ayudarme a subir.`); 
      let km = 0; const en = new THREE.Vector3(); this.A.bell.x = 20.62; this.A.bell.z = 179.02; this.A.bell.yaw = PI + 0.38; P.yaw = 0.38; const dar = (l) => ({ T: en.clone().add(new THREE.Vector3(l * 0.012, 0, 0)), up: new THREE.Vector3(l, 0.15, 0), dir: new THREE.Vector3(Math.sin(0.38) * l, 0, Math.cos(0.38) * l), suelo: null }); en.set((P.pos.x + 20.62) / 2, P.pos.y + 1.08, (P.pos.z + 179.02) / 2);
      this.A.bell.pose = { bow: 0.12, mano: () => ({ pR: dar(-1) }) }; g.pposa = () => (km > 0.03 ? { mano: () => { const d = dar(1); d.T.lerp(new THREE.Vector3(P.pos.x - 0.2, P.pos.y + 0.85, P.pos.z + 0.1), 1 - km); return { pR: d }; } } : { look: [0, 0.2] }); g.camara.corta(); this.corta((t) => [22.15 - t * 0.02, P.pos.y + 1.55, 179.5, 20.4, P.pos.y + 1.12, 178.5]); await this.pausa(1.2);
      const mano = await gesto(g, 'Coger la mano', { s: 1, deja: 7, al: (k) => { km = k; } }); if (!mano) await this.pausa(1.5); S.flags.mano = mano ? 1 : 0; await this.habla('bell', mano ? '~ La cogí, y todavía no sé por qué. Tiró de mí con cuidado, como de un niño.' : '~ No la cogí. Subí agarrado a la barandilla.\n~ Él la tuvo tendida un poco más. Luego se miró la palma, como si se le hubiera olvidado para qué era.'); await g.ui.fade(true, '', 0.8); sfx('horn'); Object.assign(this.barco, { z: 210, dz: 1, v: 5, ry: 0, leo: [0.55, 1.65, 12.2], leoY: -1.2 }); this.pone({ bell: { lx: -0.7, lz: 12.2, ly: 1.2 } }); S.hour = 9; g.pposa = () => ({}); this.corta((t) => { const p = this.bor(0.4, 3.25, 15.4), r = this.bor(-0.1, 2.95, 12); return [...p, ...r]; }); await g.ui.fade(false, '', 0.8); g.talking = 'bell'; gana = await g.conversa(() => g.trama.careo(CAREOS.bell), 'bell'); if (!gana) { await g.ui.fade(true, '', 0.8); return; }
      const v = await this.habla('bell', `
        ~ Apartó una silla del timón para que pudiera sentarme.
        ^pCuando te llamé aquella vez… ^kHubo un rato que no sabía si te habías ido. Se te oía llorar muy lejos.
        - Había dejado el teléfono en el suelo.
        ^nYa me pareció oír el golpe.
        ? «Va a contarlo usted. Todo, y con los nombres.» | contar
        ? «No tengo nada más que decirle.» | callar
        ? «Aquella noche usted no me colgó.» | quedar`); S.flags.final = v; if (v === 'contar') await this.habla('bell', '^k…Tom Abbott. Danny Harrow. Eli y Sam Pike. Joseph Okafor.\n~ Se los sabía. Los fue repitiendo en voz baja hasta que se vio la costa.\n^kLena. Victor.\n~ Ahí se paró. Tuvo que agarrarse al timón.\n^wY Ada Marsh. Que tenía billete para el lunes.'); else if (v === 'callar') await this.habla('bell', '~ Asintió. Al rato me trajo un café, lo dejó a mi lado en la barandilla y se volvió al timón.\n~ No me lo bebí. Cuando llegamos seguía allí, lleno. Fue él quien lo recogió.'); else await this.habla('bell', '~ Me quedé en el puente. Al rato me pidió que le sujetara el timón. Se quitó las gafas y se pasó la manga por los ojos.\n^kYa está. Gracias, hijo.\n- Leo.\n^nPerdona. ^kLeo.');
      this.corta((t) => { const p = this.bor(-9 - t * 0.4, 4.6 + t * 0.1, 22), r = this.bor(0, 3, 6); return [...p, ...r]; }); await this.voz(['En el puerto había un coche gris y dos hombres esperando. El capitán bajó el último.', 'Al llegar abajo se volvió con el brazo tendido. Era la costumbre. Miraba si quedaba alguien a quien ayudar.']); g.musica = 'nada'; await this.pausa(3); await this.voz(['Sólo quedaba yo, y no bajé. Luego se subió al coche.']); await g.ui.fade(true, '', 1.5); await g.ui.lee(['Volví en el mismo barco. Lo llevaba Sunny, que no había llevado un ferry en su vida y se lo iba explicando a sí misma en voz alta.']);
    }); this.barco = null; S.sala = null; g.sala = null; g.int.mete(null); P.pos.set(20, 2.35, 176); P.pos.y = g.G.col.ground(20, 176, 3.4, 1); P.yaw = P.md = PI; g.cam.yaw = 0; S.hour = Math.max(S.hour, gana ? 16.8 : 11); g.camara.corta(); if (gana) { S.flags.sinbell = 1; g.trama.principal && 0; } g.vec.reset(); await g.ui.fade(false, '', 1); if (!gana) return false;
  }
  async epilogo() {
    const g = this.g, S = g.S, W = innerWidth; const L = textoEpilogo(S); await this.rueda(async () => {
      g.musica = 'nada'; await g.ui.fade(true, '', 0.4); g.sala = null; g.int.mete(null); g.player.oculto = 1; S.hour = 17.4; audio.tema({ voz: 'piano', g: 0.12 }); const V = [viaje([-10, 9, 178], [6, 11, 172], [22, 6, 120], [24, 8, 110], 26), viaje([22, 4.4, 134], [15, 4.6, 131], [6, 4, 120], [2, 4.4, 108], 24), viaje([-34, 26, 66], [-28, 24, 60], [-14, 20, 50], [6, 22, 44], 24), viaje([120, 14, 40], [112, 18, 46], [148, 12, 14], [146, 14, 14], 26)]; let i = 0; for (const p of L) { this.corta(V[i++ % V.length]); await g.ui.fade(false, '', 1.2); await this.voz(p); await g.ui.fade(true, '', 1.2); }
      audio.tema(null); g.cred = 1; audio.deCero(); await this.creditos(); g.cred = 0; g.player.oculto = 0;
    }); g.sala = 'h306'; g.int.mete('h306'); const e = g.int.punto('h306', 'cama'); g.player.pos.set(e.x, 80, e.z); S.hour = 7; await this.unTono(); S.hour = 8; S.flags.fin = 1; g.camara.corta(); g.mode = 'play'; await g.ui.fade(false, '', 1); await g.piensa('~ Por la mañana la isla seguía allí. Había un grifo que goteaba en el segundo piso y gente a la que todavía no conocía bien.\n~ En algún momento de aquellas semanas había dejado de contar los días. Bajé a desayunar.');
  }
  async unTono() { // lo último: un tono y colgar quiere decir que uno está bien
    const g = this.g, P = g.player, q = (x, y, z) => this.sala('h306', x, y, z), dom = fecha(g.S.day).s === 'domingo'; await this.rueda(async () => {
      g.musica = 'nada'; const c = q(-1.35, 0, -1.3); P.pos.set(c[0], 80, c[2]); P.yaw = PI / 2; g.pposa = () => this.alborde(); this.mir = 0; this.corta((t) => [...q(1.9 - t * 0.02, 1.6, 1.7), ...q(-1.9, 0.85, -1.9)]); await g.ui.fade(false, '', 2); await this.pausa(2); sfx('tel', 0.7); this.mir = -0.7; await this.pausa(4.2); await this.voz(['Me quedé esperando el segundo tono. No hubo.', 'Los domingos, a las siete, mi madre llamaba a casa de la abuela, dejaba sonar el teléfono una vez y colgaba. Quería decir que estaba bien. Así se ahorraban la conferencia.', dom ? 'Era domingo. Eran las siete.' : 'Eran las siete. No era domingo, pero nunca se le dieron bien los calendarios.']); await this.pausa(0.8); await gesto(g, 'Marcar el número de la abuela'); for (let i = 0; i < 5; i++) { sfx('tic', 0.3); await this.pausa(0.45); } await this.pausa(0.7); sfx('tel', 0.14); await this.pausa(1.5); await gesto(g, 'Colgar'); sfx('clac', 0.5); await this.pausa(3); this.mir = 0; await g.ui.fade(true, '', 1.6);
    });
  }
  creditos() { return new Promise((r) => { const g = this.g, d = document.createElement('div'); d.className = 'cred3'; d.innerHTML = `<div>${CREDITOS}</div>`; g.ui.layer.append(d); let f = 0; const k = (x) => (['ok', 'esc'].includes(x) && fin(), true), fin = () => { if (f) return; f = 1; g.ui.pop(k); d.classList.add('out'); setTimeout(() => { d.remove(); r(); }, 600); }; g.ui.push(k); d.onclick = fin; setTimeout(fin, g.auto ? 10 : 46000); }); }

  // ================= noches que no se cuentan =================
  // quedar con alguien: fundido, cada uno en su sitio, una cámara tranquila y lo que se diga
  // o: {sala, leo:{x,z,y,yaw,sit,pose}, con:{id:{x,z,y,yaw,sit,…}}, cam:[[x,y,z],[x,y,z],deriva], mus, hora}
  async cita(o, f, ropa) {
    const g = this.g, P = g.player, S = g.S, c0 = g.sala, xy = (e) => (o.sala ? this.sala(o.sala, e.x, e.y || 0, e.z) : [e.x, (e.y || 0) + (e.abs ? 0 : g.G.col.ground(e.x, e.z, 60, 60)), e.z]); await this.rueda(async () => {
      await g.ui.fade(true, '', 0.7); ropa?.antes(); if (o.hora != null) S.hour = o.hora; if (o.sala !== undefined && o.sala !== c0) { g.sala = o.sala; g.int.mete(o.sala); } const L = xy(o.leo); P.pos.set(...L); P.yaw = P.p.yaw = o.leo.yaw || 0; g.pposa = () => ({ sit: o.leo.sit, ...(o.leo.pose || {}) }); const A = {}; for (const id in o.con) { const e = o.con[id], q = xy(e); A[id] = { ...e, x: q[0], y: q[1], z: q[2], yaw: e.yaw || 0 }; } this.pone(A); g.musica = o.mus || 'tristeza'; const [a, b, d = 0.02] = o.cam, base = o.sala ? null : L[1]; this.corta((t) => { const u = t * d, p = [a[0] + u, a[1], a[2] - u * 0.6]; return o.sala ? [...this.sala(o.sala, ...p), ...this.sala(o.sala, ...b)] : [p[0], base + p[1], p[2], b[0], base + b[1], b[2]]; }); await g.ui.fade(false, '', 0.9); await this.pausa(0.6); await f(this.A); g.ui.cierra(); await g.ui.fade(true, '', 0.7); ropa?.luego(); });
    const F = o.fin; if (F) { g.sala = F.sala || null; g.int.mete(g.sala); const q = F.sala ? this.sala(F.sala, F.x, 0, F.z) : [F.x, g.G.col.ground(F.x, F.z, 60, 60), F.z]; P.pos.set(...q); } g.camara.corta(); await g.ui.fade(false, '', 0.7);
  }
  async noche(id, antes, despues, o = {}) { // la cámara se va a la ventana; lo demás es suyo
    const g = this.g, S = g.S, P = g.player; await this.rueda(async () => { g.musica = 'tristeza'; await g.ui.fade(true, '', 1.4); g.musica = 'nada'; await g.ui.lee(antes); sfx('clac'); await g.ui.lee(['…']); await g.ui.lee(despues); }); S.flags['amor_' + id] = S.day; const casa = o.sala || 'h306'; g.sala = casa; g.int.mete(casa); const e = g.int.punto(casa, o.sitio || (casa === 'h306' ? 'cama' : 'centro')); P.pos.set(e.x, e.y, e.z); P.yaw = P.md = e.yaw; await g.duerme({ h: o.h || 8.4, st: 1.05 }); const otras = AMORES.filter((k) => k !== id && S.flags['amor_' + k]); if (otras.length && !S.flags.dosvidas) { S.flags.dosvidas = S.day; await g.piensa(`~ Me vestí despacio. Pensé en ${NPCS[otras[0]].c}, que a esa hora estaría abriendo la ventana, y en lo que iba a decirle si me preguntaba dónde había estado.\n~ No se me ocurrió nada. Lo que más me preocupó es que no me sentía todo lo mal que debería.`); }
  }
}
