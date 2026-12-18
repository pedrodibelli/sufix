// Arma los subtítulos de un video ANTES de tener la voz: lee guiones/NN.txt y escribe public/subs/NN.json con los
// tiempos que tendría la voz de Valentino (CapCut). Así la animación, que cuelga de las palabras, se puede armar y
// mirar sin esperar el audio. Cuando llega la voz de verdad: `node transcribir.mjs NN` y `node alinear.mjs NN` pisan
// este archivo con los tiempos reales, y la animación se acomoda sola.
// Uso: node sintetizar.mjs 09
//
// El ritmo es el de Valentino A VELOCIDAD 1,5, que es como lo usa Pedro siempre (13/10/2026: "me gusta que hable
// rápido todo el tiempo"). Medido en el #08 y vuelto a medir en el #09 y el #10: 3,3 palabras por segundo contando
// las pausas, 51 ms por letra hablando, y pausas de ~0,30 s en una coma, ~0,43 s en un punto y ~0,48 s después de
// una pregunta. Si alguna vez cambia la velocidad, hay que volver a medir.
//
// En el guion:
//   [pausa 3.3]        silencio de 3,3 s (el reloj de una adivinanza, por ejemplo)
//   300{trescientas}   en pantalla va "300"; la duración se calcula con lo que se dice
import {readFileSync, writeFileSync} from 'node:fs';

const nn = process.argv[2];
if (!nn) {
  console.error('Uso: node sintetizar.mjs NN');
  process.exit(1);
}
const MS_LETRA = 51;
const MINIMO = 90;
const PAUSA = [
  [/[?!]+["”»]?$/, 480],
  [/(\.\.\.|…)["”»]?$/, 480],
  [/\.["”»]?$/, 430],
  [/[:;]["”»]?$/, 330],
  [/,["”»]?$/, 295],
];

const guion = readFileSync(`guiones/${nn}.txt`, 'utf8')
  .split('\n')
  .filter((r) => !r.trim().startsWith('#')) // los renglones con # son notas
  .join(' ');
const fichas = guion.match(/\[pausa [\d.,]+\]|\S+/g) ?? [];
const palabras = [];
let ms = 30;
for (const f of fichas) {
  const silencio = f.match(/^\[pausa ([\d.,]+)\]$/);
  if (silencio) {
    ms += Number(silencio[1].replace(',', '.')) * 1000;
    continue;
  }
  const m = f.match(/^(.*?)\{(.+)\}(.*)$/); // 300{trescientas}.
  const text = m ? m[1] + m[3] : f;
  const dicho = (m ? m[2] : f).replace(/_/g, ' ');
  const letras = dicho.replace(/[^a-záéíóúñü0-9]/gi, '').length;
  const dura = Math.max(MINIMO, letras * MS_LETRA);
  palabras.push({text, startMs: Math.round(ms), endMs: Math.round(ms + dura), sintetico: true});
  ms += dura;
  const pausa = PAUSA.find(([re]) => re.test(text));
  if (pausa) ms += pausa[1];
}
writeFileSync(`public/subs/${nn}.json`, JSON.stringify(palabras, null, 1));
const fin = palabras[palabras.length - 1].endMs / 1000;
console.log(`#${nn}: ${palabras.length} palabras, ${fin.toFixed(1)} s de voz (tiempos estimados: falta la voz de verdad)`);
