// El cuerpo de Leo: andar, correr, saltar, nadar, bicicleta… y cansarse.
// Hay dos cansancios. El aliento (P.al, de 0 a 1) se va corriendo o cuesta arriba y vuelve en unos segundos. La energía del día (P.st) baja
// despacio, con el trabajo sobre todo; se repone sola hasta cierto punto al parar o pasear, y del todo comiendo, sentándose o durmiendo.
import { heightAt, splatAt, PLACES } from './terrain.js';
import { waterLevel } from './fishing.js';
import { NIV } from './data.js';
import { sfx, frase } from './audio.js';
import { clamp, damp, dampAng, angDiff } from './util.js';

export const DENTRO = 70; // por encima de esta altura se está en un interior (la cumbre llega a 62; las salas están en 80)
export class Mover {
  constructor(g) { this.g = g; this.kx = 0; this.sus = 6; }
  niv(k) { return NIV(this.g.S.attr[k] || 0); }
  max() { const S = this.g.S; return Math.min(110, 50 + this.niv('piernas') * 6 + (S.flags.bano === S.day ? 8 : 0) + (S.flags.pescado === S.day ? 8 : 0)); }
  // gasto con nombre: el trabajo cansa menos con mejores manos; de madrugada todo cansa el doble
  gasta(n, k) { const P = this.g.player; P.st = clamp(P.st - n * (k === 'manos' ? 1 - this.niv('manos') * 0.045 : 1) * (this.g.S.flags.alta >= this.g.S.day ? 0.85 : 1) * (this.g.S.flags.bano === this.g.S.day ? (this.g.S.flags.banoB === this.g.S.day ? 0.7 : 0.82) : 1), 0, this.max()); }
  update(dt) {
    if (this.g.coche) { const P = this.g.player; P.al = clamp((P.al ?? 1) + dt * 0.25); P.sin = 0; this.lugar(false); return this.g.coches.conduce(dt); }
    const g = this.g, P = g.player, I = g.inp, S = g.S, col = g.G.col, c = g.cam, dentro = P.pos.y > DENTRO;
    if (g.mode === 'sit' || g.mode === 'fish') { P.al = clamp((P.al ?? 1) + dt * 0.25); P.sin = 0; }
    if (g.mode === 'sit') { const s = g.sit; if (!s.ya) { s.ya = 1; g.desliza(s.x, s.y, s.z); } P.pos.set(s.x, s.y, s.z); P.p.update(dt, { sit: 1, bath: s.bath, ...s.pose }); if (P.st < this.max() * (S.inv.termo ? 0.9 : s.tope || 0.6)) P.st += (s.bath ? 2.6 : 0.55) * dt; if (Math.hypot(I.x, I.y) > 0.5 && g.time - (s.t0 ||= g.time) > 0.6) g.standUp(); return; }
    if (g.mode === 'fish') { const f = g.fishing; P.p.update(dt, { fish: f.state && f.state !== 'show', show: f.state === 'show', pull: f.state === 'cast' ? -Math.sin(clamp(f.t / 0.5) * Math.PI) * 1.2 : f.state === 'reel' && I.hold ? -0.3 + Math.sin(g.time * 14) * 0.06 : 0 }); return; }
    const mx = this.max(), k = P.st / mx, al = P.al ??= 1, agot = k < 0.12, m = Math.min(1, Math.hypot(I.x, I.y)), wl = dentro ? -99 : waterLevel(P.pos.x, P.pos.z), th = dentro ? -99 : heightAt(P.pos.x, P.pos.z), gr = col.ground(P.pos.x, P.pos.z, P.pos.y), path = dentro || splatAt(P.pos.x, P.pos.z, 0) > 0.4 || splatAt(P.pos.x, P.pos.z, 3) > 0.4 || gr > th + 0.05, pn = this.niv('piernas'), bi = g.bici;
    if (al <= 0.01 && !P.sin) { P.sin = 1; frase('leo', 'jadeo', 0.8, 0) || sfx('suspiro', 1); } else if (P.sin && (al > 0.4 || (al > 0.25 && !I.run))) P.sin = 0; const run = I.run && m > 0.3 && !agot && !P.sin && !dentro; let sp = m * (bi ? (run ? 11.2 : 7.8) : run ? 6.4 + pn * 0.09 : dentro ? 2.15 : 2.8 + pn * 0.05) * (agot ? 0.7 : 1) * (path ? 1.05 : bi ? 0.5 : 1), use = 0; const was = P.swim; P.swim = !dentro && wl - gr > (P.swim ? 0.82 : 1) && P.pos.y < wl - 0.62; if (P.swim) sp = m * 2; else if (wl - gr > 0.35 && P.pos.y < wl) sp *= 0.62; if (g.lodo && !S.tools.includes('botas')) sp *= 0.5;
    if (m > 0.05) {
      const a = (dentro ? 0 : c.yaw) + Math.atan2(I.x, -I.y); let dx = Math.sin(a), dz = Math.cos(a); const y0 = P.yaw;
      if (bi) { P.yaw = dampAng(P.yaw, a, 5.2, dt); dx = Math.sin(P.yaw); dz = Math.cos(P.yaw); sp *= 1 - 0.35 * clamp(Math.abs(angDiff(P.yaw, a)) / 1.4); g.juegos.gir = damp(g.juegos.gir || 0, angDiff(y0, P.yaw) / Math.max(dt, 0.004), 6, dt); }
      else { const vu = Math.abs(angDiff(P.md ?? P.yaw, a)); if (vu > 2.1 && P.speed > 5.6 && !P.swim) { P.fre = 0.16; if (P.ground) { sfx('step', 'dirt'); g.amb.puff(P.pos.x, P.pos.y, P.pos.z, 6, '#a99a7c', { v: 0.9, s: 0.14 }); } } if (P.fre > 0) { P.fre -= dt; sp = 0; } else P.md = dampAng(P.md ?? P.yaw, a, P.speed < 1.5 ? 30 : 15, dt); if (g.ge) sp *= 0.12; dx = Math.sin(P.md); dz = Math.cos(P.md); P.yaw = dampAng(P.yaw, P.fre > 0 ? P.md : a, 12, dt); }
      const g1 = dentro ? 0 : (heightAt(P.pos.x + dx * 0.9, P.pos.z + dz * 0.9) - th) / 0.9, onT = !dentro && gr <= th + 0.05; if (bi && onT && g1 < -0.06) sp *= 1 + Math.min(0.28, -g1 * 0.6); if (onT && !P.swim && P.ground && g1 > 0) { if (g1 > 1.28 && !path) sp = 0; else { sp *= 1 / (1 + g1 * (path ? 0.35 : 0.8)); use += Math.min(0.5, g1 * (path ? 0.28 : 0.6)); } }
      if (!onT && !dentro && gr - (this.g0 ?? gr) > 0.02) use += 0.25; // escalones
      use += run ? (bi ? 0.16 : 0.34) : bi ? 0.03 : 0.045; P.speed = damp(P.speed, sp, bi ? (sp > P.speed ? 1.7 : 3.4) : sp > P.speed ? 7.5 : P.fre > 0 ? 13 : 9, dt); const px = P.pos.x, pz = P.pos.z; P.pos.x += dx * P.speed * dt; P.pos.z += dz * P.speed * dt; col.resolve(P.pos, 0.3); if (!dentro) { const nh = heightAt(P.pos.x, P.pos.z), ds = Math.hypot(P.pos.x - px, P.pos.z - pz); if (onT && P.ground && !P.swim && !path && ds > 0.001 && (nh - th) / ds > 1.45) { P.pos.x = px; P.pos.z = pz; } if (P.ground && !bi) { this.kx += Math.hypot(P.pos.x - px, P.pos.z - pz) * (1 + (g1 > 0.12 || (!onT && gr - (this.g0 ?? gr) > 0.02) ? 1.6 : 0) + (run ? 0.3 : 0)); if (this.kx > 62) { this.kx = 0; g.sube('piernas', 1); } } }
    } else if (bi && P.speed > 0.3) { P.speed = damp(P.speed, 0, 2.6, dt); P.pos.x += Math.sin(P.yaw) * P.speed * dt; P.pos.z += Math.cos(P.yaw) * P.speed * dt; col.resolve(P.pos, 0.32); g.juegos.gir = damp(g.juegos.gir || 0, 0, 6, dt); }
    else { P.speed = damp(P.speed, 0, P.speed > 5 ? 7 : 11, dt); if (P.speed < 0.12) P.speed = 0; else if (!bi && P.md != null) { const x = P.pos.x + Math.sin(P.md) * P.speed * dt, z = P.pos.z + Math.cos(P.md) * P.speed * dt; if (P.swim || !P.ground || Math.abs(col.ground(P.pos.x + Math.sin(P.md) * 0.5, P.pos.z + Math.cos(P.md) * 0.5, P.pos.y) - gr) < 0.75) { P.pos.x = x; P.pos.z = z; col.resolve(P.pos, 0.3); } else P.speed = 0; } }
    if (!P.swim && g.mode === 'play' && g.vec?.topa(P, dt, bi ? 0.95 : 0.7, m > 0.05) && m > 0.05 && !bi) P.speed = Math.min(P.speed, 2.2);
    this.g0 = gr; if (bi && P.swim) g.juegos.apear(true); if (P.swim) use += 2.2; if (g.rain > 0.4 && !dentro) use += S.inv.forro ? 0 : S.tools.includes('botas') ? 0.01 : 0.035; const h = S.hour; if (h < 5) use = use * 2 + 0.03; if (S.flags.tut0) use *= 0.3; if (g.hora.on) use = 0;
    // de lo que cuesta moverse, casi todo sale del aliento; al día sólo le llega una parte pequeña (nadar cansa de verdad)
    const quietud = m < 0.05 && P.speed < 0.3, fondo = 13 + pn * 1.7; P.al = clamp(al + dt * (run ? -(g.juegos.act?.k === 'carrera' ? 0.2 : bi ? 0.6 : 1) / fondo - Math.max(0, use - 0.34) * 0.08 : P.swim ? -0.02 : (quietud ? 0.2 : bi ? 0.13 : 0.1) * (1 - Math.min(0.7, use))));
    this.gasta(use * (P.swim ? 1 : run ? 0.12 : 0.3) * dt); if (!P.swim && !g.hora.on && !run && h >= 5 && P.al > 0.5 && P.st < mx * 0.7) P.st += (quietud ? 0.3 : 0.12) * (P.st < mx * 0.25 ? 1.8 : 1) * dt; P.tired = agot || !!P.sin;
    const suelo = col.ground(P.pos.x, P.pos.z, P.pos.y, P.ground ? 0.55 : 0.15), w2 = dentro ? -99 : waterLevel(P.pos.x, P.pos.z);
    if (P.swim) { P.vy = 0; P.pos.y = damp(P.pos.y, w2 - 0.74 + Math.sin(g.time * 2) * 0.03, 8, dt); P.ground = false; P.air = 0; if (!was) { sfx('splash'); g.amb.splash(P.pos.x, w2, P.pos.z, 20); } if (P.st <= 1 || Math.hypot(P.pos.x, P.pos.z) > 206) g.orilla(); }
    else { P.vy -= 15 * dt; const y = P.pos.y + P.vy * dt; if (y <= suelo || (P.ground && P.vy <= 0 && P.pos.y - suelo < 0.6)) { if (!P.ground && P.vy < -3) { sfx('land'); g.amb.puff(P.pos.x, suelo, P.pos.z, 7, '#b8ab8c'); } P.pos.y = P.ground ? damp(P.pos.y, suelo, 22, dt) : suelo; if (P.pos.y < suelo - 0.3) P.pos.y = suelo; P.vy = 0; P.ground = true; P.air = 0; } else { P.pos.y = y; P.air = (P.air || 0) + dt; if (P.air > 0.09) P.ground = false; } if (!dentro && P.ground && suelo > w2 + 0.4 && th > 0.5 && (g.time * 2 | 0) % 2) P.safe = [P.pos.x, P.pos.z]; }
    // postura: cuanto más cansado, más hacia dentro
    const q = Math.max(g.pena && !run ? 0.34 : 0, clamp((0.4 - k) / 0.4), clamp((0.45 - P.al) / 0.45) * (run ? 0.35 : 0.85)), quieto = m < 0.05 && P.speed < 0.3, z = (agot || P.al < 0.45) && quieto ? 0.5 + 0.5 * Math.sin(g.time * (P.al < 0.45 ? 5.5 : 2.1)) : 0; if (k < 0.5 && (this.sus -= dt) < 0) { this.sus = agot ? 7 + Math.random() * 5 : 22 + Math.random() * 20; (g.S.hour >= 22.5 || g.S.hour < 5 ? frase('leo', 'bostezo', 0.8, 0) : agot && frase('leo', 'suspiro', 0.8, 0)) || sfx('suspiro', agot ? 1 : 0.5); }
    P.p.update(dt, { bike: bi, speed: m > 0.05 || P.speed > 0.4 ? P.speed : 0, air: !P.ground && !P.swim, vy: P.vy, swim: P.swim, look: [0, q * 0.42], inc: q * q * 0.26 + z * 0.05, umb: g.par ? 1 : 0, para: g.par ? 1 : 0, ...g.sobresalto(dt, g.gesto(dt) || {}) });
    const ph = Math.floor(P.p.ph / Math.PI); if (ph !== P.sf && !bi && P.speed > 0.8 && (P.ground || P.swim)) { P.sf = ph; const wd = !dentro && P.pos.y < w2 + 0.02 && w2 - th > 0.03, t = P.swim || wd ? 'water' : dentro ? 'wood' : gr > th + 0.05 ? 'wood' : splatAt(P.pos.x, P.pos.z, 3) > 0.4 ? 'stone' : th < 1.9 ? 'sand' : splatAt(P.pos.x, P.pos.z, 0) > 0.4 ? 'dirt' : 'grass'; sfx('step', t); if (t === 'water') g.amb.splash(P.pos.x, w2, P.pos.z, 5, 0.5); else if (run && t !== 'wood') g.amb.puff(P.pos.x, P.pos.y, P.pos.z, 2, t === 'grass' ? '#8f8a5a' : '#a99a7c', { v: 0.5, s: 0.12 }); }
    this.lugar(dentro);
  }
  lugar(dentro) {
    const g = this.g, P = g.player, S = g.S; let pl = null; if (!dentro) for (const i in PLACES) if (Math.hypot(PLACES[i].x - P.pos.x, PLACES[i].z - P.pos.z) < 15) pl = i; if (pl !== g.pl) { g.pl = pl; if (pl && g.mode === 'play' && g.started) { if (!S.seen.includes(pl)) { S.seen.push(pl); g.sube('ojo', 3, 'lugar'); g.ui.place(pl); } else if (g.time - (g.plT || -99) > 60) g.ui.place(pl); g.plT = g.time; } }
  }
}
