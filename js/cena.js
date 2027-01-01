// «Have You Eaten?»: así se conoce a Rox. El bar lleno, ella con el vestido de actuar, y la canción entera.
import * as audio from './audio.js';
import { clamp, damp } from './util.js';

const PI = Math.PI, URL_ = new URL('../musica/cena.mp3', import.meta.url).href, DURA = 258.8;
export { DURA };
// [entra, sale, como se canta, lo que dice]
export const VERSOS = [
  [8.83, 13.37, "Rain kept time on the hallway glass", "La lluvia llevaba el compás en el cristal"],
  [13.73, 17.07, "You knocked twice, then waited there", "Llamaste dos veces y te quedaste esperando"],
  [17.09, 20.85, "Wrong door, you said, with your coat pulled close", "«Me he equivocado de puerta», y te cerraste el abrigo"],
  [20.87, 25.05, "Water running down your hair", "Te chorreaba el agua por el pelo"],
  [25.09, 28.51, "I pointed north, past the bakery sign", "Te señalé el norte, pasada la panadería"],
  [28.53, 32.75, "Then left where the old bridge bends", "y a la izquierda, donde tuerce el puente viejo"],
  [33.03, 36.89, "You thanked me softly, and walked back out", "Me diste las gracias bajito y volviste a salir"],
  [36.91, 40.85, "Into the weather again", "otra vez a la intemperie"],
  [41.19, 45.53, "Every night, the same wet shoes", "Cada noche los mismos zapatos mojados"],
  [45.81, 48.51, "Every night, that tired face", "Cada noche esa cara de cansancio"],
  [48.53, 52.67, "I gave you the road back home", "Yo te daba el camino de tu casa"],
  [52.69, 55.93, "You kept returning to this place", "y tú volvías siempre a este sitio"],
  [55.95, 61.03, "I know the street, I know the hour", "Me sé la calle, me sé la hora"],
  [61.11, 64.55, "I know the sound your knuckles make", "Me sé cómo suenan tus nudillos"],
  [64.57, 69.95, "Still I told you which way to go", "Y aun así te decía por dónde"],
  [69.97, 76.29, "Still you came back through the rain", "Y aun así volvías bajo la lluvia"],
  [82.81, 86.47, "You said your rooms were hard to sleep in", "Decías que en tu cuarto no había quien durmiera"],
  [86.49, 90.59, "The pipes complained, the walls were thin", "que se quejaban las tuberías, que se oía todo"],
  [91.29, 94.23, "I said the river road was shorter", "Te dije que por el río se tardaba menos"],
  [94.25, 98.17, "And watched you turn into the wind", "y te vi echar a andar contra el viento"],
  [99.21, 103.07, "You were not lost, not really, were you", "Tú perdido no estabas, ¿a que no?"],
  [103.09, 106.73, "I had my reasons not to ask", "Yo tenía mis motivos para no preguntar"],
  [106.75, 110.01, "A cup stayed warm beside the window", "Una taza seguía caliente junto a la ventana"],
  [110.03, 114.73, "While rain went on against the glass", "mientras llovía contra el cristal"],
  [115.45, 119.67, "Every night, the same wet shoes", "Cada noche los mismos zapatos mojados"],
  [119.93, 123.83, "Every night, that tired face", "Cada noche esa cara de cansancio"],
  [123.95, 126.63, "I gave you the road back home", "Yo te daba el camino de tu casa"],
  [126.65, 130.65, "You kept returning to this place", "y tú volvías siempre a este sitio"],
  [131.53, 134.57, "I know the street, I know the hour", "Me sé la calle, me sé la hora"],
  [134.59, 139.95, "I know the sound your knuckles make", "Me sé cómo suenan tus nudillos"],
  [140.69, 143.53, "Still I told you which way to go", "Y aun así te decía por dónde"],
  [143.55, 150.09, "Still you came back through the rain", "Y aun así volvías bajo la lluvia"],
  [157.41, 160.65, "Then one night the rain came harder", "Hasta que una noche llovió más fuerte"],
  [160.67, 165.39, "And your hand fell short of the door", "y tu mano no llegó a la puerta"],
  [166.07, 168.23, "I opened up before you knocked", "Te abrí antes de que llamaras"],
  [168.25, 172.83, "You looked more lost than ever before", "Nunca te había visto tan perdido"],
  [173.95, 177.75, "I could have named the road again", "Podía haberte repetido el camino"],
  [178.47, 181.07, "Could have sent you on your way", "Podía haberte mandado a casa"],
  [181.09, 184.67, "But your hands were cold, your eyes were worn", "Pero tenías las manos frías y los ojos gastados"],
  [184.69, 190.03, "And I had nothing left to say", "y a mí ya no me quedaba qué decir"],
  [191.01, 193.57, "Every night, the same wet shoes", "Cada noche los mismos zapatos mojados"],
  [193.59, 198.59, "Every night, that tired face", "Cada noche esa cara de cansancio"],
  [198.99, 201.63, "I know the street, I know the hour", "Me sé la calle, me sé la hora"],
  [201.65, 205.53, "I know you came here for a place", "Sé que venías buscando un sitio"],
  [207.23, 210.01, "I should admit, you had a point", "Tengo que reconocer que algo de razón llevabas"],
  [210.03, 215.69, "My directions never changed", "Las señas que te daba eran siempre las mismas"],
  [215.71, 218.79, "I opened wide, and asked you gently", "Abrí del todo y te pregunté despacio:"],
  [218.81, 222.63, "“Have you eaten?”", "«¿Has cenado?»"],
  [224.89, 229.67, "You looked at me, then set your coat down", "Me miraste y dejaste el abrigo"],
  [229.69, 235.91, "The rain kept talking at the door", "La lluvia siguió hablando en la puerta"],
  [235.93, 240.75, "I put another cup beside you", "Te puse otra taza al lado"],
  [241.72, 247.05, "You didn't ask the way anymore", "Y no volviste a preguntar por dónde se iba"],
];
// bocas: segundo en que empieza cada una y cuál es (sacadas de los tiempos de cada palabra)
const BOCA = [[0,0],[9.01,5],[9.8,1],[9.93,5],[10.06,0],[10.18,1],[10.31,2],[10.44,0],[10.72,1],[10.85,6],[10.98,1],[11.11,5],[11.2,1],[11.29,6],[11.42,0],[11.52,5],[11.62,1],[11.75,2],[11.88,0],[12.42,1],[12.68,0],[13.91,4],[14.0,1],[14.03,6],[14.16,1],[14.29,3],[14.42,0],[14.66,1],[14.79,5],[14.92,0],[15.04,1],[15.17,2],[15.29,3],[15.3,0],[15.4,1],[15.41,5],[15.66,0],[16.3,1],[16.56,0],[17.27,6],[17.94,1],[18.07,6],[18.2,0],[18.3,1],[18.43,4],[18.52,1],[18.56,0],[18.65,5],[18.78,0],[18.94,1],[19.07,3],[19.16,1],[19.2,0],[19.27,6],[19.36,1],[19.4,0],[19.49,6],[19.62,0],[19.72,1],[19.85,4],[19.98,0],[20.05,5],[20.12,1],[20.25,6],[20.38,0],[20.92,1],[21.05,2],[21.18,0],[21.57,5],[21.96,1],[22.09,4],[22.26,3],[22.3,1],[22.43,2],[22.56,0],[22.68,1],[22.81,6],[22.94,0],[23.04,1],[23.17,5],[23.3,0],[24.1,1],[24.36,0],[25.27,2],[25.94,1],[26.07,6],[26.15,3],[26.18,1],[26.23,5],[26.31,6],[26.44,0],[26.74,1],[26.87,2],[27.0,0],[27.16,1],[27.29,5],[27.48,1],[27.61,5],[27.74,0],[27.8,3],[27.86,1],[27.99,2],[28.12,0],[28.58,1],[28.71,5],[28.84,0],[29.14,1],[29.27,5],[29.4,0],[29.54,1],[29.67,5],[29.86,1],[29.99,5],[30.08,1],[30.12,0],[30.19,6],[30.32,0],[30.46,1],[30.59,3],[30.72,0],[30.86,1],[30.99,5],[31.12,0],[31.8,1],[32.06,0],[33.21,4],[33.88,1],[34.01,2],[34.1,1],[34.12,5],[34.14,0],[34.23,3],[34.38,1],[34.51,6],[34.64,0],[35.0,1],[35.13,2],[35.26,0],[35.64,1],[35.77,2],[35.86,1],[35.88,5],[35.9,0],[35.99,2],[36.12,0],[36.22,1],[36.35,2],[36.48,0],[36.96,1],[37.09,3],[37.22,0],[37.6,6],[37.98,1],[38.11,5],[38.24,0],[38.38,1],[38.51,5],[38.64,0],[38.74,1],[38.87,5],[39.0,0],[39.9,1],[40.16,0],[41.37,5],[42.04,1],[42.17,2],[42.3,0],[42.44,1],[42.57,5],[42.74,1],[42.87,5],[43.0,0],[43.28,1],[43.41,5],[43.54,0],[43.6,1],[43.73,4],[43.86,0],[44.58,1],[44.84,0],[45.99,5],[46.54,1],[46.67,2],[46.8,0],[46.88,1],[47.01,2],[47.14,1],[47.27,2],[47.4,0],[47.62,1],[47.75,5],[47.88,0],[48.58,1],[48.71,2],[48.84,0],[50.54,1],[50.67,5],[50.78,1],[50.8,0],[50.91,4],[51.04,1],[51.17,5],[51.26,1],[51.35,6],[51.52,1],[51.65,2],[51.78,0],[51.94,1],[52.07,6],[52.2,0],[52.74,1],[52.87,4],[53.0,0],[53.26,1],[53.39,5],[53.58,1],[53.71,3],[53.84,0],[53.95,5],[54.19,3],[54.3,1],[54.43,4],[54.56,0],[54.82,1],[54.95,3],[55.1,1],[55.23,5],[55.36,0],[56.0,1],[56.13,2],[56.26,0],[58.02,1],[58.15,6],[58.24,1],[58.31,5],[58.42,1],[58.44,0],[58.55,3],[58.68,0],[58.78,1],[59.04,0],[59.21,2],[59.21,6],[59.3,1],[59.37,5],[59.52,1],[59.65,2],[59.78,0],[59.93,5],[60.08,1],[60.34,0],[61.29,2],[61.84,1],[61.97,6],[62.08,1],[62.1,0],[62.21,5],[62.34,1],[62.47,2],[62.6,0],[62.8,1],[62.93,6],[63.1,1],[63.23,4],[63.36,0],[63.51,5],[63.66,1],[63.79,5],[63.92,0],[64.62,1],[64.75,3],[64.88,0],[66.88,1],[67.01,2],[67.14,1],[67.27,6],[67.44,1],[67.57,4],[67.74,1],[67.87,3],[68.02,1],[68.15,5],[68.28,0],[68.38,1],[68.51,4],[68.64,1],[68.77,6],[68.9,0],[69.26,1],[69.52,0],[70.15,3],[70.74,1],[70.87,4],[71.0,0],[71.08,1],[71.21,5],[71.34,0],[71.52,1],[71.65,2],[71.78,0],[72.34,1],[72.47,4],[72.6,0],[73.46,1],[73.59,5],[73.76,1],[73.89,5],[74.02,0],[75.34,1],[75.6,0],[82.99,4],[83.58,1],[83.71,5],[83.84,0],[83.9,1],[84.03,6],[84.12,1],[84.16,0],[84.25,4],[84.38,0],[84.46,1],[84.59,5],[84.72,1],[84.85,2],[85.0,1],[85.13,4],[85.28,1],[85.41,3],[85.54,0],[85.74,1],[85.87,3],[86.0,0],[86.54,1],[86.67,5],[86.8,0],[87.12,1],[87.25,2],[87.42,1],[87.55,6],[87.68,0],[87.85,5],[88.02,1],[88.15,5],[88.28,0],[88.38,1],[88.51,6],[88.64,0],[88.76,1],[88.89,5],[89.02,1],[89.15,3],[89.28,0],[89.64,1],[89.9,0],[91.47,2],[92.06,1],[92.19,5],[92.3,1],[92.32,0],[92.43,5],[92.54,1],[92.56,0],[92.67,3],[92.81,5],[92.82,1],[92.95,6],[93.08,0],[93.2,1],[93.33,2],[93.46,0],[93.56,1],[93.69,6],[93.82,0],[94.06,5],[94.3,1],[94.43,2],[94.56,0],[94.94,1],[95.07,2],[95.23,5],[95.26,1],[95.39,4],[95.56,1],[95.69,4],[95.82,0],[95.9,1],[96.03,3],[96.16,0],[96.28,6],[96.4,1],[96.53,5],[96.66,0],[96.76,1],[96.89,3],[97.02,0],[97.22,1],[97.48,0],[99.39,4],[99.52,1],[99.65,5],[99.74,1],[99.83,6],[99.92,1],[99.96,0],[100.05,6],[100.18,0],[100.52,1],[100.78,0],[101.37,6],[101.46,1],[101.53,5],[101.69,2],[101.72,1],[101.85,5],[101.98,1],[102.11,4],[102.24,0],[102.6,1],[102.86,0],[103.27,2],[103.56,1],[103.69,2],[103.82,1],[103.95,2],[104.08,0],[104.14,1],[104.27,5],[104.4,2],[104.54,6],[104.54,1],[104.67,6],[104.8,0],[104.9,1],[105.03,4],[105.14,1],[105.16,0],[105.27,2],[105.4,0],[105.88,1],[106.14,0],[106.93,2],[107.64,1],[107.77,2],[107.92,1],[108.05,5],[108.18,0],[108.4,1],[108.53,6],[108.66,0],[108.9,1],[109.03,3],[109.16,0],[109.28,2],[109.4,1],[109.53,5],[109.66,0],[109.74,1],[109.87,3],[110.04,6],[110.08,1],[110.21,2],[110.34,0],[110.56,1],[110.69,5],[110.82,0],[111.34,1],[111.47,5],[111.6,0],[111.7,1],[111.83,6],[111.92,1],[111.96,0],[112.05,2],[112.18,0],[112.28,3],[112.38,1],[112.51,5],[112.64,1],[112.77,2],[112.9,0],[113.78,1],[114.04,0],[115.63,5],[116.34,1],[116.47,2],[116.6,0],[116.78,1],[116.91,5],[117.06,1],[117.19,5],[117.32,0],[117.68,1],[117.81,5],[117.94,0],[118.1,1],[118.23,4],[118.36,0],[118.72,1],[118.98,0],[120.11,5],[120.82,1],[120.95,2],[121.08,0],[121.18,1],[121.31,2],[121.46,1],[121.59,2],[121.72,0],[122.0,1],[122.13,5],[122.26,0],[122.88,1],[123.14,0],[124.13,2],[124.72,1],[124.85,5],[124.94,1],[124.98,0],[125.07,4],[125.16,1],[125.2,0],[125.29,5],[125.38,1],[125.45,6],[125.58,0],[125.68,1],[125.81,2],[125.94,0],[126.0,1],[126.13,6],[126.26,0],[126.54,1],[126.83,4],[126.92,1],[126.97,5],[127.1,0],[127.18,1],[127.31,3],[127.44,0],[127.57,5],[127.83,3],[127.96,1],[128.09,4],[128.22,0],[128.44,1],[128.57,3],[128.72,1],[128.85,5],[128.98,0],[129.7,1],[129.96,0],[131.71,2],[132.3,1],[132.43,6],[132.43,5],[132.52,1],[132.69,3],[132.82,0],[132.96,1],[133.22,0],[133.51,2],[133.6,1],[133.73,6],[133.86,0],[133.94,1],[134.07,5],[134.16,1],[134.2,0],[134.29,2],[134.42,0],[134.53,5],[134.64,1],[134.77,2],[134.9,0],[136.38,1],[136.51,6],[136.6,1],[136.64,0],[136.73,5],[136.92,1],[137.05,2],[137.18,0],[137.42,1],[137.55,6],[137.68,0],[137.78,1],[137.91,4],[138.09,5],[138.14,1],[138.27,5],[138.4,0],[139.0,1],[139.26,0],[140.87,3],[141.46,1],[141.59,2],[141.72,1],[141.85,6],[141.98,0],[142.04,1],[142.17,4],[142.3,1],[142.43,3],[142.54,1],[142.56,0],[142.67,5],[142.84,1],[142.97,4],[143.06,1],[143.1,0],[143.17,6],[143.3,0],[143.6,1],[143.73,3],[143.86,0],[145.02,1],[145.15,4],[145.28,0],[145.44,1],[145.57,5],[145.7,0],[146.08,1],[146.21,2],[146.34,0],[147.08,1],[147.21,4],[147.34,0],[147.76,1],[147.89,5],[148.02,0],[148.34,1],[148.47,5],[148.6,0],[149.14,1],[149.4,0],[157.59,5],[158.18,1],[158.31,2],[158.44,0],[158.5,1],[158.63,2],[158.76,0],[158.86,1],[158.99,5],[159.16,1],[159.29,5],[159.42,0],[159.58,1],[159.71,5],[159.84,0],[159.98,1],[160.11,2],[160.24,0],[160.48,5],[160.72,1],[160.85,2],[160.98,0],[161.94,1],[162.07,6],[162.16,1],[162.23,2],[162.42,1],[162.55,5],[162.68,0],[162.78,1],[162.91,6],[163.04,0],[163.36,1],[163.49,6],[163.58,1],[163.67,5],[163.76,1],[163.8,0],[163.87,6],[164.0,0],[164.44,1],[164.7,0],[166.25,2],[166.48,1],[166.61,6],[166.74,0],[166.82,5],[166.9,1],[167.03,4],[167.16,0],[167.22,1],[167.35,3],[167.48,0],[167.56,6],[167.64,1],[167.77,4],[167.9,1],[168.03,6],[168.16,0],[168.3,1],[168.43,4],[168.6,1],[168.73,4],[168.92,1],[169.05,6],[169.18,0],[169.4,1],[169.53,6],[169.66,0],[170.12,1],[170.25,2],[170.38,0],[170.5,1],[170.63,5],[170.76,0],[170.88,1],[171.01,3],[171.14,0],[171.51,6],[171.88,1],[172.14,0],[174.13,2],[174.72,1],[174.85,4],[174.98,1],[175.11,2],[175.2,1],[175.24,0],[175.33,2],[175.42,1],[175.44,5],[175.46,0],[175.55,5],[175.64,1],[175.68,0],[175.77,6],[175.88,1],[175.9,0],[176.01,5],[176.14,0],[176.8,1],[177.06,0],[178.65,4],[178.74,1],[178.75,2],[178.88,1],[179.01,5],[179.1,1],[179.14,0],[179.23,4],[179.34,1],[179.36,0],[179.47,6],[179.58,1],[179.6,0],[179.71,6],[179.8,1],[179.84,0],[179.93,5],[180.06,0],[180.4,1],[180.66,0],[181.27,4],[181.86,1],[181.99,6],[182.08,1],[182.12,0],[182.19,2],[182.32,0],[182.42,1],[182.55,5],[182.64,1],[182.68,0],[182.77,6],[182.9,0],[183.22,1],[183.53,6],[183.62,1],[183.73,2],[183.86,0],[184.0,1],[184.13,5],[184.26,0],[184.46,1],[184.59,6],[184.74,1],[184.87,2],[185.0,0],[185.7,1],[185.83,2],[185.96,0],[186.12,1],[186.25,2],[186.38,0],[186.58,1],[186.71,6],[186.84,0],[187.06,3],[187.28,1],[187.41,5],[187.54,0],[187.84,1],[187.97,4],[188.14,1],[188.27,2],[188.4,0],[189.08,1],[189.34,0],[191.19,5],[191.42,1],[191.55,2],[191.68,0],[191.78,1],[191.91,5],[192.04,0],[192.14,1],[192.27,5],[192.4,0],[192.64,1],[192.77,5],[192.9,0],[192.96,1],[193.09,4],[193.22,0],[193.64,1],[193.77,5],[193.9,0],[195.78,1],[195.91,2],[196.04,0],[196.14,1],[196.27,2],[196.36,1],[196.4,0],[196.49,2],[196.62,0],[196.86,1],[196.99,5],[197.12,0],[197.64,1],[197.9,0],[199.17,2],[199.76,1],[199.89,6],[199.98,1],[200.02,0],[200.09,5],[200.22,1],[200.35,3],[200.48,0],[200.56,1],[200.79,2],[200.82,0],[200.88,1],[200.97,6],[201.06,1],[201.11,5],[201.26,1],[201.39,2],[201.52,0],[201.61,5],[201.7,1],[201.83,2],[201.96,0],[202.08,1],[202.21,6],[202.3,1],[202.34,0],[202.43,4],[202.54,1],[202.56,0],[202.67,5],[202.8,0],[202.94,1],[203.07,5],[203.2,0],[203.3,1],[203.43,6],[203.56,0],[203.66,1],[203.79,2],[203.92,0],[204.0,1],[204.13,5],[204.26,0],[204.58,1],[204.84,0],[207.41,2],[208.06,1],[208.19,4],[208.28,1],[208.32,0],[208.41,2],[208.59,3],[208.64,1],[208.77,4],[208.88,1],[208.9,0],[209.01,2],[209.14,1],[209.27,2],[209.42,1],[209.55,6],[209.68,0],[209.88,3],[210.08,1],[210.21,2],[210.34,0],[212.34,1],[212.47,3],[212.6,0],[212.77,5],[213.07,3],[213.24,1],[213.37,5],[213.52,1],[213.65,2],[213.78,0],[214.34,5],[214.9,1],[215.16,0],[215.89,2],[216.54,1],[216.67,6],[216.84,5],[216.88,1],[217.01,2],[217.14,0],[217.4,1],[217.53,2],[217.66,1],[217.79,2],[217.92,0],[218.04,1],[218.17,4],[218.3,1],[218.43,5],[218.56,0],[218.86,1],[218.99,2],[219.12,0],[221.1,1],[221.23,4],[221.32,1],[221.41,3],[221.54,0],[221.61,5],[221.68,1],[221.94,0],[225.07,4],[225.7,1],[225.83,4],[225.96,0],[226.04,1],[226.17,2],[226.28,1],[226.3,0],[226.41,3],[226.54,0],[226.68,1],[226.81,5],[226.94,0],[227.46,1],[227.59,5],[227.76,1],[227.89,6],[228.0,1],[228.02,0],[228.13,6],[228.26,0],[228.36,1],[228.49,2],[228.62,0],[229.74,1],[229.87,5],[230.0,0],[232.34,1],[232.6,0],[233.47,5],[233.7,1],[233.83,5],[233.96,0],[234.1,1],[234.23,6],[234.36,0],[234.49,3],[234.62,1],[234.75,2],[234.88,0],[234.96,1],[235.09,5],[235.18,1],[235.22,0],[235.29,6],[235.42,0],[235.98,1],[236.11,2],[236.24,0],[236.94,1],[237.07,4],[237.2,0],[237.28,1],[237.41,2],[237.54,0],[237.64,5],[237.74,1],[237.87,2],[238.0,0],[238.14,1],[238.27,3],[238.4,0],[238.61,2],[238.82,1],[238.95,4],[239.08,0],[239.8,1],[240.06,0],[241.9,4],[242.36,1],[242.49,3],[242.62,0],[242.86,1],[242.99,2],[243.12,0],[243.3,1],[243.43,5],[243.56,0],[243.68,1],[243.81,5],[243.94,0],[244.66,1],[244.79,5],[244.92,0],[245.44,3],[246.08,6],[246.6,1],[246.86,0]];
const boca = (t) => { let a = 0, b = BOCA.length - 1; while (a < b) { const m = (a + b + 1) >> 1; if (BOCA[m][0] <= t) a = m; else b = m - 1; } return BOCA[a][1]; };
const CIERRA = [[12.6, 13.6], [23.4, 25.0], [38.6, 41.0], [48, 48.7], [59.2, 61], [74, 82.6], [96.4, 99], [112.6, 115.3], [148, 157], [163.4, 165.8], [187, 190.9], [197, 198.8], [213.4, 215.4], [234, 235.8], [245.6, 251]]; // los finales de frase los canta con los ojos cerrados
const entre = (u, L) => L.some(([a, b]) => u >= a && u < b);
export const labios = (u) => ({ boca: boca(u), ojos: entre(u, CIERRA) ? 2 : null, u }), CANCION = URL_;
export const abierto = (g) => { const h = g.S.hour; return h >= 19.5 && h < 24; };

