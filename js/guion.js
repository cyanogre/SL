// El motor de la historia: guiones hablados, misiones por pasos, careos y disparadores.
//
// Un guion es texto, una línea por frase:
//   Hola            habla la persona con la que estoy (^x delante elige el gesto)
//   - Hola          hablo yo
//   ~ Hola          lo pienso
//   @iris Hola      habla otra persona
//   ? Texto | valor | labia 2     opción (la tercera parte es la condición)
//   =valor … ==     lo que pasa si se elige ese valor
//   * susto         lo que acaba de oír le hace dar un paso atrás
//   * lamina <x>    ilustración a toda pantalla (momentos/x.webp); sin nombre, se quita. Al acabar la conversación se va sola
//   * orden dato    pista, dicho, hilo, give, take, flag, rel, sfx, money, tool, attr, st, minuto, hora, gesto (segundos y qué se hace; 0, de una vez), calla (segundos sin nadie)
import { gesto, calla, HOJAS } from './pulso.js';
import * as roces from './roces.js';
import { aqui, aun, valen, sitioTxt, delPaso, INI, ENCARGO } from './sitios.js';
import { NPCS, AMORES, ATTR, FISHMAP } from './data.js';
import { PISTAS, DICHOS } from './caso.js';
import { TRAMA } from './trama.js';
import { HISTORIAS } from './vidas.js';
import * as citas from './citas.js'; import * as clara from './clara.js';
import { CHARLA, SALUDO } from './charla.js';
import { AQUI, AJENO, OIDO } from './entradas.js';
import { nana, puede } from './nana.js';
import { pendiente, enMano, CENA } from './encargos.js';
import * as audio from './audio.js'; const { sfx } = audio; import { dijo } from './voces.js';
import { clamp, angDiff } from './util.js';
import { golpea, eco, pesa, desahogo, cuenta } from './peso.js';
import { plan, hazPlan } from './planes.js'; import * as caminos from './caminos.js'; import { extras } from './retratos.js';

