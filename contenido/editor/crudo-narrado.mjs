// La voz de un anuncio leída de corrido por ElevenLabs (3/11/2026, Pedro: "que la voz parezca fluida, que no sean
// oraciones que se cortan sin sentido"). El guion entero va en un solo pedido y el audio queda ENTERO, con las pausas
// que hizo la voz: el video se acomoda a la voz, no al revés. ElevenLabs devuelve el segundo de cada letra, así que
// cada palabra tiene su tiempo exacto (sin whisper). Whisper solo se usa al final para revisar que no repita ni se coma
// nada (la voz a veces repite una palabra: si pasa, borrar out/<id>-<voz>.mp3 y correr de nuevo).
// Lee src/videos/<id>/guion.json ({igual, notas: [{mostrar, decir}]}); "igual" dice cómo se pronuncia lo que se
// muestra distinto (QR = "cu erre", 87 = "ochenta y siete").
// Deja public/<id>/<voz>/voz.wav y public/<id>/<voz>/datos.json ({total, notas: [{desde, hasta, palabras: [[texto, s]]}]}).
// Uso: node crudo-narrado.mjs r1 antonio
import {execFileSync, spawnSync} from 'node:child_process';
import fs from 'node:fs';

const [id, voz = 'antonio'] = process.argv.slice(2);
// TEMPO=1.1 acelera la voz sin cambiarle el tono (v4 no tiene el control de velocidad); los tiempos se corrigen solos
const TEMPO = Number(process.env.TEMPO || 1);
if (!id) throw new Error('Uso: node crudo-narrado.mjs <id> [voz]');
const ff = (args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], {stdio: 'inherit'});
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');
// En Sufix los videos van en src/sufix/<id>/; si no está ahí, lo busca en src/videos/ (los de Coloz).
const guion = fs.existsSync(`src/sufix/${id}/guion.json`) ? `src/sufix/${id}/guion.json` : `src/videos/${id}/guion.json`;
const {igual, notas} = JSON.parse(fs.readFileSync(guion, 'utf8'));
const dir = `public/${id}/${voz}`;
fs.mkdirSync(dir, {recursive: true});
fs.mkdirSync('out', {recursive: true});

const texto = notas.map((n) => n.decir).join(' ');
const base = `out/${id}-${voz}`;
if (!fs.existsSync(`${base}.mp3`)) execFileSync('node', ['voz-eleven.mjs', 'narrar', voz, base, texto], {stdio: 'inherit'});
const al = JSON.parse(fs.readFileSync(`${base}.json`, 'utf8'));
if (al.characters.join('') !== texto) throw new Error('El texto alineado no coincide con el guion');

