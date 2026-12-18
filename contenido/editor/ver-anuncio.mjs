// Baja anuncios de la biblioteca de Meta para estudiarlos (7/11/2026, Pedro: "instalá lo que necesites para poder
// ver los anuncios ganadores de mi tema en otros países"). Por cada id de la biblioteca deja en
// ../material/referencias/<id>/ el video, el texto del anuncio, lo que dice (whisper) y dos hojas de cuadros:
// gancho.jpg (los primeros 3 s, 4 por segundo) y todo.jpg (el video entero, ~1 por segundo).
// Uso (desde contenido/editor): node ver-anuncio.mjs <id> [<id> ...]
// Necesita yt-dlp (python -m pip install -U yt-dlp), ffmpeg y whisper.cpp (ya están).
import {spawnSync} from 'node:child_process';
import {existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync} from 'node:fs';

const correr = (cmd, args) => spawnSync(cmd, args, {encoding: 'utf8', maxBuffer: 64 * 1024 * 1024});

for (const id of process.argv.slice(2)) {
  const dir = `../material/referencias/${id}`;
  mkdirSync(dir, {recursive: true});
  if (!readdirSync(dir).some((f) => f.endsWith('.mp4'))) {
    const r = correr('python', ['-m', 'yt_dlp', '-q', '--no-warnings', '--write-info-json', '-o', `${dir}/anuncio.%(ext)s`, `https://www.facebook.com/ads/library/?id=${id}`]);
    if (r.status !== 0) console.log(`${id}: no se pudo bajar (¿es una imagen?) ${r.stderr.trim().split('\n').pop()}`);
  }
  const info = existsSync(`${dir}/anuncio.info.json`) ? JSON.parse(readFileSync(`${dir}/anuncio.info.json`, 'utf8')) : {};
  const video = `${dir}/anuncio.mp4`;
  let dur = 0;
  let dice = '';
  if (existsSync(video)) {
    dur = parseFloat(correr('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', video]).stdout) || 0;
    // el gancho: los primeros 3 s, 4 cuadros por segundo
    correr('ffmpeg', ['-y', '-v', 'error', '-t', '3', '-i', video, '-vf', 'fps=4,scale=180:-2,tile=6x2', '-frames:v', '1', `${dir}/gancho.jpg`]);
    // el video entero en una hoja, hasta 36 cuadros
    const fps = Math.min(1, 36 / Math.max(dur, 1));
    const filas = Math.ceil((dur * fps) / 6);
    correr('ffmpeg', ['-y', '-v', 'error', '-i', video, '-vf', `fps=${fps.toFixed(3)},scale=180:-2,tile=6x${filas}`, '-frames:v', '1', `${dir}/todo.jpg`]);
    // lo que dice, con tiempos
    correr('ffmpeg', ['-y', '-v', 'error', '-i', video, '-ar', '16000', '-ac', '1', `${dir}/voz16.wav`]);
    if (existsSync(`${dir}/voz16.wav`)) {
      dice = correr('whisper.cpp/build/bin/whisper-cli.exe', ['-m', 'whisper.cpp/ggml-large-v3-turbo.bin', '-l', 'auto', '-np', '-f', `${dir}/voz16.wav`]).stdout.trim();
    }
  }
  const resumen = [
    `id ${id} · ${info.uploader ?? '?'} · ${info.like_count ?? '?'} me gusta · ${dur ? dur.toFixed(1) + ' s' : 'sin video'}`,
    `título: ${info.title ?? ''}`,
    `texto: ${(info.description ?? '').replace(/\n+/g, ' / ')}`,
    `dice:\n${dice || '(sin voz)'}`,
  ].join('\n');
  writeFileSync(`${dir}/resumen.txt`, resumen);
  console.log(`\n===== ${resumen}`);
}
