// Escenas grandes: cámara, música propia y tiempo real. Cada una cobra algo que se dejó dicho mucho antes.
import * as THREE from '../vendor/three.module.min.js';
import { heightAt } from './terrain.js';
import { Person } from './actors.js';
import { Mesher } from './mesher.js';
import { clamp, lerp } from './util.js';
import { AMOR, LOCUTORA, CUENCOS, CUENCOS_O, CUENCOS_R, LLEGADA_AKI } from './amor.js';
import { ESCENAS, FINAL } from './historia.js';
import { PEAK } from './momentos.js';
import * as audio from './audio.js';

const sfx = audio.sfx, wait = (ms) => new Promise((r) => setTimeout(r, ms)), F = (v, S) => (typeof v === 'function' ? v(S) : v), suave = (k) => k * k * (3 - 2 * k);
const EST = [60.2, -80.7]; // delante de la estación meteorológica

export class Escenas {
  constructor(g) { this.g = g; const p = (this.loc = new Person({ id: 'locutora', h: 0.98 })); p.root.visible = false; g.G.scene.add(p.root); this.L = { pos: new THREE.Vector3(EST[0], heightAt(...EST), EST[1]) }; p.yaw = 0.3; }
  cam(f) { const g = this.g; g.cut = f; g.cutT = 0; }
  op(l) { return this.g.ui.leer(l, { op: 1 }); }
  fin() { const g = this.g; g.actores = null; g.cut = null; g.pposa = null; g.cam.snap = 1; g.mode = 'play'; g.vil.reset(); g.sync(); g.save(); }
  async telon(f, txt = '') { const g = this.g; await g.ui.fade(true, txt); await f(); await g.ui.fade(false); }

  // ---------- lo que se comprueba a cada paso ----------
  tick() {
    const g = this.g, S = g.S, P = g.player.pos, sit = g.mode === 'sit'; if (this.busy || g.fest || g.bici) return;
    for (const id in S.q) { const s = g.stepOf(g.qmap[id]), z = s?.zona; if (!z || (z.sit && !sit) || (!z.sit && sit)) continue; if (z.h && (S.hour < z.h[0] || S.hour > z.h[1])) continue; if (z.r && Math.hypot(P.x - s.at[0], P.z - s.at[1]) > z.r) continue; if (!z.sit && !g.player.ground) continue; return this.corre(async () => { if (this[s.do]) await this[s.do](); else { if (sit) g.standUp(); await g.event(s.do); } }); }
    if (sit) { if (S.flags.loc && S.flags.fin === 'devolver' && !S.flags.eco && S.hour > 11.8 && S.hour < 13.2) { S.flags.eco = 1; return this.corre(async () => { await g.narr(LOCUTORA.eco); g.standUp(); }); } return; }
    if (S.done.includes('once') && !S.q.once) { S.flags.onceD ||= S.day; if (!S.q.filtros && !S.done.includes('filtros') && S.day > S.flags.onceD && S.hour > 9 && S.hour < 15) return this.corre(async () => { sfx('open'); await g.narr(LLEGADA_AKI); g.startQuest('filtros'); g.vil.reset(); }); }
  }
  corre(f) { this.busy = 1; return f().finally(() => (this.busy = 0)); }

