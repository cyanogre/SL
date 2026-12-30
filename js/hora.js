// La hora que falta: de las tres a las cuatro, cuando se paran los relojes. Minutos perdidos, radio y sereno.
import * as THREE from '../vendor/three.module.min.js';
import { Person } from './actors.js';
import { Mesher } from './mesher.js';
import { heightAt, route } from './terrain.js';
import { waterLevel } from './fishing.js';
import { MINUTOS, MEJORAS, SERENO, ESCENAS, EPILOGO } from './historia.js';
import { AKI2 } from './amor.js';
import { PEAK } from './momentos.js';
import * as audio from './audio.js';
import { clamp, lerp, damp, dampAng, angDiff, rng } from './util.js';

const sfx = audio.sfx, wait = (ms) => new Promise((r) => setTimeout(r, ms)), PARADA = [-22, 114.3], MAX = 15;
const par = (t) => `<div class="esc">${t}</div>`;

export class Hora {
  constructor(g) {
    this.g = g; this.on = false; this.k = 0; this.lista = []; this.bolsa = []; this.T = this.T0 = 1; const G = g.G, scene = G.scene;
    // minutos: una esfera de reloj del tamaño de una galleta, encendida, con un hilo de luz hacia arriba
    this.hilo = new THREE.MeshBasicMaterial({ color: '#ffdf8f', transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide });
    const hg = new THREE.CylinderGeometry(0.045, 0.09, 1, 5, 1, true).translate(0, 0.5, 0); this.pool = Array.from({ length: MAX }, () => { const r = new THREE.Group(), m = new Mesher(); m.jitter = 0; m.tube(0.24, 0.24, 0.05, '#fff3c4', 0, 0, -0.025, { r: [Math.PI / 2, 0, 0], n: 14, mat: 'luz' }); m.add(new THREE.TorusGeometry(0.25, 0.035, 5, 16), '#e0a63a', 0, 0, 0, { mat: 'luz' }); for (const s of [-1, 1]) { m.box(0.035, 0.17, 0.02, '#4a3426', 0, 0, s * 0.035, { mat: 'luz' }); m.box(0.13, 0.035, 0.02, '#4a3426', 0.05, 0, s * 0.035, { mat: 'luz' }); } const b = m.build(G.mats), h = new THREE.Mesh(hg, this.hilo); r.add(b, h); r.userData = { b, h }; r.visible = false; scene.add(r); return r; });
    // el sereno: ropa prestada de tres personas y ninguna cara
    const p = (this.ser = new Person({ id: 'isamu', h: 1.12 })), mt = p.mesh.material.clone(); mt.color.set('#4d5a78'); p.mesh.material = mt; p.eyes.visible = p.mouth.visible = false; const f = new Mesher(); f.jitter = 0; f.tube(0.012, 0.012, 0.16, '#2a2c33', 0, -0.2, 0); f.box(0.17, 0.03, 0.17, '#2a2c33', 0, -0.24, 0); f.box(0.12, 0.17, 0.12, '#ffd27a', 0, -0.41, 0, { mat: 'luz' }); f.box(0.17, 0.03, 0.17, '#2a2c33', 0, -0.44, 0); p.hand.add(f.build(G.mats)); p.root.visible = false; scene.add(p.root);
    this.s = { pos: new THREE.Vector3(0, -50, 0), st: 'fuera', path: null, t: 0, v: 0, ve: 0 }; this.foco = new THREE.PointLight('#ffc56b', 0, 20, 1.3); scene.add(this.foco);
    const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'), gr = x.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, '#ffd98a'); gr.addColorStop(0.35, '#a8722c'); gr.addColorStop(1, '#000'); x.fillStyle = gr; x.fillRect(0, 0, 32, 32); this.halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); this.halo.scale.setScalar(3.4); this.halo.visible = false; scene.add(this.halo);
    // los dos de la roca, más claros que la noche
    const claro = new THREE.MeshBasicMaterial({ color: '#8fc3cd' }); this.dos = [['aoi', 0.95], ['mio', 0.84]].map(([id, h]) => { const q = new Person({ id, h }); q.mesh.material = claro; q.mesh.castShadow = false; q.eyes.visible = q.mouth.visible = q.lines[0].visible = false; q.root.visible = false; scene.add(q.root); return q; });
    // cada minuto, en el hueco libre más cercano a donde lo perdió su dueño
    this.sitio = MINUTOS.map((m) => { for (let d = 0; d < 9; d += 0.4) for (let i = 0; i < (d ? 12 : 1); i++) { const a = i * 0.524 + d, x = m.x + Math.cos(a) * d, z = m.z + Math.sin(a) * d; if (!G.col.blocked(x, z, 0.5) && heightAt(x, z) > waterLevel(x, z) - 0.1 && (heightAt(x, z) > 0.4 || G.col.ground(x, z, 3, 1) > 1)) return [x, z]; } return [m.x, m.z]; });
  }
  get min() { return this.g.S.min; }
  puede() { const S = this.g.S; return !!S.inv.radio && S.flags.fin !== 'devolver'; }
  mejora(n) { return this.min.length >= n; }
  dura() { return 160 + (this.mejora(10) ? 45 : 0) + (this.mejora(31) ? 75 : 0) + (this.g.S.flags.cafe?.day === this.g.S.day ? this.g.S.flags.cafe.s : 0); }

