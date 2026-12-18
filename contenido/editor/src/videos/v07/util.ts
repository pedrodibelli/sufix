import {Easing, interpolate, spring} from 'remotion';

export const FPS = 30;
export const suave = Easing.inOut(Easing.cubic);
export const frena = Easing.out(Easing.cubic);

// 0 antes de `a`, 1 después de `b`.
export const rampa = (t: number, a: number, b: number, curva: (x: number) => number = suave) =>
  interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: curva});

// Un resorte que arranca en el segundo `en` (0 antes).
export const resorte = (t: number, en: number, damping = 13, stiffness = 170) =>
  t < en ? 0 : spring({frame: Math.round((t - en) * FPS), fps: FPS, config: {damping, stiffness}});

export const mezcla = (a: number, b: number, p: number) => a + (b - a) * p;

// Recorre puntos [segundo, valor], con una curva suave en cada tramo.
export const camino = (t: number, puntos: [number, number][]) => {
  if (t <= puntos[0][0]) return puntos[0][1];
  for (let k = 1; k < puntos.length; k++) {
    if (t <= puntos[k][0]) {
      const [t0, v0] = puntos[k - 1];
      const [t1, v1] = puntos[k];
      return v0 + (v1 - v0) * suave((t - t0) / (t1 - t0));
    }
  }
  return puntos[puntos.length - 1][1];
};

// Un golpe que se apaga: 1 en `en` y casi 0 medio segundo después.
export const pulso = (t: number, en: number, dura = 0.6) => (t < en || t > en + dura ? 0 : (1 - (t - en) / dura) ** 2);

// 4.3 → "4,3" · 600 → "600"
export const coma = (n: number) => n.toFixed(1).replace('.', ',');