  // ---------- la locutora ----------
  hay() { const S = this.g.S, H = this.g.hora; return H.on && !H.pr && S.done.includes('pilas'); }
  pinta(dt) { const v = this.hay(); this.loc.root.visible = v; if (!v) return; const g = this.g, P = g.player.pos, p = this.loc; p.root.position.copy(this.L.pos); const d = Math.hypot(P.x - EST[0], P.z - EST[1]); if (d < 9) p.yaw = Math.atan2(P.x - EST[0], P.z - EST[1]); if (d < 26) { const f = g.hora.foco; f.position.set(EST[0] + 0.7, this.L.pos.y + 2.2, EST[1] + 0.9); f.intensity = 4.5; } if (d < 60) p.update(dt, { talk: g.talking === 'locutora' && g.mouth && !g.narrating, look: [0, 0] }); }
  async locutora() {
    const g = this.g, S = g.S, ui = g.ui, di = (l, o) => ui.say('locutora', l, o); g.mode = 'dialog'; g.talkCam = 'locutora'; const st = S.q.parte?.s;
    if (!S.q.parte && !S.done.includes('parte')) g.startQuest('parte', true);
    if (S.q.parte?.s === 0) { await di(F(LOCUTORA.primera, S)); await g.event('locutora'); }
    else if (st === 1) await di(LOCUTORA.espera);
    else if (st === 2) { await di(LOCUTORA.papel); const r = await ui.say(null, LOCUTORA.duda, LOCUTORA.o); S.flags.loc = r; if (r === 'si') { g.talkCam = null; g.mode = 'cut'; g.hora.guardar(true); await ui.fade(true, ''); await ui.leer(F(LOCUTORA.si, S)); await g.event('locutora'); return g.hora.salir('cama', ESCENAS.cuatro); } await di(LOCUTORA.no); await g.event('locutora'); }
    else { if (g.cap() >= 8 && !S.flags.fin && !S.flags.locT) { S.flags.locT = 1; await di(LOCUTORA.tras); } else await di(F(LOCUTORA.any[(S.flags.locI = (S.flags.locI || 0) + 1) % LOCUTORA.any.length], S)); if (S.flags.loc === 'si' && await ui.say(null, LOCUTORA.duda2, [{ t: 'Seguir buscando minutos', v: 0 }, { t: 'Quedarme hasta las cuatro', v: 1 }])) { g.talkCam = null; g.mode = 'cut'; g.hora.guardar(true); await ui.fade(true, ''); await ui.leer(LOCUTORA.otra); return g.hora.salir('cama'); } }
    g.talkCam = null; g.mode = 'play'; g.save();
  }
  async radio() { const g = this.g; g.mode = 'dialog'; await g.ui.say('locutora', LOCUTORA.radio); g.startQuest('parte'); g.mode = 'play'; }

