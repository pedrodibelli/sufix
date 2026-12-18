// Junta los pedacitos de Whisper en palabras enteras: [{text, startMs, endMs}].
// El final de cada palabra es el tiempo DTW de su último pedacito (`timestampMs`), que es el que acierta: los
// startMs/endMs de Whisper se corren hasta un segundo en un tramo largo sin pausas (pasó en el #05). Cada palabra
// empieza donde termina la anterior; las pausas las pone después `alinear.mjs`, mirando el audio.
const SIGNO = /^[.,;:!?¿¡…]+$/;

export const aPalabras = (captions) => {
  const palabras = [];
  for (const c of captions) {
    const fin = c.timestampMs ?? c.endMs;
    const nueva = c.text.startsWith(' ') || palabras.length === 0;
    if (nueva) palabras.push({text: c.text.trim(), startMs: c.startMs, endMs: fin});
    else {
      const p = palabras[palabras.length - 1];
      p.text += c.text;
      if (!SIGNO.test(c.text.trim())) p.endMs = fin; // un punto o una coma no alargan la palabra
    }
  }
  const limpias = palabras.filter((p) => p.text && !SIGNO.test(p.text));
  limpias.forEach((p, k) => {
    if (k > 0) p.startMs = limpias[k - 1].endMs;
    if (p.endMs < p.startMs + 60) p.endMs = p.startMs + 60;
  });
  return limpias;
};
