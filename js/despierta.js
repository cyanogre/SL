// La pantalla del móvil no se apaga sola mientras se mira algo sin tocarla. Devuelve cómo soltarla.
// Si el navegador no deja pedirlo (o el marco donde está metido el juego lo prohíbe), un vídeo negro y sin sonido detrás hace lo mismo.
export function despierta(d) {
  let vivo = 1, L = null; const v = document.createElement('video');
  const pide = async () => { if (!vivo || document.hidden || (L && !L.released)) return; try { const l = await navigator.wakeLock.request('screen'); if (!vivo) return void l.release(); L = l; v.pause(); } catch { if (vivo) v.play().catch(() => {}); } };
  // dentro de una app, el móvil pinta un cartel gris con un «play» mientras el vídeo no corre: se le da uno negro (y el css lo tapa)
  v.poster = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAAAAACH5BAAAAAAALAAAAAABAAEAAAICRAEAOw==';
  v.className = 'vela'; v.loop = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.disableRemotePlayback = true; v.src = new URL('../opening/vela.mp4', import.meta.url).href; d.prepend(v); v.play().catch(() => {}); // arranca con el toque, que luego ya no dejan
  void pide(); document.addEventListener('visibilitychange', pide);
  return () => { vivo = 0; document.removeEventListener('visibilitychange', pide); L?.release().catch(() => {}); v.pause(); v.remove(); };
}