// el take entero al volumen de siempre, sin el silencio del principio (el del final queda corto)
const wav = `${dir}/voz.wav`;
ff(['-i', `${base}.mp3`, '-af', 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.15,areverse,' + (TEMPO !== 1 ? `atempo=${TEMPO},` : '') + 'loudnorm=I=-14:TP=-1.5:LRA=9', '-ar', '48000', '-ac', '1', wav]);
const total = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', wav]).toString());
// lo que se recortó adelante, para correr los tiempos de ElevenLabs
const primera = al.character_start_times_seconds[[...texto].findIndex((c) => norm(c))];
const corrido = Math.max(0, primera - 0.02);

let o = 0;
const todas = [];
const datos = notas.map(({mostrar, decir}) => {
  const dichas = [];
  for (const m of decir.matchAll(/\S+/g)) {
    const letras = [...m[0]].map((c, i) => [c, o + m.index + i]).filter(([c]) => norm(c));
    dichas.push({t: norm(m[0]), desde: (al.character_start_times_seconds[letras[0][1]] - corrido) / TEMPO, hasta: (al.character_end_times_seconds[letras.at(-1)[1]] - corrido) / TEMPO});
  }
  todas.push(...dichas);
  o += decir.length + 1;
  // cada palabra que se muestra, con el tiempo de la primera palabra con que se dice
  let j = 0;
  const palabras = mostrar.split(/\s+/).map((p) => {
    // si la voz lo dice tal cual ("QR"), va directo; si no, como se pronuncia ("cu erre")
    const eq = igual.find(([a]) => norm(a) === norm(p));
    const directo = dichas.slice(j, j + 3).some((d) => d.t === norm(p));
    const dice = eq && !directo ? eq[1].split(/\s+/).map(norm) : [norm(p)];
    while (j < dichas.length && dichas[j].t !== dice[0]) j++;
    if (j === dichas.length) throw new Error(`No encontré "${p}" en "${mostrar}"`);
    const t = dichas[j].desde;
    j += dice.length;
    return [p, Number(Math.max(0, t).toFixed(3))];
  });
  // dichas: todo lo que dice la voz en esa nota (aunque no se muestre), [palabra, desde, hasta]
  return {desde: Number(Math.max(0, dichas[0].desde).toFixed(3)), hasta: Number(dichas.at(-1).hasta.toFixed(3)), palabras, dichas: dichas.map((d) => [d.t, Number(d.desde.toFixed(3)), Number(d.hasta.toFixed(3))])};
});
// RAPIDO="nfc=1.6" acelera solo esas palabras (Pedro, 4/11/2026: Martín Álvarez decía "NFC" muy lento) y PAUSA=0.3
// achica a eso los silencios más largos entre palabra y palabra. Los tiempos se corrigen solos.
const RAPIDO = Object.fromEntries((process.env.RAPIDO || '').split(',').filter(Boolean).map((x) => [norm(x.split('=')[0]), Number(x.split('=')[1])]));
const PAUSA = Number(process.env.PAUSA || 0);
let totalRap = total;
if (Object.keys(RAPIDO).length || PAUSA) {
  const tramos = []; // [desde, hasta, tempo]; tempo 0 = ese pedazo se saca
  todas.forEach((d, i) => {
    if (RAPIDO[d.t]) tramos.push([d.desde - 0.015, d.hasta + 0.015, RAPIDO[d.t]]);
    const sig = todas[i + 1];
    if (PAUSA && sig && sig.desde - d.hasta > PAUSA) tramos.push([d.hasta + PAUSA / 2, sig.desde - PAUSA / 2, 0]);
  });
  tramos.sort((a, b) => a[0] - b[0]);
  const piezas = [];
  let t = 0;
  for (const [a, b, r] of tramos) {
    if (a > t) piezas.push([t, a, 1]);
    piezas.push([Math.max(a, t), b, r]);
    t = b;
  }
  piezas.push([t, total, 1]);
  const usar = piezas.filter(([a, b, r]) => r !== 0 && b - a > 0.001);
  const filtro = usar.map(([a, b, r], k) => `[0]atrim=${a.toFixed(4)}:${b.toFixed(4)},asetpts=PTS-STARTPTS${r !== 1 ? `,atempo=${r}` : ''}[p${k}]`).join(';') + ';' + usar.map((_, k) => `[p${k}]`).join('') + `concat=n=${usar.length}:v=0:a=1`;
  const tmp = `${dir}/voz-tmp.wav`;
  ff(['-i', wav, '-filter_complex', filtro, '-ar', '48000', '-ac', '1', tmp]);
  fs.renameSync(tmp, wav);
  const mover = (x) => {
    let n = 0;
    for (const [a, b, r] of piezas) {
      if (x <= a) break;
      if (r !== 0) n += (Math.min(x, b) - a) / r;
    }
    return Number(n.toFixed(3));
  };
  for (const d of datos) {
    d.desde = mover(d.desde);
    d.hasta = mover(d.hasta);
    d.palabras = d.palabras.map(([p, x]) => [p, mover(x)]);
    d.dichas = d.dichas.map(([p, a, b]) => [p, mover(a), mover(b)]);
  }
  totalRap = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', wav]).toString());
  console.log(`acelerado: ${Object.entries(RAPIDO).map(([p, r]) => `${p} ×${r}`).join(', ') || 'nada'} · pausas de más de ${PAUSA || '-'} s achicadas · ${total.toFixed(2)} → ${totalRap.toFixed(2)} s`);
}
// FINAL=1.7 acelera solo la última frase (la del link y la fecha), como el "consultá condiciones" de los comerciales de
// radio (Pedro, 4/11/2026: "si no se hace muy larga esa parte; total, el anuncio ya tiene el link")
const FINAL = Number(process.env.FINAL || 1);
let totalFinal = totalRap;
if (FINAL !== 1) {
  const ult = datos.at(-1);
  const corte = Math.max(datos.at(-2).hasta, ult.desde - 0.06);
  const tmp = `${dir}/voz-tmp.wav`;
  ff(['-i', wav, '-filter_complex', `[0]atrim=0:${corte.toFixed(3)},asetpts=PTS-STARTPTS[a];[0]atrim=${corte.toFixed(3)},asetpts=PTS-STARTPTS,atempo=${FINAL}[b];[a][b]concat=n=2:v=0:a=1`, '-ar', '48000', '-ac', '1', tmp]);
  fs.renameSync(tmp, wav);
  const mover = (t) => Number((t <= corte ? t : corte + (t - corte) / FINAL).toFixed(3));
  ult.desde = mover(ult.desde);
  ult.hasta = mover(ult.hasta);
  ult.palabras = ult.palabras.map(([p, t]) => [p, mover(t)]);
  totalFinal = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', wav]).toString());
}
// tempo queda anotado para que la versión reel (hacer-reels.mjs) diga su frase a la misma velocidad
fs.writeFileSync(`${dir}/datos.json`, JSON.stringify({total: Number(totalFinal.toFixed(3)), ...(TEMPO !== 1 ? {tempo: TEMPO} : {}), notas: datos}));
datos.forEach((n, k) => console.log(`${k + 1}: ${n.desde.toFixed(2)}-${n.hasta.toFixed(2)} s · ${notas[k].mostrar}`));
console.log(`${id} con ${voz}: ${totalFinal.toFixed(2)} s`);

// la revisión: lo que escucha whisper, para comparar con el guion
const w16 = `out/${id}-${voz}-16k.wav`;
ff(['-i', wav, '-ar', '16000', '-ac', '1', w16]);
const oido = spawnSync('whisper.cpp/build/bin/whisper-cli.exe', ['-m', 'whisper.cpp/ggml-large-v3-turbo.bin', '-l', 'es', '-np', '-nt', '-f', w16], {encoding: 'utf8'}).stdout;
console.log('whisper:', oido.trim().replace(/\s+/g, ' '));
