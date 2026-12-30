// Contenido del juego: objetos, peces, vecinos y misiones.

export const ITEMS = {
  onigiri: { n: 'Onigiri', d: 'Bola de arroz con umeboshi. Recupera 50 de energía.', st: 50, p: 120, ic: ['onigiri'] },
  ramune: { n: 'Ramune', d: 'Refresco con canica. 30 de energía y piernas ligeras un rato.', st: 30, p: 100, boost: 40, ic: ['ramune'] },
  taiyaki: { n: 'Taiyaki', d: 'Pastel con forma de pez relleno de anko. 40 de energía.', st: 40, p: 140, ic: ['taiyaki'] },
  sandia: { n: 'Sandía', d: 'La cosecha de Hana, fría del pozo. 80 de energía.', st: 80, p: 300, ic: ['sandia'] },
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
  sombrero: { n: 'Sombrero de paja', d: 'El del espantapájaros de Hana. Ha viajado mucho.', key: 1, ic: ['sombrero'] },
  paquete: { n: 'Paquete de Nao', d: 'Envuelto en furoshiki. Mejor no agitarlo.', key: 1, ic: ['saco', '#7a5fb0'] },
  aceite: { n: 'Aceite de camelia', d: 'Para el mecanismo del faro.', key: 1, ic: ['botella', '#e0b13f'] },
  farolillo: { n: 'Farolillo de papel', d: 'Pintado a mano por un vecino.', key: 1, ic: ['farol'] },
  cuaderno: { n: 'Cuaderno de sellos', d: 'Nueve páginas para nueve lugares.', key: 1, ic: ['libro', '#3f6fa3'] },
  cana: { n: 'Caña de bambú', d: 'Cortada por Gen. Cruje, pero cumple.', key: 1, ic: ['cana', '#b98f4a'] },
  carbono: { n: 'Caña de carbono', d: 'Aguanta mejor los tirones y recoge más rápido.', p: 2800, key: 1, ic: ['cana', '#4a5a70'] },
  maestra: { n: 'Caña del maestro', d: 'La vieja caña de Gen. Casi pesca sola.', key: 1, ic: ['cana', '#c8452f'] },
  botas: { n: 'Botas de montaña', d: 'Cansan menos las cuestas.', key: 1, ic: ['bota'] },
  omamori: { n: 'Omamori de la pesca', d: 'Amuleto del santuario: pescas piezas más grandes.', key: 1, ic: ['omamori'] },
  furin: { n: 'Fūrin de cristal', d: 'Campanilla de viento pintada por Emi. Cuelga en el porche de casa.', key: 1, ic: ['furin'] },
  carta: { n: 'Mensaje en una botella', d: '«Si lees esto, saluda al mar de mi parte. — Verano de 1987»', key: 1, ic: ['botella', '#7fc4b8'] },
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

export const SHOP = ['onigiri', 'ramune', 'taiyaki', 'dango', 'arroz', 'cebo', 'te', 'carbono'];
export const RECIPES = [
  { out: 'onigiri', n: 2, in: { arroz: 1 } }, { out: 'brasa', n: 1, in: { '*pez': 1 } }, { out: 'sopa', n: 1, in: { seta: 1, arroz: 1 } }, { out: 'dango', n: 2, in: { arroz: 1, yomogi: 1 } },
];

// Vecinos. plan: [hora, x, z, rumbo?]; null = en casa.
export const NPCS = {
  sachi: { n: 'Abuela Sachi', rol: 'Tu abuela', tag: 'Cocina como quien abraza.', likes: ['te', 'lirio', 'kisu'], voice: 250,
    look: { sp: 'zorro', fur: '#e6e2e6', fur2: '#fffaf2', tip: '#fffaf2', paw: '#8a8090', eartip: '#8a8090', hair: '#f6f1ee', style: 'bun', top: '#7a6aa8', kimono: 1, obi: '#e6c980', apron: '#fbf7ee', old: 1, h: 0.88 },
    plan: [[6, -27, 102.6, 0], [10, 16, 119, 0.5], [13, -36.5, 101, 0.6], [18, -27, 102.6, 0], [21.5, null]], door: [-30, 102] },
  gen: { n: 'Gen', rol: 'Pescador', tag: 'Cincuenta años de mar y pocas palabras.', likes: ['taiyaki', 'saba', 'ramune'], voice: 120,
    look: { sp: 'nutria', fur: '#7a5a48', fur2: '#e3cdb0', hair: '#7a5a48', top: '#2f5f8a', bottom: '#46505e', hat: 'towel', beard: '#f1ebe2', boots: '#e0a63a', apron: '#e0a63a', old: 1, h: 0.99, wide: 1.08, belly: 0.02 },
    plan: [[5, 19.4, 180, 0.2], [12, 47, 135.4, 0.4], [15, 19.4, 180, 0.2], [19.5, 23, 106.4, 0.2], [22, null]], door: [61, 122] },
  nao: { n: 'Nao', rol: 'Tendera', tag: 'Sabe todo de todos y lo cuenta casi todo.', likes: ['dango', 'mikan', 'concha'], voice: 270,
    look: { sp: 'tanuki', fur: '#b08a62', fur2: '#f0dfc0', fur3: '#54403a', tip: '#54403a', paw: '#54403a', hair: '#7a5a44', style: 'bangs', top: '#e8b23f', bottom: '#4a5a78', apron: '#c8452f', eye: '#7a4a24', belly: 0.02, h: 0.98 },
    plan: [[7, 38, 106.2, 0], [19.5, 25.5, 106.6, -0.5], [22.5, null]], door: [38, 106] },
  mio: { n: 'Mio', rol: 'Exploradora de 9 años', tag: 'Tiene un mapa secreto y un gato aún más secreto.', likes: ['ramune', 'taiyaki', 'vidrio'], voice: 390,
    look: { sp: 'ardilla', fur: '#c96f3e', fur2: '#ffeeda', fur3: '#8a4228', tip: '#e0935c', hair: '#e0884e', style: 'tuft', top: '#fff3d6', bottom: '#d8503f', short: 1, cuff: '#f2a08a', sleeve: 1, strap: '#d8503f', eye: '#3a2a4a', h: 0.74, bag: '#4fa0a8' },
    plan: [[7.5, 11, 122, 0.4], [11, -132, 78, 1], [15, 4.5, 52, 0.8], [18, 51, 106.4, 0], [20.5, null]], door: [54, 105.5] },
  riku: { n: 'Riku', rol: 'Guía de senderos', tag: 'Se conoce cada piedra del Monte Tengu por su nombre.', likes: ['onigiri', 'seta', 'brasa'], voice: 170,
    look: { sp: 'lobo', fur: '#77808f', fur2: '#eef0ee', tip: '#eef0ee', hair: '#59616f', style: 'spiky', top: '#3f8f6a', bottom: '#8a6f4e', boots: '#6b4a37', pack: '#e0803a', eye: '#d08a2a', h: 1.06, scarf: '#e0803a' },
    plan: [[6, 14.4, 94.2, -0.4], [11, 58, -3.4, 2.8], [16, 14.4, 94.2, -0.4], [20, 19, 106.4, 0.6], [23, null]], door: [21, 106] },
  tadashi: { n: 'Tadashi', rol: 'Sacerdote del santuario', tag: 'Barre hojas y pensamientos.', likes: ['te', 'mikan', 'lirio'], voice: 140,
    look: { sp: 'buho', fur: '#9a7a5e', fur2: '#f3e3c8', paw: '#7a5e48', hair: '#9a7a5e', top: '#fdfdf8', bottom: '#4f7fa8', kimono: 1, obi: '#4f7fa8', hakama: 1, hat: 'eboshi', glasses: 1, eye: '#d8902a', h: 1.02 },
    plan: [[5.5, 12.5, 53, 0.3], [12, 16, 45, -0.8], [16, 12.5, 53, 0.3], [21, null]], door: [5.5, 42] },
  hana: { n: 'Hana', rol: 'Agricultora', tag: 'Habla con el arroz. El arroz le responde.', likes: ['cebo', 'sopa', 'funa'], voice: 230,
    look: { sp: 'ciervo', fur: '#c08a58', fur2: '#fff0d8', paw: '#5a4038', hair: '#a5703f', top: '#d9768f', bottom: '#4f6a9a', hat: 'straw', boots: '#4a7a4a', eye: '#4a2f24', h: 1, scarf: '#fbf7ee' },
    plan: [[5.5, 87.5, 56, -1.4], [11.5, 100, 49.8, 0], [14, 110.5, 71, 1.2], [17, 42, 107.4, -0.3], [19, 100, 49.8, 0], [21.5, null]], door: [102, 46] },
  isamu: { n: 'Isamu', rol: 'Farero', tag: 'Escribe poemas que no enseña a nadie.', likes: ['te', 'ika', 'concha'], voice: 110,
    look: { sp: 'oso', fur: '#6e5146', fur2: '#cfae8c', hair: '#6e5146', top: '#2c3e5c', bottom: '#38445a', hat: 'captain', beard: '#c9c6c8', coat: 1, belly: 0.035, eye: '#3a2a24', h: 1.1, wide: 1.06 },
    plan: [[8, 165.5, 7.5, -0.9], [13, 172, -1.5, 2.6], [18, 165.5, 7.5, -0.9], [25, null]], door: [160, 0] },
  chiyo: { n: 'Chiyo', rol: 'Dueña del onsen', tag: 'Ríe tan fuerte que espanta a las grullas.', likes: ['dango', 'yomogi', 'tai'], voice: 215,
    look: { sp: 'macaco', fur: '#b8a694', fur2: '#d9cbb8', face: '#ec8f80', hair: '#cabaa8', style: 'bun', top: '#b03f4f', kimono: 1, obi: '#f1d9a0', pin: '#e6c04a', paw: '#ec8f80', belly: 0.025, eye: '#7a4a20', h: 0.95, wide: 1.06 },
    plan: [[6.5, -63.5, -113.8, 0.4], [23, null]], door: [-68, -118] },
  emi: { n: 'Emi', rol: 'Pintora', tag: 'Vino un fin de semana, hace tres años.', likes: ['vidrio', 'lirio', 'mikan'], voice: 255,
    look: { sp: 'panda', fur: '#bf5a34', fur2: '#fff4e2', fur3: '#4e2c2e', paw: '#4e2c2e', tip: '#4e2c2e', hair: '#d97a4a', style: 'tuft', top: '#4fb0a8', bottom: '#f4ecd8', skirt: 1, long: 1, hat: 'beret', eye: '#3a6a5a', h: 0.98 },
    plan: [[7.5, -135.2, 62.9, 2.5], [16.5, 9, 141, 0], [20, 17, 106.6, 0.9], [22, null]], door: [21, 106] },
};

// Conversación cotidiana
export const CHAT = {
  sachi: {
    any: ['Tu madre corría por estas mismas escaleras. Se caía mucho más que tú.', '¿Has comido? No me contestes, ya sé la respuesta. Coge un mikan del árbol.', 'El verano dura lo que dura un farolillo encendido. Por eso no hay que tener prisa.', 'Si te cansas subiendo, siéntate. La montaña no se va a ninguna parte.'],
    morning: ['Buenos días, cielo. El arroz ya está hecho y el mar está planchado.'], night: ['Mira qué cielo. En la ciudad no os dejan tantas estrellas.'], rain: ['Lluvia de verano. Los peces del estanque se pondrán contentos.'],
    heart: ['Cuando tu abuelo faltó, dejé de colgar la campanilla del porche. Este año me apetece volver a oírla.', 'Guardo todas las cartas que me escribías en la escuela. Hay una que sólo dice «abuela, pez». La tengo enmarcada.', 'No sé qué harás cuando acabe el verano. Pero esta casa siempre va a tener la luz del porche encendida.'] },
  gen: {
    any: ['Hmm. Buen viento.', 'El pez no se pesca con la fuerza. Se pesca con la espera.', 'Si el hilo se pone rojo, afloja. Vale para la caña y para la vida.', 'En el cabo los hay grandes. Y tercos. Como yo.'],
    morning: ['A esta hora sale el besugo. Ve al cabo, no me mires a mí.'], night: ['De noche viene el calamar. Le gusta la luz del muelle.'], rain: ['Lluvia. Hoy el estanque está despierto.'],
    heart: ['Mi barco se llama «Haruko». Era mi mujer. Le daba miedo el mar y aun así venía conmigo.', 'Nunca tuve a quién enseñarle esto. ...Lo haces bien.', 'Cuando cuelgue la caña, el muelle será tuyo. No se lo digas a Nao o lo sabrá todo el pueblo.'] },
  nao: {
    any: ['¡Irasshai! Pasa, pasa. Lo que no tenga, me lo invento.', 'La caña de carbono vuela, ¿eh? Es la única que tengo desde 2009, pero vuela.', '¿Sabías que Isamu escribe poemas? Yo no te he dicho nada.', 'Compro todo lo que pesques. Hasta las botas. Tengo un proyecto.'],
    morning: ['¡Buenos días! El pan llegó con el ferry de las nueve, así que técnicamente todavía es futuro.'], night: ['En el shokudō el ramen de la noche sabe mejor. Es ciencia.'], rain: ['Día de lluvia, día de inventario. Ayúdame, por favor.'],
    heart: ['Estuve diez años en Osaka. Volví por el funeral de mi padre y encontré la tienda llena de notas suyas: «mañana abrir».', 'A veces me da miedo que la isla se quede vacía. Luego te veo pasar corriendo y se me pasa.', 'He puesto tu nombre en la libreta de fiado. Es un honor, aquí sólo entra la familia.'] },
  mio: {
    any: ['¡Alto! Contraseña. ...Vale, no me acuerdo yo tampoco.', 'En el estanque vive un kappa. Le dejé un pepino y al día siguiente NO estaba.', 'De mayor voy a ser gata. O astronauta. O las dos.', 'Si te tiras en cuesta abajo rodando llegas antes. Lo tengo comprobado.'],
    morning: ['¡Ya son las ocho y no ha pasado nada emocionante!'], night: ['Shhh. Estoy cazando luciérnagas pero sin cazarlas.'], rain: ['¡Los caracoles! ¡Es el día de los caracoles!'],
    heart: ['En el cole somos cuatro. Cuatro contando a Mochi, que no está matriculado.', 'Te he puesto en mi mapa secreto. Eres este garabato de aquí. El que sonríe.', 'Cuando te vayas en el ferry no voy a llorar. Voy a correr por el muelle hasta el final, que es distinto.'] },
  riku: {
    any: ['Por el sendero se cansa uno la mitad. Fuera de él, la montaña cobra peaje.', 'El amanecer desde la cima del Tengu te arregla el día. Y a veces el año.', 'Agua, onigiri y saber darse la vuelta: el equipo completo.', 'Cada sello del cuaderno te hará más resistente. No es magia, son las piernas.'],
    morning: ['¡Mañana perfecta para caminar! Todas lo son, pero esta más.'], night: ['De noche los cedros parecen gigantes dormidos. Camina suave.'], rain: ['Con lluvia la roca resbala, pero el bosque huele que da gusto.'],
    heart: ['Me perdí en la niebla con doce años. Me encontró Tadashi, siguiendo el sonido de mi silbato. Desde entonces cuido los senderos.', 'Tengo una oferta para trabajar en los Alpes. La carta lleva un mes en mi mochila.', 'He contestado a la carta. Les he dicho que ya tengo montaña.'] },
  tadashi: {
    any: ['Barrer hojas es infinito. Ahí está la gracia.', 'El tengu de la montaña no roba niños. Roba prisas.', 'Dos reverencias, dos palmadas, una reverencia. Y pensar en algo bonito.', 'Los Jizō cuidan de quien viaja. Agradecen la fruta; las hormigas también.'],
    morning: ['A esta hora el santuario respira. Escucha.'], night: ['Las linternas de piedra llevan trescientos veranos encendiéndose.'], rain: ['La lluvia barre mejor que yo.'],
    heart: ['Quería ser músico de jazz. Sigo tocando el saxo en el almacén. Los cuervos son un público difícil.', 'Hace doce años que no celebramos el festival de las linternas. Faltaban manos. O faltaba alguien que preguntara.', 'Un pueblo no son las casas. Son las personas que saben cómo tomas el té. A ti ya te lo sabemos.'] },
  hana: {
    any: ['¿Ves ese brote? Esta mañana era más bajo. Estoy orgullosísima.', 'Los girasoles miran al sol, yo miro al tiempo. Entre todos lo controlamos.', 'Si pisas el arroz, pídele perdón. Funciona.', 'Coge los mikan que quieras. El árbol se aburre si no.'],
    morning: ['¡Llevo tres horas levantada! ¿Tú qué excusa tienes?'], night: ['Escucha las ranas. Es la orquesta más barata de Japón.'], rain: ['¡Agua gratis! ¡Bendita sea!'],
    heart: ['Todos decían que estas terrazas estaban perdidas. Tardé cuatro años en que volviera a salir un grano.', 'Mi primera cosecha fue un cuenco. Uno. Me lo comí llorando y estaba buenísimo.', 'Este año habrá arroz de sobra. Un saco lleva tu nombre, no discutas.'] },
  isamu: {
    any: ['El mar escribe y borra todo el día. Yo sólo hago lo primero.', 'Cuento barcos. Hoy: el ferry, dos pesqueros y una gaviota con ambiciones.', 'La luz del faro alcanza veinte millas. La de una ventana, más.', 'En este cabo pican los grandes al caer la tarde.'],
    morning: ['Acabo de acostarme. O de levantarme. En los faros es difícil saberlo.'], night: ['Buena guardia hace quien no la hace solo.'], rain: ['Con este tiempo uno entiende para qué se inventaron los faros.'],
    heart: ['Fui marino mercante. Una noche sin faro casi no lo cuento. Por eso estoy aquí.', '«Ola que llegas / ¿a quién has visto antes / de verme a mí?» ...Es malo. No, no es malo. Gracias.', 'He escrito uno sobre ti. Te lo leeré cuando te marches, así tendrás que volver a pedírmelo.'] },
  chiyo: {
    any: ['¡Quítate los zapatos y las preocupaciones, por ese orden!', 'El agua está a cuarenta y dos grados. Ni uno más, ni una tontería menos.', 'Al atardecer se ve el mar desde la poza. No lo pongo en el folleto porque vendría gente.', '¿Agujetas? Baño. ¿Mal de amores? Baño. ¿Hambre? ...Bueno, eso no.'],
    morning: ['¡El baño de la mañana es para valientes y para abuelas!'], night: ['Baño nocturno con estrellas. De nada.'], rain: ['Lluvia fría, agua caliente. El paraíso, vamos.'],
    heart: ['Este onsen lo abrió mi bisabuela con una pala y muy mal carácter. Heredé las dos cosas.', 'Me río fuerte porque aquí arriba el silencio, si le dejas, se instala.', 'Tienes toalla propia en la entrada. Bordada. No me hagas decir nada más o me emociono.'] },
  emi: {
    any: ['Este azul no existe en ningún tubo. Lo tengo comprobado.', 'No te muevas... Perfecto. Ya puedes. Eras un punto precioso.', 'El vidrio marino es basura con paciencia. Me identifico.', 'A las cinco y media la luz del puerto se vuelve miel. Voy siempre.'],
    morning: ['Por la mañana todo tiene el borde limpio.'], night: ['De noche pinto de memoria. Salen barcos que no estaban.'], rain: ['La lluvia es acuarela haciendo su propio trabajo.'],
    heart: ['Vine a pintar un cuadro para una exposición. Nunca lo entregué. Creo que aún lo estoy mirando.', 'Antes firmaba en grande. Aquí empecé a firmar pequeñito, detrás de una ola.', 'El cuadro ya está acabado. Es el muelle, y al fondo hay alguien pescando. Adivina quién.'] },
};
export const GIFT = { love: ['¡Es justo lo que más me gusta! ¿Cómo lo sabías?', '¿Para mí? Voy a guardarlo donde pueda verlo todos los días.'], ok: ['Qué detalle. Muchas gracias.', 'Vaya, gracias. No tenías por qué.'], done: ['Ya me has regalado algo hoy. ¡Me vas a malacostumbrar!'] };

export const QUESTS = [
  { id: 'llegada', n: 'Un verano en la isla', main: 1, giver: 'sachi', auto: 1, d: 'Acabas de bajar del ferry. La abuela te espera en el puerto.', money: 500, give: { onigiri: 2 }, steps: [
    { t: 'Habla con la abuela Sachi en el puerto', talk: 'sachi', say: ['¡Ahí estás! Déjame verte... Has crecido una puerta entera.', 'Te doy la bienvenida a Shiokaze-jima. Aquí el reloj va por libre, así que guarda el tuyo.', 'Esta noche quiero hacerte aji frito, pero la nevera está vacía y mis rodillas también.', 'Ve a ver a Gen, al final del muelle. Dile que vas de mi parte y te prestará una caña.'], give: { onigiri: 1 } },
    { t: 'Busca a Gen al final del muelle', talk: 'gen', say: ['Hmm. Así que tú eres la sangre de Sachi.', 'Toma. Bambú de la isla. La corté yo.', 'Ponte mirando al agua y lanza. Cuando el corcho se hunda, tira. Ni antes, ni después.', 'Luego mantén para recoger. Si el hilo se pone rojo, suelta un poco. Ya está. Eso es pescar.'], give: { cana: 1, cebo: 5 } },
    { t: 'Pesca un jurel (aji) en el puerto', do: 'fish:aji', hint: 'gen' },
    { t: 'Llévale el jurel a la abuela', talk: 'sachi', need: { aji: 1 }, say: ['¡Un aji! ¡Y con tus propias manos! Gen no me va a dejar en paz con esto.', 'Tu habitación está lista: es la casa de tejado gris al oeste del puerto. Duerme cuando quieras, sal cuando quieras.', 'Y habla con la gente. La isla es pequeña, pero cada vecino es un país entero.'] } ] },
  { id: 'sellos', n: 'El cuaderno de sellos', giver: 'riku', req: 'llegada', d: 'Riku mantiene los senderos de la isla. Cada lugar tiene su sello.', give: { botas: 1 }, ask: ['¿Eres quien vino en el ferry? Soy Riku, cuido los senderos.', 'Hay nueve puestos con sello repartidos por la isla. Caminar, llegar, sellar. Así de simple y así de bueno.', '¿Quieres un cuaderno?'], yes: '¡Dame uno!', steps: [
    { t: 'Consigue 3 sellos en los puestos de los senderos', do: 'stamp', n: 3, startGive: { cuaderno: 1 }, startSay: ['Toma. El primero lo tienes subiendo la escalinata, en el santuario. Sigue los postes de madera.'], count: 'stamps', mark: ['santuario', 'bambu', 'estanque', 'playa'] },
    { t: 'Enséñale el cuaderno a Riku', talk: 'riku', say: ['¡Tres sellos! Y ese barro en las zapatillas es de sendero bueno, lo reconozco.', 'Toma, mis botas de repuesto. Las cuestas te pesarán bastante menos.', 'Si algún día completas los nueve, ven a contármelo. Sólo lo ha hecho una persona, y soy yo.'] } ] },
  { id: 'cima', n: 'Nueve sellos', giver: 'riku', req: 'sellos', d: 'Nadie salvo Riku ha completado el cuaderno.', money: 1500, ask: ['Te brillan los ojos. Eso es que quieres los nueve.', 'El último, el de la cima del Tengu, sube al amanecer si puedes. Te doy mi palabra de que compensa.'], yes: 'Voy a por los nueve', steps: [
    { t: 'Completa los 9 sellos de la isla', do: 'stamp', n: 9, count: 'stamps', mark: ['cima', 'onsen', 'grullas', 'viento', 'faro', 'playa', 'bambu', 'estanque', 'santuario'] },
    { t: 'Cuéntaselo a Riku', talk: 'riku', say: ['Nueve. ...Déjame verlo otra vez. Nueve.', '¿Sabes? Cuando terminé el mío no tenía a quién enseñárselo. Esto es mejor.', 'Ahora somos dos. Habrá que fundar un club.'] } ] },
  { id: 'mochi', n: 'Se busca: Mochi', giver: 'mio', req: 'llegada', d: 'El gato blanco de Mio lleva desde ayer sin aparecer.', give: { vidrio: 2, ramune: 2 }, ask: ['¡EMERGENCIA! ¡Mochi ha desaparecido! Es blanco, redondo y no obedece.', 'Le gustan los sitios verdes con sombra a rayas. Y las sardinas. Sobre todo las sardinas.', '¿Me ayudas a buscarlo?'], yes: '¡A la orden!', steps: [
    { t: 'Busca a Mochi donde la sombra tiene rayas', do: 'mochi:1', mark: ['bambu'], done: ['~Mochi te mira desde el bambú. Da un paso atrás. Huele tu mochila con enorme decepción.', '~Quizá con una sardina (iwashi)...'] },
    { t: 'Consigue una sardina y dásela a Mochi', do: 'mochi:2', mark: ['bambu'], done: ['~Mochi se come la sardina en dos bocados y se te sube a los pies. Ya sois amigos.'] },
    { t: 'Dile a Mio que Mochi está bien', talk: 'mio', say: ['¡¡MOCHI!! ¡Está gordísimo! ¡Es él!', 'Dice que se fue de aventura y que tú eres su persona de reserva. Es un puesto importante.', 'Toma mis tesoros. ¡Son del fondo del mar!'] } ] },
  { id: 'reparto', n: 'Reparto a pie', giver: 'nao', req: 'llegada', d: 'La furgoneta de Nao no arranca y hay tres paquetes que entregar.', money: 900, give: { taiyaki: 2 }, ask: ['¡Qué bien que apareces! La furgoneta ha decidido jubilarse.', 'Tengo tres paquetes: Hana en la granja, Isamu en el faro y Chiyo en el onsen, detrás de la montaña.', 'Pago en yenes y en taiyaki. ¿Te atreves?'], yes: 'Trato hecho', steps: [
    { t: 'Entrega los paquetes de Nao', all: { hana: ['¿De Nao? ¡Las semillas de daikon! Llegan justo a tiempo.', 'Has venido andando con esto. Anda, siéntate un rato a mirar crecer el arroz.'], isamu: ['Tinta. Y papel. ...Nao no te habrá contado para qué, ¿verdad?', 'Ya. Claro que te lo ha contado.'], chiyo: ['¡JA! ¡Las toallas nuevas! ¡Y a pie por la montaña! ¡Tú tienes sangre de la isla!', 'Pásate otro día y hablamos de meterte en remojo.'] }, item: 'paquete', startGive: { paquete: 3 }, startSay: ['¡Eres un sol! Los postes de los caminos te guían. No corras cuesta arriba, que luego me siento culpable.'] },
    { t: 'Vuelve con Nao', talk: 'nao', say: ['¿Los tres? ¿Hoy? La furgoneta tardaba más.', 'Toma tu paga. Y a partir de ahora te compro el pescado un poco más caro, pero guárdame el secreto.'] } ] },
  { id: 'jizo', n: 'Cinco Jizō', giver: 'tadashi', req: 'llegada', d: 'Los pequeños guardianes de piedra de los senderos esperan su ofrenda.', give: { omamori: 1 }, ask: ['Los Jizō de los senderos protegen a quien camina. Yo les llevaba fruta cada verano.', 'Este año, la espalda me ha pedido silencio y reposo.', '¿Les llevarías tú una mandarina a cada uno?'], yes: 'Será un honor', steps: [
    { t: 'Ofrece un mikan a los 5 Jizō de los senderos', do: 'jizo', n: 5, startGive: { mikan: 5 }, startSay: ['Son cinco, con gorrito rojo. Hay uno cerca de cada cruce de caminos, siempre a un lado.'] },
    { t: 'Vuelve con Tadashi', talk: 'tadashi', say: ['He notado el aire más ligero. O has terminado, o ha cambiado el viento. Las dos cosas son buenas.', 'Toma este omamori. Es para la pesca: aquí los dioses también son prácticos.'] } ] },
  { id: 'sombrero', n: 'El espantapájaros coqueto', giver: 'hana', req: 'llegada', d: 'El viento del este se llevó el sombrero del espantapájaros.', money: 400, give: { sandia: 2 }, ask: ['Los cuervos se ríen de mi espantapájaros. Se ríen, te lo juro.', 'El viento del este le voló el sombrero anteayer, hacia el otro lado de la isla.', 'Si hay un sitio donde acaba todo lo que vuela, es la Roca del Viento. ¿Te asomas?'], yes: 'Voy a mirar', steps: [
    { t: 'Busca el sombrero en la Roca del Viento', do: 'hat', mark: ['viento'], done: ['~El sombrero está enganchado entre las rocas, intacto. Parece que ha disfrutado del viaje.'] },
    { t: 'Ponle el sombrero al espantapájaros', do: 'scarecrow', at: [70, 55], done: ['~Le queda perfecto. Un cuervo te mira, asiente despacio y se marcha.'] },
    { t: 'Cuéntaselo a Hana', talk: 'hana', say: ['¡Míralo, qué porte! ¡Si hasta parece que se ha enderezado!', 'Ni un cuervo. ¡Ni uno! Toma, dos sandías del pozo. Se comen escupiendo las pepitas, es la norma.'] } ] },
  { id: 'faro', n: 'La luz que falta', giver: 'isamu', req: 'reparto', d: 'El faro de Misaki lleva semanas apagado.', money: 1200, give: { te: 1 }, ask: ['El faro lleva tres semanas a oscuras. El mecanismo está seco y yo, medio cojo.', 'Hace falta aceite de camelia del bueno. Chiyo lo prensa ella misma, arriba en el onsen.', '¿Me echarías una mano?'], yes: 'Claro que sí', steps: [
    { t: 'Pídele aceite de camelia a Chiyo', talk: 'chiyo', say: ['¿Aceite para Isamu? ¡Ese hombre! ¡Podía haber llamado! Ah, no, que no tiene teléfono.', 'Toma, de la última prensada. Y dile que baje a bañarse, que los poemas también se oxidan.'], give: { aceite: 1 } },
    { t: 'De noche (desde las 19:00), enciende el faro', do: 'lever', at: [167, 4.3], done: ['~Viertes el aceite. La manivela protesta, gira, protesta menos...', '~...y arriba, muy despacio, la luz vuelve a barrer el mar.'] },
    { t: 'Habla con Isamu', talk: 'isamu', say: ['...', '¿Has visto? Ahí fuera, muy lejos, un barco ha hecho sonar la bocina. Eso era para ti.', 'Gracias. Esta noche escribiré uno bueno.'] } ] },
  { id: 'hierbas', n: 'Agua de hierbas', giver: 'chiyo', req: 'reparto', d: 'El baño de yomogi de Chiyo cura hasta el mal humor. Falta el yomogi.', give: { dango: 3 }, ask: ['¡Tú! ¡Piernas jóvenes! Justo lo que necesito.', 'Quiero preparar el baño de yomogi de mi bisabuela. Crece en el camino del norte y por la Roca del Viento.', 'Tráeme cinco manojos y tendrás baño gratis de por vida. De la mía, que pienso durar.'], yes: '¡Hecho!', steps: [
    { t: 'Recoge 5 manojos de yomogi en los senderos del norte', have: { yomogi: 5 }, mark: ['grullas', 'viento'] },
    { t: 'Llévaselos a Chiyo', talk: 'chiyo', need: { yomogi: 5 }, say: ['¡Mmm! ¡Huele! ¡Huele! ¡Esto resucita muertos y suegras!', 'Venga, al agua cuando quieras. Un baño aquí y subes la montaña a la pata coja.'] } ] },
  { id: 'colores', n: 'Colores del mar', giver: 'emi', req: 'llegada', d: 'Emi quiere hacer algo con el vidrio que devuelve el mar.', give: { furin: 1 }, ask: ['¿Tienes buena vista? Yo sólo veo colores, los objetos se me escapan.', 'Las olas dejan vidrio marino en la arena de Shirahama. Necesito seis trocitos.', 'Es para una cosa que todavía no sé qué es. ¿Me los buscas?'], yes: 'Me encanta el plan', steps: [
    { t: 'Recoge 6 vidrios marinos en la playa Shirahama', have: { vidrio: 6 }, mark: ['playa'] },
    { t: 'Llévaselos a Emi', talk: 'emi', need: { vidrio: 6 }, say: ['Verde botella, azul medicina, blanco luna... Ya sé lo que es. Siempre lo ha sido.', 'Un fūrin. Una campanilla de viento. Cuélgala en el porche de Sachi: tu abuela sabrá por qué.', '~A partir de ahora, el porche de casa suena cuando sopla la brisa.'] } ] },
  { id: 'nushi', n: 'El Señor del Estanque', giver: 'gen', req: 'mochi', reqFish: 6, d: 'Gen lleva cuarenta años tras un pez que quizá no exista.', give: { maestra: 1 }, ask: ['Seis especies ya. No está mal.', 'Hay uno que no he sacado en cuarenta años. Vive en el estanque. Dorado. Grande como una puerta.', 'Sólo asoma al alba, al anochecer o con lluvia. ...Inténtalo tú. A mí ya me conoce.'], yes: 'Lo intentaré', steps: [
    { t: 'Pesca al Nushi en el estanque (alba, anochecer o lluvia)', do: 'fish:nushi', mark: ['estanque'], done: ['~El Señor del Estanque te mira un momento larguísimo. Luego, con toda dignidad, se deja devolver al agua.'] },
    { t: 'Cuéntaselo a Gen', talk: 'gen', say: ['...¿Dorado? ¿Con la mancha en el lomo?', 'Ja. Jajaja. Cuarenta años. Y lo has soltado. Bien hecho.', 'Toma. Mi caña. La buena. No, no discutas. Los peces y las cañas eligen.'] } ] },
  { id: 'linternas', n: 'La noche de las linternas', main: 1, giver: 'tadashi', req: 'llegada', reqDone: 6, d: 'Hace doce años que la isla no celebra su festival de verano.', ask: ['Tengo algo que contarte. Han venido todos a verme. Uno a uno, como sin querer.', 'Hana, Isamu, Chiyo, hasta Gen. Todos con la misma pregunta: «¿Y si este año sí?»', 'Hace doce años que no encendemos las linternas. Creo que eran manos lo que faltaba. ¿Prestas las tuyas?'], yes: 'Encendámoslas', steps: [
    { t: 'Recoge los farolillos de los vecinos', all: { gen: ['Lo guardaba en el barco. Haruko pintó las olas. ...Cuélgalo alto.'], mio: ['¡He dibujado a Mochi! ¡Y a ti! ¡Y a Mochi otra vez!'], hana: ['Lleva una espiga pintada. Y un grano pegado de verdad, para que dé suerte.'], emi: ['Es del azul que no existe en ningún tubo. Al final lo encontré.'], chiyo: ['¡Aguanta vapor, lluvia y sake! ¡Lo tengo comprobado!'] }, gives: 'farolillo' },
    { t: 'Cuelga los 5 farolillos en la plaza del puerto', do: 'hook', n: 5, at: [20, 124] },
    { t: 'Ve a la plaza del puerto al anochecer (19:00)', do: 'festival', at: [24, 124], hint: 'Puedes sentarte en un banco para que pase el tiempo.' } ] },
];
export const QMAP = Object.fromEntries(QUESTS.map((q) => [q.id, q]));
export const STAMPS = ['santuario', 'playa', 'bambu', 'estanque', 'faro', 'onsen', 'grullas', 'viento', 'cima'];
export const STAMP_NOTE = { santuario: 'Huele a cedro y a incienso.', playa: 'La arena canta si arrastras los pies.', bambu: 'El viento aquí habla en voz baja.', estanque: 'Nadie ha visto al kappa. Nadie ha dicho que no esté.', faro: 'Donde la isla se acaba y empieza lo demás.', onsen: 'Vapor, risas y cuarenta y dos grados.', grullas: 'En invierno vuelven. Siempre vuelven.', viento: 'Todo lo que vuela acaba aquí.', cima: 'Desde arriba la isla cabe en una mano.' };
export const OMIKUJI = [['大吉', 'Gran fortuna', 'Hoy el mar está de tu parte.', 1.6], ['吉', 'Buena fortuna', 'Un encuentro sencillo te alegrará el día.', 1.3], ['小吉', 'Pequeña fortuna', 'Camina despacio: lo bueno está al borde del sendero.', 1.15], ['末吉', 'Fortuna futura', 'Lo que siembres hoy brotará cuando no mires.', 1.05], ['凶', 'Mala fortuna', 'Ata el papel al árbol y ríete. El día sólo puede mejorar.', 1]];
export const EMA = ['«Que el arroz crezca. Que Nao no suba el precio del pan.» — H.', '«Quiero que Mochi aprenda a hablar.» — Mio (9)', '«Que alguien lea esto dentro de muchos años y sonría.»', '«Salud para Sachi. No le digáis que lo he escrito yo.» — G.', '«Encontrar el azul.» — E.', '«Que el ferry traiga a alguien este verano.»'];
export const KANJI = [...new Set(Object.values(OMIKUJI).map((o) => o[0]).join(''))].join('');
