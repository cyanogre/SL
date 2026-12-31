// Octubre. Coordenadas relativas al paño, con el exterior hacia +Z.
const nogal='#4a3427', roble='#8d6a48', teca='#6b3a2a', laton='#c9a24a',
  tinta='#1f2226', hierro='#33383c', papel='#e6dabb', mar='#376662',
  vino='#923e30', pino='#294739', miel='#d98532', cuerda='#ab8856'
const par=[-1,1], pi=Math.PI
const caja=(m,x,y,z,w,h,d,c)=>m.box(w,h,d,c,x,y,z,{j:0})
const cilindro=(m,x,y,z,a,b,h,c,n=6)=>m.tube(a,b,h,c,x,y,z,{n,j:0})
function trazo(m,x,y,u,v,z,r,c){
  m.tube(r,r,Math.hypot(u-x,v-y),c,x,y,z,{n:5,r:[0,0,Math.atan2(x-u,v-y)]})
}
const frente=fn=>(m,w,d)=>m.at(0,0,d/2,0,m=>fn(m,w,d))
function lado(m,w,d,s,fn){
  m.at(s*w/2,0,-d/2,s*pi/2,fn)
}

// Carteleras con vierteaguas y chinchetas.
function cartel(m,x,y,k,a,c=nogal,z=0){
  const h=a*(['nacar','redes','azulejo','rasgados','boda','tripulacion','tormenta','sombreros','escaparate'].includes(k)?1:4/3)
  caja(m,x,y-.055,z+.045,a+.11,h+.11,.09,c)
  m.lamina(k,a,h,x,y,z+.107,'#ffffff')
  caja(m,x,y+h+.045,z+.08,a+.17,.045,.18,hierro)
  for(const s of par) caja(m,x+s*(a/2-.045),y+h-.065,z+.115,.032,.032,.027,laton)
}
function luz(m,x,y,c,z=0){
  caja(m,x,y-.13,z+.04,.15,.31,.08,hierro)
  caja(m,x,y+.06,z+.24,.055,.055,.39,hierro)
  cilindro(m,x,y-.08,z+.4,.045,.045,.16,laton)
  cilindro(m,x,y-.19,z+.4,.22,.067,.12,c)
  m.sph(.103,'#ffcd76',x,y-.218,z+.4,{n:6,mat:'glow'})
  cilindro(m,x,y-.33,z+.4,.066,.09,.04,hierro)
}
function correo(m,x,y,c){
  caja(m,x,y,.105,.44,.42,.21,c)
  caja(m,x,y+.4,.13,.51,.055,.27,hierro)
  caja(m,x,y+.29,.217,.34,.047,.024,tinta)
  caja(m,x,y+.3,.242,.245,.12,.024,papel)
  caja(m,x,y+.12,.223,.2,.075,.028,laton)
  caja(m,x,y+.04,.23,.035,.04,.042,tinta)
}
// Línea telefónica floja, aisladores de loza y caja de empalmes.
function linea(m,a,b,y,f){
  for(const x of [a,b]){
    caja(m,x,y-.16,.12,.08,.08,.25,hierro)
    cilindro(m,x,y-.09,.2,.05,.05,.14,papel)
    cilindro(m,x,y-.02,.2,.072,.072,.04,mar)
  }
  const X=i=>a+(b-a)*i/6, Y=i=>y-f*i*(6-i)/9
  for(let i=0;i<6;i++) trazo(m,X(i),Y(i),X(i+1),Y(i+1),.22,.019,tinta)
  caja(m,a,y-.55,.085,.24,.32,.17,hierro)
  caja(m,a,y-.1-.16,.17,.04,.26,.04,tinta)
  for(let i=0;i<3;i++) caja(m,a,y-.49+i*.056,.18,.16,.022,.028,tinta)
}
function jardin(m,x,y,c,flor){
  for(const s of par) caja(m,x+s*.38,y-.08,.22,.07,.09,.45,hierro)
  caja(m,x,y,.285,1.09,.21,.32,c)
  caja(m,x,y+.18,.285,1.16,.055,.36,roble)
  caja(m,x,y+.23,.285,1.04,.023,.28,nogal)
  for(let i=0;i<5;i++){
    const u=x+(i-2)*.205,h=[.14,.29,.17,.23,.11][i]
    for(const s of par) m.box(.096,h,.093,s<0?pino:'#737331',u,y+.24,.28,{r:[s*.28,0,s*.59]})
    m.sph(.084,i===2?miel:flor,u-.035,y+.23+h,.26,{n:5,s:[1,.83,1]})
  }
}
function botella(m,x,y,z,c){
  cilindro(m,x,y,z,.061,.061,.2,c)
  cilindro(m,x,y+.2,z,.061,.032,.05,c)
  cilindro(m,x,y+.25,z,.032,.032,.07,c)
  cilindro(m,x,y+.32,z,.038,.038,.023,vino)
  caja(m,x,y+.059,z+.059,.078,.089,.016,c===papel?mar:papel)
}
function cajon(m,x,y,z,c,carga){
  caja(m,x,y,z,.7,.055,.46,nogal)
  for(const s of par){
    caja(m,x+s*.317,y+.055,z,.066,.32,.39,roble)
    for(let i=0;i<3;i++) caja(m,x,y+.055+i*.11,z+s*.21,.7,.09,.04,i===1?c:roble)
  }
  if(carga==='fruta'){
    caja(m,x,y+.055,z,.56,.16,.37,nogal)
    for(let i=0;i<5;i++) m.sph(.122,i%2?vino:miel,x+(i%3-1)*.18+(i>2?.085:0),y+.326+(i>2?.075:0),z+(i>2?.078:-.06),{n:5})
  }else if(carga){
    caja(m,x,y+.055,z,.56,.11,.37,nogal)
    for(const s of [-1,0,1]) botella(m,x+s*.17,y+.165,z,carga)
  }
}
function tonel(m,x,z,c,y=-.5){
  cilindro(m,x,y,z,.29,.34,.68-y,c,8)
  cilindro(m,x,.68,z,.34,.3,.32,c,8)
  for(const [h,r] of [[.26,.342],[.655,.353],[.915,.326]]) cilindro(m,x,h,z,r,r,.055,hierro,8)
  cilindro(m,x,1,z,.056,.056,.028,nogal)
}
function banco(m,x,c,y=-.5){
  const h=y<0?.62:y+.46
  for(const s of par){
    for(const z of [.21,.58]) caja(m,x+s*.63,y,z,.093,h-y,.093,hierro)
    caja(m,x+s*.63,h,.21,.07,y<0?.48:.31,.07,hierro)
    caja(m,x+s*.63,h-.066,.39,.11,.066,.52,hierro)
  }
  for(let i=0;i<3;i++) caja(m,x,h,.31+i*.147,1.62,.058,.134,c)
  for(let i=0;i<(y<0?2:1);i++) caja(m,x,h+.17+i*.165,.272,1.62,.139,.055,i?c:roble)
}
// Aros en el plano vertical. El cabo queda recogido en un gancho.
function aro(m,x,y,z,r,g,c,n=12){
  for(let i=0;i<n;i++){
    const a=i*2*pi/n,b=(i+1)*2*pi/n
    trazo(m,x+r*Math.cos(a),y+r*Math.sin(a),x+r*Math.cos(b),y+r*Math.sin(b),z,g,c)
  }
}
function cabo(m,x,y,c=cuerda){
  caja(m,x,y+.225,.155,.072,.075,.31,hierro)
  for(let i=0;i<3;i++) aro(m,x,y,.09+i*.073,.29,.041,c,8)
  trazo(m,x+.26,y+.12,x+.34,y-.49,.23,.032,c)
  cilindro(m,x+.34,y-.52,.23,.052,.05,.09,vino)
}
function bici(m,x,c){
  // Dos ménsulas sostienen el cuadro por encima del barro.
  m.at(x,.49,.44,0,m=>{
    for(const s of par){
      const u=s*.54
      aro(m,u,.33,0,.32,.035,tinta,10)
      for(let i=0;i<3;i++){
        const a=.31*Math.cos(i*pi/3),b=.31*Math.sin(i*pi/3)
        trazo(m,u-a,.33-b,u+a,.33+b,0,.016,hierro)
      }
      caja(m,u,.304,-.215,.05,.05,.46,hierro)
    }
    for(const p of [[-.54,.33,-.18,.69],[-.54,.33,0,.25],[0,.25,-.23,.81],[-.18,.69,.37,.69],[0,.25,.4,.57],[.54,.33,.31,.91]]) trazo(m,...p,.025,.029,c)
    caja(m,-.24,.79,.025,.27,.067,.15,nogal)
    caja(m,.31,.9,.025,.046,.046,.48,hierro)
    aro(m,0,.25,.065,.105,.022,laton,8)
    caja(m,.52,.68,.026,.36,.245,.31,roble)
    caja(m,.55,.883,.026,.36,.045,.33,nogal)
  })
}
// Maletas de fibra con cantoneras, una aún sin recoger.
function maleta(m,x,y,z,c){
  caja(m,x,y,z,.76,.39,.32,c)
  for(const s of par){
    caja(m,x+s*.23,y-.002,z,.053,.4,.34,nogal)
    caja(m,x+s*.23,y+.24,z+.18,.067,.068,.028,laton)
    caja(m,x+s*.09,y+.39,z,.03,.083,.03,hierro)
  }
  caja(m,x,y+.46,z,.21,.03,.03,hierro)
  caja(m,x+.08,y+.14,z+.17,.13,.092,.026,papel)
}
function tablas(m,x,n,c){
  for(let i=0;i<n;i++){
    const h=1.25+.22*((i*2)%3)
    m.box(.182,h,.075,i%2?roble:c,x+i*.205,.343,.04+h*.228,{r:[-.23,0,0]})
  }
}
function repisa(m,x,y,c){
  // Estante mural de reparto.
  for(const s of par) caja(m,x+s*.34,y-.19,.16,.065,.19,.32,hierro)
  caja(m,x,y,.22,.94,.065,.44,c)
  for(let i=0;i<3;i++) botella(m,x-.26+i*.17,y+.065,.23,papel)
  caja(m,x+.29,y+.065,.22,.22,.145,.26,roble)
  caja(m,x+.29,y+.21,.22,.23,.03,.27,papel)
}
// Desde el marco frontal, girar hacia el patio.
const patio=(m,d,fn)=>m.at(0,0,-d,pi,fn)

