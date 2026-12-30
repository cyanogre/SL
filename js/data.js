// Contenido del juego: objetos, peces y vecinos. Los textos están en historia.js, amor.js y momentos.js.
import { QUESTS as ENCARGOS, CHAT as CH, FESTCHAT as FC } from './historia.js';
import { ASUNTOS, CHAT_AMOR, FEST_AMOR } from './amor.js';

export const ITEMS = {
  onigiri: { n: 'Onigiri', d: 'Bola de arroz con umeboshi. Recupera 50 de energía.', st: 50, p: 120, ic: ['onigiri'] },
  ramune: { n: 'Ramune', d: 'Refresco con canica. 30 de energía y piernas ligeras un rato.', st: 30, p: 100, boost: 40, ic: ['ramune'] },
  taiyaki: { n: 'Taiyaki', d: 'Pastel con forma de pez relleno de anko. 40 de energía.', st: 40, p: 140, ic: ['taiyaki'] },
  sandia: { n: 'Sandía', d: 'De Hana. Se come de pie y escupiendo. 80 de energía.', st: 80, p: 300, ic: ['sandia'] },
  mikan: { n: 'Mikan', d: 'Mandarina dulce de la isla. 15 de energía.', st: 15, p: 60, ic: ['mikan'] },
  brasa: { n: 'Pescado a la brasa', d: 'Yakizakana con sal. 90 de energía.', st: 90, p: 350, ic: ['brasa'] },
  sopa: { n: 'Sopa de miso', d: 'Con setas del monte. 70 de energía.', st: 70, p: 280, ic: ['sopa'] },
  arroz: { n: 'Arroz', d: 'Un saquito para cocinar en casa.', p: 80, ic: ['saco', '#f5efe0'] },
  cebo: { n: 'Cebo', d: 'Los peces pican antes y los raros se dejan ver. Se gasta uno por captura.', p: 40, ic: ['cebo'] },
  concha: { n: 'Concha', d: 'Todavía suena el mar dentro.', p: 50, ic: ['concha'] },
  vidrio: { n: 'Vidrio marino', d: 'Un cristal pulido por las olas durante años.', p: 90, ic: ['gema', '#6fd0c0'] },
  yomogi: { n: 'Yomogi', d: 'Artemisa de monte, perfumada. Buena para el baño.', p: 60, ic: ['hoja', '#7fae5a'] },
  seta: { n: 'Shiitake', d: 'Una seta gorda de tronco viejo.', p: 90, ic: ['seta'] },
  lirio: { n: 'Lirio yamayuri', d: 'El lirio blanco de las montañas. Un regalo elegante.', p: 110, ic: ['flor', '#ffffff'] },
  te: { n: 'Té verde', d: 'Hojas de la primera cosecha.', p: 220, ic: ['te'] },
  dango: { n: 'Dango', d: 'Tres bolitas de colores en un palillo.', st: 25, p: 150, ic: ['dango'] },
  sombrero: { n: 'Sombrero de paja', d: 'El del espantapájaros de Hana. De los dos, el que trabajaba.', key: 1, ic: ['sombrero'] },
  paquete: { n: 'Paquete de Nao', d: 'Envuelto en furoshiki. Mejor no agitarlo.', key: 1, ic: ['saco', '#7a5fb0'] },
  aceite: { n: 'Aceite de camelia', d: 'Para el mecanismo del faro. Lo ha prensado Chiyo sin reírse.', key: 1, ic: ['botella', '#e0b13f'] },
  farolillo: { n: 'Farolillo de papel', d: 'Pintado a mano por un vecino.', key: 1, ic: ['farol'] },
  cuaderno: { n: 'Cuaderno de sellos', d: 'Nueve páginas para nueve lugares.', key: 1, ic: ['libro', '#3f6fa3'] },
  cana: { n: 'Caña de bambú', d: 'Cortada por Gen. Cruje, pero cumple.', key: 1, ic: ['cana', '#b98f4a'] },
  carbono: { n: 'Caña de carbono', d: 'Aguanta mejor los tirones y recoge más rápido.', p: 2800, key: 1, ic: ['cana', '#4a5a70'] },
  maestra: { n: 'Caña del maestro', d: 'La vieja caña de Gen. Casi pesca sola.', key: 1, ic: ['cana', '#c8452f'] },
  botas: { n: 'Botas de montaña', d: 'Cansan menos las cuestas.', key: 1, ic: ['bota'] },
  omamori: { n: 'Omamori de la pesca', d: 'Amuleto del santuario: pescas piezas más grandes.', key: 1, ic: ['omamori'] },
  furin: { n: 'Fūrin de cristal', d: 'Campanilla de viento pintada por Emi. Cuelga en el porche de casa.', key: 1, ic: ['furin'] },
  carta: { n: 'Mensaje en una botella', d: '«Si lees esto, saluda al mar de mi parte. — Verano de 1987»', key: 1, ic: ['botella', '#7fc4b8'] },
  madera: { n: 'Madero de deriva', d: 'El mar lo ha lijado sin prisa. Pesa menos de lo que parece.', p: 70, ic: ['madera'] },
  cafe: { n: 'Café en grano', d: 'Tueste oscuro. Hace falta un filtro. Siempre hace falta un filtro.', p: 260, ic: ['saco', '#6b4a37'] },
  pila: { n: 'Pilas', d: 'Dos. Nao las ha apuntado.', key: 1, ic: ['pila'] },
  radio: { n: 'Radio de onda corta', d: 'Del tamaño de una fiambrera. De día sólo da el tiempo. A las tres, otra cosa.', key: 1, ic: ['radio'] },
  bici: { n: 'Bicicleta con un freno', d: 'Era del padre de Nao. Se coge con B.', key: 1, ic: ['bici'] },
  disco: { n: 'Disco sin título', d: 'Cara A, «Luna de agosto». Cara B, nada escrito.', key: 1, ic: ['disco'] },
  foto: { n: 'Foto de grupo, 1981', d: 'Cuatro alumnos y un profesor. La del silbato es mi madre.', key: 1, ic: ['foto'] },
  sax: { n: 'Boquilla de saxofón', d: 'Tadashi dice que da suerte. No ha dicho a quién.', key: 1, ic: ['sax'] },
  llave: { n: 'Llave del «Haruko»', d: 'Con un corcho, para que flote. Abre los pantalanes de la isla.', key: 1, ic: ['llave'] },
  silbato: { n: 'Silbato de árbitro', d: 'Tres veces, corto. Contar hasta sesenta. Volver a soplar.', key: 1, ic: ['silbato'] },
  moneda: { n: 'Monedas de diez', d: 'Diez de diez. Son del mismo cajón.', key: 1, ic: ['moneda'] },
  filtros: { n: 'Filtros de café', d: 'Una caja entera. Con café en grano, en casa, alargan la noche.', key: 1, ic: ['filtros'] },
  linterna: { n: 'Linterna del tendero', d: 'Alumbra donde uno mira. De los sitios donde no, no se hace responsable.', key: 1, ic: ['linterna'] },
  casco: { n: 'Casco de ciclista', d: 'Amarillo. Riku insiste. En bici, cansa menos correr.', key: 1, ic: ['casco'] },
  tocadiscos: { n: 'Tocadiscos portátil', d: 'Era de mi madre. En el porche suenan los discos del bar.', key: 1, ic: ['tocadiscos'] },
  bota: { n: 'Bota vieja', d: 'Alguien volvió a casa a la pata coja.', p: 5, ic: ['bota'] },
};

