// La nana: Clara la canta sola en recepción. Leo la reconoce antes de saber quién la crio a ella.
import { Mesher } from './mesher.js';
import * as audio from './audio.js';

const PI = Math.PI, URL_ = new URL('../musica/nana.mp3', import.meta.url).href, DURA = 34.4;
// [entra, sale, como se canta, lo que dice]
export const VERSOS = [
  [7.5, 12.7, 'Count to sixty, close your eyes,', 'Cuenta hasta sesenta y cierra los ojos,'], [13.2, 19.0, 'the fog is only sleeping.', 'que la niebla sólo está dormida.'],
  [19.8, 25.5, 'Something in the lighthouse knows', 'Hay algo en el faro que sabe'], [25.7, 32.6, 'the hour that you’re keeping.', 'la hora que te estás guardando.'],
];
// sílabas: segundo en que empieza cada una y qué boca lleva. Antes de la letra, tararea con la boca cerrada
const O = 6, A = 1, I = 4, U = 2, M = 0;
const BOCA = [[0, M], [6.0, O], [7.4, U], [8.44, I], [9.05, M], [9.15, I], [9.75, M], [10.35, U], [10.62, O], [11.66, A], [12.5, M], [13.32, A], [13.45, O], [14.2, M], [14.28, I], [15.16, U], [15.8, I], [16.46, I], [17.2, M], [17.4, I], [18.4, M], [19.75, O], [20.3, M], [20.45, I], [21.1, I], [21.9, M], [22.45, A], [23.12, A], [23.9, O], [24.35, M], [24.5, O], [25.4, M], [25.72, A], [26.72, A], [27.4, O], [27.75, A], [28.55, M], [28.8, O], [29.8, I], [30.2, M], [30.35, I], [31.6, M]];
const boca = (t) => { let b = M; for (const [q, v] of BOCA) { if (q > t) break; b = v; } return b; };

export const puede = (g) => { const S = g.S, h = S.hour, f = S.flags; return !f.nana && S.day - (S.rel.rox?.met || 99) >= 6 && S.day - (f.gala || 0) >= 6 && g.sala === 'hotel' && (h >= 20.4 || h < 1) && S.pistas.includes('centralita') && g.cap() < 8 && g.cap() !== 6 && !f.apagon && !g.hora.on; };