// Farol de vidrio ámbar suspendido de una escuadra.
function farol(m,x,y,c){
  caja(m,x,y-.23,.06,.17,.43,.12,hierro)
  caja(m,x,y,.43,.09,.085,.86,hierro)
  m.at(x,y,.08,pi/2,m=>trazo(m,0,-.21,-.36,.03,0,.04,laton))
  cilindro(m,x,y-.22,.65,.035,.035,.23,hierro)
  cilindro(m,x,y-.37,.65,.245,.07,.16,c,6)
  cilindro(m,x,y-.79,.65,.16,.2,.42,'#ffbd59',6)
  for(const a of par) for(const b of par)
    caja(m,x+a*.125,y-.8,.65+b*.125,.04,.45,.04,hierro)
  cilindro(m,x,y-.86,.65,.14,.215,.09,hierro,6)
  m.sph(.07,'#ffcf74',x,y-.87,.65,{n:5,mat:'glow'})
}

// Cuatro bandas de lona, sin disco de fondo.
function salvavidas(m,x,y){
  caja(m,x,y+.32,.135,.09,.08,.27,hierro)
  for(let i=0;i<12;i++)
    m.at(x,y,.19+.018*(i%2),0,m=>caja(m,0,.30,0,.245,.16,.16,i%3?papel:'#c33f20'),0,i*pi/6)
}

