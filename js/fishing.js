// Pesca: lanzar, esperar la picada y recoger controlando la tensión.
import { pez3d, tiene, colea } from './pez3d.js';
import { pica } from './locales.js';
import * as THREE from '../vendor/three.module.min.js';
import { Mesher } from './mesher.js';
import { makeRod } from './actors.js';
import { FISH, FISHMAP } from './data.js';
import { heightAt, inPond, POND } from './terrain.js';
import { clamp, lerp } from './util.js';
import { sfx } from './audio.js';

export function waterLevel(x, z) { return inPond(x, z) ? POND.level : 0; }
export function zoneAt(x, z) { if (waterLevel(x, z) > 1) return 'estanque'; if (x > -14 && x < 78 && z > 138) return 'puerto'; if (x < -84 && z > 18) return 'playa'; return 'cabo'; }
export class Fishing {
  constructor(game) {
    this.g = game; this.state = null; const m = new Mesher(); m.jitter = 0; m.sph(0.09, '#fff', 0, -0.02, 0); m.sph(0.092, '#e2432f', 0, 0.02, 0, { s: [1, 0.8, 1] }); m.tube(0.012, 0.012, 0.16, '#33252b', 0, 0.07, 0); this.bob = m.build(game.G.mats); this.bob.scale.setScalar(1.5); this.bob.visible = false; game.G.scene.add(this.bob);
    this.lg = new THREE.BufferGeometry(); this.lg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(14 * 3), 3)); this.line = new THREE.Line(this.lg, new THREE.LineBasicMaterial({ color: '#f4fbff', transparent: true, opacity: 0.85 })); this.line.frustumCulled = false; this.line.visible = false; game.G.scene.add(this.line); this.cana = makeRod(); this.fishM = null; this.vb = new THREE.Vector3();
  }
  spot() { // ¿hay agua delante?
    const p = this.g.player; if (p.swim || !p.ground) return null; for (const d of [7.4, 6.2, 5, 3.8]) { const x = p.pos.x + Math.sin(p.yaw) * d, z = p.pos.z + Math.cos(p.yaw) * d, l = waterLevel(x, z); if (l - heightAt(x, z) > 0.55 && p.pos.y - l < 5.5 && p.pos.y > l - 0.3 && !this.g.G.col.near(x, z).some((s) => !s.off && s.hx && s.y1 > l && Math.abs((x - s.x) * s.c - (z - s.z) * s.s) < s.hx && Math.abs((x - s.x) * s.s + (z - s.z) * s.c) < s.hz)) return { x, z, l, zone: zoneAt(x, z) }; } return null;
  }
  rod() { const n = this.g.mover.niv('manos'); return [(1 - n * 0.038) * (this.g.S.inv.sedal ? 0.78 : 1), 1 + n * 0.055]; } // lo que mejora es la mano; el sedal trenzado perdona más
  farol() { const S = this.g.S; return S.inv.farol && (S.hour >= 18.5 || S.hour < 6); } // de noche, el farol los trae antes y trae otros
  start(sp) { this.sp = sp; this.state = 'cast'; this.t = 0; this.nd = 0; const r = this.cana; this.g.player.p.hand.add(r); this.r = r; this.plop = 0; sfx('cast'); this.g.ui.fishTip('…'); }
  pick() {
    const g = this.g, S = g.S, z = this.sp.zone, h = S.hour, rain = g.rain > 0.4, luck = (1 + g.mover.niv('ojo') * 0.05) * 1.25 * (this.farol() ? 1.7 : 1) * pica(S); if (Math.random() < 0.06) return ['bota', 'vidrio', 'chatarra'][(Math.random() * 3) | 0];
    const L = FISH.filter((f) => f.z.includes(z) && (!f.hr || (f.hr[0] < f.hr[1] ? h >= f.hr[0] && h < f.hr[1] : h >= f.hr[0] || h < f.hr[1]) || (rain && z === 'estanque')) && (!f.c0 || g.cap() >= f.c0)), W = L.map((f) => (f.w >= 5 ? f.w : f.w * luck)); let k = Math.random() * W.reduce((a, b) => a + b, 0); for (let i = 0; i < L.length; i++) if ((k -= W[i]) <= 0) return L[i].id; return L[0].id;
  }
  press() { if (this.state === 'wait') { sfx('reel'); this.g.ui.fishTip('Demasiado pronto'); this.end(); } else if (this.state === 'bite') this.hook(); }
  hook() { this.state = 'reel'; this.t = 0; this.T = 0.25; this.P = 0.32; const f = FISHMAP[this.id]; this.dif = f ? f.dif : 1; this.run = 0; this.nx = 1.6; sfx('splash'); this.g.amb.splash(this.sp.x, this.sp.l, this.sp.z, 18); this.g.ui.excl(false); this.g.ui.reel(true, f ? this.id : null); }
  update(dt, hold) {
    if (!this.state) return; const g = this.g, sp = this.sp, p = g.player, st = this.state; this.t += dt; const tip = this.r.localToWorld(this.vb.copy(this.r.userData.tip)).clone(); let bx = sp.x, by = sp.l + 0.02 + Math.sin(g.time * 2.4) * 0.025, bz = sp.z, sag = 0.7;
    if (st === 'cast') { const u = clamp((this.t - 0.28) / 0.55); bx = lerp(tip.x, sp.x, u); bz = lerp(tip.z, sp.z, u); by = lerp(tip.y, sp.l, u) + Math.sin(u * Math.PI) * 1.5; if (u >= 1) { this.state = 'wait'; this.t = 0; this.id = this.pick(); this.wait = (2.2 + Math.random() * 5) * 0.75 * (this.farol() ? 0.6 : 1) / pica(g.S) * (g.rain > 0.4 ? 0.8 : 1); this.nib = Math.random() < 0.6 ? this.wait * (0.35 + Math.random() * 0.35) : 99; sfx('plop'); g.amb.splash(sp.x, sp.l, sp.z, 9, 0.6); g.ui.fishTip('Esperar a que se hunda el corcho'); } }
    if (st === 'wait') { if (Math.abs(this.t - this.nib) < 0.16) by -= 0.09; if (this.t > this.nib && !this.nd) { this.nd = 1; sfx('nib'); } if (this.t > this.wait) { this.state = 'bite'; this.t = 0; sfx('bite'); g.amb.splash(sp.x, sp.l, sp.z, 12, 0.9); g.ui.excl(true); g.take('cebo', 1, true); g.ui.fishTip('¡Ahora!'); g.buzz(60); } }
    if (st === 'bite') { by -= 0.24 + Math.random() * 0.05; if (this.t > 1.15 - (FISHMAP[this.id]?.dif || 1) * 0.05) { g.ui.excl(false); g.ui.fishTip(`Se ha comido el cebo. Quedan ${g.S.inv.cebo || 0}`); this.end(); return; } }
    if (st === 'reel') {
      const R = this.rod(), D = this.dif; if ((this.nx -= dt) < 0) { this.run = !this.run; this.nx = this.run ? 0.55 + Math.random() * 0.35 * D : 1.4 + Math.random() * (3.2 - D * 0.35); if (this.run) g.amb.splash(bx, sp.l, bz, 12); }
      if (hold) { this.T += (0.34 + D * 0.045 + (this.run ? 0.75 + D * 0.12 : 0)) * R[0] * dt; this.P += (this.run ? 0.015 : 0.235 - D * 0.017) * R[1] * dt; if ((this.tk = (this.tk || 0) - dt) < 0) { this.tk = 0.09; sfx('reel'); } } else { this.T -= 0.85 * dt; this.P -= (this.run ? 0.075 + D * 0.012 : 0.028) * dt; }
      this.T = clamp(this.T, 0, 1); this.P = clamp(this.P); const k = this.P * 0.75; bx = lerp(sp.x, p.pos.x, k) + Math.sin(g.time * (this.run ? 7 : 3)) * (this.run ? 0.55 : 0.25) * Math.cos(p.yaw); bz = lerp(sp.z, p.pos.z, k) - Math.sin(g.time * (this.run ? 7 : 3)) * (this.run ? 0.55 : 0.25) * Math.sin(p.yaw); by = sp.l - 0.12; sag = 0.05; if (Math.random() < dt * 9) g.amb.splash(bx, sp.l, bz, 3, 0.5); g.ui.reelSet(this.T, this.P, this.run);
      if (this.T >= 1) { sfx('snap'); g.gasta(2, 'manos'); g.ui.fishTip('Se ha roto el hilo'); g.buzz(120); this.end(); return; } if (this.P <= 0) { g.ui.fishTip('Se ha ido'); this.end(); return; } if (this.P >= 1) { this.caught(); return; }
    }
    if (st === 'show') { this.line.visible = false; if (this.fishM) { this.fishM.position.set(p.pos.x, p.pos.y + 1.98 * p.p.s + Math.sin(g.time * 3) * 0.02, p.pos.z); this.fishM.position.x += Math.sin(p.yaw) * 0.12; this.fishM.rotation.y = p.yaw + Math.PI / 2; this.fishM.rotation.z = Math.sin(g.time * 9) * 0.06; colea(this.fishM, g.time); } return; }
    this.bob.visible = st !== 'reel'; this.bob.position.set(bx, by, bz); this.line.visible = true; const a = this.lg.attributes.position; for (let i = 0; i < 14; i++) { const u = i / 13; a.setXYZ(i, lerp(tip.x, bx, u), lerp(tip.y, by + 0.1, u) - Math.sin(u * Math.PI) * sag * (st === 'cast' ? 0 : 1), lerp(tip.z, bz, u)); } a.needsUpdate = true;
  }
  mesh(id) { return tiene(id) && FISHMAP[id] ? pez3d(id, () => this.bruto(id)) : this.bruto(id); }
  bruto(id) { const f = FISHMAP[id], m = new Mesher(); m.jitter = 0; if (!f) { m.tube(0.09, 0.1, 0.3, '#7a5236'); m.sph(0.1, '#7a5236', 0, 0.02, 0.1, { s: [0.9, 0.7, 1.7] }); return m.build(this.g.G.mats); } const [a, b, c] = f.c, h = f.f === 'anguila' ? 0.14 : f.f ? 0.42 : f.h, S = 0.22; m.sph(S, a, 0, 0, 0, { s: [0.5, h * 1.8, 1.6], n: 12 }); m.sph(S * 0.96, b, 0, -0.02, 0.02, { s: [0.49, h * 1.55, 1.5], n: 12 }); const fin = (pts) => { const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([z, y]) => new THREE.Vector2(z, y))), { depth: 0.024, bevelEnabled: false }); g.translate(0, 0, -0.012); g.rotateY(-Math.PI / 2); m.add(g, c, 0, 0, 0); }, H = h * 1.8 * S; fin([[-0.27, 0.025], [-0.47, H * 0.95 + 0.03], [-0.41, 0], [-0.47, -H * 0.95 - 0.03], [-0.27, -0.025]]); fin([[0.12, H * 0.8], [0.02, H * 1.32 + 0.03], [-0.17, H * 1.12 + 0.02], [-0.22, H * 0.55]]); fin([[-0.02, -H * 0.85], [-0.13, -H * 1.25 - 0.02], [-0.2, -H * 0.6]]); for (const s of [-1, 1]) { m.sph(0.03, '#fffdf4', s * 0.066, 0.025, S * 1.1, { n: 8 }); m.sph(0.018, '#1c1a22', s * 0.09, 0.025, S * 1.13, { n: 6 }); m.sph(0.06, c, s * 0.112, -0.03, 0.05, { s: [0.12, 0.6, 1], r: [0.5, s * 0.25, 0], n: 7 }); } return m.build(this.g.G.mats); }
  caught() {
    const g = this.g, S = g.S, id = this.id, f = FISHMAP[id]; this.state = 'show'; g.ui.reel(false); g.ui.fishTip(null); this.bob.visible = false; sfx('catch'); g.amb.splash(this.sp.x, this.sp.l, this.sp.z, 20, 1.2); g.buzz(80); g.player.p.hand.remove(this.r); let size = 0, isNew = false, rec = false;
    if (f) { const q = Math.pow(Math.random(), 1.35 - g.mover.niv('manos') * 0.05); size = Math.round((f.s[0] + (f.s[1] - f.s[0]) * q) * 10) / 10; const e = S.fish[id]; isNew = !e; rec = e && size > e.max; S.fish[id] = { n: (e?.n || 0) + 1, max: Math.max(e?.max || 0, size) }; }
    g.gasta(3 + (f?.dif || 0) * 0.6, 'manos'); g.sube('manos', 3 + (f?.dif || 0), 'pesca'); if (id !== 'bota') g.give(id, 1, true); this.fishM = this.mesh(id); this.fishM.scale.setScalar(f ? clamp(0.6 + size / 55, 0.7, 2.6) : 1); g.G.scene.add(this.fishM); g.player.p.smile(9);
    g.ui.catchCard(id, size, isNew, rec).then(() => { g.G.scene.remove(this.fishM); this.fishM = null; this.state = null; g.mode = 'play'; if (f) g.trama.toca('pez', id); g.save(); });
  }
  end() { this.state = null; this.nd = 0; this.bob.visible = this.line.visible = false; this.g.player.p.hand.remove(this.r); this.g.ui.reel(false); this.g.ui.excl(false); this.g.mode = 'play'; setTimeout(() => this.state || this.g.ui.fishTip(null), 1100); }
}
