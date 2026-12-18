// La voz de un video de Sufix con Chatterbox (gratis, corre en la compu; Pedro no quiere gastar los créditos de
// ElevenLabs de Coloz en Sufix, 19/11/2026). Mismo resultado que crudo-narrado.mjs: lee src/sufix/<id>/guion.json
// ({igual, notas: [{mostrar, decir}]}), genera el texto entero de una vez (frase por frase suena cortado) y deja
// public/<id>/<voz>/voz.wav + datos.json ({total, notas: [{desde, hasta, palabras: [[texto, s]]}]}).
// Los tiempos de cada palabra salen de Whisper, alineando letra por letra lo que debía decir con lo que oyó.
// Uso: node crudo-chatterbox.mjs <id> [voz]   ·   TEMPO=1.1 acelera, SEMILLA=8 prueba otra toma, EXAG=0.7 más energía
// La voz "hombre6" es la 610 del banco de Google de español argentino (OpenSLR 61, CC BY-SA 4.0): al subir el video
// va un renglón en la descripción nombrando el banco. Chatterbox y el banco viven en chatterbox/ (fuera de git).
import {transcribe, toCaptions} from '@remotion/install-whisper-cpp';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {aPalabras} from './src/coloz/palabras.mjs';

const VOCES = {hombre6: 'chatterbox/banco/male_610.wav'};
const [id, voz = 'hombre6'] = process.argv.slice(2);
if (!id || !VOCES[voz]) throw new Error('Uso: node crudo-chatterbox.mjs <id> [' + Object.keys(VOCES).join('|') + ']');
const TEMPO = Number(process.env.TEMPO || 1);
const ff = (args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], {stdio: 'inherit'});
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');

const {igual = [], notas} = JSON.parse(fs.readFileSync(`src/sufix/${id}/guion.json`, 'utf8'));
const dir = `public/${id}/${voz}`;
fs.mkdirSync(dir, {recursive: true});
fs.mkdirSync('out', {recursive: true});
const base = path.resolve(`out/${id}-${voz}`);

// 1. la voz cruda
const pedido = {texto: notas.map((n) => n.decir).join(' '), ref: path.resolve(VOCES[voz]), seed: Number(process.env.SEMILLA || 7), exaggeration: Number(process.env.EXAG || 0.65), cfg: 0.4, temperature: 0.8};
fs.writeFileSync(`${base}-pedido.json`, JSON.stringify(pedido));
execFileSync(path.resolve('chatterbox/venv/Scripts/python.exe'), ['-I', path.resolve('voz-chatterbox.py'), `${base}-pedido.json`, `${base}-crudo.wav`], {
  stdio: 'inherit',
  env: {...process.env, HF_HOME: path.resolve('chatterbox/hf'), HF_HUB_OFFLINE: '1', HF_HUB_DISABLE_XET: '1', HF_HUB_DISABLE_SYMLINKS_WARNING: '1'},
});

// 2. sin el silencio de las puntas, a la velocidad pedida y al volumen de siempre
const recorte = 'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse';
const wav = `${dir}/voz.wav`;
ff(['-i', `${base}-crudo.wav`, '-af', `${recorte},${TEMPO !== 1 ? `atempo=${TEMPO},` : ''}apad=pad_dur=0.25,loudnorm=I=-16:TP=-1.5:LRA=11`, '-ar', '48000', '-ac', '1', wav]);
const total = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', wav]).toString());

// 3. lo que oye Whisper, con el tiempo de cada letra
ff(['-i', wav, '-ar', '16000', '-ac', '1', '-c:a', 'pcm_s16le', `${base}-16k.wav`]);
const salida = await transcribe({inputPath: `${base}-16k.wav`, whisperPath: path.resolve('whisper.cpp'), whisperCppVersion: '1.7.6', model: 'large-v3-turbo', language: 'es', tokenLevelTimestamps: true, printOutput: false});
const oidas = aPalabras(toCaptions({whisperCppOutput: salida}).captions);
console.log('Whisper oyó:', oidas.map((p) => p.text).join(' '));
const letrasO = [];
for (const p of oidas) {
  const l = [...norm(p.text)];
  l.forEach((c, k) => letrasO.push({c, t: (p.startMs + ((p.endMs - p.startMs) * k) / l.length) / 1000, fin: (p.startMs + ((p.endMs - p.startMs) * (k + 1)) / l.length) / 1000}));
}

