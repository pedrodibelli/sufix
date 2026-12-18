// Desenfoca solo lo impreso de una etiqueta de envío (los renglones con datos), cuadro por cuadro, sin tapar el paquete.
// Uso: node tapar-etiqueta.mjs 03 "0-1.8@0,560,900,910" "30.1-32.166@520,900,300,480"
//   desde-hasta: los segundos en que se ve la etiqueta · x,y,ancho,alto: la zona donde buscarla (px de 1080 × 1920),
//   sin otras cosas blancas más grandes que la etiqueta (el cielo, una pared).
// Lee public/crudos/03-original.mp4 y escribe public/crudos/03.mp4. Avisa en qué cuadros no encontró la etiqueta.
import {execFileSync, spawn} from 'node:child_process';
import {once} from 'node:events';

const ANCHO = 1080;
const ALTO = 1920;
const FPS = 30;
const VENTANA = 14; // radio de la ventana con que se mide cuánto papel hay alrededor de cada punto
const PAPEL = 0.45; // la etiqueta tiene más de esto de papel claro; el envoltorio con brillos, mucho menos
const BORDE = -4; // el contorno se achica un poco: el filo de la etiqueta no es tinta
const MARGEN = [10, 4]; // cuánto se estira cada renglón hacia los costados y hacia arriba y abajo
const TRAZO = 9; // radio mayor que el grosor de una letra o una barra: contra eso se compara cada punto
const AREA_MIN = 15000; // una etiqueta ocupa más que esto; un brillo del plástico, menos

const [id, ...resto] = process.argv.slice(2);
if (!id || !resto.length) throw new Error('Uso: node tapar-etiqueta.mjs 03 "desde-hasta@x,y,ancho,alto" …');
const origen = `public/crudos/${id}-original.mp4`;
const salida = `public/crudos/${id}.mp4`;
const tramos = resto.map((t) => {
  const [tiempos, zona] = t.split('@');
  const [desde, hasta] = tiempos.split('-').map(Number);
  return {f0: Math.round(desde * FPS), f1: Math.round(hasta * FPS) - 1, zona: zona.split(',').map(Number)};
});

// Marca los puntos que tienen al menos esa parte de su ventana marcada (parte 0: alcanza con un punto, o sea, agranda).
function ventana(src, w, h, rx, ry, parte) {
  const tmp = new Uint16Array(w * h);
  const out = new Uint8Array(w * h);
  const suma = new Int32Array(Math.max(w, h) + 1);
  for (let y = 0; y < h; y++) {
    const o = y * w;
    for (let x = 0; x < w; x++) suma[x + 1] = suma[x] + src[o + x];
    for (let x = 0; x < w; x++) tmp[o + x] = suma[Math.min(w - 1, x + rx) + 1] - suma[Math.max(0, x - rx)];
  }
  for (let x = 0; x < w; x++) {
    const ancho = Math.min(w - 1, x + rx) - Math.max(0, x - rx) + 1;
    for (let y = 0; y < h; y++) suma[y + 1] = suma[y] + tmp[y * w + x];
    for (let y = 0; y < h; y++) {
      const a = Math.max(0, y - ry);
      const b = Math.min(h - 1, y + ry);
      out[y * w + x] = +(suma[b + 1] - suma[a] >= Math.max(1, parte * ancho * (b - a + 1)));
    }
  }
  return out;
}

// Máximo o mínimo de cada punto con sus vecinos (para comparar cada punto con el papel que lo rodea).
function vecinos(src, w, h, r, max) {
  const tmp = new Uint8Array(w * h);
  const out = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    const o = y * w;
    for (let x = 0; x < w; x++) {
      let v = src[o + x];
      for (let k = Math.max(0, x - r), b = Math.min(w - 1, x + r); k <= b; k++) {
        const s = src[o + k];
        if (max ? s > v : s < v) v = s;
      }
      tmp[o + x] = v;
    }
  }
  for (let y = 0; y < h; y++) {
    const a = Math.max(0, y - r);
    const b = Math.min(h - 1, y + r);
    for (let x = 0; x < w; x++) {
      let v = tmp[y * w + x];
      for (let k = a; k <= b; k++) {
        const s = tmp[k * w + x];
        if (max ? s > v : s < v) v = s;
      }
      out[y * w + x] = v;
    }
  }
  return out;
}

// Contorno convexo de una lista de puntos [x, y].
function contorno(puntos) {
  puntos.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const giro = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const mitad = (lista) => {
    const c = [];
    for (const p of lista) {
      while (c.length >= 2 && giro(c[c.length - 2], c[c.length - 1], p) <= 0) c.pop();
      c.push(p);
    }
    c.pop();
    return c;
  };
  return [...mitad(puntos), ...mitad([...puntos].reverse())];
}

