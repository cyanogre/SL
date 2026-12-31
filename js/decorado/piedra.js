import { letrero } from '../arquitectura.js';

const P = Math.PI, nogal = '#4a3427', roble = '#8d6a48', oro = '#c9a24a',
  tinta = '#1f2226', hierro = '#33383c', papel = '#e6dabb', lacre = '#993f32',
  mar = '#356560', vino = '#502531', cuerda = '#b29260';
const b = (m,w,h,d,c,x,y,z,a=0) => m.box(w,h,d,c,x,y,z,{j:0,r:[0,0,a]});
const t = (m,r,R,h,c,x,y,z,a=0,n=8) => m.tube(r,R,h,c,x,y,z,{j:0,n,r:[a,0,0]});
const disco = (m,r,c,x,y,z,d=.03) => t(m,r,r,d,c,x,y,z,P/2,12);
const lado = (m,x,z,fn) => m.at(x,0,z,-Math.sign(x)*P/2,fn);
const entrada = (m,x,z,fn) => m.at(x,0,z-.06,P,q=>q.at(0,0,-.06,0,fn));

// El origen local es la cara del muro. La moldura dorada queda a la vista.
function marco(m,k,x,y,w,h,c=nogal) {
  b(m,w+.16,h+.16,.07,c,x,y-.08,.035);
  b(m,w+.06,h+.06,.03,oro,x,y-.03,.085);
  m.lamina(k,w,h,x,y,.115,'#fff6e4');
  if(['santa','tormenta','boda','tripulacion','carta'].includes(k)){
    const alto=y+h+.12;
    b(m,.08,.14,.31,nogal,x,alto-.09,.155);
    b(m,w*.57,.095,.16,oro,x,alto-.045,.31);
    m.box(w*.44,.044,.08,'#ffde92',x,alto-.089,.33,{mat:'glow',j:0});
  }
}
function tomo(m,x,y,z,c,a=0) {
  m.at(x,y,z,a,q=>{
    b(q,.28,.065,.2,c,0,0,0);
    b(q,.24,.032,.032,papel,.005,.016,.105);
    b(q,.04,.03,.25,lacre,.065,.065,.025);
  });
}
// Tramos rectos de cabo o de tubo, incluidos los codos.
function tramo(m,x,y,X,Y,z,g,c) {
  b(m,g,Math.hypot(X-x,Y-y),g,c,x,y,z,Math.atan2(x-X,Y-y));
}
function aro(m,x,y,z,r,g,c,alto=1) {
  for(let i=0;i<16;i++){
    const a=i*P/8, u=a+P/8;
    tramo(m,x+r*Math.cos(a),y+r*alto*Math.sin(a),x+r*Math.cos(u),y+r*alto*Math.sin(u),z,g,
      Array.isArray(c)?c[(i+1>>1)%2]:c);
  }
}
function percha(m,x,y,c) {
  b(m,.08,.13,.22,oro,x,y-.09,.11);
  b(m,.35,.91,.13,c,x,y-1.02,.155);
  for(const s of [-1,1]){
    tramo(m,x+s*.11,y-.16,x+s*.26,y-.78,.17,.125,c);
    tramo(m,x+s*.14,y-.14,x,y-.36,.232,.038,roble);
  }
  b(m,.055,.6,.035,nogal,x,y-.96,.23);
  for(let i=0;i<3;i++) disco(m,.032,oro,x,y-.43-i*.14,.245,.032);
}

