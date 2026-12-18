// La ciudad de "Dos restaurantes" (4/11/2026), copiada del video de @impulsepages que mandó Pedro: maqueta de día,
// edificios en colores pastel con ventanas grises, la avenida con los dos restaurantes en la misma cuadra y la plaza de
// enfrente con árboles verdes y violetas. Se arma UNA vez (geometrías juntadas por material: pocas llamadas a la placa
// de video) y por frame solo cambian el gris (un uniform) y lo que se mueve.
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const PISO = 2.7; // alto de un piso
export const CELDA = 2.4; // ancho de una ventana
export const PX = 45; // de centro a centro de cuadra (x)
export const BX = 34; // ancho de una cuadra (x)
// las filas de cuadras (z): la 0 es la de los restaurantes y la 1 la plaza; la avenida va entre las dos (z de -8 a 8)
export const FILAS: Record<number, [number, number]> = {
  [-3]: [-153, -125], [-2]: [-114, -86], [-1]: [-75, -47], 0: [-36, -8], 1: [8, 36], 2: [47, 75], 3: [86, 114],
};
export const VEREDA = 2.5; // la vereda de la avenida; las otras, 2
export const CORDON = 0.16; // alto de la vereda

// ---------- El gris: toda la ciudad pasa a gris claro cuando el foco es un solo local (como en la referencia) ----------
export const GRIS = {ciudad: {value: 0}, r1: {value: 0}, r2: {value: 0}, gente: {value: 0}};
export type Grupo = keyof typeof GRIS;

const conGris = <M extends THREE.Material>(m: M, grupo: Grupo): M => {
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uGris = GRIS[grupo];
    sh.fragmentShader =
      'uniform float uGris;\n' +
      sh.fragmentShader
        .split('#include <dithering_fragment>')
        .join(
          '{ float l = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114)); vec3 g = vec3(l * 0.8 + 0.19);' +
            ' gl_FragColor.rgb = mix(gl_FragColor.rgb, g, uGris); }\n#include <dithering_fragment>',
        );
  };
  m.customProgramCacheKey = () => 'gris';
  return m;
};

const cache = new Map<string, THREE.Material>();
// un material mate (Lambert) que sabe ponerse gris; se reusa por color y grupo
export const mate = (color: string, grupo: Grupo = 'ciudad', extra: {map?: THREE.Texture; vertexColors?: boolean; emissive?: string; transparent?: boolean; side?: THREE.Side} = {}) => {
  const clave = [color, grupo, extra.map?.uuid ?? '', extra.vertexColors ? 'v' : '', extra.emissive ?? '', extra.transparent ? 't' : '', extra.side ?? ''].join('|');
  let m = cache.get(clave) as THREE.MeshLambertMaterial | undefined;
  if (!m) {
    const p: THREE.MeshLambertMaterialParameters = {color, emissive: extra.emissive ?? '#000000'};
    if (extra.map) p.map = extra.map;
    if (extra.vertexColors) p.vertexColors = true;
    if (extra.transparent) p.transparent = true;
    if (extra.side !== undefined) p.side = extra.side;
    m = conGris(new THREE.MeshLambertMaterial(p), grupo);
    cache.set(clave, m);
  }
  return m;
};