// zona: puerto playa cabo estanque · h: horas activas · w: rareza (más = más común)
export const FISH = [
  { id: 'aji', n: 'Jurel', jp: 'Aji', z: ['puerto', 'playa'], w: 10, s: [15, 32], p: 90, dif: 1, c: ['#7f9fb8', '#e9f1f2', '#e6c04a'], h: 0.36, d: 'El desayuno favorito de media isla.' },
  { id: 'iwashi', n: 'Sardina', jp: 'Iwashi', z: ['puerto', 'playa', 'cabo'], w: 9, s: [10, 22], p: 50, dif: 1, c: ['#4f7fa8', '#eef4f5', '#4f7fa8'], h: 0.27, d: 'Nunca viaja sola. A los gatos les encanta.' },
  { id: 'saba', n: 'Caballa', jp: 'Saba', z: ['puerto', 'cabo'], w: 7, s: [25, 48], p: 140, dif: 2, c: ['#3f7f8f', '#eef2ea', '#2f5f70'], h: 0.3, rayas: 1, d: 'Rápida y nerviosa. Tira más de lo que parece.' },
  { id: 'kisu', n: 'Pescadilla de arena', jp: 'Kisu', z: ['playa'], w: 8, s: [12, 28], p: 130, dif: 1, c: ['#e0c8a4', '#fbf4e6', '#d9b98a'], h: 0.24, d: 'La dama de la arena. Deliciosa en tempura.' },
  { id: 'hirame', n: 'Lenguado', jp: 'Hirame', z: ['playa'], w: 3, s: [35, 80], p: 480, dif: 3, c: ['#a88a5f', '#c7a877', '#8a6e48'], f: 'plano', d: 'Se disfraza de fondo del mar.' },
  { id: 'kasago', n: 'Cabracho', jp: 'Kasago', z: ['cabo', 'puerto'], w: 5, s: [15, 34], p: 210, dif: 2, c: ['#c8553d', '#f0b492', '#a53f2c'], h: 0.44, d: 'Todo espinas y mal genio.' },
  { id: 'suzuki', n: 'Lubina', jp: 'Suzuki', z: ['cabo', 'puerto'], w: 3, hr: [16, 24], s: [45, 95], p: 420, dif: 3, c: ['#8fa3a8', '#f1f4f2', '#7a8d92'], h: 0.3, d: 'Caza cuando cae la tarde.' },
  { id: 'tai', n: 'Besugo rojo', jp: 'Tai', z: ['cabo', 'playa'], w: 2.4, hr: [5, 12], s: [35, 78], p: 650, dif: 4, c: ['#e5695e', '#fbd9cf', '#d14c46'], h: 0.46, d: 'El pez de las celebraciones: medetai!' },
  { id: 'ika', n: 'Calamar', jp: 'Ika', z: ['puerto', 'cabo'], w: 6, hr: [19, 5], s: [18, 42], p: 260, dif: 2, c: ['#f0dfe0', '#d99aa8', '#c77f92'], f: 'calamar', d: 'Viene a la luz de los farolillos.' },
  { id: 'tako', n: 'Pulpo', jp: 'Tako', z: ['puerto', 'playa'], w: 2.6, s: [30, 70], p: 380, dif: 3, c: ['#c8553d', '#eba58c', '#a53f2c'], f: 'pulpo', d: 'Ocho brazos, cero ganas de salir del agua.' },
  { id: 'fugu', n: 'Pez globo', jp: 'Fugu', z: ['playa', 'cabo'], w: 2.6, s: [18, 40], p: 520, dif: 2, c: ['#8f9a5e', '#fbf7e8', '#c9b45a'], f: 'globo', d: 'Míralo, admíralo y no lo cocines tú.' },
  { id: 'tachi', n: 'Pez sable', jp: 'Tachiuo', z: ['cabo'], w: 2.4, hr: [18, 5], s: [70, 140], p: 560, dif: 4, c: ['#c9d6df', '#eef4f8', '#93a7b5'], f: 'anguila', d: 'Una espada de plata que nada de pie.' },
  { id: 'buri', n: 'Pez limón', jp: 'Buri', z: ['cabo'], w: 1.5, s: [60, 110], p: 900, dif: 5, c: ['#5f86a0', '#f3f3e6', '#e6c04a'], h: 0.29, d: 'Fuerza pura. Prepara los brazos.' },
  { id: 'funa', n: 'Carpín', jp: 'Funa', z: ['estanque'], w: 10, s: [12, 30], p: 70, dif: 1, c: ['#8f8a5a', '#e2dcae', '#7a7448'], h: 0.42, d: 'El primero que pica cuando no buscas nada.' },
  { id: 'koi', n: 'Carpa koi', jp: 'Koi', z: ['estanque'], w: 4, s: [35, 75], p: 340, dif: 3, c: ['#f6f1e6', '#ffffff', '#e8663a'], h: 0.35, manchas: 1, d: 'Dicen que si remonta la cascada se vuelve dragón.' },
  { id: 'ayu', n: 'Ayu', jp: 'Ayu', z: ['estanque'], w: 5, hr: [5, 18], s: [14, 28], p: 230, dif: 2, c: ['#8fa86a', '#f2f3da', '#e6c04a'], h: 0.27, d: 'Huele a sandía. De verdad.' },
  { id: 'namazu', n: 'Siluro', jp: 'Namazu', z: ['estanque'], w: 3, hr: [18, 6], s: [35, 80], p: 400, dif: 3, c: ['#5a5a62', '#b3b0a4', '#44444c'], h: 0.33, bigotes: 1, d: 'Cuentan que sus coletazos causan terremotos.' },
  { id: 'unagi', n: 'Anguila', jp: 'Unagi', z: ['estanque'], w: 2.4, hr: [18, 5], s: [45, 95], p: 620, dif: 4, c: ['#4a5548', '#d9cf9a', '#3a4438'], f: 'anguila', d: 'Resbaladiza hasta en los sueños.' },
  { id: 'nushi', n: 'Señor del Estanque', jp: 'Nushi', z: ['estanque'], w: 1.6, s: [120, 160], p: 3000, dif: 5, c: ['#d9b04a', '#fff3c4', '#c8452f'], h: 0.38, manchas: 1, bigotes: 1, d: 'Más viejo que el santuario. Te mira como si te conociera.' },
];
export const FISHMAP = Object.fromEntries(FISH.map((f) => [f.id, f]));
export const ZONES = { puerto: 'Puerto', playa: 'Playa', cabo: 'Costa y cabo', estanque: 'Estanque' };

