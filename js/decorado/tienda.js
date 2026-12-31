import { letrero } from '../arquitectura.js'

const P = Math.PI, nogal = '#4a3427', roble = '#8d6a48', oro = '#c9a24a'
const tinta = '#1f2226', hierro = '#33383c', papel = '#e6dabb', lino = '#d8ded1'
const lacre = '#a73e2c', verde = '#25534d', azul = '#537b7a', miel = '#bc8035'
const b = (m,w,h,d,c,x,y,z) => m.box(w,h,d,c,x,y,z,{j:0})
const disco = (m,r,c,x,y,z) => m.tube(r,r,.024,c,x,y,z,{n:10,r:[P/2,0,0]})
const lado = (m,x,z,fn) => m.at(x,0,z,-Math.sign(x)*P/2,fn)
const entrada = (m,z,fn) => m.at(0,0,z-.06,P,m=>m.at(0,0,-.06,0,fn))

// El fondo del marco apoya en la pared local. La lámina deja un filete de latón.
function marco(m,k,x,y,h,w=.75*h,c=nogal) {
  b(m,w+.1,h+.1,.055,c,x,y-.05,.0275)
  b(m,w+.036,h+.036,.02,oro,x,y-.018,.065)
  m.lamina(k,w,h,x,y,.09,'#fff6e4')
}
function iluminado(m,k,x,y,h,w=.75*h,c=nogal) {
  marco(m,k,x,y,h,w,c)
  const t=y+h+.09
  b(m,.08,.07,.24,oro,x,t, .12)
  b(m,w*.66,.09,.15,oro,x,t-.01,.25)
  m.box(w*.53,.045,.09,'#ffe39f',x,t-.055,.25,{mat:'glow'})
}
// Baúles bajos junto a la entrada, con cantoneras y asa de cuero.
function baul(m,x,z,w,c,metal) {
  b(m,w,.34,.58,c,x,0,z)
  b(m,w+.04,.1,.61,c,x,.34,z)
  for(const a of [-1,1]) {
    b(m,.075,.038,.62,metal,x+a*w*.34,.44,z)
    for(const q of [-1,1]) b(m,.075,.42,.04,metal,x+a*w*.34,.035,z+q*.31)
  }
  b(m,.28,.07,.055,tinta,x,.23,z+.317)
  b(m,.17,.03,.14,papel,x-.13,.44,z-.04)
}
function balda(m,x,y,w) {
  b(m,w,.055,.31,roble,x,y-.055,.155)
  for (const s of [-1,1]) {
    b(m,.045,.19,.04,hierro,x+s*w*.38,y-.245,.02)
    b(m,.045,.04,.26,hierro,x+s*w*.38,y-.095,.17)
  }
}
function frasco(m,x,y,z,h,c,tapa=oro) {
  m.tube(.062,.059,h*.75,c,x,y,z)
  m.tube(.059,.032,h*.15,c,x,y+h*.75,z)
  m.tube(.035,.035,h*.1,tapa,x,y+h*.9,z)
  m.tube(.064,.064,h*.32,papel,x,y+h*.2,z)
}
function legajos(m,x,y,z,n) {
  for(let i=0;i<n;i++) m.at(x+.012*(i%3),y+i*.052,z,i%2?.09:-.06,m=>{
    b(m,.32,.018,.215,[miel,verde,lacre,roble][i%4],0,0,0)
    b(m,.3,.034,.2,papel,0,.018,0)
  })
}
// Traviesa entre vigas, con dos tirantes y pantalla de esmalte.
function pantalla(m,x,y,z,c) {
  b(m,1.48,.06,.12,hierro,x,y-.06,z)
  for(const s of [-1,1]) m.tube(.023,.023,.28,hierro,x+s*.48,y-.34,z,{n:5})
  b(m,1.34,.09,.27,c,x,y-.43,z)
  b(m,1.42,.04,.35,c,x,y-.47,z)
  m.box(1.24,.04,.17,'#ffe5ad',x,y-.51,z,{mat:'glow'})
}
function perchero(m,x,c,largo) {
  b(m,1.7,.15,.07,nogal,x,1.83,.035)
  for(const a of [-.64,-.2,.24,.64]) disco(m,.038,oro,x+a,1.91,.07)
  m.at(x-.2,1.91,.094,0,m=>{
    b(m,.14,.12,.1,c,0,-.12,.05)
    b(m,.43,largo,.14,c,0,-largo-.09,.07)
    for(const s of [-1,1]) {
      m.box(.13,.63,.15,c,s*.30,-.73,.082,{r:[0,0,s*.11]})
      m.box(.09,.28,.035,roble,s*.04,-.36,.155,{r:[0,0,-s*.35]})
    }
    for(let i=0;i<3;i++) disco(m,.031,oro,0,-.43-i*.14,.14)
  })
}
// Cartel guardado de canto, con el extremo superior contra el pasamanos.
function cartel(m,k,x,h) {
  const a=.17
  m.at(x,.0275*Math.sin(a),.08+h*Math.sin(a)+.0275*Math.cos(a),0,m=>{
    b(m,h*.75,h,.055,nogal,0,0,0)
    m.lamina(k,h*.75-.06,h-.08,0,.04,.043,'#fff6e4')
  },-a)
}

