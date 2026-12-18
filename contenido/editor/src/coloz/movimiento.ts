import {Easing} from 'remotion';

// Reglas de movimiento para lo nuevo (tomadas de Motion Architect, licencia MIT, 17/11/2026).
// Qué usar y cuándo: CLAUDE.md → "Movimiento". Los tiempos van en segundos, como el resto de `coloz/`.

export const CURVA = {
  /** Lo que entra o aparece: arranca rápido y frena suave. La de siempre. */
  entrada: Easing.bezier(0.23, 1, 0.32, 1),
  /** Lo que se mueve dentro del cuadro, de un lugar a otro. */
  mover: Easing.bezier(0.77, 0, 0.175, 1),
  /** Lo que se va: arranca lento y acelera. Solo para salidas. */
  salida: Easing.bezier(0.55, 0, 1, 0.45),
};

export const TIEMPO = {
  micro: 0.3, // un ícono, una tilde, un chip
  texto: 0.5, // un cartel o un título que entra
  entrePalabras: 0.12, // escalonado de palabras
  entreTarjetas: 0.25, // escalonado de tarjetas o placas
  escena: 0.45, // transición entre escenas
};

const tramo = (x: number) => Math.min(1, Math.max(0, x));

/** Lo mínimo que un cartel o título queda quieto en pantalla: 1 s + 0,1 s por letra (no aplica a los subtítulos, que siguen la voz). */
export const enPantalla = (texto: string) => 1 + 0.1 * texto.replace(/\s|\*/g, '').length;

/**
 * Entrada base: opacidad, sube unos px, crece desde 0,95 (nunca desde 0) y se desenfoca al empezar.
 * `t` = segundos desde que empieza a entrar.
 */
export const entrada = (t: number, dur = TIEMPO.texto, {sube = 30, desde = 0.95, blur = 6} = {}) => {
  const p = CURVA.entrada(tramo(t / dur));
  return {
    opacity: p,
    transform: `translateY(${(1 - p) * sube}px) scale(${desde + (1 - desde) * p})`,
    filter: blur ? `blur(${(1 - p) * blur}px)` : undefined,
  };
};

/**
 * Salida: más corta que la entrada (el 70%), se achica apenas y se apaga.
 * `quedan` = segundos que faltan para que termine de irse.
 */
export const salida = (quedan: number, dur = TIEMPO.texto * 0.7, {hasta = 0.97, baja = 0} = {}) => {
  const p = CURVA.salida(tramo(1 - quedan / dur));
  return {
    opacity: 1 - p,
    transform: `translateY(${p * baja}px) scale(${1 - (1 - hasta) * p})`,
  };
};

/** Cuándo entra el elemento `i` de un grupo (palabras, tarjetas): el orden de entrada es el orden de lectura. */
export const escalonado = (i: number, paso = TIEMPO.entreTarjetas) => i * paso;
