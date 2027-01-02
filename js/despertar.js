// Lo que pasó de verdad: el taxi se salió en La Curva. Leo abre los ojos en la camilla de la clínica, y el foco de la última silla es la lámpara de la doctora.
import { Mesher } from './mesher.js';
import { silla } from './muebles.js';
import { oveja } from './habitaculo.js';
import { sfx } from './audio.js';
import { ASIENTOS } from './util.js';
const PI = Math.PI, su = (u) => ((u = Math.min(1, Math.max(0, u))), u * u * (3 - 2 * u));
export async function despierta(g) {
  const c = g.cine, P = g.player, S = g.S, q = (x, y, z) => c.sala('clinica', x, y, z), en = (x, z, yaw, o) => ({ ...c.enSala('clinica', { x, z, yaw }), ...o }), lienzo = g.G.renderer?.domElement, sala0 = g.sala, s = g.int.S.clinica;
  // la lámpara, la silla de las visitas, la manta y la escayola
  const m = new Mesher(20); m.jitter = 0; m.tube(0.02, 0.02, 0.86, '#9aa39c', 0.78, 2.24, -1.72, { n: 8 }); m.tube(0.25, 0.1, 0.13, '#5f8278', 0.78, 2.13, -1.72, { n: 20 }); m.tube(0.215, 0.215, 0.012, '#fff6dc', 0.78, 2.122, -1.72, { n: 20, mat: 'glow' });
  silla(m, -0.36, -0.9, PI / 2 + 0.3, '#6b4a30', '#5f8278'); m.box(0.72, 0.05, 1.3, '#a9bcc0', 0.6, 0.845, -1.3, { j: 0, canto: 0.02 }); m.box(0.56, 0.245, 1.1, '#a9bcc0', 0.6, 0.845, -1.2, { j: 0, canto: 0.1 }); m.box(0.38, 0.31, 0.22, '#a9bcc0', 0.6, 0.845, -0.74, { j: 0, canto: 0.09 }); m.box(0.735, 0.062, 0.2, '#e9e4d4', 0.6, 0.842, -1.76, { j: 0, canto: 0.02 }); m.box(0.575, 0.26, 0.18, '#e9e4d4', 0.6, 0.845, -1.7, { j: 0, canto: 0.08 }); m.at(0.47, 1.088, -1.42, 2.5, oveja);
  const M = m.build(g.G.mats); M.position.set(s.cx, 80, s.cz); g.scene.add(M); const AS = (m.as || []).map((a) => ({ ...a, x: a.x + s.cx, y: a.y + 80, z: a.z + s.cz })); ASIENTOS.push(...AS);
  const e = new Mesher(20); e.jitter = 0; e.tube(0.062, 0.056, 0.24, '#eee9dc', 0, -0.25, 0, { n: 12 }); for (const y of [-0.24, -0.16, -0.08]) e.tube(0.0635, 0.0625, 0.012, '#d8d1bf', 0, y, 0, { n: 12 }); const Y = e.build(g.G.mats), B = g.vec.list.eddie.p.B, d = B.handL.position, L = d.length(); Y.quaternion.setFromUnitVectors(d.clone().set(0, -1, 0), d.clone().normalize()); Y.scale.set(1, L / 0.25, 1); B.foreL.add(Y);
  const acuesta = () => { const r = P.p.root, [x, y, z] = q(0.6, 0.915, -0.62); r.position.set(x, y, z); r.rotation.set(-PI / 2, 0, 0, 'XYZ'); };
  try {
    await g.ui.fade(true, '', 0.05); g.sala = 'clinica'; g.int.mete('clinica'); g.musica = 'nada';
    await c.rueda(async () => {
      const BR = [-0.35, 0.05, -0.5, 0, -0.55, 0.15, -1.5, 0.9, 0.3, 0.5], A = c.pone({ iris: en(1.22, -1.68, -2.25, { pose: { bow: 0.3, look: [0, 0.3], arms: [-1.0, 0.05, -1.1, 0, -0.35, 0.05, -0.5, 0, 0.75, 0.4] } }), eddie: en(-0.36, -0.9, PI / 2 + 0.3, { sit: 1, pose: { look: [0, 0.12], bow: 0.18, arms: BR } }) });
      P.pos.set(...q(0.6, 0, -0.62)); P.yaw = P.p.yaw = 0; P.speed = 0; g.pposa = () => ({ look: [0, 0.1], arms: [0.02, 0.06, -0.05, 0, 0.02, -0.06, -0.05, 0, 0.3, 0.3] }); g.teatro = acuesta; for (const k of ['thighL', 'thighR']) P.p.B[k].scale.setScalar(0.001); P.oculto = 1; A.iris.no = 1;
      let tc = 0; c.cada = (dt) => { if ((tc += dt) > 1) { tc = 0; sfx('segundo'); } };
      sfx('bocina', 0.4); await c.pausa(0.35); sfx('portazo', 0.8); await c.pausa(1.9);
      // los ojos de Leo: primero sólo hay un redondel de luz
      const sube = { t: 0, a: 0 }; c.corta((t) => { const k = su((t - sube.a) / 1.3) * sube.t, w = 0.012 * Math.sin(t * 1.1); return [...q(0.6 + w, 1.12 + k * 0.05, -2.2), ...q(0.76 + k * 0.26 + w, 2.13 - k * 0.72, -1.74 - k * 0.06)]; });
      if (lienzo) { lienzo.style.transition = 'filter 1.6s'; lienzo.style.filter = 'blur(9px) brightness(1.25)'; } await g.ui.fade(false, '', 1.3); await c.pausa(0.5); await g.ui.fade(true, '', 0.22); if (lienzo) lienzo.style.filter = 'blur(3px)'; A.iris.no = 0; sube.t = 1; await c.pausa(0.25); await g.ui.fade(false, '', 0.5); await c.pausa(0.35); await g.ui.fade(true, '', 0.14); if (lienzo) lienzo.style.filter = 'none'; await g.ui.fade(false, '', 0.35); await c.pausa(0.5);
      await c.habla('iris', `
        ^n¿Cuántos dedos ve?
        - Tres.
        ^pNo le he enseñado ninguno. ^nPero ha contestado. Vamos mejor.
        ~ Me apartó la luz de los ojos. Detrás de ella había un techo verde con una grieta.
        - ¿Y el teatro?
        ^p¿Qué teatro?${S.rel.iris?.met ? '' : '\n        ^nNo nos han presentado. De momento, mejor.'}`);
      await g.ui.fade(true, '', 0.3); P.oculto = 0; Object.assign(A.iris, en(1.3, -1.85, -PI / 2 + 0.25)); A.iris.pose = { look: [0.1, 0.15], arms: [-0.5, 0.12, -1.35, 0.5, -0.5, -0.12, -1.35, -0.5, 0.5, 0.5] }; const alto = () => g.G.camera.aspect < 1; c.corta((t) => alto() ? [...q(0.6, 2.55, 2.5 - t * 0.01), ...q(0.36, 0.62, -1.5)] : [...q(0.95 - t * 0.012, 2.5, 0.45 - t * 0.01), ...q(0.42, 0.86, -1.7)]); await g.ui.fade(false, '', 0.4); await c.pausa(0.5);
      await c.habla('eddie', `
        ^c¡Jefe! ^n¿Me oye? ^pCante algo, que vea yo que está bien.
        ~ Eddie estaba sentado al lado de la camilla. Tenía un brazo escayolado. Alguien le había dibujado ya un coche en la escayola.
        - ¿Qué ha pasado?
        ^nQue nos salimos en La Curva. ^pBueno. Salirse, se salió el coche. Nosotros íbamos dentro.
        @iris ^nEl coche se paró en un seto de hortensias. Usted se paró en el salpicadero. ^pLleva una hora pidiendo que repitan el estribillo.`);
      c.corta((t) => alto() ? [...q(0.98 - t * 0.006, 1.98, -2.98), ...q(0.06, 0.48, -1.5)] : [...q(1.75 - t * 0.01, 1.9, -0.7), ...q(0.22, 0.84, -1.44)]); await c.pausa(0.4);
      await c.habla('eddie', `
        - Volábamos, Eddie.
        ^hVolar, volamos. ^pDos segundos. ^nLo demás no se lo sé decir, que yo iba con los ojos cerrados.
        - Bailaba todo el pueblo. Había gatos.
        ^nGatos hay siempre.
        ~ Abrí la mano. Llevaba todo ese rato agarrado a la oveja del salpicadero.
        - Y una silla con un foco. La última. No había nadie.
        ~ Eddie dejó de moverse. Se tapó el coche de la escayola con la otra mano.
        ^sEso no se lo he contado yo, jefe.
        ? ¿Quién falta, Eddie? | a
        ? ¿Qué le debo? | b
        =a
        ^tEn las fiestas ponen sillas en el puerto. Yo ayudo a contarlas. ^pY siempre sobra una. ^nEn este pueblo llevamos años sin decir de quién es.
        =b
        ^nTres con siete. ^pNo, guárdeselo. ^tPor ese precio, aquí, a la gente se le quitan las ganas de cantar.
        ==
        * rel eddie 3`);
      P.oculto = 1; Object.assign(A.iris, en(1.2, -1.7, -2.45)); A.iris.pose = { bow: 0.16, look: [0, 0.1], arms: [-1.15, 0.05, -1.0, 0, -0.35, 0.05, -0.5, 0, 0.9, 0.4] }; c.corta((t) => [...q(0.5 + t * 0.006, 1.42, -2.5), ...q(1.1, 1.3, -1.72)]); await c.pausa(0.3);
      await c.habla('iris', `
        ~ La doctora se inclinó y me quitó algo del pelo con las pinzas. Lo puso debajo de la lámpara.
        ^pConfeti. ^nRecortado a mano.
        ~ Miró a Eddie. Eddie miró la oveja.
        ^nEn las hortensias no había confeti. ^pVístase. Y vuelvan andando.`); await g.ui.fade(true, '', 0.6);
    });
  } finally { if (lienzo) { lienzo.style.filter = ''; lienzo.style.transition = ''; } g.teatro = null; c.cada = null; g.pposa = null; P.oculto = 0; g.musica = null; P.p.root.rotation.set(0, P.yaw, 0); for (const k of ['thighL', 'thighR']) P.p.B[k].scale.setScalar(1); g.scene.remove(M); for (const a of AS) ASIENTOS.splice(ASIENTOS.indexOf(a), 1); Y.removeFromParent(); g.sala = sala0; g.int.mete(sala0); }
}
// de vuelta en la plaza, con el taxi remendado
export async function alta(g) {
  await g.conversa(() => g.di('eddie', `
    ~ Volvimos andando. Eddie dijo que por ese camino nunca le habían puesto una multa.
    ~ El taxi ya estaba en la parada. Llevaba dos tiritas cruzadas en el morro y una hortensia en la calandra.
    ^hComo nuevo. ^pLa oveja no quiere hablar del tema.
    ~ Metí la mano en el bolsillo del abrigo. La doctora me había guardado dentro el papelito de color.`), 'eddie');
}
