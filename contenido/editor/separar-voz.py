# Saca de una mezcla (voz + los sonidos de un video) los sonidos, que se conocen: se busca el filtro que mejor
# convierte el fondo conocido en lo que quedó en la mezcla (retraso, volumen, lo que cambió el códec) y se resta.
# Uso: python -E -P separar-voz.py <mezcla> <el video sin voz que se usó> <salida.wav>
import sys, numpy as np

def leer(ruta):
    import subprocess
    datos = subprocess.run(['ffmpeg', '-v', 'error', '-i', ruta, '-f', 'f32le', '-ac', '2', '-ar', '48000', '-'], capture_output=True).stdout
    return np.frombuffer(datos, dtype=np.float32).reshape(-1, 2).astype(np.float64)

mez, fon = leer(sys.argv[1]), leer(sys.argv[2])
n = min(len(mez), len(fon))
mez, fon = mez[:n], fon[:n]
SR = 48000
L = 1024  # coeficientes del filtro
salida = np.zeros_like(mez)
for c in range(2):
    y, x = mez[:, c], fon[:, c]
    # retraso grueso
    N = 1 << int(np.ceil(np.log2(2 * n)))
    X, Y = np.fft.rfft(x, N), np.fft.rfft(y, N)
    cc = np.fft.irfft(Y * np.conj(X), N)
    lag = int(np.argmax(np.abs(cc)))
    if lag > N // 2: lag -= N
    # filtro por mínimos cuadrados: y[t] ~ sum_k h[k] x[t - lag + L/2 - k]
    d = lag - L // 2
    xs = np.roll(x, d)
    Xs = np.fft.rfft(xs, N)
    rxx = np.fft.irfft(Xs * np.conj(Xs), N)[:L]
    rxy = np.fft.irfft(Y * np.conj(Xs), N)[:L]
    from numpy.linalg import solve
    R = np.empty((L, L))
    for i in range(L):
        R[i, i:] = rxx[: L - i]
        R[i:, i] = rxx[: L - i]
    h = solve(R + 1e-4 * rxx[0] * np.eye(L), rxy)
    est = np.convolve(xs, h)[:n]
    salida[:, c] = y - est
    print(f'canal {c}: retraso {lag} muestras, ganancia {np.abs(h).max():.3f}, pico del filtro en {int(np.argmax(np.abs(h)))}')
voz = salida.mean(axis=1)
# Donde no hay voz queda un resto muy bajo de los sonidos (los tics de un reloj, por ejemplo): se apaga, para que
# después una pausa se mida como silencio de verdad. Se deja 90 ms de aire a cada lado de la voz.
v = SR // 100  # ventanas de 10 ms
env = np.sqrt(np.convolve(voz ** 2, np.ones(3 * v) / (3 * v), mode='same'))
hay = env > 10 ** (-40 / 20)
aire = int(0.09 * SR)
hay = np.convolve(hay.astype(np.float64), np.ones(2 * aire + 1), mode='same') > 0.5
puerta = np.convolve(hay.astype(np.float64), np.hanning(2 * v + 1) / np.hanning(2 * v + 1).sum(), mode='same')
voz = voz * puerta
# cuánto quedó, de a medio segundo
def db(v): return 20 * np.log10(np.sqrt(np.mean(v ** 2)) + 1e-9)
paso = SR // 2
print('seg   mezcla  fondo  resto')
for k in range(0, n - paso, paso):
    print(f'{k / SR:5.1f} {db(mez[k:k + paso].mean(axis=1)):7.1f} {db(fon[k:k + paso].mean(axis=1)):6.1f} {db(voz[k:k + paso]):6.1f}')
import subprocess
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', '48000', '-ac', '1', '-i', '-', sys.argv[3]], input=voz.astype(np.float32).tobytes())