  // ---------- entrar y salir ----------
  // desde: 'casa' (quedarse en vela), 'nao' (la noche encima de la tienda), 'aqui' (pillado fuera), 'primera'
  async entrar(desde = 'casa') {
    const g = this.g, S = g.S, P = g.player, ui = g.ui, pr = desde === 'primera'; g.mode = 'cut'; if (desde === 'casa' && S.flags.naoT === 1) { desde = 'nao'; S.flags.naoT = 2; } if (S.hour >= 5) { S.day++; g.forageDay(); } S.flags.hn = S.day; g.apear?.(true);
    if (desde === 'aqui') { sfx('clac'); await wait(500); } else { await ui.fade(true, pr ? '' : '<p class="hr">02:59</p>'); if (pr) await this.leer(ESCENAS.despertar); else { await wait(800); sfx('clac'); document.querySelector('#fade').innerHTML = '<p class="hr">03:00</p>'; await wait(900); if (desde === 'nao') await this.leer(ESCENAS.naoTres); } }
    if (desde === 'nao') { P.pos.set(38, 2.3, 109.4); P.yaw = 0; } else if (desde !== 'aqui') { P.pos.set(-30, heightAt(-30, 104.4) + 0.1, 104.4); P.yaw = 0; } if (desde !== 'aqui') { g.cam.yaw = Math.PI + 0.3; g.cam.pitch = 0.2; g.cam.snap = 1; P.swim = false; P.vy = 0; }
    S.hour = 3; g.rain = 0; this.on = true; this.pr = pr; this.bolsa = []; this.T0 = this.T = this.dura(); this.avisos = 0; g.sit = null; P.st = g.maxSt(); P.tired = false; if (!pr) this.sembrar(); this.poner(pr ? 'fuera' : 'patrulla'); g.sync(); g.save(); if (desde !== 'aqui') { this.k = 1; await ui.fade(false); } g.mode = 'play';
    if (pr) { this.tel = 1; await g.narr(ESCENAS.fuera); } else if (!S.flags.horaIn) { S.flags.horaIn = 1; await g.narr(['Las tres. Las ranas se callaron a la vez, como cuando entra alguien en una habitación.', 'La radio hacía un ruido de fritura. Al girarla hacia el camino, menos. Al girarla hacia la escuela, más. Alguien había perdido un minuto por allí.']); ui.toast('Gira la cámara: la señal sube hacia donde hay un minuto', 'radio'); }
  }
  async leer(t, o = {}) { const g = this.g; await g.ui.leer(t, o); } // texto a pantalla completa, sobre negro
  // o.a: 'aqui' (el mundo sigue), 'cama' (amanece en casa)
  async salir(a = 'aqui', antes) {
    const g = this.g, S = g.S, P = g.player; if (!this.on) return; if (S.flags.naoT === 2) { S.flags.naoT = 3; if (a !== 'pillado') { a = 'cama'; antes = ESCENAS.naoCuatro; } } if (this.bolsa.length && a !== 'pillado') this.guardar(true); g.mode = 'cut'; if (a !== 'aqui') { await g.ui.fade(true, ''); if (antes) await this.leer(antes); }
    this.on = false; this.tel = 0; this.lista = []; this.bolsa = []; for (const r of this.pool) r.visible = false; this.poner('fuera'); for (const q of this.dos) q.root.visible = false; S.hour = 4.02; g.sit = null; g.cut = null; g.vil.reset(); g.sync();
    if (a === 'aqui') { sfx('clac'); setTimeout(() => sfx('frog'), 400); g.mode = 'play'; g.save(); g.ui.toast('Las cuatro y un minuto'); return; } await g.amanecer();
  }
  sembrar() { // qué minutos se han caído esta noche
    const S = this.g.S, R = rng(S.seed + S.day * 57), P = this.g.player.pos, tengo = new Set(S.min), quedan = MINUTOS.map((m, i) => i).filter((i) => !tengo.has('m' + i) && (i < 59 || S.min.length >= 59)).map((i) => ({ i, id: 'm' + i, t: MINUTOS[i].t, x: this.sitio[i][0], z: this.sitio[i][1], o: R() })); const cerca = [...quedan].sort((a, b) => Math.hypot(a.x - P.x, a.z - P.z) - Math.hypot(b.x - P.x, b.z - P.z)).slice(0, 4);
    this.lista = [...cerca, ...quedan.filter((m) => !cerca.includes(m)).sort((a, b) => a.o - b.o)].slice(0, MAX); this.lista.forEach((m, k) => { m.y = this.g.G.col.ground(m.x, m.z, Math.max(0, heightAt(m.x, m.z)) + 2.6, 0); m.r = this.pool[k]; m.r.position.set(m.x, m.y + 0.95, m.z); m.r.visible = true; });
  }
  quitar(m) { m.r.visible = false; this.lista.splice(this.lista.indexOf(m), 1); }
  async coger(m) { const g = this.g; this.quitar(m); this.bolsa.push(m.id); sfx('minuto'); g.buzz(30); g.amb.sparkle(m.x, m.y + 1, m.z, '#ffdf8f', 16); await g.narr(m.t, null, 'min'); if (!this.on) return this.guardar(); }
  // los minutos sólo cuentan cuando están a salvo: en la parada o al dar las cuatro
  guardar(quieto) {
    const g = this.g, S = g.S, n = this.bolsa.length; if (!n) return 0; const a = S.min.length; for (const id of this.bolsa) if (!S.min.includes(id)) S.min.push(id); this.bolsa = []; const b = S.min.length; if (!quieto) sfx('guardar'); g.ui.toast(`${n} ${n === 1 ? 'minuto' : 'minutos'} a salvo. El reloj marca las ${b >= 60 ? '4:00' : '3:' + String(b).padStart(2, '0')}`, 'radio'); for (const [k, t, d] of MEJORAS) if (a < k && b >= k) g.ui.mejora(k, t, d); this.pend = b; g.event('minuto'); g.save(); return n;
  }

