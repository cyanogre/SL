// Las tres y siete — bucle principal, estado, interacción y guardado.
import { rebaja, pendientes } from './tablon.js';
import * as pienso from './pensar.js';
import { frio, arreglada } from './roces.js';
import * as THREE from '../vendor/three.module.min.js';
import { cubierto } from './techos.js';
import { createScene } from './scene.js';
import { heightAt, splatAt, PLACES, POND, shared } from './terrain.js';
import { Person, loadPeople, LEO, initActors } from './actors.js';
import { alumbrar } from './world.js';
import { Interiores } from './interiores.js';
import { Ambient } from './ambient.js';
import { Averias } from './averias.js';
import { Banadores } from './banadores.js';
import { tope, etapaMax, freno, vigila } from './citas.js';
import { Vecinos, paraguas } from './vecinos.js';
import { Fishing } from './fishing.js';
import { Mover } from './mover.js';
import { Trio } from './trio.js';
import { Coches } from './coches.js';
import { Mesher } from './mesher.js';
import { Camara } from './camara.js';
import { entrada } from './entrada.js';
import { Ui, fecha, hora } from './ui.js';
import * as partidas from './partidas.js';
import { nameOf } from './icons.js';
import { ITEMS, FISHMAP, NPCS, TODOS, AMORES, ETAPA_PTS, TMAP, NIV, DISCOS, POSTALES } from './data.js';
import { cargaTodos, hierve } from './retratos.js';
import { Trama } from './guion.js';
import { Cosas } from './cosas.js';
import { repone } from './encargos.js';
import { Cine } from './cine.js';
import { hoja } from './pulso.js';
import { Hora } from './hora.js';
import { Juegos } from './juegos.js';
import * as audio from './audio.js';
import { PixelPass } from './pixel.js';
import { Lupa } from './lupa.js';
import { torno } from './mesa.js';
import { frase } from './frases.js';
import * as pension from './pension.js';
import { fondo } from './bar.js';
import { clamp, lerp, damp, angDiff, dampAng, rng, noise } from './util.js';
const GRAMOLA = { d0: { ...DISCOS[0], graba: 'medianoche' }, d5: { ...DISCOS.find((x) => x.id === 'd5'), graba: 'millas' } }; // estos dos, cuando se eligen, son la grabación

export const KEY = 'merrow-v1', HOUR = 44; // segundos reales por hora de juego
const $ = (s) => document.querySelector(s), touch = matchMedia('(pointer: coarse)').matches || /[?&]touch/.test(location.search), sfx = audio.sfx, wait = (ms) => new Promise((r) => setTimeout(r, ms));
const store = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } } };
// Distancia a una puerta: del punto de delante hasta la hoja cuenta como estar en ella, para que no se pierda al pegarse.
const umbral = (e, p) => { const a = e.ry ?? (e.kind === 'sale' ? Math.PI : 0), s = Math.sin(a), c = Math.cos(a), x = p.x - e.x, z = p.z - e.z, f = x * s + z * c; return Math.hypot(x * c - z * s, f > 0 ? f : Math.min(0, f + 3.2)); };
export const nuevo = () => ({ v: 1, day: 1, hour: 16.9, money: 18, st: 50, inv: { carta: 1 }, tools: [], attr: { piernas: 0, manos: 0, ojo: 0, labia: 0 }, rel: {}, q: {}, done: [], pistas: [], dichos: [], hilos: [], flags: {}, post: [], discos: [], min: [], obs: [], gatos: [], fish: {}, seen: ['puerto'], picked: {}, obra: {}, pos: [20, 184, Math.PI, 2.35], sala: null, track: null, seed: (Math.random() * 1e6) | 0, vol: { ...audio.vol }, vel: 1 });

const SIN_CEBO = [`
  ~ Abrí la lata del cebo. Quedaba tierra. Con el anzuelo pelado no iba a picar nadie.
  ~ Debajo de las piedras tenía que haber lombrices. Y Benny las vendía.`, `
  ~ Sin cebo, aquello era mojar un hilo. Habría que levantar alguna piedra.`];
class Juego {
  constructor() { this.pension = pension; this.mode = 'load'; this.time = 0; this.rain = 0; this.S = nuevo(); this.inp = { x: 0, y: 0, run: false, hold: false }; this.cam = { yaw: 0, pitch: 0.22, dist: 5.2, d: 5.2, idle: 9 }; this.saveT = 0; this.fps = 60; this.touch = touch; this.fastT = 1; }
  async boot() {
    const pq = new URLSearchParams(location.search).get('q'); this.quality = pq != null ? +pq : (store.get(KEY + '-q') ?? (touch ? 0 : 1)); document.body.classList.toggle('istouch', touch); const bar = $('#boot i'), tx = $('#boot p');
    await Promise.race([Promise.all(['16px "Special Elite"', '16px "Courier Prime"', '700 16px "Courier Prime"'].map((f) => document.fonts.load(f, 'Isla ñ'))), wait(4000)]).catch(() => {}); await loadPeople();
    this.G = await createScene($('#view'), this.quality, (p, t) => { bar.style.width = p * 90 + '%'; tx.textContent = t; }); const G = this.G; initActors(G.mats); this.scene = G.scene; this.pass = new PixelPass(); this.resize(); addEventListener('resize', () => this.resize());
    this.int = new Interiores(this, G.col, G.world, G.mats); this.ui = new Ui(this); Person.salas = () => { const q = this.sala && this.int.S[this.sala]; return (this.salas_ ||= {})[this.sala] ||= q ? [q.G] : []; }; this.player = { pos: new THREE.Vector3(20, 2.35, 184), off: new THREE.Vector3(), vy: 0, yaw: Math.PI, st: 50, ground: true, speed: 0, safe: [20, 137], p: new Person(LEO) }; this.scene.add(this.player.p.root); this.par0 = paraguas(G.mats, '#24262c'); this.par0.visible = false; this.player.p.hand.add(this.par0);
    this.hora = new Hora(this); this.vec = new Vecinos(this); this.juegos = new Juegos(this); this.amb = new Ambient(G, this.quality); this.fishing = new Fishing(this); this.mover = new Mover(this); this.coches = new Coches(this, Mesher); this.trio = new Trio(this, Mesher); this.camara = new Camara(this); this.trama = new Trama(this); this.cosas = new Cosas(this); this.averias = new Averias(this); this.banadores = new Banadores(this); this.cine = new Cine(this); this.lupa = new Lupa(this); this.cosas.bosque(); entrada(this); tx.textContent = 'Afilando los lápices…'; await Promise.race([cargaTodos(), wait(15000)]); bar.style.width = '100%';
    this.ranura = partidas.ultimo(); const s = partidas.partida(this.ranura); if (s) this.S = { ...nuevo(), ...s }; Object.assign(audio.vol, this.S.vol); this.ui.vel = this.S.vel || 1; this.vec.reset(); this.sync(); this.toTitle(true); this.last = performance.now();
    const loop = (t) => { if (!this.manual) { const r = (t - this.last) / 1000; this.perf(r); this.last = t; this.step(Math.min(0.05, r)); this.draw(); } requestAnimationFrame(loop); }; requestAnimationFrame(loop); addEventListener('pagehide', () => this.save()); document.addEventListener('visibilitychange', () => document.hidden && this.save());
  }
  perf(r) { if (r > 0.4) return; this.fps = lerp(this.fps, 1 / Math.max(r, 0.004), 0.03); if ((this.pf = (this.pf || 0) + r) > 3) { this.pf = 0; if (this.fps < 34) { this.gd = Math.max(0.25, (this.gd || 1) * 0.7); this.G.plants.grass.setDensity(this.gd); } } }
  resize() { // un píxel de juego = un número entero de píxeles de pantalla
    const w = innerWidth, h = innerHeight, R = this.G.renderer, dp = devicePixelRatio || 1, k = Math.max(1, Math.round((h * dp) / (w < h ? 400 : 270))), W = Math.ceil((w * dp) / k), H = Math.ceil((h * dp) / k), st = R.domElement.style; R.setPixelRatio(1); R.setSize(W, H, false); this.pass.size(W, H); st.width = (W * k) / dp + 'px'; st.height = (H * k) / dp + 'px'; this.G.camera.aspect = w / h; this.G.camera.fov = w < h ? 62 : 50; this.G.camera.updateProjectionMatrix(); }
  setQuality(q) { store.set(KEY + '-q', q); this.save(); location.reload(); }