// Leñera elevada sobre el barro. Testas claras y chapa de lluvia.
function lena(m,x,c){
  for(const a of par){
    caja(m,x+a*.56,-.5,.39,.095,1.56,.51,nogal)
    caja(m,x,.51,.39+a*.21,1.32,.09,.09,roble)
  }
  for(let j=0;j<3;j++) for(let i=0;i<6-j%2;i++){
    const u=x+(i-2.5+j%2*.5)*.17,h=.685+j*.147
    m.at(u,h,.13,0,m=>{
      cilindro(m,0,0,0,.086,.086,.55,[roble,teca,cuerda,nogal][(i+j)%4],8)
    },pi/2)
  }
  caja(m,x,1.06,.41,1.42,.08,.73,c)
}

function escalera(m,x,c){
  m.at(x,-.5,.75,0,m=>{
    for(const a of par) caja(m,a*.27,0,0,.088,3.68,.09,c)
    for(let i=0;i<9;i++) caja(m,0,.68+i*.34,0,.46,.07,.073,i===6?teca:roble)
    for(const a of par) caja(m,a*.27,3.45,0,.1,.1,.11,hierro)
  },-.193)
}

function parra(m,x,c){
  for(const a of [-1,0,1]) caja(m,x+a*.31,.57,.045,.06,2.39,.09,roble)
  for(let j=0;j<7;j++){
    const y=.66+j*.365
    caja(m,x,y,.123,.95,.055,.067,nogal)
    for(let i=0;i<5;i++){
      if((j*3+i)%7<2) continue
      const u=x+(i-2)*.175
      m.box(.19,.23,.14,[pino,'#687037',c,'#47552a'][(j+i*3)%4],u,y-.09,.195,
        {r:[.18,0,(i+j)%2?.55:-.52]})
    }
  }
}

