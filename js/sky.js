// Cielo, luz, nubes, mar y estanque.
import * as THREE from '../vendor/three.module.min.js';
import { clamp, lerp, smooth, rng } from './util.js';
import { shared, SIZE, GROUND_GLSL, POND, pondEdge } from './terrain.js';

const col = (h) => new THREE.Color(h);
//  hora, cenit, medio, horizonte, color sol, int sol, hemi cielo, hemi suelo, int hemi
const KEY = [
  [0, '#0a1420', '#14272f', '#28444a', '#9cc0cf', 0.8, '#577a86', '#2b393c', 1.25],
  [4.3, '#101d2a', '#233a42', '#4b6063', '#a0bccb', 0.72, '#63808a', '#313d3e', 1.25],
  [5.6, '#3b5562', '#b48d84', '#ecb985', '#ffb27a', 1.25, '#ada1a2', '#5f5550', 1.65],
  [7.5, '#5f8a96', '#aebdb2', '#f3deb4', '#ffdca6', 2.35, '#c0cbc4', '#81765a', 1.7],
  [11, '#5a8794', '#a4bcb6', '#e9dfc0', '#ffedca', 2.8, '#cdd5cb', '#877b5e', 1.75],
  [15, '#567f8a', '#b3bca8', '#f2dcac', '#ffdca0', 2.7, '#cfcdbd', '#867759', 1.7],
  [16.8, '#48676f', '#dba26f', '#ffcb82', '#ffac58', 2.55, '#d3b9a4', '#7e6d58', 1.6],
  [18.1, '#354a5b', '#c96a50', '#ffa75e', '#ff8046', 1.65, '#bd9a96', '#6c5a58', 1.95],
  [19.2, '#1a2939', '#54465a', '#bd7064', '#b99ab4', 0.7, '#838398', '#4b4c5a', 1.6],
  [20.3, '#0c1823', '#172f38', '#345056', '#9cc0cf', 0.8, '#5b7c88', '#2e3c40', 1.25],
  [24, '#0a1420', '#14272f', '#28444a', '#9cc0cf', 0.8, '#577a86', '#2b393c', 1.25],
].map((k) => k.map((v) => (typeof v === 'string' ? col(v) : v)));