  // ---------- estado ----------
  maxSt() { return this.mover.max(); }
  gasta(n, k) { this.mover.gasta(n, k); }
  nom(id) { return this.apodo?.[id] ? this.apodo[id] : TODOS[id] && (this.S.rel[id]?.met || !NPCS[id]) ? NPCS[id]?.c || TODOS[id].n : NPCS[id]?.desc || id; }
  cap() { return +(Object.keys(this.S.q).concat(this.S.done).filter((k) => /^c\d/.test(k)).map((k) => k[1]).sort().pop() || 0); }
  give(id, n = 1, quieto) { const S = this.S; S.inv[id] = (S.inv[id] || 0) + n; if (!quieto) this.ui.toast(`${nameOf(id)}${n > 1 ? ` ×${n}` : ''}`, id); this.trama.toca('tiene', id); }
  take(id, n = 1) { const S = this.S; S.inv[id] = Math.max(0, (S.inv[id] || 0) - n); if (!S.inv[id]) delete S.inv[id]; }
  tiene(o) { return Object.entries(o).every(([k, n]) => (k === '*pez' ? Object.keys(this.S.inv).reduce((a, i) => a + (FISHMAP[i] ? this.S.inv[i] : 0), 0) : this.S.inv[k] || 0) >= n); }
  dinero(n) { this.S.money = Math.max(0, Math.round((this.S.money + n) * 100) / 100); sfx('coin'); this.ui.toast(n > 0 ? `+$${n}` : `−$${-n}`); }
  precio(k) { return FISHMAP[k] ? Math.round(FISHMAP[k].p * (1 + this.mover.niv('manos') * 0.02) * 20) / 20 : ITEMS[k].p || 0; } coste(k) { return Math.round(ITEMS[k].v * (1 - rebaja(this.S)) * 20) / 20; }
  sube(k, n, por, id) { const S = this.S, a = NIV(S.attr[k]); S.attr[k] += n; const b = NIV(S.attr[k]); if (b > a) { const t = frase(this, k, por, id); (this.avisos ||= []).push(() => this.ui.sube(k, b, t)); } } // por: qué se acaba de hacer; la frase sale de ahí
  async herramienta(id) { if (this.S.tools.includes(id)) return; this.S.tools.push(id); await this.ui.herramienta(id); this.sync(); }
  async pista(id) { if (this.S.pistas.includes(id)) return; this.S.pistas.push(id); this.sube('ojo', 5, 'pista'); const n = pendientes(this.S); await this.ui.pista(id); if (n && this.S.obs.includes('verdad') && !this.S.tabav) { this.S.tabav = 1; this.ui.toast('Esto podría ir en el tablón de Benny'); } }
  // la relación sube de etapa con los puntos y con lo vivido, nunca sólo hablando
  trato(id, n) { const r = this.S.rel[id]; if (!r?.met) return; const t = tope(this, id); if (n > 0 && r.p + n > t) { r.p = Math.max(r.p, t); if (AMORES.includes(id)) freno(this, id); } else r.p += n; this.etapa(id); }
  etapa(id) { const r = this.S.rel[id], H = this.trama.vidas[id] || [], v = H.filter((h) => this.S.done.includes(h.id)).length, mx = Math.min(AMORES.includes(id) ? 4 : 3, etapaMax(this, id)); let e = 1; for (let i = 2; i <= mx; i++) if (r.p >= ETAPA_PTS[i] && v >= (i === 4 ? (this.S.flags['amor_' + id] ? 0 : 99) : i - 1) && !frio(this, id) && (i < 3 || arreglada(this, id))) e = i; if (e > r.e) { r.e = e; (this.avisos ||= []).push(() => this.ui.relacion(id, e)); } }
  presenta(id) { const r = (this.S.rel[id] ||= { p: 0, e: 0 }); if (r.met) return; r.met = this.S.day; r.e = 1; r.hoy = this.S.day; this.sube('labia', 4, 'conoce', id); this.vec.list[id].sal = this.S.day; this.sync(); }
  async comer(k) { // sin prisa: se saca, se come y luego se sigue
    const it = ITEMS[k], P = this.player; if (!it?.st || !this.S.inv[k] || this.comiendo) return; if (P.st >= this.maxSt() - 2) { this.ui.toast('Ahora mismo no me entra nada'); return; } this.take(k); this.comiendo = 1; const fin = Math.min(this.maxSt(), P.st + it.st), d = (fin - P.st) / 3; if (this.sala || !P.swim) this.hace('come', 2.4, this.bocado(k)); for (let i = 0; i < 3; i++) { await this.cine.pausa(0.62); sfx(k === 'cafe' ? 'sorbo' : 'eat'); P.st = Math.min(fin, P.st + d); } P.st = Math.min(this.maxSt(), Math.max(P.st, fin)); await this.cine.pausa(0.4); this.comiendo = 0; P.p.smile(2); this.sync(); this.save();
  }
  sfxn(N) { N.forEach((m, i) => setTimeout(() => audio.voz('vibra', m, 0.7, 0.07), i * 430)); }
  puedeCocinar(r) { return this.tiene(r.in); } cocinar(r) { for (const [k, n] of Object.entries(r.in)) if (k === '*pez') { for (let i = 0; i < n; i++) this.take(Object.keys(this.S.inv).filter((x) => FISHMAP[x]).sort((a, b) => FISHMAP[a].p - FISHMAP[b].p)[0]); } else this.take(k, n); this.give(r.id); sfx('pick'); this.sube('manos', 2, 'cocina'); this.trama.toca('cocina', r.id); }
  save() { if (['load', 'title'].includes(this.mode) || !this.started || this.noGuarda) return false; const p = this.player, S = this.S; if (['play', 'menu', 'dialog'].includes(this.mode) && !p.swim && !this.cut) { S.pos = [p.pos.x, p.pos.z, p.yaw, p.pos.y]; S.sala = this.sala || null; } S.st = p.st; const bien = partidas.graba(this.ranura, S); if (this.foto && this.mode === 'play' && !this.cut && !p.swim) { this.foto = 0; if (!S.flags.debe) partidas.grabaManana(this.ranura, S); } return bien; }
  ultimaFoto() { const s = partidas.manana(this.ranura); return s?.v === 1 && s.seed === this.S.seed ? s : null; } // la última mañana en que no se debía nada
  async vuelve(s) { this.S = { ...nuevo(), ...s }; this.cut = null; this.actores = null; this.sit = null; await this.sigue(); this.save(); }
  buzz(ms) { try { navigator.vibrate?.(ms); } catch {} }
  sync() { this.int.pinta(); this.cosas.sync(); this.trama.sync(); if (this.started) { vigila(this); if (this.capE !== this.cap()) { this.capE = this.cap(); for (const id of AMORES) if (this.S.rel[id]?.met) this.etapa(id); } } }
  mision() { const T = this.trama, a = T.principal(), b = T.seguida(), f = (q) => q && { t: T.texto(q), d: T.rumbo(q) }; return { a: f(a), b: b && b !== a ? f(b) : null }; }
  fuera() { const P = this.player.pos; if (!this.sala) return [P.x, P.z]; const d = this.vec.puertaDe(this.sala); return [d.x, d.z]; } // posición en el mapa
  it(id) { return this.G.world.inter.find((e) => e.id === id); }

