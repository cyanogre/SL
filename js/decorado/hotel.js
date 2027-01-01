// Coordenadas de pared a seis centímetros del yeso. El eje local Z mira a la sala.
import { sofa } from '../muebles.js'
const P = Math.PI, nogal = '#4a3427', oro = '#c9a24a', tinta = '#1f2226',
  papel = '#e6dabb', vino = '#862e36', mar = '#315956', hierro = '#33383c'
const lado = (m,x,z,f) => m.at(x-Math.sign(x)*.06,0,z,-Math.sign(x)*P/2,f)
const entrada = (m,x,d,f) => m.at(x,0,d-.06,P,f)
const disco = (m,x,y,z,r,c,h=.03) => m.tube(r,r,h,c,x,y,z,{n:16,r:[P/2,0,0]})

function marco(m,k,x,y,w,h=w,c=nogal) {
  m.box(w+.12,h+.12,.08,c,x,y-.06,-.02)
  m.box(w+.045,h+.045,.02,oro,x,y-.0225,.03)
  m.lamina(k,w,h,x,y,.055,'#fff6e4')
  if(w>=1 && k!=='partitura') aplique(m,x,y+h+.16,w*.7)
}
function balda(m,x,y,w) {
  m.box(w,.06,.32,nogal,x,y-.06,.1)
  for (const s of [-1,1]) {
    const a=x+s*w*.37
    m.box(.045,.21,.05,oro,a,y-.27,-.035)
    m.box(.04,.04,.24,oro,a,y-.1,.1)
  }
}
function botella(m,x,y,z,c,h=.29) {
  m.tube(.051,.048,h*.6,c,x,y,z)
  m.tube(.048,.02,h*.13,c,x,y+h*.6,z)
  m.tube(.02,.02,h*.27,c,x,y+h*.73,z)
  m.tube(.023,.023,.025,oro,x,y+h,z)
  m.tube(.052,.052,h*.25,papel,x,y+h*.18,z)
}
function pila(m,x,y,z,colores,w=.31) {
  colores.forEach((c,i)=>m.at(x,y+i*.055,z,i%2?.09:-.05,m=>{
    m.box(w,.055,.19,c)
    m.box(w*.83,.028,.016,papel,0,.014,.098)
  }))
}
function perchero(m,c,bufanda) {
  m.box(1.48,.17,.09,nogal,0,1.78,-.015)
  for (const x of [-.53,-.18,.18,.53]) {
    m.box(.04,.04,.13,oro,x,1.85,.095)
    m.sph(.039,oro,x,1.87,.16,{n:6})
  }
  // Gabán con las mangas caídas y una fila de botones.
  m.box(.39,1.08,.13,c,-.18,.76,.105)
  for (const s of [-1,1]) {
    m.box(.105,.68,.12,c,-.18+s*.25,1.11,.11,{r:[0,0,s*.09]})
    m.box(.081,.23,.03,nogal,-.18+s*.035,1.6,.185,{r:[0,0,-s*.28]})
  }
  for (let i=0;i<4;i++) disco(m,-.18,1.12+i*.12,.17,.026,oro,.03)
  m.box(.14,.75,.065,bufanda,.53,1.12,.122)
  m.box(.12,.5,.04,bufanda,.52,1.37,.175)
  for (const y of [1.16,1.21]) m.box(.14,.03,.03,papel,.53,y,.162)
}
function ventilador(m,x,h,z,r) {
  m.at(x,h,z,0,m=>{
    m.tube(.055,.14,.09,oro,0,-.09,0)
    m.tube(.022,.022,.28,hierro,0,-.37,0)
    m.tube(.14,.1,.15,nogal,0,-.52,0)
    m.tube(.11,.14,.052,oro,0,-.572,0)
    for(let i=0;i<5;i++) m.at(0,-.46,0,i*2*P/5,m=>{
      m.box(.07,.03,.2,oro,0,0,.2)
      m.box(.18,.035,r-.27,'#86573a',0,0,(r+.27)/2)
    })
  })
}
// Un cuadro sin colgar, apoyado en la moldura.
function apoyado(m,k,w) {
  const a=.22
  m.at(0,.04*Math.sin(a),(w>.85?.02+.95*Math.tan(a):-.01+(w+.12)*Math.sin(a))+.06*Math.cos(a),0,
    m=>marco(m,k,0,.06,w),-a)
}
function hojas(m) {
  m.tube(.21,.3,.45,'#854530')
  m.tube(.32,.32,.08,'#b66b43',0,.45,0)
  m.tube(.28,.28,.018,nogal,0,.53,0)
  for(let i=0;i<9;i++) m.at(0,.54,0,i*2.4,m=>{
    const h=1.84-(i%5)*.22
    m.tube(.019,.012,h,'#59603a',0,0,0,{n:5})
    m.sph(.15,['#435733','#526540','#294936'][i%3],0,h,0,{n:6,s:[1.12,3.25,.44]})
  },.1+i*.065)
}
function cinta(m,x,y,z,c) {
  m.box(.16,.1,.028,c,x,y,z)
  m.box(.135,.063,.016,papel,x,y+.023,z+.022)
  for(const s of [-1,1]) disco(m,x+s*.036,y+.052,z+.03,.016,tinta,.016)
}

