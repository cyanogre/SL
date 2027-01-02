// Carbonilla, la gata que va delante en la hora perdida, y el recuerdo que hay junto a la cabaña: el único de aquí que no se le cayó a nadie.
import * as THREE from '../vendor/three.module.min.js';
import * as audio from './audio.js';
import { Mesher } from './mesher.js';
import { heightAt } from './terrain.js';
import { clamp, damp, angDiff } from './util.js';
import { arrullo, lagrima } from './arrullo.js';

const sfx = audio.sfx, V = (x, y, z) => new THREE.Vector3(x, y, z);
const QUE = `
  @carbonilla ^pEl diecinueve de octubre del setenta y cuatro bajó la niebla y aquí se quedó todo el mundo mirando para otro lado. Cuarenta minutos. Al día siguiente nadie supo decir dónde había estado.
  @carbonilla ^nEl tiempo que nadie quiere no se va a ningún sitio. Se queda donde lo sueltan. Esto es donde lo soltaron.
  - Entonces esto no es un sueño.
  @carbonilla ^vTú mañana mírate los zapatos.
  ~ Se sentó encima de mi pie. No pesaba casi nada, pero me daba calor.
  @carbonilla ^nEsto es la misma isla de siempre, a las tres de la mañana de aquella noche. No pasa el tiempo porque no lo ha reclamado nadie. ^lTú eres el primero que viene a buscar. Los demás, los pocos que han venido, querían comprobar que no se viera nada.
  - ¿Y los minutos?
  @carbonilla ^nCada uno está donde se le cayó a su dueño. Si los coges, ves lo que esa persona hizo como que no veía. Si los juntas todos, tienes la noche entera.`;
