// Los bocadillos no tapan lo demás: cada cuarto de segundo se mira qué hay en pantalla y se busca el hueco libre más cercano a la cabeza de quien habla.
const TAPAN = '.mis, .hor, .cua, .ene, .prm button, .toast, .crono:not([hidden]), .lug.on, .susu, .stick, .tb:not([hidden])', A = 8;
const caja = (e) => { const r = e.getBoundingClientRect(); return r.width ? [r.left, r.top, r.right, r.bottom] : null; };
const pisa = (a, b) => Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]));
export function aparta(b, x, y, dt) { // x, y: donde iría la punta de abajo
  const W = innerWidth, H = innerHeight, w = b.offsetWidth, h = b.offsetHeight, cx = (v) => Math.min(W - w / 2 - A, Math.max(w / 2 + A, v)), cy = (v) => Math.min(H - 22, Math.max(h + A, v)); b.at = (b.at ?? 0) - dt;
  if (b.at <= 0) {
    b.at = 0.25; const R = [...document.querySelectorAll(TAPAN)].map(caja).filter(Boolean); let m = Infinity, ox = 0, oy = 0;
    const prueba = (X, Y) => { const c = [X - w / 2 - 5, Y - h - 5, X + w / 2 + 5, Y + 19]; let s = Math.hypot(X - x, Y - y) + Math.hypot(X - x - (b.ox || 0), Y - y - (b.oy || 0)) * 0.3; for (const r of R) s += pisa(c, r) * 30; if (s < m) { m = s; ox = X - x; oy = Y - y; } };
    prueba(cx(x), cy(y)); for (let i = 0; i <= 16; i++) for (let j = 0; j <= 20; j++) prueba(cx((W * i) / 16), cy((H * j) / 20)); b.tx = ox; b.ty = oy; if (b.ox == null) { b.ox = ox; b.oy = oy; }
  }
  const k = 1 - Math.exp(-dt * 9); b.ox += (b.tx - b.ox) * k; b.oy += (b.ty - b.oy) * k; b.style.transform = `translate(-50%,-100%) translate(${cx(x + b.ox)}px,${cy(y + b.oy)}px)`;
}