// Luz rasante sobre el marco, con dos brazos anclados al muro.
function aplique(m,x,y,w) {
  for(const s of [-1,1]) m.box(.045,.05,.27,oro,x+s*w*.32,y,-.06+.135)
  m.box(w,.095,.14,oro,x,y,.22)
  m.box(w*.84,.045,.09,'#ffda91',x,y-.045,.235,{mat:'glow'})
}

function butaca(m,c) {
  m.box(.83,.18,.75,nogal)
  m.box(.96,.21,.86,c,0,.18,0)
  m.box(.93,.73,.19,c,0,.39,-.335)
  m.box(.65,.15,.67,c,0,.39,.095)
  for(const s of [-1,1]) {
    m.box(.17,.31,.67,c,s*.41,.39,.095)
    m.tube(.1,.1,.67,c,s*.41,.7,-.24,{r:[P/2,0,0]})
    for(const y of [.72,.96]) disco(m,s*.18,y,-.24,.035,nogal)
  }
}
function banco(m,c) {
  for(const x of [-.49,.49]) m.box(.1,.36,.48,nogal,x,0,0)
  m.box(1.22,.09,.56,'#975c38',0,.36,0)
  m.box(1.16,.1,.54,c,0,.45,0)
}
function carro(m) {
  for(const s of [-1,1]) {
    for(const z of [-.25,.25]) disco(m,s*.5,.11,z-.05,.11,tinta,.1)
    m.tube(.045,.045,1.25,oro,s*.62,.31,0)
    m.tube(.045,.045,.5,oro,s*.62,1.56,0,{r:[0,0,s*.7854]})
  }
  m.box(1.43,.09,.73,oro,0,.22,0)
  m.box(1.38,.06,.71,vino,0,.31,0)
  m.box(.58,.09,.09,oro,0,1.87,0)
  m.sph(.085,oro,0,2,0,{n:8})
  // Baúles con cinchas y una etiqueta de embarque.
  for(const [x,y,w,h,c] of [[0,.37,1.11,.39,'#884226'],[-.07,.76,.88,.31,mar],[.05,1.07,.67,.28,'#b47439']]) {
    m.box(w,h,.55,c,x,y,0)
    for(const s of [-1,1]) {
      m.box(.072,h,.04,nogal,x+s*w*.32,y,.295)
      m.box(.087,.08,.04,oro,x+s*w*.32,y+h*.56,.335)
    }
    m.box(.23,.055,.07,tinta,x,y+h*.46,.31)
  }
  m.box(.12,.18,.04,papel,.44,.46,.3,{r:[0,0,.21]})
}
function lectura(m) {
  m.box(2.8,.018,1.65,'#b08a46',4.1,.005,2)
  m.box(2.64,.016,1.49,'#733430',4.1,.023,2)
  m.at(4.1,.039,2,-.38,m=>{
    sofa(m,0,.1,0,'#386158',.98)
    m.box(.49,.04,.42,papel,0,.54,.19,{r:[0,.12,0]})
    m.box(.37,.031,.06,hierro,0,.58,.08,{r:[0,.12,0]})
    m.box(.18,.031,.17,'#8a7764',-.09,.58,.24)
  })
  m.at(5.2,.039,1.73,0,m=>{
    m.tube(.29,.2,.1,nogal)
    m.tube(.04,.04,1.52,oro,0,.1,0)
    m.sph(.13,'#ffca76',0,1.58,0,{mat:'glow',n:8})
    m.tube(.39,.21,.42,'#e7ae64',0,1.6,0,{n:12})
    m.tube(.4,.4,.06,vino,0,1.54,0,{n:12})
  })
  m.at(3.16,.039,2.26,0,m=>{
    m.tube(.21,.14,.08,hierro)
    m.tube(.06,.044,.65,oro,0,.08,0)
    m.tube(.1,.22,.14,oro,0,.73,0)
    m.tube(.18,.18,.035,tinta,0,.87,0)
  })
}
function cervezas(m) {
  for(const y of [0,.44]) {
    m.box(.88,.08,.55,nogal,0,y,0)
    for(const s of [-1,1]) {
      m.box(.065,.36,.55,nogal,s*.405,y+.08,0)
      for(const h of [.09,.26]) m.box(.75,.12,.05,y?vino:'#aa6a39',0,y+h,s*.25)
    }
  }
  for(const [x,z] of [[-.28,.09],[-.1,.1],[.21,.08],[.07,-.1],[-.24,-.11]])
    botella(m,x,.52,z,x>0?'#986038':'#296452',.49)
}

