// Rutinas de los vecinos y vida de los gatos.
import * as THREE from '../vendor/three.module.min.js';
import { Person, Cat, CATS } from './actors.js';
import { NPCS } from './data.js';
import { route, heightAt } from './terrain.js';
import { angDiff, clamp, damp, dampAng } from './util.js';
import { Mesher } from './mesher.js';

const FEST = { gen: [28.5, 131, 1.9], isamu: [27, 121.5, 1.1], tadashi: [34, 121.6, 0], sachi: [25.5, 126.5, 1.57] }, DANCE = ['nao', 'mio', 'riku', 'hana', 'chiyo', 'emi'];
export class Villagers {
  constructor(g) {
    this.g = g; this.list = {}; const mk = document.createElement('canvas'); mk.width = mk.height = 64; const x = mk.getContext('2d'); x.fillStyle = '#d3412c'; x.beginPath(); x.arc(32, 32, 29, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 5; x.stroke(); x.fillStyle = '#fff'; x.font = '700 42px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('!', 32, 34); const tex = new THREE.CanvasTexture(mk); tex.colorSpace = THREE.SRGBColorSpace; const sm = new THREE.SpriteMaterial({ map: tex, depthTest: true, fog: false });
    for (const id in NPCS) {
      const N = NPCS[id], p = new Person(N.look), s = new THREE.Sprite(sm); s.scale.setScalar(0.42); s.position.y = 2.15; s.visible = false; p.root.add(s); g.G.scene.add(p.root); const um = new Mesher(); um.jitter = 0; um.tube(0.014, 0.014, 1.1, '#6b4a37', 0, 0, 0); um.tube(0.72, 0.03, 0.28, ['#c8452f', '#3f6fa3', '#7a5fb0', '#3f8f6a'][id.length % 4], 0, 0.95, 0, { n: 14 }); um.tube(0.3, 0.02, 0.12, '#fbf7ee', 0, 1.122, 0, { n: 14 }); const u = um.build(g.G.mats); u.position.set(0.26, 0.42, 0.14); u.visible = false; p.torso.add(u);
      this.list[id] = { id, N, p, mark: s, umb: u, pos: new THREE.Vector3(), path: null, k: -1, home: false, pr: 0 };
    }
    this.cats = CATS.map(([name, a, b, c], i) => { const cat = new Cat(a, b, c), h = [[-62, 26], [14, 134], [-24, 106], [45, 131], [104, 55], [6, 44]][i]; g.G.scene.add(cat.root); return { name, cat, h, x: h[0], z: h[1], tx: h[0], tz: h[1], w: 2, happy: 0, y: heightAt(h[0], h[1]) }; });
  }
  entry(n, hour) { const h = hour < 5 ? hour + 24 : hour, P = n.N.plan; let e = null, k = -1; P.forEach((p, i) => { if (p[0] <= h) { e = p; k = i; } }); if (k < 0) return [[0, null], -1]; return [e, k]; }
  override(id) { const S = this.g.S; if (this.g.fest) return FEST[id] || null; if (id === 'sachi' && S.q.llegada?.s === 0) return [21.5, 128, 0]; if (id === 'sachi' && S.q.llegada) return [16, 119, 0.5]; if (id === 'gen' && S.q.llegada) return [19.4, 180, 0.2]; return null; }
  place(id) { const n = this.list[id]; return n.home ? null : [n.pos.x, n.pos.z]; }
  reset() { for (const id in this.list) { const n = this.list[id]; n.k = -9; n.path = null; } this.snap = true; this.update(0, true); this.snap = false; }
  // en la hora que falta no hay nadie: sólo Mochi, que va delante como si supiera el camino
  oculta(dt) {
    const g = this.g, P = g.player.pos, H = g.hora; for (const id in this.list) this.list[id].p.root.visible = false; for (const c of this.cats) { if (c.name !== 'Mochi') { c.cat.root.visible = false; continue; } const T = g.tracked()?.target, q = T || (H.cerca && [H.cerca.x, H.cerca.z]), d = Math.hypot(P.x - c.x, P.z - c.z); let tx = P.x + 1.6, tz = P.z + 1; if (q) { const a = Math.atan2(q[0] - P.x, q[1] - P.z), D = Math.min(5, Math.hypot(q[0] - P.x, q[1] - P.z)); tx = P.x + Math.sin(a) * D; tz = P.z + Math.cos(a) * D; } if (d > 26 || c.y < -9) { c.x = tx; c.z = tz; } const dx = tx - c.x, dz = tz - c.z, L = Math.hypot(dx, dz), v = L > 0.7 && g.mode === 'play' ? Math.min(9.5, 2 + L * 1.6) : 0; if (v && L > 0.3) { c.x += (dx / L) * v * dt; c.z += (dz / L) * v * dt; c.cat.yaw = dampAng(c.cat.yaw, Math.atan2(dx, dz), 9, dt); } c.y = Math.max(g.G.col.ground(c.x, c.z, c.y + 1.5, 1.2), 0); c.cat.root.visible = heightAt(c.x, c.z) > 0.1 || c.y > 1; c.cat.root.position.set(c.x, c.y, c.z); c.cat.update(dt, { speed: v, sit: !v, happy: false }); }
  }
  go(n, x, z, ry, snap) { n.dest = [x, z, ry]; if (snap || this.snap) { n.pos.set(x, this.g.G.col.ground(x, z, Math.max(0, heightAt(x, z)) + 3, 1), z); n.path = null; n.p.yaw = ry || 0; } else if (!n.path || n.path.dx !== x || n.path.dz !== z) { n.path = route(n.pos.x, n.pos.z, x, z); n.path.dx = x; n.path.dz = z; } }
  update(dt) {
    const g = this.g, S = g.S, P = g.player.pos, rain = g.rain > 0.35;
    for (const id in this.list) {
      const n = this.list[id], o = this.override(id), dance = g.fest && DANCE.includes(id) && g.quieto !== id; if (g.quieto === id) { n.home = false; n.path = null; n.k = -5; n.dest = null; n.p.root.visible = true; n.p.root.position.copy(n.pos); n.p.update(dt, { talk: false, look: [0, 0], ...g.pose }); continue; } let mv = 0, d = Math.hypot(P.x - n.pos.x, P.z - n.pos.z);
      if (dance) { const a = (DANCE.indexOf(id) / 6) * 6.283 - g.time * 0.1, R = 4.7, x = 34 + Math.cos(a) * R, z = 127 + Math.sin(a) * R; n.home = false; n.path = null; n.k = -5; if (g.talking !== id) { n.pos.set(x, 2.2, z); n.p.yaw = -a + Math.PI / 2 + Math.PI / 2 + (Math.sin(g.time * 1.9) > 0 ? 0.6 : 0); n.p.yaw = Math.atan2(Math.sin(a), -Math.cos(a)) + Math.sin(g.time * 1.9) * 0.7; mv = 0.7; } }
      else if (o) { n.k = -3; n.home = false; if (!n.dest || n.dest[0] !== o[0] || n.dest[1] !== o[1]) this.go(n, o[0], o[1], o[2], n.home || this.snap || d > 90); }
      else { const [e, k] = this.entry(n, S.hour); if (k !== n.k) { const first = n.k === -9 || this.snap; n.k = k; if (e[1] == null) { n.leave = true; if (first) { n.home = true; n.leave = false; n.path = null; n.pos.set(n.N.door[0], heightAt(...n.N.door), n.N.door[1]); } else this.go(n, n.N.door[0], n.N.door[1], 0); } else { n.leave = false; if (n.home) { n.home = false; n.pos.set(n.N.door[0], heightAt(...n.N.door) + 0.5, n.N.door[1]); } this.go(n, e[1], e[2], e[3], first); } } }
      if (n.path && g.talking !== id) {
        let left = (d > 80 ? 7 : id === 'mio' ? 2.7 : 1.9) * dt * (g.fastT || 1); while (left > 0 && n.path.length) { const [x, z] = n.path[0], dx = x - n.pos.x, dz = z - n.pos.z, L = Math.hypot(dx, dz); if (L < 0.12) { n.path.shift(); continue; } if (d < 1.1 && Math.sin(n.p.yaw) * (P.x - n.pos.x) + Math.cos(n.p.yaw) * (P.z - n.pos.z) > 0 && g.mode === 'play') { left = 0; break; } const s = Math.min(L, left); n.pos.x += (dx / L) * s; n.pos.z += (dz / L) * s; left -= s; n.p.yaw = dampAng(n.p.yaw, Math.atan2(dx, dz), 9, dt); mv = id === 'mio' ? 2.7 : 1.9; }
        if (!n.path.length) { n.path = null; if (n.leave) { n.leave = false; n.home = true; } }
      } else if (g.talking !== id && !dance && n.dest) n.p.yaw = dampAng(n.p.yaw, n.dest[2] || 0, 5, dt);
      if (n.path || dt === 0) n.pos.y = this.snap ? n.pos.y : damp(n.pos.y, g.G.col.ground(n.pos.x, n.pos.z, n.pos.y + 0.6, 0.7), 14, dt || 1); else if (!dance) n.pos.y = damp(n.pos.y, g.G.col.ground(n.pos.x, n.pos.z, n.pos.y + 0.6, 0.7), 14, dt || 1);
      const vis = !n.home && d < 150; n.p.root.visible = vis; if (!vis) continue; n.p.root.position.copy(n.pos); n.p.detail(d < 26); let look = [0, 0]; const near = d < 4.5; if (near && !dance) { const a = angDiff(n.p.yaw, Math.atan2(P.x - n.pos.x, P.z - n.pos.z)); if (g.talking === id) n.p.yaw += a * Math.min(1, dt * 6); if (Math.abs(a) < 1.7) look = [clamp(a, -0.9, 0.9), 0]; }
      n.umb.visible = rain && !g.fest; n.mark.visible = n.has && !g.fest && g.mode !== 'dialog' && g.mode !== 'cut'; n.mark.position.y = 2.2 + Math.sin(g.time * 3) * 0.05 + (n.umb.visible ? 0.5 : 0);
      const beat = Math.sin(g.time * 1.9); if (d < 75) n.p.update(dt, { speed: mv, talk: g.talking === id && g.mouth && !g.narrating, look, wave: (dance && beat < -0.2) || (near && n.greet > 0), show: dance && beat > 0.2, sweep: id === 'tadashi' && !n.path && !near && !g.fest && S.hour < 12, fish: false }); n.greet = near ? (n.greet ?? 1.6) - dt : d > 12 ? 1.6 : n.greet;
    }
    const mq = S.q.mochi, gone = mq && mq.s < 2;
    for (const c of this.cats) {
      if (c.name === 'Mochi') { const h = mq ? (mq.s < 2 ? [-66.5, 27] : [P.x, P.z]) : S.done.includes('mochi') ? [50, 107.5] : [-66.5, 27]; if (mq?.s === 2) { const d = Math.hypot(P.x - c.x, P.z - c.z); if (d > 40) { c.x = P.x - 2; c.z = P.z - 2; } if (d > 1.9) { c.tx = P.x; c.tz = P.z; } else { c.tx = c.x; c.tz = c.z; } c.run = d > 4 ? 6.5 : 2.4; } else { if (c.h[0] !== h[0]) { c.h = h; if (!mq || mq.s < 2 || Math.hypot(P.x - c.x, P.z - c.z) > 40) { c.x = c.tx = h[0]; c.z = c.tz = h[1]; } } c.run = 1.2; } } else c.run = 1.2;
      const d = Math.hypot(P.x - c.x, P.z - c.z); c.cat.root.visible = d < 90; if (d > 90) continue; c.w -= dt; c.happy -= dt; const still = gone && c.name === 'Mochi'; if (c.w < 0 && !(mq?.s === 2 && c.name === 'Mochi')) { c.w = 4 + Math.random() * 9; if (Math.random() < 0.55 && c.happy < 0 && d > 2.5 && !still) { const a = Math.random() * 6.28, x = c.h[0] + Math.cos(a) * 3.4 * Math.random(), z = c.h[1] + Math.sin(a) * 3.4 * Math.random(); if (!g.G.col.blocked(x, z, 0.3)) { c.tx = x; c.tz = z; } } }
      const dx = c.tx - c.x, dz = c.tz - c.z, L = Math.hypot(dx, dz), go = L > 0.15; if (go) { const s = Math.min(L, c.run * dt), nx = c.x + (dx / L) * s, nz = c.z + (dz / L) * s; if (g.G.col.blocked(nx, nz, 0.12) && c.name !== 'Mochi') { c.tx = c.x; c.tz = c.z; } else { c.x = nx; c.z = nz; } c.cat.yaw = dampAng(c.cat.yaw, Math.atan2(dx, dz), 9, dt); } else if (c.happy > 0) c.cat.yaw = dampAng(c.cat.yaw, Math.atan2(P.x - c.x, P.z - c.z), 5, dt);
      c.y = g.G.col.ground(c.x, c.z, c.y + 0.8, 0.8); c.cat.root.position.set(c.x, c.y, c.z); c.cat.update(dt, { speed: go ? c.run : 0, sit: !go, happy: c.happy > 0 });
    }
  }
}
