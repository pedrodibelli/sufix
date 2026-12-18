// Engancha la voz de un video animado (desde el #09): toma el audio que dejó Pedro, lo deja parejo, le pone los
// silencios que pide el guion (`[pausa 3.3]`: el reloj de una adivinanza) y saca los subtítulos con los tiempos de
// verdad. Después de esto el video ya no usa los tiempos estimados de sintetizar.mjs: la animación se acomoda sola
// y suena la voz (cada video lo detecta: `estimado` en src/coloz/guion.ts).
// Uso: node voz.mjs 09 [ruta del audio]
//   Sin ruta, busca NN-voz.(m4a|mp4|mov|wav|mp3|aac|flac) en ../material y en la carpeta de iCloud.
// Deja: public/crudos/NN-voz.wav (lo que suena), public/crudos/NN.mp4 (solo sonido, para transcribir y alinear)
// y public/subs/NN.json. Al final lista las palabras: revisar los números ("9", "300", "4,6"), "NFC" y "QR", que
// son de las que cuelga la animación; si falta una, el render dice cuál.
import {execFileSync, spawnSync} from 'node:child_process';
import {existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync} from 'node:fs';
import path from 'node:path';

const nn = process.argv[2];
if (!nn) throw new Error('Uso: node voz.mjs NN [ruta del audio]');
const ICLOUD = 'A:/Escritorio/iCloudDrive/Coloz NFC';
// Si hay más de una (Pedro volvió a generar la voz y la dejó con otra extensión), vale la más nueva.
const buscar = () => {
  const halladas = [];
  for (const dir of ['../material', ICLOUD]) {
    if (!existsSync(dir)) continue;
    for (const x of readdirSync(dir)) {
      if (new RegExp(`^${nn}-voz\\.(m4a|mp4|mov|wav|mp3|aac|flac)$`, 'i').test(x)) halladas.push(path.join(dir, x));
    }
  }
  if (!halladas.length) throw new Error(`No encuentro ${nn}-voz en ../material ni en ${ICLOUD}`);
  return halladas.sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs)[0];
};
const origen = process.argv[3] ?? buscar();
mkdirSync('out', {recursive: true});
const ff = (...args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args]);
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9ñ]/g, '');