// Exvotos suspendidos de las vigas originales, con velas de paños escalonados.
function barco(m,x,y,z,a,l,c) {
  m.at(x,y,z,a,q=>{
    b(q,l*.78,.15,.31,nogal,0,0,0);
    b(q,l,.105,.35,c,0,.15,0);
    b(q,l+.06,.04,.38,roble,0,.255,0);
    for(const s of [-1,1]){
      const u=s*l*.23, h=s<0?1.16:.93;
      b(q,.04,5.1-y-.295,.04,tinta,u,.295,0);
      b(q,.045,h-.295,.045,nogal,u,.295,0);
      b(q,l*.42,.036,.045,roble,u,h-.12,.04);
      for(let i=0;i<4;i++)
        b(q,l*(.27+.044*i),(h-.49)/4,.035,s<0?papel:'#c6ac7c',u,h-.12-(i+1)*(h-.49)/4,.079);
      b(q,.21,.105,.03,lacre,u+.105,h-.105,.025);
      for(let i=-1;i<=1;i++) disco(q,.031,oro,u+i*.13,.2,.175,.032);
    }
  });
}
function capilla(m) {
  m.at(0,0,-5.5,0,q=>marco(q,'santa',-3.53,1.68,1.53,2.04));
  lado(m,-5,-1.76,q=>{
    marco(q,'vidriera',0,1.79,1.2,1.2);
    b(q,1.54,.11,.24,roble,0,1.44,.12);
    for(let i=0;i<5;i++) t(q,.064,.061,[.16,.11,.29,.19,.12][i],i===2?lacre:papel,i*.19-.38,1.55,.136);
  });
  lado(m,5,1.15,q=>{
    b(q,1.48,1.95,.09,nogal,0,1.29,.045);
    b(q,1.34,1.8,.04,'#324543',0,1.36,.11);
    for(const [i,n] of ['EN EL MAR','J. VIDAL','P. RIVAS','L. SOTO'].entries())
      letrero(q,n,0,2.89-i*.32,.145,i ? .15 : .2,{bg:'#324543',fg:'#dec384'});
    b(q,.84,.14,.032,'#69553b',0,1.55,.143);
    for(const x of [-.37,.37]) disco(q,.034,oro,x,1.62,.159);
  });
  // Paños litúrgicos, misal y cáliz.
  b(m,.65,.032,.66,vino,-1.6,1.38,-4.26);
  b(m,.65,.03,.036,oro,-1.6,1.412,-3.96);
  tomo(m,-1.72,1.412,-4.124,vino,-.14);
  t(m,.082,.03,.06,oro,-1.41,1.412,-4.26);
  t(m,.03,.03,.09,oro,-1.41,1.472,-4.26);
  t(m,.035,.092,.127,oro,-1.41,1.562,-4.26);
  tomo(m,-3.34,.51,1.88,mar,.12);
  tomo(m,-3.37,.575,1.87,nogal,-.16);
  // Ramos de duelo y cepillo con ranura de latón.
  for(const [x,z,h] of [[-4.22,-4.6,1.12],[4.12,-4.43,.84]]){
    t(m,.37,.3,.14,nogal,x,0,z);
    t(m,.24,.16,h-.24,roble,x,.14,z);
    t(m,.32,.35,.1,oro,x,h-.1,z);
    t(m,.19,.29,.37,mar,x,h,z);
    for(let i=-2;i<=2;i++){
      const X=x+i*.21,Y=h+1.02-i*i*.088;
      tramo(m,x,h+.34,X,Y,z,.067,'#425539');
      m.sph(.17,i===1?lacre:papel,X,Y,z,{n:6,s:[1,.86,.92]});
      disco(m,.062,oro,X,Y,z+.13);
    }
  }
  m.at(3.42,0,4.04,0,q=>{
    b(q,.82,.12,.48,nogal,0,0,0);
    b(q,.69,.79,.39,'#754431',0,.12,0);
    b(q,.8,.1,.46,roble,0,.91,0);
    b(q,.42,.04,.18,oro,0,1.01,0);
    b(q,.29,.03,.055,tinta,0,1.05,0);
    b(q,.085,.44,.04,oro,0,.32,.215);
    b(q,.29,.08,.04,oro,0,.58,.215);
  });
}

