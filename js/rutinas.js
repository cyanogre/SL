// Qué hace cada cual, a qué hora y qué día. Cada entrada: [hora, sitio, gesto?].
// sitio: 'sala:rincón', un punto del exterior [x, z, giro] o null (en casa, con la puerta cerrada).
// d: 0 lunes … 6 domingo · ll: llueve · c: capítulo de la historia
export const CASA = { vera: [-17.6, 103.5], odile: [-31.2, 60.4], rox: [38, 68], clara: 'hotel', iris: [97.6, 86.7], sunny: [58.6, 130.75], bell: [66.5, 118.8], gus: [-98.4, 62.6], nell: [-52, 99.2], benny: [51.2, 117.6], lasalle: 'hotel', dorian: 'hotel', vivian: 'hotel', eddie: 'hotel', maud: [-36.7, 87.9], toby: 'hotel' };
const E = (o) => o.filter(Boolean), PI = Math.PI;
export const RUTINA = {
  vera: (d, ll, c) => E([[7.5, 'poli:mesa'], [9.5, d === 3 ? [-104, 77, 2.4] : d === 5 ? [138, 21, 1.4] : [17.6, 122.4, -2.4]], [12.3, 'benny:tab2'], [13.6, d === 1 || d === 4 ? [-19, 116, 0.4] : 'poli:mesa'], [16.3, ll ? 'poli:ventana' : [20.6, 166, PI / 2]], [18.4, 'poli:corcho'], [20, d === 0 || d === 2 || d === 4 ? 'bar:tab5' : [47.2, 112.6, 0.3]], [22.6, [47.2, 112.6, -0.6]], [24.4, null]]),
  odile: (d, ll) => E([[7.2, [-12.4, 62.6, 2.3], 'cava'], [10.8, [-21.6, 50.2, PI], null], [13.3, d === 2 ? 'benny:tab3' : [-15, 64.8, 0.5]], [15, 'capilla:organo'], [18.2, ll ? 'capilla:banco2' : [6, 57, 1.2]], [19.6, d === 5 || d === 4 ? 'bar:res4' : 'capilla:velas'], [22.4, [-18.2, 56, 2.9]], [25, null]]),
  rox: (d, ll) => E([[7, null], [11, 'bar:barra2', 'limpia'], [12.6, 'benny:tab1'], [14, d === 6 ? [19.2, 184, 0.1] : 'bar:barra2'], [16, ll ? 'bar:res1' : [-3.6, 108.6, 0.5]], [17.4, 'bar:barra'], (d === 2 || d === 3) && [20.4, 'bar:micro', 'canta'], (d === 2 || d === 3) && [22.4, 'bar:barra'], d === 4 && [21, 'bar:micro', 'canta'], d === 4 && [23, 'bar:barra'], [26.4, null]]),
  clara: (d, ll) => E([[6.6, 'hotel:recepcion'], d === 6 && [10, [-26.6, 103.2, -2]], [12.4, d === 6 ? 'capilla:banco1' : 'hotel:mesa2'], [13.4, ll ? 'hotel:ventana' : [8.6, 128, 1.2]], [14.6, 'hotel:recepcion'], [17.2, d === 2 ? [-86, 98, 2.6] : [33.4, 110.4, 0.3]], [18.4, 'hotel:recepcion'], [22.4, 'hotel:mesa1'], [23.4, null]]),
  // pasa consulta de nueve a once y por la tarde; lo demás son visitas a domicilio, comer fuera y un paseo antes de cenar
  iris: (d, ll) => E([[7.8, 'benny:tab4'], [8.8, 'clinica:mesa'], [11, ll ? 'hotel:mesa3' : [[-46, 101.6, 0.4], [61.4, 124.6, -1.2], [-100.8, 64.2, -2]][d % 3]], [12.8, d % 2 && !ll ? [67.4, 3.2, PI] : 'benny:res1'], [14.4, 'clinica:mesa'], [17.2, ll ? 'hotel:mesa2' : d === 1 || d === 5 ? [-55.4, -84.6, -2.4] : d === 2 ? [33.4, 110.4, 0.3] : d === 0 ? 'capilla:banco1' : [81, 108, 0.4]], [19.6, d === 3 || d === 6 ? 'bar:res4' : d === 0 ? 'bar:res3' : 'clinica:camaras'], [21.2, 'clinica:mesa'], [24, null]]),
  sunny: (d, ll) => E([[7, [60, 139.6, 0.6], 'trabaja'], [12.2, 'benny:tab3'], [13.2, d === 3 || d === 6 ? [-116.6, 69, -1] : [54.6, 160, PI / 2]], [16.6, [60, 139.6, -0.5], 'trabaja'], [19.2, d === 1 || d === 4 || d === 5 ? 'bar:tab3' : [58, 131.8, 2.8]], [22, null]]),
  bell: (d, ll) => E([[6.6, [61.4, 124.6, -1.2]], [7.6, [20.8, 183.4, 0.2]], [10.4, 'benny:tab1'], [11.4, [25.6, 136.6, 0.2]], [13, 'hotel:mesa3'], [14.6, [44, 135.6, 2.9]], [15.8, [20.8, 183.4, 0.2]], [18.6, 'bar:tab2'], [21.4, null]]),
  gus: (d, ll) => E([[4.8, [19.2, 186, 0], 'pesca'], [11.6, [47.4, 136.8, 3]], [13, [-102.4, 63.4, 1]], [15.6, d % 2 ? [66.6, -5.8, PI] : [-111.6, 95, -1.2], d % 2 ? 'pesca' : null], [18.8, d === 6 ? 'capilla:banco3' : 'bar:tab1'], [21.8, null]]),
  nell: (d, ll) => E([[5.8, 'hotel:ventanilla'], [9.4, [-48.9, 100.4, 0.5]], [11.4, 'hotel:ventanilla'], [15.4, d === 2 || d === 6 ? 'capilla:velas' : [10, 131.2, 0.3]], [17, 'hotel:ventanilla'], [20.8, 'hotel:mesa2'], [21.8, null]]),
  benny: (d, ll) => E([[7.6, 'benny:caja'], [12, 'benny:cafe'], [14, 'benny:caja'], [18.8, d === 5 ? [-22.4, -43.4, 2.6] : 'benny:radio'], [21.4, d === 5 ? [-22.4, -43.4, 2.6] : 'benny:tablon'], [23, null]]),
  lasalle: (d, ll, c) => (c >= 6 ? [[0, null]] : E([[8.4, 'hotel:sofa'], [11, ll ? 'hotel:sofa' : [32.6, 112.2, 0.2]], [13, 'hotel:mesa1'], [14.6, 'despacho:mesa'], [18, 'hotel:sofa'], [21.4, 'despacho:ventana'], [23.2, null]])),
  vivian: (d, ll, c) => E([[10.8, 'hotel:mesa1b'], [12, ll ? 'hotel:ventana' : d % 2 ? [10.6, 126.4, 2.4] : [37.4, 141.4, 0]], [13.3, c < 6 || d === 2 ? 'hotel:mesa1b' : 'benny:tab3'], [14.8, ll ? 'hotel:ventana' : d === 6 ? 'capilla:banco2' : [25.6, 128.2, -0.7]], [17, ll ? 'bar:res2' : [20.8, 162, PI / 2]], [19.2, 'bar:res2'], d === 5 && [21, 'bar:micro', 'canta'], d === 5 && [22.4, 'bar:res2'], c < 6 && d !== 5 && [21.5, 'despacho:puerta', 'canta'], [23.3, ll || c < 6 ? 'hotel:sofa' : [20.8, 173.4, PI / 2]], [25, null]]),
  dorian: (d, ll) => E([[8.6, 'hotel:mesa2'], [10.4, d % 2 ? [24.6, 136.4, -0.6] : [12, 118, 0.5]], [12.8, 'benny:tab4'], [14.4, d === 1 || d === 4 ? [58, -72.6, PI] : 'hotel:sofa'], [17.4, [30, 142.2, 0]], [19.4, 'bar:piano', 'toca'], [23, 'hotel:mesa2'], [24, null]]),
  // el taxi está siempre en la plaza; él, casi siempre al lado
  eddie: () => E([[7, 'hotel:centro'], [9.8, [32.6, 118.7, 0.15]], [13, 'benny:res2'], [14, [32.6, 118.7, 0.15]], [19.6, 'bar:tab4'], [22.8, null]]),
  // (el día de la llegada no abre: lo mira vecinos.js)
  maud: (d) => E([[9, [27.6, 130.88, 0]], [19, null]]),
  toby: (d, ll) => E([[8.4, ll ? 'hotel:ventana' : [16.2, 131.4, 0.6]], [11.8, null], [14.5, ll ? 'benny:radio' : [36.4, 133.6, -0.8]], [18.6, 'hotel:espera2'], [19.6, null]]),
};
// lo que se dice de alguien cuando se mira el cuaderno
export const DONDE = { 'poli:mesa': 'En la comisaría, con papeles', 'poli:corcho': 'En la comisaría, mirando el corcho', 'poli:ventana': 'En la comisaría', 'capilla:organo': 'En la capilla, al órgano', 'bar:barra': 'Detrás de la barra', 'bar:micro': 'Cantando en el Medianoche', 'bar:piano': 'Al piano del Medianoche', 'despacho:puerta': 'Con Victor, cantándole para que se duerma', 'hotel:recepcion': 'En la recepción del hotel', 'hotel:ventanilla': 'En la cocina del hotel', 'clinica:mesa': 'En la clínica', 'despacho:mesa': 'En su despacho, si se acuerda', 'benny:caja': 'En la tienda', 'hotel:centro': 'En el vestíbulo del hotel' };
export const SALA_EN = { hotel: 'En el hotel', bar: 'En el Medianoche', poli: 'En la comisaría', benny: 'En Benny’s', capilla: 'En la capilla', clinica: 'En la clínica', despacho: 'En el despacho de Victor', fonda: 'En La Curva, al otro lado de la isla', conserva: 'En la conservera, al norte' };

