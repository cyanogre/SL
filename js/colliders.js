// Colisiones 2.5D: círculos y cajas orientadas con altura. Las tapas se pisan (muelles, porches, escalones) salvo si son muebles (m): ésos se rodean.
import { heightAt } from './terrain.js';
const CELL = 8;
export class Colliders {
  constructor() { this.g = new Map(); this.seen = 0; }
  _put(s, r) { for (let i = Math.floor((s.x - r) / CELL); i <= Math.floor((s.x + r) / CELL); i++) for (let j = Math.floor((s.z - r) / CELL); j <= Math.floor((s.z + r) / CELL); j++) { const k = i * 1000 + j; if (!this.g.has(k)) this.g.set(k, []); this.g.get(k).push(s); } return s; }
  circle(x, z, r, y0, y1) { return this._put({ x, z, r, y0, y1 }, r + 0.5); }
  box(x, z, hx, hz, ry, y0, y1, m = false) { return this._put({ x, z, hx, hz, c: Math.cos(ry), s: Math.sin(ry), y0, y1, m }, Math.hypot(hx, hz) + 0.5); }
  mueve(s, x, z, ry, y0, y1) { for (const l of this.g.values()) { const i = l.indexOf(s); if (i >= 0) l.splice(i, 1); } Object.assign(s, { x, z, c: Math.cos(ry), s: Math.sin(ry), y0, y1 }); return this._put(s, Math.hypot(s.hx, s.hz) + 0.5); }
  near(x, z) { return this.g.get(Math.floor(x / CELL) * 1000 + Math.floor(z / CELL)) || []; }
  ground(x, z, y, step = 0.55) {
    let g = heightAt(x, z);
    for (const s of this.near(x, z)) if (!s.off && s.hx && !s.m && s.y1 <= y + step && s.y1 > g) { const dx = x - s.x, dz = z - s.z; if (Math.abs(dx * s.c - dz * s.s) < s.hx + 0.12 && Math.abs(dx * s.s + dz * s.c) < s.hz + 0.12) g = s.y1; }
    return g;
  }
  resolve(p, r, step = 0.55) {
    let hit = false;
    for (let it = 0; it < 2; it++) for (const s of this.near(p.x, p.z)) {
      if (s.off || p.y > s.y1 - (s.m || s.r ? 0.15 : step) || p.y + 1.35 < s.y0) continue; const dx = p.x - s.x, dz = p.z - s.z;
      if (s.r) { const d = Math.hypot(dx, dz), m = s.r + r; if (d < m) { const k = d < 1e-4 ? 1 : d; p.x = s.x + (dx / k) * m; p.z = s.z + (dz / k) * m; hit = true; } } else {
        const u = dx * s.c - dz * s.s, v = dx * s.s + dz * s.c, a = s.hx + r - Math.abs(u), b = s.hz + r - Math.abs(v);
        if (a > 0 && b > 0) { let nu = u, nv = v; if (a < b) nu = Math.sign(u || 1) * (s.hx + r); else nv = Math.sign(v || 1) * (s.hz + r); p.x = s.x + nu * s.c + nv * s.s; p.z = s.z - nu * s.s + nv * s.c; hit = true; }
      }
    }
    return hit;
  }
  solidAt(x, y, z) { for (const s of this.near(x, z)) { if (s.off || y > s.y1 || y < s.y0) continue; const dx = x - s.x, dz = z - s.z; if (s.hx > 1.2 && Math.abs(dx * s.c - dz * s.s) < s.hx && Math.abs(dx * s.s + dz * s.c) < s.hz) return true; } return false; }
  blocked(x, z, r) { for (const s of this.near(x, z)) { const dx = x - s.x, dz = z - s.z; if (s.r ? Math.hypot(dx, dz) < s.r + r : Math.abs(dx * s.c - dz * s.s) < s.hx + r && Math.abs(dx * s.s + dz * s.c) < s.hz + r) return true; } return false; }
}