// La centralita de Ada: clavijas, dos latiguillos y auricular de baquelita.
function central(m) {
  b(m,1.33,1.05,.17,nogal,0,1.24,.085);
  b(m,1.15,.84,.035,'#785039',0,1.35,.1875);
  for(let i=0;i<7;i++){
    const x=i*.123-.24;
    b(m,.092,.065,.032,papel,x,2.035,.218);
    for(let j=0;j<3;j++){
      disco(m,.043,oro,x,1.92-j*.145,.205);
      disco(m,.03,tinta,x,1.92-j*.145,.235,.03);
    }
  }
  for(const [x,c] of [[-.24,lacre],[.129,tinta]]){
    tramo(m,x,1.775,x+.06,1.19,.275,.036,c);
    tramo(m,x+.06,1.19,x+.246,1.63,.275,.036,c);
  }
  b(m,.17,.05,.14,oro,-.46,1.77,.275);
  b(m,.07,.49,.09,tinta,-.46,1.56,.33);
  for(const y of [1.53,2]) disco(m,.105,tinta,-.46,y,.28,.15);
}
function cabana(m) {
  lado(m,5,-.42,central);
  // Maniquí de lienzo con una sola manga hilvanada.
  m.at(4.56,0,-1.32,-.52,q=>{
    t(q,.33,.23,.11,nogal,0,0,0);
    t(q,.055,.055,1.57,roble,0,.11,0);
    for(const [y,r,R,h] of [[.69,.27,.18,.37],[1.06,.18,.29,.33],[1.39,.29,.105,.13],[1.52,.105,.105,.1]])
      t(q,r,R,h,'#d6aa76',0,y,0);
    t(q,.199,.198,.067,vino,0,1.02,0);
    b(q,.16,.54,.24,mar,-.31,.87,0,-.14);
    b(q,.17,.075,.25,oro,-.31,.87,0,-.14);
    t(q,.085,.045,.07,oro,0,1.68,0);
  });
  m.at(-2.58,0,1.51,0,q=>{
    baul(q,'#824331');
    for(const [i,c] of [mar,papel,'#ad653d'].entries()){
      b(q,.77-i*.08,.107,.49,c,-.13+i*.04,.56+i*.107,0);
      b(q,.11,.11,.52,roble,-.29,.56+i*.107,0);
    }
  });
  lado(m,-5,-1.73,q=>marco(q,'colcha',0,1.24,1.24,1.24,mar));
  m.at(0,0,-3.1,0,q=>{
    marco(q,'boda',-2.28,1.55,.91,.91);
  });
  // Caja de costura abierta en el extremo fijo de la encimera.
  b(m,.47,.105,.24,nogal,4.39,.92,-2.515);
  b(m,.47,.23,.035,roble,4.39,1.025,-2.617);
  for(const [i,c] of [lacre,mar,papel].entries()){
    const x=4.25+i*.137;
    t(m,.036,.036,.15,roble,x,1.025,-2.5);
    t(m,.052,.052,.094,c,x,1.043,-2.5);
  }
  tomo(m,-1.73,1.42,-2.53,mar);
}
function taller(m) {
  entrada(m,-2.37,3.1,q=>{
    b(q,2.49,.17,.1,nogal,0,2.02,.05);
    percha(q,-.85,2.12,mar);
    percha(q,-.18,2.12,vino);
    aro(q,.65,1.65,.13,.35,.05,roble);
    disco(q,.335,papel,.65,1.65,.109,.04);
    b(q,.09,.14,.16,oro,.65,1.97,.08);
    for(const s of [-1,1]) tramo(q,.65,1.48,.65+s*.14,1.68,.165,.035,lacre);
  });
  entrada(m,2.17,3.1,q=>marco(q,'corcho',0,1.22,.93,1.24));
}