// Ropa entre dos tornapuntas sobre el paño ciego.
function tendedero(m,x,c){
  for(const a of par){
    caja(m,x+a*.85,2.49,.24,.075,.075,.48,hierro)
    caja(m,x+a*.85,2.32,.04,.11,.32,.08,hierro)
    trazo(m,x+a*.85,2.53,x,2.39,.44,.022,cuerda)
  }
  for(const [u,w,h,t] of [[-.56,.42,.58,c],[-.01,.57,1.03,papel],[.56,.37,.75,mar]]){
    const y=2.39+Math.abs(u)*.165
    caja(m,x+u,y-h,.44,w,h,.055,t)
    caja(m,x+u,y-h+.09,.48,w,.065,.035,t===papel?c:papel)
    for(const a of par) caja(m,x+u+a*w*.34,y-.07,.47,.045,.15,.06,roble)
  }
}

export const FACHADA={
  0:frente((m,w,d)=>{ // Medianoche
    farol(m,-3.42,2.87,vino)
    tonel(m,-2.98,.54,teca)
    botella(m,-3.12,1,.55,pino)
    botella(m,-2.86,1,.63,'#805326')

    caja(m,-2.21,-.5,.52,.65,.98,.42,nogal)
    cajon(m,-2.21,.48,.52,vino,pino)
    lado(m,w,d,-1,m=>{
      cartel(m,0,1.02,'jazz',1.08,vino)
      luz(m,0,2.91,mar)
      cartel(m,-2.88,1.18,'rasgados',.79)
    })
  }),
  1:frente((m,w,d)=>{ // Lasalle
    farol(m,7.38,3.23,mar)
    banco(m,-6.65,mar)
    maleta(m,-6.98,.678,.455,teca)
    maleta(m,-6.12,.678,.455,'#876333')
    jardin(m,5.85,.69,pino,vino)
    jardin(m,8.92,.69,pino,'#bb692b')
    lado(m,w,d,1,m=>{
      cartel(m,1.5,1.03,'sombreros',1.22,teca)
      luz(m,1.5,2.77,vino)
      cartel(m,-1.5,1.16,'escaparate',1.07,mar)
    })
  }),
  2:frente((m,w,d)=>{ // Guardia de noche
    banco(m,2.47,'#405353')
    caja(m,2.95,.678,.49,.37,.046,.255,papel)
    caja(m,2.91,.724,.49,.35,.022,.23,'#b8aa88')
    lado(m,w,d,1,m=>{
      cartel(m,0,1.17,'corcho',.99,hierro)
      correo(m,-2.99,1.23,'#335268')
      linea(m,3.21,-3.18,3.22,.18)
    })
  }),
  3:frente((m,w,d)=>{ // La entrega de Benny
    cajon(m,-2.17,.48,.48,pino,'fruta')
    caja(m,-2.17,-.5,.48,.66,.98,.43,teca)
    lado(m,w,d,1,m=>{
      cartel(m,0,1.04,'menu',1.06,pino)
      luz(m,0,2.9,vino)
      cartel(m,2.77,1.34,'nacar',.82,vino)
      repisa(m,-1.77,.69,mar)
    })
  }),
  4:frente((m,w,d)=>{ // Espera junto al camino
    banco(m,1.55,pino)
    jardin(m,-3,.83,mar,'#cd9141')
    lado(m,w,d,-1,m=>{
      cartel(m,0,.92,'azulejo',1.69,mar)
      luz(m,0,3.07,laton)
      bici(m,-1.99,mar)
    })
  }),
  5:frente((m,w,d)=>{ // Último programa
    for(const s of par) lado(m,w,d,s,m=>{
      cartel(m,0,.92,s===1?'cine':'rasgados',1.25,vino)
      luz(m,0,2.99,laton)
      if(s===1) cartel(m,-2.99,1.27,'feria',.76)
    })
    banco(m,4.23,teca)
  }),
  6:frente((m,w,d)=>{ // El práctico del puerto
    patio(m,d,m=>{tendedero(m,-2.1,vino);lena(m,2.44,mar)})
    lado(m,w,d,-1,m=>salvavidas(m,0,1.86))
    cajon(m,-2.24,.345,.5,mar,pino)
    lado(m,w,d,1,m=>{
      cartel(m,0,1.24,'redes',1.24,mar)
      cabo(m,2.36,1.72)
      tonel(m,-1.4,.46,roble)
    })
  }),
  7:frente((m,w,d)=>{ // Casa del monte, sin galería
    patio(m,d,m=>{lena(m,-1.94,pino);parra(m,1.73,'#aa5828')})
    lado(m,w,d,1,m=>correo(m,-1.41,1.32,vino))
    luz(m,-1.15,2.84,pino)
    jardin(m,2.15,.81,teca,miel)
    lado(m,w,d,-1,m=>{cabo(m,1.36,1.73);tonel(m,-1.32,.46,nogal)})
  }),
  8:frente((m,w,d)=>{ // Semilleros y flores tardías
    patio(m,d,m=>{parra(m,-2.3,'#bd7431');tonel(m,-1.33,.48,mar);tendedero(m,2.25,miel)})
    jardin(m,-2.64,.846,mar,'#ae4535')
    cajon(m,-1.55,.345,.49,roble,'fruta')
    lado(m,w,d,1,m=>{
      bici(m,1.62,vino)
      cartel(m,0,1.6,'boda',.91,teca)
    })
  }),
  9:frente((m,w,d)=>{ // Pensión, desayuno a domicilio
    patio(m,d,m=>{tendedero(m,-1.96,vino);tonel(m,2.68,.46,teca)})
    lado(m,w,d,-1,m=>repisa(m,0,.78,mar))
    repisa(m,2.37,.716,vino)
    lado(m,w,d,1,m=>{
      cartel(m,0,1.16,'ferry',.86,mar)
      correo(m,2.48,1.32,mar)
    })
  }),
  10:frente((m,w,d)=>{ // Mudanza interrumpida
    patio(m,d,m=>{escalera(m,1.94,'#ba884f');tonel(m,-2.33,.48,nogal)})
    lado(m,w,d,-1,m=>lena(m,1.44,hierro))
    tablas(m,-2.78,2,nogal)
    maleta(m,1.88,.345,.46,mar)
    botella(m,2.44,.345,.47,pino)
    lado(m,w,d,1,m=>linea(m,-2.31,2.31,3.18,.2))
  }),
  11:frente((m,w,d)=>{ // Carpintero
    patio(m,d,m=>{lena(m,-1.76,teca);escalera(m,2.31,mar)})
    lado(m,w,d,-1,m=>escalera(m,0,roble))
    tablas(m,2.37,1,mar)
    cajon(m,1.63,.345,.5,nogal)
    lado(m,w,d,1,m=>{
      tonel(m,-1.35,.46,nogal)
      cabo(m,0,1.94,'#997046')
    })
  }),
  12:frente((m,w,d)=>{ // Observador de tormentas
    patio(m,d,m=>{
      cartel(m,1.71,.95,'tormenta',1.61,mar)
      luz(m,1.71,3.04,laton)
      escalera(m,-2.23,roble)
    })
    lado(m,w,d,-1,m=>correo(m,0,1.38,mar))
    cajon(m,-2.25,.345,.47,teca,pino)
    lado(m,w,d,1,m=>{
      cartel(m,0,1.31,'mareas',.77,mar)
      luz(m,0,2.75,hierro)
      tonel(m,1.34,.46,mar)
    })
  }),
  13:frente((m,w,d)=>{ // La casa tras la verja
    patio(m,d,m=>{parra(m,-2.34,'#954627');lena(m,1.76,hierro)})
    lado(m,w,d,-1,m=>correo(m,0,1.47,'#653543'))
    luz(m,1.24,2.51,'#653543')
    banco(m,1.91,nogal,.345)
    lado(m,w,d,1,m=>{
      cartel(m,0,1.38,'santa',.74,nogal)
      jardin(m,0,.83,tinta,'#97352a')
      linea(m,-2.36,2.36,3.23,.17)
    })
  }),
  14:frente((m,w,d)=>{ // Feria cerrada
    patio(m,d,m=>{salvavidas(m,-1.69,1.75);tonel(m,-1.69,.46,mar)})
    lado(m,w,d,-1,m=>escalera(m,1.51,vino))
    cajon(m,-1.74,.345,.49,vino)
    lado(m,w,d,1,m=>{
      cartel(m,-1.38,1.16,'feria',.78,vino)
      cabo(m,1.55,1.67,'#9b4932')
      luz(m,-1.38,2.76,mar)
    })
  }),
  15:frente((m,w,d)=>{ // Radio, acometida y recambios
    linea(m,4.73,-4.77,3.17,.23)
    correo(m,-1.61,1.33,hierro)
    lado(m,w,d,1,m=>{
      cartel(m,0,1.06,'radioc',1.04,hierro)
      luz(m,0,2.86,vino)
      cabo(m,-2.46,1.63,tinta)
    })
  }),
  16:frente((m,w,d)=>{ // Almacén de nasas
    cartel(m,2.82,1.35,'redes',1.38,nogal)
    tonel(m,3.54,.48,teca)
    tonel(m,2.76,.52,roble)
    cabo(m,-2.38,1.75)
    luz(m,-3.51,2.81,hierro)
    lado(m,w,d,1,m=>bici(m,0,pino))
  })
}