export const GATA = {
  primera: `
  ~ La gata negra se me había plantado delante. Di un paso a la izquierda. Ella también.
  @carbonilla ^nVas haciendo mucho ruido.
  * susto
  ~ ^sMiré detrás de mí. Miré en el portal. Miré el transistor, y lo apagué, y lo volví a encender.
  @carbonilla ^nAbajo.
  - ^sHablas.
  @carbonilla ^nTú también, y no te he dicho nada.
  ~ Me agaché. Tenía una muesca en la oreja y los ojos del color del whisky. De día la había visto muchas veces en la puerta del hotel, esperando las sobras.
  - ¿Por qué no hablas de día?
  @carbonilla ^eDe día hay que pedir las cosas por favor. ^nMe llamo Carbonilla. Me lo pusieron en la cocina. El de verdad no lo ibas a saber pronunciar.
  - Yo soy Leo.
  @carbonilla ^pYa. Te pareces a ella en lo de correr con los codos para fuera.
  - ^t…¿Qué es este sitio?
${QUE.slice(1)}
  ~ Quise preguntarle otra cosa y se me adelantó.
  @carbonilla ^nYo voy delante. Si me siento, es que hay uno cerca. Si echo a correr, corre tú también.`,
  menu: (g) => `
  ${g.S.flags.arrullo ? ['@carbonilla ^l¿Ya la has oído otra vez? Te lo noto en la cara.', '@carbonilla ^aHoy andas más despacio. Está bien. Aquí nadie te mete prisa menos uno.'][g.S.day % 2] : ['@carbonilla ^nDime. Pero deprisa, que se va la niebla.', '@carbonilla ^rPerdona. Son las tres de la mañana desde hace doce años.', '@carbonilla ^v¿Otra vez agachado? Se te van a quedar las rodillas así.'][g.S.day % 3]}
  ? ¿Qué es este sitio, exactamente? | que
  ? ¿Por qué tú no perdiste el tuyo? | tu
  ? ¿Y el sereno? | ser
  ${g.S.flags.arrullo ? '? Lo que había en la cabaña… | luz2' : g.S.flags.cabana ? '? ¿Qué es esa música? | luz' : '? ¿Viste a mi madre aquella noche? | ada'}
  ? Nada. Vamos | no
  =que${QUE}
  =tu
  @carbonilla ^vLos gatos no apartamos la vista. Nos parece de mala educación.
  - Entonces viste quién fue.
  @carbonilla ^pVi unas botas. Un gato declara de la rodilla para abajo.
  - ¿Y no se lo dijiste a nadie?
  @carbonilla ^eSe lo dije a todo el mundo. Fui puerta por puerta, maullando, hasta que se hizo de día.
  ~ Se lamió una pata y se la quedó mirando.
  @carbonilla ^tMe pusieron leche.
  =ser
  @carbonilla ^nRecoge. Alguien tiene que hacerlo. Cree que si una noche lo deja todo barrido, por la mañana amanecerá.
  - ¿Y es verdad?
  @carbonilla ^pNo lo sé. Nunca ha terminado.
  ~ Miramos los dos hacia el fondo de la calle. El farol iba muy despacio, parándose en cada puerta.
  @carbonilla ^lNo es malo. Es que le dieron una escoba y nadie le ha dicho que ya puede irse a casa.
  =ada
  @carbonilla ^lPasó corriendo por aquí. Llevaba el abrigo del hotel sin abrochar y se paró a rascarme detrás de la oreja. Con la prisa que tenía.
  ~ Agachó la cabeza. Tardé en entender que me estaba enseñando dónde.
  =luz
  ~ Me callé para escuchar. Por debajo del chisporroteo del transistor se oían unas notas sueltas, como de una caja de música a la que le quedara poca cuerda.
  @carbonilla ^pEs uno que no es de esa noche.
  - ¿Cómo que no?
  @carbonilla ^nTodo lo que hay aquí se le cayó a alguien. Ése no se le cayó a nadie. Lo dejaron. ^lAl lado de la casa de tu madre, junto a la valla.
  - ¿Y el sereno no lo ha recogido?
  @carbonilla ^vPasa por delante todas las noches. Dice que ahí no hay nada. ^pLo dice sin que le pregunte nadie.
  =luz2
  @carbonilla ^lYo estaba sentada en la tapia. No miré.
  - Creía que los gatos no apartabais la vista.
  ~ Se puso a lavarse la oreja de la muesca. Le llevó un buen rato.
  @carbonilla ^aEsa noche se me metió algo en el ojo.
  =no
  @carbonilla ^aAsí me gusta.
  ==`,
};
export const LUEGO = {
  vuelta: '~ Estaba otra vez junto a la cabaña de mi madre, con la mano en la cara. Todavía la tenía caliente.\n~ A mi lado, en el suelo, había una luz que no era la mía.',
  sereno: [`
  @sereno Caballero…
  ~ No le había oído llegar. Había dejado el farol en la hierba y tenía las dos manos abiertas, como quien ha roto un plato en casa de otro.
  @sereno Eso no debería ser posible.
  - ¿Usted también lo ha visto?
  @sereno Llevo doce años en esta calle. Aquí está lo que se le cayó a la gente. Lo que no quiso mirar. Aquí nadie viene a dejar nada.
  ~ Miró el trozo de hierba donde había estado la luz.
  @sereno Y eso lo habían dejado. Con cuidado. Apartando las hojas.`, `
  @sereno Yo pasaba por delante todas las noches, ¿sabe? Y oía la musiquita. Y apuntaba: «Cabaña de la señora Marsh, sin novedad.»
  - ¿Por qué no lo recogió?
  ~ Tardó en contestar. Se pasó un dedo por el borde de la visera.
  @sereno Aquella noche le dije «Un momento, señora». Y ella se agachó ahí mismo, hizo no sé qué junto a la valla, y me dijo que luego.
  @sereno «Luego.» Doce años creyendo que me debía un luego…
  ~ Se le fue la voz. Carraspeó.
  @sereno No me lo debía. Me lo estaba encargando. Que se lo guardase hasta que viniera usted.`, `
  ~ De debajo de la sombra de la visera salió algo que brillaba. Le bajó despacio por la mejilla y se le quedó en el bigote.
  - Está usted llorando.
  @sereno Es la niebla, caballero.
  ~ Se la tocó con la punta del guante. La miró a la luz del farol.
  @sereno No. No es la niebla.`, `
  ~ Sacó la libreta. Mojó el lápiz en la lengua y buscó la página de la cabaña. Estuvo un rato con la punta en el papel, sin escribir.
  @sereno Todo lo que aparece en esta calle me lo tengo que llevar. Lo pone en el reglamento. Artículo uno.
  ~ Me cerré el abrigo con las dos manos. No lo pensé. Lo hice como si tuviera tres años.
  @sereno No, no. Tranquilo.
  ~ Cerró la libreta.
  @sereno Ése no se lo quito. Ése es suyo. A tanto no me atrevería yo.`, `
  ~ Se cuadró y se llevó dos dedos a la gorra. No era por mí. Miraba hacia la puerta de la cabaña.
  @sereno Buenas noches, señora. Ya se lo he dado.`],
  puerta: '~ Recogió el farol y se fue calle abajo. Por primera vez no le oí decir «un momento» a nadie.\n~ La cabaña estaba cerrada y a oscuras. Pero por debajo de la puerta salía una raya de luz.',
  promesa: (fin) => (fin ? `
  - Mamá.
  ~ Apoyé la mano en la madera. Estaba templada.
  - Ya está. Ya saben todos lo que hiciste aquella noche, y lo que no. Ya no bajan la voz cuando dicen Ada Marsh.
  - Y lo que falte por contar lo voy a contar yo. Hasta el final. Te lo prometo.
  ~ La raya de luz parpadeó una vez, como cuando alguien pasa por delante de una lámpara para irse a acostar.
  - Buenas noches, mamá. Yo también te quiero. Muchísimo.` : `
  - Mamá.
  ~ Apoyé la mano en la madera. Estaba templada.
  - Llevan doce años diciendo tu nombre en voz baja. Y yo era uno de ellos.
  - ^eSe acabó. Voy a limpiarlo. Voy a averiguar qué pasó aquella noche, minuto a minuto, hasta el último, y me da igual quién me esté esperando allí.
  - ^nY cuando lo sepa lo voy a decir en la plaza, en voz alta, para que lo oigan hasta en el faro. Ada Marsh. Mi madre. Te lo prometo.
  ~ La raya de luz parpadeó una vez, como cuando alguien pasa por delante de una lámpara para irse a acostar.
  - Buenas noches, mamá. Yo también te quiero. Muchísimo.`),
  otra: '~ La luz seguía junto a la valla, más pequeña, del tamaño de una vela. El sereno había puesto unas piedras alrededor para que nadie la pisara.\n? Volver a oírla | si\n? Dejarla dormir | no',
};

