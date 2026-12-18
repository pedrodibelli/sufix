// Para revisar un video sin gastar de más: lo saca chico (270 × 480) y arma hojas de cuadros con el segundo escrito.
// Uso: node previa.mjs v09 [cada=1] [desde=0] [hasta=fin]   → ../material/previas/v09-chico.mp4 y v09-N.jpg
//   cada: cada cuántos segundos saca un cuadro (0.5 para mirar un tramo con más detalle)
import {execFileSync} from 'node:child_process';
import {mkdirSync, readdirSync, rmSync} from 'node:fs';

const [id, cada = '1', desde = '0', hasta] = process.argv.slice(2);
if (!id) throw new Error('Uso: node previa.mjs vNN [cada] [desde] [hasta]');
const dir = '../material/previas';
mkdirSync(dir, {recursive: true});
const chico = `${dir}/${id}-chico.mp4`;
if (desde === '0' && !hasta) {
  execFileSync('npx', ['remotion', 'render', 'src/index.ts', id, chico, '--scale=0.25', '--crf=30', '--log=error'], {stdio: 'inherit', shell: true});
}
for (const f of readdirSync(dir)) if (f.startsWith(`${id}-`) && f.endsWith('.jpg')) rmSync(`${dir}/${f}`);
const tramo = hasta ? ['-ss', desde, '-to', hasta] : ['-ss', desde];
const paso = Number(cada);
execFileSync('ffmpeg', [
  '-v', 'error', '-y', ...tramo, '-i', chico,
  '-vf', `fps=${1 / paso},drawtext=fontfile='C\\:/Windows/Fonts/arialbd.ttf':text='%{eif\\:(t*${paso >= 1 ? 1 : 10}+${Number(desde) * (paso >= 1 ? 1 : 10)})\\:d}':x=6:y=6:fontsize=26:fontcolor=white:box=1:boxcolor=black@0.7,tile=8x2`,
  '-q:v', '4', `${dir}/${id}-%d.jpg`,
]);
console.log(readdirSync(dir).filter((f) => f.startsWith(`${id}-`)).join(' '));
