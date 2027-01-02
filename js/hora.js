// La hora de las tres: cuarenta minutos de niebla que nadie apuntó. Minutos perdidos, transistor y sereno.
import { extra } from './locales.js';
import * as THREE from '../vendor/three.module.min.js';
import { Person } from './actors.js';
import { Mesher } from './mesher.js';
import { heightAt, route } from './terrain.js';
import { waterLevel } from './fishing.js';
import { MINUTOS, MEJORAS, SERENO, LLAMADAS, LLAMADA_NADA, CUARENTA, HM } from './minutos.js';
import { Visiones } from './visiones.js';
import { Gata } from './gata.js';
import * as audio from './audio.js';
import { clamp, damp, dampAng, angDiff, rng } from './util.js';

const sfx = audio.sfx, PARADA = [-21, 116.6], MAX = 12;
export class Hora {
  constructor(g) {
    this.g = g; this.vis = new Visiones(g); this.on = false; this.k = 0; this.lista = []; this.bolsa = []; this.T = this.T0 = 1; const G = g.G, scene = G.scene;
    this.hilo = new THREE.MeshBasicMaterial({ color: '#ffdf8f', transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide });
    const hg = new THREE.CylinderGeometry(0.045, 0.09, 1, 5, 1, true).translate(0, 0.5, 0); this.pool = Array.from({ length: MAX }, () => { const r = new THREE.Group(), m = new Mesher(); m.jitter = 0; m.tube(0.24, 0.24, 0.05, '#fff3c4', 0, 0, -0.025, { r: [Math.PI / 2, 0, 0], n: 14, mat: 'luz' }); m.add(new THREE.TorusGeometry(0.25, 0.035, 5, 16), '#e0a63a', 0, 0, 0, { mat: 'luz' }); for (const s of [-1, 1]) { m.box(0.035, 0.17, 0.02, '#4a3426', 0, 0, s * 0.035, { mat: 'luz' }); m.box(0.13, 0.035, 0.02, '#4a3426', 0.05, 0, s * 0.035, { mat: 'luz' }); } const b = m.build(G.mats), h = new THREE.Mesh(hg, this.hilo); r.add(b, h); r.userData = { b, h }; r.visible = false; scene.add(r); return r; });
    // el sereno: uniforme, farol y la cara siempre en la sombra de la visera
    const p = (this.ser = new Person({ id: 'sereno', h: 1.1 })); const f = new Mesher(); f.jitter = 0; f.tube(0.012, 0.012, 0.16, '#2a2c33', 0, -0.2, 0); f.box(0.17, 0.03, 0.17, '#2a2c33', 0, -0.24, 0); f.box(0.12, 0.17, 0.12, '#ffd27a', 0, -0.41, 0, { mat: 'luz' }); f.box(0.17, 0.03, 0.17, '#2a2c33', 0, -0.44, 0); p.hand.add((this.far = f.build(G.mats))); p.root.visible = false; scene.add(p.root);
    this.s = { pos: new THREE.Vector3(0, -50, 0), st: 'fuera', path: null, t: 0, v: 0, ve: 0 }; this.foco = new THREE.PointLight('#ffc56b', 0, 20, 1.3); scene.add(this.foco);
    const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'), gr = x.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, '#ffd98a'); gr.addColorStop(0.35, '#a8722c'); gr.addColorStop(1, '#000'); x.fillStyle = gr; x.fillRect(0, 0, 32, 32); this.halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); this.halo.scale.setScalar(3.4); this.halo.visible = false; scene.add(this.halo);
    // cada minuto, en el hueco libre más cercano a donde lo perdió su dueño
    this.sitio = MINUTOS.map(([mx, mz]) => { for (let d = 0; d < 12; d += 0.4) for (let i = 0; i < (d ? 12 : 1); i++) { const a = i * 0.524 + d, x = mx + Math.cos(a) * d, z = mz + Math.sin(a) * d; if (!G.col.blocked(x, z, 0.5) && heightAt(x, z) > waterLevel(x, z) - 0.1 && (heightAt(x, z) > 0.4 || G.col.ground(x, z, 3, 1) > 1)) return [x, z]; } return [mx, mz]; }); this.gata = new Gata(g, this);
  }
  get min() { return this.g.S.min; }
  mejora(n) { return this.min.length >= n; }
  dura() { return 150 + (this.mejora(20) ? 60 : 0) + (this.g.S.flags.cafe === this.g.S.day ? 25 : 0) + (this.g.S.day - (this.g.S.flags.pescado ?? -9) <= 1 ? 30 : 0) + extra(this.g.S); }
  texto(i) { return { h: HM(i), t: MINUTOS[i][2] }; }
  meta() { const q = this.gata.meta(); if (q) return q; if (this.T < 35 || this.bolsa.length >= 6 || !this.lista.length) return PARADA; const P = this.g.player.pos; return this.lista.map((m) => [m.x, m.z]).sort((a, b) => Math.hypot(a[0] - P.x, a[1] - P.z) - Math.hypot(b[0] - P.x, b[1] - P.z))[0]; } // hacia dónde tira la gata
  dar(n) { const L = MINUTOS.map((_, i) => i).filter((i) => !this.min.includes(i)); for (let k = 0; k < n && L.length; k++) this.min.push(L.splice((Math.random() * L.length) | 0, 1)[0]); sfx('minuto'); this.g.ui.toast('Un minuto que no era mío'); this.sube(); }
  sube() { const n = this.min.length, a = this.g.S.flags.minN || 0; this.g.S.flags.minN = n; for (const [k, t, d] of MEJORAS) if (a < k && n >= k) (this.g.avisos ||= []).push(() => this.g.ui.mejora(k, t, d)); }