// El testigo del barómetro sigue en la lectura de ayer.
function barometro(m) {
  b(m,.78,1.49,.09,nogal,0,1.17,.045);
  disco(m,.51,roble,0,2.18,.09,.08);
  disco(m,.45,oro,0,2.18,.17,.05);
  disco(m,.398,papel,0,2.18,.22);
  for(let i=-6;i<=6;i++){
    const a=i*.38;
    tramo(m,.31*Math.sin(a),2.18+.31*Math.cos(a),.37*Math.sin(a),2.18+.37*Math.cos(a),.26,.032,tinta);
  }
  tramo(m,0,2.18,.23,2.34,.27,.035,lacre);
  tramo(m,0,2.18,-.29,2.23,.27,.035,tinta);
  disco(m,.048,oro,0,2.18,.29);
  b(m,.46,.19,.035,oro,0,1.32,.1075);
  letrero(m,'TEMPORAL',0,1.415,.14,.089,{bg:'#523523',fg:papel});
}
function cabos(m,x,y,r) {
  b(m,.1,.12,.26,roble,x,y-.06,.13);
  for(let i=0;i<3;i++) aro(m,x+i*.021,y-r*1.42,.087+i*.057,r+i*.012,.053,cuerda,1.42);
  tramo(m,x+.06,y,x-.08,y-r*3.25,.25,.04,cuerda);
}
// Herrajes, cantoneras y cierre de los baúles.
function baul(m,c) {
  b(m,1.34,.41,.66,c,0,0,0);
  b(m,1.38,.15,.7,roble,0,.41,0);
  for(const x of [-.49,.49]){
    b(m,.093,.59,.74,hierro,x,0,0);
    for(const y of [.09,.48]) disco(m,.035,oro,x,y,.37);
  }
  b(m,.19,.19,.06,oro,0,.29,.36);
  disco(m,.041,tinta,0,.36,.39);
}
function faro(m) {
  m.at(-2.04,0,.79,0,q=>{
    baul(q,'#295254');
    // Redes plegadas bajo la relinga de corchos.
    for(let i=0;i<3;i++)
      b(q,.81-i*.09,.11,.54,i===1?'#607869':'#415950',-.14,.56+i*.11,0);
    for(const x of [-.36,.06]) b(q,.055,.36,.59,cuerda,x,.56,0);
    for(let i=0;i<5;i++) disco(q,.073,i===1?lacre:'#d4a25b',-.43+i*.15,.8,.266,.085);
  });
  m.at(-3.29,0,-.66,.68,q=>{
    t(q,.39,.35,.16,hierro,0,0,0);
    t(q,.32,.36,.75,tinta,0,.16,0);
    t(q,.39,.39,.105,hierro,0,.91,0);
    disco(q,.235,roble,0,.55,.26,.108);
    disco(q,.19,hierro,0,.55,.368,.05);
    for(const x of [-.09,0,.09]) q.box(.048,.17,.034,'#ff873e',x,.465,.43,{j:0,mat:'glow'});
  });
  // El tiro sale por el muro, sin depender del techo.
  t(m,.104,.104,1.85,hierro,-3.29,1.015,-.66);
  lado(m,-3.8,-.66,q=>disco(q,.129,hierro,0,2.85,0,.59));
  for(const y of [1.14,2.66]) t(m,.122,.122,.08,roble,-3.29,y,-.66);
  lado(m,-3.8,-1.41,barometro);
  lado(m,3.8,.57,q=>{
    b(q,2.24,.17,.09,nogal,0,2.37,.045);
    aro(q,-.36,2.02,.164,.426,.15,[lacre,papel]);
    b(q,.11,.27,.245,roble,-.36,2.23,.1225);
    cabos(q,.69,2.44,.25);
  });
  m.at(0,0,-3,0,q=>marco(q,'mareas',-.19,1.26,.84,1.12));
  tomo(m,-1.13,.76,-2.29,vino,.07);
  tomo(m,-1.16,.825,-2.29,mar,-.13);
  t(m,.065,.073,.138,papel,-2.21,.76,-2.24);
  t(m,.061,.061,.03,nogal,-2.21,.898,-2.24);
  aro(m,-2.29,.83,-2.24,.044,.03,papel);
  // Foto de la dotación con un extremo tapado por una cinta negra.
  lado(m,-3.8,1.62,q=>{
    marco(q,'tripulacion',0,1.23,1.18,1.18);
    tramo(q,.24,2.46,.62,2.08,.145,.085,tinta);
  });
}
function remos(m) {
  // El soporte mantiene las palas separadas del zócalo.
  for(const [x,h,a] of [[-.31,1.96,-.105],[.28,2.27,.085]]){
    m.at(x,Math.abs(Math.sin(a))*.0825,.165,0,q=>{
      b(q,.165,.54,.074,roble,0,0,0);
      b(q,.165,.084,.03,lacre,0,.105,.047);
      b(q,.054,h-.54,.054,cuerda,0,.54,0);
      b(q,.15,.053,.065,nogal,0,h,0);
    },0,a);
  }
  b(m,1.07,.09,.138,nogal,0,1.55,.069);
  b(m,1.07,.065,.05,roble,0,1.56,.217);
  for(const x of [-.5,.5]) b(m,.06,.065,.09,oro,x,1.56,.171);
}