  // ---------- noches ajenas ----------
  async gotera() { const g = this.g, S = g.S, ui = g.ui; g.mode = 'cut'; await ui.fade(true, ''); const r = await ui.leer(F(AMOR.gotera, S), { o: AMOR.goteraO }); S.flags.gotera = r; await ui.leer(F(AMOR.goteraR[r], S)); await g.event('gotera'); if (r === 'escalera') { g.hora.guardar(true); return g.hora.salir('cama'); } g.player.pos.set(38, 2.4, 109.6); await ui.fade(false); g.mode = 'play'; }
  async puerta() { const g = this.g; g.mode = 'cut'; g.S.flags.mizuno = 1; await g.ui.fade(true, ''); await g.ui.leer(AMOR.puerta); await g.ui.fade(false); g.mode = 'play'; g.save(); }
  async noche(k) { const g = this.g; g.mode = 'cut'; g.talkCam = null; await g.ui.fade(true, ''); await g.ui.leer(F(AMOR[k], g.S)); }
  async seis() { const g = this.g, f = g.S.flags; g.mode = 'cut'; await g.ui.fade(true, ''); await g.ui.leer(AMOR.seis[f.emi !== 'si' ? 'una' : f.hana === 'dicho' ? 'tres' : 'dos']); await g.event('seis'); if (f.hana === 'dicho') g.S.hour = 12.1; this.fin(); await g.ui.fade(false); }
  async cuencos() {
    const g = this.g, S = g.S, ui = g.ui, di = async (L) => { for (const [n, l] of L) await ui.say(n, l); }; g.mode = 'cut'; const x = -30, z = 105.6, q = { sachi: [-2.1, 0.4], nao: [2.2, 0.2], shun: [2.9, 1.2], emi: [-1.3, -1.1], hana: [-0.3, -1.6] }; g.actores = {}; await ui.fade(true, '<p>A la vez.</p>');
    for (const k in q) if (k === 'sachi' || (k === 'nao' && S.flags.nao === 'si' && S.flags.trato !== 'dejar') || (k === 'shun' && ['compartir', 'ambos'].includes(S.flags.trato)) || ((k === 'emi' || k === 'hana') && S.flags.hana === 'dicho')) g.actores[k] = { x: x + q[k][0], z: z + q[k][1], yaw: Math.atan2(-q[k][0], -q[k][1]) }; g.player.pos.set(x + 0.6, heightAt(x, z) + 0.05, z + 1.5); g.player.yaw = Math.PI;
    this.cam((t) => { const a = 0.45 + t * 0.012, y = heightAt(x, z); return [x + Math.sin(a) * 6.4, y + 2.6, z + Math.cos(a) * 6.4, x, y + 1.15, z]; }); await ui.fade(false); await di(CUENCOS(S)); const r = await ui.say(null, '¿Qué digo?', CUENCOS_O(S)); S.flags.cuencos = r; await di(CUENCOS_R[r]); await ui.fade(true, ''); await g.event('cuencos'); this.fin(); await ui.fade(false);
  }
  async banco() { // el atardecer con Aki
    const g = this.g, s = g.sit, S = g.S; g.mode = 'cut'; S.hour = Math.max(S.hour, 17.4); const c = Math.cos(s.ry), n = Math.sin(s.ry); g.actores = { aki: { x: s.x + c * 0.62, y: s.y, z: s.z - n * 0.62, yaw: s.ry, pose: { sit: 1 } } }; s.x -= c * 0.3; s.z += n * 0.3; g.player.pos.set(s.x, s.y, s.z); g.player.yaw = s.ry;
    this.cam((t) => { const a = s.ry + Math.PI - 0.62 + t * 0.008; return [s.x + Math.sin(a) * 4.6, s.y + 2.1, s.z + Math.cos(a) * 4.6, s.x + Math.sin(s.ry) * 3, s.y + 0.3, s.z + Math.cos(s.ry) * 3]; }); audio.tema({ voz: 'piano', g: 0.1, hueco: 1 }); await g.event('banco'); audio.tema(null); g.sit = null; g.player.pos.set(s.out[0], heightAt(...s.out) + 0.3, s.out[1]); this.fin();
  }
  async ferry() { // Aki se va: la caja de filtros en alto
    const g = this.g, fr = g.G.world.ferry; g.mode = 'cut'; await g.ui.fade(true, ''); const m = new Mesher(); m.jitter = 0; m.box(0.52, 0.3, 0.3, '#f4ead2', 0, 0, 0); m.box(0.53, 0.09, 0.31, '#b5653a', 0, 0.1, 0); const caja = m.build(g.G.mats); g.G.scene.add(caja); const ak = g.vil.list.aki; const v = new THREE.Vector3(), P = g.player; P.pos.set(20, 2.4, 184); P.yaw = 0.3; g.actores = { aki: () => { fr.updateMatrixWorld(); v.set(0, 1.62, -9.4).applyMatrix4(fr.matrixWorld); return { x: v.x, y: v.y, z: v.z, yaw: fr.rotation.y + Math.PI, pose: { show: 1 }, lejos: 1 }; } };
    const t0 = g.time; g.intro = 0.6; this.tk = () => { g.intro = 0.61 + clamp((g.time - t0) / 44) * 0.17; caja.position.set(ak.pos.x, ak.pos.y + 1.93, ak.pos.z); caja.rotation.y = ak.p.yaw; }; this.cam((t) => { const k = suave(clamp(t / 26)), p = fr.position, a = fr.rotation.y + Math.PI; return t < 9 ? [p.x + Math.sin(a) * 17 + 3, 4.4, p.z + Math.cos(a) * 17, p.x + Math.sin(a) * 8, 3.3, p.z + Math.cos(a) * 8] : [21.5, 4.5, 180.6 - k, lerp(p.x, 20, 0.15), 3.6, lerp(p.z, 190, 0.15)]; });
    audio.tema({ voz: 'piano', g: 0.13, hueco: 1 }); await g.ui.fade(false); sfx('horn'); await wait(2600); await this.op(PEAK.ferry); await wait(1200); await g.ui.fade(true, ''); this.tk = null; g.intro = null; g.G.scene.remove(caja); audio.tema(null); g.player.pos.set(20, 2.4, 150); g.player.yaw = Math.PI; this.fin(); await g.ui.fade(false);
  }

