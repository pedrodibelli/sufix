// Desenfoca zonas fijas: el cartel con el nombre de un local, una pantalla, una patente, una cara al borde.
// Sirve para fotos y tomas con el celu quieto (la zona no sigue a nada). Si lo que hay que tapar se mueve:
// tapar-etiqueta.mjs (la etiqueta de un envío) o tiras que siguen un borde, como en tapar-marcadores-04.mjs.
// Uso: node tapar-zonas.mjs entrada.mp4 salida.mp4 "desde-hasta@x,y x,y x,y x,y" … [--fuerza=40]
//   desde-hasta: los segundos en que se ve · los puntos del contorno, en px de 1080 × 1920 (así se puede seguir
//   un cartel inclinado). Con dos puntos es un rectángulo: las dos esquinas opuestas.
//   --fuerza: cuánto desenfoca. Una letra grande (un cartel de 90 px de alto) necesita 40; una chica, 16.
import {execFileSync, spawn} from 'node:child_process';
import {once} from 'node:events';

const ANCHO = 1080;
const ALTO = 1920;
const FPS = 30;

const args = process.argv.slice(2);
const fuerza = Number(args.find((a) => a.startsWith('--fuerza='))?.split('=')[1] ?? 40);
const [entrada, salida, ...resto] = args.filter((a) => !a.startsWith('--'));
if (!entrada || !salida || !resto.length) throw new Error('Uso: node tapar-zonas.mjs entrada.mp4 salida.mp4 "desde-hasta@x,y x,y …" …');

const zonas = resto.map((z) => {
  const [tiempos, contorno] = z.split('@');
  const [desde, hasta] = tiempos.split('-').map(Number);
  let puntos = contorno.trim().split(/\s+/).map((p) => p.split(',').map(Number));
  if (puntos.length === 2) {
    const [[x0, y0], [x1, y1]] = puntos;
    puntos = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  }
  return {f0: Math.round(desde * FPS), f1: Math.round(hasta * FPS) - 1, puntos};
});

// Pinta de blanco el interior del contorno (por renglones: entre cada par de cruces).
function pintar(mapa, puntos) {
  const ys = puntos.map((p) => p[1]);
  for (let y = Math.max(0, Math.floor(Math.min(...ys))); y <= Math.min(ALTO - 1, Math.ceil(Math.max(...ys))); y++) {
    const cruces = [];
    puntos.forEach(([ax, ay], k) => {
      const [bx, by] = puntos[(k + 1) % puntos.length];
      if (ay === by || y < Math.min(ay, by) || y >= Math.max(ay, by)) return;
      cruces.push(ax + ((y - ay) * (bx - ax)) / (by - ay));
    });
    cruces.sort((a, b) => a - b);
    for (let k = 0; k + 1 < cruces.length; k += 2) {
      const desde = Math.max(0, Math.round(cruces[k]));
      const hasta = Math.min(ANCHO - 1, Math.round(cruces[k + 1]));
      if (hasta >= desde) mapa.fill(255, y * ANCHO + desde, y * ANCHO + hasta + 1);
    }
  }
}

const total = Number(
  execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-count_packets', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', entrada])
    .toString()
    .trim(),
);
// Encima del video va su versión desenfocada, solo donde marca la máscara (con el borde esfumado: no se nota el recorte).
const mezcla = spawn(
  'ffmpeg',
  [
    '-v', 'error', '-y', '-i', entrada,
    '-f', 'rawvideo', '-pix_fmt', 'gray', '-s', `${ANCHO}x${ALTO}`, '-r', String(FPS), '-i', 'pipe:0',
    '-filter_complex', `[0:v]split[a][b];[b]gblur=sigma=${fuerza}[bl];[1:v]gblur=sigma=7[m];[bl][m]alphamerge[tapa];[a][tapa]overlay=format=yuv420[v]`,
    '-map', '[v]', '-map', '0:a?', '-c:v', 'libx264', '-crf', '14', '-preset', 'fast', '-pix_fmt', 'yuv420p', '-c:a', 'copy', salida,
  ],
  {stdio: ['pipe', 'inherit', 'inherit']},
);
const mapas = new Map([['', Buffer.alloc(ANCHO * ALTO)]]); // un mapa por cada juego de zonas que se ven a la vez
for (let f = 0; f < total; f++) {
  const activas = zonas.filter((z) => f >= z.f0 && f <= z.f1);
  const clave = activas.map((z) => zonas.indexOf(z)).join(',');
  if (!mapas.has(clave)) {
    const mapa = Buffer.alloc(ANCHO * ALTO);
    activas.forEach((z) => pintar(mapa, z.puntos));
    mapas.set(clave, mapa);
  }
  if (!mezcla.stdin.write(mapas.get(clave))) await once(mezcla.stdin, 'drain');
}
mezcla.stdin.end();
await once(mezcla, 'close');
console.log(`Listo: ${salida} (${zonas.length} zonas)`);
