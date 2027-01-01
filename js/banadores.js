// A la poza se entra en bañador. La ropa se queda doblada en el banco de piedra.
import * as THREE from '../vendor/three.module.min.js';
import { Person, cargaBano } from './actors.js';
import { Mesher } from './mesher.js';
import { heightAt } from './terrain.js';
import { torno } from './muebles.js';
import { pistas } from './citas.js';
const ROPA = { leo: ['#a98a5c', '#a5352c', '#2c2827'], vera: ['#b39a70', '#3d4f5f', '#2c2827'], odile: ['#3a2345', '#1d171c', '#1d171c'], rox: ['#3a2624', '#2a2a3c', '#6e2f2a'], clara: ['#3c4738', '#464242', '#5d3a26'], iris: ['#e6e0d2', '#7a3a40', '#232121'], sunny: ['#3f5f78', '#c08a34', '#4a3a2c'], vivian: ['#7c1f2c', '#1f2226', '#1f2226'] };
// lo que se oye en los baños: siempre hay alguien al otro lado de la ruina, o lo ha habido
const RUMOR = ['Detrás de la ruina dos mujeres hablaban de mí. Decían que comía poco. Me pareció justo.', 'Alguien tarareaba al otro lado del muro. Cuando me asomé, las piedras estaban secas.', 'Un hombre que no conocía me preguntó si seguía abierto el cine. Le dije que no. «Entonces voy bien de tiempo», dijo.', 'Oí a dos pescadores apostar sobre cuándo se volvería a ir el forastero. Ninguno dijo este mes.'];
export class Banadores {
  constructor(g) {
    this.g = g; this.P = {}; const o = g.G.world.onsen, bx = o.x + 5.6, bz = o.z + 2.6; this.ropa = {}; const hz = (x, c) => { const m = new Mesher(20); m.jitter = 0; for (let i = 0; i < 3; i++) m.box(0.34 - i * 0.03, 0.05, 0.27 - i * 0.02, c[i % 2], 0, i * 0.05, 0, { r: [0, (i - 1) * 0.09, 0], j: 0, canto: 0.02 }); for (const s of [-1, 1]) { m.sph(0.06, c[2], s * 0.075, 0.05 - 0.42, 0.36, { s: [0.85, 0.75, 2], n: 9, j: 0 }); } torno(m, [[0, 0], [0.06, 0], [0.062, 0.1], [0, 0.1]], '#efe6cf', 0, 0.16, 0, { r: [0, 0, Math.PI / 2], n: 12 }); const q = m.build(g.G.mats); q.position.set(bx + x * Math.cos(-0.6), heightAt(-60, -89) + 0.42, bz - x * Math.sin(-0.6)); q.rotation.y = -0.6; q.visible = false; g.G.scene.add(q); return q; };
    this.dobla = (id) => (this.ropa[id] ||= hz(id === 'leo' ? -0.12 : 0.3, ROPA[id]));
  }
  carga(ids) { return cargaBano(ids); }
  pon(id, si) { // cambia de ropa sin moverse del sitio
    const g = this.g, n = id === 'leo' ? g.player : g.vec.list[id], c = (this.P[id] ||= {}); if (si === !!c.on || !!si === !!c.on) return; if (si && !c.b) { try { c.b = new Person({ id: id + 'bano' }); } catch { return; } g.G.scene.add(c.b.root); }
    if (id === 'leo') g.amb.menos = !!si;
    if (si) c.calle = n.p; const v = n.p, p = si ? c.b : c.calle; c.on = !!si; p.root.visible = v.root.visible; p.root.position.copy(v.root.position); p.root.rotation.y = v.root.rotation.y; p.yaw = v.yaw; v.root.visible = false; n.p = p; this.dobla(id).visible = !!si;
  }
  async solo(e) { // un baño a solas: descansa del todo, y el cuerpo lo nota hasta la noche
    const g = this.g, S = g.S, o = g.G.world.onsen, mejor = g.rain > 0.3 || S.hour >= 19 || S.hour < 6; if (S.flags.bano === S.day) return g.piensa('~ Aún tenía los dedos arrugados del baño de hoy.');
    if (!(await g.cosas.si('~ «Baños termales. 1887.» Probé el agua con la punta del pie. Quemaba un poco.\n~ Llevaba el bañador en la gabardina desde el segundo día, por si acaso.', 'Cambiarme y meterme', 'Otro rato'))) return;
    await g.ui.fade(true, '', 0.6); await this.carga(['leo']); this.pon('leo', 1); S.flags.bano = S.day; S.flags.banoB = mejor ? S.day : 0; g.sienta({ x: o.x, y: o.y - 0.72, z: o.z + 1.2, yaw: 0, bath: 1, tope: 1, fin: () => { this.pon('leo', 0); g.player.pos.set(e.x, heightAt(e.x, e.z), e.z); g.player.p.root.position.copy(g.player.pos); } }); g.sfx('splash'); await g.ui.fade(false, '', 0.6);
    const P = pistas(g), n = (S.flags.banos = (S.flags.banos || 0) + 1); await g.ui.lee([mejor ? 'Con el frío que hacía fuera, el agua parecía más honda. Se me fueron aflojando sitios que no sabía que tenía apretados.' : 'Me hundí hasta la nariz. Se me fueron aflojando sitios que no sabía que tenía apretados.', n % 2 && P.length ? `Al otro lado del muro hablaban dos mujeres. «${P[((n - 1) / 2) % P.length]}»` : RUMOR[S.day % RUMOR.length]], { op: 0 });
    g.ui.toast(mejor ? 'Hoy me cansaré bastante menos. De noche y con lluvia sienta mejor' : 'Hoy me cansaré menos'); g.trama.toca('bano', '');
  }
}