export async function rox(c, g) {
  const q = (x, y, z) => c.sala('bar', x, y, z), en = (x, z, yaw, o) => ({ ...c.enSala('bar', { x, z, yaw }), ...o }), P = g.player, S = g.S, leo = (x, z, yaw) => { P.pos.set(...q(x, 0, z)); P.yaw = P.p.yaw = yaw; P.speed = 0; };
  let apaga = null; try { await c.rueda(async () => {
    g.musica = 'nada'; await g.ui.fade(true, '', 0.3); await g.vec.traePublico(); S.flags.gala = S.day; g.vec.viste('rox', 1);
    // Dorian acompaña si ya ha llegado a la isla; si no, el señor de la pajarita
    const pian = g.vec.esta('dorian') && S.hour >= 19.4 && S.hour < 23 ? 'dorian' : 'aldo'; let K = null, fin = 0, mira = 0; const t = () => (K ? K.t() : 0), lento = { a: 0, b: 0, x: 0 };
    const canta = () => { const u = t(), dt = g.dtf || 0.016, tenso = entre(u, [[131, 150], [181, 215]]) ? 1 : 0; lento.a = damp(lento.a, tenso, 1.2, dt); lento.b = damp(lento.b, mira, 2, dt); const s = Math.sin(u * 0.55), k = lento.a; return { boca: K ? boca(u) : 0, ojos: K && entre(u, CIERRA) ? 2 : null, bow: 0.02 + 0.03 * Math.sin(u * 0.8), look: [0.16 * Math.sin(u * 0.31) * (1 - lento.b) - 0.72 * lento.b, -0.07 + 0.05 * Math.sin(u * 0.47)], arms: [-0.62, 0.1, -1.68, 0.1, -0.12 - 0.42 * k - 0.05 * s, 0.13 + 0.14 * k + 0.05 * s, -0.4 - 0.62 * k - 0.08 * s, 0, 0.75, 0.12] }; };
    const toca = () => { const u = t(), v = K && u < 252 ? 1 : 0.15; return { arms: [-0.75 + 0.03 * Math.sin(u * 2.1), -0.06, -0.72 - 0.09 * v * Math.max(0, Math.sin(u * 6.4)), 0, -0.75, -0.06 + 0.05 * Math.sin(u * 0.9), -0.72 - 0.08 * v * Math.max(0, Math.sin(u * 3.2 + 1)), 0, 0.3, 0.3], look: [u % 23 > 17 ? 0.7 : 0, 0.14], bow: 0.05 + 0.02 * Math.sin(u * 1.6) }; };
    const aplaude = (i) => () => { const w = Math.sin(g.time * (13 + i) + i); return { arms: [-0.95, 0.22 + 0.1 * w, -1.25, 0.25, -0.95, 0.22 + 0.1 * w, -1.25, 0.25, 0.15, 0.15], ojos: i % 3 === 0 ? 3 : null, boca: i % 2 ? 1 : 0 }; };
    const oye = (id, i) => () => (fin && id !== 'gus' ? aplaude(i)() : { ...g.vec.oye(id, i), look: [g.vec.oye(id, i).look[0], -0.06 + 0.03 * Math.sin(t() * 0.6 + i * 2)] });
    const escena = () => { const o = { rox: { ...en(3.6, -1.78, 0.06), y: 80.26, pose: canta }, [pian]: { ...g.int.punto('bar', 'piano'), esp: 'bar', sin: 1, pose: toca } }; let i = 0; for (const [id, e] of Object.entries(g.vec.butacas())) if (id !== pian) o[id] = { ...en(e.x, e.z, e.yaw), sit: e.sit, sin: 1, pose: oye(id, i++) }; for (const id in g.vec.list) { const n = g.vec.list[id], s = /^bar:(tab[1235]|res[1-4])$/.exec(String(g.vec.toca(id)[1])); if (s && !o[id] && g.vec.esta(id)) { const e = g.int.punto('bar', s[1]); o[id] = { ...e, esp: 'bar', sin: 1, ...(s[1][0] === 't' ? { yaw: 1.7 } : {}), pose: oye(id, i++) }; } } c.pone(o); };
    escena(); const F = g.amb.fl, F0 = [F.color.getHex(), F.distance, F.decay, ...F.position.toArray()], baja = { k: 0 }; F.color.set('#ffd9a8'); F.distance = 9; F.decay = 1.1; F.position.set(...q(4.3, 2.9, 0.5)); c.cada = (dt) => { baja.k = damp(baja.k, K && !K.acabo ? 1 : 0.55, 1.5, dt); F.intensity = g.sala === 'bar' ? 5.2 * baja.k : 0; }; // el foco del escenario
    apaga = () => { F.intensity = 0; F.color.setHex(F0[0]); F.distance = F0[1]; F.decay = F0[2]; F.position.set(...F0.slice(3)); }; const HUGO = () => c.A.hugo || {};
    // entra: no cabe nadie, y se aprietan
    leo(0.15, 2.85, PI + 0.2); g.pposa = () => ({ speed: P.speed }); c.corta((u) => [...q(-1.5 - u * 0.03, 2.05, 3.75), ...q(1.7, 1.1, -1.2)]);
    await g.ui.lee(['Desde la acera se oía el murmullo. Dentro no cabía nadie más, y aun así se apretaron un poco y entré.']); await g.ui.fade(false, '', 1); await c.pausa(1.2); await c.leo(q(-1.72, 0, 0)[0], q(0, 0, 0.2)[2], 1.0); P.yaw = PI - 0.75;
    c.corta((u) => [...q(-3.7 + u * 0.02, 1.62, 0.95), ...q(-1.95, 1.15, -0.45)]); Object.assign(HUGO(), en(-2.95, 0.15, 1.35)); HUGO().sit = 0; HUGO().pose = () => ({ look: [0.1, 0.02], talk: g.habla === 'hugo' || g.hugo });
    g.hugo = 1; await c.voz(['Un pelirrojo con el abrigo puesto quitó su abrigo del último taburete. «Siéntate, hombre, que tapas.»', '«¿Es la primera vez? Pues no aplaudas hasta que suelte el micro. Hay un trozo que parece el final y no lo es.»']); g.hugo = 0;
    await g.ui.fade(true, '', 0.4); leo(-2.3, -0.7, 1.72); g.pposa = () => ({ sit: 1, look: [0.12, 0.02 + 0.02 * Math.sin(g.time)], ...(fin ? aplaude(4)() : {}) }); HUGO().pose = oye('hugo', 6);
    if (!g.auto) {
      audio.calla(true); K = await audio.cancionLarga(URL_, DURA, 1.35); const L = g.ui.canto(VERSOS, t, () => K.para()), hasta = async (u) => { while (!K.acabo && t() < u) await new Promise((r) => setTimeout(r, 40)); return !K.acabo; }, corta = (f) => { if (!K.acabo) c.corta(f); };
      try {
        corta((u) => [...q(-3.9 + u * 0.09, 1.95, 3.3 - u * 0.05), ...q(3.0, 1.1, -1.5)]); void g.ui.fade(false, '', 2.4); await hasta(8.7); // la sala entera, desde el fondo
        corta((u) => [...q(4.95 - u * 0.03, 1.62, 0.75 - u * 0.03), ...q(3.62, 1.6, -1.75)]); await hasta(25); // ella
        corta((u) => [...q(-2.95 + u * 0.02, 1.62, 0.2), ...q(3.4, 1.3, -1.7)]); await hasta(33); // por encima del hombro de Leo
        corta((u) => [...q(3.05 + u * 0.012, 1.72, -0.55), ...q(3.6, 1.72, -1.78)]); await hasta(41); // la cara
        corta((u) => [...q(2.6 + u * 0.05, 1.5, 3.2), ...q(3.9, 1.2, -1.7)]); await hasta(52.6); // desde los reservados
        corta((u) => [...q(-0.55 - u * 0.02, 1.42, -0.15), ...q(-2.3, 1.22, -0.7)]); await hasta(61); // Leo escuchando
        corta((u) => [...q(7.0 - u * 0.04, 1.75, -1.35), ...q(5.2, 1.0, -2.2)]); await hasta(70); // el piano, y ella detrás
        corta((u) => [...q(3.6 + Math.sin(u * 0.09) * 1.5, 1.45, 0.95), ...q(3.6, 1.55, -1.78)]); await hasta(76.6);
        corta((u) => [...q(2.35 + u * 0.07, 1.5, 0.55), ...q(4.2, 1.02, 2.1)]); await hasta(82.7); // Tom y Celia
        corta((u) => [...q(2.35 - u * 0.02, 1.62, -0.25), ...q(3.6, 1.62, -1.78)]); await hasta(99); // de perfil
        corta((u) => [...q(-0.6 + u * 0.02, 1.4, 0.6), ...q(0.85, 1.05, 2.15)]); await hasta(106.8); // Pilar y Noemi
        corta((u) => [...q(4.3, 1.68 + u * 0.004, -0.62), ...q(3.6, 1.68, -1.78)]); await hasta(115.2);
        corta((u) => [...q(-5.8 + u * 0.22, 2.1, 2.6 - u * 0.03), ...q(1.4 + u * 0.08, 1.15, -1.3)]); await hasta(131.3); // toda la barra, muy despacio
        corta((u) => [...q(3.35 + u * 0.02, 1.7, -0.35), ...q(3.6, 1.66, -1.78)]); await hasta(149.6);
        corta((u) => [...q(-1.5, 1.45, 1.5), ...q(-2.6, 1.3, -0.2)]); await hasta(152.2); // aquí es donde no hay que aplaudir
        if (!K.acabo) { await g.ui.fade(true, '', 0.5); P.oculto = 1; g.int.mete(null); g.sala = null; c.pone({}); c.corta((u) => [-4.6 + u * 0.12, 4.6, 114.5 - u * 0.1, 0.8, 5, 104.6]); void g.ui.fade(false, '', 0.7); await hasta(163.6); await g.ui.fade(true, '', 0.4); vuelve(); if (!K.acabo) void g.ui.fade(false, '', 0.6); } // la calle, con el letrero encendido
        corta((u) => [...q(4.25 - u * 0.03, 1.5, -3.0), ...q(3.05, 1.22, 0.2)]); await hasta(181); // desde detrás: la sala como la ve ella, y el imperdible
        corta((u) => [...q(3.9, 1.7, -0.72 + u * 0.006), ...q(3.6, 1.72, -1.78)]); await hasta(198.8);
        corta((u) => [...q(0.4 + u * 0.03, 1.3, 1.0), ...q(3.6, 1.35, -1.78)]); await hasta(209.9);
        mira = 1; corta((u) => [...q(2.75, 1.66, -0.62), ...q(3.6, 1.7, -1.78)]); await hasta(224.4); // se lo pregunta a él
        corta((u) => [...q(-0.75 - u * 0.015, 1.36, -0.3), ...q(-2.3, 1.26, -0.7)]); await hasta(235.7);
        mira = 0; corta((u) => [...q(-3.4 + u * 0.05, 1.9, 3.2), ...q(3.0, 1.1, -1.5)]); await hasta(DURA - 3.2);
      } finally { L.quita(); K.para(); audio.calla(false); if (g.sala !== 'bar') { await g.ui.fade(true, '', 0.2); vuelve(); } }
    }
    function vuelve() { g.sala = 'bar'; g.int.mete('bar'); P.oculto = 0; leo(-2.3, -0.7, 1.72); escena(); }
    K = null; if (g.ui.negro) await g.ui.fade(false, '', 0.4); const w = (e) => Object.assign(c.A.rox, e); w({ pose: { arms: [null, 0, 0, 0, -0.12, 0.13, -0.4, 0, 0, 0.12], look: [-0.3, 0.1] } });
    c.corta((u) => [...q(-1.05 - u * 0.02, 1.5, 0.75), ...q(-2.75, 1.25, -0.15)]); await c.pausa(1.4); await c.voz(['Tardaron en aplaudir. El del gorro me dio con el codo. «Ahora.»']); fin = 1; audio.sfx('aplauso'); c.corta((u) => [...q(5.4 - u * 0.1, 2.0, -2.75), ...q(0.4, 1.0, 1.2)]); await c.pausa(3.4); c.corta((u) => [...q(4.5, 1.6, 0.4), ...q(3.5, 1.5, -1.75)]); await c.pausa(1.2); fin = 0;
    await c.habla('rox', `
      ~ [Uno del fondo] ¡La otra, Rox!
      ^aLa otra no está terminada.
      ~ [El mismo de antes] ¡Da igual!
      ^nA mí no.`);
    for (const [m, d, s] of [[57, 0.6, 0.45], [60, 0.5, 0.4], [64, 1.1, 0.85], [62, 0.8, 0.8]]) { if (g.auto) break; audio.voz('vibra', m, d, 0.2); w({ pose: { boca: 5, arms: [null, 0, 0, 0, -0.12, 0.13, -0.4, 0, 0, 0.12], look: [0, -0.05] } }); await c.pausa(s); }
    w({ pose: { arms: [null, 0, 0, 0, -0.12, 0.13, -0.4, 0, 0, 0.12], look: [0.2, 0.12] } }); await c.voz(['Cantó cuatro notas para que se callaran y se paró en seco. «Hasta ahí llega», dijo, y dejó el micrófono en su sitio.']);
    // baja y se va derecha a él
    await g.ui.fade(true, '', 0.35); w({ ...en(-1.15, -0.05, -2.05), y: 80, pose: { arms: [null, 0, 0, 0, -0.35, 0.45, -1.35, 0.4, 0, 0.7], look: [0, 0.1] } }); g.pposa = () => ({ sit: 1, look: [-0.45, -0.1] }); c.corta((u) => [...q(-2.75 + u * 0.01, 1.6, 0.75), ...q(-1.45, 1.42, -0.25)]); await g.ui.fade(false, '', 0.5); await c.pausa(0.5);
    await c.habla('rox', `
      ^n¿Has cenado?
      - ¿Perdón?
      ^aQue si has cenado, cielo.
      - Unas galletas.
      ^oEso no es cenar. ^nEspera ahí.
      ~ Se volvió a decirle algo al chico del gorro. En la espalda del vestido, justo donde le acababa el pelo, llevaba un imperdible.
      - Perdone, lleva usted un imperdible.
      ^pYa lo sé.
      ~ Se me había ido la mano. La bajé.
      ^nMe falta un camarero, y tú ya estás dentro. ^p¿Tienes prisa?
      - No.
      ^aPues coge esto.`); audio.sfx('hoja'); await g.ui.fade(true, '', 0.3);
    // él detrás de la barra, ella en su taburete
    leo(-2.3, -2.42, 0); g.pposa = () => { const s = Math.sin(g.time * 7); return { look: [0, 0.22], arms: [-0.72 + 0.05 * s, 0.22, -1.35 - 0.08 * s, 0.35, -0.72, 0.1, -1.35, -0.2, 1.1, 1.2] }; }; w({ ...en(-2.3, -0.7, PI), y: 80, sit: 1, pose: { arms: [-0.9, 0.16, -1.5, 0.3, -0.72, -0.2, -0.9, 0.2, 0.4, 0.4] } }); c.vaso(1); c.plato(1, ...q(-1.72, 1.145, -1.5), 'revuelto', 0); c.corta((u) => [...q(-0.95 - u * 0.012, 1.66, -2.62), ...q(-2.55, 1.2, -1.45)]); await g.ui.fade(false, '', 0.5); await c.pausa(0.9);
    await c.voz(['Era un trapo. Cuando me quise dar cuenta estaba detrás de la barra, secando vasos, y ella se había sentado en mi taburete.', 'Me había puesto un plato de revuelto al lado de la bandeja. Cada vez que iba a probarlo llegaba otro vaso.']); void g.ui.rotulo('rox');
    await c.habla('rox', `
      ^nPor dentro también, cielo. ^p¿Me dejas sentarme cinco minutos?
      - Claro.
      ^r¡Mira que pedirte permiso! ^aSoy Rox. El bar es mío.
      - Leo Marsh.
      ~ Estiró la mano para que le devolviera el trapo. Se lo di.
      ^s¿Marsh? ^pEntonces es verdad. Nell anda diciendo por ahí que ha vuelto el chico de Ada.
      - Volver es mucho decir. Estuve dos semanas.
      - Me han dicho que mi madre le hizo un vestido.
      ^nMe lo arregló. ^aÉste. Me lo cogió de aquí, conmigo dentro. Me daba unos pinchazos…
      ~ Se llevó la mano al costado. Se quedó así un momento.
      - ¿Y el imperdible?
      ^nYa. ^p¿Te importa acabar tú? Son sólo los de esa bandeja.
      ~ Entró un hombre. «¡Hola, guapo!», le dijo ella, con la misma sonrisa exacta con que me lo había dicho a mí. Se le apagó en cuanto él miró para otro lado.
      ^nNo te lo creas mucho, cielo. ^pViene con la copa.
      ~ Me devolvió el trapo y me acercó el plato un poco más.
      ^tY come, que se te enfría.`); g.presenta('rox'); c.vaso(0); await g.ui.fade(true, '', 0.4);
  }); } finally { apaga?.(); } P.pos.set(...q(-3.4, 0, 0.35)); P.yaw = P.p.yaw = P.md = PI; g.camara.corta(); S.hour = Math.min(23.9, S.hour + 0.5); g.sync(); g.vec.reset(); await g.ui.fade(false, '', 0.5);
}
