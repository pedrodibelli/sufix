// Para los videos con animación (desde el #07): nada tiene un segundo escrito, cada cosa pasa cuando se dice una
// palabra. `lector` lee los subtítulos del video y dice en qué segundo empieza o termina cada una. Si cambia la voz,
// se vuelve a transcribir y la animación se acomoda sola; si una palabra ya no está, el render avisa cuál falta.
import {normalizar} from './marca';
import type {Palabra} from './Subtitulos';

export const lector = (palabras: Palabra[], video: string) => {
  const palabra = (texto: string, n: number) => {
    const clave = normalizar(texto);
    let k = 0;
    for (const w of palabras) if (normalizar(w.text) === clave && ++k === n) return w;
    throw new Error(`#${video}: en public/subs/${video}.json no está "${texto}" (vez ${n})`);
  };
  return {
    dice: (texto: string, n = 1) => palabra(texto, n).startMs / 1000, // el segundo en que empieza
    termina: (texto: string, n = 1) => palabra(texto, n).endMs / 1000,
    fin: palabras[palabras.length - 1].endMs / 1000, // cuando termina la voz
    // true mientras los tiempos sean los estimados de sintetizar.mjs (todavía no llegó la voz)
    estimado: palabras.some((w) => (w as Palabra & {sintetico?: boolean}).sintetico),
  };
};