  // ---------- entrar y salir ----------
  async primera() { // la primera vez es parte de la historia
    const g = this.g; await this.entrar({ pr: 1, txt: ['~ A las tres menos uno me senté en la cama con el transistor en las rodillas. Me até los zapatos, aunque no pensaba ir a ninguna parte.', '~ A las tres se paró el reloj del vestíbulo. Luego el del pasillo. Me llevé el mío al oído y aún le pillé el último golpe.', '~ Por debajo de la puerta entraba niebla. Me subí los pies a la cama. Cuando vi lo que había hecho los volví a bajar, primero uno y luego el otro.'] });
    await g.piensa('~ Grité «¡oiga!». No hubo eco. Di una palmada y tampoco. ^sEl humo de la chimenea del hotel estaba quieto en el aire, entero, como una bufanda.\n* susto\n~ Me volví para entrar otra vez. Estuve un buen rato con la mano en el picaporte. ^mPensé que si entraba iba a pasarme la vida preguntándome qué había fuera.\n~ No se veía la acera de enfrente. El transistor chisporroteaba. Hice lo que me había dicho Benny. Giré la cabeza hacia un lado y bajó. La giré hacia el otro y se oyó, muy lejos, a alguien contando.\n~ Un gato negro echó a andar delante de mí. En la esquina se sentó a esperarme.'); g.ui.toast('El transistor suena más fuerte hacia donde hay un minuto perdido', 'transistor');
  }
  async entrar({ pr, txt } = {}) {
    const g = this.g, S = g.S, P = g.player, ui = g.ui; g.juegos.apear?.(true); if (g.mode === 'sit') g.standUp(); g.mode = 'cut'; sfx('clac'); await ui.fade(true, '<p class="hr">03:00</p>', 0.8); if (txt) await ui.lee(txt, { op: 0 }); else await g.cine.pausa(0.9); if (g.sala) g.fuera0(g.sala); S.hour = 3; g.rain = 0; this.on = true; this.bolsa = []; this.T0 = this.T = this.dura() + (pr ? 40 : 0); this.avis = 0; this.telo = 0; P.swim = false; P.vy = 0; this.sembrar(); this.poner(pr ? 'fuera' : 'patrulla'); this.k = 1; g.camara.corta(); g.vec.update(0.016); await this.vis.para(!!pr); g.mode = 'play';
  }
  async salir(como = 'aqui', antes) { // de esta hora siempre se vuelve a la cama
    const g = this.g, S = g.S, P = g.player; if (!this.on) return; if (this.bolsa.length && como !== 'pillado') this.guardar(true); g.mode = 'cut'; sfx('clac'); await g.ui.fade(true, '<p class="hr">03:11</p>', 1); if (antes) await g.ui.lee(antes, { op: 0 });
    this.on = false; this.lista = []; this.bolsa = []; for (const r of this.pool) r.visible = false; this.poner('fuera'); audio.radio(0, 0); S.hour = 4; const casa = S.obra.cama && S.flags.duerme === 'cabana' ? 'cabana' : 'h306'; g.sala = casa; g.int.mete(casa); const E = g.int.punto(casa, casa === 'h306' ? 'cama' : 'centro'); P.pos.set(E.x, E.y, E.z); P.yaw = P.md = E.yaw; await g.duerme({ h: 9.5, st: 0.82 });
  }
  sembrar() { // qué minutos se han caído esta noche
    const S = this.g.S, R = rng(S.seed + S.day * 57), P = this.g.player.pos, quedan = MINUTOS.map((_, i) => i).filter((i) => !S.min.includes(i)).map((i) => ({ i, x: this.sitio[i][0], z: this.sitio[i][1], o: R() })), cerca = [...quedan].sort((a, b) => Math.hypot(a.x - P.x, a.z - P.z) - Math.hypot(b.x - P.x, b.z - P.z)).slice(0, 4);
    this.lista = [...cerca, ...quedan.filter((m) => !cerca.includes(m)).sort((a, b) => a.o - b.o)].slice(0, MAX); this.lista.forEach((m, k) => { m.y = this.g.G.col.ground(m.x, m.z, Math.max(0, heightAt(m.x, m.z)) + 2.6, 0); m.r = this.pool[k]; m.r.position.set(m.x, m.y + 0.95, m.z); m.r.visible = true; });
  }
  quitar(m) { m.r.visible = false; this.lista.splice(this.lista.indexOf(m), 1); }
  async coger(m) { const g = this.g; this.quitar(m); this.bolsa.push(m.i); sfx('minuto'); g.buzz(30); g.amb.sparkle(m.x, m.y + 1, m.z, '#ffdf8f', 16); const T = this.texto(m.i); await g.conversa(() => this.vis.ve(m.i, [`[${T.h}] ${T.t}`])); }
  guardar(quieto) { const g = this.g, S = g.S, n = this.bolsa.length; if (!n) return 0; for (const i of this.bolsa) if (!S.min.includes(i)) S.min.push(i); this.bolsa = []; if (!quieto) sfx('guardar'); g.ui.toast(`${n} ${n === 1 ? 'minuto' : 'minutos'} a salvo. Llevo ${S.min.length} de 40`, 'transistor'); this.sube(); g.sube('ojo', n * 2, 'minuto'); g.trama.toca('minuto', ''); g.save(); return n; }