  // ---------- conversación ----------
  async conversa(f, id) { // envuelve cualquier escena hablada
    const m = this.mode; this.mode = 'dialog'; if (id) { this.talking = id; this.ultimoHabla = id; this.talkCam = id; this.hueco(id); } try { return await f(); } finally { this.ui.cierra(); void this.ui.lamina(); this.talking = this.talkCam = null; this.habla = null; if (this.mode === 'dialog') this.mode = m === 'dialog' || m === 'cut' ? m : m === 'sit' && this.sit ? 'sit' : 'play'; }
  }
  di(id, txt) { return this.trama.di(id, txt); } sfx(k, a) { sfx(k, a); }
  piensa(txt) { return this.conversa(() => this.di('~', txt)); }
  // ---------- interacción ----------
  near() {
    const P = this.player, s = this.sala || null, ojo = 1 + this.mover.niv('ojo') * 0.05; let b = null, bd = 1e9; if (this.bici && P.speed > 6) return null; if (this.coche) return this.coches.foco();
    for (const id in this.vec.list) { const n = this.vec.list[id]; if (!n.p.root.visible || !this.vec.aLaVista(n)) continue; const d = Math.hypot(n.pos.x - P.pos.x, n.pos.z - P.pos.z), tras = n.sitioLejos || (s && n.D && /recepcion|barra|caja|cafe|ventanilla/.test(this.vec.toca(id)[1] || '')); if (d < (tras ? 2.7 : 1.9) && Math.abs(n.pos.y - P.pos.y) < 2 && d - 0.7 < bd) { bd = d - 0.7; b = { kind: 'npc', id, x: n.pos.x, z: n.pos.z, label: this.S.rel[id]?.met ? `Hablar con ${NPCS[id].c}` : 'Acercarme' }; } }
    for (const id in this.vec.pub) { const n = this.vec.pub[id]; if (!this.vec.aLaVista(n)) continue; const d = Math.hypot(n.pos.x - P.pos.x, n.pos.z - P.pos.z); if (n.p.root.visible && d < 1.7 && d - 0.5 < bd) { bd = d - 0.5; b = { kind: 'publico', id, x: n.pos.x, z: n.pos.z, label: s !== 'bar' ? 'Saludar' : this.vec.sirviendo(id) ? 'Pedirle algo' : 'Escuchar' }; } }
    for (const e of this.G.world.inter) { if (e.off || (e.sala || null) !== s) continue; if (s && e.cond && !this.S.obra[e.cond]) continue; const d = e.kind === 'puerta' || e.kind === 'sale' ? umbral(e, P.pos) : Math.hypot(e.x - P.pos.x, e.z - P.pos.z), r = (e.r || 1.4) * (e.kind === 'obs' ? ojo : 1); if (d > r || Math.abs((e.y ?? P.pos.y) - P.pos.y) > 2.6) continue; const k = d - (e.kind === 'npc' ? 0.7 : e.kind === 'bar' ? 0.65 : e.kind === 'bench' ? -0.8 : e.kind === 'obs' && this.S.obs.includes(e.id) && !this.trama.pide(e.id) ? -0.5 : 0) - (this.trama.pide(e.id) ? 1.6 : 0); if (k < bd) { bd = k; b = e; } }
    if (!s) for (const c of this.vec.cats) { const d = Math.hypot(c.x - P.pos.x, c.z - P.pos.z); if (d < (this.hora.on ? 2 : 1.3) && d < bd && c.cat.root.visible) { bd = d; b = { kind: 'gato', id: c.name, c, x: c.x, z: c.z, label: this.hora.on ? 'Hablar con la gata' : this.S.gatos.includes(c.name) ? `Acariciar a ${c.name}` : 'Acariciar al gato' }; } } return b;
  }
  act() { const e = this.focus; if (!e || this.mode !== 'play') return false; if (!this.coche && !['bench', 'puerta', 'sale'].includes(e.kind)) this.girar = Math.atan2(e.x - this.player.pos.x, e.z - this.player.pos.z) || this.player.yaw; this.focus = null; if (e.kind === 'npc') this.trama.habla(e.id); else if (e.kind === 'publico') this.vec.dice(e.id); else this.cosas.usa(e); return true; }
  jump() { const P = this.player; if (this.sala || this.bici || this.coche) return; if (P.ground && !P.swim && P.st > 1) { P.vy = 5.2; P.ground = false; this.gasta(0.5); sfx('jump'); } }
  fishKey() { if (!this.canFish) { this.ui.toast(this.S.tools.includes('cana') ? 'Tengo que acercarme al agua' : 'No tengo con qué'); return; } if (this.player.st < 4) return this.ui.toast('No me quedan brazos para la caña'); if (!this.S.inv.cebo) { sfx('no'); return this.piensa(SIN_CEBO[this.S.flags.sincebo ? 1 : 0]), (this.S.flags.sincebo = 1); } this.juegos.apear(true); this.mode = 'fish'; this.inp.hold = false; this.fishing.start(this.canFish); }
  // un susto de los de verdad: el cuerpo se va hacia atrás antes de pensar nada. n: cuánto (0..1)
  susto(n = 1) { sfx('latido', n); this.buzz(n > 0.6 ? [60, 90, 60, 90, 120] : 60); this.miedo = { t: 0, n }; this.temblor = Math.max(this.temblor || 0, n); }
  sobresalto(dt, o) { // se suma a la postura que hubiera
    const M = this.miedo; if (!M) return o; M.t += dt; const t = M.t, d = 1.5 + M.n; if (t > d) { this.miedo = null; return o; } const k = M.n * Math.min(1, t * 9) * Math.min(1, (d - t) * 1.6), v = Math.sin(t * 31) * 0.035 * k, L = (a, b) => a + (b - a) * k, A = o.arms || [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    return { ...o, bow: L(o.bow || 0, -0.13) + v * 0.4, look: [(o.look?.[0] || 0) * (1 - k * 0.5), L(o.look?.[1] || 0, 0.06)], arms: o.sit || o.mano ? o.arms : [L(A[0] ?? 0, -0.62), L(A[1] ?? 0, 0.2), L(A[2] ?? 0, -1.55) + v, L(A[3] ?? 0, 0.1), L(A[4] ?? 0, -0.5), L(A[5] ?? 0, 0.24), L(A[6] ?? 0, -1.7) - v, L(A[7] ?? 0, 0.1), L(A[8] ?? 0, 0.3), L(A[9] ?? 0, 0.3)] };
  }
  hace(k, t = 0.6, o = null) { if (this.ge?.o) this.ge.o.visible = false; this.ge = { k, t, d: t, o }; }
  gesto(dt) { const G = this.ge; if (!G) return null; G.t -= dt; if (G.t <= 0) { if (G.o) G.o.visible = false; this.ge = null; return null; } const u = 1 - G.t / G.d, e = Math.sin(Math.min(1, u * 1.15) * Math.PI), h = Math.min(1, u * 5, (1 - u) * 5), w = Math.sin(u * G.d * 7); return G.k === 'come' ? this.aBoca(G, h, w) : G.k === 'coge' ? { crouch: e * 0.8 } : G.k === 'agacha' ? { crouch: h } : G.k === 'cava' ? { crouch: h * (0.28 + 0.2 * w), bow: h * (0.4 + 0.3 * w), arms: [-0.7 - 0.3 * w, -0.05, -0.6, 0, -0.9 - 0.3 * w, -0.05, -0.4, 0, 1, 1] } : G.k === 'hacha' ? { axe: 1 } : G.k === 'trabaja' ? { crouch: h * 0.6, arms: [-0.8 + 0.15 * w, 0, -0.9, 0, -0.7, 0, -0.9, 0, 0.8, 0.8] } : G.k === 'suelo' ? { crouch: h, inc: h * 0.9 } : { bow: e }; }
  bocado(k) { // lo que hay en la mano: vaso, manzana, chocolatina o bocadillo
    const B = (this.boc ||= {}), t = { cafe: 'vaso', manzana: 'fruta', moras: 'fruta', castanas: 'fruta', setas: 'fruta', chocolate: 'barra' }[k] || 'pan'; if (B[t]) return B[t]; const P = { vaso: [[0, -0.042, '#d8cfb8'], [0.022, -0.042, '#e9e2cf'], [0.026, 0, '#a93d2e'], [0.029, 0.036, '#e9e2cf'], [0.031, 0.04, '#f2ead8'], [0.028, 0.044, '#f2ead8'], [0, 0.044, '#5a3a24']], fruta: [[0, -0.026, '#7d2a1c'], [0.022, -0.024, '#9c3524'], [0.034, 0, '#b3412b'], [0.026, 0.024, '#b3412b'], [0.006, 0.022, '#5a3a24'], [0, 0.02, '#5a3a24']], barra: [[0, -0.045, '#a5a8a8'], [0.02, -0.045, '#a5a8a8'], [0.02, 0.008, '#a93d2e'], [0.016, 0.01, '#4a2c1c'], [0.016, 0.042, '#4a2c1c'], [0, 0.042, '#4a2c1c']], pan: [[0, -0.022, '#b9793a'], [0.044, -0.02, '#c98a4a'], [0.05, -0.006, '#d9a860'], [0.05, 0, '#e6d3a0'], [0.05, 0.006, '#d9a860'], [0.04, 0.026, '#b9793a'], [0, 0.034, '#a96a30']] }[t];
    const o = (B[t] = torno(this.G.mats, P, t === 'barra' ? 4 : 14)); o.visible = false; this.scene.add(o); return o;
  }
  // comer de pie: la mano va del pecho a la boca y vuelve, dos o tres bocados
  aBoca(G, h, w) {
    const u = (G.d - G.t) / G.d, n = Math.max(1, Math.round(G.d / 0.9)), v = (u * n) % 1, s = v < 0.4 ? v / 0.4 : v < 0.62 ? 1 : (1 - v) / 0.38, k = s * s * (3 - 2 * s), y = this.player.yaw, f = new THREE.Vector3(Math.sin(y), 0, Math.cos(y)), l = new THREE.Vector3(f.z, 0, -f.x), U = new THREE.Vector3(0, 1, 0);
    const mano = (p) => { const M = p.boca(), B = M.clone().addScaledVector(U, -0.3).addScaledVector(f, 0.2).addScaledVector(l, -0.1); const R = B.lerp(M.addScaledVector(f, 0.05).addScaledVector(U, -0.022).addScaledVector(l, -0.012), k), o = G.o; if (o) { o.visible = true; o.position.copy(R).addScaledVector(U, 0.034 - 0.012 * k).addScaledVector(f, 0.012 - 0.03 * k); o.rotation.set(0, y, 0); o.scale.setScalar(1 - 0.22 * Math.floor(u * n)); } return { R, gR: 1.6, codo: 0.55 }; };
    return { arms: [-0.75, 0.02, -1.5, 0.3, null, 0, 0, 0, 1.2, 0], look: [0, 0.22 - 0.16 * k], bow: 0.03 + 0.03 * k, mano, abre: v > 0.36 && v < 0.6 ? 1 : 0 };
  }
  // para hablar hace falta un palmo de aire: si se está encima, se da un paso atrás
  hueco(id) { const n = this.vec.list[id], P = this.player; if (this.cut || this.sit || this.actores || !n?.p.root.visible || n.sent > 0.5) return; const q = n.p.root.position, dx = P.pos.x - q.x, dz = P.pos.z - q.z, d = Math.hypot(dx, dz); if (d > 1 || d < 0.05 || Math.abs(q.y - P.pos.y) > 1) return; const p = { x: q.x + (dx / d) * 1.02, y: P.pos.y, z: q.z + (dz / d) * 1.02 }; this.G.col.resolve(p, 0.3); if (Math.hypot(p.x - q.x, p.z - q.z) > d) { const y = this.G.col.ground(p.x, p.z, P.pos.y); if (Math.abs(y - P.pos.y) < 0.3) this.desliza(p.x, y, p.z); } }
  desliza(x, y, z) { const P = this.player; P.off.add(new THREE.Vector3(P.pos.x - x, P.pos.y - y, P.pos.z - z)); if (P.off.length() > 3) P.off.set(0, 0, 0); P.pos.set(x, y, z); }
  sienta(s) { this.juegos.apear(true); this.sit = { ...s }; this.player.yaw = s.yaw ?? this.player.yaw; this.player.speed = 0; this.mode = 'sit'; this.cam.idle = 0; }
  standUp() { const s = this.sit; if (!s) return; this.sit = null; this.mode = 'play'; const P = this.player, a = s.yaw ?? P.yaw, x = P.pos.x + Math.sin(a) * 0.55, z = P.pos.z + Math.cos(a) * 0.55; if (!s.bath) this.desliza(x, this.G.col.ground(x, z, P.pos.y + 0.3), z); s.fin?.(); }

  // ---------- entrar, salir, dormir ----------
  async entra(id, o = {}) { // o: {sitio, txt, quieto}
    this.juegos.apear(true); const m = this.mode; this.mode = 'cut'; if (!o.quieto) sfx('puerta'); await this.ui.fade(true, o.txt || '', 0.28); const E = o.sitio ? this.int.punto(id, o.sitio) : this.int.entrada(id), P = this.player; this.sala = id; this.int.mete(id); P.pos.set(E.x, E.y, E.z); P.yaw = E.yaw; P.md = E.yaw; P.speed = 0; P.vy = 0; P.off.set(0, 0, 0); this.camara.corta(); this.sale0 = o.de || null; this.pl = null; this.vec.update(0.016);
    if (m !== 'cut' && m !== 'dialog') this.ocupado = 0; // la puerta ya se ha usado: si dentro espera una escena, tiene que montarse ahora, a oscuras
    const pasa = m === 'cut' || m === 'dialog' ? null : this.trama.alEntrar(id); let va = null; if (pasa) { this.mode = 'play'; const n = this.ui.nfade; va = pasa(); await wait(this.auto ? 1 : 90); if (this.ui.nfade === n) await this.ui.fade(false, '', 0.6); } else await this.ui.fade(false, '', 0.35);
    if (!pasa) this.mode = m === 'cut' || m === 'dialog' ? m : 'play'; if (!this.S.flags['v_' + id]) { this.S.flags['v_' + id] = 1; this.ui.lugar(this.int.S[id].n, ''); } if (va) await va; else await this.trama.toca('sala', id); if (id === 'cabana' && this.sala === id && this.mode === 'play') await this.int.casa.llega(); this.save();
  }
  async sale(o = {}) { const id = this.sala, d = this.int.S[id], m = this.mode; if (d.sale && !o.calle) return this.entra(d.sale, { sitio: d.sale === 'hotel' ? 'escalera' : undefined }); this.mode = 'cut'; if (!o.quieto) sfx('puerta'); await this.ui.fade(true, '', 0.28); this.fuera0(id, o); await this.ui.fade(false, '', 0.35); this.mode = m === 'cut' || m === 'dialog' ? m : 'play'; await this.trama.toca('calle', id); this.save(); }
  fuera0(id, o = {}) { const q = o.a ? { x: o.a[0], z: o.a[1], ry: o.a[2] || 0 } : this.vec.puertaDe(id), P = this.player; this.sala = null; this.int.mete(null); const x = q.x + (o.a ? 0 : Math.sin(q.ry || 0) * 0.7), z = q.z + (o.a ? 0 : Math.cos(q.ry || 0) * 0.7); P.pos.set(x, Math.max(heightAt(x, z), 0) + 1.2, z); P.pos.y = this.G.col.ground(x, z, P.pos.y, 1.6); P.yaw = P.md = q.ry || 0; P.speed = 0; P.vy = 0; P.ground = true; P.off.set(0, 0, 0); this.cam.yaw = P.yaw + Math.PI; this.cam.pitch = 0.2; this.camara.corta(); this.vec.update(0.016); }
  // o: {h: hora de despertar, st: 0..1, txt, casa}
  async duerme(o = {}) {
    const S = this.S, m = this.mode; this.mode = 'cut'; const tras = S.hour; await this.ui.fade(true, '', 1); await hoja(this); if (await this.trama.toca('noche', '')) { this.mode = 'play'; return; } const dia = tras >= 5 ? 1 : 0; S.day += dia; S.hour = o.h ?? 7.5; const tarde = tras < 5 ? clamp((tras - 0.5) / 4, 0, 0.4) : 0; this.player.st = this.maxSt() * clamp((o.st ?? (this.sala === 'cabana' ? 1.12 : 1)) - tarde - (this.pena ? 0.1 : 0), 0.45, 1.12); S.st = this.player.st = Math.min(this.maxSt() * 1.12, this.player.st); this.rain = this.llueve ? 1 : 0; this.nuevoDia(); if (o.despierta) await o.despierta(); this.vec.reset(); const F = fecha(S.day); this.ui.negroTxt(''); $('#fade').innerHTML = `<p><i style="color:#c98a55">${F.s[0].toUpperCase() + F.s.slice(1)}, ${F.n} de ${F.m}</i></p>`; await wait(this.auto ? 10 : 1300); $('#fade').innerHTML = ''; this.camara.corta(); this.save(); await this.ui.fade(false, '', 1); this.mode = m === 'cut' ? 'play' : m === 'sit' ? 'play' : m; await this.trama.toca('manana', ''); this.save();
  }
  nuevoDia() { this.cosas.dia(); pension.amanece(this); repone(this); this.vec.hoyK = null; this.sync(); }
  // no puedo más: alguien me encuentra y me lleva a la cama
  async cae() {
    if (this.cayendo) return; this.cayendo = 1; const S = this.S, P = this.player; this.juegos.apear(true); this.mode = 'cut'; this.ui.prompt([]); this.hace('suelo', 3); sfx('suspiro', 1); await wait(this.auto ? 5 : 1100); await this.ui.fade(true, '', 1.2);
    const f = this.fuera(), L = Object.keys(S.rel).filter((id) => S.rel[id].met && this.vec.esta(id) && !(id === 'lasalle')).map((id) => { const p = this.vec.lugar(id) || [0, 0]; return [Math.hypot(p[0] - f[0], p[1] - f[1]) - S.rel[id].e * 25, id]; }).sort((a, b) => a[0] - b[0]), id = S.tools.includes('walkie') && S.rel.vera?.met ? 'vera' : L[0]?.[1]; const { RESCATE } = await import('./cosas.js'); await this.ui.lee(RESCATE[id] || RESCATE.nadie, { op: 0 }); if (id) S.rel[id].p += 1; const c = Math.min(S.money, 3); if (id && c > 0 && !S.tools.includes('walkie')) S.money -= c;
    if (S.hour >= 5) S.day++; S.hour = 10; P.st = this.maxSt() * 0.7; S.flags.cae = (S.flags.cae || 0) + 1; this.nuevoDia(); const casa = S.obra.cama && S.flags.duerme === 'cabana' ? 'cabana' : 'h306'; this.sala = casa; this.int.mete(casa); const E = this.int.punto(casa, casa === 'h306' ? 'cama' : 'centro'); P.pos.set(E.x, E.y, E.z); P.yaw = P.md = E.yaw; P.speed = 0; this.ge = null; this.camara.corta(); this.vec.reset(); await this.ui.fade(false, '', 1); this.mode = 'play'; this.cayendo = 0; await this.trama.toca('manana', ''); this.save();
  }
  async orilla() { if (this.wash) return; this.wash = 1; this.mode = 'cut'; const P = this.player; await this.ui.fade(true, '<p>El agua de octubre no discute. Me devolvió a la orilla como quien devuelve una carta mal dirigida.</p>'); await wait(this.auto ? 5 : 1500); P.pos.set(P.safe[0], heightAt(...P.safe) + 0.4, P.safe[1]); P.swim = false; P.st = Math.max(P.st, 6); this.camara.corta(); await this.ui.fade(false); this.mode = 'play'; this.wash = 0; }

  // ---------- título ----------
  toTitle(first) {
    if (!first) this.save(); this.mode = 'title'; this.started = false; this.sala = null; this.int.mete(null); this.ui.fishTip(null); this.ui.cierra(true); $('#hud').hidden = true; $('#touch').hidden = true; const t = $('#title'), n = partidas.ultimo(), s = partidas.partida(n), ok = !!s, viejo = !ok && ['shiokaze-v2', 'shiokaze-v1'].some((k) => store.get(k)); t.className = ''; $('#boot')?.classList.add('off');
    t.innerHTML = `<h1><img src="opening/titulo.webp" alt="Las tres y siete. Isla Merrow, octubre de 1986" width="1484" height="515"></h1><div class="bs">${ok ? `<button data-a="c">Continuar<br><small>${partidas.resumen(s)}</small></button>` : ''}${ok ? '<button data-a="p">Partidas<br><small>Cargar otra o empezar una nueva</small></button>' : '<button data-a="n">Empezar</button>'}<button data-a="o" class="op">Ver el opening</button></div><p class="pie">${viejo ? 'La isla ha cambiado entera; la partida antigua no sirve para esta.' : ''}</p>`;
    t.onclick = async (e) => { const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return; audio.start(); sfx('ui'); if (a === 'c') return this.abre(n); if (a === 'o') return this.opening(); if (a === 'p') { const q = await partidas.elige(this.ui); this.mode = 'title'; if (!q) return this.toTitle(); if (!q.nueva) return this.abre(q.n); this.ranura = q.n; } else this.ranura = n; this.empieza(); }; if (first) { audio.carga(); setTimeout(() => $('#boot').remove(), 700); for (const k of ['click', 'keydown', 'touchend']) addEventListener(k, () => audio.start(), { capture: true }); }
  }
  arranca() { $('#title').className = 'off'; $('#hud').hidden = false; $('#touch').hidden = !touch; this.started = true; this.ui.tk = ''; this.coches.pon(); }
  async abre(n) { const s = partidas.partida(n); if (!s) return; this.limpia(); this.ranura = n; this.S = { ...nuevo(), ...s, vol: { ...audio.vol }, vel: this.ui.vel }; await this.sigue(); this.save(); }
  limpia() { pienso.calla(); this.penT = 0; this.avisos = []; this.capE = null; this.cut = null; this.actores = null; this.sit = null; this.musica = null; this.foto = 0; } // lo que una partida deja en el aire no pasa a la otra
  async sigue() { const S = this.S, P = this.player; this.ui.vel = S.vel || 1; await this.ui.fade(true); P.st = S.st; this.sala = S.sala; this.int.mete(S.sala); P.pos.set(S.pos[0], S.pos[3] ?? 80, S.pos[1]); P.yaw = P.md = S.pos[2]; this.cam.yaw = P.yaw + Math.PI; this.cam.pitch = 0.2; this.camara.corta(); this.rain = this.lluviaEn() ? 1 : 0; this.arranca(); this.sync(); this.vec.reset(); this.mode = 'play'; await this.ui.fade(false); if (!S.flags.llegada) this.cine.llegada(); }
  async empieza() { if (!this.auto && !this.rapido) await this.opening(); this.S = nuevo(); this.limpia(); this.S.vol = { ...audio.vol }; await this.ui.fade(true, '', 1.2); this.arranca(); this.player.st = this.maxSt(); this.nuevoDia(); this.vec.reset(); await this.cine.llegada(); }
  async opening() { const { opening } = await import('./opening.js'); await opening(this); }
  async photo(on) { const b = document.body; if (on && !b.classList.contains('photo')) { b.classList.add('photo'); this.mode = 'play'; const x = document.createElement('button'); x.className = 'pexit'; x.textContent = 'Salir de la foto'; x.onclick = () => this.photo(false); b.append(x); this.px = x; } else { b.classList.remove('photo'); this.px?.remove(); } }

  // ---------- tiempo ----------
  lluviaEn(d = this.S.day, h = this.S.hour) { const f = this.trama?.clima?.(d, h); if (f != null) return f; const r = rng(this.S.seed + d * 77), p = r(); if (d < 3 || p > 0.36) return 0; const a = 6 + r() * 12, b = a + 3 + r() * 9; return h >= a && h < b ? 1 : 0; }
  avanza(h) { const S = this.S; S.hour += h; this.pasado = (this.pasado || 0) + h; if (S.hour >= 24) { S.hour -= 24; S.day++; this.nuevoDia(); } this.sync(); } // pasa el tiempo de golpe
  step(dt) { Person.serio = this.mode !== 'play';
    this.time += dt; this.dtf = dt; const S = this.S, P = this.player, H = this.hora, vivo = ['play', 'fish', 'sit'].includes(this.mode); if (this.sit && this.mode === 'play') { const s = this.sit; this.sit = null; s.fin?.(); } /* de pie es de pie */ if (!H.on) shared.uTime.value = this.wt = (this.wt || 0) + dt; if (this.hudM !== this.mode) { this.hudM = this.mode; document.body.dataset.m = this.mode; } if (this.lupa.on) { this.lupa.update(dt); return hierve(dt, this.mouth || this.boca); } this.fastT = this.mode === 'sit' && !H.on ? (this.sit.left > 0 ? Math.min(this.sit.v, (this.sit.left / dt) * HOUR) : this.sit.bath ? 12 : 16) : 1;
    if (vivo && this.started) { if (!H.on) { const h0 = S.hour; S.hour += (dt / HOUR) * this.fastT; const s = this.sit; if (s?.left > 0 && (s.left -= (dt / HOUR) * this.fastT) <= 1e-4) { s.left = 0; s.acaba?.(); } if ((h0 | 0) !== (S.hour | 0)) { this.sync(); if (S.hour >= 1 && S.hour < 5 && this.mode === 'sit' && !(this.sit.left > 0) && !this.ocupado) this.standUp(); } if (S.hour >= 24) { S.hour -= 24; S.day++; this.nuevoDia(); } if (h0 < 3 && S.hour >= 3 && S.hour < 4) this.trama.tres(); if (h0 < 4.4 && S.hour >= 4.4 && S.hour < 5 && this.mode === 'play') this.cae(); } if ((this.saveT += dt) > 15) { this.saveT = 0; this.save(); } }
    this.llueve = this.lluviaEn() > 0; this.rain = damp(this.rain, this.lluviaEn(), 0.35 * Math.min(4, this.fastT), dt); shared.uWind.value = H.on ? 0 : 0.8 + 0.35 * Math.sin(this.time * 0.13) + this.rain * 0.9; shared.uWet.value = damp(shared.uWet.value, this.rain > 0.3 ? 1 : 0, 0.25, dt);
    this.par = vivo && this.rain > 0.35 && !this.sala && !this.bici && !this.coche && this.mode === 'play' && !P.swim && S.flags.paraguas && !this.ge && !cubierto(P.pos); this.par0.visible = !!this.par || !!this.pposa?.().para; if (P.p.root.visible === !!P.oculto) P.p.root.visible = !P.oculto; if (this.girar != null) { P.yaw = dampAng(P.yaw, this.girar, 14, dt); if (Math.abs(angDiff(P.yaw, this.girar)) < 0.05) this.girar = null; }
    if (vivo) this.mover.update(dt); else if (this.mode !== 'title') P.p.update(dt, this.sobresalto(dt, this.pposa ? { look: [0, 0], talk: this.boca, ...this.pposa() } : { sit: this.sit || this.coche ? 1 : 0, bike: this.bici, talk: this.boca, look: [0, 0], ...this.gesto(dt) })); this.juegos.vuelan?.(dt); const tn = this.talking && this.vec.list[this.talking]; if (tn && this.mode === 'dialog' && !this.cut && !this.sit) P.yaw = dampAng(P.yaw, Math.atan2(tn.pos.x - P.pos.x, tn.pos.z - P.pos.z), 7, dt);
    P.off.multiplyScalar(Math.exp(-7.5 * dt)); P.p.yaw = P.yaw; P.p.root.position.copy(P.pos).add(P.off); P.p.root.rotation.y = P.yaw; if (this.par0.visible) P.p.plomo(this.par0); if (this.mode === 'fish') this.fishing.update(dt, this.inp.hold); shared.uPlayer.value.copy(P.pos); H.update(dt); this.juegos.update(dt); this.vec.update(dt); this.coches.update(dt); fondo(this, dt); this.cine.update(dt); P.p.yaw = P.yaw; P.p.root.position.copy(P.pos).add(P.off); P.p.root.rotation.y = P.yaw; if (this.coche) P.p.root.quaternion.copy(this.coches.cabeza); this.camara.update(dt); if (this.temblor > 0.01) { this.temblor *= Math.exp(-3.2 * dt); const q = this.temblor * 0.02, c = this.G.camera; c.rotation.x += Math.sin(this.time * 47) * q; c.rotation.y += Math.sin(this.time * 39 + 1) * q; } this.luz(dt); hierve(dt, this.mouth || this.boca); this.vida(dt, vivo); 
  }
  luz(dt) {
    const S = this.S, H = this.hora, ti = this.mode === 'title', G = this.G, sky = G.sky, cam = G.camera, P = this.player, F = ti ? cam.position : P.pos, h = ti ? 18.7 : S.hour, rain = ti || this.sala ? 0 : this.rain; sky.u.luna.value = ti ? 0 : H.k; sky.niebla = ti ? 0.16 : (this.niebla ?? (H.on ? 0.85 : 0)); sky.update(h, rain, ti ? { x: 20, y: 5, z: 115 } : this.sala ? { x: 20, y: 5, z: 115 } : F, cam, dt); const n = sky.night, tarde = h > 22.9 || h < 5 ? 0.55 : 1; if (H.on) alumbrar(G.mats, 0.35, 0.2); else alumbrar(G.mats, n, tarde); if (this.apagon) alumbrar(G.mats, 1, 0.12); if (this.sala) this.int.luz(sky, h, n, this.time);
    if (!H.on) for (const a of G.world.anim) a(this.wt || 0); G.world.reloj?.(H.on ? 3 + 7 / 60 : h); G.plants.grass.center(cam.position.x * 0.45 + F.x * 0.55, cam.position.z * 0.45 + F.z * 0.55); this.averias.update(dt); this.amb.update(H.on ? 0 : dt, cam, F, { h: G.renderer.domElement.height / (2 * Math.tan((cam.fov * Math.PI) / 360)), night: this.sala ? 0.68 + 0.32 * n : n, rain, hour: ti ? 12 : h, beam: this.faro !== 0 && !H.on, intro: this.intro, sala: this.sala, apagon: this.apagon, foco: this.cine?.luzon && this.cine.foco.position, barco: this.cine?.barco, noferry: this.noferry, tres: H.on }); this.teatro?.(dt); this.pass.m.uniforms.hora.value = H.k; this.soundscape(dt, F, n); document.getElementById('vin').style.setProperty('--k', !this.started || ti ? 0 : clamp((0.3 - P.st / this.maxSt()) / 0.3) * 0.9);
  }
  vida(dt, vivo) { // avisos, disparadores y marcador
    if (vivo) this.hud(); if (this.mode !== 'play') { this.focus = null; if (this.mode !== 'sit') this.ui.prompt([]); } pienso.pinta(this, dt, (this.gv ||= new THREE.Vector3()), this.G.camera); if (this.ui.globos?.length) this.ui.globosTick(dt, (this.gv ||= new THREE.Vector3()), this.G.camera); if (this.mode !== 'play' || this.ui.keys.length || this.ui.cola || this.ocupado) return;
    if (this.avisos?.length) { const f = this.avisos.shift(); this.ui.turno(f); return; } if (this.player.st <= 0.05 && !this.player.swim && !this.hora.on && this.player.ground) return this.cae(); if ((this.tt = (this.tt || 0) - dt) < 0) { this.tt = 0.25; this.trama.tick(); } pienso.tick(this, dt);
  }
  hud() {
    const S = this.S; if (this.mode === 'play') { this.focus = this.near(); this.canFish = !this.sala && !this.hora.on && S.tools.includes('cana') && !this.bici && !this.coche && this.fishing.spot(); const L = []; if (this.focus) L.push({ k: 'E', t: this.focus.label, f: () => this.act() }); if (this.canFish) L.push({ k: 'F', t: S.inv.cebo ? `Pescar (cebo ${S.inv.cebo})` : 'Pescar (sin cebo)', f: () => this.fishKey() }); if (S.tools.includes('bici') && !touch && !S.flags.bk && !this.sala && !this.coche) L.push({ k: 'B', t: 'Bicicleta', f: () => this.juegos.montar() }); if (this.bici) S.flags.bk = 1; this.ui.prompt(L); this.tb.f.hidden = !this.canFish; this.tb.b.hidden = !S.tools.includes('bici') || !!this.sala || !!this.coche; this.tb.b.classList.toggle('on', !!this.bici); } else if (this.mode === 'sit') this.ui.prompt([{ k: 'E', t: this.sit.bath ? 'Salir del agua' : 'Levantarme', f: () => this.standUp() }]); this.ui.tick();
  }
  soundscape(dt, p, n) {
    if ((this.sT = (this.sT || 0) - dt) > 0) return; const e = (this.sT = 0.2), S = this.S; void this.cosas.vigila(); const ti = this.mode === 'title', s = this.sala, bar = Math.hypot(p.x - 0.6, p.z - 105), ab = S.hour >= 17 || S.hour < 2.5, d = ti || this.hora.on || this.musica || this.juegos.act?.k === 'sesion' ? null : S.suena && (s === 'cabana' || s === 'bar') ? S.suena : (s === 'bar' || (!s && bar < 18 && ab)) ? 'd0' : s === 'hotel' && S.discos.includes('d1') ? 'd1' : null; audio.pon(GRAMOLA[d] && S.suena === d && s ? GRAMOLA[d] : d ? DISCOS.find((x) => x.id === d) : null);
    // el tema principal: en el título, en el ferry, en los créditos y una vez al día, cuando cae la tarde. Por la mañana, en la calle, el paseo (dia.mp3). Entre medias, el trío
    const turno = S.day + (S.hour >= 17 ? 't' : ''), sale = !ti && !s && this.mode === 'play' && /t$/.test(turno) && S.hour >= 6 && S.hour < 21 && this.turno !== turno, va = ti || this.cred || (this.started && !S.flags.llegada) ? 2 : d || this.musica || this.hora.on || this.juegos.act ? 0 : !s && S.hour >= 6 && S.hour < 14 && this.rain <= 0.5 ? -1 : sale ? 2 : 1;
    const viva = audio.principal(va, ti || this.cred ? 1 : this.mode === 'play' ? 0.8 : 0.5); if (viva && !ti && /t$/.test(turno) && (sale || !S.flags.llegada)) this.turno = turno;
    let sea = 0; if (!s) for (const [a, b] of [[10, 0], [-10, 0], [0, 10], [0, -10], [26, 0], [-26, 0], [0, 26], [0, -26]]) if (heightAt(p.x + a, p.z + b) < 0) sea += 0.125; const h = s ? 3 : heightAt(p.x, p.z), t = noise(p.x * 0.018 + 50, p.z * 0.018 + 50), hr = ti ? 18.7 : S.hour, ll = ti ? 0 : this.rain; audio.ambience({ gente: s === 'bar' && !this.hora.on && this.vec.pub.pilar && this.vec.gente().length > 1 ? (this.actores || this.musica ? 0.25 : 1) : 0, sea: s ? 0.06 : clamp(sea + 0.12), trees: s ? 0 : clamp((h - 2) / 6) * (0.5 + t * 0.7), high: s ? 0 : clamp((h - 25) / 45), night: s ? n * 0.2 : n, rain: s ? ll * 0.4 : ll, llueve: ll, dentro: s ? 1 : 0, techo: !ti && !s && ll > 0 && cubierto(p) ? 1 : 0, fall: 0, pondy: s ? 0 : clamp(1 - Math.hypot(p.x - POND.x, p.z - POND.z) / 50), chime: 0, mode: this.musica || (this.hora.on ? 'hora' : this.juegos.act?.k === 'sesion' ? 'nada' : ll > 0.5 ? 'rain' : hr > 16.6 && hr < 19.8 ? 'dusk' : n > 0.6 ? 'night' : !s && !ti && hr >= 6 && hr < 14 ? 'manana' : 'day') }, e);
  }
  draw() { if (this.lupa.on) return this.lupa.draw(); this.int.dentro(this.G.camera.position); this.pass.render(this.G.renderer, this.scene, this.G.camera); }
}
const juego = (window.game = new Juego());
juego.boot().catch((e) => { console.error(e); const p = $('#boot p'); if (p) p.textContent = 'No se ha podido iniciar el 3D. Prueba con un navegador con WebGL 2 activado.'; });