export async function nana(g) {
  const c = g.cine, S = g.S, P = g.player, q = (x, y, z) => c.sala('hotel', x, y, z), tu = !!S.flags.cabana; S.flags.nana = tu ? 'b' : 'a';
  const ropa = new Mesher(20); ropa.jitter = 0; for (let i = 0; i < 6; i++) ropa.box(0.36, 0.028, 0.25, i % 3 === 1 ? '#c9b48c' : '#e9e0c8', -3.62, 1.1 + i * 0.031, -1.76, { r: [0, (i % 2 ? 1 : -1) * 0.03, 0], j: 0 }); ropa.box(0.5, 0.02, 0.32, '#e9e0c8', -4.8, 1.1, -1.66, { j: 0 }); ropa.box(0.5, 0.008, 0.03, '#a93d2e', -4.8, 1.12, -1.56, { j: 0 });
  const pila = ropa.build(g.G.mats), s = g.int.S.hotel; pila.position.set(s.cx, 80, s.cz); g.scene.add(pila);
  await c.rueda(async () => {
    g.musica = 'nada'; await g.ui.fade(true, '', 0.9); P.pos.set(...q(-0.4, 0, 2.55)); P.yaw = P.p.yaw = PI + 0.75; g.pposa = () => ({ look: [0.1, 0.05] });
    let K = null, fuera = false; const t = () => (K ? K.t() : 0);
    const canta = () => { const u = t(), dobla = (u % 5.4) / 5.4, k = fuera ? 0 : Math.sin(Math.min(1, dobla * 1.7) * PI), quieta = u > 25; return { boca: K ? boca(u) : 0, ojos: (u > 9.9 && u < 12.8) || (u > 26.4 && u < 31) ? 2 : null, arms: [-0.62 - (quieta ? 0 : k * 0.28), 0.12 + k * 0.1, -0.86 - (quieta ? 0 : k * 0.3), 0, -0.62 - (quieta ? 0 : k * 0.28), 0.12 + k * 0.1, -0.86 - (quieta ? 0 : k * 0.3), 0, 0.35, 0.35], look: [Math.sin(u * 0.42) * 0.1, u > 9.9 && u < 12.8 ? -0.05 : 0.24] }; };
    const en = () => ({ clara: { ...c.enSala('hotel', { x: -4.75, z: -2.3, yaw: 0 }), pose: canta } }); c.pone(en());
    c.corta((u) => [...q(0.9 - u * 0.05, 1.75, 3.3 - u * 0.04), ...q(-3.6, 1.05, -1.8)]);
    if (g.auto) { await g.ui.fade(false, '', 0.1); } else {
      audio.calla(true); K = await audio.cancion(URL_, DURA, 2.1); const L = g.ui.canto(VERSOS, t, () => K.para()), hasta = async (u) => { while (!K.acabo && t() < u) await new Promise((r) => setTimeout(r, 40)); };
      try {
        await hasta(1.2); void g.ui.fade(false, '', 1.8); await hasta(6.0); // el vestíbulo, desde la puerta; ella, de espaldas a todo
        c.corta((u) => [...q(-4.1 - u * 0.02, 1.5, -0.62), ...q(-4.75, 1.4, -2.28)]); await hasta(12.9); // la cara
        c.corta((u) => [...q(-2.2 + u * 0.02, 1.5, 3.2), ...q(0.15, 1.46, 1.85)]); await hasta(18.7); // Leo, sin acabar de entrar
        if (!K.acabo) { await g.ui.fade(true, '', 0.45); fuera = true; g.int.mete(null); g.sala = null; c.pone({}); P.oculto = 1; c.corta((u) => [153 - u * 0.25, 15, 66, 138, 22.5, 18]); await hasta(19.6); void g.ui.fade(false, '', 0.6); await hasta(25.1); } // el faro, que sabe la hora
        if (fuera) { await g.ui.fade(true, '', 0.3); fuera = false; g.sala = 'hotel'; g.int.mete('hotel'); P.oculto = 0; P.pos.set(...q(-0.4, 0, 2.55)); c.pone(en()); c.corta((u) => [...q(-5.75 + u * 0.03, 1.5, -0.9), ...q(-4.72, 1.4, -2.28)]); await hasta(25.8); void g.ui.fade(false, '', 0.5); }
        await hasta(DURA - 1.6);
      } finally { L.quita(); K.para(); audio.calla(false); P.oculto = 0; if (g.sala !== 'hotel') { g.sala = 'hotel'; g.int.mete('hotel'); c.pone(en()); } }
      K = null;
    }
    const w = (e) => Object.assign(c.A.clara, e); w({ pose: { arms: [-0.55, 0.1, -0.8, 0, -0.55, 0.1, -0.8, 0, 0.3, 0.3], look: [0.45, 0.02] } }); c.corta((u) => [...q(-2.1 + u * 0.01, 1.55, 0.9), ...q(-4.6, 1.3, -2.1)]); await c.pausa(1.1);
    if (tu) await c.habla('clara', `
      ^s¡Leo! ^v¿Cuánto llevas ahí?
      - Desde la niebla.
      ~ Le salió la risa por la nariz. Dobló la toalla que tenía en la mano, la miró y volvió a desdoblarla.
      ^nMe la cantaba Ada. Aquí mismo, los días que cerraba ella. ^pSi me dormía antes de que acabara con las toallas, me subía en brazos.
      - A mí me la cantó catorce noches. Las conté.
      ^p¿El verano aquel?
      - Creía que se la había inventado para mí.
      ^tYo también lo creía.
      ~ Cogí la toalla por las otras dos puntas. Las juntamos, y nuestras manos se quedaron un momento una encima de la otra.
      - Había más. Una para la barca, dos para la campana…
      ^s«Tres para la voz que hay al teléfono.»
      ~ Lo dijo sin pensar. Luego miró la centralita.
      ^v«Si al despertar se ha parado el reloj, la hora que falta la tengo yo.» ^tNunca le había hecho caso a la letra.
      * rel clara 2`);
    else await c.habla('clara', `
      ^s¡Señor Marsh! ^v¿Lleva ahí mucho rato?
      - Desde la niebla.
      ^vQué vergüenza. ^nA estas horas ya no baja nadie. La canto para no perder la cuenta de las toallas.
      - ¿Dónde la aprendió?
      ^pEn casa. ^nMe la cantaban para dormir.
      ~ Me había quedado con la puerta abierta. Entraba frío. La cerré con el pie, sin darme la vuelta.
      - Luego seguía. Una para la barca, dos para la campana…
      ^s«Tres para la voz que hay al teléfono.»
      ~ Lo dijimos casi a la vez. Clara dejó la mano encima de la pila de toallas, como si fueran a caerse.
      ^p¿Cómo sabe usted eso?
      - Me la cantaba mi madre.
      ~ Pensé que iba a decirme algo. Cogió las toallas y se las apretó contra el pecho.
      ^tBuenas noches, señor Marsh. ^nLe he dejado otra manta.
      * rel clara 1`);
    if (!tu) await c.voz(['Eran nueve escalones. Hasta el último no me acordé de cómo terminaba.', '«Si al despertar se ha parado el reloj, la hora que falta la tengo yo.»', 'Mi madre me cantaba eso para que me durmiera, y yo me dormía.']);
    await g.ui.fade(true, '', 0.7);
  });
  g.scene.remove(pila); pila.traverse((o) => o.geometry?.dispose()); g.sala = 'hotel'; g.int.mete('hotel'); P.pos.set(...q(-0.4, 0, 1.6)); P.yaw = P.md = PI; g.camara.corta(); await g.ui.fade(false, '', 0.6); g.sync(); g.save();
}
