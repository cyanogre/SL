# Baja la voz de Leo a un registro de hombre: tono y tamaño de la garganta por separado. Lee sonidos/voces.mp3 y escribe sonidos/leo.mp3
# (los mismos segundos, restando INI). Necesita ffmpeg con rubberband y numpy.
import subprocess, numpy as np
SR, INI, FIN = 44100, 5.3, 27.66
lee = lambda args, dat=None: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', *args, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], input=dat, capture_output=True, check=True).stdout, np.float32)
x = lee(['-ss', '0', '-i', 'sonidos/voces.mp3']); y = np.zeros(int((FIN - INI) * SR), np.float32)
GARG = 0.88  # formantes
T = [(5.422, .398, .64), (5.94, .641, .86), (6.7, .794, .84), (7.614, .434, 1.05), (8.168, .71, .74), (8.998, .697, .8), (11.256, .574, .57), (11.95, .703, .56), (12.773, .781, .76),
     (13.674, 5.377, .73), (19.171, 3.505, .71), (22.796, 2.856, .82), (25.771, 1.835, .9)]
for a, d, k in T:
    i, n = int((a - .03) * SR), int((d + .06) * SR); s = x[i:i + n]; pad = np.zeros(SR // 4, np.float32); g = max(GARG, min(1, k))
    # primero todo junto (tono y garganta), después sólo el tono
    z = lee(['-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f'asetrate={SR * g:.0f},aresample={SR},atempo={1 / g:.5f},rubberband=pitch={k / g:.5f}:formant=preserved:pitchq=quality'], np.concatenate([pad, s, pad]).tobytes())
    # se coloca donde estaba, buscando el mejor encaje de volumen
    e = lambda v: np.sqrt(np.convolve(v ** 2, np.ones(441) / 441, 'same'))[::147]
    es, ez = e(s), e(z); c = [np.dot(es, ez[j:j + len(es)]) for j in range(max(1, len(ez) - len(es)))]; j = int(np.argmax(c)) * 147; z = z[j:j + n].copy(); z = np.pad(z, (0, n - len(z)))
    z *= np.sqrt(np.mean(s ** 2) / max(1e-9, np.mean(z ** 2))); z = np.clip(z, -.98, .98); f = 300; z[:f] *= np.linspace(0, 1, f); z[-f:] *= np.linspace(1, 0, f); o = i - int(INI * SR); y[o:o + n] += z
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '96k', 'sonidos/leo.mp3'], input=y.tobytes(), check=True)
