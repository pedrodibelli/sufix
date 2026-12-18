// Uso: node alinear.mjs 01 → ajusta los tiempos de public/subs/01.json a las pausas reales del audio.
// Los finales de palabra ya vienen bien de `transcribir.mjs` (DTW), pero cada palabra arranca pegada a la anterior:
// después de una pausa, el cartel aparecería antes de que se diga. Acá se buscan las pausas en el audio y la palabra
// que sigue a cada una pasa a empezar cuando vuelve la voz.
// Una pausa es lo que suena bastante más bajo que la voz durante 0,12 s o más. No es un umbral fijo: una voz
// mejorada (comprimida) casi no tiene silencio de verdad, y con -32 dB fijos en el #05 no se encontraba ninguna.
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';

const id = process.argv[2];
if (!id) throw new Error('Falta el número de video: node alinear.mjs 01');
const BAJO = Number(process.argv[3] ?? 13); // dB por debajo de la voz que cuentan como pausa
const f = `public/subs/${id}.json`;
const wav = `out/${id}.wav`;
const palabras = JSON.parse(fs.readFileSync(f, 'utf8'));
for (const w of palabras) if (!w.whisper) w.whisper = [w.startMs, w.endMs]; // los tiempos de la transcripción, por si se corre dos veces

// Siempre del crudo de ahora: si el crudo cambió, un wav viejo ya no sirve.
fs.mkdirSync('out', {recursive: true});
execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', `public/crudos/${id}.mp4`, '-ar', '16000', '-ac', '1', '-c:a', 'pcm_s16le', wav]);
const b = fs.readFileSync(wav);
const ini = b.indexOf('data') + 8;
const s = new Int16Array(b.buffer.slice(b.byteOffset + ini, b.byteOffset + ini + Math.floor((b.length - ini) / 2) * 2));

// Volumen cada 10 ms, en dB. La voz es el nivel que se supera el 10% del tiempo.
const nivel = [];
for (let k = 0; k + 160 <= s.length; k += 160) {
  let a = 0;
  for (let j = 0; j < 160; j++) a += s[k + j] ** 2;
  nivel.push(10 * Math.log10(1 + a / 160));
}
const voz = [...nivel].sort((x, y) => x - y)[Math.floor(nivel.length * 0.9)];
let pausas = []; // [desde, hasta] en ms
let desde = -1;
nivel.forEach((n, k) => {
  const calla = n < voz - BAJO;
  if (calla && desde < 0) desde = k;
  const corta = !calla || k === nivel.length - 1;
  if (corta && desde >= 0) {
    if (k - desde >= 12) pausas.push([desde * 10, k * 10]);
    desde = -1;
  }
});
// Los bordes de cada pausa se estiran mientras siga sonando bajo (el final de una palabra que se apaga, una
// respiración), y dos pausas con una respiración en el medio son una sola.
const casi = voz - BAJO + 4;
pausas = pausas.map(([a, z]) => {
  let i = a / 10;
  let j = z / 10;
  while (i > 0 && nivel[i - 1] < casi) i--;
  while (j < nivel.length && nivel[j] < casi) j++;
  return [i * 10, j * 10];
});
pausas = pausas.reduce((junta, p) => {
  const ant = junta[junta.length - 1];
  const entre = ant ? Math.max(...nivel.slice(ant[1] / 10, p[0] / 10)) : 0;
  if (ant && p[0] - ant[1] < 250 && entre < voz - 6) ant[1] = p[1];
  else junta.push([...p]);
  return junta;
}, []);

for (const w of palabras) [w.startMs, w.endMs] = w.whisper;
const hechas = [];
for (const [a, z] of pausas) {
  const medio = (a + z) / 2;
  const k = palabras.findIndex((w, i) => medio >= (i ? palabras[i - 1].whisper[1] : 0) && medio < w.whisper[1]);
  if (k < 0) continue; // después de la última palabra
  const w = palabras[k];
  const antes = k ? palabras[k - 1] : null;
  if (antes && a - antes.whisper[1] > 200) continue; // en el medio de una palabra (la "p" de "copado"): no es una pausa
  if (z >= w.whisper[1]) continue; // la voz volvería después de la palabra: algo no cierra, se deja como está
  w.startMs = z;
  if (w.endMs < z + 60) w.endMs = z + 60; // una palabra cortita ("y", "en") justo después de la pausa
  if (palabras[k + 1] && palabras[k + 1].startMs < w.endMs) palabras[k + 1].startMs = w.endMs;
  if (antes && a > antes.endMs) antes.endMs = Math.min(a, antes.endMs + 350); // la de antes dura hasta que calla
  hechas.push(`${(a / 1000).toFixed(2)}-${(z / 1000).toFixed(2)}  ${antes ? antes.text : '(arranque)'} | ${w.text}`);
}

fs.writeFileSync(f, JSON.stringify(palabras, null, 1));
console.log(`${pausas.length} pausas en el audio, ${hechas.length} usadas (pausa · palabra de antes | palabra que arranca):`);
console.log(hechas.join('\n'));