  // ---------- el sereno ----------
  poner(st) { const s = this.s; s.st = st; s.path = null; s.t = 0; s.v = 0; const f = st === 'fuera'; this.ser.root.visible = this.halo.visible = !f; if (f) { s.pos.y = -50; this.foco.intensity = 0; return; } if (st === 'patrulla') { const P = this.g.player.pos, L = [[-88, 100], [98, 56], [58, -70], [10, 52], [-22, 112], [20, 126]].filter((p) => Math.hypot(p[0] - P.x, p[1] - P.z) > 60), p = L[(Math.random() * L.length) | 0] || [58, -70]; s.pos.set(p[0], heightAt(...p), p[1]); } }
  ve(d) { const g = this.g, P = g.player, s = this.s, a = Math.abs(angDiff(this.ser.yaw, Math.atan2(P.pos.x - s.pos.x, P.pos.z - s.pos.z))), m = this.mejora(12) ? 0.62 : 1, ruido = g.bici ? 1.5 : P.speed > 5.2 ? 1.15 : P.speed > 0.5 ? 0.75 : 0.45; return d < 4.2 * ruido * m || (d < 15 * m * (0.6 + 0.4 * ruido) && a < 0.75); }
  sereno(dt) {
    const g = this.g, P = g.player, s = this.s, col = g.G.col, d = Math.hypot(P.pos.x - s.pos.x, P.pos.z - s.pos.z); if (s.st === 'fuera') return; let v = 0; s.t += dt; const seguro = Math.hypot(P.pos.x - PARADA[0], P.pos.z - PARADA[1]) < 4.5;
    if (s.st === 'patrulla' || s.st === 'barre') {
      if (s.st === 'barre') { if (s.t > 5.5) { if (this.lista.includes(s.m)) { this.quitar(s.m); if (d < 60) g.ui.toast('El sereno ha recogido un minuto'); } s.m = null; s.st = 'patrulla'; } }
      else { if (!s.path?.length) { const L = this.lista.map((m) => [Math.hypot(m.x - s.pos.x, m.z - s.pos.z), m]).filter((e) => e[0] > 1).sort((a, b) => a[0] - b[0]), m = L.length ? L[(Math.random() * Math.min(3, L.length)) | 0][1] : null, q = m ? [m.x, m.z] : [[20, 112], [98, 56], [10, 52]][(Math.random() * 3) | 0]; s.m = m; s.path = route(s.pos.x, s.pos.z, q[0], q[1]); } v = 2.8; this.camina(dt, v); if (!s.path.length) { s.t = 0; if (s.m && this.lista.includes(s.m) && Math.hypot(s.m.x - s.pos.x, s.m.z - s.pos.z) < 1.5) s.st = 'barre'; } }
      if (!seguro && !P.swim) { s.ve = clamp(s.ve + (this.ve(d) ? dt * (d < 6 ? 3 : 1.4) : -dt * 0.6)); if (s.ve >= 1) { s.st = 'persigue'; s.t = 0; const k = (Math.random() * 3) | 0; sfx('alto'); if (!g.auto) audio.frase('sereno', 'alto', 1 / (1 + d * 0.04), 0, k); g.ui.toast(SERENO.alto[k]); g.buzz(60); } } else s.ve = Math.max(0, s.ve - dt);
    } else if (s.st === 'persigue') {
      s.ve = 1; const a = Math.atan2(P.pos.x - s.pos.x, P.pos.z - s.pos.z); v = 5.9; const x0 = s.pos.x, z0 = s.pos.z; s.pos.x += Math.sin(a) * v * dt; s.pos.z += Math.cos(a) * v * dt; col.resolve(s.pos, 0.35); if (heightAt(s.pos.x, s.pos.z) < 0.1 && col.ground(s.pos.x, s.pos.z, s.pos.y + 1) < 1) { s.pos.x = x0; s.pos.z = z0; } this.ser.yaw = dampAng(this.ser.yaw, a, 9, dt); s.per = d > 19 || P.swim || seguro ? (s.per || 0) + dt : 0; if (seguro || s.per > 1.4) { s.st = 'patrulla'; s.path = null; s.ve = 0; s.per = 0; g.ui.toast(seguro ? 'En la parada no puede detenerme' : 'El sereno ha perdido la pista'); } else if (d < 1.25 && Math.abs(P.pos.y - s.pos.y) < 2) { this.pillado(); return; }
    }
    s.v = damp(s.v, v, 8, dt); s.pos.y = damp(s.pos.y, Math.max(col.ground(s.pos.x, s.pos.z, s.pos.y + 0.8, 0.9), heightAt(s.pos.x, s.pos.z)), 12, dt); this.pinta(dt, { speed: s.v, sweep: s.st === 'barre', look: [0, 0] });
  }
  camina(dt, v) { const s = this.s; let L = v * dt; while (L > 0 && s.path.length) { const [x, z] = s.path[0], dx = x - s.pos.x, dz = z - s.pos.z, D = Math.hypot(dx, dz); if (D < 0.15) { s.path.shift(); continue; } const k = Math.min(D, L); s.pos.x += (dx / D) * k; s.pos.z += (dz / D) * k; L -= k; this.ser.yaw = dampAng(this.ser.yaw, Math.atan2(dx, dz), 5, dt); } }
  pinta(dt, a) { const p = this.ser, s = this.s, y = s.pos.y + 0.95, h = [s.pos.x + Math.cos(p.yaw) * 0.32 + Math.sin(p.yaw) * 0.2, s.pos.z - Math.sin(p.yaw) * 0.32 + Math.cos(p.yaw) * 0.2]; p.root.position.copy(s.pos); p.root.rotation.y = p.yaw; p.root.visible = true; p.update(dt, a); if (s.pose) p.plomo(this.far); else this.far.rotation.set(0, 0, 0); this.foco.position.set(h[0], y, h[1]); this.foco.intensity = damp(this.foco.intensity, s.luz ?? (s.st === 'banco' ? 2.5 : 11), 4, dt); this.halo.visible = true; this.halo.position.set(h[0], y - 0.1, h[1]); this.halo.scale.setScalar(s.luz ? 0.55 : s.st === 'persigue' ? 3.4 : s.st === 'banco' ? 1.1 : 2.1); }
  async pillado() { const g = this.g, n = this.bolsa.length, f = (g.S.flags.pil = (g.S.flags.pil || 0) + 1); this.bolsa = []; sfx('snap'); g.buzz(200); this.s.st = 'habla'; const P = g.player.pos, s = this.s; g.player.yaw = Math.atan2(s.pos.x - P.x, s.pos.z - P.z); await this.vis.registra(n, () => g.piensa(SERENO.pillado[(f - 1) % 3])); await this.salir('pillado', [n ? `~ Me desperté con los bolsillos del revés. ${n === 1 ? 'El minuto ya no estaba.' : `Los ${n} minutos ya no estaban.`} Habría que volver a buscarlos otra noche.` : '~ Me desperté encima de la colcha, con los zapatos puestos.']); }