// La gente del Medianoche cuando no está en el Medianoche. Duermen en el hotel, menos Pilar, que tiene un cuarto en casa de Nell.
// 'banco:<id>:<lado>': sentado en un banco de la calle
export const CASA_PUB = { pilar: [-52, 99.2], noemi: 'hotel', tom: 'hotel', celia: 'hotel', mateo: 'hotel', aldo: 'hotel', hugo: 'hotel' };
export const RUTINA_PUB = {
  pilar: (d, ll) => E([[8.2, 'capilla:banco1'], [10, ll ? 'benny:centro' : [60.4, 110.4, 2.7]], [11.3, d % 2 ? 'fonda:tab2' : ll ? 'hotel:centro' : 'banco:b6,139.4:-1'], [13.4, null], [16.4, ll ? 'hotel:centro' : [-46, 101.6, 0.4]], [17.8, 'hotel:centro'], [19, null]]),
  noemi: (d, ll) => E([[7.4, [23.2, 136.9, 0.3]], [10.2, ll ? 'hotel:reloj' : [21.4, 158, -PI / 2]], [12.2, 'benny:centro'], [13.6, [23.2, 136.9, 0.3]], [17.4, ll ? 'hotel:reloj' : 'banco:b33,139.4:-1'], [19, 'hotel:reloj'], [21, null]]),
  tom: (d, ll) => E([[9.4, 'hotel:espera1'], [10.6, ll ? 'hotel:espera1' : [13.4, 112.6, 0.9]], [12, ll ? 'benny:entra1' : 'banco:roble:-1'], [14, null], [15.6, ll ? 'hotel:espera1' : [37.2, 138.2, 0.6]], [17.6, d % 2 ? 'hotel:espera1' : 'benny:entra1'], [19, null]]),
  celia: (d, ll) => E([[9.5, 'hotel:espera2'], [10.6, ll ? 'hotel:espera2' : [14.4, 113.1, -1.3]], [12, ll ? 'benny:entra2' : 'banco:roble:1'], [14, null], [15.6, ll ? 'hotel:espera2' : [38.3, 138.6, -0.9]], [17.6, d % 2 ? 'hotel:espera2' : 'benny:entra2'], [19, null]]),
  mateo: (d, ll) => E([[6.4, [19.2, 176, -PI / 2]], [9.4, d % 2 ? 'conserva:mesa' : ll ? 'benny:tab4' : [50.6, 141.4, 0.1]], [11.6, 'benny:entra1'], [12.6, ll ? 'hotel:espera1' : 'banco:b33,139.4:1'], [15.2, [21.6, 180.6, PI / 2]], [18.2, null]]),
  aldo: (d, ll) => E([[10.2, 'hotel:reloj'], [11.6, d % 2 ? 'hotel:centro' : 'fonda:mesa1'], [13.2, null], [14.8, 'hotel:mesa3'], [16.2, d === 6 || d === 2 ? 'capilla:banco3' : ll ? 'hotel:mesa3' : [3.8, 110.6, -2.8]], [18.3, null]]),
  hugo: (d, ll) => E([[9.2, [44.8, 139.4, 2.6]], [11.4, 'benny:entra2'], [12.8, ll ? 'benny:entra2' : [46.2, 111.8, 2.4]], [14.6, null], [16.6, ll ? 'hotel:centro' : [-3.9, 107.4, 0.7]], [18, null]]),
};
DONDE['hotel:reloj'] = 'En el hotel, mirando el reloj';
