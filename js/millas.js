// «Nine Miles»: el disco que Joseph Okafor grabó en el taller con sus dos hijas. Se oye entero en el banco de Sunny, y después en la gramola.
import * as audio from './audio.js';
export const URL_ = new URL('../musica/millas.mp3', import.meta.url).href, DURA = 157;
// [entra, sale, como se canta, lo que dice]
export const VERSOS = [
  [4.7, 12.5, 'The motor gave a cough and quit, a little past the fishing bin', 'El motor tosió y se paró, un poco más allá del criadero'],
  [12.5, 17.6, "The girls looked up. I tipped my hat: «Well, looks like we'll row home again»", 'Las niñas me miraron. Me toqué el sombrero: «Pues nada, otra vez a remo»'],
  [17.6, 24.8, 'I made a face like it was planned and said, «We got the whole night, girls»', 'Puse cara de haberlo pensado y dije: «Tenemos toda la noche, niñas»'],
  [27, 31.6, 'Nine miles. How far to home? Nine miles', 'Nueve millas. ¿Cuánto falta? Nueve millas'],
  [31.6, 37.6, 'Who forgot the sandwiches?', '¿Quién se ha dejado los bocadillos?'],
  [37.8, 43.3, '«You did», said June, «you packed the bag». «I packed the bag, you packed the oil»', '«Tú», dijo June, «la bolsa la hiciste tú». «La bolsa yo, y el aceite tú»'],
  [43.7, 49.4, 'Then both of them began to brag. The fish came up and laughed at us', 'Y venga a presumir las dos. Subieron los peces a reírse de nosotros'],
  [49.4, 52, 'So maybe that was just the old one', 'O a lo mejor sólo era el viejo'],
  [52, 57.4, 'Nine miles, nine miles', 'Nueve millas, nueve millas'],
  [57.7, 62.6, 'Row it easy, row it slow', 'Rema suave, rema sin prisa'],
  [63, 70, "Nine miles, nine miles, there's a kitchen light back home", 'Nueve millas, nueve millas, y en casa hay una luz en la cocina'],
  [71.2, 76.3, 'One mile down, the moon came out. Two miles down, we traded seats', 'A la primera milla salió la luna. A la segunda nos cambiamos de sitio'],
  [76.3, 81.9, 'Three miles down, I told a joke. Four miles down, they kicked their feet', 'A la tercera conté un chiste. A la cuarta pataleaban'],
  [81.9, 88, 'Five miles down, we sang it wrong. Six miles down, the girls sang loud', 'A la quinta la cantamos mal. A la sexta, a gritos'],
  [88, 99.4, 'How far to home? Nine miles', '¿Cuánto falta? Nueve millas'],
  [100.3, 105.8, 'Seven miles, the sandwiches came up, a little squashed, but good enough', 'A la séptima aparecieron los bocadillos, aplastados, pero se podían comer'],
  [105.8, 111.8, 'Eight miles, the shore was near, and I quit pretending it was tough', 'A la octava se veía la orilla y dejé de hacer como que me costaba'],
  [112.2, 118.4, 'Nine miles, the porch was there, that kitchen light was shining on', 'A la novena estaba el porche, y la luz de la cocina encendida'],
  [118.4, 124, 'Nine miles. Nine miles', 'Nueve millas. Nueve millas'],
  [124.2, 129.7, 'Row it easy, row it easy. Row it slow, row it slow', 'Rema suave, rema suave. Sin prisa, sin prisa'],
  [129.7, 136.4, "Nine miles, nine miles, there's a kitchen light back home", 'Nueve millas, nueve millas, y en casa hay una luz en la cocina'],
  [137, 143.3, 'We tied the boat and climbed the steps. The girls were yawning. I was, too', 'Amarramos la barca y subimos la escalera. Las niñas bostezaban. Yo también'],
  [143.7, 150, 'I looked at them and asked, «Now then, would you like a fried egg?»', 'Las miré y les dije: «A ver, ¿queréis un huevo frito?»'],
];
export async function millas(g) {
  if (g.auto) return; const m = g.musica, b = document.body.classList, c = b.contains('cine'); b.add('cine'); let L = null, K = null; g.musica = 'nada'; audio.calla(true);
  try { K = await audio.cancionLarga(URL_, DURA, 1.2); await new Promise((fin) => { const t0 = performance.now(), sale = () => { clearInterval(i); fin(); }; L = g.ui.canto(VERSOS, () => K.t(), () => K.para()); const i = setInterval(() => (K.acabo || K.t() > DURA - 3 || performance.now() - t0 > 170000) && sale(), 80); }); } finally { K?.para(); L?.quita(); if (!c) b.remove('cine'); audio.calla(false); g.musica = m; }
}
