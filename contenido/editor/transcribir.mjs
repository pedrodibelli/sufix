// Uso: node transcribir.mjs 01  → lee public/crudos/01.mp4 y escribe public/subs/01.json
import {transcribe, toCaptions} from '@remotion/install-whisper-cpp';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {aPalabras} from './src/coloz/palabras.mjs';

const id = process.argv[2];
if (!id) throw new Error('Falta el número de video: node transcribir.mjs 01');
const whisperPath = path.join(process.cwd(), 'whisper.cpp');
const wav = path.join(process.cwd(), 'out', `${id}.wav`);
execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', `public/crudos/${id}.mp4`, '-ar', '16000', '-ac', '1', '-c:a', 'pcm_s16le', wav]);

const whisperCppOutput = await transcribe({
  inputPath: wav,
  whisperPath,
  whisperCppVersion: '1.7.6',
  model: 'large-v3-turbo',
  language: 'es',
  tokenLevelTimestamps: true,
});
const palabras = aPalabras(toCaptions({whisperCppOutput}).captions);
fs.writeFileSync(`public/subs/${id}.json`, JSON.stringify(palabras, null, 1));
console.log(palabras.map((p) => p.text).join(' '));