// ---------- Azar con semilla: la ciudad sale igual en cada frame y en cada render ----------
export const azar = (semilla: number) => {
  let a = semilla >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

export const aclarar = (hex: string, k: number) => '#' + new THREE.Color(hex).lerp(new THREE.Color('#ffffff'), k).getHexString();
const oscurecer = (hex: string, k: number) => '#' + new THREE.Color(hex).lerp(new THREE.Color('#2a2c30'), k).getHexString();

// ---------- Texturas dibujadas (canvas) ----------
const lienzo = (w: number, h: number, dibujar: (c: CanvasRenderingContext2D) => void) => {
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  dibujar(cv.getContext('2d')!);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
};

const texVentanas = new Map<string, THREE.Texture>();
// una celda = una ventana de un piso (2,4 × 2,7). Estilo 0: ventana simple; 1: ventanal con balcón.
export const ventanas = (hex: string, estilo: number) => {
  const clave = hex + estilo;
  if (!texVentanas.has(clave))
    texVentanas.set(
      clave,
      lienzo(128, 144, (c) => {
        c.fillStyle = hex;
        c.fillRect(0, 0, 128, 144);
        c.fillStyle = oscurecer(hex, 0.06);
        c.fillRect(0, 140, 128, 4);
        const vidrio = c.createLinearGradient(0, 30, 0, 112);
        vidrio.addColorStop(0, '#9aa5b0');
        vidrio.addColorStop(1, '#6c7782');
        if (estilo === 0) {
          c.fillStyle = aclarar(hex, 0.45);
          c.fillRect(32, 28, 64, 86);
          c.fillStyle = vidrio;
          c.fillRect(37, 33, 54, 76);
          c.fillStyle = 'rgba(255,255,255,.55)';
          c.fillRect(62, 33, 4, 76);
          c.fillStyle = aclarar(hex, 0.55);
          c.fillRect(28, 110, 72, 7);
          c.fillStyle = oscurecer(hex, 0.18);
          c.fillRect(28, 117, 72, 3);
        } else {
          c.fillStyle = vidrio;
          c.fillRect(14, 26, 100, 92);
          c.fillStyle = 'rgba(255,255,255,.5)';
          c.fillRect(62, 26, 4, 92);
          // el balcón: baranda clara
          c.fillStyle = aclarar(hex, 0.6);
          c.fillRect(8, 92, 112, 5);
          c.fillRect(8, 118, 112, 8);
          for (let x = 12; x < 120; x += 9) c.fillRect(x, 92, 3, 28);
          c.fillStyle = oscurecer(hex, 0.2);
          c.fillRect(8, 126, 112, 3);
        }
      }),
    );
  return texVentanas.get(clave)!;
};

// la planta baja de un local: vidrieras oscuras con marco
const texLocales = new Map<string, THREE.Texture>();
export const texLocal = (hex: string) => {
  if (!texLocales.has(hex)) texLocales.set(hex, dibujarLocal(hex));
  return texLocales.get(hex)!;
};
const dibujarLocal = (hex: string) =>
  lienzo(256, 128, (c) => {
    c.fillStyle = oscurecer(hex, 0.25);
    c.fillRect(0, 0, 256, 128);
    const v = c.createLinearGradient(0, 30, 0, 128);
    v.addColorStop(0, '#5d6670');
    v.addColorStop(1, '#3d444b');
    c.fillStyle = v;
    c.fillRect(10, 26, 150, 102);
    c.fillRect(180, 40, 66, 88);
    c.fillStyle = 'rgba(255,255,255,.18)';
    c.fillRect(84, 26, 3, 102);
    c.fillStyle = aclarar(hex, 0.3);
    c.fillRect(0, 0, 256, 18);
  });

// rayas de un toldo
const toldos = new Map<string, THREE.Texture>();
export const texToldo = (color: string) => {
  if (!toldos.has(color)) toldos.set(color, dibujarToldo(color));
  return toldos.get(color)!;
};
const dibujarToldo = (color: string) =>
  lienzo(64, 16, (c) => {
    c.fillStyle = '#f7f3ea';
    c.fillRect(0, 0, 64, 16);
    c.fillStyle = color;
    c.fillRect(0, 0, 32, 16);
  });

// ---------- Geometría a mano (cajas con las ventanas en su medida y "sombra" abajo) ----------
class Malla {
  p: number[] = [];
  n: number[] = [];
  uv: number[] = [];
  c: number[] = [];
  i: number[] = [];
  // un cuadrilátero (a, b, c, d en sentido antihorario visto de afuera), con la textura repetida nu × nv
  quad(a: number[], b: number[], cc: number[], d: number[], normal: number[], nu = 1, nv = 1, sombra = true) {
    const base = this.p.length / 3;
    const vs = [a, b, cc, d];
    const uvs = [[0, 0], [nu, 0], [nu, nv], [0, nv]];
    vs.forEach((v, k) => {
      this.p.push(...v);
      this.n.push(...normal);
      this.uv.push(...uvs[k]);
      // abajo un poco más oscuro (como la sombra del piso en la maqueta de referencia)
      const g = sombra ? 0.8 + 0.2 * Math.min(1, v[1] / 3.5) : 1;
      this.c.push(g, g, g);
    });
    this.i.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }
  // las 4 paredes de una caja (sin techo ni piso)
  paredes(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, celda = CELDA, piso = PISO, caras = [true, true, true, true]) {
    const nv = Math.max(1, Math.round((y1 - y0) / piso));
    const ux = Math.max(1, Math.round((x1 - x0) / celda));
    const uz = Math.max(1, Math.round((z1 - z0) / celda));
    if (caras[0]) this.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1], ux, nv);
    if (caras[1]) this.quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [0, 0, -1], ux, nv);
    if (caras[2]) this.quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [1, 0, 0], uz, nv);
    if (caras[3]) this.quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [-1, 0, 0], uz, nv);
  }
  techo(x0: number, x1: number, y: number, z0: number, z1: number) {
    this.quad([x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], [0, 1, 0], 1, 1, false);
  }
  // una caja entera (paredes + techo), sin textura
  caja(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, sombra = true) {
    const q = (a: number[], b: number[], c: number[], d: number[], n: number[]) => this.quad(a, b, c, d, n, 1, 1, sombra);
    q([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1]);
    q([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [0, 0, -1]);
    q([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [1, 0, 0]);
    q([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [-1, 0, 0]);
    q([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], [0, 1, 0]);
  }
  geo() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.setIndex(this.i);
    return g;
  }
}

// ---------- La ciudad ----------
export const PALETA = ['#E8DDC8', '#D9CDB5', '#D5D7DA', '#C2CBD5', '#E7D2CB', '#CCD6C2', '#EFEBE3', '#CDBFA6', '#DCC6B3', '#BAC1C9'];
export const TECHO = '#E7E5E0';
export const CALLE = '#A9ABAF';
export const VEREDA_COLOR = '#DAD9D5';
export const PASTO = '#93C467';
export const CAMINO = '#E9E1CE';

// los restaurantes (centro de su frente) y la cuadra: los dos en las esquinas de la misma cuadra
export const RESTO = {ancho: 7.5, fondo: 10.5, frente: -8 - VEREDA}; // el frente da a la avenida (z = -10,5)
export const R1 = {x: -11.25, z: RESTO.frente};
export const R2 = {x: 11.25, z: RESTO.frente};
export const PLAZAS: [number, number][] = [[0, 1], [-2, 2], [2, -2]]; // [i, fila]

export type Lote = {x0: number; x1: number; z0: number; z1: number; pisos: number; color: string; estilo: number; local?: 'n' | 's'};

const lotesDeFila = (r: () => number, x0: number, x1: number, z0: number, z1: number, pisos: [number, number], local?: 'n' | 's'): Lote[] => {
  const lotes: Lote[] = [];
  let x = x0;
  while (x < x1 - 0.1) {
    let w = 5.5 + r() * 4;
    if (x1 - (x + w) < 4.5) w = x1 - x;
    lotes.push({x0: x, x1: x + w, z0, z1, pisos: pisos[0] + Math.floor(r() * (pisos[1] - pisos[0] + 1)), color: PALETA[Math.floor(r() * PALETA.length)], estilo: r() < 0.3 ? 1 : 0, local});
    x += w;
  }
  return lotes;
};

export const lotes = (() => {
  const r = azar(7);
  const todos: Lote[] = [];
  for (const fila of [-3, -2, -1, 0, 1, 2, 3]) {
    const [z0, z1] = FILAS[fila];
    for (let i = -4; i <= 4; i++) {
      if (PLAZAS.some(([a, b]) => a === i && b === fila)) continue;
      const c = i * PX;
      const ix0 = c - BX / 2 + 2, ix1 = c + BX / 2 - 2;
      const dz0 = z0 + (fila === 1 ? VEREDA : 2), dz1 = z1 - (fila === 0 ? VEREDA : 2);
      const medio = (dz0 + dz1) / 2;
      if (fila === 0 && i === 0) {
        // la cuadra de los restaurantes: los dos en las esquinas y tres edificios entre medio
        const fz1 = dz1, fz0 = dz1 - RESTO.fondo;
        todos.push({x0: -7.5, x1: -2.2, z0: fz0, z1: fz1, pisos: 6, color: '#D5D7DA', estilo: 0, local: 'n'});
        todos.push({x0: -2.2, x1: 3.2, z0: fz0 - 1, z1: fz1, pisos: 8, color: '#E8DDC8', estilo: 1, local: 'n'});
        todos.push({x0: 3.2, x1: 7.5, z0: fz0, z1: fz1, pisos: 5, color: '#C2CBD5', estilo: 0, local: 'n'});
        // detrás de los restaurantes, edificios altos (como en la referencia)
        todos.push({x0: ix0, x1: -7.5, z0: fz0 - 9, z1: fz0, pisos: 7, color: '#EFEBE3', estilo: 0});
        todos.push({x0: 7.5, x1: ix1, z0: fz0 - 9, z1: fz0, pisos: 6, color: '#D9CDB5', estilo: 1});
        todos.push(...lotesDeFila(r, ix0, ix1, dz0, fz0 - 9, [4, 8]));
        continue;
      }
      const lejos = Math.abs(i) > 2 || fila < -1 || fila > 2;
      const alto: [number, number] = lejos ? [4, 10] : [3, 8];
      todos.push(...lotesDeFila(r, ix0, ix1, medio + 1, dz1, alto, fila === 0 ? 'n' : undefined));
      todos.push(...lotesDeFila(r, ix0, ix1, dz0, medio - 1, alto, fila === 1 ? 's' : undefined));
    }
  }
  return todos;
})();

export type Arbol = {x: number; z: number; s: number; color: string};
export const arboles: Arbol[] = (() => {
  const r = azar(11);
  const lista: Arbol[] = [];
  const verdes = ['#7FAE5A', '#8DBE63', '#6F9F4F', '#86B35C'];
  const violetas = ['#9B87CC', '#A994D8', '#8E7AC0'];
  const color = () => (r() < 0.3 ? violetas[Math.floor(r() * 3)] : verdes[Math.floor(r() * 4)]);
  for (const [i, fila] of PLAZAS) {
    const [z0, z1] = FILAS[fila];
    const c = i * PX;
    for (let k = 0; k < 60; k++) {
      const x = c + (r() - 0.5) * (BX - 6);
      const z = z0 + 3.5 + r() * (z1 - z0 - 7);
      const dz = z - (z0 + z1) / 2, dx = x - c;
      // fuera de los caminos y de la fuente
      if (Math.abs(dx) < 2.2 || Math.abs(dz) < 2.2 || Math.hypot(dx, dz) < 6 || Math.abs(Math.abs(dx) * 0.8 - Math.abs(dz)) < 1.4) continue;
      if (lista.some((a) => Math.hypot(a.x - x, a.z - z) < 3.2)) continue;
      lista.push({x, z, s: 0.85 + r() * 0.5, color: color()});
    }
  }
  // en las veredas de la avenida (menos frente a los restaurantes)
  for (let x = -170; x <= 170; x += 7.5) {
    const cruce = ((x + 22.5) % PX + PX) % PX;
    if (cruce < 8.5 || cruce > PX - 8.5) continue; // no en las esquinas ni en la calle
    if (x > -18 && x < 18) continue; // ni frente a los restaurantes ni a la plaza
    lista.push({x, z: -9.3, s: 0.7 + r() * 0.2, color: verdes[Math.floor(r() * 4)]});
    lista.push({x: x + 3, z: 9.3, s: 0.7 + r() * 0.2, color: color()});
  }
  return lista;
})();

// todo lo quieto de la ciudad, en un solo grupo. `saltear` deja afuera algún edificio (los plomeros ponen el suyo, con
// un piso que se abre); el azar se consume igual, así el resto de la ciudad sale idéntico
export const armarCiudad = (saltear?: (l: Lote) => boolean) => {
  const grupo = new THREE.Group();
  const porMaterial = new Map<THREE.Material, Malla>();
  const malla = (m: THREE.Material) => {
    if (!porMaterial.has(m)) porMaterial.set(m, new Malla());
    return porMaterial.get(m)!;
  };
  const vc = {vertexColors: true};

  // el piso (la calle) y las cuadras levantadas (las veredas)
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), mate(CALLE));
  piso.rotation.x = -Math.PI / 2;
  piso.receiveShadow = true;
  grupo.add(piso);
  const vereda = malla(mate(VEREDA_COLOR, 'ciudad', vc));
  for (const fila of [-3, -2, -1, 0, 1, 2, 3]) {
    const [z0, z1] = FILAS[fila];
    for (let i = -4; i <= 4; i++) vereda.caja(i * PX - BX / 2, i * PX + BX / 2, 0, CORDON, z0, z1, false);
  }

  // las plazas: pasto, caminos en cruz y en diagonal, la fuente
  const pasto = malla(mate(PASTO, 'ciudad', vc));
  const camino = malla(mate(CAMINO, 'ciudad', vc));
  const y = CORDON + 0.01;
  for (const [i, fila] of PLAZAS) {
    const [z0, z1] = FILAS[fila];
    const c = i * PX, m = (z0 + z1) / 2;
    const a = {x0: c - BX / 2 + 2, x1: c + BX / 2 - 2, z0: z0 + 2.2, z1: z1 - 2.2};
    pasto.quad([a.x0, y, a.z1], [a.x1, y, a.z1], [a.x1, y, a.z0], [a.x0, y, a.z0], [0, 1, 0], 1, 1, false);
    const y2 = y + 0.01;
    camino.quad([c - 1.3, y2, a.z1], [c + 1.3, y2, a.z1], [c + 1.3, y2, a.z0], [c - 1.3, y2, a.z0], [0, 1, 0], 1, 1, false);
    camino.quad([a.x0, y2, m + 1.3], [a.x1, y2, m + 1.3], [a.x1, y2, m - 1.3], [a.x0, y2, m - 1.3], [0, 1, 0], 1, 1, false);
    // diagonales
    for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
      const ex = c + sx * (BX / 2 - 3), ez = m + sz * ((z1 - z0) / 2 - 3);
      const dx = ex - c, dz = ez - m, L = Math.hypot(dx, dz), nx = (-dz / L) * 0.9, nz = (dx / L) * 0.9;
      const pts = [[c - nx, m - nz], [ex - nx, ez - nz], [ex + nx, ez + nz], [c + nx, m + nz]];
      const orden = sx * sz > 0 ? [0, 3, 2, 1] : [0, 1, 2, 3];
      const [p0, p1, p2, p3] = orden.map((k) => [pts[k][0], y2, pts[k][1]]);
      camino.quad(p0, p1, p2, p3, [0, 1, 0], 1, 1, false);
    }
    const ronda = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 5.2, 0.06, 40), mate(CAMINO));
    ronda.position.set(c, y2 + 0.02, m);
    ronda.receiveShadow = true;
    grupo.add(ronda);
    const borde = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.4, 0.6, 32), mate('#D3D0C8'));
    borde.position.set(c, y + 0.3, m);
    borde.castShadow = borde.receiveShadow = true;
    grupo.add(borde);
    const agua = new THREE.Mesh(new THREE.CylinderGeometry(2.05, 2.05, 0.62, 32), mate('#9FCBE4'));
    agua.position.set(c, y + 0.31, m);
    grupo.add(agua);
    const pico = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.5, 1.3, 16), mate('#D3D0C8'));
    pico.position.set(c, y + 0.9, m);
    pico.castShadow = true;
    grupo.add(pico);
    // bancos alrededor de la fuente
    const banco = malla(mate('#8B6B4E', 'ciudad', vc));
    for (let k = 0; k < 8; k++) {
      const ang = (k / 8) * Math.PI * 2 + Math.PI / 8;
      const bx = c + Math.cos(ang) * 6.2, bz = m + Math.sin(ang) * 6.2;
      banco.caja(bx - 0.6, bx + 0.6, y, y + 0.45, bz - 0.25, bz + 0.25);
    }
  }

  // las líneas de las calles
  const pintura = malla(mate('#F3F3F0'));
  const amarilla = malla(mate('#E8D486'));
  const yl = 0.02;
  const raya = (m: Malla, x0: number, x1: number, z0: number, z1: number) => m.quad([x0, yl, z1], [x1, yl, z1], [x1, yl, z0], [x0, yl, z0], [0, 1, 0], 1, 1, false);
  for (let x = -200; x < 200; x += 5) {
    const enCruce = ((x + 22.5) % PX + PX) % PX;
    if (enCruce < 7 || enCruce > PX - 7) continue;
    raya(pintura, x, x + 2.6, -4.15, -3.85);
    raya(pintura, x, x + 2.6, 3.85, 4.15);
  }
  raya(amarilla, -200, 200, -0.45, -0.25);
  raya(amarilla, -200, 200, 0.25, 0.45);
  // las otras calles: línea cortada al medio
  for (const fila of [-3, -2, -1, 1, 2]) {
    const zc = FILAS[fila][1] + 5.5;
    if (fila === 0) continue;
    for (let x = -200; x < 200; x += 5) raya(pintura, x, x + 2.4, zc - 0.13, zc + 0.13);
  }
  for (let i = -5; i <= 4; i++) {
    const xc = i * PX + 22.5;
    for (let z = -160; z < 120; z += 5) {
      if (z > -9 && z < 9) continue;
      raya(pintura, xc - 0.13, xc + 0.13, z, z + 2.4);
    }
    // senda peatonal cruzando la avenida a los dos lados de la esquina
    for (const lado of [-1, 1]) {
      const xs = xc + lado * 7.2;
      for (let z = -7.2; z < 7.4; z += 1.2) raya(pintura, xs - 1.5, xs + 1.5, z, z + 0.6);
    }
    // y cruzando la calle, en las dos veredas de la avenida
    for (const zs of [-11.5, 11.5]) for (let x = xc - 4.6; x < xc + 4.6; x += 1.2) raya(pintura, x, x + 0.6, zs - 1.4, zs + 1.4);
  }

  // los edificios
  const techo = malla(mate(TECHO, 'ciudad', vc));
  const r = azar(23);
  const cajitas = malla(mate('#D9D9D6', 'ciudad', vc));
  const tanques: THREE.BufferGeometry[] = [];
  const nula = new Malla(); // donde van las piezas de un edificio salteado
  for (const l of lotes) {
    const salta = saltear?.(l) ?? false;
    const h = l.pisos * PISO;
    const pared = salta ? nula : malla(mate('#ffffff', 'ciudad', {map: ventanas(l.color, l.estilo), vertexColors: true}));
    pared.paredes(l.x0, l.x1, 0, h, l.z0, l.z1);
    (salta ? nula : techo).techo(l.x0, l.x1, h, l.z0, l.z1);
    // el borde del techo (parapeto), un poco más claro
    const borde = salta ? nula : malla(mate(aclarar(l.color, 0.35), 'ciudad', vc));
    const e = 0.28, bh = 0.5;
    borde.caja(l.x0, l.x1, h, h + bh, l.z1 - e, l.z1);
    borde.caja(l.x0, l.x1, h, h + bh, l.z0, l.z0 + e);
    borde.caja(l.x0, l.x0 + e, h, h + bh, l.z0, l.z1);
    borde.caja(l.x1 - e, l.x1, h, h + bh, l.z0, l.z1);
    // cosas en el techo: aires acondicionados y un tanque de agua
    const n = 1 + Math.floor(r() * 3);
    for (let k = 0; k < n; k++) {
      const cx = l.x0 + 1 + r() * (l.x1 - l.x0 - 2.4), cz = l.z0 + 1 + r() * (l.z1 - l.z0 - 2.4);
      (salta ? nula : cajitas).caja(cx, cx + 1.1 + r() * 0.6, h, h + 0.6 + r() * 0.3, cz, cz + 0.9);
    }
    if (r() < 0.45) {
      const t = new THREE.CylinderGeometry(0.75, 0.75, 1.2, 18);
      t.translate(l.x0 + 1.6 + r() * Math.max(0.1, l.x1 - l.x0 - 3.2), h + 0.95, l.z0 + 1.6 + r() * Math.max(0.1, l.z1 - l.z0 - 3.2));
      if (!salta) tanques.push(t);
    }
    // la planta baja con locales, en las dos veredas de la avenida
    if (l.local) {
      const zf = l.local === 'n' ? l.z1 : l.z0;
      const s = l.local === 'n' ? 1 : -1;
      const loc = salta ? nula : malla(mate('#ffffff', 'ciudad', {map: texLocal(l.color), vertexColors: true}));
      const zA = zf, zB = zf + s * 0.25;
      const [za, zb] = s > 0 ? [zA, zB] : [zB, zA];
      const ux = Math.max(1, Math.round((l.x1 - l.x0 - 0.3) / 3.6));
      if (s > 0) loc.quad([l.x0 + 0.15, 0, zb], [l.x1 - 0.15, 0, zb], [l.x1 - 0.15, 3.1, zb], [l.x0 + 0.15, 3.1, zb], [0, 0, 1], ux, 1);
      else loc.quad([l.x1 - 0.15, 0, za], [l.x0 + 0.15, 0, za], [l.x0 + 0.15, 3.1, za], [l.x1 - 0.15, 3.1, za], [0, 0, -1], ux, 1);
      // algunos con toldo
      if (r() < 0.55) {
        const colores = ['#C9483B', '#3E6B4F', '#2F4A6E', '#D9823B', '#7A4E8C'];
        const tm = mate('#ffffff', 'ciudad', {map: texToldo(colores[Math.floor(r() * colores.length)]), side: THREE.DoubleSide});
        const tl = new Malla();
        const ax0 = l.x0 + 0.5, ax1 = l.x1 - 0.5, sale = 1.5;
        const nr = Math.round((ax1 - ax0) / 0.7);
        if (s > 0) {
          tl.quad([ax0, 2.45, zf + sale], [ax1, 2.45, zf + sale], [ax1, 3.05, zf + 0.26], [ax0, 3.05, zf + 0.26], [0, 0.9, 0.4], nr, 1, false);
          tl.quad([ax0, 2.15, zf + sale], [ax1, 2.15, zf + sale], [ax1, 2.45, zf + sale], [ax0, 2.45, zf + sale], [0, 0, 1], nr, 1, false);
        } else {
          tl.quad([ax1, 2.45, zf - sale], [ax0, 2.45, zf - sale], [ax0, 3.05, zf - 0.26], [ax1, 3.05, zf - 0.26], [0, 0.9, -0.4], nr, 1, false);
          tl.quad([ax1, 2.15, zf - sale], [ax0, 2.15, zf - sale], [ax0, 2.45, zf - sale], [ax1, 2.45, zf - sale], [0, 0, -1], nr, 1, false);
        }
        const toldo = new THREE.Mesh(tl.geo(), tm);
        toldo.castShadow = true;
        if (!salta) grupo.add(toldo);
      }
    }
  }
  for (const [m, ml] of porMaterial) {
    const mesh = new THREE.Mesh(ml.geo(), m);
    mesh.castShadow = m !== mate(CALLE) && ml !== pintura && ml !== amarilla && ml !== pasto && ml !== camino;
    mesh.receiveShadow = true;
    grupo.add(mesh);
  }
  if (tanques.length) {
    const t = new THREE.Mesh(mergeGeometries(tanques), mate('#BCC0C5'));
    t.castShadow = t.receiveShadow = true;
    grupo.add(t);
  }

  // los árboles: copas redondas (verdes y violetas) y troncos, todos en dos mallas instanciadas
  const copa = new THREE.IcosahedronGeometry(1.5, 1);
  const tronco = new THREE.CylinderGeometry(0.16, 0.22, 1.6, 6);
  tronco.translate(0, 0.8, 0);
  const copas = new THREE.InstancedMesh(copa, mate('#ffffff'), arboles.length);
  const troncos = new THREE.InstancedMesh(tronco, mate('#8A6A4A'), arboles.length);
  const mtx = new THREE.Matrix4();
  arboles.forEach((a, k) => {
    mtx.compose(new THREE.Vector3(a.x, CORDON + 1.6 * a.s + 1.1 * a.s, a.z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, k, 0)), new THREE.Vector3(a.s, a.s * 0.92, a.s));
    copas.setMatrixAt(k, mtx);
    copas.setColorAt(k, new THREE.Color(a.color));
    mtx.compose(new THREE.Vector3(a.x, CORDON, a.z), new THREE.Quaternion(), new THREE.Vector3(a.s, a.s, a.s));
    troncos.setMatrixAt(k, mtx);
  });
  copas.castShadow = troncos.castShadow = true;
  copas.receiveShadow = true;
  grupo.add(copas, troncos);

  // faroles en las veredas de la avenida
  const farol = new THREE.CylinderGeometry(0.07, 0.09, 3.6, 6);
  farol.translate(0, 1.8, 0);
  const faroles: THREE.BufferGeometry[] = [];
  for (let x = -160; x <= 160; x += 15) {
    for (const z of [-8.6, 8.6]) {
      const g = farol.clone();
      g.translate(x + 3.7, CORDON, z);
      faroles.push(g);
      const b = new THREE.SphereGeometry(0.22, 10, 8);
      b.translate(x + 3.7, CORDON + 3.7, z);
      faroles.push(b);
    }
  }
  const fm = new THREE.Mesh(mergeGeometries(faroles.map((g) => g.toNonIndexed())), mate('#3B3E44'));
  fm.castShadow = true;
  grupo.add(fm);
  return grupo;
};
