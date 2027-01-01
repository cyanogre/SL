// Lo que en el opening se mueve dentro de la propia pintura: gotas que bajan por el cristal y doblan lo que hay detrás, cortinas que respiran, agua y hierba.
// Recibe las imágenes y devuelve un lienzo del mismo encuadre; sin WebGL no devuelve nada y se ve la pintura quieta.
const V = 'attribute vec2 p; varying vec2 u; void main(){ u=vec2(p.x*.5+.5,.5-p.y*.5); gl_Position=vec4(p,0.,1.); }';
const F = `precision highp float; varying vec2 u; uniform sampler2D A,B,C; uniform float t,x1,x2; uniform int m;
float h1(vec2 p){ p=fract(p*vec2(123.34,345.45)); p+=dot(p,p+34.345); return fract(p.x*p.y); }
float rui(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
// relieve del agua sobre el vidrio: gotas quietas que nacen y se secan, y gotas que resbalan dejando un rosario
float quietas(vec2 p,float n){ vec2 q=p*n,i=floor(q),f=fract(q); float a=h1(i+n),b=h1(i+n+7.7),v=fract(t*.13+a*9.),k=smoothstep(0.,.12,v)*smoothstep(1.,.6,v); if(b<.64) return 0.; vec2 c=.5+.5*(vec2(a,h1(i+3.1))-.5); float r=(.1+.22*b*b)*k; return r<.01?0.:sqrt(max(0.,1.-dot(f-c,f-c)/(r*r)))*r/n*1.1; }
float corren(vec2 p,float n,float s){ float c=floor(p.x*n),a=h1(vec2(c,s)),y=p.y*1.15-t*(.07+.16*a)-.05*sin(t*(1.+a)+a*40.)+a*13.,i=floor(y),f=fract(y),b=h1(vec2(c*1.7+s,i)); if(b<.42) return 0.; float cx=.5+.34*(b-.7)+.07*sin(p.y*19.+b*30.)+.03*sin(p.y*47.+a*20.),cy=.8,dx=(fract(p.x*n)-cx)/n,dy=(f-cy)/1.15,r=.0075+.0075*b; dy*=dy<0.?.62:1.; float H=sqrt(max(0.,1.-(dx*dx+dy*dy)/(r*r)))*r*1.25;
 if(f<cy&&f>.12){ float z=f*26.,j=floor(z),w=h1(vec2(j,c+i)),q=(f-.12)/(cy-.12),r2=r*(.16+.34*w)*q; float ey=(fract(z)-.5)/26./1.15,ex=dx-.0015*(w-.5); H=max(H,sqrt(max(0.,1.-(ex*ex+ey*ey)/(r2*r2)))*r2); H=max(H,.0011*q*smoothstep(r*.55,r*.3,abs(dx))); } return H; }
float agua(vec2 p){ return max(max(corren(p,11.,1.),corren(p+.37,17.,5.)),max(quietas(p,26.),quietas(p+.21,47.))); }
vec3 cristal(vec2 v){ vec3 a=texture2D(A,v).rgb,b=texture2D(B,v).rgb,c=texture2D(C,v).rgb; float w=rui(v*vec2(9.,7.))*.1,k=smoothstep(0.,.07,x1*1.2-(v.x-.16)-(v.y-.4)*.12-w),d=rui(vec2(v.x*58.,2.))*.55+rui(v*6.)*.25; return mix(mix(a,b,k),c,smoothstep(0.,.3,x2*1.35-d)); }
void main(){ vec2 v=u;
 if(m==0){ vec2 p=v*vec2(1.5,1.),e=vec2(.0012,0.); float M=smoothstep(.055,.075,v.x)*smoothstep(.945,.93,v.x)*smoothstep(.07,.11,v.y)*smoothstep(.84,.82,v.y),H=agua(p)*M; vec2 n=vec2(agua(p+e.xy)*M-H,agua(p+e.yx)*M-H)/e.x; float g=smoothstep(.0004,.0022,H); vec3 c=cristal(v);
  if(g>.001){ vec2 r=v-n*vec2(.05,.075); vec3 q=(cristal(r)+cristal(r+vec2(.006,.004))+cristal(r-vec2(.005,.007)))/3.; q*=.82+.5*smoothstep(.1,-.9,n.y)-.4*smoothstep(0.,1.1,n.y); q+=vec3(1.,.93,.78)*(pow(max(0.,dot(normalize(vec3(-n,.9)),normalize(vec3(-.45,-.62,.62)))),26.)*.9); c=mix(c,q,g); } gl_FragColor=vec4(c,1.); return; }
 if(m==1){ float q=abs(v.x-.5),k=smoothstep(.1,.2,q)*smoothstep(.47,.34,q)*smoothstep(.1,.34,v.y)*smoothstep(.74,.6,v.y); float s=v.x<.5?-1.:1.; v.x+=k*s*(.016*sin(v.y*8.-t*1.9+q*9.)+.011*sin(t*1.25)+.006*sin(v.y*21.-t*3.3)); v.y+=k*.011*sin(q*17.-t*2.3); }
 if(m==2){ float k=smoothstep(x1,1.,v.y); v.x+=k*(.012*sin(v.y*190.*(1.2-v.y)+t*3.1)+.006*sin(v.y*90.-t*2.2+v.x*12.)); v.y+=k*.004*sin(v.x*40.+t*2.); } // agua
 if(m==3){ float k=smoothstep(.72,1.,v.y); k*=k; v.x+=k*(.022*sin(v.x*7.-t*2.4)+.008*sin(v.x*23.-t*4.1)); v.x+=.0; } // hierba
 gl_FragColor=vec4(texture2D(A,v).rgb,1.); }`;
export class Vivo {
  constructor(w, h) {
    const c = (this.c = document.createElement('canvas')); c.width = w; c.height = h; const g = (this.g = c.getContext('webgl', { preserveDrawingBuffer: true, antialias: false })); if (!g) throw 0; const P = (this.p = g.createProgram());
    for (const [k, s] of [[g.VERTEX_SHADER, V], [g.FRAGMENT_SHADER, F]]) { const o = g.createShader(k); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(o)); g.attachShader(P, o); }
    g.linkProgram(P); g.useProgram(P); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.bindAttribLocation(P, 0, 'p'); const a = g.getAttribLocation(P, 'p'); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0); this.u = {}; for (const k of ['A', 'B', 'C', 't', 'm', 'x1', 'x2']) this.u[k] = g.getUniformLocation(P, k); this.T = new Map();
  }
  tex(i) { const g = this.g; let t = this.T.get(i); if (!t) { if (this.T.size > 5) { const [k, v] = this.T.entries().next().value; g.deleteTexture(v); this.T.delete(k); } t = g.createTexture(); this.T.set(i, t); g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, i); for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, k, v); } return t; }
  pinta(m, t, I, x1 = 0, x2 = 0) { const g = this.g, L = I.map((i) => this.tex(i)); g.viewport(0, 0, this.c.width, this.c.height); [0, 1, 2].forEach((k) => { g.activeTexture(g.TEXTURE0 + k); g.bindTexture(g.TEXTURE_2D, L[k] || L[0]); g.uniform1i(this.u['ABC'[k]], k); }); g.activeTexture(g.TEXTURE0); g.uniform1f(this.u.t, t); g.uniform1i(this.u.m, m); g.uniform1f(this.u.x1, x1); g.uniform1f(this.u.x2, x2); g.drawArrays(g.TRIANGLES, 0, 3); return this.c; }
  fin() { this.g.getExtension('WEBGL_lose_context')?.loseContext(); }
}
