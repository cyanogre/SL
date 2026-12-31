// Nadie ocupa el sitio de otro: siete días, cada media hora, con sol y con lluvia, al principio y al final de la historia. node tests/rutinas.mjs
import fs from 'node:fs'; import { play } from './harness.mjs';
const save = fs.readFileSync(new URL('./partida.json', import.meta.url), 'utf8');
await play(async (p, ok) => {
  const R = await p.evaluate((save) => {
    const g = game, V = g.vec, M = new Map(); let n = 0; g.S = JSON.parse(save); g.arranca(); const S = g.S, done = S.done.slice(); S.q = {};
    for (const fase of [0, 1, 2]) { S.done = fase === 2 ? done : done.filter((d) => !/^c/.test(d) || +d.slice(1) <= fase * 4); Object.assign(S.flags, { dorian: 1, vivian: fase ? 1 : 0, sinbell: fase === 2 ? 1 : 0 });
      for (let d = 1; d <= 7; d++) for (let h = 5; h < 26; h += 0.5) for (const w of ['sol', 'lluvia']) { S.day = d; S.hour = h; g.llueve = w === 'lluvia'; V.reset(); n++; const L = Object.values(V.list).filter((v) => V.esta(v.id) && !v.home && v.D);
        for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const a = L[i], b = L[j]; if ((a.esp || null) !== (b.esp || null)) continue; const q = Math.hypot(a.pos.x - b.pos.x, a.pos.z - b.pos.z); if (q < 0.55) { if (g.llueve !== (w === 'lluvia')) throw Error('la lluvia no se ha fijado'); const k = `${a.id} y ${b.id} en ${a.k} / ${b.k}`; if (!M.has(k)) M.set(k, []); M.get(k).push(`d${d} ${h}h ${w} f${fase}`); } } } }
    return { n, L: [...M].map(([k, v]) => `${k}: ${v.length} veces (${v.slice(0, 4).join(', ')})`) };
  }, save);
  console.log('momentos', R.n); for (const l of R.L) console.log('  ', l); ok(R.n > 1000 && !R.L.length, 'nadie pisa el sitio de otro');
  // por dentro de las salas se rodean los muebles: de cada sitio a todos los demás
  const C = await p.evaluate(()=>{const g=game,I=g.int,o=[];for(const id in I.S){const s=I.S[id],K=['*',...Object.keys(s.sitios)],pt=(k)=>k==='*'?I.entrada(id):I.punto(id,k);let mal=0,tot=0;for(const a of K)for(const b of K){if(a===b)continue;const A=pt(a),B=pt(b);const R=[[A.x,A.z],...I.ruta(id,A.x,A.z,B.x,B.z)];tot++;let L=0,q=0;const m=new Set;for(let i=1;i<R.length;i++){const [x0,z0]=R[i-1],[x1,z1]=R[i],d=Math.hypot(x1-x0,z1-z0),n=Math.ceil(d/.05)||1;for(let t=0;t<=n;t++){const x=x0+(x1-x0)*t/n,z=z0+(z1-z0)*t/n;if(Math.hypot(x-A.x,z-A.z)<1.05&&A.sit||Math.hypot(x-B.x,z-B.z)<1.05&&B.sit)continue;s.cj.forEach((c,ci)=>{if(c.si==='p'||c.off)return;const pr=Math.min(c.hx+.14-Math.abs(x-c.x),c.hz+.14-Math.abs(z-c.z));if(pr>.02){m.add(ci);q=Math.max(q,pr)}});}}if(m.size){mal++;o.push(id+' '+a+'>'+b+' cajas '+[...m].map(i=>'['+s.cajas[i]+']')+' hunde '+q.toFixed(2));}}}return o}); for (const l of C.slice(0, 12)) console.log('  ', l); ok(!C.length, 'nadie atraviesa mostradores ni muebles al andar por dentro');
});