  // ---------- III. El faro, doce años tarde ----------
  async faro() {
    const g = this.g, y = heightAt(-59.5, -83.8); g.mode = 'cut'; await g.ui.fade(true, ''); g.actores = { chiyo: { x: -57.8, z: -81.4, yaw: 0.85, pose: { look: [0, 0] } } }; this.cam((t) => [lerp(205, 196, clamp(t / 20)), 7, lerp(58, 50, clamp(t / 20)), 150, 15, 10]); audio.calla(1); await g.ui.fade(false); await wait(900); await this.op(PEAK.faro.slice(0, 2)); await g.ui.fade(true, '');
    const lu = new THREE.PointLight('#fff0c4', 0, 14, 1.2), lc = new THREE.PointLight('#ffb978', 5, 9, 1.3); lu.position.set(-55.6, y + 2.6, -79.2); lc.position.set(-58.6, y + 2.2, -79.8); g.G.scene.add(lu, lc); const t1 = g.time; this.tk = () => { const f = ((g.time - t1) % 6) / 6; lu.intensity = 34 * Math.max(0, 1 - Math.abs(f - 0.35) * 9); lu.position.x = -61 + f * 15; }; this.cam((t) => [-55.9 - t * 0.02, y + 1.7, -78.3, -57.5, y + 1.3, -81.4]); await g.ui.fade(false); audio.calla(0); audio.tema({ voz: 'vibra', g: 0.09 }); await wait(1500); await this.op(PEAK.faro.slice(2)); await wait(700); await g.ui.fade(true, ''); this.tk = null; g.G.scene.remove(lu, lc); audio.tema(null); this.fin(); await g.ui.fade(false);
  }

  // ---------- VII. Colgar ----------
  async colgar() { const g = this.g; audio.tema({ voz: 'piano', g: 0.1, hueco: 1 }); const r = await g.ui.espera(PEAK.linea, 'Colgar'); audio.tema(null); audio.calla(1); sfx('coin'); await wait(500); g.S.flags.colgo = r; await this.op(PEAK.colgar[r]); audio.calla(0); }

  // ---------- VII. Ciento ocho escalones ----------
  async escalones() {
    const g = this.g, S = g.S, ui = g.ui, P = g.player, T = PEAK.escalones, z0 = 90.5, z1 = 65.2, st = { k: 0, v: 0 }; g.mode = 'cut'; await ui.fade(true, ''); await ui.leer(T.antes); S.hour = 17.7; g.rain = 0;
    const col = g.G.col, y = (x, z) => Math.max(heightAt(x, z), col.ground(x, z, heightAt(x, z) + 1.4, 1)), paso = () => (st.v ? 1.15 : 0); let br = 0, sal = -9; g.actores = { sachi: () => { const z = lerp(z0, z1, st.k) - (sal > 0 ? clamp((g.time - sal) / 0.42) * 0.55 : 0), h = clamp((g.time - sal) / 0.42); return { x: 9.45, y: y(9.45, z) + (h < 1 ? Math.sin(h * 3.14) * 0.34 : 0), z, yaw: Math.PI, pose: { speed: paso() } }; } }; g.pposa = () => ({ speed: paso() }); const t0 = { t: g.time };
    this.tk = () => { const dt = Math.min(0.1, g.time - t0.t); t0.t = g.time; if (st.v) st.k = Math.min(st.meta, st.k + dt / 62); const z = lerp(z0, z1, st.k) - (br ? 0.05 : -0.35); P.pos.set(br ? 10.05 : 10.6, y(10.3, z), z); P.yaw = Math.PI; if (st.v) { const n = Math.round(st.k * 107); if (n !== st.n) { st.n = n; if (n > 0) { ui.numero(n); sfx('step', 'stone'); } } } };
    const sube = async (n) => { st.meta = n / 107; st.v = 1; for (let i = 0; i < 2000 && st.k < st.meta - 1e-4; i++) await wait(60); st.v = 0; }, m = () => { const z = lerp(z0, z1, st.k); return [z, heightAt(10, z)]; };
    const lado = (s, d, h) => this.cam((t) => { const [z, h0] = m(); const cx = 10 + s * (d + 0.9), cz = z - 1.1 + Math.sin(t * 0.05) * 0.4; return [cx, Math.max(h0 + h + 1, heightAt(cx, cz) + 0.8), cz, 10, h0 + 0.95, z]; }), detras = () => this.cam(() => { const [z, h0] = m(); return [11.8, h0 + 1.9, z + 5.4, 9.8, h0 + 1.7, z - 3]; }), frente = () => this.cam(() => { const [z, h0] = m(); const zc = z - 4.6; return [9.2, Math.max(y(9.2, zc), h0 + 1) + 2.2, zc, 10.1, h0 + 1.1, z]; });
    detras(); await ui.fade(false); for (const [n, c, L, b] of T.tramos) { await sube(n); if (c === 'l') lado(-1, 3.4, 1.7); else if (c === 'r') lado(1, 3.6, 1.6); else if (c === 'f') frente(); else detras(); for (const [w, l] of L) await ui.say(w, l); if (b) br = 1; if (n === 68) audio.tema({ voz: 'piano', g: 0.09, hueco: 1 }); if (n === 90) detras(); }
    await sube(107); audio.tema(null); audio.calla(1); frente(); for (const [w, l] of T.cima) await ui.say(w, l); br = 0; await ui.say(null, T.salto); await wait(700); sfx('jump'); sal = g.time; await wait(430); sfx('land'); ui.numero(108); await wait(1400); for (const [w, l] of T.ocho) await ui.say(w, l); ui.numero(null);
    // arriba: el mar entero
    await ui.fade(true, ''); this.tk = null; const X = 10, Z = 63.4, Y = y(X, Z); g.actores = { sachi: { x: 9.5, y: y(9.5, Z), z: Z, yaw: 0.06 } }; g.pposa = null; P.pos.set(10.7, y(10.7, Z), Z - 0.2); P.yaw = 0.06; S.hour = 18.1; this.cam((t) => [X, Y + 2.1, Z - 5.4 - t * 0.02, X, Y + 0.5, Z + 9]); await ui.fade(false); await wait(1300); for (const [w, l] of T.vista) await ui.say(w, l); await wait(1100); await ui.say('sachi', T.nombre[0]); await wait(1600); await ui.say(null, T.nombre[1]);
    this.cam((t) => [9.2, Y + 1.5, Z + 2.6, 9.6, Y + 1.12, Z]); await wait(900); await ui.say('sachi', T.nombre[2]); sfx('bell'); this.cam((t) => [X, Y + 5 + t * 0.35, Z - 7 - t * 0.5, X, Y - 1, Z + 40]); await wait(4200); audio.calla(0); audio.tema({ voz: 'piano', g: 0.15 }); for (const [w, l] of T.fin) await ui.say(w, l); await wait(1500); await ui.fade(true, ''); await ui.leer(T.bajada); audio.tema(null); S.hour = 19.3; P.pos.set(10, y(10, 93.5), 93.5); await g.event('escalones'); this.fin(); await ui.fade(false);
  }