// Huellas locales, también para los bultos sobre las tarimas.
export const CHOCA={
  0:[[-2.98,4.04,.35,.35,1.34],[-2.21,4.02,.35,.23,1.01]],
  1:[[-6.65,4.92,.81,.25,1.14]],
  2:[[2.47,4.12,.81,.25,1.1]],
  3:[[-2.17,3.98,.35,.23,1]],
  4:[[1.55,3.92,.81,.25,1.1]],
  5:[[4.23,4.12,.81,.25,1.1]],
  6:[[-2.24,3.5,.35,.23,.86],[4.46,1.4,.35,.35,1.03],[-2.44,-3.41,.71,.37,1.14]],
  7:[[-3.71,-1.32,.35,.35,1.03],[1.94,-2.91,.71,.37,1.14]],
  8:[[-1.55,3.69,.35,.23,1.01],[1.33,-3.68,.35,.35,1.03]],
  9:[[-2.68,-3.46,.35,.35,1.03]],
  10:[[-2.68,2.95,.21,.25,2.03],[1.88,3.16,.38,.17,.835],[-1.94,-3.1,.32,.4,3.12],[2.33,-3.18,.35,.35,1.03],[-3.41,1.44,.37,.71,1.14]],
  11:[[2.37,2.9,.11,.2,1.6],[1.63,3.2,.35,.23,.72],[3.46,1.35,.35,.35,1.03],[1.76,-3.11,.71,.37,1.14],[-2.31,-3.1,.32,.4,3.12],[-3.4,0,.4,.32,3.12]],
  12:[[-2.25,3.07,.35,.23,.86],[3.46,-1.34,.35,.35,1.03],[2.23,-3,.32,.4,3.12]],
  13:[[1.91,3.22,.81,.25,1.12],[-1.76,-3.21,.71,.37,1.14]],
  14:[[-1.74,2.79,.35,.23,.72],[1.69,-2.76,.35,.35,1.03],[-3.1,1.51,.4,.32,3.12]],
  15:[],
  16:[[3.54,4.48,.35,.35,1.03],[2.76,4.52,.35,.35,1.03]]
}
