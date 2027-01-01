// Cámara: detrás del jugador al aire libre, de teatro en los interiores, y viajes suaves entre planos.
import * as THREE from '../vendor/three.module.min.js';
import { heightAt, POOL } from './terrain.js';
import { waterLevel } from './fishing.js';
import { clamp, lerp, damp, dampAng, angDiff } from './util.js';
export class Camara {
  constructor(g) { this.g = g; this.p = new THREE.Vector3(); this.q = new THREE.Quaternion(); this.lp = new THREE.Vector3(); this.lq = new THREE.Quaternion(); this.V = new THREE.Vector3(); this.T = new THREE.Vector3(); this.d = 0; this.t = 0; this.pos = null; this.mir = null; }
  corta() { this.no = 2; this.g.cam.snap = 1; this.pos = null; } // el próximo cambio de plano, sin viaje
  update(dt) { // al entrar o salir de un plano la cámara viaja en vez de saltar
    const g = this.g, cam = g.G.camera, c1 = g.cut || null, c0 = this.a; if (c0 !== undefined && c0 !== c1 && (!c0 || !c1 || c1.suave) && !g.ui.negro && g.mode !== 'title' && !this.no) { this.p.copy(this.lp); this.q.copy(this.lq); this.t = 0; this.d = c1?.suave || 1.15; } if (g.ui.negro || this.no) this.d = 0; if (this.no) this.no--; if (c0 !== c1) this.ct = 0; this.a = c1; this.plano(dt);
    if (this.d) { this.t += dt; const u = clamp(this.t / this.d), e = u < 0.5 ? 4 * u * u * u : 1 - (2 - 2 * u) ** 3 / 2; cam.position.lerpVectors(this.p, cam.position, e); cam.quaternion.slerpQuaternions(this.q, cam.quaternion, e); if (u >= 1) this.d = 0; } this.lp.copy(cam.position); this.lq.copy(cam.quaternion);
  }
  plano(dt) {
    const g = this.g, c = g.cam, P = g.player, cam = g.G.camera, V = this.V, T = this.T, est = innerWidth < innerHeight, bajo = innerHeight < 480; this.ct = (this.ct || 0) + dt; P.p.root.visible = g.mode !== 'title' && !P.oculto;
    if (g.mode === 'title') { const a = g.time * 0.02; cam.position.set(-2 + Math.sin(a) * 5, 5.4, 146 + Math.cos(a * 1.3) * 2); cam.lookAt(24, 9.5, 101); return; }
    if (g.cut) { const v = g.cut(this.ct, dt); cam.position.set(v[0], v[1], v[2]); cam.lookAt(v[3], v[4], v[5]); return; }
    const n = g.talkCam && (typeof g.talkCam === 'string' ? g.vec.list[g.talkCam] : g.talkCam);
    if (g.sala) { const v = g.int.cam(P, n && n.esp === g.sala ? n : null), k = !this.pos || c.snap ? 1 : 1 - Math.exp(-(n ? 3.4 : 4.6) * dt); c.snap = 0; const A = V.set(v[0], v[1], v[2]), B = T.set(v[3], v[4], v[5]); if (!this.pos) { this.pos = A.clone(); this.mir = B.clone(); } this.pos.lerp(A, k); this.mir.lerp(B, k); cam.position.copy(this.pos); cam.lookAt(this.mir); P.sx = innerWidth / 2; P.sy = innerHeight / 2; c.t = null; return; } this.pos = null;
    c.idle += dt; const mv = g.mode === 'play' && P.speed > 1.5; g.ampl = damp(g.ampl || 0, g.coche ? 1.5 : g.bici && g.mode === 'play' ? P.speed / 11 : 0, 2.4, dt); if (mv && c.idle > 1.6) { const d = angDiff(c.yaw + Math.PI, P.yaw); if (Math.abs(d) < 2.4) c.yaw += d * Math.min(1, dt * (g.touch ? 1.15 : 0.7)); c.pitch = damp(c.pitch, clamp(0.22 - (heightAt(P.pos.x + Math.sin(P.yaw) * 4, P.pos.z + Math.cos(P.yaw) * 4) - heightAt(P.pos.x, P.pos.z)) * 0.045, 0.05, 0.6), 0.8, dt); }
    let yaw = c.yaw, pitch = c.pitch, dist = c.dist * (1 + g.ampl * 0.3), ty = P.pos.y + 1.32, tx = P.pos.x, tz = P.pos.z;
    if (n) { tx = (tx + n.pos.x) / 2; tz = (tz + n.pos.z) / 2; ty = (P.pos.y + n.pos.y) / 2 + 1.16; const a = Math.atan2(n.pos.x - P.pos.x, n.pos.z - P.pos.z), b = a - Math.PI / 2 - 0.62, e = a + Math.PI / 2 + 0.62; yaw = Math.abs(angDiff(c.yaw, b)) < Math.abs(angDiff(c.yaw, e)) ? b : e; pitch = 0.11; dist = est ? 5.4 : 3.8; if (bajo) { ty -= 0.35; dist = 4.6; } ty -= est ? 0.8 : 0.2; }
    else if (P.pos.y < POOL.y - 0.3 && Math.abs(P.pos.x - POOL.x) < POOL.w / 2 && Math.abs(P.pos.z - POOL.z) < POOL.d / 2) { pitch = Math.max(pitch, 0.72); ty += 0.5; } // dentro de la piscina se mira desde arriba: el borde taparía
    if (g.mode === 'fish') { const f = g.fishing; if (f.state === 'show') { yaw = P.yaw + 0.35; dist = bajo ? 4.6 : 4; pitch = 0.08; ty += est ? 0.25 : bajo ? -0.25 : -0.42; } else { yaw = P.yaw + Math.PI + 0.42; pitch = 0.42; dist = 6.2; tx += Math.sin(P.yaw) * 2.8; tz += Math.cos(P.yaw) * 2.8; ty -= est ? 1 : 1.35; } }
    if (g.mode === 'sit') { pitch = clamp(c.pitch, -0.1, 0.5); dist = g.sit.bath ? 5 : 6; if (c.idle > 3) yaw = c.yaw = c.yaw + dt * 0.03; }
    const k = c.snap ? 1 : 1 - Math.exp(-9 * dt), bl = n || g.mode === 'fish'; c.ay = c.snap ? yaw : bl || c.was ? dampAng(c.ay ?? yaw, yaw, 5, dt) : yaw; if (!bl && c.was && Math.abs(angDiff(c.ay, yaw)) < 0.02) c.was = 0; if (bl) c.was = 1; c.ap = c.snap ? pitch : damp(c.ap ?? pitch, pitch, bl ? 5 : 14, dt); T.set(tx, ty, tz); if (!c.t || c.snap) c.t = T.clone(); else { const j = bl ? k : Math.min(1, k * 1.7); c.t.x = lerp(c.t.x, tx, j); c.t.z = lerp(c.t.z, tz, j); c.t.y = lerp(c.t.y, ty, k * 0.8); } c.snap = 0;
    V.set(Math.sin(c.ay) * Math.cos(c.ap), Math.sin(c.ap), Math.cos(c.ay) * Math.cos(c.ap)); let D = dist; for (let d = 0.6; d <= dist; d += 0.35) { const x = c.t.x + V.x * d, y = c.t.y + V.y * d, z = c.t.z + V.z * d; if (y < Math.max(heightAt(x, z), waterLevel(x, z)) + 0.28 || g.G.col.solidAt(x, y, z)) { D = Math.max(0.9, d - 0.35); break; } } c.d = D < c.d ? damp(c.d, D, 22, dt) : damp(c.d, D, 3.2, dt); cam.position.copy(c.t).addScaledVector(V, c.d); const mn = Math.max(heightAt(cam.position.x, cam.position.z), waterLevel(cam.position.x, cam.position.z)) + 0.25; if (cam.position.y < mn) cam.position.y = mn; cam.lookAt(c.t); if (c.d < 1.15) P.p.root.visible = false;
  }
}
// planos hechos: punto fijo mirando a otro, con un acercamiento lento
export const fijo = (a, b, k = 0, s = 0) => Object.assign((t) => { const u = 1 - Math.exp(-t * 0.12); return [lerp(a[0], b[0], u * k), lerp(a[1], b[1], u * k), lerp(a[2], b[2], u * k), ...b]; }, { suave: s });
export const viaje = (a, b, c, d, T, s = 0) => Object.assign((t) => { const u = clamp(t / T), e = u * u * (3 - 2 * u); return [0, 1, 2].map((i) => lerp(a[i], b[i], e)).concat([0, 1, 2].map((i) => lerp(c[i], d[i], e))); }, { suave: s });