export class Sky {
  constructor(scene, quality) {
    this.scene = scene;
    this.now = { top: col(0), mid: col(0), hor: col(0), sun: col(0), si: 1, hs: col(0), hg: col(0), hi: 1 };
    this.night = 0; this.rain = 0; this.sunDir = new THREE.Vector3(0, 1, 0);
    this.sun = new THREE.DirectionalLight(0xffffff, 3); this.hemi = new THREE.HemisphereLight(0xffffff, 0x888888, 1.5);
    const s = this.sun.shadow; this.sun.castShadow = quality > 0; s.mapSize.setScalar(quality > 1 ? 2048 : 1024); this.R = 46; Object.assign(s.camera, { left: -this.R, right: this.R, top: this.R, bottom: -this.R, near: 1, far: 260 }); s.bias = -0.0006; s.normalBias = 0.05; s.radius = 2.2;
    scene.add(this.sun, this.sun.target, this.hemi); scene.fog = new THREE.Fog(0xffffff, 60, 560);
    this.u = { top: { value: this.now.top }, mid: { value: this.now.mid }, hor: { value: this.now.hor }, sunc: { value: this.now.sun }, sunDir: { value: this.sunDir }, moonDir: { value: new THREE.Vector3() }, night: { value: 0 }, rain: { value: 0 }, luna: { value: 0 }, uTime: shared.uTime };
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(1300, 32, 20), new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false, uniforms: this.u,
      vertexShader: 'varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `varying vec3 d; uniform vec3 top,mid,hor,sunc,sunDir,moonDir; uniform float night,rain,luna,uTime;
      float h3(vec3 p){ return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5); }
      void main(){ vec3 n=normalize(d); float y=max(n.y,0.); vec3 c=mix(hor,mid,smoothstep(0.,.22,y)); c=mix(c,top,smoothstep(.12,.75,y));
        float s=max(dot(n,sunDir),0.); float day=1.-night;
        c+=sunc*(pow(s,8.)*.16+pow(s,60.)*.25)*day*(1.-rain); c=mix(c,vec3(1.,.98,.9),smoothstep(.9991,.9994,s)*day*(1.-rain)*step(-.02,sunDir.y));
        float m=dot(n,moonDir), m2=dot(n,normalize(moonDir+vec3(.018,.008,0.))); c=mix(c,vec3(1.,.97,.85),smoothstep(mix(.9992,.9952,luna),mix(.9994,.9955,luna),m)*(1.-smoothstep(.9991,.9994,m2)*.86*(1.-luna))*mix(1.,.86+.14*smoothstep(.35,.5,h3(floor(n*46.))),luna)*night*(1.-rain)); c+=vec3(.5,.6,.9)*pow(max(m,0.),180.)*.35*night*(1.-rain);
        vec3 g=floor(n*170.); float st=h3(g); float tw=.6+.4*sin(uTime*2.+st*90.); vec3 f=fract(n*170.)-.5; c+=vec3(1.,.97,.9)*step(.9925,st)*smoothstep(.42,.05,length(f))*tw*night*smoothstep(.05,.3,y)*(1.-rain);
        float mw=smoothstep(.35,0.,abs(dot(n,normalize(vec3(.6,.35,.7)))))*night*(1.-rain); c+=vec3(.16,.17,.28)*mw*.35;
        gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
      }`,
    })); this.dome.renderOrder = -10; this.dome.frustumCulled = false; scene.add(this.dome);
    this.clouds(); this.water();
  }
  clouds() {
    const g = (this.cloudG = new THREE.Group()), rnd = rng(8), tex = [0, 1, 2, 3].map((k) => cloudTexture(rng(k * 31 + 4), k < 2));
    this.cmats = tex.map((t) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, uniforms: { map: { value: t }, lit: { value: col('#fff') }, shade: { value: col('#a8c') }, hor: { value: this.now.hor }, op: { value: 1 } },
      vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: 'varying vec2 u; uniform sampler2D map; uniform vec3 lit,shade,hor; uniform float op; void main(){ vec4 t=texture2D(map,u); vec3 c=mix(shade,lit,t.r); c=mix(hor,c,smoothstep(.0,.42,u.y)*.75+.25); gl_FragColor=vec4(c,t.a*op*smoothstep(.02,.2,u.y));\n#include <colorspace_fragment>\n }' }));
    for (let i = 0; i < 22; i++) { const big = i < 12, m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.cmats[big ? i % 2 : 2 + (i % 2)]); const a = big ? (i / 12) * 6.28 + rnd() * 0.3 : rnd() * 6.28, R = big ? 1080 : 820; const w = big ? 420 + rnd() * 320 : 240 + rnd() * 200; m.scale.set(w, big ? w * (0.42 + rnd() * 0.16) : w * 0.36, 1); m.userData = { a, R, y: big ? m.scale.y * 0.33 - 14 : 210 + rnd() * 190, v: big ? 0.0012 : 0.004 + rnd() * 0.003 }; m.renderOrder = -9 + (big ? 0 : 1); g.add(m); }
    this.scene.add(g);
    // islas lejanas
    const far = (this.far = new THREE.Group()); this.farMat = new THREE.MeshBasicMaterial({ fog: false, color: '#7f9a9c' });
    for (const [a, R, w, h] of [[0.5, 900, 190, 46], [0.72, 940, 110, 26], [2.2, 960, 260, 64], [2.5, 920, 90, 22], [3.9, 940, 150, 34], [5.2, 930, 220, 52], [5.45, 900, 90, 20]]) {
      const s = new THREE.Shape(), r = rng((a * 100) | 0); s.moveTo(-w / 2, 0); const n = 14; for (let i = 1; i < n; i++) { const t = i / n; s.lineTo((t - 0.5) * w, h * Math.pow(Math.sin(t * Math.PI), 0.8) * (0.65 + 0.35 * r())); } s.lineTo(w / 2, 0);
      const m = new THREE.Mesh(new THREE.ShapeGeometry(s), this.farMat); m.position.set(Math.cos(a) * R, -1, Math.sin(a) * R); m.lookAt(0, -1, 0); m.renderOrder = -8; far.add(m);
    }
    this.scene.add(far);
  }
  water() {
    const mk = (level) => new THREE.ShaderMaterial({
      transparent: true, depthWrite: true, uniforms: { ...shared, sunDir: { value: this.sunDir }, sunc: { value: this.now.sun }, skyc: { value: this.now.mid }, hor: { value: this.now.hor }, fogC: { value: this.scene.fog.color }, night: this.u.night, rain: this.u.rain, lv: { value: level }, light: { value: 1 } },
      vertexShader: 'varying vec3 w; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }',
      fragmentShader: `varying vec3 w; uniform vec3 sunDir,sunc,skyc,hor,fogC; uniform float uTime,night,rain,lv,light; ${GROUND_GLSL}
      void main(){ vec2 p=w.xz; float D=length(cameraPosition-w), t=uTime; bool inside=max(abs(p.x),abs(p.y))<${SIZE / 2 - 1}.; float dep=inside?lv-hAt(p):13.; bool pond=lv>1.;
        float a=nz(p*.012+vec2(t*.006,t*.004)), b=nz(p*.031-vec2(t*.011,-t*.007)), c=nz(p*.09+vec2(-t*.02,t*.016));
        float near=1.-smoothstep(40.,260.,D);
        vec3 shal=pond?vec3(.12,.20,.16):vec3(.20,.38,.35), mi=pond?vec3(.04,.10,.09):vec3(.055,.20,.225), deep=pond?vec3(.015,.05,.05):vec3(.018,.085,.115);
        vec3 col=mix(shal,mi,smoothstep(.2,3.5,dep)); col=mix(col,deep,smoothstep(2.5,11.,dep+(a-.5)*3.));
        vec3 v=normalize(cameraPosition-w); vec3 n=normalize(vec3((b-.5)*.5+(c-.5)*.35*near,1.,(a-.5)*.5+(c-.5)*.3*near));
        float fr=pow(1.-max(dot(n,v),0.),4.); col*=light; col=mix(col,mix(hor,skyc,.45),clamp(fr*.85,0.,.72));
        float e=nz(p*vec2(.10,.17)+vec2(b*.35+t*.012,a*.3)), pt=smoothstep(.46,.66,nz(p*.017-t*.004)); float rip=smoothstep(.022,.006,abs(e-.56))*near*pt; col+=vec3(.8,1.,.98)*rip*.26*light*(1.-rain*.5); col*=1.+.10*(smoothstep(.45,.6,c)-.5)*near;
        float sh=dep+(c-.5)*.55; float wave=sin(sh*3.6+t*1.15+b*5.)*.5+.5;
        float foam=smoothstep(.62,.72,wave+(c-.5)*.8)*(1.-smoothstep(.35,pond?.5:1.5,sh)); foam=max(foam,1.-smoothstep(.05,.26,sh)); if(pond) foam*=.35;
        col=mix(col,vec3(.96,1.,.98)*(light*.75+.25*(1.-night)),clamp(foam,0.,1.)*.9);
        vec3 hv=normalize(v+sunDir); float sp=pow(max(dot(n,hv),0.),420.); float gl=smoothstep(.35,.6,sp*(.6+c)); col+=sunc*(gl*.8+pow(max(dot(normalize(vec3(n.x*.6,1.,n.z*.6)),hv),0.),70.)*.22)*(1.-rain);
        float al=mix(.42,.97,smoothstep(0.,pond?2.2:4.5,dep)); al=max(al,foam*.92); al=max(al,fr); if(dep<0.) al=0.;
        if(rain>.05&&near>.2){ float an=0.; for(int L=0;L<3;L++){ float l=float(L), a=.5+l*1.1; vec2 q=mat2(cos(a),-sin(a),sin(a),cos(a))*p*(.62+l*.21)+l*17.3, i=floor(q), f=fract(q); float r=fract(sin(dot(i,vec2(12.9898,78.233))+l*3.1)*43758.5), tt=t*(.75+r*.5)+r*9., n=mod(floor(tt),97.), k=fract(tt); /* cada gota cae en otro sitio */ vec3 h=fract(sin(vec3(dot(vec3(i,n),vec3(127.1,311.7,74.7)),dot(vec3(i,n),vec3(269.5,183.3,246.1)),dot(vec3(i,n),vec3(113.5,271.9,124.6))))*43758.5453); float R=.06+.16*h.z; vec2 c=.24+.52*h.xy; an+=step(h.z,.35+rain*.45)*smoothstep(.05,.0,abs(length(f-c)-k*R))*(1.-k)*(1.-k); } col+=vec3(.55)*min(an,1.)*rain*near*light; }
        float fg=smoothstep(120.,900.,D); col=mix(col,fogC,fg); gl_FragColor=vec4(col,al);
#include <colorspace_fragment>
      }`,
    });
    this.sea = new THREE.Mesh(new THREE.CircleGeometry(1290, 48).rotateX(-Math.PI / 2), mk(0)); this.sea.renderOrder = 1; this.sea.frustumCulled = false;
    const pg = new THREE.CircleGeometry(1, 72).rotateX(-Math.PI / 2), pp = pg.attributes.position; for (let i = 1; i < pp.count; i++) { const x = pp.getX(i), z = pp.getZ(i), r = pondEdge(Math.atan2(z, x)) + 0.7; pp.setXYZ(i, x * r, 0, z * r); } pg.computeBoundingSphere(); this.pond = new THREE.Mesh(pg, mk(POND.level)); this.pond.position.set(POND.x, POND.level, POND.z); this.pond.renderOrder = 1;
    this.scene.add(this.sea, this.pond);
  }
  update(hour, rain, focus, cam, dt) {
    const h = ((hour % 24) + 24) % 24; let i = 0; while (KEY[i + 1][0] < h) i++; const A = KEY[i], B = KEY[i + 1], t = (h - A[0]) / (B[0] - A[0]), n = this.now;
    n.top.lerpColors(A[1], B[1], t); n.mid.lerpColors(A[2], B[2], t); n.hor.lerpColors(A[3], B[3], t); n.sun.lerpColors(A[4], B[4], t); n.si = lerp(A[5], B[5], t); n.hs.lerpColors(A[6], B[6], t); n.hg.lerpColors(A[7], B[7], t); n.hi = lerp(A[8], B[8], t);
    this.night = clamp(smooth(18.1, 20, h) + 1 - smooth(4.4, 5.7, h)); this.rain = rain;
    const L = 1 - this.night, g = col('#8c9894').multiplyScalar(0.18 + 0.72 * L), k = rain * 0.82; n.top.lerp(g.clone().multiplyScalar(0.72), k); n.mid.lerp(g.clone().multiplyScalar(0.9), k); n.hor.lerp(g, k); n.si *= 1 - rain * 0.72; n.hi *= 1 + rain * 0.12; n.sun.lerp(col('#dfe8f0'), k);
    const a = ((h - 5.2) / 13.9) * Math.PI, d = this.sunDir; if (h > 4.6 && h < 19.7) d.set(Math.cos(a) * 0.86, Math.max(0.05, Math.sin(a)), 0.44); else { const m = (((h + 24 - 19) % 24) / 10.4) * Math.PI; d.set(Math.cos(m) * 0.8, Math.max(0.12, Math.sin(m) * 0.9), 0.4); } d.normalize();
    const mn = (((h + 24 - 19) % 24) / 10.4) * Math.PI; this.u.moonDir.value.set(Math.cos(mn) * 0.8, Math.sin(mn) * 0.75 + 0.08, 0.4).normalize();
    this.u.night.value = this.night; this.u.rain.value = rain;
    const swap = smooth(4.2, 4.6, h) * (1 - smooth(4.6, 5, h)) + smooth(19.3, 19.7, h) * (1 - smooth(19.7, 20.1, h)); // relevo sol/luna sin saltos
    this.sun.color.copy(n.sun); this.sun.intensity = n.si * (1 - swap); this.hemi.color.copy(n.hs); this.hemi.groundColor.copy(n.hg); this.hemi.intensity = n.hi;
    const s = (this.R * 2) / this.sun.shadow.mapSize.x, f = this.sun.target.position; f.set(Math.round(focus.x / s / 4) * s * 4, focus.y, Math.round(focus.z / s / 4) * s * 4); this.sun.position.copy(f).addScaledVector(d, 130);
    const fog = this.scene.fog; fog.color.copy(n.hor).lerp(n.mid, 0.35); const ni = this.niebla || 0; fog.near = lerp(lerp(55, 20, rain), 4, ni); fog.far = lerp(lerp(520, 260, rain), 46, ni);
    const li = lerp(1, 0.2, this.night) * lerp(1, 0.75, rain); this.light = li; this.sea.material.uniforms.light.value = this.pond.material.uniforms.light.value = li;
    this.dome.position.set(cam.position.x, 0, cam.position.z); this.sea.position.set(cam.position.x * 0.5, 0, cam.position.z * 0.5);
    const lit = col('#ffffff').lerp(n.sun, 0.55).multiplyScalar(lerp(1, 0.22, this.night) * lerp(1, 0.75, rain)), sh = n.mid.clone().lerp(n.top, 0.25).lerp(col('#fff'), 0.18 * L);
    for (const m of this.cmats) { m.uniforms.lit.value.copy(lit); m.uniforms.shade.value.copy(sh); m.uniforms.op.value = lerp(0.96, 0.5, this.night); }
    for (const c of this.cloudG.children) { const o = c.userData; o.a += o.v * dt; c.position.set(cam.position.x * 0.8 + Math.cos(o.a) * o.R, o.y, cam.position.z * 0.8 + Math.sin(o.a) * o.R); c.lookAt(cam.position.x, c.position.y, cam.position.z); }
    this.farMat.color.copy(n.mid).lerp(n.top, 0.32).lerp(n.hor, 0.25).multiplyScalar(0.82);
  }
}
function cloudTexture(r, tall) { // cúmulos pintados: canal R = luz, alfa = forma
  const W = 512, H = 256, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), puffs = [], towers = tall ? [[0, 1, 0.3], [-0.34, 0.62, 0.3], [0.36, 0.7, 0.28], [0.66, 0.34, 0.26], [-0.68, 0.36, 0.26]] : [[0, 0.5, 0.45], [-0.45, 0.32, 0.4], [0.42, 0.38, 0.4], [0.75, 0.16, 0.2], [-0.78, 0.15, 0.2]];
  const top = (u) => Math.max(...towers.map(([a, h, w]) => { const k = (u - a) / w; return Math.abs(k) < 1 ? h * Math.pow(1 - k * k, 0.6) : 0; }), 0.06);
  for (let i = 0; i < 260; i++) { const u = (r() * 2 - 1) * 0.95, y = r() * top(u), R = (tall ? 30 : 26) * (1.05 - y * 0.55) * (0.55 + r() * 0.75) * (1 - Math.abs(u) * 0.35); puffs.push([W / 2 + u * W * 0.4, H * 0.84 - y * H * 0.68, R, y / top(u)]); }
  puffs.sort((a, b) => a[3] - b[3]).reverse();
  for (const [a, b, R, k] of puffs) { const L = 150 + 95 * k, g = x.createRadialGradient(a - R * 0.4, b - R * 0.5, R * 0.1, a, b, R); g.addColorStop(0, `rgb(${Math.min(255, L + 45)},0,0)`); g.addColorStop(0.6, `rgb(${L},0,0)`); g.addColorStop(0.86, `rgba(${L - 32},0,0,.95)`); g.addColorStop(1, `rgba(${L - 40},0,0,0)`); x.fillStyle = g; x.beginPath(); x.arc(a, b, R, 0, 7); x.fill(); }
  return new THREE.CanvasTexture(c);
}