  // ---------- el sereno ----------
  poner(st) { const s = this.s; s.st = st; s.path = null; s.t = 0; s.v = 0; const f = st === 'fuera'; this.ser.root.visible = this.halo.visible = !f; if (f) { s.pos.y = -50; this.foco.intensity = 0; return; } if (st === 'patrulla') { const P = this.g.player.pos, L = [[-88, 100], [98, 56], [58, -74], [10, 50], [-73, -64], [-22, 112], [20, 126]].filter((p) => Math.hypot(p[0] - P.x, p[1] - P.z) > 60), p = L[(Math.random() * L.length) | 0] || [58, -74]; s.pos.set(p[0], heightAt(...p), p[1]); } }
  ve(d) { // ¿me ve? de cerca oye; de lejos hace falta que mire hacia aquí
    const g = this.g, P = g.player, s = this.s, a = Math.abs(angDiff(this.ser.yaw, Math.atan2(P.pos.x - s.pos.x, P.pos.z - s.pos.z))), m = this.mejora(16) ? 0.62 : 1, ruido = g.bici ? 1.5 : P.speed > 5.5 ? 1.15 : P.speed > 0.5 ? 0.8 : 0.5; return d < 4.2 * ruido * m || (d < 15 * m * (0.6 + 0.4 * ruido) && a < 0.75);
  }
  sereno(dt) {
    const g = this.g, P = g.player, s = this.s, col = g.G.col, d = Math.hypot(P.pos.x - s.pos.x, P.pos.z - s.pos.z), libre = ['quedar'].includes(g.S.flags.fin); if (s.st === 'fuera') return; let v = 0; s.t += dt;
    const seguro = Math.hypot(P.pos.x - PARADA[0], P.pos.z - PARADA[1]) < 4.5;
    if (s.st === 'patrulla' || s.st === 'barre') {
      if (s.st === 'barre') { if (s.t > 5.5) { const m = s.m; if (this.lista.includes(m)) { this.quitar(m); if (this.mejora(23) || d < 40) g.ui.toast('El sereno ha barrido un minuto'); } s.m = null; s.st = 'patrulla'; } }
      else { if (!s.path?.length) { const L = this.lista.map((m) => [Math.hypot(m.x - s.pos.x, m.z - s.pos.z), m]).filter((e) => e[0] > 1).sort((a, b) => a[0] - b[0]), m = L.length ? L[(Math.random() * Math.min(3, L.length)) | 0][1] : null, q = m ? [m.x, m.z] : [[20, 112], [-62, 21], [98, 56], [10, 50]][(Math.random() * 4) | 0]; s.m = m; s.path = route(s.pos.x, s.pos.z, q[0], q[1]); } v = 3; this.camina(dt, v); if (!s.path.length) { s.t = 0; if (s.m && this.lista.includes(s.m) && Math.hypot(s.m.x - s.pos.x, s.m.z - s.pos.z) < 1.5) s.st = 'barre'; } }
      if (!libre && !seguro && !P.swim) { s.ve = clamp(s.ve + (this.ve(d) ? dt * (d < 6 ? 3 : 1.5) : -dt * 0.6)); if (s.ve >= 1) { s.st = 'persigue'; s.t = 0; sfx('alto'); g.ui.toast('«Oiga. Usted.»'); g.buzz(60); } } else s.ve = Math.max(0, s.ve - dt);
    } else if (s.st === 'persigue') {
      s.ve = 1; const a = Math.atan2(P.pos.x - s.pos.x, P.pos.z - s.pos.z); v = 6.15; const x0 = s.pos.x, z0 = s.pos.z; s.pos.x += Math.sin(a) * v * dt; s.pos.z += Math.cos(a) * v * dt; col.resolve(s.pos, 0.35); if (heightAt(s.pos.x, s.pos.z) < 0.1 && col.ground(s.pos.x, s.pos.z, s.pos.y + 1) < 1) { s.pos.x = x0; s.pos.z = z0; } this.ser.yaw = dampAng(this.ser.yaw, a, 9, dt); s.per = d > 19 || P.swim || seguro ? (s.per || 0) + dt : 0; if (seguro || s.per > 1.4) { s.st = 'patrulla'; s.path = null; s.ve = 0; s.per = 0; g.ui.toast(seguro ? 'En la parada no puede detenerme' : 'El sereno ha perdido la pista'); } else if (d < 1.25 && Math.abs(P.pos.y - s.pos.y) < 2) { this.pillado(); return; }
    }
    s.v = damp(s.v, v, 8, dt); s.pos.y = damp(s.pos.y, Math.max(col.ground(s.pos.x, s.pos.z, s.pos.y + 0.8, 0.9), heightAt(s.pos.x, s.pos.z)), 12, dt); this.pinta(dt, { speed: s.v, sweep: s.st === 'barre', look: [0, 0] });
  }
  camina(dt, v) { const s = this.s; let L = v * dt; while (L > 0 && s.path.length) { const [x, z] = s.path[0], dx = x - s.pos.x, dz = z - s.pos.z, D = Math.hypot(dx, dz); if (D < 0.15) { s.path.shift(); continue; } const k = Math.min(D, L); s.pos.x += (dx / D) * k; s.pos.z += (dz / D) * k; L -= k; this.ser.yaw = dampAng(this.ser.yaw, Math.atan2(dx, dz), 5, dt); } }
  pinta(dt, a) { const p = this.ser, s = this.s, y = s.pos.y + 0.95, h = [s.pos.x + Math.cos(p.yaw) * 0.32 + Math.sin(p.yaw) * 0.2, s.pos.z - Math.sin(p.yaw) * 0.32 + Math.cos(p.yaw) * 0.2]; p.root.position.copy(s.pos); p.root.visible = true; p.update(dt, a); this.foco.position.set(h[0], y, h[1]); this.foco.intensity = damp(this.foco.intensity, s.st === 'banco' ? 2.5 : 11, 4, dt); this.halo.visible = true; this.halo.position.set(h[0], y - 0.1, h[1]); this.halo.scale.setScalar(s.st === 'persigue' ? 3.4 : s.st === 'banco' ? 1.1 : 2.1); }
  async pillado() {
    const g = this.g, n = this.bolsa.length; this.bolsa = []; g.S.flags.pil = (g.S.flags.pil || 0) + 1; sfx('snap'); g.buzz(200); const P = g.player.pos, s = this.s; this.ser.yaw = Math.atan2(P.x - s.pos.x, P.z - s.pos.z); await this.habla(SERENO.pillado[(g.S.flags.pil - 1) % 3], n ? undefined : null); await this.salir('pillado', [n ? `Me desperté en casa con los bolsillos del revés. ${n === 1 ? 'El minuto ya no estaba' : `Los ${n} minutos ya no estaban`}. Habría que volver a buscarlos otra noche.` : 'Me desperté en casa, con los zapatos puestos y arena en la sábana.']);
  }
  habla(l) { const g = this.g; g.mode = 'dialog'; const P = g.player.pos, s = this.s; g.player.yaw = Math.atan2(s.pos.x - P.x, s.pos.z - P.z) || g.player.yaw; g.talkCam = 'sereno'; return g.ui.say('sereno', l).then((r) => { g.talkCam = null; if (g.mode === 'dialog') g.mode = 'play'; return r; }); }