  // ---------- VIII. El fa ----------
  async fa() {
    const g = this.g, S = g.S, ui = g.ui, P = g.player, h = g.G.world.haruko, T = PEAK.fa, px = 116.5, pz = 92.5, ry = -1.9, o = h.position.clone(), oy = h.rotation.y; g.mode = 'cut'; await ui.fade(true, ''); S.hour = 18.45; g.rain = 0; const s = [px + Math.cos(ry) * 0.12 + Math.sin(ry) * 1.02, pz - Math.sin(ry) * 0.12 + Math.cos(ry) * 1.02], bx = 151, bz = 116; g.navega = 1; h.position.set(bx, -0.2, bz); h.rotation.y = 2.5;
    P.pos.set(s[0], heightAt(...s) - 0.12, s[1]); P.yaw = ry + Math.PI; let toca = 0; g.pposa = () => ({ sit: 1, sweep: toca > g.time }); const fx = Math.sin(2.5), fz = Math.cos(2.5); g.actores = { gen: () => ({ x: bx + fx * 1.35, y: h.position.y + 0.62, z: bz + fz * 1.35, yaw: Math.atan2(px - bx, pz - bz), lejos: 1 }) }; const luz = new THREE.PointLight('#ffb765', 9, 14, 1.4); luz.position.set(bx + fx * 0.6, 2.6, bz + fz * 0.6); g.G.scene.add(luz); const m = new Mesher(); m.jitter = 0; m.sph(0.14, '#ffdf9a', 0, 0, 0, { n: 8, mat: 'luz' }); const fl = m.build(g.G.mats); fl.position.set(bx + fx * 0.4, 1.95, bz + fz * 0.4); g.G.scene.add(fl);
    this.tk = () => { h.position.y = -0.2 + Math.sin(g.time * 0.9) * 0.05; h.rotation.z = Math.sin(g.time * 0.7) * 0.02; }; const a0 = Math.atan2(bx - px, bz - pz), y0 = heightAt(px, pz), piano = () => this.cam((t) => { const a = a0 + Math.PI + 0.5 - t * 0.006; return [px + Math.sin(a) * 5.2, y0 + 2.5, pz + Math.cos(a) * 5.2, px + Math.sin(a0) * 4, y0 + 0.8, pz + Math.cos(a0) * 4]; }), mar = () => this.cam((t) => [bx - 3.6 + t * 0.05, 1.75, bz - 4.4, bx + 0.5, 1.45, bz - 0.4]), manos = () => this.cam((t) => [s[0] + Math.sin(ry + 1.15) * 1.5, y0 + 1.95, s[1] + Math.cos(ry + 1.15) * 1.5, px + Math.sin(ry) * 0.4, y0 + 0.8, pz + Math.cos(ry) * 0.4]);
    audio.calla(1); piano(); await ui.fade(false); await wait(800); await ui.say(null, T.llegada); manos(); const N = audio.TEMA_N, k = N.findIndex((n) => n[1] === 77); await ui.toca(k + 1, T.pulsa, (i) => { toca = g.time + 0.5; if (i < k) audio.voz('piano', N[i][1], 1.6, 0.22); else sfx('land'); }); await wait(1700); await ui.say(null, T.hueco); piano();
    // desde el principio, sin pararse: el hueco cae en la segunda dieciocho
    const b = 60 / audio.TEMA_BPM; toca = 1e9; audio.tema({ voz: 'piano', g: 0.17, silba: 1, solo: 1 }); await wait(400 + b * 9.5 * 1000); mar(); await wait(b * 8.2 * 1000); g.actores.gen.pose = 1; await wait(b * 6 * 1000); await ui.leer(T.silbo.slice(0, 1), { op: 1 }); piano(); await wait(1500); await ui.leer(T.silbo.slice(1), { op: 1 }); await wait(b * 5 * 1000);
    await ui.fade(true, ''); this.tk = null; toca = 0; g.navega = 0; g.G.scene.remove(luz, fl); h.position.copy(o); h.rotation.set(0, oy, 0); const q = [px + 2.3, pz + 2.4]; g.actores = { gen: { x: q[0], z: q[1], yaw: Math.atan2(s[0] - q[0], s[1] - q[1]) } }; g.pposa = null; P.pos.set(s[0] + 0.1, heightAt(...s) + 0.05, s[1] + 0.5); P.yaw = Math.atan2(q[0] - P.pos.x, q[1] - P.pos.z); this.cam((t) => { const mx = (P.pos.x + q[0]) / 2, mz = (P.pos.z + q[1]) / 2, a = P.yaw - Math.PI / 2 - 0.35 + t * 0.006; return [mx + Math.sin(a) * 4, y0 + 1.7, mz + Math.cos(a) * 4, mx, y0 + 1.15, mz]; }); await ui.fade(false); for (const [w, l] of T.gen(S)) await ui.say(w, l); audio.tema(null); audio.calla(0); await ui.fade(true, ''); await g.event('fa'); this.fin(); await ui.fade(false);
  }

