// Lo que Leo piensa al ver que algo se le da mejor. Sale de lo que acaba de pasar: con quién hablaba, qué tenía en las manos, por dónde iba. Nunca cuenta algo que no ha ocurrido.
import { NPCS } from './data.js';
import { PLACES } from './terrain.js';
const q = (o) => NPCS[o.id]?.c || 'la gente';
const F = {
  labia: {
    habla: [(o) => `Hablando con ${q(o)} me he callado a tiempo. Ha seguido contando.`, (o) => `A ${q(o)} le he hecho una pregunta y me ha contestado a la que no le había hecho.`, (o) => `${q(o)} me ha dicho «bien» y le he vuelto a preguntar. La segunda respuesta era la buena.`, (o) => `Ya sé cuándo ${q(o)} va a decir algo más: deja las manos quietas.`, (o) => `Con ${q(o)} no me ha hecho falta ensayar la frase antes de abrir la boca.`],
    conoce: [(o) => `Me he presentado a ${q(o)} sin repasarlo antes por dentro.`, (o) => `Antes, para conocer a alguien como ${q(o)}, habría esperado a que me presentaran.`, (o) => `He mirado a ${q(o)} a la cara mientras le decía mi nombre.`],
    careo: [(o) => `No le he levantado la voz a ${q(o)}. No ha hecho falta.`, (o) => `He esperado a que ${q(o)} terminase la frase. Tenía otra debajo.`, (o) => `${q(o)} ha mirado el papel antes que a mí. Ahora me fijo en esas cosas.`],
    escribe: ['Hoy la página me ha salido sin tachones. Se entendía y todo.', 'He quitado tres adjetivos de un manual. Ninguno hacía falta para enchufarlo.'],
    carta: ['He escrito algo que no iba numerado por pasos.', 'Me ha costado menos que la vez anterior poner «mamá» y dos puntos.'],
    ronda: ['He invitado a una ronda y no me he quedado en la esquina.', 'En el bar me han hecho sitio sin que tuviera que pedirlo.'],
    bar: ['He aguantado una conversación de barra sin mirar la puerta.', 'Me he tomado una copa en la barra y han hablado conmigo como si llevara años ahí.'],
    abuela: ['Le he contado a mi abuela algo que no era el tiempo.', 'He colgado yo después que mi abuela. Es la primera vez.'],
    gato: ['Le he hablado a un gato en voz alta, en la calle. No ha salido corriendo.', 'Un gato se ha dejado. Con las personas voy por el mismo camino.'],
    encargo: ['He entregado un encargo y nos hemos quedado un rato hablando de otra cosa.', 'Ya me dejan los encargos a mi nombre, sin explicarme quién es quién.'],
    oficina: ['Delante de Vera ya no digo «creo».', 'He pasado a limpio lo que decía otro y se entendía mejor que lo mío.'],
  },
  manos: {
    pesca: ['He notado el tirón antes de ver moverse el corcho.', 'Ya no me clavo el anzuelo en el pulgar. Casi nunca.', 'Hoy he soltado sedal en vez de tirar. Ha venido solo.', 'El pez se cansaba y yo no. Antes era al revés.'],
    arregla: ['He apretado el tornillo lo justo. Lo he notado en la muñeca.', 'Lo he arreglado sin leer las instrucciones. A lo mejor las había escrito yo.', 'Me ha sobrado una pieza y he sabido de dónde era.', 'Reconozco una rosca pasada por el ruido.'],
    cava: ['He cavado sin que me saliera una ampolla nueva.', 'Clavo la pala con el pie y no con la espalda. Duele menos mañana.', 'La tierra ha salido en un solo terrón. No había nadie mirando.'],
    lena: ['El tronco se ha abierto de un solo golpe.', 'He dejado que cayera el hacha. Lo otro era pelearse con ella.'],
    cocina: ['No se me ha quemado. Por un lado, tampoco.', 'He sabido que estaba hecho por el olor.'],
    obra: ['He dado un paso atrás para mirar la obra y no he visto nada que esconder.', 'En la cabaña ya hay más cosas puestas por mí que por el polvo.'],
    piano: ['Los dedos han llegado a la tecla antes que yo.', 'He tocado entero un compás que siempre me saltaba.'],
    abre: ['La cerradura ha cedido donde yo esperaba.', 'He notado el clic en la yema del dedo.'],
    organo: ['He metido la mano dentro de un órgano y la he sacado con la nota que faltaba.'],
    motor: ['Me he manchado de grasa hasta el codo y el motor ha arrancado.'],
    nasa: ['He atado la nasa con un nudo que no se ha soltado.', 'Subo la nasa sin mojarme las mangas. Una manga.'],
  },
  ojo: {
    mira: ['Me he parado delante de una cosa que otro día habría rodeado.', 'Ya no miro las cosas enteras. Empiezo por la esquina.', 'He visto primero lo que faltaba y después lo que había.', 'Me fijo en dónde está gastado. Por ahí pasaba la gente.'],
    lupa: ['He encontrado la marca sin saber que la buscaba.', 'Le he dado la vuelta. La parte de atrás siempre dice más.'],
    pista: ['Dos papeles que no tenían nada que ver hoy han hablado de lo mismo.', 'Lo que no encajaba era lo importante. Lo he visto antes de apuntarlo.'],
    coge: ['La he visto entre las hojas desde el camino, sin agacharme a buscarla.', 'He encontrado lo que se come sin que nadie me dijera dónde crecía.'],
    alto: ['Desde arriba he reconocido cada tejado por la chimenea.'],
    vista: ['A lo lejos ya distingo lo que es un barco y lo que es una ola.'],
    postal: ['He encontrado el sitio exacto donde se puso el otro fotógrafo. Aún estaba la piedra en la que apoyó el pie.'],
    lugar: [(o) => `He llegado ${o.s ? 'hasta ' + o.s + ' ' : ''}mirando hacia los lados. Antes miraba el plano.`, 'Ya no me sorprende que haya algo detrás de la curva. Me sorprende lo que es.'],
    botes: ['He contado los saltos de la piedra sin parpadear.'],
    ajedrez: ['He visto la jugada antes de que Iris apartase la mano.'],
    minuto: ['A las tres de la mañana, en la niebla, ya sé hacia qué lado mirar.'],
    barrera: ['He visto por dónde se abría antes de tener con qué abrirlo.'],
  },
  piernas: {
    anda: [(o) => `He llegado ${o.s ? 'hasta ' + o.s + ' ' : ''}sin buscar dónde sentarme.`, 'Las botas han dejado de hacerme daño.', (o) => `Llevo vistos ${o.n} sitios de la isla. A todos he ido andando.`, 'Me he dado cuenta de que llevaba un rato sin contar las farolas.', 'En la ciudad cogía el autobús para tres paradas.'],
    corre: ['He corrido y al parar podía hablar.', 'Me ha alcanzado el flato más tarde que la última vez.'],
    lluvia: ['He andado bajo la lluvia sin encoger los hombros.'],
    bici: ['He tomado la curva sin sacar el pie.', 'Ya no me bajo de la bicicleta en las cuestas. En algunas.'],
  },
};
const SITIO = { puerto: 'el puerto', hotel: 'la plaza del hotel', cabana: 'la cabaña de Ada', capilla: 'Santa Cecilia', playa: 'la playa de la feria', abedules: 'los abedules', estanque: 'el estanque', faro: 'el faro', pico: 'el Pico', radio: 'Radio Merrow' };
export function frase(g, k, por, id) {
  const S = g.S, P = g.player; if (!por) por = { labia: 'habla', manos: 'arregla', ojo: 'mira', piernas: g.bici ? 'bici' : g.rain > 0.35 && !g.sala ? 'lluvia' : P.speed > 5.2 ? 'corre' : 'anda' }[k]; id ||= g.talking || g.ultimoHabla; if (k === 'labia' && por === 'habla' && !NPCS[id]) por = 'gato' in F[k] && g.ultimoGato === S.day ? 'gato' : 'habla';
  let s = ''; if (!g.sala) for (const p in PLACES) if (Math.hypot(PLACES[p].x - P.pos.x, PLACES[p].z - P.pos.z) < (PLACES[p].r || 14)) s = SITIO[p] || ''; const L = F[k][por] || F[k][Object.keys(F[k])[0]], u = (S.frs ||= {}), c = k + por, n = (u[c] = (u[c] ?? -1) + 1), t = L[n % L.length];
  return typeof t === 'function' ? t({ id, s, n: S.seen.length }) : t;
}
export const CAUSAS = F;
