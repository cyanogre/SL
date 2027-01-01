// Los vecinos: van de un sitio a otro según su rutina, entran y salen de las casas, y se fijan en quien pasa.
import * as THREE from '../vendor/three.module.min.js';
import { TRAJE } from './retratos.js';
import * as audio from './audio.js';
import { VOCES } from './voces.js';
import { Person, Cat, makeRod, PUBLICO, GALA, cargaPublico, hayPublico } from './actors.js';
import { NPCS, GATOS } from './data.js';
import { RUTINA, CASA, DONDE, SALA_EN } from './rutinas.js';
import { route, heightAt, PLACES } from './terrain.js';
import { Mesher } from './mesher.js';
import { angDiff, clamp, damp, dampAng } from './util.js';
import { reposo, suelta, conMateriales } from './reposo.js';
import { presentes, sirve, camarero, cantando, rumor } from './bar.js';

const PI = Math.PI;

const PARAGUAS = { vera: '#2c3440', odile: '#17161a', rox: '#7c2f34', clara: '#3f5a3a', iris: '#5a2436', sunny: '#c9a12e', bell: '#2f4a6b', nell: '#6b4a5f', benny: '#2f7a72', lasalle: '#3a2c22', dorian: '#23262c', vivian: '#8a1c2e', gus: null };
export function paraguas(mats, color) { // mango en el origen: la mano lo coge por abajo
  const m = new Mesher(); m.jitter = 0; m.tube(0.013, 0.013, 1.02, '#5a4432', 0, -0.14, 0, { n: 6 }); m.tube(0.022, 0.018, 0.13, '#2b2622', 0, -0.2, 0, { n: 6 }); m.tube(0.66, 0.4, 0.13, color, 0, 0.68, 0, { n: 8 }); m.tube(0.4, 0.03, 0.1, color, 0, 0.81, 0, { n: 8 }); m.tube(0.01, 0.006, 0.09, '#c9c7bb', 0, 0.91, 0, { n: 5 }); return m.build(mats);
}
// el público de las noches que canta Rox: sala, [x, z, giro, sentado]. Ningún vecino usa estos sitios
const BUTACA = { pilar: [0.62, 1.76, PI / 2, 1], noemi: [0.62, 2.46, PI / 2, 1], tom: [4.02, 2.46, PI / 2, 1], celia: [4.02, 1.76, PI / 2, 1], mateo: [-2.9, 2.75, 2.1, 0], aldo: [-4.3, 2.3, 1.95, 0], hugo: [-2.95, 0.55, 1.75, 0] };
const DICHO = { pilar: ['«Le puse una vela a esa chica el día que debutó. Y mira.»', '«Nell dijo que vendrías. Ha dicho hasta lo que cenas. Aquí los secretos duran lo que tarda en hervir la sopa.»'], noemi: ['«Vengo en el ferry sólo por esto. Luego no hay barco y me quedo a dormir en el banco.»', '«Chist.»'], tom: ['«Se lo voy a pedir esta noche. Llevo diciéndolo desde agosto.»', '«¿Se me nota?»'], celia: ['«Tiene algo que decirme. Lleva así desde agosto.»', '«No le digas que lo sé.»'], mateo: ['«A la ronda invito yo. A la primera, ¿eh?»', '«En la mar no hay piano. Aquí me resarzo.»'], aldo: ['«La acompañé una temporada. Me echó por lento. Tenía razón.»', '«Escuche la mano izquierda, joven. Ahí está todo.»'], hugo: ['«Te lo dije. Hay un trozo que parece el final.»', '«Yo ya no me siento. De pie se oye mejor.»'] };
export class Vecinos {
  constructor(g) { conMateriales(g.G.mats);
    this.g = g; this.list = {}; const W = g.G.world;
    for (const id in NPCS) {
      const p = new Person({ id }), n = (this.list[id] = { id, p, pos: new THREE.Vector3(), esp: undefined, sitio: null, legs: [], k: -9, home: true, vel: 1.4, pose: null, idle: 0 }); g.G.scene.add(p.root); p.root.visible = false;
      if (PARAGUAS[id]) { n.par = paraguas(g.G.mats, PARAGUAS[id]); n.par.visible = false; n.par.traverse((m) => (m.userData.sinCaras = 1)); p.hand.add(n.par); n.par.position.set(0, -0.02, 0.02); } const c = CASA[id]; n.casa = typeof c === 'string' ? c : null; n.puerta = typeof c === 'string' ? [W.puertas[c].x, W.puertas[c].z] : c;
    }
    this.pub = {}; const v = this.list.gus; v.cana = makeRod(); v.cana.visible = false; v.p.hand.add(v.cana);
    this.cats = GATOS.map(([name, a, b, c, h], i) => { const cat = new Cat(a, b, c); g.G.scene.add(cat.root); const tono = [1.02, 0.84, 1.2, 0.92, 1.1, 0.98][i]; return { name, cat, voz: 3 + Math.random() * 20, vio: 0, maulla(v = 1) { this.voz = 25 + Math.random() * 45; cat.boca = 0.7; audio.maulla(v, tono); }, h, x: h[0], z: h[1], tx: h[0], tz: h[1], w: 2, happy: 0, run: 1.2, y: heightAt(h[0], h[1]) + 1 }; });
  }
  // ---------- el público y el vestido ----------
  async traePublico() { if (!(await cargaPublico())) return; for (const id of PUBLICO) if (!this.pub[id]) { const p = new Person({ id }); this.g.G.scene.add(p.root); p.root.visible = false; this.pub[id] = { id, p, pos: new THREE.Vector3(), esp: 'bar', legs: [], sent: 0 }; } }
  butacas() { return Object.fromEntries(Object.keys(this.pub).map((id) => { const [x, z, yaw, sit] = BUTACA[id]; return [id, { x, z, yaw, sit }]; })); }
  oye(id, i) { const t = this.g.time + i * 3.1, b = BUTACA[id], s = Math.sin(t * 0.5); return { look: [b ? (b[3] ? 0.85 : 0.1) + 0.04 * s : 0.12 + 0.05 * s, 0.02 * s], bow: 0.03 + 0.025 * Math.sin(t * 1.65), ...(b && !b[3] && this.pub[id] ? reposo(this.pub[id].p, id, this.g.time) : null) }; }
  noche() { const S = this.g.S, h = S.hour < 5 ? S.hour + 24 : S.hour; return h >= 19.5 && h < 26.4 && (S.flags.gala === S.day - (S.hour < 5 ? 1 : 0) || (S.rel.rox?.met && (S.day - 1) % 7 === 4 && h >= 20 && h < 23.6)); } // la noche que se la conoce, y los viernes
  // quién hay hoy: el lleno de las noches grandes, o unos pocos
  gente() { const S = this.g.S, L = this.noche() ? PUBLICO.filter((k) => k !== 'hugo' || S.flags.gala === S.day - (S.hour < 5 ? 1 : 0)) : presentes(S); return sirve(S) && !L.includes('hugo') ? [...L, 'hugo'] : L; }
  sirviendo(id) { return id === 'hugo' && sirve(this.g.S); }
  viste(id, gala) { // cambia de ropa: es otra persona encima del mismo sitio
    const n = this.list[id]; if (!!n.gala === !!gala || (gala && !hayPublico())) return; n.calle ||= n.p; if (gala && !n.pg) { const p = (n.pg = new Person({ id: GALA })), m = new Mesher(); m.jitter = 0; m.tube(0.0045, 0.0045, 0.058, '#e9dcae', 0, 0, 0, { n: 5, r: [0, 0, 0.5] }); m.tube(0.0045, 0.0045, 0.052, '#e9dcae', -0.008, 0.008, -0.009, { n: 5, r: [0, 0, 0.62] }); m.sph(0.009, '#f2e6bd', -0.026, 0.05, -0.004, { n: 6 }); const a = m.build(this.g.G.mats); const j = p.D.J, y = 1.06, pz = this.atras(p.D, y); a.position.set(0.02 - j[2].x, y - j[2].y, pz - 0.006 - j[2].z); a.scale.setScalar(1.3); p.B.spine2.add(a); this.g.G.scene.add(p.root); p.root.visible = false; }
    const v = n.p, p = gala ? n.pg : n.calle; n.gala = !!gala; TRAJE[id] = gala ? id + 'gala' : null; p.root.visible = v.root.visible; p.root.position.copy(v.root.position); p.yaw = v.yaw; v.root.visible = false; n.p = p; if (n.par) p.hand.add(n.par);
  }
  atras(D, y) { const P = D.body.attributes.position; let z = 0; for (let i = 0; i < P.count; i++) if (Math.abs(P.getY(i) - y) < 0.05 && Math.abs(P.getX(i)) < 0.06) z = Math.min(z, P.getZ(i)); return z; } // hasta dónde llega la espalda a esa altura
  publico(dt) {
    const g = this.g, hay = this.noche(), G = this.gente(), alg = G.length > 0; if (g.sala !== 'bar') { if (!this.pidio && ((g.S.flags.chapuzas && !g.S.rel.rox?.met) || alg) && g.started) { this.pidio = 1; setTimeout(() => this.traePublico(), 2500); } } else if (alg && !hayPublico()) { if (!this.pidio2) { this.pidio2 = 1; this.traePublico(); } }
    if (!g.actores) { const quiere = hay && hayPublico(), r = this.list.rox; if (!!r.gala !== quiere && (!r.p.root.visible || this.snap || g.ui.negro)) this.viste('rox', quiere); } let i = 0;
    for (const id in this.pub) { const n = this.pub[id], A = g.actores?.[id]; i++; if (A) { this.actor(n, A, dt); continue; } const v = G.includes(id) && g.sala === 'bar' && !g.hora.on && (!g.actores || g.actores.resto); n.p.root.visible = v; if (n.ban && !(v && this.sirviendo(id))) n.ban.visible = false; if (!v) continue; if (this.sirviendo(id)) { suelta(n.p); camarero(this, n, dt); continue; } const b = BUTACA[id], q = g.int.S.bar; n.pos.set(q.cx + b[0], 80, q.cz + b[1]); n.sent = b[3]; n.p.root.position.copy(n.pos); n.p.yaw = n.p.root.rotation.y = b[2]; n.p.detail(true); if (n.saluda > 0) n.saluda -= dt; const a = angDiff(b[2], this.mira(n)), o = this.oye(id, i); if (n.saluda > 0) o.look = [clamp(a, -1.1, 1.1), 0]; n.p.update(dt, { ...o, sit: b[3], talk: n.saluda > 0.6 }); }
  }
  // toses, carraspeos y suspiros de quien anda cerca, de vez en cuando. Los mayores tosen más
  ruidos(dt) {
    const g = this.g, P = g.player.pos; if (g.mode !== 'play' || g.hora.on || (this.ruT = (this.ruT ?? 14) - dt) > 0) return; const bar = g.sala === 'bar' && this.noche() && !g.musica; this.ruT = bar ? 7 + Math.random() * 11 : 16 + Math.random() * 26; if (bar && Math.random() < 0.7) return void audio.frase('gente', ['tos_viejo', 'tos_mujer', 'tos_hondo'][(Math.random() * 3) | 0], 0.3 + Math.random() * 0.2, 0);
    let c = null, m = 9; for (const id in this.list) { const n = this.list[id], d = Math.hypot(n.pos.x - P.x, n.pos.z - P.z) + Math.random() * 3; if (VOCES[id] && n.p.root.visible && !n.home && this.aLaVista(n) && d < m) { m = d; c = id; } } if (!c) return;
    const V = VOCES[c], q = V.tos ? ['tos', 'tos', 'suspiro', 'mmm'] : [V.ejem ? 'ejem' : 'aire', 'suspiro', 'mmm']; audio.frase(c, q[(Math.random() * q.length) | 0], 0.75 / (1 + m * 0.22), 0);
  }
  dice(id) { if (this.sirviendo(id)) return void this.g.cosas.usa({ kind: 'bar', id: 'camarero' }); const ru = rumor(this.g, id); if (ru) { this.pub[id].saluda = 2.8; return void this.g.trama.escena(() => this.g.piensa(ru)); } const n = this.pub[id], L = DICHO[id]; n.saluda = 2.8; n.i = ((n.i ?? -1) + 1) % L.length; this.g.ui.globo(n, L[n.i].slice(1, -1)); }
  // ---------- dónde toca estar ----------
  hoy(id) { const g = this.g, S = g.S, k = `${S.day}|${g.llueve}|${g.cap()}`, n = this.list[id]; if (n.rk !== k) { n.rk = k; n.rut = RUTINA[id]((S.day - 1) % 7, g.llueve, g.cap()); } return n.rut; }
  toca(id) { const g = this.g, o = g.trama?.sitio?.(id); if (o !== undefined && o !== null) return Array.isArray(o) && o.length === 1 ? [0, o[0]] : [0, o, g.trama.pose?.(id)]; const h = g.S.hour < 4.8 ? g.S.hour + 24 : g.S.hour, R = this.hoy(id); let e = null; for (const x of R) if (x[0] <= h) e = x; return e || [0, null]; }
  esta(id) { const S = this.g.S; return id === 'dorian' || id === 'vivian' ? !!S.flags[id] : id === 'bell' ? !S.flags.sinbell : id === 'lasalle' ? this.g.cap() < 6 : true; } // Dorian no aparece hasta que la historia lo trae
  destino(w) { if (w == null) return null; if (typeof w === 'string') { const [s, k] = w.split(':'), q = this.g.int.punto(s, k); return { esp: s, ...q }; } return { esp: null, x: w[0], z: w[1], yaw: w[2] || 0, sit: 0 }; }
  puertaDe(s) { const W = this.g.G.world.puertas; return W[s] || W[{ despacho: 'hotel', h306: 'hotel', h307: 'hotel', bodega: 'hotel' }[s]]; }
  // un camino por tramos: salir, andar por fuera y entrar
  camino(n, D) {
    const L = [], I = this.g.int, pasillo = (s, ax, az, bx, bz) => I.ruta(s, ax, az, bx, bz); let a = [n.pos.x, n.pos.z], e = n.esp; if (e === undefined) e = null;
    if (e !== (D?.esp ?? null) || !D) { if (e) { const q = I.entrada(e); L.push({ esp: e, p: pasillo(e, a[0], a[1], q.x, q.z) }); const d = this.puertaDe(e); a = [d.x, d.z]; } if (!D) { if (n.casa) { L.push({ esp: null, a, p: route(a[0], a[1], ...n.puerta), fin: 1 }); return L; } L.push({ esp: null, a, p: route(a[0], a[1], ...n.puerta), fin: 1 }); return L; } if (D.esp) { const d = this.puertaDe(D.esp); L.push({ esp: null, a, p: route(a[0], a[1], d.x, d.z) }); const q = I.entrada(D.esp); L.push({ esp: D.esp, a: [q.x, q.z], p: pasillo(D.esp, q.x, q.z, D.x, D.z) }); } else L.push({ esp: null, a, p: route(a[0], a[1], D.x, D.z) }); } else L.push({ esp: e, p: e ? pasillo(e, a[0], a[1], D.x, D.z) : route(a[0], a[1], D.x, D.z) });
    return L;
  }
  suelo(n) { return n.esp ? this.g.G.col.ground(n.pos.x, n.pos.z, n.pos.y + 0.5, 0.5) : this.g.G.col.ground(n.pos.x, n.pos.z, Math.max(n.pos.y, heightAt(n.pos.x, n.pos.z)) + 0.8, 0.9); }
  pon(n, D) { n.sent = D?.sit ? 1 : 0; if (!D) { n.home = true; n.legs = []; n.esp = null; n.pos.set(n.puerta[0], heightAt(...n.puerta), n.puerta[1]); n.D = null; return; } n.home = false; n.legs = []; n.esp = D.esp; n.D = D; n.pos.set(D.x, D.esp ? D.y : Math.max(heightAt(D.x, D.z), 0) + 2.6, D.z); if (!D.esp) n.pos.y = this.g.G.col.ground(D.x, D.z, n.pos.y, 1); n.p.yaw = D.yaw; }
  // todos a su sitio de golpe, menos quien se estaba viendo (quedan): ése se va andando, si es que se tiene que ir
  reset(quedan = []) { for (const id in this.list) { const n = this.list[id]; n.k = null; if (quedan.includes(id)) { n.k = ''; n.queda = 1; n.legs = []; n.home = false; } } this.snap = true; this.update(0.016); this.snap = false; for (const id of quedan) this.list[id].queda = 0; }
  lugar(id) { const n = this.list[id]; if (!n || !this.esta(id)) return null; if (n.esp) { const d = this.puertaDe(n.esp); return [d.x, d.z]; } return n.home ? [...n.puerta] : [n.pos.x, n.pos.z]; } // en el mapa
  dondeTxt(id) { const n = this.list[id], w = this.toca(id)[1]; if (n.home) return 'En casa, con la puerta cerrada'; if (typeof w === 'string') return DONDE[w] || SALA_EN[w.split(':')[0]] || ''; if (n.esp) return SALA_EN[n.esp] || ''; let b = '', bd = 1e9; for (const k in PLACES) { const d = Math.hypot(PLACES[k].x - n.pos.x, PLACES[k].z - n.pos.z); if (d < bd) { bd = d; b = PLACES[k].name; } } return 'Cerca de: ' + b; }
  mira(n) { const P = this.g.player.pos; return Math.atan2(P.x - n.pos.x, P.z - n.pos.z); }
  // la gente ocupa sitio: Leo no pasa a través de nadie, lo rodea. Si se queda encajado contra algo, al rato se le deja pasar
  topa(P, dt, r = 0.7, empuja = false) {
    const g = this.g; let toca = null; this.empuja = empuja;
    for (const n of [...Object.values(this.list), ...Object.values(this.pub)]) { const q = n.p.root.position; if (!n.p.root.visible || Math.abs(q.y - P.pos.y) > 1.3) continue; const dx = P.pos.x - q.x, dz = P.pos.z - q.z, d = Math.hypot(dx, dz), R = n.sent > 0.5 ? r - 0.24 : r; if (d >= R) { if (n.paso && d > R + 0.15) n.paso = 0; continue; } if (n.paso) continue;
      const k = Math.min(R - d, 9 * dt) / (d || 1); P.pos.x += (d ? dx : 1) * k; P.pos.z += dz * k; toca = n; }
    if (!toca) { this.tope = 0; this.tope0 = null; return false; } g.G.col.resolve(P.pos, 0.3); const x = P.pos.x, z = P.pos.z; this.tope = Math.hypot(x - (this.tx ?? x), z - (this.tz ?? z)) < 0.35 * dt ? (this.tope || 0) + dt : 0; this.tx = x; this.tz = z; // de frente: se rodea por un lado, y si por ahí no se cabe, por el otro
    if (this.empuja && this.tope0 !== toca) { this.tope0 = toca; this.lado = 0; this.nl = 0; } if (this.empuja) { const q = toca.p.root.position, dx = P.pos.x - q.x, dz = P.pos.z - q.z, d = Math.hypot(dx, dz) || 1, s = Math.sin(P.md ?? P.yaw), c = Math.cos(P.md ?? P.yaw), l = (this.lado ||= dx * c - dz * s >= 0 ? 1 : -1), a = P.pos.x, b = P.pos.z, v = 1.7 * dt * l; if (dx * s + dz * c < 0) { P.pos.x += (c * v * Math.abs(dx * s + dz * c)) / d; P.pos.z -= (s * v * Math.abs(dx * s + dz * c)) / d; g.G.col.resolve(P.pos, 0.3); if (Math.hypot(P.pos.x - a, P.pos.z - b) < 0.3 * dt && this.tope > 0.4) { this.lado = -l; this.tope = 0; if (++this.nl > 3) { toca.paso = 1; this.nl = 0; } } } } return true;
  }
  // y quien va andando se aparta un poco al cruzarse con otro
  aparta(n, dt, va) {
    const o = (n.des ||= { x: 0, z: 0 }); let x = 0, z = 0; if (va) { const f = (q) => { const dx = n.pos.x - q.x, dz = n.pos.z - q.z, d = Math.hypot(dx, dz); if (d > 1.1 || Math.abs(q.y - n.pos.y) > 1.3) return; const s = Math.sin(n.p.yaw), c = Math.cos(n.p.yaw), l = dx * c - dz * s >= 0 ? 1 : -1, k = Math.min(0.55, 1.1 - d) * l; x += c * k; z -= s * k; }; for (const id in this.list) { const m = this.list[id]; if (m !== n && m.p.root.visible && m.esp === n.esp) f(m.p.root.position); } f(this.g.player.pos); const L = Math.hypot(x, z); if (L > 0.55) { x *= 0.55 / L; z *= 0.55 / L; } }
    o.x = damp(o.x, x, 5, dt); o.z = damp(o.z, z, 5, dt); if (Math.abs(o.x) + Math.abs(o.z) > 0.01) { const q = { x: n.pos.x + o.x, y: n.pos.y, z: n.pos.z + o.z }; if (n.sent < 0.1 && va) this.g.G.col.resolve(q, 0.2); n.p.root.position.x = q.x; n.p.root.position.z = q.z; }
  }
  aLaVista(n) { return n.esp ? this.g.sala === n.esp : !this.g.sala && !n.home; }
  // ---------- cada fotograma ----------
  update(dt) {
    const g = this.g, S = g.S, P = g.player.pos, ll = g.rain > 0.35; this.publico(dt); this.ruidos(dt);
    for (const id in this.list) {
      const n = this.list[id], A = g.actores?.[id]; if (g.actores) { if (A) this.actor(n, A, dt); else if (!g.actores.resto) n.p.root.visible = false; if (A || !g.actores.resto) continue; } if (!this.esta(id) || g.hora.on) { n.p.root.visible = false; n.k = null; continue; }
      const T = this.toca(id), kk = JSON.stringify(T[1]); if (kk !== n.k && g.talking !== id) { const pri = n.k == null || (this.snap && !n.queda); n.k = kk; n.pose = T[2] || null; const D = this.destino(T[1]); if (pri || (n.home && !D)) this.pon(n, D); else { if (n.home) { n.home = false; n.esp = n.casa && D?.esp === n.casa ? n.casa : null; if (n.esp) { const q = g.int.entrada(n.esp); n.pos.set(q.x, q.y, q.z); } } n.legs = this.camino(n, D); n.D = D; } } if (n.pose !== (T[2] || null)) n.pose = T[2] || null;
      const vis = this.aLaVista(n), d = vis ? Math.hypot(P.x - n.pos.x, P.z - n.pos.z) : 999; let mv = 0;
      if (n.legs.length && g.talking !== id) { let left = (vis && d < 70 ? n.vel : 6) * dt * (g.fastT || 1); while (left > 0 && n.legs.length) { const L = n.legs[0]; if (!L.on) { L.on = 1; if (L.a) { n.sent = 0; n.esp = L.esp; n.pos.set(L.a[0], L.esp ? 80 : heightAt(L.a[0], L.a[1]) + 0.6, L.a[1]); } } if (!L.p.length) { n.legs.shift(); if (L.fin) { n.home = true; } continue; } const [x, z] = L.p[0], dx = x - n.pos.x, dz = z - n.pos.z, q = Math.hypot(dx, dz); if (q < 0.1) { L.p.shift(); continue; } if (vis && d < 0.95 && Math.cos(angDiff(n.p.yaw, this.mira(n))) > 0.3 && g.mode === 'play') break; const s = Math.min(q, left); n.pos.x += (dx / q) * s; n.pos.z += (dz / q) * s; left -= s; n.p.yaw = dampAng(n.p.yaw, Math.atan2(dx, dz), 8, dt * (g.fastT || 1)); mv = n.vel; } }
      const quieto = !n.legs.length && n.D; n.sent = damp(n.sent || 0, quieto && n.D.sit ? 1 : 0, 7, dt); if (quieto) { if (n.D.esp && n.D.y > 80.05) n.pos.y = this.snap ? n.D.y : damp(n.pos.y, n.D.y, 9, dt); if (g.talking !== id || n.D.sit) n.p.yaw = dampAng(n.p.yaw, n.D.yaw, 5, dt); }
      if (!(quieto && n.D.esp && n.D.y > 80.05)) n.pos.y = damp(n.pos.y, this.suelo(n), 14, dt); const v2 = this.aLaVista(n) && (n.esp || d < 140) && !n.home; n.p.root.visible = v2; if (!v2) continue;
      n.p.root.position.copy(n.pos); this.aparta(n, dt, mv > 0); n.p.root.rotation.y = n.p.yaw; n.p.detail(n.esp || d < 26); const habla = g.talking === id, a = angDiff(n.p.yaw, this.mira(n)); let look = [0, 0]; if ((habla || d < 4.2) && Math.abs(a) < 1.9) look = [clamp(a, -1, 1), n.D?.sit === 1 && quieto ? -0.12 : 0]; if (habla && !(quieto && n.D.sit)) n.p.yaw += a * Math.min(1, dt * 6); if (n.saluda > 0) n.saluda -= dt;
      const par = ll && !n.esp && n.par && !(quieto && n.pose); if (n.par) n.par.visible = !!par; const ps = quieto && !habla ? n.pose : null; if (n.cana) n.cana.visible = ps === 'pesca'; const t = g.time + id.length * 7, lb = ps === 'canta' && id === 'rox' ? cantando() : null, re = !['pesca', 'limpia', 'trabaja', 'cava', 'toca', 'canta'].includes(ps) && quieto && mv < 0.05 && !n.D.sit && !par && !n.D?.organo && n.k !== '"capilla:organo"' && g.habla !== id && !(n.saluda > 0) && !(habla && n.gesto) ? reposo(n.p, id, g.time) : (suelta(n.p), null);
      if (n.esp || d < 80) n.p.update(dt, { speed: mv, sit: n.sent > 0.02 ? n.sent : 0, talk: g.habla === id, look, wave: n.saluda > 0, para: par ? 1 : 0, sweep: ps === 'limpia' || ps === 'trabaja' ? Math.sin(t * 0.3) > -0.3 : false, crouch: ps === 'trabaja' && Math.sin(t * 0.3) <= -0.3 ? 0.7 : ps === 'cava' ? 0.25 + 0.25 * Math.sin(t * 2) : 0, bow: ps === 'cava' ? 0.3 + 0.3 * Math.sin(t * 2) : 0, fish: ps === 'pesca', arms: ps === 'toca' || n.D?.organo || (n.k === '"capilla:organo"' && quieto) ? [-0.75 + 0.05 * Math.sin(t * 5), -0.06, -0.72, 0, -0.75 + 0.05 * Math.sin(t * 5 + 1.7), -0.06, -0.72, 0, 0.3, 0.3] : ps === 'canta' ? [-0.62, 0.1, -1.68, 0.1, -0.12 + 0.05 * Math.sin(t * 0.5), 0.14 + 0.06 * Math.sin(t * 0.55), -0.42 - 0.1 * Math.sin(t * 0.55), 0, 0.75, 0.12] : null, ...(lb ? { boca: lb.boca, ojos: lb.ojos, look: [0.16 * Math.sin(lb.u * 0.31), -0.07 + 0.05 * Math.sin(lb.u * 0.47)] } : null), ...(habla ? n.gesto : null), ...re }); if (par) n.p.plomo(n.par);
      if (vis && d < 3.4 && d > 1.2 && g.mode === 'play' && S.rel[id]?.met && n.sal !== S.day && !n.legs.length && Math.abs(a) < 1.4) { n.sal = S.day; n.saluda = 1.4; }
    }
    this.gatos(dt);
  }
  actor(n, A0, dt) { const g = this.g, A = typeof A0 === 'function' ? A0() : A0; if (!A) { n.p.root.visible = false; return; } n.home = false; n.legs = []; n.k = null; n.esp = A.esp ?? g.sala ?? null; const y = A.y ?? g.G.col.ground(A.x, A.z, (n.esp ? 80 : Math.max(heightAt(A.x, A.z), 0)) + 1.4, 1); n.pos.set(A.x, y, A.z); n.p.yaw = A.yaw ?? n.p.yaw; n.p.root.visible = !A.no; n.p.root.position.copy(n.pos); n.p.root.rotation.y = n.p.yaw; n.p.detail(true); n.p.root.rotation.x = A.rx || 0; if (n.cana) n.cana.visible = !!A.cana; if (n.par) n.par.visible = !!A.para; const a = g.talking === n.id && !A.sin ? angDiff(n.p.yaw, this.mira(n)) : 0; n.p.update(dt, { talk: g.habla === n.id, look: A.look || [clamp(a, -1, 1), 0], speed: A.v || 0, sit: A.sit || 0, para: A.para ? 1 : 0, ...(typeof A.pose === 'function' ? A.pose() : A.pose) }); if (A.para && n.par) n.p.plomo(n.par); }
  gatos(dt) {
    const g = this.g, P = g.player.pos; for (const c of this.cats) {
      if (g.hora.on) { if (c.name !== 'Cerilla') { c.cat.root.visible = false; continue; } const q = g.hora.meta?.(), d = Math.hypot(P.x - c.x, P.z - c.z); let tx = P.x + 1.6, tz = P.z + 1; if (q) { const a = Math.atan2(q[0] - P.x, q[1] - P.z), D = Math.min(5, Math.hypot(q[0] - P.x, q[1] - P.z)); tx = P.x + Math.sin(a) * D; tz = P.z + Math.cos(a) * D; } if (d > 26) { c.x = tx; c.z = tz; } const dx = tx - c.x, dz = tz - c.z, L = Math.hypot(dx, dz), v = L > 0.7 && g.mode === 'play' ? Math.min(9, 2 + L * 1.6) : 0; if (v) { c.x += (dx / L) * v * dt; c.z += (dz / L) * v * dt; c.cat.yaw = dampAng(c.cat.yaw, Math.atan2(dx, dz), 9, dt); } c.y = Math.max(g.G.col.ground(c.x, c.z, c.y + 1.5, 1.2), 0); c.cat.root.visible = true; c.cat.root.position.set(c.x, c.y, c.z); c.cat.update(dt, { speed: v, sit: !v, happy: false }); continue; }
      const d = g.sala ? 999 : Math.hypot(P.x - c.x, P.z - c.z); c.cat.root.visible = d < 80; if (d > 80) continue; c.w -= dt; c.happy -= dt; c.voz -= dt; if (d > 9) c.vio = 0; if (g.mode === 'play' && !g.ocupado && !g.auto && ((d < 3.2 && !c.vio) || (d < 13 && c.voz < 0))) { if (d < 3.2) { c.vio = 1; if (c.happy < 0) c.happy = 1.2; } c.maulla(1 / (1 + d * 0.22)); } if (c.w < 0) { c.w = 4 + Math.random() * 9; if (Math.random() < 0.55 && c.happy < 0 && d > 2.5) { const a = Math.random() * 6.28, r = 3.2 * Math.random(), x = c.h[0] + Math.cos(a) * r, z = c.h[1] + Math.sin(a) * r; if (!g.G.col.blocked(x, z, 0.3)) { c.tx = x; c.tz = z; } } }
      const dx = c.tx - c.x, dz = c.tz - c.z, L = Math.hypot(dx, dz), go = L > 0.15; if (go) { const s = Math.min(L, c.run * dt), nx = c.x + (dx / L) * s, nz = c.z + (dz / L) * s; if (g.G.col.blocked(nx, nz, 0.12)) { c.tx = c.x; c.tz = c.z; } else { c.x = nx; c.z = nz; } c.cat.yaw = dampAng(c.cat.yaw, Math.atan2(dx, dz), 9, dt); } else if (c.happy > 0) c.cat.yaw = dampAng(c.cat.yaw, Math.atan2(P.x - c.x, P.z - c.z), 5, dt);
      c.y = g.G.col.ground(c.x, c.z, c.y + 0.8, 0.8); c.cat.root.position.set(c.x, c.y, c.z); c.cat.update(dt, { speed: go ? c.run : 0, sit: !go, happy: c.happy > 0 });
    }
  }
}