// Tres hojas articuladas al lado de la camilla.
function biombo(m) {
  let x=-.62,z=-3.04
  for(const a of [.42,-.42,.42]) {
    m.at(x,0,z,a,m=>{
      for(const t of (z===-3.04?[0,.61]:[.61])) {
        b(m,.05,1.83,.05,hierro,0,.06,t)
        b(m,.19,.06,.075,hierro,0,0,t)
      }
      for(const y of [.31,1.8]) b(m,.06,.06,.61,oro,0,y,.305)
      b(m,.045,1.43,.56,'#91b9a4',0,.37,.305)
      for(const t of [.12,.31,.5]) b(m,.075,1.39,.06,'#c3d5bd',0,.39,t)
    })
    x+=Math.sin(a)*.61
    z+=Math.cos(a)*.61
  }
}
function sillaRuedas(m) {
  b(m,.51,.08,.48,verde,0,.45,0)
  b(m,.5,.43,.07,verde,0,.53,-.205)
  for(const q of [-1,1]) {
    const x=q*.25
    b(m,.045,.69,.045,hierro,x,.32,-.21)
    b(m,.055,.06,.21,tinta,x,.96,-.28)
    b(m,.05,.56,.05,hierro,x,.15,.19)
    b(m,.08,.06,.49,nogal,x,.71,0)
    b(m,.05,.06,.42,hierro,x,.13,.37)
    b(m,.045,.08,.04,hierro,x,.085,.285)
    b(m,.19,.05,.19,tinta,q*.18,.15,.52)
    m.at(q*.32,.33,-.115,q*P/2,m=>{
      for(let i=0;i<12;i++) m.at(0,0,0,0,m=>{
        b(m,.173,.05,.067,tinta,0,.28,0)
        if(i%2===0) b(m,.034,.29,.033,'#bfc1ad',0,0,0)
      },0,i*P/6)
      m.tube(.065,.065,.18,hierro,0,0,-.135,{r:[P/2,0,0]})
      disco(m,.088,tinta,-.4*q,-.242,-.077)
    })
  }
}