// 4. lo que debía decir, letra por letra (cada letra sabe a qué palabra y a qué nota pertenece)
const letrasE = [];
const dichas = notas.map((n, i) => n.decir.split(/\s+/).filter((w) => norm(w)).map((w) => {
  const d = {t: norm(w), i, desde: null, hasta: null, letras: []};
  for (const c of d.t) { d.letras.push(letrasE.length); letrasE.push({c}); }
  return d;
}));

// 5. alineación (distancia de edición) y el tiempo de cada letra esperada
const n = letrasE.length, m = letrasO.length;
const D = Array.from({length: n + 1}, (_, a) => Int32Array.from({length: m + 1}, (_, b) => (a === 0 ? b : b === 0 ? a : 0)));
for (let a = 1; a <= n; a++) for (let b = 1; b <= m; b++) D[a][b] = Math.min(D[a - 1][b] + 1, D[a][b - 1] + 1, D[a - 1][b - 1] + (letrasE[a - 1].c === letrasO[b - 1].c ? 0 : 1));
for (let a = n, b = m; a > 0 && b > 0;) {
  if (D[a][b] === D[a - 1][b - 1] + (letrasE[a - 1].c === letrasO[b - 1].c ? 0 : 1)) { letrasE[a - 1].o = letrasO[b - 1]; a--; b--; }
  else if (D[a][b] === D[a - 1][b] + 1) a--;
  else b--;
}
// las letras que Whisper no oyó (ej. "punto" cuando escribe "sufix.com.ar") se reparten entre las vecinas
const conT = letrasE.map((e, k) => (e.o ? k : -1)).filter((k) => k >= 0);
letrasE.forEach((e, k) => {
  if (e.o) { e.t = e.o.t; e.fin = e.o.fin; return; }
  const ant = conT.filter((j) => j < k).at(-1), sig = conT.find((j) => j > k);
  const t0 = ant !== undefined ? letrasE[ant].o.fin : 0, t1 = sig !== undefined ? letrasE[sig].o.t : total;
  const a0 = ant ?? -1, a1 = sig ?? letrasE.length;
  e.t = t0 + ((t1 - t0) * (k - a0 - 1)) / (a1 - a0 - 1);
  e.fin = t0 + ((t1 - t0) * (k - a0)) / (a1 - a0 - 1);
});
for (const d of dichas.flat()) { d.desde = letrasE[d.letras[0]].t; d.hasta = letrasE[d.letras.at(-1)].fin; }

// 6. datos.json: cada palabra que se muestra, con el segundo en que se dice
const datos = notas.map(({mostrar}, i) => {
  const ds = dichas[i];
  let j = 0;
  const palabras = mostrar.split(/\s+/).filter((p) => norm(p)).map((p) => {
    const eq = igual.find(([a]) => norm(a) === norm(p));
    const k = ds.slice(j, j + 3).findIndex((d) => d.t === norm(p));
    const salto = k >= 0 ? k : 0;
    const t = ds[Math.min(j + salto, ds.length - 1)].desde;
    j += salto + (eq && k < 0 ? eq[1].split(/\s+/).length : 1);
    return [p, Number(t.toFixed(3))];
  });
  return {desde: Number(ds[0].desde.toFixed(3)), hasta: Number(ds.at(-1).hasta.toFixed(3)), palabras, dichas: ds.map((d) => [d.t, Number(d.desde.toFixed(3)), Number(d.hasta.toFixed(3))])};
});
fs.writeFileSync(`${dir}/datos.json`, JSON.stringify({total: Number(total.toFixed(3)), ...(TEMPO !== 1 ? {tempo: TEMPO} : {}), notas: datos}));
const faltan = letrasE.filter((e) => !e.o).length;
console.log(`${wav} · ${total.toFixed(2)} s · ${notas.length} notas · letras que Whisper no oyó ${faltan} de ${n}`);
datos.forEach((d, i) => console.log(`${d.desde.toFixed(2)}-${d.hasta.toFixed(2)}  ${notas[i].mostrar}`));