export class Gata {
  constructor(g, H) {
    this.g = g; this.H = H; const G = g.G; let p = null; for (let d = 0; d < 6 && !p; d += 0.3) for (let i = 0; i < 12 && !p; i++) { const a = i * 0.524, x = -26.4 + Math.sin(a) * d, z = 102.7 + Math.cos(a) * d; if (!G.col.blocked(x, z, 0.8) && z > 101.6) p = [x, z]; } this.p = p || [-26.4, 102.7]; this.y = G.col.ground(this.p[0], this.p[1], heightAt(...this.p) + 2, 0);
    // como los otros, un reloj de luz; pero éste no tiene agujas, es mayor y lleva el lazo que ella le enseñó a hacer
    const R = (this.r = new THREE.Group()), m = new Mesher(); m.jitter = 0; m.tube(0.3, 0.3, 0.055, '#ffe6b0', 0, 0, -0.027, { r: [Math.PI / 2, 0, 0], n: 20, mat: 'luz' }); m.add(new THREE.TorusGeometry(0.31, 0.042, 7, 24), '#f0a24a', 0, 0, 0, { mat: 'luz' }); for (const s of [-1, 1]) { m.sph(0.085, '#c8453a', s * 0.1, 0.35, 0, { s: [1.25, 0.75, 0.55], n: 12, r: [0, 0, s * 0.35], mat: 'luz' }); m.box(0.045, 0.17, 0.02, '#b03a30', s * 0.055, 0.17, 0.04, { r: [0, 0, s * 0.35], mat: 'luz', j: 0 }); } m.sph(0.05, '#d8584a', 0, 0.34, 0.02, { n: 10, mat: 'luz' });
    this.b = m.build(G.mats); this.hilo = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.16, 1, 8, 1, true).translate(0, 0.5, 0), new THREE.MeshBasicMaterial({ color: '#ffc27a', transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide })); this.hilo.scale.y = 26; this.halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: H.halo.material.map, color: '#ffc890', blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); R.add(this.b, this.hilo, this.halo); R.visible = false; g.scene.add(R);
    this.raya = (() => { const q = new Mesher(); q.jitter = 0; q.box(0.86, 0.035, 0.03, '#ffd694', 0, 0, 0, { mat: 'luz', j: 0 }); q.box(0.8, 0.012, 0.5, '#e0a860', 0, -0.02, 0.27, { mat: 'luz', j: 0 }); const o = q.build(G.mats); o.visible = false; g.scene.add(o); return o; })();
    this.e = { kind: 'arrullo', id: 'arrullo', x: this.p[0], y: this.y, z: this.p[1], r: 1.7, label: 'Agacharme junto a la luz', off: true }; G.world.inter.push(this.e); this.cj = 0;
  }
  get hay() { const F = this.g.S.flags; return this.H.on && !!F.cabana; }
  get nuevo() { return this.hay && !this.g.S.flags.arrullo; }
  // la gata tira primero hacia allí, en cuanto se ha presentado
  meta() { return this.nuevo && this.g.S.flags.gata && this.H.T > 30 ? this.p : null; }
  update(dt) {
    const g = this.g, P = g.player.pos, n = this.nuevo; this.e.off = !(this.hay && g.S.flags.arrullo); const v = this.hay && !this.tapada; if (this.r.visible !== v) this.r.visible = v; if (!v) return; const t = g.time, k = n ? 1 : 0.42; this.r.position.set(this.p[0], this.y + (n ? 1.05 : 0.34) + Math.sin(t * 1.3) * 0.06 * k, this.p[1]); this.b.rotation.y = Math.sin(t * 0.5) * 0.9; this.b.scale.setScalar(k); this.hilo.visible = n; this.hilo.material.opacity = 0.36 + 0.08 * Math.sin(t * 1.7); this.halo.scale.setScalar((n ? 3 : 1.3) * (1 + 0.06 * Math.sin(t * 2.3)));
    const d = Math.hypot(P.x - this.p[0], P.z - this.p[1]); this.cj -= dt; if (g.mode === 'play' && d < 32 && this.cj < 0) { this.cj = 15; audio.cajita(0.016 + 0.07 * clamp(1 - d / 32) ** 1.5 * (n ? 1 : 0.5), 8.4); }
    if (n && g.mode === 'play' && !g.ocupado && !g.cut && !g.teatro && !this.H.vis.on && d < 1.4 && Math.abs(this.y - P.y) < 2.4) void this.coge();
  }
  async coge() {
    const g = this.g, H = this.H; if (g.ocupado) return; g.ocupado = 1; try { sfx('minuto'); g.buzz(40); g.amb.sparkle(this.p[0], this.y + 1.1, this.p[1], '#ffc890', 34); this.tapada = 1; await g.piensa('~ Éste no tenía agujas. Llevaba un lazo rojo, hecho como ella me lo dibujó en la primera carta.\n~ Lo cogí con las dos manos. Pesaba lo que pesa alguien dormido.'); const ya = await this.suena(); if (!ya) return void g.ui.toast('No se oye nada. Probaré otra noche'); H.T = Math.max(H.T, 60); g.S.flags.arrullo = 1; g.trama.toca('arrullo', ''); g.sube?.('ojo', 6, 'minuto'); g.save(); g.ui.toast('La nana de mi madre. Ésta no me la quita nadie', 'transistor'); } finally { this.tapada = 0; g.ocupado = 0; }
  }
  async otra() { const g = this.g; if (await g.conversa(() => g.di('~', LUEGO.otra)) !== 'si') return; this.tapada = 1; try { await arrullo(g); } finally { this.tapada = 0; await g.ui.fade(false, '', 1); } }
  async suena() { const g = this.g, H = this.H; if (H.s.st !== 'fuera') H.poner('fuera'); const v = await arrullo(g); if (v === false) { await g.ui.fade(false, '', 0.6); return false; } await this.luego(); H.poner('patrulla'); return true; }

  // ---------- después: el sereno, y la puerta de la cabaña ----------
  async luego() {
    const g = this.g, H = this.H, c = g.cine, P = g.player, s = H.s, [x, z] = this.p, y = this.y, suelo = (a, b) => g.G.col.ground(a, b, y + 1.2, 0.9), D = [-30, 98.84], dy = g.G.col.ground(-30, 99.6, y + 1.2, 0.9), F = g.amb.fl, f0 = [F.color.getHex(), F.distance, F.decay, F.position.clone()], sx = x - 1.85, sz = z - 0.35, di = Math.hypot(sx - x, sz - z), t0 = this.tapada; if (g.auto) return; this.tapada = 1;
    const tear = (this.tr ||= lagrima(H.ser)); let rel = [0.2, 1.3, 1.7], luz = 0, lag = -1, par = 1; P.pos.set(x, suelo(x, z), z); P.yaw = P.md = P.p.yaw = Math.PI; P.speed = 0; if (!g.ui.negro) await g.ui.fade(true, '', 0.3);
    const gira = (yaw, t = 0.9) => new Promise((fin) => { const a = P.yaw, d = angDiff(a, yaw); let u = 0; this.gi = (dt) => { u = Math.min(1, u + dt / t); P.yaw = P.md = a - d * 0 + (Math.atan2(Math.sin(yaw - a), Math.cos(yaw - a))) * (u * u * (3 - 2 * u)); if (u >= 1) { this.gi = null; fin(); } }; }), hacia = (a, b) => Math.atan2(a - P.pos.x, b - P.pos.z);
    try {
      await c.rueda(async () => {
        g.musica = 'nada'; H.poner('habla'); s.pos.set(sx, suelo(sx, sz), sz); H.ser.yaw = Math.atan2(x - sx, z - sz); const ab = { look: [0, 0.06], arms: [-0.35, 0.12, -0.5, 0.1, -0.35, -0.12, -0.7, 0, 0.1, 0.9] }; s.pose = { ...ab }; s.luz = 2.6; let leo = { look: [0, 0.1], arms: [-0.5, 0, -2.25, 0.25, 0.02, -0.06, -0.1, 0, 0.1, 0.3] }; g.pposa = () => ({ ...leo, talk: g.boca });
        g.teatro = (dt) => { this.gi?.(dt); if (s.pose) s.pose.talk = g.habla === 'sereno' ? 1 : 0; tear.pon(lag); if (lag >= 0) lag += dt / 5; par = damp(par, 1, 6, dt); if (luz) { F.color.set('#ffb765'); F.distance = 6; F.decay = 1.2; F.position.set(D[0], dy + 0.5, D[1] + 0.5); F.intensity = 5 * luz * par; } else { F.color.set('#ffdcb0'); F.distance = 6; F.decay = 1.1; F.position.set(x + rel[0], y + 1.95, z + rel[1]); F.intensity = rel[2]; } this.raya.visible = luz > 0.05 && par > 0.4; this.raya.position.set(D[0], dy + 0.03, D[1]); };
        const Y = P.pos.y, mx = (x + sx) / 2, mz = (z + sz) / 2; c.corta((t) => [x - 0.5 - t * 0.02, Y + 1.55, z - 1.95, x - 0.72, Y + 1.3, z]); g.camara.corta(); await c.pausa(0.3); void g.ui.fade(false, '', 1.8); await c.pausa(1.6); await g.conversa(() => g.di('~', LUEGO.vuelta));
        leo = { look: [0, 0] }; await gira(hacia(sx, sz)); const nx = (sz - z) / di, nz = -(sx - x) / di, dos = (k, h) => (t) => [mx + nx * (k - t * 0.015), Y + h, mz + nz * (k - t * 0.015), mx, Y + 1.25, mz], cara = (k, h = 1.62) => (t) => { const a = H.ser.yaw + 0.42; return [s.pos.x + Math.sin(a) * (k - t * 0.01), s.pos.y + h, s.pos.z + Math.cos(a) * (k - t * 0.01), s.pos.x, s.pos.y + 1.66, s.pos.z]; }, suya = (k) => (t) => { const a = P.yaw - 0.42; return [P.pos.x + Math.sin(a) * (k - t * 0.01), Y + 1.6, P.pos.z + Math.cos(a) * (k - t * 0.01), P.pos.x, Y + 1.5, P.pos.z]; };
        c.corta(dos(3.1, 1.5)); await g.conversa(() => g.di('~', LUEGO.sereno[0])); s.pose = { look: [0.1, 0.25], arms: [-0.4, 0.04, -1.9, 0.5, 0.02, -0.08, -0.15, 0, 0.5, 0.9] }; s.luz = 0.5; rel = [-0.9, 1.1, 1.5]; c.corta(cara(1.9)); await g.conversa(() => g.di('~', LUEGO.sereno[1]));
        s.pose = { look: [0, 0.14], arms: [0.02, 0.06, -0.15, 0, 0.02, -0.06, -0.15, 0, 0.3, 0.9] }; c.corta(cara(1.32, 1.68)); await c.pausa(0.9); lag = 0; await c.pausa(2.6); await g.conversa(() => g.di('~', LUEGO.sereno[2]));
        s.pose = { look: [0.05, 0.3], arms: [-0.55, 0.05, -1.5, 0.45, -0.3, -0.05, -1.0, 0, 0.5, 0.9] }; leo = { look: [0, 0], arms: [-0.45, 0.02, -1.85, 0.62, -0.45, -0.02, -1.85, -0.62, 0.7, 0.7] }; s.luz = 2.6; rel = [0.2, 1.3, 1.7]; c.corta(dos(2.7, 1.55)); await g.conversa(() => g.di('~', LUEGO.sereno[3]));
        H.ser.yaw = Math.atan2(D[0] - sx, D[1] - sz); s.pose = { look: [0, 0], arms: [-1.05, 0.5, -2.05, 0.1, 0.02, -0.05, -0.08, 0, 0.05, 0.9] }; leo = { look: [0.2, 0] }; s.luz = 0.6; rel = [-1.2, -1.6, 1.8]; c.corta((t) => { const a = H.ser.yaw + 0.55; return [sx + Math.sin(a) * (2.1 - t * 0.02), s.pos.y + 1.45, sz + Math.cos(a) * (2.1 - t * 0.02), sx - 0.1, s.pos.y + 1.45, sz]; }); await c.pausa(0.5); await g.conversa(() => g.di('~', LUEGO.sereno[4])); await g.ui.fade(true, '', 0.7);
        // a solas con la puerta
        H.poner('fuera'); s.pose = null; const gx = D[0] + 0.22, gz = D[1] + 0.85; P.pos.set(gx, suelo(gx, gz), gz); P.pos.y = g.G.col.ground(gx, gz, dy + 0.6, 0.9); P.yaw = P.md = Math.PI; const py = P.pos.y; leo = { look: [0, 0.25] }; luz = 1; g.musica = 'nada'; c.corta((t) => [D[0] + 2.6 - t * 0.03, py + 1.25, D[1] + 4.4 - t * 0.06, D[0] - 0.1, py + 1.0, D[1]]); await c.pausa(0.3); void g.ui.fade(false, '', 1.2); await c.pausa(1); await g.conversa(() => g.di('~', LUEGO.puerta));
        leo = { look: [0, 0.16], mano: () => ({ R: V(D[0] + 0.02, py + 1.36, D[1] + 0.1), codo: 0.5 }), arms: [null, 0, 0, 0, 0.02, -0.06, -0.1, 0, 0.05, 0.3] }; c.corta((t) => [D[0] + 1.5 - t * 0.008, py + 1.55, D[1] + 1.35, D[0] + 0.1, py + 1.45, D[1] + 0.72]); setTimeout(() => audio.cajita(0.05, 30), 300);
        const T = LUEGO.promesa(!!g.S.flags.fin).trim().split('\n'); await g.conversa(() => g.di('~', T.slice(0, -2).join('\n'))); par = 0; await g.conversa(() => g.di('~', T[T.length - 2])); leo = { look: [0, 0.3], ojos: 2, mano: () => ({ R: V(D[0] + 0.02, py + 1.36, D[1] + 0.1), codo: 0.5 }), arms: [null, 0, 0, 0, 0.02, -0.06, -0.1, 0, 0.05, 0.3] }; await g.conversa(() => g.di('~', T[T.length - 1]));
        leo = { look: [0, 0.1] }; c.corta((t) => [D[0] + 1.2 + t * 0.12, py + 1.9 + t * 0.1, D[1] + 6 + t * 0.35, D[0], py + 1.3, D[1]]); await c.pausa(2.6); luz = 0; await c.pausa(1.2); await g.ui.fade(true, '', 0.8); P.pos.set(x - 1.2, suelo(x - 1.2, z), z); P.yaw = P.md = 0;
      });
    } finally { tear.pon(-1); this.tapada = t0; s.luz = null; s.pose = null; g.teatro = null; this.gi = null; this.raya.visible = false; F.intensity = 0; F.color.setHex(f0[0]); F.distance = f0[1]; F.decay = f0[2]; F.position.copy(f0[3]); g.pposa = null; if (s.st === 'habla') H.poner('fuera'); await g.ui.fade(false, '', 0.9); }
  }
  // ---------- hablar con la gata ----------
  async habla(c) {
    const g = this.g, S = g.S, P = g.player, pri = !S.flags.gata; const a = Math.atan2(c.x - P.pos.x, c.z - P.pos.z), mx = (c.x + P.pos.x) / 2, mz = (c.z + P.pos.z) / 2, nota = (s) => { const X = mx + Math.cos(a) * s * 1.6, Z = mz - Math.sin(a) * s * 1.6, h = heightAt(X, Z) - P.pos.y; return (g.G.col.blocked(X, Z, 0.3) ? 9 : 0) + (h > 0.15 ? 2 + h : Math.abs(h)); }, s = nota(1) <= nota(-1) ? 1 : -1; P.yaw = P.md = a; P.speed = 0; c.cat.yaw = a + Math.PI; c.hab = 1; S.flags.gata = 1;
    const y = P.pos.y, pose = () => ({ crouch: 1, bow: 0.2, look: [0, 0.2], talk: g.boca, arms: [-0.7, 0.05, -0.8, 0, -0.5, -0.05, -0.9, 0, 0.3, 0.3] }), p0 = g.pposa, c0 = g.cut; let t0 = g.time; if (!pri) sfx('purr');
    const F = g.amb.fl, f0 = [F.distance, F.decay]; const baja = () => { g.pposa = pose; g.teatro = () => { F.color.set('#ffd9a0'); F.distance = 5; F.decay = 1.1; F.intensity = 2; F.position.set(mx + Math.cos(a) * s * 0.75, y + 1.15, mz - Math.sin(a) * s * 0.75); }; g.cut = () => { const t = g.time - t0, k = 1.75 - Math.min(0.25, t * 0.012), h = g.habla === 'carbonilla' ? 0.42 : 0.62; return [mx + Math.cos(a) * s * k - Math.sin(a) * 0.35, y + h + 0.12, mz - Math.sin(a) * s * k - Math.cos(a) * 0.35, mx + Math.sin(a) * 0.12, y + 0.48, mz + Math.cos(a) * 0.12]; }; g.camara.corta(); };
    try { baja(); await g.conversa(() => g.di('~', pri ? GATA.primera : GATA.menu(g))); } finally { g.pposa = p0 || null; g.cut = c0 || null; g.teatro = null; F.intensity = 0; F.distance = f0[0]; F.decay = f0[1]; c.hab = 0; g.camara.corta(); g.save(); }
  }
}