// Las manchas de papel del cuadro (candidatas a etiqueta) y, de cada una, lo que tiene impreso.
// tintaDe[i] = número de la mancha si ese punto es tinta de esa mancha, 0 si no.
function analizar(rgb, w, h) {
  const n = w * h;
  const luz = new Uint8Array(n);
  const papel = new Uint8Array(n);
  const piel = new Uint8Array(n);
  for (let i = 0, j = 0; i < n; i++, j += 3) {
    const r = rgb[j], g = rgb[j + 1], b = rgb[j + 2];
    luz[i] = (r * 77 + g * 150 + b * 29) >> 8;
    if (r - g > 33 && r > 95) piel[i] = 1; // una mano que tape la etiqueta
    else if (Math.min(r, g, b) >= 150) papel[i] = 1;
  }
  const lleno = ventana(papel, w, h, VENTANA, VENTANA, PAPEL);
  // Tinta: más oscuro que el papel de alrededor (no importa si la etiqueta está a la sombra o con brillo).
  const alrededor = vecinos(vecinos(luz, w, h, TRAZO, true), w, h, TRAZO, false);

  const marca = new Int32Array(n);
  const pila = new Int32Array(n);
  const tintaDe = new Uint8Array(n);
  const manchas = [];
  const filaMin = new Int32Array(h);
  const filaMax = new Int32Array(h);
  const izq = new Float64Array(h);
  const der = new Float64Array(h);
  for (let i = 0, num = 0; i < n; i++) {
    if (!lleno[i] || marca[i]) continue;
    num++;
    let tope = 0;
    let x0 = w, x1 = 0, y0 = h, y1 = 0;
    filaMin.fill(w);
    filaMax.fill(-1);
    pila[tope++] = i;
    marca[i] = num;
    let leidos = 0;
    while (leidos < tope) {
      const p = pila[leidos++];
      const px = p % w;
      const py = (p - px) / w;
      if (px < x0) x0 = px;
      if (px > x1) x1 = px;
      if (py < y0) y0 = py;
      if (py > y1) y1 = py;
      if (px < filaMin[py]) filaMin[py] = px;
      if (px > filaMax[py]) filaMax[py] = px;
      if (px > 0 && lleno[p - 1] && !marca[p - 1]) (marca[p - 1] = num), (pila[tope++] = p - 1);
      if (px < w - 1 && lleno[p + 1] && !marca[p + 1]) (marca[p + 1] = num), (pila[tope++] = p + 1);
      if (py > 0 && lleno[p - w] && !marca[p - w]) (marca[p - w] = num), (pila[tope++] = p - w);
      if (py < h - 1 && lleno[p + w] && !marca[p + w]) (marca[p + w] = num), (pila[tope++] = p + w);
    }
    if (tope < AREA_MIN || manchas.length === 255) continue;
    // La etiqueta es un rectángulo: con su contorno convexo, lo que tape una mano o una sombra queda adentro.
    const puntos = [];
    for (let fy = y0; fy <= y1; fy++) if (filaMax[fy] >= 0) puntos.push([filaMin[fy], fy], [filaMax[fy], fy]);
    const borde = contorno(puntos);
    izq.fill(w);
    der.fill(-1);
    borde.forEach(([ax, ay], k) => {
      const [bx, by] = borde[(k + 1) % borde.length];
      if (ay === by) return;
      for (let fy = Math.min(ay, by); fy <= Math.max(ay, by); fy++) {
        const fx = ax + ((fy - ay) * (bx - ax)) / (by - ay);
        if (fx < izq[fy]) izq[fy] = fx;
        if (fx > der[fy]) der[fy] = fx;
      }
    });
    const id = manchas.length + 1;
    let tinta = 0;
    for (let fy = Math.max(0, y0 - BORDE); fy <= Math.min(h - 1, y1 + BORDE); fy++) {
      const fila = Math.min(y1, Math.max(y0, fy)); // las filas del margen copian a la del borde
      const desde = Math.max(0, Math.ceil(izq[fila]) - BORDE);
      const hasta = Math.min(w - 1, Math.floor(der[fila]) + BORDE);
      for (let p = fy * w + desde, fin = fy * w + hasta; p <= fin; p++) {
        if (!tintaDe[p] && !piel[p] && alrededor[p] - luz[p] >= 28) (tintaDe[p] = id), tinta++;
      }
    }
    manchas.push({id, area: tope, tinta, x0, x1, y0, y1});
  }
  return {manchas, tintaDe};
}

// Cuánto se pisan dos manchas de cuadros vecinos (con margen: la etiqueta se mueve).
function pisa(a, b) {
  const dx = Math.min(a.x1, b.x1 + 60) - Math.max(a.x0, b.x0 - 60);
  const dy = Math.min(a.y1, b.y1 + 60) - Math.max(a.y0, b.y0 - 60);
  return dx > 0 && dy > 0 ? dx * dy : 0;
}