  // ---------- la parada y la cabina ----------
  async parada() {
    const g = this.g, S = g.S; if (S.min.length + this.bolsa.length >= 40 && !S.flags.cuarenta) { this.guardar(true); S.flags.cuarenta = 1; this.poner('fuera'); g.musica = 'nada'; audio.cajita(0.09); await g.conversa(() => this.vis.banco(CUARENTA)); g.musica = null; return this.salir('cama'); }
    const i = (S.flags.banco = (S.flags.banco || 0) + 1) - 1; if (this.s.st !== 'fuera') this.poner('fuera'); await g.conversa(() => this.vis.sienta(async () => { if (this.bn !== S.day) { await g.di('~', SERENO.banco[i % SERENO.banco.length]); this.bn = S.day; } this.guardar(); const v = await g.di('~', `~ Quedaban ${Math.max(1, Math.ceil(this.T / 60))} minutos para que se fuera la niebla.\n? Volver a salir | no\n? Irme a la cama | si`); this.fuera = v === 'si'; })); if (this.fuera) return this.salir('cama'); this.poner('patrulla');
  }
  async cabina() { // suena una vez por noche
    const g = this.g, S = g.S; if (!this.on || this.telo === 2) return g.piensa(LLAMADA_NADA); this.telo = 2; const i = S.flags.llam || 0; if (i >= LLAMADAS.length) return g.piensa(LLAMADA_NADA); S.flags.llam = i + 1; for (let k = 0; k < 2; k++) { sfx('tel', 0.8); await g.cine.pausa(1.2); } await g.conversa(() => this.vis.llama(() => g.di('~', LLAMADAS[i]))); if (i === LLAMADAS.length - 1) this.dar(1);
  }
  // ---------- cada fotograma ----------
  update(dt) {
    this.vis.update(dt); this.gata.update(dt); const g = this.g, S = g.S, P = g.player; this.k = damp(this.k, this.on ? 1 : 0, this.on ? 3 : 1.6, dt); if (!this.on) { if (this.sig) { this.sig = 0; audio.radio(0, 0); } return; } const juega = g.mode === 'play', alto = this.mejora(30) ? 30 : 4.5; this.hilo.opacity = this.mejora(30) ? 0.55 : 0.34;
    for (const m of this.lista) { const u = m.r.userData; u.b.rotation.y = g.time * 1.6 + m.i; u.b.scale.setScalar(1); m.r.position.y = m.y + 0.95 + Math.sin(g.time * 2 + m.i) * 0.07; u.h.scale.set(1, alto, 1); }
    S.hour = 3; if (juega || g.mode === 'sit') { this.T -= dt; if (this.telo !== 2 && this.T0 - this.T > 25 && (S.flags.llam || 0) < LLAMADAS.length && (this.telT = (this.telT ?? 0) - dt) < 0) { this.telT = 3.1; this.telo = 1; sfx('tel', clamp(1.05 - Math.hypot(P.pos.x + 0.4, P.pos.z - 116.2) / 70, 0, 0.9)); } }
    if (juega) { if (this.T < 20 && !this.avis) { this.avis = 1; g.ui.toast('La niebla empieza a irse'); sfx('tic'); } if (this.T <= 0) return void this.salir(); for (const m of this.lista) if (Math.hypot(m.x - P.pos.x, m.z - P.pos.z) < 1.35 && Math.abs(m.y - P.pos.y) < 2.4) { this.coger(m); break; } this.sereno(dt); } else if (this.s.st !== 'fuera') this.pinta(dt, this.s.pose || {}); this.sintoniza(dt, juega);
  }
  sintoniza(dt, on) { // antena direccional: sube al apuntar la cámara hacia el minuto más próximo
    const g = this.g, P = g.player.pos, R = this.mejora(5) ? 125 : 62; let b = null, bd = 1e9; for (const m of this.lista) { const d = Math.hypot(m.x - P.x, m.z - P.z); if (d < bd) { bd = d; b = m; } } let s = 0; if (b && on) { const a = Math.abs(angDiff(g.cam.yaw + Math.PI, Math.atan2(b.x - P.x, b.z - P.z))); s = clamp(1.12 - bd / R) * (bd < 5 ? 1 : 0.35 + 0.65 * clamp(1.15 - a / 1.5)); } this.sig = damp(this.sig || 0, s, 7, dt); audio.radio(on ? 0.35 + this.sig : 0, this.sig); this.cerca = b; this.cd = bd;
  }
}