export const SHOP = ['onigiri', 'ramune', 'taiyaki', 'dango', 'arroz', 'cebo', 'te', 'cafe', 'carbono'];
export const RECIPES = [
  { out: 'onigiri', n: 2, in: { arroz: 1 } }, { out: 'brasa', n: 1, in: { '*pez': 1 } }, { out: 'sopa', n: 1, in: { seta: 1, arroz: 1 } }, { out: 'dango', n: 2, in: { arroz: 1, yomogi: 1 } },
];

// Vecinos. plan: [hora, x, z, rumbo?]; null = en casa.
export const NPCS = {
  sachi: { n: 'Abuela Sachi', rol: 'Tu abuela', tag: 'Corta el nabo en once rodajas iguales.', likes: ['te', 'lirio', 'kisu'], voice: 250,
    look: { id: 'sachi', h: 0.9 },
    plan: [[6, -27, 102.6, 0], [10, 16, 119, 0.5], [13, -36.5, 101, 0.6], [18, -27, 102.6, 0], [21.5, null]], door: [-30, 102] },
  gen: { n: 'Gen', rol: 'Pescador', tag: 'Le debe varias respuestas a todo el mundo.', likes: ['taiyaki', 'saba', 'ramune'], voice: 120,
    look: { id: 'gen', h: 0.98 },
    plan: [[5, 19.4, 180, 0.2], [12, 47, 135.4, 0.4], [15, 19.4, 180, 0.2], [19.5, 23, 106.4, 0.2], [22, null]], door: [61, 122] },
  nao: { n: 'Nao', rol: 'Tendera', tag: 'Diez años en una aseguradora de Osaka. Volvió por una persiana.', likes: ['dango', 'mikan', 'concha'], voice: 270,
    look: { id: 'nao', h: 0.96 },
    plan: [[7, 38, 106.2, 0], [19.5, 25.5, 106.6, -0.5], [22.5, null]], door: [38, 106] },
  mio: { n: 'Mio', rol: 'Exploradora de 9 años', tag: 'La única niña de la isla. Vuelve a casa a las cinco, con la canción.', likes: ['ramune', 'taiyaki', 'vidrio'], voice: 390,
    look: { id: 'mio', h: 0.74 },
    plan: [[7.5, 11, 122, 0.4], [11, -106, 82, 1], [15, 4.5, 52, 0.8], [18, 51, 106.4, 0], [20.5, null]], door: [54, 105.5] },
  riku: { n: 'Riku', rol: 'Guía de senderos', tag: 'Lleva un silbato al cuello. No arbitra nada.', likes: ['onigiri', 'seta', 'brasa'], voice: 170,
    look: { id: 'riku', h: 1.05 },
    plan: [[6, 14.4, 94.2, -0.4], [11, 54, 8.2, 2.8], [16, 14.4, 94.2, -0.4], [20, 19, 106.4, 0.6], [23, null]], door: [21, 106] },
  tadashi: { n: 'Tadashi', rol: 'Sacerdote del santuario', tag: 'De día, el santuario. De noche, cuatro taburetes y un saxofón.', likes: ['te', 'mikan', 'lirio'], voice: 140,
    look: { id: 'tadashi', h: 1.04 },
    plan: [[5.5, 12.5, 53, 0.3], [12, 16, 45, -0.8], [16, 12.5, 53, 0.3], [21, null]], door: [5.5, 42] },
  hana: { n: 'Hana', rol: 'Agricultora', tag: 'Llegó hace nueve años con un marido. Le queda el arroz.', likes: ['cebo', 'sopa', 'funa'], voice: 230,
    look: { id: 'hana', h: 0.98 },
    plan: [[5.5, 87.5, 56, -1.4], [11.5, 100, 49.8, 0], [14, 110.5, 71, 1.2], [17, 42, 107.4, -0.3], [19, 100, 49.8, 0], [21.5, null]], door: [102, 46] },
  isamu: { n: 'Isamu', rol: 'Farero', tag: 'Tiene buena letra cuando miente.', likes: ['te', 'ika', 'concha'], voice: 110,
    look: { id: 'isamu', h: 1.06 },
    plan: [[8, 143.5, 17.5, -0.9], [13, 150, 8.5, 2.6], [18, 143.5, 17.5, -0.9], [25, null]], door: [138, 10] },
  chiyo: { n: 'Chiyo', rol: 'Dueña del onsen', tag: 'Se ríe un poco más de lo que da de sí la frase.', likes: ['dango', 'yomogi', 'tai'], voice: 215,
    look: { id: 'chiyo', h: 0.95 },
    plan: [[6.5, -59.5, -83.8, 0.4], [23, null]], door: [-64, -88] },
  emi: { n: 'Emi', rol: 'Pintora', tag: 'Vino un fin de semana, hace tres años. Busca un azul.', likes: ['vidrio', 'lirio', 'mikan'], voice: 255,
    look: { id: 'emi', h: 0.98 },
    plan: [[7.5, -109.2, 66.9, 2.5], [16.5, 9, 141, 0], [20, 17, 106.6, 0.9], [22, null]], door: [21, 106] },
  // gente que viene en el ferry: sólo están mientras se cumpla «si»
  shun: { n: 'Shun', rol: 'Fontanero de Imabari', tag: 'Hace las cosas bien, pero en mal orden.', likes: ['ramune', 'brasa', 'cafe'], voice: 160, si: (S) => !!S.q.goteo || S.done.includes('goteo'),
    look: { id: 'shun', h: 1.03 },
    plan: [[7, 34.8, 108.2, 0.5], [12, -55.6, -80.6, -0.6], [17, 30.4, 109.4, 0.2], [22.5, null]], door: [37, 106] },
  aki: { n: 'Aki', rol: 'Alguien de antes', tag: 'Salió a por filtros de café un martes de marzo.', likes: ['cafe', 'te', 'lirio'], voice: 225, si: (S) => !!S.q.filtros,
    look: { id: 'aki', h: 0.96 },
    plan: [[5, 24.5, 139, 0.2], [17, -57.6, -81.4, 0.3]], door: [-62, -86] },
};

// Conversación cotidiana

export { GIFT, STAMPS, STAMP_NOTE, OMIKUJI, EMA } from './historia.js';
export const QUESTS = [...ENCARGOS, ...ASUNTOS], QMAP = Object.fromEntries(QUESTS.map((q) => [q.id, q])), CHAT = { ...CH, ...CHAT_AMOR }, FESTCHAT = { ...FC, ...FEST_AMOR };