// La etiqueta es la mancha con más tinta del tramo: desde ese cuadro se la sigue hacia adelante y hacia atrás,
// hasta que se pierde (se da vuelta el paquete, se va de cuadro). Así no se confunde con otra cosa blanca.
function seguir(analisis) {
  let ancla = 0;
  let mejor = null;
  analisis.forEach((a, k) => a.manchas.forEach((m) => (!mejor || m.tinta > mejor.tinta) && ((mejor = m), (ancla = k))));
  const elegidas = analisis.map(() => null);
  if (!mejor) return {elegidas, ancla};
  elegidas[ancla] = mejor;
  for (const paso of [1, -1]) {
    let previa = mejor;
    let sinVer = 0;
    for (let k = ancla + paso; k >= 0 && k < analisis.length && sinVer <= 8; k += paso) {
      let sigue = null;
      let cuanto = 0;
      for (const m of analisis[k].manchas) {
        const p = pisa(m, previa);
        if (p > cuanto && m.tinta >= previa.tinta * 0.2) (sigue = m), (cuanto = p);
      }
      if (sigue) (elegidas[k] = sigue), (previa = sigue), (sinVer = 0);
      else sinVer++;
    }
  }
  return {elegidas, ancla};
}

// Los cuadros de un tramo, recortados a la zona, de a uno.
async function* cuadros({f0, f1, zona: [x, y, w, h]}) {
  const p = spawn(
    'ffmpeg',
    ['-v', 'error', '-i', origen, '-vf', `select='between(n,${f0},${f1})',crop=${w}:${h}:${x}:${y}`, '-fps_mode', 'passthrough', '-f', 'rawvideo', '-pix_fmt', 'rgb24', 'pipe:1'],
    {stdio: ['ignore', 'pipe', 'inherit']},
  );
  const tam = w * h * 3;
  let junta = Buffer.alloc(0);
  for await (const trozo of p.stdout) {
    junta = junta.length ? Buffer.concat([junta, trozo]) : trozo;
    while (junta.length >= tam) {
      yield junta.subarray(0, tam);
      junta = junta.subarray(tam);
    }
  }
}

// 1) Buscar la etiqueta en cada cuadro de cada tramo.
const mascaras = new Map(); // número de cuadro → {zona, mapa}
for (const tramo of tramos) {
  const [x, y, w, h] = tramo.zona;
  const analisis = [];
  for await (const rgb of cuadros(tramo)) analisis.push(analizar(rgb, w, h));
  const {elegidas, ancla} = seguir(analisis);
  const perdidos = [];
  elegidas.forEach((m, k) => {
    if (!m) return perdidos.push(tramo.f0 + k);
    const tinta = analisis[k].tintaDe.map((id) => +(id === m.id));
    mascaras.set(tramo.f0 + k, {zona: tramo.zona, mapa: ventana(tinta, w, h, MARGEN[0], MARGEN[1], 0)});
  });
  const a = elegidas[ancla];
  console.log(
    `Cuadros ${tramo.f0}-${tramo.f1}: etiqueta en ${elegidas.length - perdidos.length} de ${elegidas.length}` +
      (a ? `, la mejor en el cuadro ${tramo.f0 + ancla} (x ${x + a.x0}-${x + a.x1}, y ${y + a.y0}-${y + a.y1}).` : '.') +
      (perdidos.length ? ` Sin etiqueta: ${perdidos.join(' ')}` : ''),
  );
}

// 2) Poner encima del video su versión desenfocada, solo donde marca la máscara (en gris: así tapa luz y color,
// y ffmpeg no la convierte. Con maskedmerge el texto se seguía leyendo por el color del papel).
const total = Number(
  execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-count_packets', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', origen])
    .toString()
    .trim(),
);
const mezcla = spawn(
  'ffmpeg',
  [
    '-v', 'error', '-y', '-i', origen,
    '-f', 'rawvideo', '-pix_fmt', 'gray', '-s', `${ANCHO}x${ALTO}`, '-r', String(FPS), '-i', 'pipe:0',
    '-filter_complex', '[0:v]split[a][b];[b]gblur=sigma=16[bl];[1:v]gblur=sigma=2[m];[bl][m]alphamerge[tapa];[a][tapa]overlay=format=yuv420[v]',
    '-map', '[v]', '-map', '0:a?', '-c:v', 'libx264', '-crf', '16', '-preset', 'fast', '-pix_fmt', 'yuv420p', '-c:a', 'copy', salida,
  ],
  {stdio: ['pipe', 'inherit', 'inherit']},
);
const vacio = Buffer.alloc(ANCHO * ALTO);
for (let f = 0; f < total; f++) {
  let cuadro = vacio;
  const m = mascaras.get(f);
  if (m) {
    const [x, y, w, h] = m.zona;
    cuadro = Buffer.from(vacio);
    for (let fila = 0; fila < h; fila++) {
      const o = (y + fila) * ANCHO + x;
      for (let col = 0; col < w; col++) if (m.mapa[fila * w + col]) cuadro[o + col] = 255;
    }
  }
  if (!mezcla.stdin.write(cuadro)) await once(mezcla.stdin, 'drain');
}
mezcla.stdin.end();
await once(mezcla, 'close');
console.log(`Listo: ${salida}`);
