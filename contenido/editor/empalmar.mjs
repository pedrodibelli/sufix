// Arma una voz nueva con pedazos de otras tomas ya hechas (6/11/2026, "Dos restaurantes" en versión anuncio: el cuerpo
// que aprobó Pedro queda igual y solo cambia el final). Cada pedazo son notas enteras de una toma de crudo-narrado.mjs;
// entre pedazo y pedazo queda la misma pausa que deja PAUSA (0,38 s), así no se nota el empalme.
// Uso: node empalmar.mjs <salida> <toma>:<desde>-<hasta> <toma>:<desde>-<hasta> ...
//   node empalmar.mjs public/dosresto/venta public/dosresto/martin:0-20 public/dosresto/fin-venta/martin:1-1
// Deja <salida>/voz.wav y <salida>/datos.json (el mismo formato que crudo-narrado.mjs).
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';

const [salida, ...partes] = process.argv.slice(2);
if (!salida || !partes.length) throw new Error('Uso: node empalmar.mjs <salida> <toma>:<desde>-<hasta> ...');
const MEDIA = 0.19; // la mitad de la pausa entre notas
fs.mkdirSync(salida, {recursive: true});

const piezas = partes.map((p, k) => {
  const [dir, rango] = p.split(':');
  const [a, b] = rango.split('-').map(Number);
  const datos = JSON.parse(fs.readFileSync(`${dir}/datos.json`, 'utf8'));
  const notas = datos.notas.slice(a, b + 1);
  const ultima = k === partes.length - 1;
  // de dónde a dónde se corta la toma: media pausa antes de la primera nota y media después de la última (sin pisar
  // la nota vecina); la primera pieza arranca en 0 y la última va hasta el final de su toma
  const antes = datos.notas[a - 1], despues = datos.notas[b + 1];
  const ini = k === 0 ? 0 : Math.max(0, notas[0].desde - Math.min(MEDIA, antes ? (notas[0].desde - antes.hasta) / 2 : MEDIA));
  const fin = ultima ? datos.total : Math.min(datos.total, notas.at(-1).hasta + Math.min(MEDIA, despues ? (despues.desde - notas.at(-1).hasta) / 2 : MEDIA));
  const relleno = k === 0 ? 0 : Math.max(0, MEDIA - (notas[0].desde - ini)); // silencio que falta adelante
  const cola = ultima ? 0 : Math.max(0, MEDIA - (fin - notas.at(-1).hasta)); // y atrás
  return {wav: `${dir}/voz.wav`, notas, ini, fin, relleno, cola};
});

// el audio: cada pedazo con un fundido de 8 ms en las puntas (sin clics) y su silencio, todo en fila
const filtro = piezas.map((p, k) => {
  const largo = p.fin - p.ini;
  return `[${k}]atrim=${p.ini.toFixed(4)}:${p.fin.toFixed(4)},asetpts=PTS-STARTPTS,afade=t=in:d=0.008,afade=t=out:st=${(largo - 0.008).toFixed(4)}:d=0.008` +
    (p.relleno ? `,adelay=${Math.round(p.relleno * 1000)}` : '') + (p.cola ? `,apad=pad_dur=${p.cola.toFixed(4)}` : '') + `[p${k}]`;
}).join(';') + ';' + piezas.map((_, k) => `[p${k}]`).join('') + `concat=n=${piezas.length}:v=0:a=1`;
const wav = `${salida}/voz.wav`;
execFileSync('ffmpeg', ['-v', 'error', '-y', ...piezas.flatMap((p) => ['-i', p.wav]), '-filter_complex', filtro, '-ar', '48000', '-ac', '1', wav], {stdio: 'inherit'});

// los tiempos: cada nota corrida a donde quedó su pedazo
let t = 0;
const notas = [];
const r = (x) => Number(x.toFixed(3));
for (const p of piezas) {
  const mover = (x) => r(x - p.ini + t + p.relleno);
  for (const n of p.notas) {
    notas.push({desde: mover(n.desde), hasta: mover(n.hasta), palabras: n.palabras.map(([w, x]) => [w, mover(x)]), dichas: n.dichas.map(([w, a, b]) => [w, mover(a), mover(b)])});
  }
  t += p.relleno + (p.fin - p.ini) + p.cola;
}
const total = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', wav]).toString());
fs.writeFileSync(`${salida}/datos.json`, JSON.stringify({total: r(total), notas}));
notas.forEach((n, k) => console.log(`${k + 1}: ${n.desde.toFixed(2)}-${n.hasta.toFixed(2)} s · ${n.palabras.map(([w]) => w).join(' ')}`));
console.log(`${salida}: ${total.toFixed(2)} s (calculado ${t.toFixed(2)} s)`);
