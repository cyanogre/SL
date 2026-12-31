// Acabado pixel art: escena a baja resolución, contornos de un píxel, tramado y paleta limitada.
import * as THREE from '../vendor/three.module.min.js';

export const px = { uPx: { value: new THREE.Vector2(0.01, 0.01) } }; // tamaño de un píxel en coordenadas de recorte
const lab = (r, g, b) => { const l = Math.cbrt(0.4122 * r + 0.5363 * g + 0.0815 * b), m = Math.cbrt(0.2119 * r + 0.6807 * g + 0.1074 * b), s = Math.cbrt(0.0883 * r + 0.2817 * g + 0.63 * b); return [0.2105 * l + 0.7936 * m - 0.0041 * s, 1.978 * l - 2.4286 * m + 0.4506 * s, 0.0259 * l + 0.7828 * m - 0.8087 * s]; };
const rgb = (L, a, b) => { const l = (L + 0.3963 * a + 0.2158 * b) ** 3, m = (L - 0.1056 * a - 0.0639 * b) ** 3, s = (L - 0.0895 * a - 1.2915 * b) ** 3; return [4.0767 * l - 3.3077 * m + 0.231 * s, -1.2684 * l + 2.6098 * m - 0.3413 * s, -0.0042 * l - 0.7034 * m + 1.7076 * s]; };
const toS = (v) => (v <= 0.0031308 ? v * 12.92 : 1.055 * Math.max(v, 0) ** (1 / 2.4) - 0.055), toL = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
function palette() { // rampas con giro de tono: sombras hacia el violeta, luces hacia el amarillo
  const P = [], add = (L, C, h) => { for (let k = 0; k < 12; k++) { const t = (h * Math.PI) / 180, c = rgb(L, C * Math.cos(t), C * Math.sin(t)); if (c.every((v) => v > -0.004 && v < 1.004)) return P.push(c.map((v) => Math.min(1, Math.max(0, v)))); C *= 0.88; } };
  const turn = (h, L) => { const to = L < 0.55 ? 295 : 95, d = ((to - h + 540) % 360) - 180; return h + d * Math.abs(L - 0.55) * 0.42; };
  for (const h of [27, 45, 68, 90, 112, 135, 160, 192, 222, 250, 282, 325, 5]) for (const L of [0.27, 0.38, 0.49, 0.6, 0.71, 0.82, 0.92]) add(L, 0.17 * (1 - Math.abs(L - 0.62) * 1.15), turn(h, L));
  for (const h of [50, 85, 135, 200, 255, 310]) for (const L of [0.24, 0.35, 0.46, 0.57, 0.68, 0.79, 0.89]) add(L, 0.055, turn(h, L));
  for (const h of [50, 75, 100, 125, 190, 215, 240]) for (const L of [0.3, 0.4, 0.5, 0.6, 0.7, 0.79, 0.88]) add(L, 0.098, turn(h, L));
  for (const L of [0.13, 0.2, 0.32, 0.45, 0.6, 0.75, 0.88, 0.975]) add(L, 0.012, L > 0.6 ? 90 : 285); return P;
}
function lut() {
  const N = 32, P = palette(), Q = P.map((c) => lab(...c)), S = P.map((c) => c.map((v) => Math.round(toS(v) * 255))), d = new Uint8Array(N ** 3 * 4); let i = 0;
  for (let b = 0; b < N; b++) for (let g = 0; g < N; g++) for (let r = 0; r < N; r++, i += 4) { const c = lab(toL((r + 0.5) / N), toL((g + 0.5) / N), toL((b + 0.5) / N)); let k = 0, bd = 9; for (let j = 0; j < Q.length; j++) { const q = Q[j], e = (c[0] - q[0]) ** 2 + 1.7 * ((c[1] - q[1]) ** 2 + (c[2] - q[2]) ** 2); if (e < bd) { bd = e; k = j; } } d[i] = S[k][0]; d[i + 1] = S[k][1]; d[i + 2] = S[k][2]; d[i + 3] = 255; }
  const t = new THREE.Data3DTexture(d, N, N, N); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t;
}
let LUT;
export function snap(im, bay = 0) { // ajusta una imagen 2D a la paleta del juego
  LUT ||= lut(); const d = im.data, q = LUT.image.data, B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]; for (let i = 0, n = 0; i < d.length; i += 4, n++) { const o = bay * (B[(n % im.width & 3) + ((n / im.width) & 3) * 4] / 16 - 0.5), g = (v) => Math.min(31, Math.max(0, (v + o) >> 3)), k = (g(d[i]) + g(d[i + 1]) * 32 + g(d[i + 2]) * 1024) * 4; if (d[i + 3] < 110) { d[i + 3] = 0; continue; } d[i] = q[k]; d[i + 1] = q[k + 1]; d[i + 2] = q[k + 2]; d[i + 3] = 255; } return im;
}
export function pixelate(src, w, h, bay = 0) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(src, 0, 0, w, h); x.putImageData(snap(x.getImageData(0, 0, w, h), bay), 0, 0); return c; }
export class PixelPass {
  constructor() {
    this.rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) }); this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.scene = new THREE.Scene();
    this.m = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { t: { value: this.rt.texture }, d: { value: this.rt.depthTexture }, lut: { value: (LUT ||= lut()) }, nf: { value: new THREE.Vector2() }, edge: { value: 1 }, fino: { value: 0 }, hora: { value: 0 } }, vertexShader: 'void main(){ gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: `precision highp float; precision highp sampler3D; uniform sampler2D t,d; uniform sampler3D lut; uniform vec2 nf; uniform float edge,hora,fino;
      float iz(ivec2 p){ p=clamp(p,ivec2(0),textureSize(d,0)-1); float z=texelFetch(d,p,0).r; return (nf.y-z*(nf.y-nf.x))/(nf.x*nf.y); }
      float bay(ivec2 p){ int x=p.x&3,y=p.y&3; int a=x^y; return (float(((a&1)<<3)|((y&1)<<2)|((a&2))|((y&2)>>1))+.5)/16.-.5; }
      void main(){ ivec2 p=ivec2(gl_FragCoord.xy); vec4 s=texelFetch(t,p,0); vec3 c=max(s.rgb,0.); float mx=max(c.r,max(c.g,c.b)), kx=mx>.6?.6+.4*(1.-exp((.6-mx)/.55)):mx; c=mix(c*kx/max(mx,1e-4),vec3(kx),clamp((mx-1.)*.3,0.,.35)); // la luz fuerte se redondea sin cambiar de color
        float z=iz(p), e=max(2.*z-iz(p+ivec2(1,0))-iz(p-ivec2(1,0)),2.*z-iz(p+ivec2(0,1))-iz(p-ivec2(0,1)))/max(z,1e-5), dist=1./max(z,1e-5);
        float k=edge*smoothstep(.09,.2,e)*(1.-smoothstep(25.,110.,dist)); c*=mix(vec3(1.),vec3(.42,.36,.5),k);
        c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c)); float l=dot(c,vec3(.3,.6,.1)); c=mix(vec3(l),c,.96); c=mix(c,c*vec3(.90,1.02,1.05)+vec3(0.,.006,.014),(1.-smoothstep(.0,.5,l))*.7); c=mix(c,c*vec3(1.05,1.,.90),smoothstep(.45,.95,l)*.7); c=clamp(c,0.,1.); if(hora>.002){ float y=dot(c,vec3(.3,.6,.1)); vec3 fr=mix(vec3(.05,.08,.17),vec3(.6,.93,.95),pow(y,1.35)*1.3); fr=mix(fr,c*vec3(.62,.9,1.08),.22); float cal=smoothstep(.16,.42,c.r-c.b); c=mix(c,mix(fr,c*vec3(1.08,1.02,.86),cal),hora); } c+=bay(p)*.015;
        vec3 q=texture(lut,clamp(c,0.,.999)).rgb; if(fino>0.) q=mix(q,floor(clamp(c+bay(p)*.028,0.,1.)*34.+.5)/34.,fino); // de cerca, más tonos
        gl_FragColor=vec4(q,s.a>.5?1.:0.); }` }); this.scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.m));
  }
  size(w, h) { this.rt.setSize(w, h); }
  render(R, scene, cam, out = null) { px.uPx.value.set(2 / this.rt.width, 2 / this.rt.height); this.m.uniforms.nf.value.set(cam.near, cam.far); R.setRenderTarget(this.rt); R.render(scene, cam); R.setRenderTarget(out); const s = R.shadowMap.autoUpdate; R.shadowMap.autoUpdate = false; R.render(this.scene, this.cam); R.shadowMap.autoUpdate = s; R.setRenderTarget(null); }
}