  // ---------- cada fotograma ----------
  update(dt) {
    const g = this.g, S = g.S, P = g.player; this.k = damp(this.k, this.on ? 1 : 0, this.on ? 3 : 1.6, dt); g.pass.m.uniforms.hora.value = this.k; const juega = g.mode === 'play';
    this.hilo.opacity = this.mejora(50) ? 0.6 : 0.34; const alto = this.mejora(50) ? 34 : 4.5; for (const m of this.lista) { const u = m.r.userData; u.b.rotation.y = g.time * 1.6 + m.i; m.r.position.y = m.y + 0.95 + Math.sin(g.time * 2 + m.i) * 0.07; u.h.scale.set(1, alto, 1); }
    if (!this.on) { this.sueltos(); return; } S.hour = 3; if (juega || g.mode === 'sit') P.st = Math.max(P.st, g.maxSt() * 0.6);
    // teléfono que suena: once veces y vuelta a empezar
    if (this.tel) { if ((this.telT = (this.telT ?? 0) - dt) < 0) { this.telT = 3.1; if (g.mode === 'play' || g.mode === 'dialog') sfx('tel', clamp(1.15 - Math.hypot(P.pos.x + 7.4, P.pos.z - 136) / 60, 0.12, 1)); } }
    if (juega && !this.pr) {
      this.T -= dt; if (this.T < 20 && !this.avisos) { this.avisos = 1; g.ui.toast('Van a dar las cuatro'); sfx('tic'); } if (this.T <= 0) return void this.salir('aqui');
      for (const m of this.lista) if (Math.hypot(m.x - P.pos.x, m.z - P.pos.z) < 1.35 && Math.abs(m.y - P.pos.y) < 2.4) { this.coger(m); break; }
      if (g.paso('roca') && Math.hypot(P.pos.x + 97, P.pos.z + 18) < 12) return void this.roca();
    }
    if (juega && !this.pr && !this.oyo && g.S.done.includes('pilas') && !g.S.q.parte && !g.S.done.includes('parte') && this.T < this.T0 - 14 && this.s.st !== 'persigue' && !g.ui.keys.length) { this.oyo = 1; return void g.esc.radio(); }
    if (juega) this.sereno(dt); else if (['dialog', 'cut', 'sit'].includes(g.mode) && this.s.st !== 'fuera') this.pinta(dt, { sit: this.s.st === 'banco', talk: g.talking === 'sereno' && g.mouth && !g.narrating });
    this.sintoniza(dt, juega); if (this.dos[0].root.visible) for (const q of this.dos) q.update(dt, {});
  }
  // tras devolver la hora, los minutos siguen cayéndose: se encuentran en noches corrientes
  sueltos() { const g = this.g, S = g.S; if (S.flags.fin !== 'devolver' || S.min.length >= 60) return; const n = (S.hour > 22 || S.hour < 5) && g.mode !== 'title'; if (n && !this.lista.length && this.nn !== S.day) { this.nn = S.day; this.sembrar(); } if (!n && this.lista.length) { this.lista = []; for (const r of this.pool) r.visible = false; } if (n && g.mode === 'play') { const P = g.player.pos; for (const m of this.lista) if (Math.hypot(m.x - P.x, m.z - P.z) < 1.35 && Math.abs(m.y - P.y) < 2.4) { this.coger(m); break; } this.sintoniza(0.016, true); } }
  sintoniza(dt, on) { // antena direccional: sube al apuntar la cámara hacia el minuto más próximo
    const g = this.g, P = g.player.pos, R = this.mejora(5) ? 125 : 62; let b = null, bd = 1e9; for (const m of this.lista) { const d = Math.hypot(m.x - P.x, m.z - P.z); if (d < bd) { bd = d; b = m; } } let s = 0; if (b && on) { const a = Math.abs(angDiff(g.cam.yaw + Math.PI, Math.atan2(b.x - P.x, b.z - P.z))); s = clamp(1.12 - bd / R) * (bd < 5 ? 1 : 0.35 + 0.65 * clamp(1.15 - a / 1.5)); } this.sig = damp(this.sig || 0, s, 7, dt); audio.radio(on ? 0.35 + this.sig : 0, this.sig); this.cerca = b; this.cd = bd;
  }
  silencio() { audio.radio(0, 0); }