  // ---------- VIII. Contar hasta sesenta ----------
  // el pueblo en corro delante de la tarima, y un plano de cada cual
  corro() {
    const g = this.g, V = g.vil.list, C = 34, D = 127, A = {}, L = ['nao', 'mio', 'hana', 'chiyo', 'emi', 'isamu', 'tadashi', 'gen', 'sachi']; if (g.esta('shun')) L.splice(3, 0, 'shun'); L.forEach((id, i) => { const a = -0.95 + (i / (L.length - 1)) * 1.9, r = 5.2 + (i % 2) * 0.8; A[id] = { x: C + Math.sin(a) * r, z: D + Math.cos(a) * r, yaw: a + Math.PI }; }); A.riku = { x: C - 6.4, z: D + 2.2, yaw: 1.2 };
    for (const id in A) { const n = V[id]; n.pos.set(A[id].x, 2.2, A[id].z); n.p.yaw = A[id].yaw; } g.player.pos.set(C + 0.9, 2.25, D + 7.6); g.player.yaw = Math.PI; if (!this.luz) { this.luz = new THREE.PointLight('#ffb978', 34, 20, 1.25); this.luz.position.set(C + 0.4, 7, D + 3.1); g.G.scene.add(this.luz); } return (g.actores = A);
  }
  foco(tarima) { if (this.luz) { this.luz.position.set(...(tarima ? [35.6, 8.4, 135] : [34.4, 7, 130.1])); this.luz.intensity = tarima ? 26 : 34; } }
  apaga() { if (this.luz) this.g.G.scene.remove(this.luz); this.luz = null; }
  plano(id, r = 2.6, da = 0.5, up = 1.62) { const V = this.g.vil.list, n = V[id].pos, w = V[id].p.yaw + da; return (t) => [n.x + Math.sin(w + t * 0.02) * r, n.y + up, n.z + Math.cos(w + t * 0.02) * r, n.x, n.y + 1.38 * V[id].p.s, n.z]; }
  async contar() {
    const g = this.g, ui = g.ui, T = PEAK.sesenta, V = g.vil.list, C = 34, D = 127, a3 = (...a) => this.plano(...a);
    audio.calla(1); const A = this.corro(); delete A.riku; g.quieto = 'riku'; const ri = V.riku; ri.p.yaw = 0; ri.pos.set(C, 4.7, D + 1.35);
    const todos = (t) => { const a = 0.5 - t * 0.02; return [C + Math.sin(a) * 13.5, 5.6, D + Math.cos(a) * 13.5, C, 3.2, D + 1.5]; }, mar = (t) => [C - 6, 3.2, 141 + t * 0.1, C - 12, 3, 200], dorso = (t) => [C + 1.25, 6.75 + t * 0.03, D - 1.5 - t * 0.04, C - 0.6, 5, D + 14], cara = (t) => [ri.pos.x + Math.sin(0.5) * 2.5, ri.pos.y + 1.7, ri.pos.z + Math.cos(0.5) * 2.5, ri.pos.x, ri.pos.y + 1.45, ri.pos.z];
    const plano = { 1: cara, 7: a3('sachi', 2.7), 13: a3('isamu', 2.7, -0.5), 18: a3('chiyo', 2.5), 23: todos, 30: mar, 37: cara, 41: todos, 48: a3('gen', 2.5), 51: a3('nao', 2.5, -0.5), 54: dorso }; let voces = 0; g.pose = { talk: 1 }; const key = (k) => { if (k === 'ok' && voces) { sfx('voice', 180); ui.late(); } return true; }; ui.push(key);
    for (let n = 1; n <= 60; n++) {
      if (plano[n]) { this.cam(plano[n]); this.foco([1, 37, 54].includes(n)); } if (n === 41) { g.pose = {}; ui.numero(null); this.cam(cara); this.foco(1); await wait(2300); await ui.susurro(T.falla, 2600); this.cam(todos); this.foco(0); voces = 1; for (const id in A) A[id].pose = { talk: 1 }; ui.numero(41, T[41], 1); for (const v of [110, 140, 215, 250, 230, 390]) sfx('voice', v); await wait(2700); audio.calla(0); audio.tema({ voz: 'piano', g: 0.12, silba: 1 }); g.pose = { talk: 1 }; continue; }
      ui.numero(n, T[n], voces); sfx('voice', 170); if (voces) for (const v of [110, 215, 250, 390]) sfx('voice', v); await wait(n < 41 ? 880 : 940);
    }
    ui.pop(key); g.pose = {}; for (const id in A) A[id].pose = {}; ui.numero(null); audio.tema(null); audio.calla(1); this.foco(1); this.cam(dorso); await wait(4200); await ui.say(null, FINAL.silbato[2]); this.cam(cara); await wait(500); await ui.say('riku', T.riku);
    A.sachi = { x: C + 0.66, y: 4.7, z: D + 1.42, yaw: -Math.PI / 2 + 0.1 }; ri.p.yaw = Math.PI / 2 - 0.1; this.cam((t) => [C + 1.1 - t * 0.02, 6.35, D + 4.3, C + 0.33, 5.85, D + 1.4]); await ui.say(null, T.boton); await ui.say('sachi', T.sachi); await wait(1500); audio.calla(0); g.actores = null; g.quieto = null; g.pose = null; g.vil.snap = true; g.vil.update(0, true); g.vil.snap = false;
  }
}