function botella(m,x,y,z,c,sello) {
  t(m,.065,.062,.23,c,x,y,z,0,6);
  t(m,.062,.03,.05,c,x,y+.23,z,0,6);
  t(m,.03,.03,.092,c,x,y+.28,z,0,6);
  t(m,.037,.037,.05,sello,x,y+.345,z,0,6);
  t(m,.068,.068,.09,'#b99e70',x,y+.068,z,0,6);
}
function botellero(m) {
  b(m,2.68,2.08,.06,nogal,0,.1,.125);
  for(const x of [-1.32,-.19,1.32]) b(m,.1,2.23,.48,'#62402a',x,0,.335);
  for(let i=0;i<5;i++){
    const y=.13+i*.509;
    b(m,2.56,.065,.45,roble,0,y,.348);
    if(i===4) break;
    for(const k of [[0,1,2,6,7,8,9,10,11],[0,1,4,10,11],[2,3,4,6,7,8],[0,1,2,3,8,9,10,11]][i]){
      const x=-1.16+k*.21;
      botella(m,x,y+.065,.37+.035*Math.sin(k*9+i),k%4?'#243e33':'#573328',i%2?oro:lacre);
    }
  }
  // Una hilera vacía menos polvorienta y un sobre detrás del último cuello.
  b(m,.36,.22,.036,papel,.57,.704,.179);
  disco(m,.045,lacre,.57,.81,.197);
}
// Barricas acostadas, duelas abombadas y grifo de latón.
function barrica(q) {
  for(const z of [-.39,.39]){
    b(q,1.34,.244,.19,nogal,0,0,z);
    for(const s of [-1,1]) b(q,.15,.3,.18,roble,s*.58,.244,z,s*.11);
  }
  t(q,.51,.61,.62,'#965632',0,.79,-.62,P/2,14);
  t(q,.61,.51,.62,'#ae7041',0,.79,0,P/2,14);
  for(const z of [-.52,-.19,.19,.52]){
    const r=.637-Math.abs(z)*.16;
    t(q,r,r,.076,hierro,0,.79,z-.038,P/2,14);
  }
  disco(q,.472,nogal,0,.79,.62,.04);
  disco(q,.417,'#a27348',0,.79,.66,.035);
  for(const x of [-.19,.08]) b(q,.034,.72,.03,nogal,x,.43,.71);
  disco(q,.084,oro,0,.59,.695,.16);
  t(q,.043,.043,.18,oro,0,.41,.839);
  b(q,.21,.05,.06,lacre,0,.67,.81);
}
function vela(m,x,y,z,h) {
  t(m,.117,.11,.06,oro,x,y,z);
  t(m,.073,.073,h,papel,x,y+.06,z);
  m.sph(.073,'#ffcb63',x,y+h+.15,z,{n:6,s:[.8,1.65,.8],mat:'glow'});
}
function bodega(m) {
  m.at(-3.59,0,.66,0,barrica);
  m.at(3.66,0,-1.29,0,barrica);
  vela(m,-3.15,1.28,-2.38,.27);
  vela(m,4.24,.95,-2.5,.4);
  vela(m,-.78,.76,-.32,.21);
  lado(m,-5,.03,botellero);
  // Boca del túnel: cerco de ladrillo y clave clara.
  lado(m,5,.4,q=>{
    for(const s of [-1,1]){
      b(q,.22,1.21,.035,hierro,s*1.04,0,.081);
      for(let i=0;i<5;i++) b(q,.24,.222,.05,i%2?nogal:'#734732',s*1.04,.012+.24*i,.115);
    }
    for(let i=0;i<13;i++){
      const a=(i+.5)*P/13;
      b(q,.226,i===6?.34:.245,.135,i===6?'#977352':'#704330',.91*Math.cos(a),1.2+.91*Math.sin(a),.0675,a-P/2);
    }
    cabos(q,1.78,2.01,.28);
  });
  m.at(0,0,-3.2,0,q=>{
    marco(q,'carta',.45,1.11,1.42,1.42);
    for(const [x,y] of [[.12,1.67],[.39,1.91],[.86,2.1]]) disco(q,.048,lacre,x,y,.13);
    tramo(q,.12,1.67,.39,1.91,.141,.034,lacre);
    tramo(q,.39,1.91,.86,2.1,.141,.034,lacre);
  });
  botella(m,3.17,.95,-2.49,'#233f32',lacre);
  botella(m,3.37,.95,-2.39,vino,oro);
  botella(m,-1.2,.76,-.48,'#294337',lacre);
  t(m,.053,.061,.082,'#b59a72',-1.06,.76,-.31);
  b(m,.18,.046,.11,vino,-.945,1.06,-.627);
  b(m,.06,.034,.115,oro,-.945,1.106,-.627);
}

function naves(m) {
  // Traviesas bajo las vigas para los dos puntos de suspensión.
  for(const [x,z] of [[-3.48,.4],[3.22,.4],[-2.74,3.4]])
    b(m,1.12,.1,.68,nogal,x,5,z);
  barco(m,-3.48,2.87,.4,.35,1.65,mar);
  barco(m,3.22,3.24,.4,-.61,1.95,lacre);
  barco(m,-2.74,3.46,3.4,-.23,1.29,hierro);
}

