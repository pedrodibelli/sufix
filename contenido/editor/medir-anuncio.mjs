// Mide un video terminado contra lo que vendió en Meta (17/11/2026; los números, en CLAUDE.md → "Lo que vende, medido").
// Uso: node medir-anuncio.mjs "<video.mp4>" [más videos]          → solo mide
//      node medir-anuncio.mjs "<video.mp4>" --volumen               → además deja el audio a -14 LUFS (el video no se toca)
// No usar --volumen en un anuncio que ya está en Meta: se sube como archivo nuevo y aprende de cero.
import {spawnSync} from 'node:child_process';
import {renameSync, unlinkSync} from 'node:fs';

const META = {duracion: 32, cortes3s: 3, segPorToma: 1.6, lufs: -14};

const correr = (cmd, args) => {
  const r = spawnSync(cmd, args, {encoding: 'utf8', maxBuffer: 1 << 26});
  if (r.status !== 0) throw new Error(`${cmd} falló: ${(r.stderr || '').slice(-400)}`);
  return (r.stdout || '') + (r.stderr || '');
};

const medir = (f) => {
  const dur = parseFloat(correr('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]));
  const sc = correr('ffmpeg', ['-hide_banner', '-nostats', '-i', f, '-vf', "select='gt(scene,0.22)',showinfo", '-an', '-f', 'null', '-']);
  const cortes = [...sc.matchAll(/pts_time:([\d.]+)/g)].map((m) => parseFloat(m[1]));
  const lu = correr('ffmpeg', ['-hide_banner', '-nostats', '-i', f, '-af', 'ebur128', '-f', 'null', '-']);
  const i = [...lu.matchAll(/^\s+I:\s+(-?[\d.]+) LUFS/gm)].pop();
  return {dur, cortes, lufs: i ? parseFloat(i[1]) : NaN};
};

const normalizar = (f) => {
  const p1 = correr('ffmpeg', ['-hide_banner', '-nostats', '-i', f, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-']);
  const j = JSON.parse(p1.slice(p1.lastIndexOf('{'), p1.lastIndexOf('}') + 1));
  const filtro = `loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=${j.input_i}:measured_TP=${j.input_tp}:measured_LRA=${j.input_lra}:measured_thresh=${j.input_thresh}:offset=${j.target_offset}:linear=true`;
  const tmp = f.replace(/\.mp4$/i, '.tmp-volumen.mp4');
  correr('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', f, '-c:v', 'copy', '-af', filtro, '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', tmp]);
  try {
    unlinkSync(f);
  } catch {}
  renameSync(tmp, f);
};

const args = process.argv.slice(2);
const volumen = args.includes('--volumen');
const videos = args.filter((a) => !a.startsWith('--'));
if (!videos.length) {
  console.log('Uso: node medir-anuncio.mjs "<video.mp4>" [--volumen]');
  process.exit(1);
}

for (const f of videos) {
  let m = medir(f);
  if (volumen && Math.abs(m.lufs - META.lufs) > 0.5) {
    normalizar(f);
    m = {...m, lufs: medir(f).lufs};
  }
  const c3 = m.cortes.filter((t) => t < 3).length;
  const toma = m.dur / (m.cortes.length + 1);
  const ok = (b) => (b ? 'bien' : 'OJO ');
  console.log(`\n${f.split(/[\\/]/).pop()}`);
  console.log(`  ${ok(m.dur <= META.duracion)} dura ${m.dur.toFixed(1)} s (lo que más vendió, 30,7 s; meta ${META.duracion} s o menos)`);
  console.log(`  ${ok(c3 >= META.cortes3s)} ${c3} cortes en los primeros 3 s (meta ${META.cortes3s} o más; el G7 tenía 0 y no llevó a nadie al pago)`);
  console.log(`  ${ok(toma <= META.segPorToma)} ${toma.toFixed(2)} s por toma (G3 voz Pedro 1,40; meta ${META.segPorToma} o menos)`);
  console.log(`  ${ok(Math.abs(m.lufs - META.lufs) <= 1)} volumen ${m.lufs} LUFS (meta ${META.lufs}${volumen ? '' : '; con --volumen se arregla'})`);
  if (!m.cortes.length) console.log('  (0 cortes: una sola toma o animación continua; el ritmo se mira en la hoja de cuadros)');
  console.log('  Falta mirar a ojo: la placa nítida y grande en el cuadro 0, y el precio o la promesa ya escritos.');
}