// 1) Mono, 48 kHz, sin el silencio de las puntas y a -14 LUFS (como las voces de los otros videos).
const limpio = `out/${nn}-voz-limpia.wav`;
ff('-i', origen, '-vn', '-ac', '1', '-ar', '48000', '-af', 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.12,areverse,loudnorm=I=-14:TP=-1.5:LRA=11', limpio);

// 2) Los silencios del guion. Cada `[pausa X]` va entre dos palabras: se buscan en una primera transcripción.
const guion = readFileSync(`guiones/${nn}.txt`, 'utf8').split('\n').filter((r) => !r.trim().startsWith('#')).join(' ');
const fichas = guion.match(/\[pausa [\d.,]+\]|\S+/g) ?? [];
const pausas = []; // {antes, despues: [formas], segundos}
fichas.forEach((f, k) => {
  const m = f.match(/^\[pausa ([\d.,]+)\]$/);
  if (!m) return;
  const formas = (x) => {
    const g = x.match(/^(.*?)\{(.+)\}(.*)$/);
    return g ? [norm(g[1] + g[3]), norm(g[2].split('_')[0])] : [norm(x)];
  };
  pausas.push({antes: formas(fichas[k - 1]), despues: formas(fichas[k + 1]), segundos: Number(m[1].replace(',', '.'))});
});

const transcribir = (wav) => {
  ff('-i', wav, '-c:a', 'aac', '-b:a', '192k', `public/crudos/${nn}.mp4`);
  execFileSync('node', ['transcribir.mjs', nn], {stdio: ['ignore', 'ignore', 'inherit']});
  return JSON.parse(readFileSync(`public/subs/${nn}.json`, 'utf8'));
};

let final = limpio;
if (pausas.length) {
  const palabras = transcribir(limpio);
  // Todos los silencios del audio, [desde, hasta] en segundos.
  const registro = spawnSync('ffmpeg', ['-hide_banner', '-i', limpio, '-af', 'silencedetect=noise=-38dB:d=0.1', '-f', 'null', '-']).stderr.toString();
  const desdes = [...registro.matchAll(/silence_start: ([\d.]+)/g)].map((m) => Number(m[1]));
  const hastas = [...registro.matchAll(/silence_end: ([\d.]+)/g)].map((m) => Number(m[1]));
  const silencios = desdes.map((a, k) => [a, hastas[k] ?? a]);
  const cortes = []; // [segundo donde va el silencio, cuánto silencio hay que agregar]
  for (const p of pausas) {
    const i = palabras.findIndex((w, k) => p.antes.includes(norm(w.text)) && palabras[k + 1] && p.despues.includes(norm(palabras[k + 1].text)));
    if (i < 0) throw new Error(`#${nn}: no encuentro en la voz dónde va la pausa (después de "${p.antes[0]}", antes de "${p.despues[0]}"). Palabras: ${palabras.map((w) => w.text).join(' ')}`);
    // Los tiempos de la transcripción no son exactos al final de una frase: el silencio de verdad se mide en el audio.
    const cerca = (palabras[i].endMs + palabras[i + 1].startMs) / 2000;
    const real = silencios.filter(([a, z]) => a <= cerca + 0.4 && z >= cerca - 0.4).sort((x, y) => y[1] - y[0] - (x[1] - x[0]))[0];
    const hueco = real ? real[1] - real[0] : (palabras[i + 1].startMs - palabras[i].endMs) / 1000;
    const medio = real ? (real[0] + real[1]) / 2 : cerca;
    // Después de la pregunta la voz ya deja su pausa; el guion pide X segundos más para el reloj.
    cortes.push([medio, Math.max(0, p.segundos + 0.5 - hueco)]);
    console.log(`pausa después de "${palabras[i].text}": había ${hueco.toFixed(2)} s, se agregan ${cortes[cortes.length - 1][1].toFixed(2)} s`);
  }
  // Se parte el audio en cada corte y se vuelve a unir con el silencio en el medio.
  const dur = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', limpio]).toString());
  const bordes = [0, ...cortes.map((c) => c[0]), dur];
  const partes = [];
  const filtros = [];
  for (let k = 0; k + 1 < bordes.length; k++) {
    filtros.push(`[0:a]atrim=${bordes[k]}:${bordes[k + 1]},asetpts=PTS-STARTPTS[p${k}]`);
    partes.push(`[p${k}]`);
    if (k < cortes.length) {
      filtros.push(`anullsrc=r=48000:cl=mono,atrim=0:${cortes[k][1]}[s${k}]`);
      partes.push(`[s${k}]`);
    }
  }
  final = `out/${nn}-voz-pausas.wav`;
  ff('-i', limpio, '-filter_complex', `${filtros.join(';')};${partes.join('')}concat=n=${partes.length}:v=0:a=1[a]`, '-map', '[a]', final);
}

// 3) Lo que suena y lo que se transcribe; después, alinear a las pausas reales.
ff('-i', final, '-c:a', 'pcm_s16le', `public/crudos/${nn}-voz.wav`);
const palabras = transcribir(final);
execFileSync('node', ['alinear.mjs', nn], {stdio: ['ignore', 'ignore', 'inherit']});
let listas = JSON.parse(readFileSync(`public/subs/${nn}.json`, 'utf8'));

// 4) Los números y las siglas, como los escribe el guion: si el guion dice `9{nueve}` y la transcripción trae
// "nueve" (a veces lo pone en letras y a veces en cifras), se deja "9", que es de lo que cuelga la animación.
// Se recorre el guion y la transcripción a la par, para tocar solo ESA vez (el "cinco" de "cinco estrellas" no es
// el de "sigue en 5{cinco}"). También sirve para una palabra que la transcripción parte en dos:
// `comprármelas{comprarme_las}`.
const guionPalabras = fichas
  .filter((x) => !x.startsWith('[pausa'))
  .map((x) => {
    const g = x.match(/^(.*?)\{(.+)\}(.*)$/);
    return g ? {cifra: g[1], ver: norm(g[1]), dicho: g[2].split('_').map(norm)} : {ver: norm(x), crudo: x};
  });
let ti = 0;
for (const tk of guionPalabras) {
  let hallado = -1;
  let enLetras = false;
  for (let d = 0; d <= 3 && ti + d < listas.length && hallado < 0; d++) {
    if (tk.dicho && tk.dicho.every((x, j) => listas[ti + d + j] && norm(listas[ti + d + j].text) === x)) {
      hallado = ti + d;
      enLetras = true;
    } else if (norm(listas[ti + d].text) === tk.ver) hallado = ti + d;
  }
  if (hallado < 0) {
    ti++; // no se encontró cerca: se sigue de largo, a la par
    continue;
  }
  if (enLetras && tk.dicho) {
    const ult = listas[hallado + tk.dicho.length - 1];
    const cola = ult.text.match(/[.,:;?!…»”"]+$/)?.[0] ?? '';
    const junta = {...listas[hallado], text: tk.cifra + cola, endMs: ult.endMs};
    if (listas[hallado].whisper && ult.whisper) junta.whisper = [listas[hallado].whisper[0], ult.whisper[1]];
    listas = [...listas.slice(0, hallado), junta, ...listas.slice(hallado + tk.dicho.length)];
  }
  // La palabra, como la escribe el guion: la transcripción pone "ocupas" por "ocupás", "laser" o "CELU".
  if (!enLetras && tk.crudo) {
    const limpia = (x) => x.replace(/^[¿¡"«“]+|[.,:;?!…»”"]+$/g, '');
    const w = listas[hallado];
    if (limpia(tk.crudo) && limpia(w.text) !== limpia(tk.crudo)) w.text = w.text.split(limpia(w.text)).join(limpia(tk.crudo));
  }
  ti = hallado + 1;
}
writeFileSync(`public/subs/${nn}.json`, JSON.stringify(listas, null, 1));
console.log(`#${nn}: ${listas.length} palabras, ${(listas[listas.length - 1].endMs / 1000).toFixed(1)} s de voz (${path.basename(origen)})`);
console.log(listas.map((w) => w.text).join(' '));
void palabras;