function tendedero(m) {
  // Retales sobre la cama, lejos de la lámpara y de la vitrina.
  for(const x of [-4.31,-2.57]) b(m,.04,.38,.04,hierro,x,2.62,-2.16);
  b(m,1.87,.046,.046,roble,-3.44,2.6,-2.16);
  for(const [x,w,h,c] of [[-4.03,.43,.51,mar],[-3.46,.56,.32,papel],[-2.92,.29,.62,lacre]]){
    b(m,w,h,.07,c,x,2.64-h,-2.16);
    b(m,w,.037,.032,oro,x,2.7-h,-2.117);
    for(const s of [-1,1]) b(m,.034,.12,.044,roble,x+s*w*.34,2.56,-2.11,-.09*s);
  }
}

function conducto(m) {
  // Tubería de alimentación con abrazaderas y bajante junto al cuadro.
  t(m,.056,.056,4.74,hierro,3.535,3.13,-2.96,P/2);
  for(const z of [-2.47,-.4,1.65]){
    b(m,.085,.47,.074,nogal,3.535,3.13,z);
    t(m,.082,.082,.115,oro,3.535,3.13,z-.057,P/2);
  }
  t(m,.043,.043,2.03,hierro,3.50,1.1,.42);
  for(const y of [1.27,2.98]) t(m,.062,.062,.08,roble,3.50,y,.42);
}

function vigas(m) {
  // El conducto rodea la única lámpara.
  for(const z of [-2.76,1.55]){
    b(m,z<0?9.92:2.3,.25,.21,nogal,z<0?0:-3.81,2.65,z);
    for(const x of [-4.15,-3.91]) b(m,.16,.32,.25,hierro,x,2.58,z);
  }
  for(const x of [-4.15,-3.91]){
    t(m,.074,.074,6.24,'#704535',x,2.54,-3.12,P/2);
    for(const z of [-2.76,1.55]) t(m,.115,.115,.14,hierro,x,2.54,z-.07,P/2);
  }
}

export const SALA = {
  capilla: {
    pon:capilla, techo:naves,
    frente:m=>{
      entrada(m,2.16,5.5,q=>{
        marco(q,'tormenta',0,1.47,1.68,1.68);
        b(q,1.83,.075,.28,nogal,0,1.14,.14);
        for(const x of [-.63,-.45,.55]) t(q,.069,.081,.16,lacre,x,1.215,.15);
      });
      entrada(m,-2.63,5.5,remos);
    },
    luces:[[-3.53,3.52,-4.86,'#ffc880',.74]], cajas:[
      [-4.22,-4.6,.59,.37,2.31],[4.12,-4.43,.59,.37,2.03],[3.42,4.04,.41,.24,1.08],
      [-2.63,5.33,.54,.1,2.34]]
  },
  cabana:{pon:cabana, techo:tendedero,frente:taller,
    luces:[[-2.28,2.32,-2.61,'#ffce87',.48]],
    cajas:[[4.56,-1.32,.39,.34,1.75],[-2.58,1.51,.69,.37,.89]]},
  faro:{
    pon:faro, techo:conducto,
    frente:m=>{
      entrada(m,-2.36,3,remos);
      entrada(m,2.13,3,q=>{
        b(q,1.94,.16,.085,nogal,0,2.08,.0425);
        percha(q,-.43,2.17,'#af782e');
        cabos(q,.42,2.15,.29);
      });
    },
    luces:[[-3.21,2.29,1.62,'#ffcf8a',.65]], cajas:[
      [-2.04,.79,.69,.37,.92],[-3.29,-.66,.4,.4,2.98],[-2.36,2.83,.54,.1,2.34]]
  },
  bodega:{
    pon:bodega, techo:vigas,
    frente:m=>entrada(m,2.58,3.2,q=>{
      b(q,2.87,.16,.09,nogal,0,2.05,.045);
      percha(q,.91,2.14,'#424a42');
      cabos(q,-.88,2.13,.32);
      b(q,.8,.075,.32,roble,.045,1.25,.16);
      botella(q,.29,1.325,.19,mar,oro);
      tomo(q,-.095,1.325,.17,vino);
    }),
    luces:[[-3.15,1.7,-2.38,'#ffa855',1.45],[4.24,1.5,-2.5,'#ffb65f',1.6],
      [-.78,1.12,-.32,'#ffbc6d',.86],[.45,2.43,-2.72,'#ffce81',.84]],
    cajas:[[-3.59,.79,.67,.76,1.4],[3.66,-1.16,.67,.76,1.4],
      [-4.66,.03,.25,1.37,2.24],[4.89,-.64,.03,.12,1.25],[4.89,1.44,.03,.12,1.25]]
  }
};