  // ---------- la parada, la cabina, la barca ----------
  async parada(e) {
    const g = this.g, S = g.S, P = g.player, s = this.s; g.apear?.(true); g.mode = 'dialog'; g.sit = { x: e.sx - 0.55, z: e.sz, y: e.y - 0.02, ry: e.ry, out: [e.x, e.z] }; P.pos.set(g.sit.x, g.sit.y, g.sit.z); P.yaw = e.ry; g.cam.yaw = e.ry + 0.5; g.cam.pitch = 0.12; g.cam.snap = 1; s.st = 'banco'; s.path = null; s.ve = 0; s.pos.set(e.sx + 0.6, e.y - 0.02, e.sz); this.ser.yaw = e.ry; this.foco.intensity = 2.5; await wait(350);
    const di = (l) => g.ui.say('sereno', l);
    if (g.paso('firma')) { await di(ESCENAS.firma); const r = await g.ui.say(null, 'Dos casillas. El lápiz estaba atado con una cuerda, como en los bancos.', [{ t: 'Devolver la hora', v: 'devolver' }, { t: 'Quedármela', v: 'quedar' }, { t: 'Todavía no', v: 0 }]); if (r) { S.flags.fin = r; await di(ESCENAS[r]); await this.firma(r, e); this.guardar(true); g.sit = null; await g.event('firma'); return g.epilogo(r); } }
    else if (g.paso('parada')) { await di(SERENO.parada); g.event('parada'); } else if (S.flags.fin === 'quedar' && !S.flags.tras) { S.flags.tras = 1; await di(SERENO.tras); } else { const i = (S.flags.banco = (S.flags.banco || 0) + 1) - 1; if (this.bn !== S.day || !this.bolsa.length) await di(SERENO.banco[i % SERENO.banco.length]); this.bn = S.day; }
    const n = this.guardar(); if (n) await wait(500); if (S.min.length >= 60 && !S.flags.aki) return this.aki();
    const r = await g.ui.say(null, `Quedaba${Math.round(this.T) === 1 ? '' : 'n'} ${Math.floor(this.T / 60) ? `${Math.floor(this.T / 60)} min y ` : ''}${Math.max(0, Math.round(this.T % 60))} s de una hora que no existe.`, [{ t: 'Volver a salir', v: 0 }, { t: 'Irme a la cama', v: 1 }]); g.sit = null; P.pos.set(e.x, heightAt(e.x, e.z) + 0.2, e.z); g.cam.snap = 1; if (r) return this.salir('cama', ESCENAS.cuatro); s.st = 'patrulla'; s.pos.set(e.sx + 9, heightAt(e.sx + 9, 111), 111); s.path = route(s.pos.x, s.pos.z, 98, 56); g.mode = 'play';
  }
  async firma(r, e) { // lo que queda en el banco
    const g = this.g, x = e.sx, z = e.sz, y = e.y; g.mode = 'cut'; if (r === 'devolver') { audio.calla(1); this.poner('fuera'); sfx('clac'); } const a0 = e.ry + 0.7; g.cut = (t) => { const a = a0 - t * 0.008, d = 5.2 + t * 0.05; return [x + Math.sin(a) * d, y + 1.6 + t * 0.02, z + Math.cos(a) * d, x, y + 0.9, z]; }; g.cutT = 0; await wait(900); if (r === 'devolver') { audio.calla(0); audio.tema({ voz: 'vibra', g: 0.1, silba: 1 }); await g.ui.leer(PEAK.devolver, { op: 1 }); } else for (let i = 0; i < PEAK.quedar.length; i++) { sfx('tel', 0.5); await wait(900); await g.ui.leer([PEAK.quedar[i]], { op: 1 }); }
    await wait(900); audio.tema(null); g.cut = null;
  }
  async aki() { const g = this.g; g.S.flags.aki = 1; g.sit = null; g.mode = 'cut'; await g.ui.fade(true, ''); await this.leer(g.S.done.includes('filtros') ? AKI2 : EPILOGO.aki, { fin: 1 }); await this.salir('cama'); }
  async cabina() {
    const g = this.g, S = g.S;
    if (g.paso('cabina')) { this.tel = 0; await g.narr(ESCENAS.cabina); const P = g.player.pos, s = this.s; s.pos.set(P.x + 2.6, P.y, P.z + 0.6); this.poner('habla'); s.pos.y = P.y; this.ser.yaw = Math.atan2(P.x - s.pos.x, P.z - s.pos.z); await this.habla(SERENO.primera); this.pr = false; g.mode = 'cut'; await g.ui.fade(true, ''); await this.leer(ESCENAS.cuatro); await g.event('cabina'); return this.salir('cama'); }
    if (g.paso('llamada') && this.min.length + this.bolsa.length >= 7) { this.guardar(true); return this.llamada(); } if (g.paso('llamada')) return g.narr('El reloj de la plaza marcaba las tres y poco. Aquí no sonaba nada. Todavía no eran y siete.');
    if (S.flags.fin === 'quedar') { const r = await g.narr('Sonaba. La misma llamada de todas las noches.', [{ t: 'Descolgar', v: 1 }, { t: 'Dejarlo sonar', v: 0 }]); if (r) return this.llamada(true); sfx('tel', 1); return g.narr('Lo escuché entero. Once tonos. Después el silencio volvió a sentarse donde estaba.'); }
    return g.narr('Descolgué. Había tono. Un tono larguísimo, de los que no esperan a nadie.');
  }
  async llamada(otra) {
    const g = this.g, ui = g.ui, P = g.player.pos, m = (t) => ui.leer(t, { op: 1 }); g.mode = 'cut'; this.poner('fuera'); const x = -8.8, z = 136; g.cut = (t) => { const a = 0.5 + t * 0.012; return [x + Math.sin(a) * (5.4 - Math.min(1.6, t * 0.03)), 3.6, z + Math.cos(a) * (5.4 - Math.min(1.6, t * 0.03)), x + 0.4, 3.5, z]; }; g.cutT = 0; P.set(x + 1.25, 2.2, z); g.player.yaw = -Math.PI / 2; sfx('tel', 1); await wait(1700); sfx('tel', 1); await wait(1500);
    await m(ESCENAS.llamada1); let r = await ui.leer([], { op: 1, o: [{ t: '«No. Estoy aquí.»', v: 'aqui' }, { t: '«No salgas.»', v: 'salgas' }, { t: '«Perdona que no lo cogiera.»', v: 'perdon' }] }); g.S.flags.llam = r; await m(ESCENAS.llamadaR[r]); await m(ESCENAS.llamada2); r = await ui.leer([], { op: 1, o: [{ t: '«Una y cuarto.»', v: 'cuarto' }, { t: '«Una y media.»', v: 'media' }] }); await m(ESCENAS.llamadaA[r]); sfx('coin'); await m(ESCENAS.llamada3); await g.esc.colgar(); if (!otra) await m(ESCENAS.llamada4); if (otra) { g.cut = null; g.cam.snap = 1; g.mode = 'play'; return; } await g.event('llamada'); g.cut = null; await this.salir('cama', ESCENAS.cuatro);
  }
  async mar() { // la salida en barca: la cámara sigue al «Haruko» por un mar sin olas
    const g = this.g, h = g.G.world.haruko, o = h.position.clone(), ry = h.rotation.y, P = g.player; g.mode = 'cut'; this.guardar(true); this.poner('fuera'); await g.ui.fade(true, ''); P.pos.set(o.x, 0, o.z); this.barca = 1; const t0 = g.time, pos = (t) => { const k = clamp(t / 46), e = k * k * (3 - 2 * k); return [lerp(57, -40, e) + Math.sin(e * 3.1) * 40, lerp(166, 214, Math.sin(e * Math.PI * 0.5))]; }; this.navega = () => { const t = g.time - t0, [x, z] = pos(t), [x1, z1] = pos(t + 0.5); h.position.set(x, -0.2, z); if (Math.hypot(x1 - x, z1 - z) > 0.01) h.rotation.y = Math.atan2(x1 - x, z1 - z); const p = P.p; P.pos.set(x, 0.28, z); P.yaw = h.rotation.y; };
    g.cut = (t) => { const p = h.position, a = h.rotation.y + Math.PI + 0.5 + Math.sin(t * 0.05) * 0.5; return [p.x + Math.sin(a) * 9.5, 2.6 + Math.sin(t * 0.04) * 0.6, p.z + Math.cos(a) * 9.5, p.x + Math.sin(h.rotation.y) * 3, 2.1, p.z + Math.cos(h.rotation.y) * 3]; }; g.cutT = 0; await g.ui.fade(false); sfx('motor'); const L = ESCENAS.mar; await g.ui.leer(L.slice(0, 2), { op: 1 }); audio.radio(0.5, 0.4); await g.ui.leer(L.slice(2, 3), { op: 1 }); audio.radio(0, 0); for (let i = 0; i < 3; i++) setTimeout(() => sfx('silbato', 0.35), i * 420); await wait(1900); await g.ui.leer(L.slice(3, 5), { op: 1 });
    await g.ui.fade(true, ''); this.navega = null; this.barca = 0; h.position.copy(o); h.rotation.y = ry; g.cut = null; P.pos.set(54.4, 2.3, 154.5); await this.leer(L.slice(5)); await g.event('mar'); // y a las cuatro y cuatro, la tienda
    await this.leer(ESCENAS.nao); const r = await g.ui.leer([], { o: [{ t: 'Subir', v: 'si' }, { t: 'Terminar el té y volver a casa', v: 'no' }] }); g.S.flags.nao = r; g.friend('nao', r === 'si' ? 6 : 2); await this.leer(ESCENAS.naoR[r]); if (r === 'si') g.S.flags.naoT = 1; await this.salir('cama');
  }
  async roca() {
    const g = this.g, P = g.player.pos, [a, b] = this.dos, y = heightAt(-98.6, -20.4); this.guardar(true); this.poner('fuera'); g.mode = 'cut'; a.root.position.set(-99, heightAt(-99, -21), -21); a.yaw = 0.9; b.root.position.set(-98, heightAt(-98, -20.3), -20.3); b.yaw = 0.9 + Math.PI; a.root.visible = b.root.visible = true; g.cut = (t) => { const k = 0.75 + t * 0.01; return [-98.5 + Math.sin(k) * 6.4, y + 2.3, -20.6 + Math.cos(k) * 6.4, -98.5, y + 1.15, -20.6]; }; g.cutT = 0; const L = ESCENAS.roca; await g.ui.leer(L.slice(0, 6), { op: 1 }); a.root.visible = false; await g.ui.leer(L.slice(6), { op: 1 }); b.root.visible = false; sfx('minuto'); g.cut = null; g.cam.snap = 1; g.mode = 'play'; this.poner('patrulla'); await g.event('roca');
  }
}