const casaDe = (s) => ({ despacho: 'hotel', h306: 'hotel', h307: 'hotel', bodega: 'hotel' })[s] || s, CUARTO = { hotel: 'Abajo, en el vestíbulo', h306: 'Escaleras arriba, en la 306', h307: 'Escaleras arriba, en la 307', despacho: 'Escaleras arriba, en el despacho de Victor', bodega: 'En el sótano, por la trampilla' };
const FLE = ['↑', '↗', '→', '↘', '↓', '↙', '←', '↖'];
export class Trama {
  constructor(g) { this.g = g; this.vidas = HISTORIAS; this.map = {}; for (const q of TRAMA) this.map[q.id] = q; for (const id in HISTORIAS) HISTORIAS[id].forEach((h, i) => { h.q = id; h.i = i; this.map[h.id] = h; }); }
  get S() { return this.g.S; }
  esPez(k) { return !!FISHMAP[k] && this.S.inv[k] > 0; }
  // ---------- guiones ----------
  cond(c) { // devuelve '' si se cumple, o por qué no
    if (!c) return ''; const [k, a, b] = c.split(/\s+/), g = this.g, S = this.S; if (ATTR[k]) return g.mover.niv(k) >= +a ? '' : `${ATTR[k].n} ${a}`; if (k === 'pista') return S.pistas.includes(a) ? '' : null; if (k === 'tiene') return (S.inv[a] || 0) >= (+b || 1) ? '' : 'No lo llevo'; if (k === 'money') return S.money >= +a ? '' : `Cuesta $${a}`; if (k === 'flag') return S.flags[a] ? '' : null; if (k === 'no') return S.flags[a] ? null : ''; return '';
  }
  async di(id, txt) {
    const g = this.g, ui = g.ui, L = Array.isArray(txt) ? txt : txt.trim().split('\n').map((s) => s.trim()).filter(Boolean), nar = id === '~', con = nar ? (g.talking || null) : id; let i = 0, last; for (const l of L) { const m = /^\* lamina (\w+)/.exec(l); if (m) void ui.traeLamina(m[1]); } if (!g.auto) for (const q of new Set([nar ? 'leo' : id, 'leo', ...L.map((l) => /^@(\w+)/.exec(l)?.[1])])) if (q) void extras(q);
    while (i < L.length) {
      const l = L[i];
      if (l == null || (/\b(undefined|NaN)\b/.test(l) && !/^[?*]/.test(l))) { console.error('Falta un texto:', id, l); i++; continue; } // nunca se enseña un hueco
      if (l[0] === '?') { const O = []; while (L[i]?.[0] === '?') { const [t, v, c] = L[i++].slice(1).split('|').map((s) => s.trim()), no = this.cond(c); if (no !== null) O.push({ t, v: v ?? String(O.length), no }); } last = await ui.elige(O, con); if (L[i]?.[0] === '=') { let e = i; while (e < L.length && L[e] !== '==') e++; let j = i; while (j < e && L[j].slice(1).trim() !== last) j++; if (j < e) { const sub = []; for (j++; j < e && L[j][0] !== '='; j++) sub.push(L[j]); await this.di(id, sub); } i = e + 1; } continue; }
      i++; if (/^[-~@^\w¿¡«…(]/.test(l)) this.lin = (this.lin || 0) + 1; if (l[0] === '*') { await this.orden(l.slice(1).trim()); continue; } if (l[0] === '=') continue;
      if (l[0] === '-') await ui.linea('leo', l.slice(1).trim(), con); else if (l[0] === '~') await ui.linea('~', l.slice(1).trim(), con); else if (l[0] === '@') { const m = /^@(\w+)\s+(.*)$/.exec(l), t = g.talking; if (g.vec.list[m[1]]?.p.root.visible) g.talking = m[1]; await ui.linea(m[1], m[2], m[1]); g.talking = t; } else await ui.linea(nar ? '~' : id, l, con);
    } return last;
  }
  async orden(c) {
    const g = this.g, S = this.S, [k, a, b] = c.split(/\s+/), n = +b || 1; if (k === 'gesto') { await gesto(g, c.split(/\s+/).slice(2).join(' '), { s: +a }); } else if (k === 'calla') await calla(g, +a || 2); else if (k === 'pista') { g.ui.cierra(true); await g.pista(a); } else if (k === 'dicho') { if (!S.dichos.includes(a)) { S.dichos.push(a); sfx('hoja'); g.ui.toast(`Apuntado: «${DICHOS[a].t.length > 46 ? DICHOS[a].t.slice(0, 44).replace(/[\s,;:.…]*\S*$/, '') + '…' : DICHOS[a].t}»`); } } else if (k === 'hilo') { if (!S.hilos.includes(a)) { S.hilos.push(a); sfx('pista'); g.ui.toast('Una cosa encaja con otra. Está en el cuaderno.'); g.sube('ojo', 6, 'pista'); } } else if (k === 'give') g.give(a, n); else if (k === 'take') g.take(a, n); else if (k === 'flag') S.flags[a] = b == null ? 1 : isNaN(b) ? b : +b; else if (k === 'rel') g.trato(a, +b); else if (k === 'sfx') sfx(a, b && +b); else if (k === 'money') g.dinero(+a); else if (k === 'tool') { g.ui.cierra(true); await g.herramienta(a); } else if (k === 'attr') g.sube(a, n); else if (k === 'st') g.player.st = clamp(g.player.st + +a, 1, g.maxSt()); else if (k === 'minuto') g.hora.dar(+a || 1); else if (k === 'hora') g.avanza(+a); else if (k === 'met') g.presenta(a); else if (k === 'susto') g.susto(a == null ? 1 : +a); else if (k === 'lamina') await g.ui.lamina(a); else if (k === 'rotulo') void g.ui.rotulo(a);
  }
  // ---------- careos ----------
  // def: {q, n, intro, dec: [{t, pr, p: pista que lo desmiente, ok, des}], mal, fin, cae}
  async careo(D) {
    const g = this.g, S = this.S, est = { ok: [], i: 0, max: 3 + (S.flags.consejo > 0 ? 1 : 0) + Math.floor(g.mover.niv('labia') / 2) + (S.day - (S.flags.ronda ?? -9) <= 1 ? 1 : 0) + (S.day - (S.flags.repaso ?? -9) <= 1 ? 1 : 0) }; est.vida = est.max; if (S.flags.consejo > 0) S.flags.consejo--; const hacen = D.dec.map((x, i) => (x.p ? i : -1)).filter((i) => i >= 0), vis = (est.vis = new Set()); est.mal = {}; if (D.intro) await this.di(D.q, D.intro); g.musica = 'careo';
    try { while (true) { const r = await g.ui.careo(D, est), x = D.dec[r.i]; est.i = r.i; if (r.a === 'presiona') { await this.di(D.q, est.ok.includes(r.i) ? '~ Eso ya me lo había contado. Por insistir no iba a sacar nada más.' : x.pr); if (!vis.has(r.i)) { vis.add(r.i); g.sube('labia', 1, 'careo', D.q); } continue; }
      if (x.p && !est.ok.includes(r.i) && [].concat(x.p).includes(r.p)) { sfx('golpe'); est.ok.push(r.i); g.sube('labia', 4, 'careo', D.q); await this.di(D.q, x.ok); est.pillado = 1; est.i = hacen.find((i) => !est.ok.includes(i)) ?? r.i; if (est.ok.length === hacen.length) { g.musica = null; if (D.fin) await this.di(D.q, D.fin); S.flags['careo_' + D.id] = 1; g.sube('labia', 8, 'careo', D.q); return true; } continue; }
      if (est.ok.includes(r.i)) { await this.di(D.q, '~ En eso ya le había pillado. Tenía que buscar en otra frase.'); continue; }
      est.vida--; est.mal[r.i] = (est.mal[r.i] || 0) + 1; S.flags['ay_' + D.id] = (S.flags['ay_' + D.id] || 0) + 1; g.gasta(6); sfx('no'); await this.di(D.q, D.mal[(est.max - est.vida - 1) % D.mal.length]); if (est.vida <= 0) { await this.di(D.q, D.cae || '~ Me había quedado sin crédito. Era mejor dejarlo y volver otro día.'); S.flags['no_' + D.id] = S.day * 24 + S.hour; return false; } } } finally { g.musica = null; }
  }
  // si una escena va a colocar a alguien en otro sitio y ya se le está viendo, se baja la luz antes
  async aOscuras(f) { const g = this.g; if (g.auto || g.ui.negro) return f(); const m = g.mode; g.mode = 'cut'; await g.ui.fade(true, '', 0.35); g.mode = m; const n = g.ui.nfade, r = f(); setTimeout(() => { if (g.ui.nfade === n) g.ui.fade(false, '', 0.6); }, 120); return r; }
  puedeCareo(id) { const f = this.S.flags['no_' + id]; return !f || this.S.day * 24 + this.S.hour - f > 2; }
  // ---------- misiones ----------
  // «antes»: hay que ir y que te lo digan. Hasta entonces el paso es ése; la espera (dia) cuenta desde ahí
  antes(q) { const s = this.S.q[q.id], p = s && q.pasos[s.p]; return p?.antes && !s.ya ? p.antes : null; }
  paso(q) { const s = this.S.q[q.id], a = this.antes(q); return a ? (a.todo ||= { sitio: q.pasos[s.p].sitio, ...a }) : s && this.eslabon(q.pasos[s.p], s); }
  eslabon(p, s) { if (!p?.cadena) return p; const c = p.cadena.find(([k]) => !s.d?.[k]) || p.cadena[0]; return ((p.es ||= {})[c[0]] ||= { ...p, t: c[1], d: c[2], en: { npcs: [c[0]], todos: p.en.npcs } }); }
  activas() { return Object.keys(this.S.q).map((k) => this.map[k]).filter((q) => q && this.paso(q)).map((q) => Object.assign(Object.create(q), { paso: this.paso(q) })).sort((a, b) => !!b.main - !!a.main); }
  principal() { const k = Object.keys(this.S.q).find((k) => this.map[k]?.main); return k ? this.map[k] : null; }
  seguida() { const S = this.S, L = Object.keys(S.q).filter((k) => this.map[k] && !this.map[k].main); return this.map[L.includes(S.track) ? S.track : L[L.length - 1]] || null; }
  espera(q) { const s = this.S.q[q.id], p = this.paso(q), S = this.S; if (p.dia && S.day - s.dia < p.dia) return p.espd || p.esp || 'Dejarlo reposar hasta mañana.'; if (p.cada && s.hoy?.[0] === S.day && s.hoy[1] >= p.cada) return p.espd || 'Dejarlo por hoy. Mañana, los que faltan.'; if (p.h && !this.enHora(p.h)) return p.esp || ''; return null; }
  enHora([a, b]) { const h = this.S.hour; return (h >= a && h < b) || (h + 24 >= a && h + 24 < b); }
  texto(q) { const p = this.paso(q); if (!p) return ''; const e = this.espera(q), s = this.S.q[q.id]; if (e) return e; const t = typeof p.t === 'function' ? p.t(this.g, s) : p.t; return p.n > 1 ? `${t} (${Math.min(s.n, p.n)}/${p.n})` : t; }
  lista(q) { const p = this.paso(q); return p?.lista && !this.espera(q) ? p.lista(this.g, this.S.q[q.id]) : []; }
  donde(q) { const p = this.paso(q), e = p?.en; if (!p) return ''; if (q.main && p.dia && this.S.day - this.S.q[q.id].dia < p.dia) return this.S.flags.chapuzas ? 'Mientras tanto: la pizarra de la lonja, alguna chapuza en el hotel o un rato en un banco' : ''; if (p.d) return typeof p.d === 'function' ? p.d(this.g) : p.d; if (e?.npc) { const w = delPaso(q.id, this.S.q[q.id].p, e.npc); return w ? `Tiene que ser ${sitioTxt(w)}` : `${this.g.nom(e.npc)}: ${this.g.vec.dondeTxt(e.npc).toLowerCase()}`; } return ''; }
  punto(q) { const g = this.g, p = this.paso(q); if (!p) return null; if (p.a) return typeof p.a === 'function' ? p.a(g) : p.a; const e = p.en || {}; if (e.npc) return g.vec.lugar(e.npc); if (e.npcs) { const F = g.fuera(), L = e.npcs.filter((k) => !this.S.q[q.id].d?.[k]).map((k) => g.vec.lugar(k)).filter(Boolean).sort((a, b) => Math.hypot(a[0] - F[0], a[1] - F[1]) - Math.hypot(b[0] - F[0], b[1] - F[1])); return L[0] || null; } if (e.it) { const i = g.it([].concat(e.it).find((k) => !(this.S.q[q.id].d || {})[k])); if (i) { if (i.sala) { const d = g.vec.puertaDe(i.sala); return [d.x, d.z]; } return [i.x, i.z]; } } if (e.sala) { const d = g.vec.puertaDe(e.sala); return d && [d.x, d.z]; } if (e.zona) return [e.zona[0], e.zona[1]]; return null; }
  conoceSitio(q) { return caminos.sabe(this.g, caminos.deAhora(this.g, q)); }
  rumbo(q) { const g = this.g, t = this.punto(q); if (!t || this.espera(q) || !this.conoceSitio(q)) return ''; const P = g.fuera(), d = Math.hypot(t[0] - P[0], t[1] - P[1]), p = this.paso(q); if (g.sala) return this.dentro(q, p); if (d < 6) return 'Aquí mismo'; const a = angDiff(g.cam.yaw + Math.PI, Math.atan2(t[0] - P[0], t[1] - P[1])); return `${FLE[(Math.round(-a / (Math.PI / 4)) + 8) % 8]} ${Math.round(d / 10) * 10 || 5} m`; }
  // dentro de un edificio: aquí mismo, en otra habitación de la misma casa, o en la calle
  dentro(q, p) {
    const g = this.g, e = p.en || {}, s = this.S.q[q.id], D = s.d || {}, yo = g.sala; const L = e.npc ? [e.npc] : e.npcs ? e.npcs.filter((k) => !D[k]) : null; let S = [], fuera = null;
    if (L) for (const id of L) { const n = g.vec.list[id]; if (!n || !g.vec.esta(id)) continue; if (n.esp) S.push(n.esp); else { const w = delPaso(q.id, s.p, id); if (n.home && n.casa === casaDe(yo)) fuera ||= `${NPCS[id].c} ya se ha encerrado en su cuarto`; else if (w && w.split('|').some((k) => casaDe(k) === casaDe(yo))) fuera ||= `Es aquí, pero ${NPCS[id].c} ha salido. Habrá que esperar`; } }
    else if (e.it) S = [].concat(e.it).filter((k) => !D[k]).map((k) => g.it(k)?.sala).filter(Boolean); else if (e.sala) S = [e.sala];
    if (S.includes(yo)) return 'Aquí mismo'; const o = S.find((k) => casaDe(k) === casaDe(yo)); if (o) return CUARTO[o] || 'En este mismo edificio'; return fuera || 'Fuera de aquí';
  }
  pide(k) { for (const id in this.S.q) { const q = this.map[id], p = q && this.paso(q); if (p?.en?.it && !this.espera(q) && [].concat(p.en.it).includes(k) && !this.S.q[id].d?.[k] && (!p.cond || p.cond(this.g))) return q; } return null; }
  sitio(id) { for (const k in this.S.q) { const q = this.map[k], p = q && this.paso(q); if (p?.sitio) { const o = typeof p.sitio === 'function' ? p.sitio(this.g) : p.sitio; if (o && id in o) return o[id] === null ? [null] : o[id]; } } return citas.sitio(this.g, id); }
  pose(id) { for (const k in this.S.q) { const p = this.map[k] && this.paso(this.map[k]); if (p?.pose?.[id]) return p.pose[id]; } return null; }
  clima(d, h) { for (const k in this.S.q) { const p = this.map[k] && this.paso(this.map[k]); if (p?.lluvia != null) return p.lluvia; } return null; }
  async empieza(id, quieto) { const q = this.map[id], S = this.S; if (!q || S.q[id] || S.done.includes(id)) return; S.q[id] = { p: 0, n: 0, d: {}, dia: S.day }; if (id === 'c6' || id === 'c7') for (const k in S.q) if (this.map[k]?.q === (id === 'c6' ? 'lasalle' : 'bell') || (id === 'c7' && this.map[k]?.q === 'lasalle')) { delete S.q[k]; if (S.track === k) S.track = null; } /* lo que quedara a medias con quien ya no está */  if (q.main) { this.g.ui.cierra(true); if (q.cap) await this.g.ui.capitulo({ k: q.k, n: q.n }); } else { S.track = id; if (!quieto) { sfx('quest'); this.g.ui.toast(`Apuntado: ${q.n}`); } } await q.pasos[0].ini?.(this.g); this.g.sync(); this.g.save(); }
  async sigue(q) { // el paso actual se ha cumplido
    const S = this.S, s = S.q[q.id]; if (!s) return; if (this.antes(q)) { s.ya = 1; s.n = 0; s.d = {}; s.dia = S.day; s.hoy = null; sfx('apunte'); this.g.sync(); this.g.save(); return; } s.p++; s.ya = 0; s.n = 0; s.d = {}; s.dia = S.day; s.hoy = null; if (q.main) golpea(this.g, `${q.id}:${s.p - 1}`);  if (s.p >= q.pasos.length) { delete S.q[q.id]; S.done.push(q.id); if (S.track === q.id) S.track = null; if (q.fin) await q.fin(this.g); if (q.main && HOJAS[q.id]) S.flags.hoja = q.id; if (q.q) { this.g.trato(q.q, q.pts || 6); S.rel[q.q].ult = S.day; } if (!q.main) { sfx('done'); this.g.ui.mision(q.n, q.q ? `Con ${NPCS[q.q].c}` : 'Hecho'); } if (q.sig) await this.empieza(q.sig); } else { sfx('apunte'); await q.pasos[s.p].ini?.(this.g); }
    this.g.sync(); this.g.save();
  }
  async corre(q, k) { // ejecuta la escena del paso
    const g = this.g, p = this.paso(q), s = this.S.q[q.id]; if (g.ocupado) return true; g.ocupado = 1; let r; const r0 = this.reloj(); try { const a0 = !!this.antes(q), f = async () => { const v = p.run && (await p.run(g, k)), quien = p.en?.npc || (p.en?.npcs && k); if (v !== false && quien && !p.libre && !a0) await caminos.manda(g, quien, q, s.p); return v; }; r = p.libre ? await (p.en?.sala || p.en?.zona || p.pres ? this.aOscuras(f) : f()) : await g.conversa(f, p.en?.npc || (p.en?.npcs ? k : p.habla)); this.cobra(r0); if (r === false) return true; const V = p.en?.todos || p.en?.npcs || p.en?.it; if (k && Array.isArray(V)) { s.d[k] = 1; s.hoy = s.hoy?.[0] === this.S.day ? [this.S.day, s.hoy[1] + 1] : [this.S.day, 1]; if (V.some((x) => !s.d[x]) && !(p.n && Object.keys(s.d).length >= p.n)) { s.n = Object.keys(s.d).length; g.sync(); g.save(); return true; } } await this.sigue(q); } finally { g.ocupado = 0; } return true;
  }
  orden_() { return Object.keys(this.S.q).map((k) => this.map[k]).filter(Boolean).sort((a, b) => !!b.main - !!a.main); }
  // ---------- disparadores ----------
  async toca(ev, k) { let r = false; for (const q of this.orden_()) { const p = this.paso(q), e = p?.en; if (!e) continue; const si = ev === 'sala' ? e.sala === k : ev === 'noche' ? e.noche : ev === 'manana' ? e.manana : e.ev === ev && (!e.k || [].concat(e.k).includes(k) || (e.k === '*pez' && FISHMAP[k])); if (!si || this.espera(q) || (p.cond && !p.cond(this.g))) continue; const s = this.S.q[q.id]; s.n++; if (s.n >= (p.n || 1)) { if (this.g.ocupado) { this.luego = [...(this.luego || []), [ev, k]]; s.n--; continue; } await this.corre(q); r = true; } else this.g.sync(); } return r; }
  // lo que va a pasar nada más entrar en una sala: se empieza a oscuras, para que nadie cambie de sitio a la vista
  alEntrar(k) { const g = this.g; if (g.ocupado) return null; for (const q of this.orden_()) { const p = this.paso(q); if (p?.en?.sala === k && !p.en.hora && !this.espera(q) && (!p.cond || p.cond(g)) && this.S.q[q.id].n + 1 >= (p.n || 1)) return () => this.toca('sala', k); } for (const id in AQUI) if (this.aqui(id)) return () => this.conoce(id); return null; }
  it(k) { const q = this.pide(k); if (!q) return null; return this.corre(q, k); }
  tick() { // cada cuarto de segundo, si no pasa nada más
    const g = this.g; caminos.anda(g); if (g.ocupado) return; if (this.tras && g.mode === 'play') { const h = this.map[this.tras]; this.tras = 0; if (h && !g.auto) { if (this.S.q[h.id]) return void this.corre(h); if (this.libre(h)) return void this.ofrece(h); } } if (this.luego?.length) { const [e, k] = this.luego.shift(); this.toca(e, k); return; } const F = g.fuera();
    for (const q of this.orden_()) { const p = this.paso(q), e = p?.en; if (!e || this.espera(q) || (p.cond && !p.cond(g))) continue; if (e.zona && !g.sala && Math.hypot(F[0] - e.zona[0], F[1] - e.zona[1]) < e.zona[2]) return void this.corre(q); if (e.ya || (e.hora && this.enHora(e.hora) && (!e.sala || g.sala === e.sala))) return void this.corre(q); if (e.sala && !e.hora && g.sala === e.sala) return void this.corre(q); if (e.tiene && g.tiene(e.tiene)) return void this.corre(q); }
    g.pena = !!pesa(g); if (eco(g)) return;
    if (g.sala) for (const id in AQUI) if (this.aqui(id) && !g.vec.list[id].legs.length) return void this.conoce(id); this.oye();
    if (g.mode === 'play' && puede(g)) return void this.escena(() => nana(g));
    if (g.sala === 'hotel' && !this.S.flags.vivian && (g.cap() === 4 || g.cap() === 5) && this.S.hour >= 9 && this.S.hour < 24) return void this.escena(() => g.cine.viuda());
    if (!g.sala || g.sala === 'bar' || g.sala === 'hotel') this.sombra();
  }
  aunNo() { return this.orden_().some((q) => this.antes(q) && q.pasos[this.S.q[q.id].p].en?.tres); } // todavía no sabe qué pasa a las tres
  tres() { const g = this.g; if (g.ocupado || g.sala === 'h307' || this.aunNo()) return; if (this.orden_().some((q) => this.paso(q)?.en?.tres && !this.espera(q))) { const q = this.orden_().find((q) => this.paso(q)?.en?.tres && !this.espera(q)); return this.corre(q); } if (this.S.inv.transistor && g.mode !== 'fish') { if (g.mode === 'sit') g.standUp(); g.hora.entrar(); } }
  sync() {}
  // ---------- hablar con alguien ----------
  async solo(f) { const g = this.g; if (g.ocupado) return; g.ocupado = 1; try { return await f(); } finally { g.ocupado = 0; } }
  enSitio(h) { const g = this.g; return g.auto && !g.sitios || aqui(g, INI[h.id]); }
  libre(h) { const S = this.S, r = S.rel[h.q]; return !S.q[h.id] && !S.done.includes(h.id) && r?.met && !roces.frio(this.g, h.q) && (h.i !== 2 || (roces.arreglada(this.g, h.q) && citas.buena(this.g, h.q))) && (h.i === 0 || h.suelta || S.done.includes(HISTORIAS[h.q][h.i - 1].id)) && r.p >= (h.p || 0) && this.g.cap() >= (h.c || 1) && (h.prisa ? S.flags['no_' + h.id] !== S.day : r.ult == null || S.day > r.ult) && (!h.si || h.si(this.g)); }
  falta(h) { const r = this.S.rel[h.q], fr = roces.falta(this.g, h.q); if (fr) return fr; if (h.i > 0 && !h.suelta && !this.S.done.includes(HISTORIAS[h.q][h.i - 1].id)) return 'Todavía no.'; if (r.p < (h.p || 0)) return 'Conocernos un poco más.'; if (this.g.cap() < (h.c || 1)) return 'Antes tiene que avanzar lo de la isla.'; if (h.i === 2 && !citas.buena(this.g, h.q)) return 'Antes, una cita que salga bien. Se le propone después de charlar un rato.'; if (h.si && !h.si(this.g)) return h.falta || 'Todavía no es el momento.'; if (r.ult != null && this.S.day <= r.ult) return 'Pasar a hablar otro día.'; return INI[h.id] ? `Pasar a hablar ${sitioTxt(INI[h.id])}.` : 'Pasar a hablar un rato.'; }
  habla(id) {
    const g = this.g, S = this.S, n = g.vec.list[id]; if (g.ocupado) return; g.hace('saluda', 0.7);
    if (!S.rel[id]?.met) { const q = this.orden_().find((q) => { const p = this.paso(q); return p?.pres === id && !this.espera(q) && (!p.cond || p.cond(g)); }); if (q) return this.corre(q); if (this.aqui(id)) return this.conoce(id); return this.ajeno(id); }
    if (id === 'clara' && (!g.auto || g.momentos) && !g.hora.on) { const m = clara.ahora(g); if (m) return this.solo(() => clara.vive(g, m)); }
    const r = S.rel[id]; for (const q of this.orden_()) { const p = this.paso(q); if ((p?.en?.npc !== id && !p?.en?.npcs?.includes(id)) || this.espera(q) || this.S.q[q.id].d?.[id]) continue; const w = delPaso(q.id, this.S.q[q.id].p, id); if (w && !(g.auto && !g.sitios) && !aqui(g, w)) { const k = S.day + '|' + (S.hour | 0); if (S.q[q.id].aun === k) continue; S.q[q.id].aun = k; return this.bloque(() => this.di(id, aun(g, id)), id); } if (!p.cond || p.cond(g)) return this.corre(q, p.en.npcs ? id : undefined); if (p.casi && S.q[q.id].casi !== S.day + '|' + (S.hour | 0)) { S.q[q.id].casi = S.day + '|' + (S.hour | 0); return this.bloque(() => this.di(id, typeof p.casi === 'function' ? p.casi(g) : p.casi), id); } }
    if (citas.reproche(g, id)) return this.bloque(() => citas.oyeReproche(g, id), id);
    if (citas.lista(g, id) && !g.hora.on) return this.bloque(() => citas.cita(g, id), id);
    const en = pendiente(g, id); if (en && (g.auto && !g.sitios || aqui(g, ENCARGO[en.id]))) return this.bloque(() => enMano(g, en), id);
    const ro = roces.responde(g, id); if (typeof ro === 'function') return ro(); if (ro) { const G = ro === 'seco' ? roces.SECO[id] : roces.HERIDA[id], t = G[(S.day * 7 + (r.g = (r.g || 0) + 1)) % G.length]; n.saluda = 0.3; if (citas.tienta(g, id)) return this.bloque(async () => { if (await this.di(t[0] === '~' ? '~' : id, `${t}\n? Invitarla a salir | cita\n? Dejarlo así | no`) === 'cita') await citas.niega(g, id); }, id); if (t[0] === '~') return this.bloque(() => this.di('~', t)); g.ui.globo(n, t); return this.toca('saluda', id); }
    const d = desahogo(g, id); if (d && !g.hora.on) return this.bloque(() => cuenta(g, id, d), id);
    const h = (HISTORIAS[id] || []).find((h) => this.libre(h) && this.enSitio(h)); if (h) return this.ofrece(h);
    if (r.hoy !== S.day) return this.bloque(async () => { r.hoy = S.day; g.trato(id, 2); g.sube('labia', 3, 'habla', id); this.voz(id, 'hola'); await this.charla(id); if (r.e < 2 && !g.auto && citas.tienta(g, id) && await this.di(id, '? Invitarla a salir | cita\n? Despedirme | no') === 'cita') return citas.niega(g, id); this.voz(id, 'adios'); }, id);
    const pl = plan(g, id); if (pl) return this.bloque(() => hazPlan(g, id, pl), id);
    const G = valen(g, SALUDO[id] || ['…']), t = G[(S.day * 7 + (r.g = (r.g || 0) + 1)) % G.length]; n.saluda = 0.8; g.ui.globo(n, t); this.toca('saluda', id);
  }
  // alguien cuenta lo suyo y pide algo; con prisa, si se le dice que sí se va en el acto
  async ofrece(h) {
    const g = this.g, S = this.S, id = h.q, r = S.rel[id]; await this.bloque(async () => { this.voz(id, 'hola'); const v = await this.di(id, h.ini); if (r.hoy !== S.day) { r.hoy = S.day; g.trato(id, 1); } if (v === 'no') { if (h.prisa) S.flags['no_' + h.id] = S.day; else r.ult = S.day; return; } if (!h.prisa) await caminos.explica(g, id, h, 0); g.ui.cierra(true); await this.empieza(h.id, h.prisa); }, id);
    if (h.prisa && S.q[h.id] && !g.auto) return this.corre(h);
  }
  voz(id, q) { if (this.g.auto || this.g.rapido) return; dijo(id, q); audio.frase(id, q, 0.9); }
  // nadie se presenta porque sí: o hay una escena esperando, o se le ve pasar
  aqui(id) { const A = AQUI[id], g = this.g, n = g.vec.list[id]; return !!A && !this.S.rel[id]?.met && g.sala === A.sala && n.esp === A.sala && !n.home && !g.hora.on && A.si(g); }
  async conoce(id) { const g = this.g; await this.escena(() => this.aOscuras(() => g.cine.entra(id))); g.save(); const q = this.orden_().find((q) => { const p = this.paso(q); return (p?.en?.npc === id || p?.en?.npcs?.includes(id)) && !this.espera(q) && !this.S.q[q.id].d?.[id] && (!p.cond || p.cond(g)); }); if (q) return this.corre(q, this.paso(q).en.npcs ? id : undefined); }
  // antes de las ocho el bar está a medio poner: se puede esperar allí mismo
  async ensayo() {
    const g = this.g, S = this.S, h = S.hour, tarde = h < 5 || h >= 24; const v = await g.conversa(() => this.di('~', tarde ? '~ Ya habían subido las sillas a las mesas. «Mañana a las ocho, cielo.»' : `~ ${['Una mujer pelirroja pegaba un cable al suelo del escenario con esparadrapo. «A las ocho, cielo. Esta noche se canta.»', 'La mujer pelirroja contaba sillas en voz alta. Al verme perdió la cuenta. «A las ocho.»'][S.flags.ensayo ? 1 : 0]}\n? Echar una mano hasta las ocho | si\n? Volver luego | no`)); S.flags.ensayo = 1; if (v !== 'si') return;
    await g.ui.fade(true, 'Bajé veintidós sillas y les puse un papel doblado a las que cojeaban. A las ocho ya no quedaba ninguna libre.', 1.6); S.hour = 20; g.sync(); g.vec.reset(); await this.conoce('rox');
  }
  async ajeno(id) { if (id === 'rox' && this.g.sala === 'bar' && this.S.flags.chapuzas) { this.g.ocupado = 1; try { await this.ensayo(); } finally { this.g.ocupado = 0; } return; } const g = this.g, F = this.S.flags, L = AJENO[id] || ['~ No parecía el momento.'], k = F['aj_' + id] || 0; F['aj_' + id] = k + 1; this.g.vec.list[id].saluda = 0; g.ocupado = 1; try { await g.conversa(() => this.di('~', L[k % L.length])); } finally { g.ocupado = 0; } }
  oye() { const g = this.g, F = this.S.flags, P = g.player.pos; if (g.hora.on || this.oyT > g.time) return; for (const o of OIDO) { if (F['oi_' + o.id] || (o.sala ? g.sala !== o.sala : g.sala || Math.hypot(P.x - o.z[0], P.z - o.z[1]) > o.z[2]) || !o.si(g)) continue; F['oi_' + o.id] = this.S.day; this.oyT = g.time + 25; if (o.s) sfx(o.s, o.a); if (o.n) g.sfxn?.(o.n); g.ui.susurro(o.t, 6500, 'oido'); return; } }
  // todo gasta día: una conversación cuesta lo que dura. Si la escena ya ha movido el reloj por su cuenta, no se cobra dos veces
  reloj() { const S = this.S; return [S.day * 24 + S.hour, this.lin || 0]; }
  cobra([t, l]) { const S = this.S, n = (this.lin || 0) - l; if (n < 2 || Math.abs(S.day * 24 + S.hour - t) > 0.12 || S.hour < 5 || S.hour > 22.9 || this.g.hora.on) return; this.g.avanza(clamp(0.2 + n * 0.03, 0.25, 1.5)); this.g.gasta(Math.min(3, n * 0.06)); }
  async escena(f) { const g = this.g; g.ocupado = 1; try { await f(); } finally { g.ocupado = 0; } }
  async bloque(f, id) { const g = this.g, r0 = this.reloj(); g.ocupado = 1; try { await g.conversa(f, id); this.cobra(r0); } finally { g.ocupado = 0; } g.save(); }
  async charla(id) { // una conversación al día: la primera que venga a cuento y no se haya tenido
    const g = this.g, S = this.S, r = S.rel[id], C = CHARLA[id] || [], v = (r.v ||= []), ok = (c) => (!c.e || r.e >= c.e) && (!c.e2 || r.e <= c.e2) && (!c.c || g.cap() >= c.c) && (!c.c2 || g.cap() <= c.c2) && (!c.si || c.si(g)) && aqui(g, c.en); let i = C.findIndex((c, k) => c.pri && !v.includes(k) && ok(c)); if (i < 0) i = C.findIndex((c, k) => !v.includes(k) && ok(c) && !c.rep); if (i < 0) { const R = C.map((c, k) => k).filter((k) => C[k].rep && ok(C[k])); i = R[S.day % (R.length || 1)] ?? -1; } if (i < 0) return this.di(id, 'Hoy no tengo nada nuevo. ^aY eso es una buena noticia.'); if (!C[i].rep) v.push(i); g.vec.list[id].p.smile(2); const res = await this.di(id, C[i].t); if (r.e >= 2) await this.rato(id); return res;
  }
  async rato(id) { // hacerse compañía sin más: pasa una hora
    const g = this.g, S = this.S, { RATO } = await import('./charla.js'), T = RATO[id] && valen(g, RATO[id]); if (!T?.length || S.hour > 23 || S.hour < 6) return; const cena = CENA[id] && S.hour >= 18.5 && S.hour < 22.5 && S.flags.cenaDia !== S.day, v = await this.di(id, `? Quedarme un rato | si${cena ? '\n? Invitarte a cenar ($6) | cena | money 6' : ''}${citas.puede(g, id) ? '\n? Proponerle una cita para mañana | cita' : ''}\n? Seguir con lo mío | no`); if (v === 'cena') { S.flags.cenaDia = S.day; g.ui.cierra(); g.dinero(-6); await g.ui.fade(true, '', 0.6); g.avanza(1.5); g.player.st = g.maxSt(); g.trato(id, 4); await g.ui.lee([CENA[id]]); await g.ui.fade(false, '', 0.6); return; } if (v === 'cita') return citas.propone(g, id); if (v !== 'si') return; g.cosas.marca('pl_' + id); const L = T[S.day % T.length]; g.ui.cierra(); await g.ui.fade(true, '', 0.6); g.avanza(1); g.player.st = Math.min(g.maxSt(), g.player.st + 7); g.trato(id, 1); await g.ui.lee(L); await g.ui.fade(false, '', 0.6);
  }
  // cuando quieres a alguien y no apareces, alguien aparece por ti
  sombra() { const g = this.g, S = this.S; if (!S.flags.dorian || g.cap() < 4 || S.flags.sombraDia === S.day || S.hour < 19 || S.hour > 23.5) return; for (const id of AMORES) { const r = S.rel[id]; if (!r || r.e < 3 || S.flags['somb_' + id] || S.day - (r.hoy || 0) < 4) continue; const n = g.vec.list[id]; S.flags.sombraDia = S.day; S.flags['somb_' + id] = 1; import('./charla.js').then(({ SOMBRA }) => this.bloque(async () => { g.ui.cierra(); await g.ui.lee(SOMBRA[id]); r.p = Math.max(0, r.p - 4); r.frio = S.day; })); return; } }
}