export const SALA = {
  hotel:{
    techo:m=>{
      ventilador(m,-4.7,4.5,.5,1.3)
    },
    pon:m=>{
      m.at(-5.56,0,1.8,.19,carro)
      lectura(m)
      lado(m,-8.5,-1.15,m=>{
        marco(m,'tripulacion',0,1.74,1.45,1.45,oro)
        balda(m,0,1.51,1.57)
        // Copas de la casa, una con el pie ennegrecido.
        for(const [x,h] of [[-.53,.28],[-.26,.42],[.53,.22]]) {
          m.tube(.095,.075,.06,x<0?nogal:tinta,x,1.51,.11)
          m.tube(.03,.018,h*.42,oro,x,1.57,.11)
          m.tube(.035,.106,h*.58,oro,x,1.57+h*.42,.11)
        }
      })
      lado(m,8.5,2.57,m=>{
        marco(m,'menu',0,1.37,1.02,1.36,mar)
        balda(m,0,1.22,1.28)
        botella(m,-.42,1.22,.12,mar)
        botella(m,-.27,1.22,.1,'#9b532a',.21)
      })
      m.at(-7.28,0,2.23,0,hojas)
      // Clara reserva una servilleta para envolver el pendiente suelto.
      for(let i=0;i<5;i++) m.box(.265,.032,.21,i%2?papel:'#fcf1d9',-5.35,1.09+i*.032,-1.42,{r:[0,i*.045,0]})
      m.box(.35,.032,.23,mar,-4.86,1.09,-1.41)
      m.box(.24,.015,.17,papel,-4.88,1.122,-1.41)
      m.sph(.03,oro,-4.9,1.165,-1.4,{n:7})
      m.sph(.021,'#82c6bf',-4.9,1.204,-1.4,{n:6})
      m.at(-7.7,1.6,-3.24,P/2,m=>marco(m,'boda',0,.06,.24))
      m.at(-4.95,3.22,-3.94,0,m=>{
        m.box(3.6,.12,.28,nogal,0,0,.08)
        for(const s of [-1,1]) m.box(.15,.21,.18,oro,s*1.62,-.21,.03)
      })
    },
    frente:m=>{
      entrada(m,-2.1,4,m=>perchero(m,mar,'#bc6636'))
      entrada(m,2.54,4,m=>{
        marco(m,'corcho',0,1.22,1.32,1.76)
        marco(m,'ferry',1.25,1.43,.72,.96)
      })
      entrada(m,-5,4,m=>apoyado(m,'puertoc',.92))
    },
    luces:[[5.2,1.57,1.73,'#ffbe78',.84],[-7.1,2.5,-.95,'#ffd08b',.72]], cajas:[[-7.28,2.23,.36,.36,2.9],[-5,3.73,.53,.2,1.04],
      [-5.56,1.8,.78,.5,2.09],[4.1,2,.64,.61,1.16],[5.2,1.73,.4,.4,2.06],[3.16,2.26,.22,.22,.95]]
  },
  h306:{
    techo:m=>{
      // Conducto de calefacción con abrazaderas.
      for(const x of [-2.33,-2.19]) {
        m.tube(.045,.045,4.7,'#8c6247',x,2.76,-3,{r:[P/2,0,0]})
        for(const z of [-2.1,.42,1.63]) m.box(.066,.24,.055,hierro,x,2.76,z)
      }
    },
    pon:m=>{
      // Banco de equipaje: sólo quedan la muda y los zapatos.
      m.at(-2.94,0,1.35,.22,m=>{
        banco(m,'#49655c')
        m.box(.54,.09,.38,papel,-.18,.55,0)
        m.box(.46,.08,.33,'#889ca0',-.2,.64,.01)
        for(const x of [.06,.25]) m.sph(.085,tinta,x,.085,.19,{s:[.9,1,2],n:7})
      })
      m.at(3.24,0,1.48,P/2,m=>{
        m.tube(.23,.30,.68,'#ad7446')
        for(const y of [.12,.56]) m.tube(.236+y*.103,.236+y*.103,.06,nogal,0,y,0)
        m.tube(.32,.29,.08,'#cc9858',0,.68,0)
        m.box(.32,.05,.45,papel,0,.76,.08)
        m.box(.32,.38,.05,papel,0,.38,.32)
      })
      lado(m,-4.2,1.33,m=>marco(m,'ferry',0,1.21,1.05,1.4,mar))
      lado(m,4.2,1.58,m=>{
        // Toallero de porcelana y neceser abierto.
        balda(m,0,1.56,1.04)
        botella(m,.3,1.56,.1,mar,.16)
        m.box(.33,.12,.18,'#723e2d',-.13,1.56,.14)
        m.box(.33,.15,.035,nogal,-.13,1.68,.07)
        for(const s of [-1,1]) m.box(.055,.06,.23,papel,s*.39,1.15,.055)
        m.box(.82,.038,.04,oro,0,1.16,.19)
        m.box(.43,.68,.06,'#b4c2ad',-.09,.48,.23)
        for(const y of [.54,.59]) m.box(.43,.026,.02,mar,-.09,y,.27)
      })
      m.at(-2.23,0,-2.94,0,m=>marco(m,'tormenta',0,1.34,1.1))
      pila(m,2.54,2.1,-2.86,[mar,nogal,papel],.34)
      // Sobre, papel sin firma y pluma junto al rodillo.
      m.at(2.055,.77,-2.575,-.12,m=>{
        m.box(.208,.015,.31,papel)
        m.box(.18,.015,.09,'#bd9c71',0,.015,-.085)
        for(let i=0;i<3;i++) m.box(.127-i*.015,.016,.015,nogal,-.012,.015,.003+i*.026)
        m.box(.03,.03,.15,tinta,.085,.015,.063)
      })
      m.box(.264,.018,.14,papel,-.025,2.15,-2.79,{r:[0,.22,0]})
    },
    frente:m=>{
      entrada(m,-1.93,3,m=>perchero(m,'#665446',vino))
      entrada(m,1.56,3,m=>marco(m,'calendario',0,1.24,.81,1.08))
    },
    luces:[],cajas:[
      [-2.94,1.35,.67,.42,.72],[3.24,1.48,.35,.32,.81]]
  },
  h307:{
    techo:m=>{
      lado(m,4.2,-.72,m=>{
        // Bajante y cable tendido hasta las hojas de escucha.
        for(const z of [.055,.104]) {
          m.box(.04,.86,.04,tinta,.59,2.07,z)
          m.box(2.41,.04,.04,tinta,-.615,2.93,z)
        }
        for(const x of [-1.7,-.2,.57]) m.box(.046,.07,.2,'#827255',x,2.93,.04)
      })
    },
    pon:m=>{
      // Columna de escucha y maletas de transporte del equipo.
      m.at(-3.29,0,.77,.38,m=>{
        m.box(.67,1.24,.51,nogal)
        m.box(.59,1.15,.04,hierro,0,.045,.275)
        for(const [y,r] of [[.4,.255],[.95,.15]]) {
          disco(m,0,y,.295,r,'#968766',.04)
          disco(m,0,y,.335,r*.82,tinta,.04)
          disco(m,0,y,.375,r*.33,'#607677',.04)
        }
      })
      m.at(2.96,0,1.39,-.14,m=>{
        for(const [x,y,w,c] of [[0,0,1.04,mar],[-.09,.4,.79,hierro]]) {
          m.box(w,.34,.55,c,x,y,0)
          m.box(w+.04,.06,.59,'#9f9985',x,y+.34,0)
          for(const s of [-1,1]) m.box(.08,.13,.04,oro,x+s*w*.35,y+.21,.295)
          m.box(.23,.07,.06,tinta,x,y+.15,.305)
        }
        m.tube(.23,.23,.08,'#b6ae91',-.15,.8,0,{n:12})
        m.tube(.08,.08,.035,tinta,-.15,.88,0)
      })
      lado(m,-4.2,1.34,m=>{
        marco(m,'radioc',0,1.22,1.08,1.44,hierro)
      })
      lado(m,4.2,-.72,m=>{
        // Magnetófono mural con dos carretes de distinta carga.
        m.box(1.34,.84,.18,nogal,0,1.23,.03)
        m.box(1.22,.74,.035,hierro,0,1.28,.1375)
        for(const s of [-1,1]) {
          const x=s*.29
          disco(m,x,1.78,.155,.248,'#aaab98')
          disco(m,x,1.78,.185,s<0?.2:.11,tinta)
          disco(m,x,1.78,.215,.065,oro)
          for(let i=0;i<3;i++) m.at(x,1.78,.245,0,m=>m.box(.04,.18,.02,'#babdaf',0,.025,0),0,i*2*P/3)
          m.box(.19,.082,.025,'#b3d9bd',x,1.35,.1675,{mat:'glow'})
        }
        balda(m,0,1.17,1.55)
        for(let i=0;i<4;i++) cinta(m,-.54+i*.18,1.17,.22,i===2?vino:tinta)
      })
      pila(m,3.33,.76,-2.29,[tinta,mar,tinta],.24)
      m.at(2.94,1.06,-2.14,.13,m=>cinta(m,0,0,0,vino))
      // Una única cinta vuelta contra la pared.
      m.at(.42,2.1,-2.78,P,m=>cinta(m,0,0,0,tinta))
      m.at(-2.65,0,-2.94,0,m=>marco(m,'faroc',0,1.29,.87,1.16))
      lado(m,4.2,1.52,m=>apoyado(m,'redes',.69))
    },
    frente:m=>{
      entrada(m,-2.11,3,m=>{
        // Manta prendida por las esquinas para apagar el eco.
        m.box(1.76,.09,.14,nogal,0,2.37,.01)
        for(let i=0;i<11;i++) {
          const y=.37+.035*Math.cos(i)
          m.box(.157,2.4-y,.06,i%2?'#343941':'#444b50',-.8+i*.16,y,.096)
        }
        for(const x of [-.77,0,.77]) disco(m,x,2.39,.126,.033,oro)
        m.box(1.76,.045,.02,'#916449',0,.52,.136)
      })
      entrada(m,1.54,3,m=>marco(m,'corcho',0,1.38,.8))
    },
    luces:[[3.44,1.94,-.42,'#81bfc6',.53]],cajas:[[3.97,1.52,.16,.42,.81],
      [-3.29,.77,.47,.52,1.24],[2.96,1.39,.58,.4,.92]]
  },
  bar:{
    techo:m=>{
      m.box(3.72,.08,.09,hierro,5.04,3.13,-.22)
      for(const x of [3.38,4.5,6.64]) {
        m.box(.048,.19,.05,hierro,x,3.21,-.22)
        m.box(.04,.15,.05,oro,x,2.98,-.22)
        m.at(x,2.98,-.22,0,m=>{
          m.tube(.143,.092,.29,tinta,0,-.29,0)
          m.tube(.122,.122,.022,x>5?'#72d4cd':'#ff9768',0,-.312,0,{mat:'glow'})
        },.47)
      }
    },
    pon:m=>{
      m.at(-6.52,0,2.85,.06,cervezas)
      m.at(-5.15,0,3.35,-.04,m=>{
        banco(m,vino)
        // Abrigos amontonados; la estola de Rox roza el suelo.
        for(const [x,y,c] of [[-.23,.55,'#674232'],[.22,.55,mar],[0,.77,'#ab5032']])
          m.sph(.15,c,x,y+.12,0,{n:7,s:[2.35,1,1.75]})
        m.box(.19,.52,.09,'#e2ae69',-.17,.18,.29)
        m.box(.21,.08,.45,'#e2ae69',-.17,.7,.11)
      })
      lado(m,-7.25,-.29,m=>{
        marco(m,'jazz',0,1.19,1.38,1.84,vino)
      })
      lado(m,7.25,-.63,m=>{
        marco(m,'discos',0,1.28,1.03,1.03,hierro)
        for(const [x,y] of [[.8,2.21],[-.78,1.61]]) {
          disco(m,x,y,-.06,.194,tinta,.09)
          disco(m,x,y,.03,.07,oro)
        }
      })
      // Candilejas en arco sobre el terciopelo, con una bombilla fundida.
      for(let i=0;i<=16;i++) {
        const a=(i-8)*.152
        const x=4.44+1.87*Math.sin(a), y=1.07+1.87*Math.cos(a)
        disco(m,x,y,-3.7,.079,oro,.23)
        m.sph(.059,i===5?hierro:'#ffc572',x,y,-3.45,{n:6,mat:i===5?undefined:'glow'})
      }
      botella(m,-4.94,1.14,-1.62,mar,.34)
      botella(m,-4.77,1.14,-1.54,'#985230',.22)
      m.tube(.05,.085,.23,'#bdb39c',-4.59,1.14,-1.67)
      // La copa de Rox conserva una marca de carmín.
      m.tube(.044,.056,.112,'#be9675',-1.09,1.14,-1.66)
      m.box(.048,.023,.022,vino,-1.09,1.24,-1.606)
      m.box(.21,.021,.18,papel,-1.32,1.14,-1.62,{r:[0,.17,0]})
      m.tube(.105,.105,.049,hierro,4.99,.77,2.47)
      m.tube(.078,.078,.016,'#866c5e',4.99,.819,2.47)
    },
    frente:m=>{
      entrada(m,-3.21,3.8,m=>{
        marco(m,'partitura',0,1.27,.84,1.12,vino)
        for(const s of [-1,1]) {
          m.box(.12,1.32,.08,nogal,s*.59,1.17,-.02)
          for(let i=0;i<6;i++) m.sph(.046,'#ffba72',s*.59,1.3+i*.21,.043,{mat:'glow',n:6})
        }
      })
      entrada(m,4.7,3.8,m=>perchero(m,vino,'#c79246'))
    },
    luces:[[4.06,2.34,-3.05,'#ff8769',.82],[-6.4,2.13,-.18,'#e58755',.54]],cajas:[
      [-6.52,2.85,.48,.33,1.04],[-5.15,3.35,.65,.38,1.04]]
  },
  despacho:{
    techo:m=>{
      ventilador(m,-2,3.3,.83,.96)
    },
    pon:m=>{
      m.at(3.05,0,1.31,-.31,m=>butaca(m,'#883f30'))
      // Globo de biblioteca, ecuador de latón.
      m.at(-2.76,0,1.49,0,m=>{
        m.tube(.37,.28,.12,nogal)
        m.tube(.095,.06,.57,oro,0,.12,0)
        m.tube(.12,.25,.12,nogal,0,.69,0)
        m.sph(.45,'#457775',0,1.2,0,{n:12})
        m.at(0,1.2,0,0,m=>{
          m.tube(.466,.466,.045,oro,0,-.0225,0,{n:16})
          for(const [x,y,z,r] of [[-.15,.17,.34,.16],[.18,-.13,.36,.12],[.12,-.26,.29,.09]])
            m.sph(r,'#bea064',x,y,z,{n:6})
        },0,-.34)
      })
      lado(m,-4.5,-1.68,m=>marco(m,'carta',0,1.22,1.34,1.34,oro))
      lado(m,4.5,.38,m=>{
        marco(m,'bodegon',0,1.2,1.44)
      })
      // Mueble bar de raíz de nogal, con llave y tres decantadores.
      m.at(-4.09,0,1.88,P/2,m=>{
        m.box(1.18,.12,.43,tinta,0,0,0)
        m.box(1.26,.79,.51,nogal,0,.12,0)
        m.box(1.33,.06,.57,'#794932',0,.91,0)
        for(const s of [-1,1]) {
          m.box(.57,.68,.04,'#693928',s*.302,.18,.275)
          disco(m,s*.085,.64,.295,.036,oro)
        }
        m.box(.79,.032,.39,oro,-.12,.97,0)
        m.box(.74,.016,.34,mar,-.12,1.002,0)
        for(const [x,h,c] of [[-.36,.34,'#ae6936'],[-.18,.24,mar],[.02,.28,'#773a24']])
          botella(m,x,1.018,-.05,c,h)
        m.tube(.052,.059,.107,'#c3ab82',.4,.97,.12)
      })
      // Expediente cerrado a escuadra y una foto boca abajo.
      pila(m,-.445,.83,-1.32,[mar,vino,nogal])
      m.box(.19,.024,.26,papel,.02,.85,-1.41)
      m.box(.165,.018,.233,'#76503b',.02,.874,-1.41)
      m.box(.083,.016,.024,tinta,.02,.892,-1.47)
      m.box(.018,.018,.21,oro,.21,.85,-1.43)
      m.at(-1.48,0,-3.04,0,m=>marco(m,'tripulacion',0,1.55,.66))
      m.at(3.39,0,-3.04,0,m=>marco(m,'puertoc',0,1.65,1.1,1.1,oro))
    },
    frente:m=>{
      entrada(m,2.47,3.1,m=>{
        marco(m,'tormenta',0,1.25,1.27,1.27,oro)
      })
      entrada(m,-1.97,3.1,m=>perchero(m,tinta,mar))
      entrada(m,-3.58,3.1,m=>apoyado(m,'boda',.72))
    },
    luces:[[-3.32,1.81,1.65,'#ffb96c',.71]],cajas:[[-4.09,1.88,.3,.67,.97],[-3.58,2.85,.43,.17,.84],
      [3.05,1.31,.63,.58,1.12],[-2.76,1.49,.47,.5,1.65]]
  }
}
