// Escenas filmadas: planos, movimientos de actores y los momentos grandes de la historia.
import * as THREE from '../vendor/three.module.min.js';
import { Mesher } from './mesher.js';
import { fijo, viaje } from './camara.js';
import { AMORES, NPCS, NIV, ITEMS } from './data.js';
import { HM } from './minutos.js';
import * as audio from './audio.js';
import { clamp, lerp, dampAng } from './util.js';
import { CREDITOS, epilogo as textoEpilogo } from './final.js';
import { ESCENA, cuchara, bocado } from './entradas.js';
import { SOPAS, TRAGOS, PLATOS } from './charla.js';

const sfx = audio.sfx, PI = Math.PI;
const CODOS = { arms: [-0.72, -0.12, -1.0, 0, -0.72, -0.12, -1.0, 0, 0.5, 0.5], bow: 0.12 }, LEE = { arms: [-0.62, 0.12, -1.35, 0, -0.62, 0.12, -1.35, 0, 0.5, 0.5], look: [0, 0.38] };
export class Cine {
  constructor(g) {
    this.g = g; this.esp = []; this.A = {}; this.barco = null; const m = new Mesher(); m.jitter = 0; m.box(0.17, 0.004, 0.23, '#efe4c8', 0, 0, 0.06, { j: 0 }); for (let i = 0; i < 6; i++) m.box(0.12, 0.006, 0.008, '#6b5a48', -0.01, 0, -0.02 + i * 0.028, { j: 0 }); this.papel = m.build(g.G.mats); this.papel.visible = false; g.player.p.handR.add(this.papel); this.papel.rotation.set(-0.5, 0, 0.2); this.atrezo();
  }
  // cosas de mesa y de mano: el plato con su cuchara, el vaso con su trapo y el haz de la linterna
  atrezo() {
    const g = this.g, P = g.player.p, hz = (f) => { const m = new Mesher(20); m.jitter = 0; f(m); return m.build(g.G.mats); }, pon = (o) => { o.visible = false; g.scene.add(o); return o; };
    this.bol = pon(hz((m) => { m.tube(0.17, 0.12, 0.014, '#d9d2c0', 0, 0, 0, { n: 18 }); m.tube(0.128, 0.07, 0.062, '#efe9d8', 0, 0.012, 0, { n: 18 }); m.tube(0.132, 0.132, 0.008, '#a93d2e', 0, 0.066, 0, { n: 18 }); m.tube(0.114, 0.114, 0.006, '#c98a35', 0, 0.071, 0, { n: 16 }); for (let i = 0; i < 5; i++) m.box(0.022, 0.012, 0.022, ['#e2b25a', '#7a8a4a', '#d9793a'][i % 3], Math.cos(i * 2.1) * 0.06, 0.074, Math.sin(i * 2.1) * 0.06, { r: [0, i, 0], j: 0 }); }));
    const llano = (m) => { m.tube(0.16, 0.11, 0.018, '#efe9d8', 0, 0, 0, { n: 20 }); m.tube(0.125, 0.125, 0.004, '#dcd5c2', 0, 0.018, 0, { n: 20 }); }, pan = (m, y = 0) => { m.tube(0.062, 0.058, 0.024, '#c98a4a', 0, y, 0, { n: 14 }); m.tube(0.068, 0.068, 0.012, '#6f8f45', 0, y + 0.022, 0, { n: 9 }); m.tube(0.063, 0.063, 0.022, '#5a3422', 0, y + 0.032, 0, { n: 14 }); m.box(0.1, 0.005, 0.1, '#e8b545', 0, y + 0.053, 0, { r: [0, 0.5, 0], j: 0 }); m.sph(0.064, '#d2954f', 0, y + 0.06, 0, { n: 14, s: [1, 0.62, 1] }); };
    const P1 = { vacio: llano, hamburguesa: (m) => { llano(m); pan(m, 0.02); for (let i = 0; i < 9; i++) m.box(0.012, 0.012, 0.06, '#e2b25a', 0.09 + (i % 3) * 0.012, 0.024 + ((i / 3) | 0) * 0.012, -0.03 + (i % 4) * 0.02, { r: [0, i * 1.3, 0], j: 0 }); }, tarta: (m) => { llano(m); for (let i = 0; i < 5; i++) { const w = 0.13 * (1 - i / 5.4); m.box(w, 0.045, 0.034, '#d0762b', 0, 0.026, 0.06 - i * 0.033, { j: 0 }); m.box(w + 0.006, 0.01, 0.034, '#b98248', 0, 0.018, 0.06 - i * 0.033, { j: 0 }); } m.box(0.14, 0.06, 0.02, '#b98248', 0, 0.018, 0.083, { j: 0 }); m.sph(0.026, '#f4ecd9', 0, 0.08, 0.02, { n: 8, s: [1, 0.7, 1] }); }, asado: (m) => { llano(m); m.sph(0.05, '#a9764a', 0, 0.034, 0, { n: 10, s: [2, 0.5, 0.85] }); m.box(0.05, 0.012, 0.075, '#8a5a34', -0.108, 0.03, 0, { r: [0, 0.78, 0], j: 0 }); for (let i = 0; i < 4; i++) m.box(0.008, 0.006, 0.06, '#5a3422', -0.04 + i * 0.028, 0.056, 0, { r: [0, 0.4, 0], j: 0 }); m.sph(0.026, '#e8cf52', 0.05, 0.03, 0.075, { n: 8, s: [1, 0.6, 1] }); }, revuelto: (m) => { llano(m); for (let i = 0; i < 12; i++) m.sph(0.024, ['#e8c25a', '#a9764a', '#f0d886'][i % 3], Math.cos(i * 2.4) * 0.018 * Math.sqrt(i) * 1.3, 0.032, Math.sin(i * 2.4) * 0.018 * Math.sqrt(i) * 1.3, { n: 7, s: [1.1, 0.7, 1] }); } };
    this.platos = { bol: this.bol }; for (const k in P1) this.platos[k] = pon(hz(P1[k])); this.pan = hz((m) => pan(m)); this.pan.visible = false; P.handR.add(this.pan); this.pan.position.set(0.055, -0.03, 0.06); this.pan.rotation.set(0.9, 0, 0.2);
    const cub = (m) => { m.box(0.012, 0.006, 0.13, '#b9bcbb', 0, 0, 0, { j: 0 }); m.sph(0.022, '#c9cccb', 0, 0.002, 0.08, { n: 8, s: [0.8, 0.35, 1.25] }); };
    this.cub = pon(hz((m) => { m.box(0.13, 0.004, 0.2, '#efe6cf', 0, 0, 0, { j: 0 }); m.at(0, 0.008, 0, 0, cub); })); this.cuch = hz(cub); this.cuch.visible = false; P.handR.add(this.cuch); this.cuch.rotation.set(0.5, 0.2, 0); this.cuch.position.set(0, -0.01, 0.05);
    this.copa = hz((m) => { m.tube(0.036, 0.03, 0.1, '#b9ccc8', 0, -0.05, 0, { n: 12 }); }); this.copa.visible = false; P.hand.add(this.copa); this.trapo = hz((m) => { m.box(0.13, 0.02, 0.15, '#e6dabb', 0, 0, 0.02, { r: [0.3, 0.2, 0.1], j: 0 }); m.box(0.03, 0.022, 0.15, '#a93d2e', 0.03, 0.001, 0.02, { r: [0.3, 0.2, 0.1], j: 0 }); }); this.trapo.visible = false; P.handR.add(this.trapo);
    const B = (o) => new THREE.MeshBasicMaterial({ color: '#ffe2a0', transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }); this.rayo = new THREE.Group(); const k = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.42, 1, 20, 1, true), B(0.12)); k.position.y = -0.5; const l = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.24, 1, 20, 1, true), B(0.13)); l.position.y = -0.5; this.rayo.add(k, l); this.rayo.visible = false; g.scene.add(this.rayo); this.foco = new THREE.Mesh(new THREE.CircleGeometry(0.5, 24), B(0.3)); this.foco.visible = false; g.scene.add(this.foco);
  }
  plato(on, x, y, z, k = 'bol', yaw = PI / 2) { for (const q in this.platos) this.platos[q].visible = !!on && q === k; this.cub.visible = !!on; if (on) { const s = Math.sin(yaw), c = Math.cos(yaw), o = this.platos[k]; o.position.set(x, y, z); o.rotation.y = yaw + (k === 'bol' ? 0 : PI); this.cub.position.set(x - 0.06 * s - 0.24 * c, y + 0.002, z - 0.06 * c + 0.24 * s); this.cub.rotation.y = yaw; } else { this.humo = null; this.pan.visible = false; } }
  enmano(on) { this.cuch.visible = !!on; } vaso(on) { this.copa.visible = this.trapo.visible = !!on; }
  haz(on) { this.luzon = on; this.rayo.visible = this.foco.visible = !!on; }
  recoge() { this.plato(0); this.enmano(0); this.vaso(0); this.haz(0); this.cada = null; const g = this.g; g.apodo = null; document.body.classList.remove('sil'); document.querySelectorAll('.rot').forEach((e) => e.classList.add('out')); }
  // ---------- utillaje ----------
  pausa(s) { return this.g.auto ? Promise.resolve() : new Promise((r) => this.esp.push({ t: s, r })); }
  update(dt) {
    const g = this.g; this.cada?.(dt); if (this.humo && g.amb && (this.hu = (this.hu || 0) - dt) < 0) { this.hu = 0.32; g.amb.puff(...this.humo, 1, '#8d8578', { v: 0.05, up: 0.5, g: -0.12, l: 1.5, s: 0.13, a: 0.3 }); } if (this.luzon) { const h = g.player.p.handR.getWorldPosition(new THREE.Vector3()), o = new THREE.Vector3(...this.sala('hotel', -7.38, 1.0, -2.85)), d = o.clone().sub(h), L = d.length(); this.rayo.position.copy(h); this.rayo.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), d.normalize()); this.rayo.scale.set(1, L, 1); this.foco.position.copy(o); this.foco.position.x += 0.04; this.foco.rotation.y = PI / 2; }
    for (const e of this.esp) if ((e.t -= dt) <= 0) e.r(); this.esp = this.esp.filter((e) => e.t > 0); const b = this.barco;
    if (b) { if (b.v) { b.z += (b.dz || -1) * (b.tope ? Math.min(b.v, Math.max(0.12, (b.z - b.tope) * 0.075)) : b.v) * dt; if (b.fin != null && b.z <= b.fin) { b.z = b.fin; b.v = 0; b.llega?.(); } } if (b.leo) { const p = this.bor(...b.leo), P = g.player; P.pos.set(p[0], p[1], p[2]); P.yaw = P.p.yaw = b.ry + (b.leoY ?? 0); } }
    for (const id in this.A) { const a = this.A[id]; if (a.lx != null && b) { const p = this.bor(a.lx, 1.65, a.lz); a.x = p[0]; a.y = p[1]; a.z = p[2]; a.yaw = b.ry + a.ly; } if (a.go) { const [x, z, v, r] = a.go, dx = x - (a.lx ?? a.x), dz = z - (a.lz ?? a.z), d = Math.hypot(dx, dz); if (d < v * dt * 1.5) { a.go = null; a.v = 0; r(); } else { a.v = v; const k = (v * dt) / d; if (a.lx != null) { a.lx += dx * k; a.lz += dz * k; a.ly = dampAng(a.ly, Math.atan2(dx, dz), 8, dt); } else { a.x += dx * k; a.z += dz * k; a.yaw = dampAng(a.yaw ?? 0, Math.atan2(dx, dz), 8, dt); } } } if (a.gira != null && !a.go) { if (a.lx != null) a.ly = dampAng(a.ly, a.gira, 5, dt); else a.yaw = dampAng(a.yaw ?? 0, a.gira, 5, dt); } }
    const w = this.anda; if (w) { const P = g.player, dx = w.x - P.pos.x, dz = w.z - P.pos.z, d = Math.hypot(dx, dz); if (d < w.v * dt * 1.5) { this.anda = null; P.speed = 0; w.r(); } else { P.speed = w.v; P.pos.x += (dx / d) * w.v * dt; P.pos.z += (dz / d) * w.v * dt; P.yaw = dampAng(P.yaw, Math.atan2(dx, dz), 8, dt); const y = g.G.col.ground(P.pos.x, P.pos.z, P.pos.y + 0.4, 0.4); P.pos.y = lerp(P.pos.y, y, 0.4); } }
  }
  bor(x, y, z) { const b = this.barco, s = Math.sin(b.ry), c = Math.cos(b.ry); return [b.x + x * c + z * s, b.y + y, b.z - x * s + z * c]; } // de la cubierta al mundo
  sala(id, x, y, z) { const s = this.g.int.S[id]; return [s.cx + x, 80 + y, s.cz + z]; }
  pone(o) { this.A = {}; for (const id in o) this.A[id] = { ...o[id] }; const L = (this.g.actores = {}); for (const id in this.A) L[id] = () => this.A[id]; return this.A; }
  enSala(id, e) { const p = this.sala(id, e.x, e.y || 0, e.z); return { x: p[0], y: p[1], z: p[2], yaw: e.yaw || 0, esp: id }; }
  va(id, x, z, v = 1.5) { const a = this.A[id]; if (this.g.auto) { if (a.lx != null) { a.lx = x; a.lz = z; } else { a.x = x; a.z = z; } return Promise.resolve(); } return new Promise((r) => (a.go = [x, z, v, r])); }
  leo(x, z, v = 1.6) { const P = this.g.player; if (this.g.auto) { P.pos.x = x; P.pos.z = z; P.pos.y = this.g.G.col.ground(x, z, P.pos.y + 1, 1); return Promise.resolve(); } return new Promise((r) => (this.anda = { x, z, v, r })); }
  corta(f) { this.g.cut = f; if (this.g.ui.negro) this.g.camara.corta(); } // a oscuras no hay barrido: se abre ya encuadrado
  async rueda(f, o = {}) { // envuelve una escena: bandas de cine, sin marcador, y todo en su sitio al acabar
    const g = this.g; g.ui.cierra(true); g.juegos.apear(true); g.mode = 'cut'; document.body.classList.add('cine'); g.ui.bandas(true); try { return await f(); } finally { document.body.classList.remove('cine'); g.ui.bandas(false); g.cut = null; g.pposa = null; g.musica = null; if (!o.quedan) { g.actores = null; this.A = {}; } this.anda = null; this.papel.visible = false; this.recoge(); if (g.mode === 'cut') g.mode = 'play'; g.vec.reset(); g.camara.corta(); g.player.speed = 0; }
  }
  // entradas de los personajes (entradas.js) y comidas
  entra(id) { return ESCENA[id](this, this.g); }
  libreEn(S) { const g = this.g, L = Object.values(g.vec.list).filter((n) => n.esp === g.sala && !n.home); return S.find(([k]) => { const p = g.int.punto(g.sala, k); return !L.some((n) => Math.hypot(n.pos.x - p.x, n.pos.z - p.z) < 0.7 || (n.D && Math.hypot(n.D.x - p.x, n.D.z - p.z) < 0.7)); }) || S[0]; }
  async sopa() { // la sopa de cada día: se sienta uno, y llega
    const g = this.g, P = g.player, S = g.S, [k, mx, mz] = this.libreEn([['mesa1', 5.3, -0.8], ['mesa2', 7.1, 1], ['mesa3', 7.7, 1], ['mesa1b', 5.9, -0.8]]), s = g.int.punto('hotel', k), q = (x, y, z) => this.sala('hotel', x, y, z), n = g.vec.list.nell, esta = n.esp === 'hotel' && /ventanilla/.test(n.k || ''), sg = Math.cos(s.yaw - PI / 2) > 0 ? 1 : -1;
    await this.rueda(async () => {
      await g.ui.fade(true, '', 0.35); P.pos.set(s.x, 80, s.z); P.yaw = P.p.yaw = s.yaw; const est = { sit: 1, arms: [-0.55, -0.1, -0.95, 0, -0.55, -0.1, -0.95, 0, 0.4, 0.4], look: [0, 0.1] }; g.pposa = () => est; if (esta) { const A = this.pone({ nell: { ...this.enSala('hotel', { x: mx + 0.25, z: mz - 0.82, yaw: -0.3 }), pose: { bow: 0.5, carry: 1 } } }); g.actores.resto = 1; setTimeout(() => { A.nell.pose = null; }, 900); } this.plato(1, ...q(mx, 0.79, mz)); this.humo = q(mx, 0.88, mz); const x0 = mx + sg * 0.55; this.corta((t) => [...q(x0 + t * 0.012, 1.4, mz + 1.35), ...q(mx - sg * 0.2, 0.94, mz - 0.1)]); await g.ui.fade(false, '', 0.35); sfx('plato'); await this.pausa(0.7);
      const L = esta ? SOPAS.nell : SOPAS.sola; await this.voz([L[(S.day * 3 + (S.flags.nsopa = (S.flags.nsopa || 0) + 1)) % L.length]]); this.cub.visible = false; this.enmano(1); this.tc = 0; g.pposa = () => cuchara((this.tc += g.dtf)); const st = P.st; for (let i = 0; i < 3; i++) { await this.pausa(0.95); sfx('sorbo'); await this.pausa(1.35); P.st = Math.min(g.maxSt(), st + 12 * (i + 1)); } P.st = Math.min(g.maxSt(), st + 36); await g.ui.fade(true, '', 0.4); g.avanza(0.4);
    }); P.pos.set(s.x + Math.sin(s.yaw + PI) * 0.1, 80, s.z + 0.75); P.yaw = P.md = 0; g.camara.corta(); await g.ui.fade(false, '', 0.4);
  }
  // comer sentado: en la barra de Benny, o en la mesa de Ada lo que sale de su libreta
  async come(k) {
    const g = this.g, P = g.player, S = g.S, it = ITEMS[k], cab = g.sala === 'cabana', id = g.sala, manos = k === 'hamburguesa', bol = /guiso|compota/.test(k), q = (x, y, z) => this.sala(id, x, y, z), o = g.int.S[id]; let s, x, B = null, ay = 0;
    if (cab) s = g.int.punto(id, 'mesab'); else { s = g.int.punto(id, this.libreEn([['tab2'], ['tab3'], ['tab1'], ['tab4']])?.[0] || 'tab2'); ay = 1; } x = s.x - o.cx; const n = g.vec.list.benny, esta = !cab && n.esp === 'benny' && !n.home, L = PLATOS[k], C = cab ? (t) => [...q(2.35 - t * 0.012, 1.42, 1.3), ...q(1.62, 0.95, -0.24)] : (t) => [...q(x + 1.6 - t * 0.015, 1.62, 0.75), ...q(x - 0.12, 1.2, -0.72)];
    await this.rueda(async () => {
      await g.ui.fade(true, '', 0.35); P.pos.set(s.x, 80, s.z); P.yaw = P.p.yaw = s.yaw; const est = { sit: 1, arms: [-0.55, -0.1, -0.95, 0, -0.55, -0.1, -0.95, 0, 0.4, 0.4], look: [0, 0.1] }; g.pposa = () => est; if (esta) { B = this.pone({ benny: { ...this.enSala(id, { x: x - 0.1, z: -1.9, yaw: 0 }), pose: { bow: 0.4, carry: 1 } } }).benny; setTimeout(() => { B.pose = { look: [0, 0.1] }; }, 900); } else g.actores = {}; g.actores.resto = 1;
      const px = cab ? x + 0.36 : x, pz = cab ? -0.2 : -0.8, py = ay ? 1.075 : 0.765; this.plato(1, ...q(px, py, pz), bol ? 'bol' : k, s.yaw); if (k !== 'tarta') this.humo = q(px, py + 0.09, pz); this.corta(C); await g.ui.fade(false, '', 0.35); sfx('plato'); await this.pausa(0.7); if (L) await this.voz([L[(S.day + (S.flags.nplato = (S.flags.nplato || 0) + 1)) % L.length]]);
      this.tc = 0; if (manos) { this.platos[k].visible = false; this.plato(1, ...q(px, py, pz), 'vacio', s.yaw); this.pan.visible = true; g.pposa = () => bocado((this.tc += g.dtf)); } else { this.cub.visible = false; this.enmano(1); g.pposa = () => cuchara((this.tc += g.dtf)); }
      const st = P.st, d = Math.min(g.maxSt(), st + it.st) - st; for (let i = 0; i < 3; i++) { await this.pausa(0.95); sfx(bol ? 'sorbo' : 'eat'); await this.pausa(1.35); P.st = st + (d * (i + 1)) / 3; } await g.ui.fade(true, '', 0.4); g.avanza(0.3);
    }); P.st = Math.min(g.maxSt(), P.st); if (cab) { P.pos.set(s.x - 0.1, 80, s.z + 0.85); P.yaw = P.md = 0; } else { P.pos.set(s.x + 0.1, 80, s.z + 0.75); P.yaw = P.md = 0; } g.camara.corta(); await g.ui.fade(false, '', 0.4); g.sync(); g.save();
  }
  async trago(v) { // en la barra, sentado, y despacio
    const g = this.g, P = g.player, S = g.S, [k] = this.libreEn([['tab4'], ['tab5'], ['tab3'], ['tab2'], ['tab1']]), s = g.int.punto('bar', k), o = this.g.int.S.bar, x = s.x - o.cx; await this.rueda(async () => {
      await g.ui.fade(true, '', 0.3); P.pos.set(s.x, 80, s.z); P.yaw = P.p.yaw = s.yaw; let u = 0; this.copa.visible = true; const codo = [-0.85, -0.12, -0.95, 0.2]; g.pposa = () => { u += g.dtf; const b = Math.max(0, Math.sin(((u % 3.4) / 3.4) * PI * 2 - 0.6)) ** 0.7; return { sit: 1, bow: 0.14 * (1 - b), look: [0, 0.12 - 0.3 * b], arms: [...codo, lerp(-0.85, -1.25, b), lerp(-0.1, -0.02, b), lerp(-0.9, -1.95, b), lerp(-0.1, -0.5, b), 0.5, 1.0] }; }; this.corta((t) => [...this.sala('bar', x + 1.75 - t * 0.02, 1.62, 0.5), ...this.sala('bar', x - 0.25, 1.16, -1.2)]); (g.actores = {}).resto = 1; await g.ui.fade(false, '', 0.35); sfx('plato'); await this.pausa(1.6); sfx('sorbo'); await this.pausa(0.8); const L = TRAGOS[v]; await this.voz([L[S.day % L.length]]); await this.pausa(0.4);
    }); g.sienta({ x: s.x, y: 80, z: s.z, yaw: s.yaw, tope: 0.7 });
  }
  habla(id, t) { const g = this.g; return g.conversa(() => g.di(id, t), id); }
  voz(t, o) { return this.g.ui.lee(t, { cine: 1, ...o }); }

  // ================= LA LLEGADA =================
  async llegada() {
    const g = this.g, P = g.player, S = g.S; await this.rueda(async () => {
      g.musica = 'nada'; S.hour = 16.9; this.barco = { x: 26.4, y: 0, z: 430, ry: PI, v: 7, tope: 262, leo: [0.35, 1.65, 12.55], leoY: 0 }; g.sala = null; g.int.mete(null); P.speed = 0; g.pposa = () => ({ ...LEE }); this.papel.visible = true; this.pone({ bell: { lx: -1.6, lz: 4.7, ly: 0, sin: 0 } }); this.A.bell.no = 1; if (g.ui.negro || true) await g.ui.fade(true, '', 0.1);
      await g.ui.lee(['Mi madre numeraba las cartas.', 'Me mandó ciento seis mientras yo crecía en otra parte. La ciento siete llegó hace once días. El matasellos es de octubre de 1974. Mi madre lleva muerta desde octubre de 1974.', 'Dicen que en Correos son lentos. No es verdad. Son concienzudos.']);
      // el ferry, de lejos
      const b = this.barco; this.corta((t) => { const u = t * 0.02; return [b.x - 34 + u * 6, 5.5, b.z - 24, b.x + 4, 3.4, b.z - 2]; }); await this.pausa(0.1); sfx('horn'); g.musica = 'dusk'; await g.ui.fade(false, '', 2.2); await this.pausa(1.6); g.ui.lugar('Las tres y siete', 'Lunes, 6 de octubre de 1986'); await this.pausa(2.6);
      await this.voz(['Me llamo Leo Marsh. Tengo treinta y tres años y escribo manuales de electrodomésticos. «No sumerja el aparato.» «Conserve este manual.» Es un trabajo sin sorpresas. Hasta hace once días, eso era lo bueno.']);
      // en la proa, leyendo
      this.corta((t) => { const p = this.bor(1.9 - t * 0.02, 3.15, 9.7), q = this.bor(0.3, 2.95, 14); return [...p, ...q]; }); await this.pausa(1.2);
      await this.voz(['*107.* «Leo: si estás leyendo esto, es que se me han pasado las ganas de contártelo en persona. Instrucciones.»', '«Uno. Coge el ferry de la tarde. Dos. Pide la 307. Tres. Di que no a la sopa; te la pondrán igual.»', '«Cuatro. A las tres y siete no contestes al teléfono. Cinco. Contesta.»']);
      // el capitán
      this.A.bell.no = 0; this.papel.visible = false; g.pposa = () => ({ ...CODOS }); this.corta((t) => { const p = this.bor(-2.7, 3.1, 14.9), q = this.bor(0.1, 2.75, 9.6); return [...p, ...q]; }); sfx('puerta'); const go = this.va('bell', -0.95, 12.1, 1.5); await this.pausa(1.3); await go; this.A.bell.gira = 0.35; await this.pausa(0.5);
      this.corta((t) => { const p = this.bor(-0.35 + t * 0.004, 3.2, 14.7), q = this.bor(-0.32, 3.05, 11.7); return [...p, ...q]; }); this.A.bell.gira = 1.15; b.leoY = -0.35;
      await this.habla('bell', `
        ^aÚltimo ferry del día, muchacho. Si se arrepiente, tiene hasta mañana a las ocho y media. Y mañana a las ocho y media, créame, ya le dará pereza.
        - ¿Siempre va tan vacío?
        ^rEn agosto traigo doscientas personas y un poni. ^nEn octubre traigo el correo, el pan y a los que vienen por algo. ¿Usted es del correo?
        ? Vengo a descansar | a
        ? Vengo por algo | b
        ? Vengo por una carta | c
        =a
        ^r¡A descansar! Aquí ya tenemos a uno que descansa. No para.
        =b
        ^aAsí me gusta. Los que dicen «por algo» se marean menos. Lo tengo comprobado.
        =c
        ^aEntonces sí que es del correo.
        ==
        ~ Tenía la barba blanca, los ojos claros y una de esas risas que te quitan el abrigo.
        August Bell. Capitán, taquillero, y por las noches, si hay viento, psicólogo. ^aCuarenta años llevando a esta gente de un lado a otro. No hay nadie ahí delante al que no haya ayudado yo a bajar.
        - Leo Marsh.
        ~ Siguió sonriendo. Pero con la mano izquierda buscó la barandilla, y el mar estaba liso.
        ^p…Marsh.
        - ¿Conoció a mi madre?
        ^tTodos la conocimos, hijo. ^nY todos la quisimos, que es lo que hay que decir y además es verdad. Lo de aquella noche fue una desgracia. Una niebla de las que no se ven dos veces.
        ^pCuarenta minutos, ni uno más. Y al irse faltaban dos mujeres.
        * dicho bell2
        - ¿Usted estaba?
        ^n¿Yo? No, qué va. Aquella noche yo estaba en el continente, durmiendo como un bendito. ^tMe enteré al traer el pan.
        * dicho bell1
        ~ Se quedó mirando la isla un rato. Yo también. Era del color de las cosas que se guardan en cajas.
        ^aTiene usted las manos heladas. Tome. Para el frío.
        ~ Era una petaca de plata con un ancla. Olía a ciruela.
        * give petaca
        ^rLo hago yo. En toda la isla no hay otro. Si no le gusta, tiene que decirlo muy bajito.
        ? Está bueno | a
        ? Quema | b
        =a
        ~ Lo dije muy alto.
        =b
        ^r¡Eso es que funciona!
        ==
        ^nUn consejo gratis: la gente de aquí es buena. Pero pregunte despacio. ^aEn octubre todo cansa el doble.
      `);
      // entrando en el puerto
      b.tope = null; b.z = 262; b.v = 9; b.fin = 178; this.A.bell.no = 1; g.pposa = () => ({ ...CODOS, look: [0.2, 0] }); b.leoY = 0; const lle = new Promise((r) => (b.llega = r)); this.corta((t) => [11 - t * 0.12, 4.4 + t * 0.06, 150 - t * 0.35, b.x - 1, 3.6, b.z - 6]); S.hour = 17.1; await this.pausa(0.8); sfx('horn');
      await this.voz(['La primera vez que vi esta isla tenía siete años y un cubo rojo. Dos semanas cada verano. Mi madre trabajaba en el hotel. Yo creía que el hotel era suyo.', 'Lo que recuerdo mejor es la despedida. Ella no agitaba la mano. La levantaba y la dejaba quieta, como quien para un taxi.']);
      if (!g.auto) await lle; b.v = 0; b.z = 178; await g.ui.fade(true, '', 0.6);
      // en el pantalán
      b.leo = null; P.pos.set(21.9, 2.35, 176); P.yaw = -PI / 2; P.pos.y = g.G.col.ground(21.5, 176, 3.4, 1); g.pposa = () => ({ speed: P.speed }); const V = this.pone({ vera: { x: 18.7, z: 147, yaw: 0.3, look: [0, 0] }, bell: { x: 21.9, z: 173.4, yaw: -0.6 } }); P.pos.x = 20.6; P.yaw = PI;
      this.corta(viaje([15.4, 4.5, 181.4], [16.6, 3.9, 173], [21.2, 3.2, 173.5], [20.2, 3.3, 158], 7)); await g.ui.fade(false, '', 0.8); V.bell.pose = { wave: 1 }; await this.pausa(0.9); V.bell.pose = null; const w = this.leo(20.1, 160, 1.7); await this.pausa(3.2);
      this.corta((t) => [17.3 + t * 0.03, 3.75, 144.6, 19.6, 3.35, 153]); await this.voz(['Bajé con una maleta y una máquina de escribir que no pensaba usar.', 'Al final del muelle había una mujer con gabardina. No esperaba a nadie. Se le notaba en que miraba a todos, y todos era yo.']); await w;
      this.corta((t) => [20.0 - t * 0.012, 3.95, 149.2, 18.35, 3.82, 146.7]); V.vera.gira = 0.25; await this.pausa(1.7); await this.voz(['Tenía una cerilla en la boca, sin encender. Me miró los zapatos. Tomó nota mentalmente. Creo que suspendí.']); await this.va('vera', 19.4, 139.6, 1.6);
      this.corta(viaje([20, 5.4, 164], [20, 7.5, 161], [20, 4.5, 140], [28, 9, 108], 6)); await this.pausa(2.4); await this.voz(['Detrás de los tejados se encendió un rótulo rojo. HOTEL. La o tardó un poco más que las otras.']); await this.pausa(0.8); await g.ui.fade(true, '', 0.5); this.barco = null;
    });
    P.pos.set(20, 2.35, 160); P.pos.y = g.G.col.ground(20, 160, 3.4, 1); P.yaw = P.md = PI; g.cam.yaw = 0; g.cam.pitch = 0.16; S.flags.llegada = 1; S.hour = 17.3; g.camara.corta(); g.mode = 'play'; await g.ui.fade(false, '', 0.9); S.rel.bell = { p: 2, e: 0 }; g.presenta('bell'); await g.trama.empieza('c1'); g.ui.toast(g.touch ? 'Moverse con el pulgar izquierdo, mirar arrastrando a la derecha' : 'Moverse con WASD o las flechas, mirar con el ratón, correr con Mayúsculas');
  }

  // ================= UNO: el teléfono de la 307 =================
  async primeraNoche() {
    const g = this.g, P = g.player, S = g.S, q = (x, y, z) => this.sala('h306', x, y, z); await this.rueda(async () => {
      g.musica = 'nada'; await g.ui.fade(true, '', 1); await g.ui.lee(['Me dormí vestido. No por cansancio: por educación. No conocía la cama.', 'A las tres y seis abrí los ojos. No me había despertado un ruido. Me había despertado que dejara de haberlo.']); if (S.hour >= 5) S.day++; S.hour = 3.1; const c = q(-1.35, 0, -1.3); P.pos.set(c[0], 80, c[2]); P.yaw = PI / 2; g.pposa = () => ({ sit: 1, look: [this.mir || 0, 0.1] }); this.corta((t) => [...q(1.9 - t * 0.02, 1.65, 1.9), ...q(-1.1, 0.95, -1.6)]); await g.ui.fade(false, '', 1.4); await this.pausa(1.2);
      audio.radio(0.4, 0.3); await this.pausa(0.7); audio.radio(0, 0); this.mir = 0.6; await g.ui.susurro('…son las tres y siete. Aquí, Radio Merrow…', g.auto ? 5 : 2600); await this.voz(['Era una voz de mujer, muy cerca y muy lejos a la vez, como las que salen de un vaso puesto contra la pared.', 'Radio Merrow cerró en 1974. Lo ponía en el folleto.']);
      for (let i = 0; i < 2; i++) { sfx('tel', 0.55); await this.pausa(1.7); } g.pposa = () => ({ speed: P.speed }); const w = this.leo(q(3.35, 0, -0.95)[0], q(0, 0, -0.95)[2], 1.3); this.corta((t) => [...q(1.4, 1.75, 1.6), ...q(3.5, 1.3, -1.6)]); for (let i = 0; i < 3; i++) { sfx('tel', 0.7); await this.pausa(1.7); } await w; P.yaw = 1.9; g.pposa = () => ({ look: [0.3, 0], arms: [-0.9, 0.2, -1.2, 0, 0, 0.05, -0.1, 0, 0, 0] });
      await this.voz(['Un teléfono. En la habitación de al lado. La que llevaba doce años cerrada.', 'Conté siete tonos. Puse la mano en la pared. Estaba templada, como una pared con alguien al otro lado.']); sfx('clac'); await this.pausa(0.6); await this.voz(['Al séptimo, alguien descolgó.']); await g.ui.susurro('¿Leo?', g.auto ? 5 : 2200); await g.ui.fade(true, '', 1.2); await g.ui.lee(['No dormí más. Me senté en la silla de la máquina de escribir hasta que la ventana se puso gris.', 'A veces uno viene a un sitio a hacer una pregunta y se encuentra con que el sitio ya se la está haciendo a él.']); this.mir = 0; const s = q(1.4, 0, 1.2); P.pos.set(s[0], 80, s[2]);
    }); await g.duerme({ h: 7.6, st: 0.9 });
  }

  // ================= TRES: la voz en la cinta =================
  async bobina() {
    const g = this.g, P = g.player, q = (x, y, z) => this.sala('h307', x, y, z); await this.rueda(async () => {
      g.musica = 'nada'; const c = q(2.3, 0, -1.35); P.pos.set(c[0], 80, c[2]); P.yaw = PI; g.pposa = () => ({ sit: 1, arms: [-0.6, 0.1, -0.9, 0, -0.6, 0.1, -0.9, 0, 0.4, 0.4], look: [0, 0.12] }); this.corta((t) => [...q(-0.4 + t * 0.012, 1.75, 1.2), ...q(2.4, 1.0, -1.8)]); sfx('cinta'); await this.pausa(1.8); await this.voz(['Enhebré la cinta como se enhebra una aguja para otro: sacando un poco la lengua.']); audio.radio(0.3, 0.6); await this.pausa(1.4); audio.radio(0, 0);
      await g.conversa(() => g.di('lena', `
        ^n…¿Está en rojo? Está en rojo. Bien.
        Diecinueve de octubre de 1974. Ensayo. ^pNo sé por qué lo digo como si alguien fuera a oírlo.
        ~ Era la voz. La de la pared.
        ^nSoy Lena Marlowe. El once de octubre leí un boletín que decía «mar en calma». Me lo dieron escrito. Yo leo lo que me dan. Tengo buena dicción.
        ^tEl Perpetua salió porque yo dije que podía salir. Tom Abbott. Danny Harrow. Los hermanos Pike. Y el señor Okafor, que me traía limones.
        ~ Dijo los cinco nombres despacio. Los había ensayado para no equivocarse.
        ^eLa otra mitad, quién me lo escribió y por qué hacía falta que aquella noche no hubiera guardacostas, está en la caja B. Por si hoy me pongo nerviosa.
        ~ Al fondo se abrió una puerta. Una risa de hombre, cálida, grande. Una risa estupenda.
        ^s…Ah, pasa, pasa. Estaba haciendo gárgaras.
        ~ Un clic. Luego nada más que cinta.
      `)); await g.pista('bobinaA'); this.corta((t) => [...q(1.1, 1.5, -0.6), ...q(2.5, 1.05, -2)]);
      await this.voz(['La escuché tres veces. En la segunda, el nombre de Nell. Tom Abbott: su marido. La sopa lleva doce años saliéndole salada.', 'En la tercera me fijé en la risa. No la conocía. Pero la risa sí me conocía a mí. No sé explicarlo mejor.']);
      await g.conversa(() => g.di('~', `
        ~ Debajo del magnetófono, sujeto con cinta aislante, había un transistor pequeño. Y una nota con la ge que parece un pez.
        ~ «109. No siempre se puede llegar a tiempo a las cosas. Para eso está la hora de las tres. Llévatelo puesto.»
        * give transistor
        ~ Lo encendí. No cogía nada. Miré el reloj: las que fueran. No eran las tres.
      `)); await g.ui.fade(true, '', 0.6); const s = q(1.2, 0, 0.8); P.pos.set(s[0], 80, s[2]);
    }); await g.ui.fade(false, '', 0.6);
  }

  // ================= CUATRO: Vera en la verja =================
  async veraRadio() {
    const g = this.g, P = g.player, S = g.S; await this.rueda(async () => {
      this.pone({ vera: { x: 61.4, z: -71.6, yaw: -2.4 } }); this.corta((t) => [63.6 - t * 0.01, g.player.pos.y + 1.9, -69, 58.6, g.player.pos.y + 1.35, -77.4]); await this.pausa(0.6); this.corta((t) => { const v = this.A.vera, y = g.vec.list.vera.pos.y; return [P.pos.x - 0.9, y + 1.62, P.pos.z - 1.6, v.x, y + 1.42, v.z]; }); await this.habla('vera', `
        ^aAllanamiento, daños a una valla municipal y uso de cizalla en festivo. ¿Me dejo algo?
        - ¿Hoy es festivo?
        ^pEn alguna parte.
        ~ Llevaba la gabardina abotonada hasta arriba y una linterna que no encendía. Me había seguido por la carretera del norte sin que yo oyera nada. Me gustó y me preocupó, por ese orden.
        ^n¿Roza algo?
        - El reloj no se rompió. Lo pararon. Y se han llevado una caja. Este mes.
        ~ Le di la horquilla. La miró a la luz de nada.
        ^sEsto no estaba en el expediente.
        - En el expediente no miró nadie detrás del reloj.
        ^tEn el expediente no miró nadie. ^nEl agente que lo llevó se jubiló en noviembre del setenta y cuatro. Con treinta y ocho años. Se compró una casa con jardín. ^pLe escribí. Me contestó que tenía los rosales muy bien.
        ? Entonces me cree | a
        ? Me ha seguido | b
        =a
        ^aNo. Pero he empezado a no creerme lo otro.
        * rel vera 2
        =b
        ^aLo acompañaba de lejos. Es una manera de decirlo que cabe en un informe.
        * rel vera 2
        ==
        ^nTenga. Si se cae por un barranco, apriete ahí y diga algo. Si no se cae, también puede.
        * tool walkie
        ^pMarsh. Quien se llevó la caja sabía que usted venía. ^n¿A quién le dijo que venía?
        - A nadie. Compré el billete por correo.
        ~ Los dos nos quedamos callados. En algún sitio, un motor de barco paró.
        ^nVáyase a dormir. Mañana, el viejo Lasalle. Por la tarde. Antes de las tres no está, aunque esté.
      `); g.trato('vera', 4); if (S.rel.vera) S.rel.vera.hoy = S.day;
    });
  }

  // ================= CINCO: ponerle nombre =================
  async nombre() {
    const g = this.g, P = g.player, S = g.S; await this.rueda(async () => {
      S.hour = 18.2; await g.ui.fade(true, '', 0.5); P.pos.set(-22.7, 0, 51.4); P.pos.y = g.G.col.ground(-22.7, 51.4, 40, 40); P.yaw = PI; const y = P.pos.y; g.pposa = () => ({ look: [0, 0.3] }); const N = (x, z) => Math.atan2(-22.6 - x, 48.2 - z), A = {}; for (const [id, x, z] of [['gus', -20.7, 49.8], ['odile', -24.5, 49.3], ['nell', -20.3, 51.3], ['clara', -24.6, 51.6]]) A[id] = { x, z, yaw: N(x, z), look: [0, 0.25] }; this.pone(A); g.musica = 'nada'; this.corta(viaje([-14.5, y + 4.6, 58], [-18.4, y + 2.6, 55.6], [-22.6, y + 1, 49], [-22.6, y + 1, 48.8], 11)); await g.ui.fade(false, '', 1.2); await this.pausa(2);
      await this.voz(['Gus había avisado. A su manera: había dejado de contestar «no».', 'Vino Nell, con el abrigo encima del delantal. Vino Clara. Odile había traído un cincel y una caja de velas y no hizo ningún chiste.']); this.corta((t) => [-21.3, y + 1.75, 53.4, -22.3, y + 1.05, 49.4]);
      await this.habla('gus', `
        ~ Nadie sabía empezar. Empezó el viento, y luego paró para dejar sitio.
        ^t…No sé hablar.
        @nell ^nPues no hables. Quítate el gorro.
        ~ Se lo quitó. Tenía el pelo blanco y aplastado, como un niño recién levantado.
        ^lPesaba poco. Eso es lo que me acuerdo. ^tLa traje en brazos desde la playa y pensé: con lo que ha mandado esta mujer, y lo poco que pesa.
        @odile ^vCuarenta y uno. ^nLlevo cinco años dándote los buenos días y no sabía cómo llamarte.
        @clara ^t…Ada.
        ~ Lo dijo bajito. Luego lo dijo otra vez, más alto, como quien llama desde la puerta a alguien que está en el jardín.
        @clara ^lAda. Que ya está la cena.
      `);
      this.corta(viaje([-22.6, y + 1.3, 51], [-22.6, y + 1.15, 50.2], [-22.6, y + 0.62, 48.2], [-22.6, y + 0.62, 48.2], 5)); const v = await g.conversa(() => g.di('~', `
        ~ Odile me dio el cincel. «Lo pones tú», dijo. «Yo sólo hago los agujeros.»
        ~ La piedra estaba esperando. Doce años es mucho rato para una piedra.
        ? ADA MARSH. No quemaba una tostada | tostada
        ? ADA MARSH. Contesta | contesta
        ? ADA MARSH. Instrucción 107: ven | ven
      `)); S.flags.lapida = v; for (let i = 0; i < 4; i++) { sfx('golpe'); await this.pausa(0.5); }
      await this.voz([{ tostada: 'Nell leyó la piedra y se tapó la boca con el delantal. No sé si reía. Creo que ella tampoco.', contesta: 'Era una orden. A mi madre le habría parecido bien. Le gustaban las frases que no se podían discutir.', ven: 'Me quedaron torcidas las letras. Clara dijo que así parecía que tenían prisa.' }[v], 'Pusimos las velas. Gus sacó del bolsillo las flores, con su nudo. Se le cayeron las manos a los lados. Llevaba doce años ocupándolas en eso.', 'Pensé en todas las veces que me habían dicho «desaparecida». Es una palabra terrible. Es como dejar un grifo abierto.', 'Alguien, por fin, lo cerró.']);
      audio.tema({ voz: 'piano', g: 0.1, hueco: 0 }); this.corta(viaje([-20.2, y + 2.4, 54.6], [-16.5, y + 5.6, 60.5], [-22.5, y + 0.9, 49.5], [-22, y + 2.2, 46], 14)); await this.pausa(2.5); await this.voz(['En la capilla no había nadie. Odile estaba a mi lado. Pero el órgano empezó a sonar.', 'La canción entera. Con el fa sostenido.', 'Odile me cogió la manga. «Las tardes que toco sola —susurró—, siempre paso la página demasiado tarde. Hoy no.»']); await this.pausa(2); await g.ui.fade(true, '', 1.6); audio.tema(null);
      await g.ui.lee(['Cuarenta y una tumbas. Cuarenta y un nombres.', 'Al bajar, Clara contó los escalones en voz alta. Ciento siete. Yo ya lo sabía, pero la dejé llegar.']);
    }); P.pos.set(9.6, 0, 97.6); P.pos.y = g.G.col.ground(9.6, 97.6, 12, 12); P.yaw = 0; S.hour = Math.max(S.hour, 19.4); for (const id of ['gus', 'odile', 'nell', 'clara']) if (S.rel[id]) { S.rel[id].hoy = S.day; g.trato(id, 4); } g.camara.corta(); await g.ui.fade(false, '', 1);
  }

  async bancoClara() {
    const g = this.g, P = g.player, S = g.S; await this.rueda(async () => {
      await g.ui.fade(true, '', 0.5); const e = g.G.world.inter.find((x) => x.kind === 'bench' && x.id === 'roble'), y = e.y + 0.02; P.pos.set(e.sx - 0.45, y, e.sz); P.yaw = 0; g.pposa = () => ({ sit: 1, look: [0.25, 0] }); this.pone({ clara: { x: e.sx + 0.45, z: e.sz, y, yaw: 0, sit: 1, look: [-0.25, 0.1] } }); g.musica = 'tristeza'; this.corta((t) => [e.sx - 1.7 + t * 0.015, y + 1.45, e.sz + 3.6, e.sx, y + 0.95, e.sz]); await g.ui.fade(false, '', 0.8); await this.pausa(1);
      await this.habla('clara', `
        ¿Cuándo se te quita esa cara?
        - ¿Qué cara?
        ^pLa de traer un papel.
        ~ Se lo di. Lo leyó. Esta vez no volvió a empezar.
        ^sLena.
        ~ Los del roble de octubre caen de uno en uno. No sé por qué me fijé en eso. Sí sé por qué.
        ^tLena me daba caramelos de violeta. ^lMe preguntaba qué había comido. Yo pensaba que era simpática.
        - Decía buenas noches por la radio. «Para la niña que no se duerme.»
        ^sEso era… ^t¿Eso era para mí?
        ~ No lloró. Se dobló un poco, como una carta. Le puse la mano en la espalda y noté cómo contaba. Uno, dos. Hasta sesenta.
        ^l…Treinta años. Y resulta que me daba las buenas noches todo el mundo menos la que creía que no me las daba.
        ^pY mi padre es mi padre. Eso es lo único que se ha quedado en su sitio. ^aCon lo que se le mueve a él todo.
        ~ Pasó un rato. Las farolas se encendieron por orden.
        ^pLeo.
        - Qué.
        ^vEntonces tú y yo no somos…
        - No.
        ^vNada.
        - Nada de nada.
        ~ Lo pensamos los dos. Mirábamos al frente, como en el cine.
        ^nMe acabas de quitar una madre, me has dado otra y me has dejado sin hermano. ^aEs mucho para un miércoles.
        ? Lo del hermano no me parece una pérdida | a
        ? Las naranjas te las seguiré pelando | b
        ? ¿Quieres que me vaya? | c
        =a
        ^v…A mí tampoco. ^nPero necesito unos días para que no me lo parezca del todo.
        * rel clara 3
        =b
        ^lEso no era de hermano. ^vEso ya me parecía a mí que no era de hermano.
        * rel clara 4
        =c
        ^eNo. ^pQuédate y no digas nada útil.
        * rel clara 3
        ==
      `); await this.voz(['Hacía frío. Nos quedamos hasta que se notó.', 'Ninguno de los dos quitó la mano primero.']); await g.ui.fade(true, '', 1.2);
    }); S.flags.libre = 1; S.rel.clara.hoy = S.day; P.pos.set(9.4, 0, 126.6); P.pos.y = g.G.col.ground(9.4, 126.6, 8, 8); S.hour = Math.max(S.hour, 19.8); g.camara.corta(); await g.ui.fade(false, '', 1);
  }

  // ================= la llegada de Vivian =================
  async viuda() {
    const g = this.g, P = g.player, S = g.S, h0 = S.hour, st = g.player.st, q = (x, y, z) => this.sala('hotel', x, y, z), en = (x, z, yaw, o) => ({ ...this.enSala('hotel', { x, z, yaw }), ...o }), bell = !S.flags.sinbell; await this.rueda(async () => {
      g.musica = 'nada'; await g.ui.fade(true, '', 0.8); await g.ui.lee(['La vi llegar. O me la contaron. A estas alturas ya no distingo.', 'Cada uno me contó un trozo. Los junté y salió esto.']);
      g.sala = null; g.int.mete(null); P.oculto = 1; P.pos.set(20, 2.35, 150); S.hour = 17.5; g.niebla = 0.22; this.barco = { x: 26.4, y: 0, z: 205, ry: PI, v: 6, fin: 178 }; const y = g.G.col.ground(20.6, 168, 3.4, 1);
      const A = this.pone({ vivian: { x: 20.7, z: 176, yaw: PI, no: 1, pose: { giro: 1 } }, dorian: { x: 18.2, z: 157.4, yaw: 0.5, no: 1 }, bell: { x: 21.4, z: 179.6, yaw: PI, no: 1 } }); this.corta((t) => [10.5 - t * 0.1, 3.4, 152 - t * 0.3, 25, 3.6, 176]); await g.ui.fade(false, '', 1.2); sfx('horn'); g.musica = 'dusk'; await this.pausa(2.6);
      await this.voz(['El ferry de la tarde traía el correo, el pan y una persona.']); this.barco.z = 178; this.barco.v = 0; A.vivian.no = 0; A.bell.no = !bell;
      // los tacones
      this.corta((t) => [19.5, y + 0.2, 169.4 - t * 0.62, 20.8, y + 0.32, 173.4 - t * 0.95]); this.va('vivian', 20.6, 160.4, 1.0); this.va('bell', 21.2, 164.4, 0.95); await this.pausa(0.7); await this.voz(['Primero fueron los tacones. El pantalán tiene ciento doce tablas. Las pisó como si las estuviera cobrando.']);
      this.corta((t) => [19.3 + t * 0.03, y + 1.5, A.vivian.z - 2.9, A.vivian.x, y + 1.42, A.vivian.z]); await this.voz(['Luego, el sombrero.', 'Luego, un rato después, ella.']);
      // Dorian
      A.dorian.no = 0; this.corta((t) => [16.6 + t * 0.02, y + 1.62, 158.9, A.dorian.x, y + 1.5, A.dorian.z]); A.dorian.gira = 0.95; await this.pausa(0.8); await this.voz(['Dorian Wells estaba en la barandilla, descansando. Se le cayó de la boca el cigarrillo de chocolate.', 'Miraba como se mira un incendio: sin acercarse y sin irse.']); Object.assign(A.vivian, { x: 20.5, z: 160.6, yaw: PI, go: null });
      this.corta((t) => [22.9, y + 1.5, 155.2 - t * 0.05, 19.4, y + 1.35, 158]); this.va('vivian', 20.2, 149, 1.15); A.dorian.gira = PI - 0.2; await this.voz(['Ella pasó a su lado sin verlo. Hay que haber mirado muchísimo a alguien para no verlo así.']); await g.ui.fade(true, '', 0.7); this.barco = null; g.niebla = undefined;
      // el vestíbulo
      S.hour = h0; g.sala = 'hotel'; g.int.mete('hotel'); P.oculto = 0; const c = q(-1.2, 0, 0.9); P.pos.set(c[0], 80, c[2]); P.yaw = -2.3; g.pposa = () => ({ look: [0, 0] }); const B = this.pone({ clara: { ...g.int.punto('hotel', 'recepcion'), esp: 'hotel' }, vivian: en(-4.3, -0.55, PI), lasalle: en(2.6, 0.5, -PI / 2, { no: 1 }) }); this.corta((t) => [...q(-1.5 - t * 0.02, 1.72, 2.4), ...q(-4.5, 1.3, -1.3)]); await g.ui.fade(false, '', 0.8); sfx('timbre'); await this.pausa(0.7);
      await this.habla('clara', `
        ~ Tocó el timbre con un solo dedo. Llevaba guantes hasta más arriba del codo. Negros. El timbre pareció agradecerlo.
        @vivian ^nUna habitación. ^aLa mía.
        ^n¿Tiene reserva?
        @vivian ^aTengo marido.
        ~ Puso un papel sobre el mostrador. Clara lo leyó como se lee un termómetro.
        ^sAquí pone… Vivian Lasalle.
        @vivian ^nDos años en noviembre. ^pSoy tu madrastra, cielo. Procura que no se te note en la cara. A mí me está costando.
        ~ Clara abrió la libreta verde. No encontró dónde apuntarlo.
        ^pSe fue tres semanas. En el ochenta y cuatro. A unos médicos. ^tVolvió con un anillo. Me dijo que lo había encontrado.
        @vivian ^tNo mentía. ^nLo encontró conmigo dentro.
      `); B.lasalle.no = 0; B.lasalle.gira = -PI / 2; const v = q(-2.7, 0, -0.25); this.va('lasalle', v[0], v[2], 0.8); this.corta((t) => [...q(-5.9, 1.6, 1.6), ...q(-2.4, 1.3, -0.1)]); B.vivian.gira = 1.3; await this.pausa(1.2);
      await this.habla('lasalle', `
        ~ El bastón bajó por el vestíbulo. Dos golpes, un paso. Dos golpes, un paso.
        ^s¡Ah! ^lPor fin. ^aLa orquesta lleva una hora esperándola.
        ~ Ella tardó en contestar lo que tarda alguien en ponerse un abrigo.
        @vivian ^lHabía cola, querido.
        ^aEstá usted helada. ^n¿Se conocen? El señor viene por lo de la caldera.
        ~ Se giró hacia mí. Yo no me había movido. Tuve la sensación de haber hecho ruido.
      `); this.corta((t) => [...q(-2.5 + t * 0.01, 1.62, 1.75), ...q(-4.1, 1.45, -0.5)]); B.vivian.gira = 0.9; P.yaw = -2;
      await this.habla('vivian', `
        ^n¿Y usted es el botones o el problema?
        - El de la 306.
        ^aEntonces somos vecinos de pared. ^nVivian Lasalle. ^pAlgunas noches Vale. Es más corto para los carteles.
        - Leo Marsh.
        ~ Sacó un cigarrillo del guante. No sé cómo cabía. Se lo puso en la boca y esperó.
        ^p¿Tiene fuego?
        ~ Busqué en los bolsillos. No fumo. Busqué dos veces.
        ^aQué hombre tan amable. ^nNo se preocupe. Nadie tiene.
        ~ Subió la escalera despacio. En el tercer escalón, el que cruje, no crujió.
        @clara ^e…Cinco maletas. ^p¿Tú has visto subir cinco maletas?
        - Cuatro.
        @clara ^nNo pesan nada. ^tNinguna.
        ~ Lo apuntó. Luego lo tachó. En doce años de libretas no la había visto tachar.
      `); await g.ui.fade(true, '', 0.8);
    }); S.flags.vivian = S.day; P.oculto = 0; g.sala = 'hotel'; g.int.mete('hotel'); const e = g.int.punto('hotel', 'centro'); P.pos.set(e.x, 80, e.z); P.yaw = P.md = PI; P.st = st; g.presenta('vivian'); S.rel.vivian.hoy = S.day; g.camara.corta(); await g.ui.fade(false, '', 0.8); g.ui.lugar(NPCS.vivian.n, NPCS.vivian.of); g.save();
  }

  // ================= SEIS: Victor, el apagón =================
  async victor() {
    const g = this.g, P = g.player, S = g.S, q = (x, y, z) => this.sala('despacho', x, y, z), en = (x, z, yaw, o) => { const p = q(x, 0, z); return { x: p[0], z: p[2], y: 80, yaw, esp: 'despacho', ...o }; }; await this.rueda(async () => {
      g.musica = 'nada'; this.pone({ lasalle: en(0, -2.3, 0, { sit: 1, look: [0.12, 0.62], sin: 1 }) }); const c = q(1.1, 0, 1.2); P.pos.set(c[0], 80, c[2]); P.yaw = PI + 0.4; g.pposa = () => ({ look: [0, 0.1] }); this.corta((t) => [...q(2.6 - t * 0.02, 1.8, 2.7), ...q(0, 1, -2.2)]); await this.pausa(1.4);
      await this.voz(['Estaba en su butaca, con la manta en las rodillas y la cabeza un poco ladeada, como si alguien le estuviera contando algo al oído y fuera interesante.', 'La lámpara seguía encendida. En la lámpara había una etiqueta que decía «lámpara».']); this.corta((t) => [...q(1.2, 1.35, -0.4), ...q(0.1, 0.95, -2.2)]); await this.voz(['No hacía falta tocarlo. Lo toqué. Tenía la mano fría y muy bien peinada, no sé cómo decirlo de otra manera.', 'En la solapa se había puesto una etiqueta nueva. La letra le temblaba. Decía: «Clara: ha sido un honor».']);
      this.A.clara = en(1.2, 2, PI); g.actores.clara = () => this.A.clara; sfx('puerta'); this.corta((t) => [...q(-1.8, 1.6, -0.8), ...q(1.1, 1.2, 1.6)]); P.yaw = 0.1; await this.pausa(0.8); await this.habla('clara', `
        ^s…
        ~ Me puse delante. No sirvió. Clara es de las que miran.
        ^nTiene la manta al revés.
        ~ Entró. Le dio la vuelta a la manta. Le puso bien el cuello. Le quitó una pelusa del hombro. Lo hizo todo con muchísimo cuidado, como quien termina una habitación.
        ^t¿Puede venir alguien a decirme qué hora es?
        - Las nueve y veinte.
        ^tGracias. ^lEs que lo tengo que apuntar.
      `); await g.ui.fade(true, '', 1.2); await g.ui.lee(['Vera llegó en cuatro minutos. Iris, en seis. Llovía tanto que las dos parecían haber venido nadando.', 'El ferry no podía salir. Nadie podía salir. La isla se había cerrado como una mano.', S.flags.vivian ? 'Vivian se quedó en el pasillo, con un guante puesto y otro no. No entró. Preguntó si alguien le había cantado. Nadie entendió la pregunta.' : '']);
      this.pone({ lasalle: en(0, -2.3, 0, { sit: 1, look: [0.12, 0.62], sin: 1 }), vera: en(1.7, 0.6, -2.3), iris: en(-0.5, -0.5, PI) }); P.yaw = PI; this.corta((t) => [...q(3.1, 1.75, 2.8), ...q(0.5, 1.1, -0.9)]); await g.ui.fade(false, '', 0.8);
      await this.habla('vera', `
        ^nNadie toca nada. ^pMarsh, eso incluye mirar así.
        @iris ^nEntre las dos y las cuatro de la madrugada. ^tEsta vez no voy a firmar lo que diga ningún reloj.
        ^n¿Natural?
        @iris ^pTiene la cara muy tranquila. No me gusta. La gente que se muere sola no se queda tan bien puesta.
        ~ Vera dio una vuelta a la habitación. La cerilla iba de un lado a otro de la boca, como la aguja de un aparato.
        ^nMarsh. Usted ve cosas que no están en los expedientes. ^aMire. Con las manos en los bolsillos.
      `);
    }); g.sala = 'despacho'; g.int.mete('despacho');
  }
  async apagon() {
    const g = this.g, P = g.player, S = g.S, q = (x, y, z) => this.sala('hotel', x, y, z), en = (x, z, yaw, o) => { const p = q(x, 0, z); return { x: p[0], z: p[2], y: 80, yaw, esp: 'hotel', ...o }; }, sf = g.int.punto('hotel', 'sofa'); await this.rueda(async () => {
      await g.ui.fade(true, '', 0.5); const c = q(-0.2, 0, 1.6); P.pos.set(c[0], 80, c[2]); P.yaw = PI; this.pone({ vera: en(0.6, -0.1, 0.1), clara: { ...sf, esp: 'hotel', look: [0, 0.3] }, nell: en(4.3, 0.9, -0.9), rox: en(-2.5, 1.3, 0.9), sunny: en(-3.6, 1.7, 1.3), iris: en(2.1, 1.7, -2.2), odile: en(-1.7, -0.4, 0.4), gus: en(3.2, 2, -2.4), benny: en(-4.6, 0.8, 1.2), bell: en(5.4, 1.7, -1.9), dorian: en(1.7, 0.2, 0.3), ...(S.flags.vivian ? { vivian: en(-0.5, -1.1, 0.2) } : {}) }); g.musica = 'nada'; this.corta(viaje(q(-3.4, 2.5, 5.3), q(2.4, 2.4, 5.3), q(-1.6, 1.1, 0), q(1.6, 1.1, 0), 12)); await g.ui.fade(false, '', 0.9); sfx('trueno'); await this.pausa(1.6);
      await this.voz(['En el vestíbulo cabía toda la isla. Nunca la había visto junta. Junta parecía más pequeña y más culpable.', 'El capitán Bell repartía café. Se lo ponía en la mano a cada uno, cerrándole los dedos alrededor.']); this.corta((t) => [...q(1.9, 1.75, 2.9), ...q(0.4, 1.35, -0.2)]);
      await this.habla('vera', `
        ^nVictor Lasalle ha muerto. Alguien bebió con él anoche. No voy a preguntar quién; todavía. Voy a mirar quién me mira.
        @benny ^s¡Ha sido el de los seguros! ¡Lo tengo en el tablón desde septiembre!
        @dorian ^aMe halaga. ¿Con hilo rojo?
        @benny ^vAzul. El rojo se me acabó.${S.flags.vivian ? `
        @benny ^p…O la viuda. ^nSiempre es la viuda. ^vCon todo el respeto, señora.
        @vivian ^aGracias. ^tEs lo más amable que me han dicho hoy.` : ''}
        @rox ^eBenny, cierra el pico, que está ella.
        @bell ^tCuarenta años llevándole las toallas. ^lDejad que la niña descanse. ¿Quién quiere azúcar?
        @gus ^pEl que más ayuda…
        ~ Gus no terminó la frase. Me miró. Yo la terminé por dentro.
      `); sfx('trueno', 1.3); await this.pausa(0.4); g.apagon = S.flags.apagon = 1; sfx('palanca'); await this.pausa(0.9); await this.habla('sunny', `
        ^s¡Ay! ¿Quién me ha pisado?
        @odile ^aYo. Perdona. Creía que eras el suelo.
        @clara ^nEl cuadro está en el sótano. La trampilla de detrás de la escalera. Mi padre no dejaba bajar a nadie. ^tDecía que se inundaba.
        ^n¡Yo no bajo ahí! O sea, bajaría. Pero es que está oscuro como el fondo de una bota. ^aToma. Llave inglesa. Si no sabes cuál es la tuerca, es la que más rabia te dé.
        * tool inglesa
        ~ La cogí. Alguien me apretó el hombro en la oscuridad, con cariño. «Cuidado con el escalón, muchacho.»
      `);
    }); S.flags.bodega = 1; g.sala = 'hotel'; g.int.mete('hotel');
  }

  // ================= SIETE: la emisión =================
  async emision() {
    const g = this.g, P = g.player, S = g.S, W = g.G.world, q = (x, y, z) => this.sala('radio', x, y, z), en = (x, z, yaw, o) => { const p = q(x, 0, z); return { x: p[0], z: p[2], y: 80, yaw, esp: 'radio', ...o }; }, casa = (sala, id, sitio, o = {}) => { const p = g.int.punto(sala, sitio); return { [id]: { ...p, esp: sala, sin: 1, ...o } }; }; await this.rueda(async () => {
      g.musica = 'nada'; await g.ui.fade(true, '', 0.6); const c = q(-2.6, 0, -2.35); P.pos.set(c[0], 80, c[2]); P.yaw = 0; g.pposa = () => ({ sit: 1, look: [0, 0.05], arms: [-0.55, 0.05, -0.9, 0, -0.55, 0.05, -0.9, 0, 0.3, 0.3] }); this.pone({ sunny: en(3.6, -0.2, -2.2), benny: en(2.4, -0.75, PI, { sit: 1 }), vera: en(0.9, 0.9, -2.2) }); S.hour = 2.9; this.corta((t) => [...q(0.6 - t * 0.012, 1.85, 2.4), ...q(-0.6, 1.05, -1.4)]); await g.ui.fade(false, '', 1);
      await this.habla('sunny', `
        ^lEstá ronroneando. Le he dicho cosas que no le he dicho a nadie.
        @benny ^sTengo aguja. ¡Tengo aguja! Va a llegar hasta las gaviotas.
        @vera ^nEl capitán está en su casa. Con la luz puesta. Lo está mirando Gus. ^pSi mañana no sirve de nada, diré que esto fue idea suya.
        - ¿Y si sirve?
        @vera ^aTambién.
        ~ Faltaban cuatro minutos. Las dos bobinas pesaban lo mismo. Pensé en alguien cosiendo un vestido con una mujer dentro. Respira poco y canta mucho.
      `); this.corta((t) => [...q(-1.3, 1.45, -0.35), ...q(-2.6, 1.15, -2.3)]); const v = await g.conversa(() => g.di('~', `
        ~ La luz roja se encendió. Las tres.
        ? «Buenas noches. Aquí, Radio Merrow.» | a
        ? «Perdonen el retraso. Doce años.» | b
      `)); await this.voz([v === 'a' ? 'Mi voz sonó como la de alguien que sabe lo que hace. Fue la única vez.' : 'Lo dije muy serio. Vera se dio la vuelta para que no la viera reírse.', '«Esta emisora tenía que hablar el diecinueve de octubre de 1974, a las tres de la mañana. Habla ahora.»', 'Y le di a la palanca.']); sfx('cinta'); await this.pausa(1);
      // la isla escuchando
      const plano = async (sala, act, cam, t) => { await g.ui.fade(true, '', 0.35); if (sala !== 'fuera') { g.int.mete(sala); this.pone(act); g.sala = sala; } else { g.int.mete(null); g.sala = null; this.pone(act); } P.oculto = 1; this.corta(cam); await g.ui.fade(false, '', 0.5); await this.voz(t); }, sq = (s) => (x, y, z) => this.sala(s, x, y, z); audio.tema({ voz: 'vibra', g: 0.055 });
      const h = sq('hotel'), b = sq('bar'), k = sq('capilla'), bn = sq('clinica'); await plano('hotel', { ...casa('hotel', 'nell', 'mesa2', { look: [0, 0.2] }), ...casa('hotel', 'clara', 'recepcion') }, (t) => [...h(4.6 - t * 0.03, 1.9, 4.6), ...h(3.2, 1, 0)], ['«Soy Lena Marlowe. El once de octubre leí un boletín que decía “mar en calma”.»', 'Nell tenía la cuchara en el aire. Cuando dijo «Tom Abbott», la dejó en el plato sin hacer ruido. Llevaba doce años cocinando para que nadie dijera ese nombre en voz baja.']);
      await plano('bar', { ...casa('bar', 'rox', 'barra'), ...casa('bar', 'dorian', 'piano', { look: [0, 0.2] }) }, (t) => [...b(-1.2 + t * 0.03, 1.9, 4), ...b(-1.6, 1.1, -1.4)], ['En el Medianoche, Rox apagó la gramola. Puso un vaso en la barra, lo llenó y no lo tocó.', '«Danny Harrow. Los hermanos Pike. Y el señor Okafor, que me traía limones.»']);
      await plano('clinica', casa('clinica', 'iris', 'mesa', { look: [0, 0.15] }), (t) => [...bn(-0.8 + t * 0.02, 1.7, 1.6), ...bn(-2.8, 1, -2)], ['«La otra mitad está en la caja B. La leo ahora, porque estoy tranquila.»', 'La doctora Volkov se había quitado los guantes. En el tablero había una sola pieza. No la movió.']);
      await plano('capilla', casa('capilla', 'odile', 'organo', { pose: { bow: 0.12 } }), (t) => [...k(-0.6, 1.9 + t * 0.03, 1.8), ...k(1.6, 1.4, -3.4)], ['«El boletín me lo escribió el capitán del ferry. August Bell. Aquella noche entraban cajas por la bodega del hotel y no convenía que hubiera nadie mirando el mar. Me dijo que no pasaría nada. Se lo creyó él también. Eso es lo que no le perdono: que se lo creyera.»']);
      await plano('fuera', { bell: { x: 66.5, z: 118.6, yaw: 0, look: [0, 0.35], sin: 1 }, gus: { x: 70.6, z: 124.4, yaw: -2.5, sin: 1 } }, (t) => { const y = g.vec.list.bell.pos.y; return [63.6 + t * 0.03, y + 1.75, 122.6, 66.4, y + 1.3, 118.6]; }, ['Me contó Gus que el capitán salió a la puerta en mangas de camisa. Que se quedó de pie, escuchando su nombre por todas las ventanas a la vez.', 'Que no parecía asustado. Que parecía alguien que lleva mucho rato con un peso en brazos y por fin ve una mesa.']);
      // las tres y siete
      await g.ui.fade(true, '', 0.6); audio.tema(null); P.oculto = 0; g.sala = 'radio'; g.int.mete('radio'); this.pone({ lena: null }); g.actores = {}; P.pos.set(c[0], 80, c[2]); this.corta((t) => [...q(-1.1 + t * 0.01, 1.55, 0.9), ...q(-2.5, 1.1, -1.9)]); await g.ui.fade(false, '', 0.8); this.niebla(1); await this.voz(['La cinta se acabó a las tres y siete.', 'Sunny y Benny y Vera habían salido a mirar las ventanas. Yo me quedé a apagar. Alguien tiene que apagar.', 'Entonces oí la silla.']); sfx('sordo'); await g.conversa(() => g.di('lena', `
        ^aLlegas tarde a las consonantes. Pero tienes buen timbre.
        ~ Estaba sentada en la silla del invitado, con la rebeca abrochada. Alguien se la había abrochado mal, un botón más abajo. Conocía a la persona que abrochaba así.
        - ¿Ha estado aquí todo el rato?
        ^nEn antena, técnicamente. Nadie había dicho «buenas noches». ^aNo se puede cerrar una emisora sin decir buenas noches. Hay normas.
        - ¿Quiere decirlo usted?
        ^l¿Se puede?
        ~ Le acerqué el micrófono con dos dedos. Como se acerca un plato.
        ^lSon las tres y siete. Aquí, Radio Merrow. ^tHa habido un poco de niebla. ^aYa se ha ido.
        ^lEsto es para la niña que no se duerme. Ya puedes, cariño. Ya está. Ya se puede.
        ^aBuenas noches.
        ~ La aguja se movió. Mucho. Luego bajó despacio, y se quedó dormida.
      `)); this.niebla(0); await this.pausa(0.8); await this.voz(['En la silla quedaba una rebeca, doblada.', 'En el hotel, me contó Nell, Clara estaba de pie en la recepción con el transistor en el pecho. Contó hasta sesenta. Se sentó en el suelo, detrás del mostrador.', 'Y se durmió.']); audio.tema({ voz: 'piano', g: 0.12 }); await g.ui.fade(true, '', 2); await g.ui.lee(['Aquella noche se encendieron dieciséis ventanas. Lo sé porque las conté al bajar.', 'Una por una. Como quien pasa lista.']); audio.tema(null);
    }); S.flags.emitido = 1; g.sala = 'h306'; g.int.mete('h306'); const e = g.int.punto('h306', 'cama'); P.pos.set(e.x, 80, e.z); S.hour = 4; await g.duerme({ h: 8, st: 0.9 });
  }
  niebla(v) { this.g.niebla = v ? 0.5 : undefined; this.g.hora.k = v ? 0.8 : 0; }

  // ================= OCHO: el ferry =================
  async ferry() {
    const g = this.g, P = g.player, S = g.S; const { CAREOS } = await import('./careos.js'); let gana = false; await this.rueda(async () => {
      g.musica = 'nada'; const bl = g.vec.list.bell.pos.clone(); this.pone({ bell: { x: 20.8, z: 181, yaw: PI } }); P.pos.set(20.2, 2.35, 178); P.pos.y = g.G.col.ground(20.2, 178, 3.4, 1); P.yaw = 0.2; this.barco = { x: 26.4, y: 0, z: 178, ry: 0, v: 0 }; this.corta((t) => [17, 4, 175.4, 20.8, 3.7, 180.6]); await this.pausa(1);
      await this.habla('bell', `
        ~ Estaba en el pantalán, a su hora, con la gorra puesta. Había barrido.
        ^aSubes el primero. ^nVera me ha dado hasta que lleguemos. Dice que en el continente me espera un coche. ^aLe he pedido que no pongan la sirena. Hay gaviotas criando.
        - Podía haberse ido anoche. Tenía un barco.
        ^p¿Y quién traería el pan?
        ~ Me tendió la mano para ayudarme a subir. Lo miré. La cogí. No sé por qué lo cuento. Para que conste.
      `); await g.ui.fade(true, '', 0.8); sfx('horn'); Object.assign(this.barco, { z: 210, dz: 1, v: 5, ry: 0, leo: [0.55, 1.65, 12.2], leoY: -1.2 }); this.pone({ bell: { lx: -0.7, lz: 12.2, ly: 1.2 } }); S.hour = 9; g.pposa = () => ({}); this.corta((t) => { const p = this.bor(0.4, 3.25, 15.4), r = this.bor(-0.1, 2.95, 12); return [...p, ...r]; }); await g.ui.fade(false, '', 0.8); g.talking = 'bell'; gana = await g.conversa(() => g.trama.careo(CAREOS.bell), 'bell'); if (!gana) { await g.ui.fade(true, '', 0.8); return; }
      const v = await this.habla('bell', `
        - ¿Y ahora?
        ^nAhora tú me dices. ^aEres el único al que no he ayudado nunca a bajar de verdad. Aquel primer día bajaste solo.
        ? «Va a contarlo usted. Entero. Con los cinco nombres.» | contar
        ? «No tengo nada más que decirle.» | callar
        ? «Mi madre me enseñó a no colgar antes de tiempo.» | quedar
      `); S.flags.final = v; if (v === 'contar') await this.habla('bell', '^t…Tom Abbott. Danny Harrow. Los Pike, que eran dos. Okafor.\n~ Se los sabía. En orden. Los repitió hasta el continente, moviendo los labios, como un niño que va a examinarse.\n^lLena. Ada. Victor.\n~ Ocho. Los contó con los dedos. Le sobraron dos y no supo qué hacer con ellos.'); else if (v === 'callar') await this.habla('bell', '~ Asintió. Me sirvió un café. Lo dejó a mi lado, en la barandilla, y se fue al timón.\n~ No me lo tomé. Llegó al continente frío y entero. Es lo más duro que le he hecho nunca a nadie.'); else await this.habla('bell', '~ Me quedé a su lado, en el puente, hasta el final. No hablamos. Él llevaba el timón y yo miraba la aguja.\n^l…Gracias.\n- No es por usted.\n^aYa lo sé, hijo. Por eso.');
      this.corta((t) => { const p = this.bor(-9 - t * 0.4, 4.6 + t * 0.1, 22), r = this.bor(0, 3, 6); return [...p, ...r]; }); await this.voz(['En el continente había un coche gris, sin sirena. El capitán bajó el último. Se dio la vuelta por costumbre, con el brazo tendido, por si alguien necesitaba ayuda.', 'No había nadie. Se quedó un momento así.', 'Yo levanté la mano. No la agité. La dejé quieta, como quien para un taxi.']); await g.ui.fade(true, '', 1.5); await g.ui.lee(['Volví en el mismo barco. Lo llevaba Sunny, cantando.']);
    }); this.barco = null; S.sala = null; g.sala = null; g.int.mete(null); P.pos.set(20, 2.35, 176); P.pos.y = g.G.col.ground(20, 176, 3.4, 1); P.yaw = P.md = PI; g.cam.yaw = 0; S.hour = Math.max(S.hour, gana ? 16.8 : 11); g.camara.corta(); if (gana) { S.flags.sinbell = 1; g.trama.principal && 0; } g.vec.reset(); await g.ui.fade(false, '', 1); if (!gana) return false;
  }
  async epilogo() {
    const g = this.g, S = g.S, W = innerWidth; const L = textoEpilogo(S); await this.rueda(async () => {
      g.musica = 'nada'; await g.ui.fade(true, '', 0.4); g.sala = null; g.int.mete(null); g.player.oculto = 1; S.hour = 17.4; audio.tema({ voz: 'piano', g: 0.12 }); const V = [viaje([-10, 9, 178], [6, 11, 172], [22, 6, 120], [24, 8, 110], 26), viaje([22, 4.4, 134], [15, 4.6, 131], [6, 4, 120], [2, 4.4, 108], 24), viaje([-34, 26, 66], [-28, 24, 60], [-14, 20, 50], [6, 22, 44], 24), viaje([120, 14, 40], [112, 18, 46], [148, 12, 14], [146, 14, 14], 26)]; let i = 0; for (const p of L) { this.corta(V[i++ % V.length]); await g.ui.fade(false, '', 1.2); await this.voz(p); await g.ui.fade(true, '', 1.2); }
      await this.creditos(); g.player.oculto = 0; audio.tema(null);
    }); g.sala = 'h306'; g.int.mete('h306'); const e = g.int.punto('h306', 'cama'); g.player.pos.set(e.x, 80, e.z); S.hour = 8; S.flags.fin = 1; g.camara.corta(); g.mode = 'play'; await g.ui.fade(false, '', 1); await g.piensa('~ La isla seguía allí. Yo también. Quedaban cosas por arreglar, gente por conocer y una hora entera por recorrer.\n~ No había más instrucciones. Me pareció una buena señal.');
  }
  creditos() { return new Promise((r) => { const g = this.g, d = document.createElement('div'); d.className = 'cred3'; d.innerHTML = `<div>${CREDITOS}</div>`; g.ui.layer.append(d); let f = 0; const k = (x) => (['ok', 'esc'].includes(x) && fin(), true), fin = () => { if (f) return; f = 1; g.ui.pop(k); d.classList.add('out'); setTimeout(() => { d.remove(); r(); }, 600); }; g.ui.push(k); d.onclick = fin; setTimeout(fin, g.auto ? 10 : 46000); }); }

  // ================= noches que no se cuentan =================
  // quedar con alguien: fundido, cada uno en su sitio, una cámara tranquila y lo que se diga
  // o: {sala, leo:{x,z,y,yaw,sit,pose}, con:{id:{x,z,y,yaw,sit,…}}, cam:[[x,y,z],[x,y,z],deriva], mus, hora}
  async cita(o, f) {
    const g = this.g, P = g.player, S = g.S, c0 = g.sala, xy = (e) => (o.sala ? this.sala(o.sala, e.x, e.y || 0, e.z) : [e.x, (e.y || 0) + (e.abs ? 0 : g.G.col.ground(e.x, e.z, 60, 60)), e.z]); await this.rueda(async () => {
      await g.ui.fade(true, '', 0.7); if (o.hora != null) S.hour = o.hora; if (o.sala !== undefined && o.sala !== c0) { g.sala = o.sala; g.int.mete(o.sala); } const L = xy(o.leo); P.pos.set(...L); P.yaw = P.p.yaw = o.leo.yaw || 0; g.pposa = () => ({ sit: o.leo.sit, ...(o.leo.pose || {}) }); const A = {}; for (const id in o.con) { const e = o.con[id], q = xy(e); A[id] = { ...e, x: q[0], y: q[1], z: q[2], yaw: e.yaw || 0 }; } this.pone(A); g.musica = o.mus || 'tristeza'; const [a, b, d = 0.02] = o.cam, base = o.sala ? null : L[1]; this.corta((t) => { const u = t * d, p = [a[0] + u, a[1], a[2] - u * 0.6]; return o.sala ? [...this.sala(o.sala, ...p), ...this.sala(o.sala, ...b)] : [p[0], base + p[1], p[2], b[0], base + b[1], b[2]]; }); await g.ui.fade(false, '', 0.9); await this.pausa(0.6); await f(this.A); g.ui.cierra(); await g.ui.fade(true, '', 0.7); });
    const F = o.fin; if (F) { g.sala = F.sala || null; g.int.mete(g.sala); const q = F.sala ? this.sala(F.sala, F.x, 0, F.z) : [F.x, g.G.col.ground(F.x, F.z, 60, 60), F.z]; P.pos.set(...q); } g.camara.corta(); await g.ui.fade(false, '', 0.7);
  }
  async noche(id, antes, despues, o = {}) { // la cámara se va a la ventana; lo demás es suyo
    const g = this.g, S = g.S, P = g.player; await this.rueda(async () => { g.musica = 'tristeza'; await g.ui.fade(true, '', 1.4); g.musica = 'nada'; await g.ui.lee(antes); sfx('clac'); await g.ui.lee(['…']); await g.ui.lee(despues); }); S.flags['amor_' + id] = S.day; const casa = o.sala || 'h306'; g.sala = casa; g.int.mete(casa); const e = g.int.punto(casa, o.sitio || (casa === 'h306' ? 'cama' : 'centro')); P.pos.set(e.x, e.y, e.z); P.yaw = P.md = e.yaw; await g.duerme({ h: o.h || 8.4, st: 1.05 }); const otras = AMORES.filter((k) => k !== id && S.flags['amor_' + k]); if (otras.length && !S.flags.dosvidas) { S.flags.dosvidas = S.day; await g.piensa(`~ Me vestí despacio. En alguna parte de la isla, ${NPCS[otras[0]].c} estaría abriendo una ventana.\n~ Una persona puede vivir dos vidas a la vez. No es cansancio, exactamente. Es contabilidad.`); }
  }
}