export const SALA = {
  poli: {
    techo(m) {
      pantalla(m,-1.75,3.06,.64,'#465c50')
    },
    pon(m) {
      lado(m,-5.25,-1.53,m=>{
        iluminado(m,'mareas',0,1.69,1.12)
        balda(m,0,1.36,1.46)
        legajos(m,-.4,1.36,.16,5)
        legajos(m,.44,1.36,.16,2)
      })
      // Catre de campaña, manta a medio caer y almohada vencida.
      lado(m,5.25,.14,m=>{
        iluminado(m,'tripulacion',-.49,1.29,1.18,1.18)
        for(const x of [-.83,.83]) for(const q of [-1,1])
          m.box(.075,.47,.07,hierro,x,0,.49-q*.26,{r:[q*.84,0,0]})
        b(m,2.06,.09,.78,verde,0,.31,.49)
        b(m,2,.15,.75,'#c4b394',0,.4,.49)
        b(m,1.23,.09,.78,'#ac4830',-.33,.55,.49)
        b(m,1.23,.36,.06,'#8e3629',-.33,.28,.91)
        for(const x of [-.83,-.7,.19]) {
          b(m,.055,.36,.035,miel,x,.28,.9575)
          b(m,.055,.033,.84,miel,x,.64,.52)
        }
        for(const [x,z,r] of [[-.36,.37,.31],[-.09,.64,.23]])
          m.sph(r,'#b75137',x,.65,z,{n:7,s:[1,.51,.8]})
        m.sph(.3,papel,.65,.63,.5,{n:8,s:[1.1,.48,1.1]})
      })
      // Luz de lectura y cajas de casos sin archivar.
      m.at(4.76,0,1.59,0,m=>{
        m.tube(.31,.24,.095,nogal)
        m.tube(.045,.045,1.42,oro,0,.095,0)
        m.tube(.39,.23,.43,'#e1933b',0,1.39,0)
        m.tube(.4,.4,.06,oro,0,1.33,0)
        m.tube(.34,.34,.055,'#ffdf93',0,1.275,0,{mat:'glow'})
      })
      lado(m,-5.25,1.88,m=>{
        for(const [x,y,c] of [[-.34,0,roble],[.34,0,verde],[.13,.38,roble]]) {
          b(m,.62,.32,.61,c,x,y,.44)
          b(m,.66,.06,.65,nogal,x,y+.32,.44)
          b(m,.29,.12,.035,papel,x,y+.13,.763)
        }
        legajos(m,.14,.76,.44,5)
      })
      legajos(m,-3.68,1.35,-2.96,7)
      legajos(m,-4.1,1.35,-2.96,3)
      legajos(m,-2.38,.79,-1.01,3)
      // Un termo abollado junto a los expedientes.
      m.tube(.073,.073,.29,verde,-3.37,1.35,-2.89)
      m.tube(.074,.068,.072,'#ada99b',-3.37,1.64,-2.89)
    },
    frente(m) {
      entrada(m,3.2,m=>{
        perchero(m,2.52,'#35434b',1.14)
        marco(m,'calendario',3.91,1.24,.84)
        marco(m,'corcho',-2.58,1.19,1.35)
        cartel(m,'boxeo',1.33,.95)
        b(m,1.5,.32,.055,verde,-2.58,2.65,.0275)
        letrero(m,'VUELVO EN 5',-2.58,2.81,.07,.17,{bg:verde,fg:papel})
      })
    },
    luces:[[4.42,1.26,1.46,'#ffae55',1.65],[-1.75,2.43,.64,'#ffda9b',.62]],
    cajas:[[4.71,.14,.46,1.04,.81],[4.76,1.59,.4,.4,1.82],[-4.81,1.88,.35,.67,1.02],[-1.33,2.99,.37,.13,.95]]
  },
  benny: {
    techo(m) {
      // Ventilador de latón sobre el pasillo.
      m.tube(.029,.029,.39,nogal,0,2.57,.67)
      m.tube(.17,.12,.14,oro,0,2.43,.67,{n:12})
      for(let i=0;i<5;i++) m.at(0,2.48,.67,i*2*P/5+.16,m=>{
        b(m,.12,.036,.28,oro,0,0,.27)
        b(m,.23,.049,.72,'#713927',0,0,.77)
        b(m,.24,.049,.05,roble,0,0,1.155)
      })
    },
    pon(m) {
      lado(m,-6,-1.46,m=>{
        iluminado(m,'menu',0,1.15,1.58)
      })
      lado(m,6,.21,m=>{
        marco(m,'tienda',0,1.16,1.44,1.44)
        for(const s of [-1,1]) b(m,.08,1.64,.32,nogal,s*.81,1.06,.16)
        for(const y of [1.1,1.59,2.08,2.62]) b(m,1.54,.045,.22,roble,0,y,.22)
        for(const [x,y,h,c] of [[-.56,1.145,.31,verde],[-.38,1.145,.25,miel],[.48,1.635,.34,lacre],[.3,1.635,.26,verde],[-.24,2.125,.24,azul]])
          frasco(m,x,y,.21,h,c)
      })
      // Expositor de conservas y máquina de chicles al final de la barra.
      for(let i=0;i<3;i++) for(let j=0;j<3-i;j++) {
        const x=-1.53+(j+i*.5-1)*.24,y=1.07+i*.26
        m.tube(.114,.114,.26,i===1?verde:lacre,x,y,-.94)
        m.tube(.12,.12,.105,papel,x,y+.065,-.94)
        m.tube(.12,.12,.045,oro,x,y+.228,-.94)
      }
      m.at(.95,0,-1.02,0,m=>{
        m.tube(.31,.19,.13,lacre)
        m.tube(.105,.075,.54,hierro,0,.13,0)
        m.tube(.24,.18,.37,'#cd3325',0,.67,0)
        b(m,.17,.18,.06,oro,0,.77,.215)
        disco(m,.053,tinta,0,.85,.245)
        m.sph(.307,'#96c7be',0,1.26,0,{n:10})
        for(let i=0;i<3;i++) for(let j=0;j<8;j++)
          m.at(0,1.11+i*.112,0,(j+i*.5)*P/4,m=>
            m.sph(.072,[miel,lacre,verde,papel][(j+i)%4],0,0,i===0?.232:.267,{n:5}))
        m.tube(.19,.12,.08,lacre,0,1.51,0)
        m.sph(.055,oro,0,1.62,0,{n:6})
      })
      // Sacos de harina cosidos, uno atravesado sobre los otros dos.
      for(const [x,y,a,c] of [[-3.21,.13,.07,'#c49a62'],[-2.32,.13,-.06,papel],[-2.79,.36,.17,'#d8b582']])
        m.at(x,y,2.87,a,m=>{
          m.sph(.26,c,0,0,0,{n:8,s:[1.74,.52,1.12]})
          b(m,.14,.04,.43,lacre,0,.093,0)
          b(m,.07,.11,.4,roble,.41,-.055,0)
        })
      baul(m,2.41,2.91,1.24,'#90392b',oro)
      // Mostaza, salsa y servilletero entre dos taburetes.
      frasco(m,-2.16,1.07,-1.16,.25,miel,lacre)
      frasco(m,-1.98,1.07,-1.15,.32,lacre,lino)
      b(m,.19,.15,.13,hierro,-2.39,1.07,-1.21)
      b(m,.145,.052,.035,papel,-2.39,1.22,-1.21)
      // La foto de boda sigue junto a la caja.
      m.at(-.18,1.07,-1.18,-.3,m=>{
        b(m,.24,.04,.16,nogal,0,0,.04)
        marco(m,'boda',0,.09,.18,.18)
      })
      lado(m,-6,2.58,m=>{
        b(m,.81,.32,.54,nogal,0,0,.36)
        for(const y of [.04,.17,.29]) b(m,.85,.084,.03,roble,0,y,.645)
        for(let i=0;i<7;i++) m.sph(.095,i%3?miel:lacre,(i%4-1.5)*.19,.405,.25+.21*Math.floor(i/4),{n:6})
      })
    },
    frente(m) {
      entrada(m,3.4,m=>{
        b(m,2.28,1.38,.06,verde,2.75,1.13,.03)
        for(const [k,x,y,a] of [['ferry',2,1.63,.1],['feria',2.5,1.29,-.08],['faroc',3.02,1.75,.05],['cine',3.55,1.39,-.14]])
          m.at(x,y,.076,0,m=>{
            m.lamina(k,.39,.52,0,0,0,'#fff6e4')
            disco(m,.032,lacre,0,.49,-.016)
          },0,a)
        // Chapas ordenadas por color, con un hueco.
        b(m,1.4,.86,.075,nogal,-2.4,1.43,.0375)
        for(let i=0;i<28;i++) if(i!==16) {
          const x=-2.94+i%7*.18,y=1.59+Math.floor(i/7)*.18
          disco(m,.067,[lacre,miel,verde,azul][Math.floor(i/7)],x,y,.075)
          disco(m,.033,i%3?papel:oro,x,y,.099)
        }
        cartel(m,'cafe',-3.73,.95)
      })
    },
    luces:[], cajas:[[.95,-1.02,.34,.34,1.68],[-2.75,2.87,.94,.38,.5],[2.41,2.91,.65,.35,.48],[-5.64,2.58,.31,.43,.5],[3.73,3.19,.37,.13,.95]]
  },
  clinica: {
    techo(m) {
      pantalla(m,-1.75,2.96,-1.48,'#78938c')
    },
    pon(m) {
      biombo(m)
      m.at(-4.57,0,1.78,1.12,sillaRuedas)
      // Báscula mecánica con tallímetro de corredera.
      lado(m,5.25,1.33,m=>{
        b(m,.6,.13,.74,verde,0,0,.48)
        b(m,.52,.045,.5,tinta,0,.13,.55)
        b(m,.09,2.02,.08,hierro,0,.13,.2)
        b(m,.1,.055,.43,oro,0,1.91,.39)
        b(m,.53,.29,.18,verde,0,1.03,.3)
        disco(m,.132,papel,0,1.175,.39)
        m.box(.033,.112,.035,lacre,0,1.175,.429,{r:[0,0,.48]})
        for(let i=0;i<5;i++) b(m,.13,.034,.034,lino,0,1.39+i*.104,.257)
      })
      // Helecho en el extremo del armario frigorífico.
      m.at(2,2.2,-2.88,0,m=>{
        m.tube(.14,.21,.27,'#ab5736')
        for(let i=0;i<7;i++) m.at(0,.24,0,i*.9,m=>
          m.sph(.12,i%2?'#668048':verde,0,.13,.11,{n:6,s:[.65,2.15,.62],r:[.83,0,0]}))
      })
      lado(m,-5.25,-1.48,m=>iluminado(m,'anatomia',0,1.14,1.55,1.16,verde))
      lado(m,5.25,-1.26,m=>{
        marco(m,'optotipo',0,1.29,1.18,.885,verde)
        // Carrito esmaltado con gasas y botellas de ámbar.
        for(const x of [-.41,.41]) for(const z of [.16,.56]) {
          m.tube(.049,.049,.08,tinta,x,0,z)
          m.tube(.023,.023,.8,hierro,x,.08,z)
        }
        for(const y of [.19,.83]) b(m,.98,.05,.52,lino,0,y,.36)
        for(let i=0;i<3;i++) b(m,.44,.075,.32,i===1?azul:papel,-.14,.24+i*.075,.36)
        frasco(m,-.32,.88,.25,.32,'#794529',tinta)
        frasco(m,-.16,.88,.26,.23,'#653322',lino)
        b(m,.39,.075,.25,azul,.2,.88,.4)
        for(const x of [.1,.2,.3]) m.tube(.046,.046,.11,papel,x,.955,.4)
      })
      // El libro negro ya no cierra. El de nacimientos apenas tiene hojas.
      m.at(-2.1,.79,-1.85,P/2,m=>legajos(m,0,0,0,2))
      b(m,.22,.035,.31,tinta,-2.1,.894,-1.85)
      b(m,.18,.026,.26,'#799fa1',-2.1,.929,-1.85)
      b(m,.58,.045,.34,azul,.59,.86,-.92)
      b(m,.58,.045,.34,lino,.59,.905,-.92)
      // Una única ficha sin retirar del tirador.
      b(m,.04,.14,.04,nogal,4.27,1.68,-2.599)
      b(m,.15,.19,.028,papel,4.27,1.49,-2.6)
      b(m,.11,.03,.016,lacre,4.27,1.62,-2.578)
    },
    frente(m) {
      entrada(m,3.2,m=>{
        perchero(m,-2.45,lino,1.29)
        marco(m,'santa',-3.72,1.54,.64)
        b(m,1.45,.95,.18,verde,2.56,1.53,.09)
        for(const s of [-1,1]) {
          b(m,.68,.87,.04,lino,2.56+s*.35,1.57,.2)
          disco(m,.032,oro,2.56+s*.1,1.78,.22)
        }
        b(m,.32,.1,.02,lacre,2.21,2.04,.23)
        for(const y of [1.93,2.14]) b(m,.1,.11,.02,lacre,2.21,y,.23)
        balda(m,2.56,1.18,1.86)
        for(let i=0;i<3;i++) frasco(m,3+i*.15,1.18,.17,.24-i*.025,verde)
      })
    },
    luces:[[-1.75,2.33,-1.48,'#e1f2df',.66]],
    cajas:[[-.495,-2.2,.23,.92,1.89],[-4.51,1.78,.64,.59,1.02],[4.77,1.33,.37,.31,2.15],[4.89,-1.26,.27,.5,1.2]]
  },
  radio: {
    techo(m) {
      // Testigo rojo suspendido de la viga del control.
      m.tube(.024,.024,.29,hierro,1.75,2.57,.34)
      m.tube(.16,.16,.07,tinta,1.75,2.5,.34)
      m.tube(.098,.12,.14,'#f74c30',1.75,2.36,.34,{mat:'glow'})
      m.tube(.108,.108,.03,hierro,1.75,2.33,.34)
    },
    pon(m) {
      // Consola de discos con la tapa levantada y un sencillo olvidado.
      lado(m,5.25,1.38,m=>{
        for(const x of [-.44,.44]) for(const z of [.19,.7])
          b(m,.075,.21,.075,hierro,x,0,z)
        b(m,1.12,.48,.68,nogal,0,.21,.45)
        b(m,1.14,.08,.7,roble,0,.69,.45)
        b(m,1.12,.59,.07,nogal,0,.77,.145)
        b(m,.98,.46,.04,'#bb7644',0,.83,.2)
        m.tube(.258,.258,.05,tinta,-.12,.77,.49,{n:16})
        m.tube(.093,.093,.032,lacre,-.12,.82,.49)
        b(m,.09,.12,.09,oro,.33,.77,.29)
        b(m,.045,.044,.38,lino,.33,.89,.45)
        for(let i=0;i<9;i++) b(m,.064,.39,.055,[azul,papel,miel,lacre][i%4],-.45+i*.085,.25,.808)
        disco(m,.086,oro,.39,.48,.79)
      })
      // Maleta de exteriores y cajón abierto de vinilos.
      baul(m,2.35,2.64,1.43,'#384756','#bab9a6')
      m.at(-2.65,0,2.65,0,m=>{
        b(m,1.17,.08,.63,nogal,0,0,0)
        for(const q of [-1,1]) {
          b(m,.06,.32,.63,roble,q*.555,.08,0)
          for(const y of [.08,.27]) b(m,1.05,.11,.05,roble,0,y,q*.29)
        }
        for(let i=0;i<12;i++)
          b(m,.335,.38+i%3*.019,.055,[papel,azul,lacre,miel,verde][i%5],(i%3-1)*.346,.08,Math.floor(i/3)*.134-.19)
      })
      // Espuma piramidal montada por paños sobre el yeso.
      lado(m,-5.25,-1.99,m=>{
        b(m,1.44,1.44,.08,hierro,0,1.17,.04)
        for(let i=0;i<8;i++) for(let j=0;j<8;j++)
          m.at(-.63+i*.18,1.26+j*.18,.08,0,m=>
            m.tube(.118,.026,.115,(i+j)%3?'#60504a':'#796155',0,0,0,{n:4,r:[0,P/4,0]}),P/2)
      })
      lado(m,-5.25,.86,m=>iluminado(m,'jazz',0,1.12,1.53))
      lado(m,5.25,.32,m=>{
        iluminado(m,'radioc',0,1.41,1.25)
        // Monitor de suelo y fundas de bobinas.
        b(m,.76,1.09,.55,nogal,0,0,.38)
        b(m,.68,1,.03,tinta,0,.045,.67)
        for(const [r,y] of [[.266,.37],[.135,.84]]) {
          disco(m,r,hierro,0,y,.685)
          disco(m,r*.64,'#59534a',0,y,.709)
          disco(m,r*.28,tinta,0,y,.733)
        }
        for(let i=0;i<4;i++) b(m,.35,.051,.35,[lacre,papel,verde,roble][i],-.1+i*.023,1.09+i*.051,.38)
      })
      // Burletes y reflejos cortos dejan libre la vista entre cabina y control.
      for(const z of [-2.325,-.875]) {
        for(const y of [.9,2.46]) b(m,.095,.04,1.35,oro,0,y,z)
        for(const s of [-1,1]) m.box(.033,.46,.03,'#8e9385',0,2.024,z+s*.054,
          {r:[-.31,0,0],j:0})
      }
      // Té olvidado y una cinta con la etiqueta vuelta.
      b(m,.125,.03,.1,papel,-3.24,.76,-1.32)
      b(m,.085,.03,.063,'#77452d',-3.24,.79,-1.32)
      for(let i=0;i<3;i++) m.at(-3.09,.76+i*.038,-1.74,i*.12,m=>{
        b(m,.23,.038,.14,tinta,0,0,0)
        if(i!==2) b(m,.16,.021,.016,papel,0,.009,.078)
      })
      for(const x of [-3.14,-3.04]) m.tube(.031,.031,.03,roble,x,.874,-1.74)
      // Pareja de monitores de escucha sobre los magnetófonos.
      for(const x of [1.61,3.18]) {
        b(m,.51,.66,.37,nogal,x,1.3,-2.83)
        b(m,.46,.6,.025,tinta,x,1.33,-2.6325)
        disco(m,.17,'#736354',x,1.54,-2.62)
        disco(m,.082,hierro,x,1.54,-2.596)
        disco(m,.068,oro,x,1.82,-2.62)
      }
    },
    frente(m) {
      entrada(m,3.1,m=>{
        iluminado(m,'partitura',2.54,1.12,1.52)
        balda(m,-2.75,1.39,2.1)
        for(const [x,r,c] of [[-3.41,.26,roble],[-2.82,.3,'#9b9585'],[-2.24,.21,azul]]) {
          disco(m,r,c,x,1.39+r,.1)
          disco(m,r*.78,nogal,x,1.39+r,.124)
          disco(m,.068,oro,x,1.39+r,.148)
          for(let i=0;i<3;i++) disco(m,.044,tinta,x+.13*Math.sin(i*2*P/3),1.39+r+.13*Math.cos(i*2*P/3),.148)
        }
        b(m,2.1,.09,.04,nogal,-2.75,1.39,.29)
        cartel(m,'jazz',-3.66,.95)
      })
    },
    luces:[[1.75,2.27,.34,'#ff6944',.48]],
    cajas:[[4.83,1.38,.45,.57,1.36],[2.35,2.64,.74,.35,.48],[-2.65,2.65,.59,.32,.5],[4.82,.32,.34,.39,1.3],[3.66,2.89,.37,.13,.95]]
  }
}
