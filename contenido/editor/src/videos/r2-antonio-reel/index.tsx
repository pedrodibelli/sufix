// HECHO POR hacer-r2-reel.mjs: el R2 de Antonio para el reel, con el final "Comentá REVENDO y te paso precios
// mayoristas". No editar a mano: se cambia r2-antonio y se vuelve a correr "node hacer-r2-reel.mjs".
// R2 "Tu ciudad", anuncio para revendedores (3/11/2026). Pedro aprobó la prueba de 8 s de la ciudad ("me encanta, esas
// son las animaciones") y pidió no recortarla: la ciudad va a su ritmo y la voz cuenta la idea entera, con frases
// largas como habla él (14 notas de las 19.05, limpias con crudo-r2-voz.mjs en public/r2/voz-1 a 14.wav).
//   0-9,9 s    la ciudad desde arriba, baja a la cuadra; salen clientes con estrellas que se caen y uno que saca el
//              celu para buscar el café en Google y lo guarda ("les da fiaca buscarte en Google")
//   9,9-14,9 s las tomas REALES de American Cotton: el toque con NFC y el QR, hasta la reseña (cámara rápida en la carga)
//   14,9-20 s  afuera: el pin de Google, la lista donde "Tu café" sube al primer puesto y gente nueva que entra
//   20-25 s    la cámara sube: 50 pines (lo dice Pedro: "le vendí a 50 locales") y miles de luces
//   25-31,5 s  la caja con las placas (toma real sin usar, IMG_4573), activar un cartel y la ficha con las reseñas
//   31,5-39,5 s cierre: "¿Qué esperás para arrancar a revender?", precios mayoristas y COLOZNFC.COM/REVENDER
// Textos como siempre: los subtítulos de palabra en palabra (Subtitulos), mayúsculas con la palabra clave en dorado.
// Ciudad 3D estilo maqueta con @remotion/three. Todo lo que se mueve sale de useCurrentFrame: nada de useFrame
// (titila al renderizar). Render: npx remotion render r2 out/r2.mp4 --gl=angle
import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, OffthreadVideo, random, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useLoader, useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {COLOR, FUENTE, cargarFuente} from '../../coloz/marca';
import {Subtitulos, type Palabra} from '../../coloz/Subtitulos';
import {Celular, SUBS_CELULAR} from '../r2/celular';

const FPS = 30;
// Celeste (el azul de la marca) para todo lo que marca algo: pines, luces, Google, subtítulos. Pedro, 3/11: entre las
// ventanas amarillas de la ciudad, el dorado se mezclaba. Las estrellas de las reseñas siguen amarillas (son las de Google).
export const CELESTE = '#8AB4F8';

const PASO = 14; // de centro a centro de manzana
const N = 4; // manzanas de -4 a 4
const FRENTE = 3.7; // la vereda de los locales empieza acá (z)

// ---------- La voz: lo que dura cada nota y sus palabras (segundo adentro de la nota) ----------
// public/r2/voz.json de crudo-r2-voz.mjs (limpieza liviana, con la cola entera de cada palabra).
const LARGO = [2.768, 3.043, 0.964, 1.709, 7.142, 3.804, 1.929, 1.811, 2.695, 2.927, 3.753, 2.038, 2.287];
// Entre frase y frase, siempre el mismo respiro (Pedro, 3/11: en el zoom del segundo 9 quedaba un hueco). El video
// entero se acomoda a esto: cada escena arranca y termina con su frase.
const RESPIRO = 8; // frames
// desde el segundo 15 todo va más rápido (Pedro, 3/11: "está medio lento"): la voz un 10 % y los respiros más cortos
const respiro = (k: number) => (k >= 6 ? 5 : RESPIRO);
const VOZ = LARGO.reduce<number[]>((acc, l, k) => (k === 0 ? [10] : [...acc, acc[k - 1] + Math.ceil(LARGO[k - 1] * FPS) + respiro(k)]), []);
// El reel termina en "Comentá REVENDO y te paso precios mayoristas" (Pedro, 4/11): ManyChat contesta cada comentario.
// La nota 14 ("en coloznfc.com barra revender...") queda grabada pero no suena. Después, un segundo de la placa girando.
const ULTIMA = 12;
const FIN_VOZ = VOZ[ULTIMA] + Math.ceil(LARGO[ULTIMA] * FPS);
export const DURACION_R2_ANTONIO_REEL = (FIN_VOZ + 45) / FPS; // un poco más, para leer el final
// Las palabras como las dijo (public/r2/palabras.json, corregido a mano donde whisper se equivocó).
const DICHO: [string, number][][] = [
  [["¿Ves", 0.03], ["todos", 0.23], ["estos", 0.46], ["negocios?", 0.68], ["A", 1.22], ["todos", 1.27], ["les", 1.67], ["pasa", 1.8], ["lo", 2.05], ["mismo.", 2.18]],
  [["Los", 0.03], ["clientes", 0.22], ["se", 0.59], ["van", 0.68], ["contentos,", 0.86], ["pero", 1.45], ["casi", 1.64], ["nunca", 1.83], ["dejan", 2.07], ["la", 2.3], ["reseña.", 2.39]],
  [["Y", 0.03], ["no", 0.04], ["es", 0.12], ["que", 0.2], ["no", 0.33], ["quieran.", 0.41]],
  [["Es", 0.03], ["que", 0.14], ["les", 0.22], ["da", 0.38], ["fiaca", 0.44], ["buscarte", 0.66], ["en", 1.01], ["Google.", 1.17]],
  [["Con", 0.02], ["esta", 0.3], ["placa", 0.66], ["apoyan", 1.09], ["el", 1.64], ["celu,", 2.09], ["escanean", 2.38], ["el", 3.12], ["QR", 3.33], ["y", 3.52], ["se", 3.63], ["les", 4.19], ["abre", 4.25], ["directamente", 4.76], ["para", 5.37], ["dejar", 5.59], ["la", 5.9], ["reseña", 6.04], ["en", 6.38], ["el", 6.47], ["negocio.", 6.56]],
  [["Y", 0.03], ["cuantas", 0.04], ["más", 0.36], ["reseñas", 0.54], ["tiene", 0.9], ["un", 1.13], ["negocio,", 1.22], ["más", 1.7], ["arriba", 2], ["en", 2.35], ["Google", 2.48], ["va", 2.87], ["a", 3], ["aparecer.", 3.06]],
  [["Y", 0.03], ["más", 0.05], ["clientes", 0.25], ["nuevos", 0.66], ["le", 0.95], ["van", 1.05], ["a", 1.2], ["entrar.", 1.25]],
  [["Yo", 0.03], ["ya", 0.14], ["le", 0.28], ["vendí", 0.42], ["a", 0.85], ["50", 0.89], ["locales.", 1.29]],
  [["Y", 0.03], ["en", 0.05], ["tu", 0.15], ["ciudad", 0.27], ["hay", 0.57], ["miles", 0.73], ["esperando", 1], ["que", 1.52], ["alguien", 1.71], ["les", 1.95], ["lleve", 2.14], ["esto.", 2.29]],
  [["Te", 0.04], ["llegan", 0.11], ["ya", 0.44], ["programadas,", 0.56], ["y", 1.1], ["las", 1.37], ["activás", 1.38], ["desde", 1.78], ["tu", 2.04], ["celular.", 2.15]],
  [["Y", 0.03], ["en", 0.06], ["tu", 0.18], ["panel", 0.3], ["vas", 0.6], ["a", 0.8], ["ver", 0.84], ["cuántas", 1.02], ["reseñas", 1.5], ["sumó", 2], ["cada", 2.4], ["uno", 2.67], ["que", 2.87], ["le", 3.07], ["vendiste.", 3.22]],
  [["¿Qué", 0.03], ["esperás", 0.32], ["para", 0.65], ["arrancar", 0.8], ["a", 1.18], ["revender?", 1.22]],
  [["Comentá", 0.03], ["REVENDO", 0.45], ["y", 0.85], ["te", 0.86], ["paso", 0.98], ["precios", 1.15], ["mayoristas.", 1.5]]
];
const enFrame = (nota: number, s: number) => Math.round(VOZ[nota] + s * FPS);
const sinTilde = (t: string) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
const dice = (n: number, p: string) => enFrame(n, DICHO[n].find(([t]) => sinTilde(t) === p)![1]);
// Los subtítulos de las 11 primeras notas; las tres del cierre van escritas en grande.
const PALABRAS: Palabra[] = DICHO.slice(0, 11).flatMap((nota, n) =>
  nota.map(([text, s], k) => {
    const fin = k + 1 < nota.length ? nota[k + 1][1] : LARGO[n];
    return {text, startMs: Math.round((VOZ[n] / FPS + s) * 1000), endMs: Math.round((VOZ[n] / FPS + fin) * 1000), junto: text === 'locales.' || text === 'QR'};
  }),
);
const DORADAS = ['negocios', 'mismo', 'contentos', 'nunca', 'reseña', 'fiaca', 'Google', 'placa', 'celu', 'QR', 'directamente', 'reseñas', 'arriba', 'clientes', 'nuevos', '50', 'locales', 'miles', 'programadas', 'celular', 'panel', 'sumó'];

// los momentos, en frames: todos salen de la voz
const T = {
  real: VOZ[4] - 1, // corte a las tomas reales, justo antes de "Con esta placa"
  qr: VOZ[4] + 45, // "escanean el QR"
  afuera: VOZ[5] - 6, // vuelta a la calle, después de "en el negocio"
  pin: VOZ[5] + 6,
  sube: VOZ[7] - 6, // la cámara sube
  pines: VOZ[7] + 4, // "Yo ya le vendí a 50 locales"
  miles: dice(8, 'miles'), // "hay miles": se prende toda la ciudad
  caja: VOZ[9] - 2, // la caja con las placas
  activar: dice(9, 'las'), // "las activás desde tu celular"
  panel: VOZ[10] - 1, // "Y en tu panel vas a ver..."
  cierre: VOZ[11] - 4,
};
const FIN_PINES = dice(7, '50'); // el contador llega a 50 cuando dice "50"
const PALABRA = {
  pero: dice(1, 'pero'),
  fiaca: dice(3, 'fiaca'),
  cuantas: dice(10, 'cuantas'),
  cada: dice(10, 'cada'),
  comenta: dice(12, 'comenta'),
  revendo: dice(12, 'revendo'),
  paso: dice(12, 'paso'),
};

// ---------- La cámara: una sola función, así las estrellas y los carteles miran siempre a la cámara ----------
type V3 = [number, number, number];
type Pose = {p: V3; t: V3; fov: number};
const AFUERA: Pose = {p: [0.6, 2.6, 11.8], t: [0, 4.4, 3.8], fov: 50};
const PUERTA: Pose = {p: [0.8, 2.5, 12.8], t: [0, 2.0, 3.8], fov: 50};
const CLAVES: {f: number; pose: Pose; e?: (x: number) => number}[] = [
  {f: 0, pose: {p: [26, 92, 72], t: [0, 0, 0], fov: 36}},
  {f: 100, pose: {p: [16, 78, 62], t: [0, 0, 2], fov: 36}},
  {f: 186, pose: {p: [2.2, 4.4, 15], t: [0, 3.3, 3.8], fov: 50}, e: Easing.inOut(Easing.cubic)},
  {f: T.real - 15, pose: {p: [1.0, 3.5, 12.6], t: [0, 3.15, 3.8], fov: 50}},
  {f: T.real - 1, pose: {p: [0.35, 1.9, 6.6], t: [0.1, 1.5, 3.7], fov: 50}, e: Easing.in(Easing.quad)},
  // durante las tomas reales la ciudad no se ve: la cámara ya espera afuera
  {f: T.real, pose: AFUERA},
  {f: VOZ[6] - 5, pose: AFUERA},
  {f: VOZ[6] + 14, pose: PUERTA, e: Easing.inOut(Easing.cubic)},
  {f: T.sube, pose: PUERTA},
  {f: T.sube + 56, pose: {p: [10, 52, 50], t: [0, 0, 2], fov: 40}, e: Easing.inOut(Easing.cubic)},
  {f: FIN_VOZ + 30, pose: {p: [8, 66, 58], t: [0, 0, 0], fov: 40}},
];
const pose = (f: number): Pose => {
  let i = 0;
  while (i < CLAVES.length - 2 && f > CLAVES[i + 1].f) i++;
  const a = CLAVES[i], b = CLAVES[i + 1];
  const x = (b.e ?? ((v: number) => v))(interpolate(f, [a.f, b.f], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const mez = (u: number[], v: number[]) => u.map((n, k) => n + (v[k] - n) * x) as V3;
  return {p: mez(a.pose.p, b.pose.p), t: mez(a.pose.t, b.pose.t), fov: a.pose.fov + (b.pose.fov - a.pose.fov) * x};
};
const mirada = (f: number) => {
  const {p, t} = pose(f);
  const m = new THREE.Matrix4().lookAt(new THREE.Vector3(...p), new THREE.Vector3(...t), new THREE.Vector3(0, 1, 0));
  return new THREE.Quaternion().setFromRotationMatrix(m);
};

const Camara: React.FC = () => {
  const frame = useCurrentFrame();
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const {p, t, fov} = pose(frame);
  camera.position.set(...p);
  camera.fov = fov;
  camera.updateProjectionMatrix();
  camera.lookAt(...t);
  return null;
};

const sp = (frame: number, desde: number, fps: number, damping = 12, stiffness = 170) =>
  spring({frame: frame - desde, fps, config: {damping, stiffness}});
const entre = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

// ---------- La ciudad ----------
type Edificio = {x: number; z: number; w: number; d: number; h: number; v: number};
const esPlaza = (i: number, j: number) => j === 1 && Math.abs(i) <= 1;

const edificios = (): Edificio[] => {
  const out: Edificio[] = [];
  for (let i = -N; i <= N; i++)
    for (let j = -N; j <= N; j++) {
      if (esPlaza(i, j)) continue;
      const lejos = Math.hypot(i, j);
      for (let a = 0; a < 2; a++)
        for (let b = 0; b < 2; b++) {
          if (i === 0 && j === 0 && b === 1) continue; // ahí van los tres locales
          const s = `${i},${j},${a},${b}`;
          const r = random('h' + s);
          out.push({
            x: i * PASO + (a ? 2.4 : -2.4),
            z: j * PASO + (b ? 2.4 : -2.4),
            w: 4.3 - random('w' + s) * 0.9,
            d: 4.3 - random('d' + s) * 0.9,
            h: i === 0 && j === 0 ? 7 + r * 3 : j >= 1 && Math.abs(i) <= 1 ? 3.5 + r * 6 : 3.5 + r * (lejos < 2 ? 10 : 22),
            v: Math.floor(random('v' + s) * 4),
          });
        }
    }
  return out;
};
const EDIFICIOS = edificios();

const ventanas = (v: number) => {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 128;
  const g = c.getContext('2d')!;
  g.fillStyle = '#262c3d';
  g.fillRect(0, 0, 64, 128);
  for (let y = 0; y < 8; y++)
    for (let x = 0; x < 4; x++) {
      const prendida = random(`ven${v}-${x}-${y}`) < 0.42;
      g.fillStyle = prendida ? (random(`col${v}-${x}-${y}`) < 0.7 ? '#ffc977' : '#fff0d2') : '#151a28';
      g.fillRect(4 + x * 15, 5 + y * 15.5, 9, 10);
    }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

const Ciudad: React.FC = () => {
  const techo = useMemo(() => new THREE.MeshStandardMaterial({color: '#1b1f2b', roughness: 1}), []);
  const materiales = useMemo(() => {
    const base = [0, 1, 2, 3].map(ventanas);
    return EDIFICIOS.map((e) => {
      const t = base[e.v].clone();
      t.repeat.set(e.w / 4.2, e.h / 4.4);
      t.needsUpdate = true;
      const lado = new THREE.MeshStandardMaterial({map: t, emissiveMap: t, emissive: '#ffffff', emissiveIntensity: 0.6, roughness: 0.9});
      return [lado, lado, techo, techo, lado, lado];
    });
  }, [techo]);
  return (
    <>
      {EDIFICIOS.map((e, k) => (
        <mesh key={k} position={[e.x, e.h / 2 + 0.18, e.z]} material={materiales[k]} castShadow receiveShadow>
          <boxGeometry args={[e.w, e.h, e.d]} />
        </mesh>
      ))}
      {Array.from({length: (2 * N + 1) ** 2}, (_, k) => {
        const i = (k % (2 * N + 1)) - N, j = Math.floor(k / (2 * N + 1)) - N;
        return (
          <mesh key={k} position={[i * PASO, 0.09, j * PASO]} receiveShadow>
            <boxGeometry args={[10, 0.18, 10]} />
            <meshStandardMaterial color={esPlaza(i, j) ? '#203a2b' : '#2b2f39'} roughness={1} />
          </mesh>
        );
      })}
      <Rayas />
    </>
  );
};

const Rayas: React.FC = () => {
  const ref = useRef<THREE.InstancedMesh>(null);
  const puntos = useMemo(() => {
    const out: [number, number, boolean][] = [];
    for (let s = -N; s < N; s++) {
      const c = (s + 0.5) * PASO;
      for (let u = -N * PASO; u <= N * PASO; u += 3) {
        out.push([u, c, true]);
        out.push([c, u, false]);
      }
    }
    return out;
  }, []);
  useLayoutEffect(() => {
    const m = new THREE.Object3D();
    puntos.forEach(([x, z, horizontal], k) => {
      m.position.set(x, 0.02, z);
      m.rotation.set(-Math.PI / 2, 0, horizontal ? 0 : Math.PI / 2);
      m.updateMatrix();
      ref.current!.setMatrixAt(k, m.matrix);
    });
    ref.current!.instanceMatrix.needsUpdate = true;
  }, [puntos]);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, puntos.length]}>
      <planeGeometry args={[1.2, 0.12]} />
      <meshBasicMaterial color="#8d8a80" />
    </instancedMesh>
  );
};

// ---------- La plaza de enfrente ----------
const Arbol: React.FC<{x: number; z: number; s?: number}> = ({x, z, s = 1}) => (
  <group position={[x, 0.2, z]} scale={s}>
    <mesh position={[0, 0.35, 0]} castShadow>
      <cylinderGeometry args={[0.09, 0.12, 0.7, 6]} />
      <meshStandardMaterial color="#4a3526" />
    </mesh>
    <mesh position={[0, 1.15, 0]} castShadow>
      <icosahedronGeometry args={[0.65, 0]} />
      <meshStandardMaterial color="#2f5c3e" flatShading roughness={1} />
    </mesh>
  </group>
);

const Farol: React.FC<{x: number; z: number}> = ({x, z}) => (
  <group position={[x, 0.18, z]}>
    <mesh position={[0, 1.3, 0]}>
      <cylinderGeometry args={[0.05, 0.06, 2.6, 6]} />
      <meshStandardMaterial color="#1c1c1f" />
    </mesh>
    <mesh position={[0, 2.65, 0]}>
      <sphereGeometry args={[0.16, 12, 12]} />
      <meshBasicMaterial color="#ffd9a0" toneMapped={false} />
    </mesh>
    <pointLight position={[0, 2.5, 0]} color="#ffbe7a" intensity={9} distance={9} decay={2} />
  </group>
);

const Plaza: React.FC = () => (
  <>
    {[-12, -7.5, -3, 3.5, 8, 12.5].map((x, k) => (
      <Arbol key={k} x={x} z={PASO + (k % 2 ? 2.2 : -1.6)} s={0.9 + random('arb' + k) * 0.4} />
    ))}
    <Farol x={-2.6} z={9.6} />
    <Farol x={4.2} z={9.6} />
    <pointLight position={[0.6, 3.4, 6.4]} color="#ffcf9a" intensity={16} distance={12} decay={2} />
    <Arbol x={-5.6} z={4.5} s={0.8} />
    <Arbol x={5.6} z={4.5} s={0.8} />
  </>
);

// ---------- Los tres locales ----------
const cartel = (texto: string, color: string) => {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 120;
  const g = c.getContext('2d')!;
  g.fillStyle = '#17171a';
  g.fillRect(0, 0, 512, 120);
  g.fillStyle = color;
  g.font = '900 64px "Arial Black", Arial, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(texto, 256, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

const LOCALES = [
  {x: -3.3, nombre: 'PELUQUERÍA', toldo: '#b9453a', pared: '#d8ccb6', letra: '#ffffff'},
  {x: 0, nombre: 'CAFÉ', toldo: COLOR.dorado, pared: '#efe5cf', letra: COLOR.dorado},
  {x: 3.3, nombre: 'FARMACIA', toldo: '#2e8a58', pared: '#d3d9cc', letra: '#ffffff'},
];

const Locales: React.FC = () => {
  const carteles = useMemo(() => LOCALES.map((l) => cartel(l.nombre, l.letra)), []);
  const z = FRENTE - 1.5;
  return (
    <>
      {LOCALES.map((l, k) => (
        <group key={k} position={[l.x, 0.18, z]}>
          <mesh position={[0, 1.8, 0]} castShadow receiveShadow>
            <boxGeometry args={[3.1, 3.6, 3]} />
            <meshStandardMaterial color={l.pared} roughness={0.95} />
          </mesh>
          <mesh position={[-0.5, 1.25, 1.51]}>
            <planeGeometry args={[1.6, 1.6]} />
            <meshStandardMaterial color="#3b2a18" emissive="#ffc27a" emissiveIntensity={1.15} />
          </mesh>
          <mesh position={[0.85, 0.85, 1.51]}>
            <planeGeometry args={[0.75, 1.55]} />
            <meshStandardMaterial color="#2a1f15" emissive="#ffb766" emissiveIntensity={0.55} />
          </mesh>
          <mesh position={[0, 2.3, 1.9]} rotation={[0.38, 0, 0]} castShadow>
            <boxGeometry args={[2.95, 0.07, 0.95]} />
            <meshStandardMaterial color={l.toldo} roughness={0.8} />
          </mesh>
          <mesh position={[0, 3.05, 1.52]}>
            <planeGeometry args={[2.5, 0.58]} />
            <meshBasicMaterial map={carteles[k]} toneMapped={false} />
          </mesh>
        </group>
      ))}
    </>
  );
};

// ---------- Los muñequitos ----------
const ROPA = ['#d9a441', '#5b7bb8', '#c25b4a', '#e8e2d4', '#4e8f6d', '#8a5fa8', '#d97a3a', '#3e4a5e'];
const PELO = ['#2b1d14', '#5a3a22', '#c99b56', '#141414', '#7a4b2a'];
const PIEL = ['#e3b48f', '#b98563', '#f0c8a4', '#8d5b3d'];

type PersonaProps = {
  x: number; z: number; rumbo: number; paso: number; k: number;
  estrellas?: number; apagadas?: number; quieto?: boolean; celu?: number; escala?: number;
};
const Persona: React.FC<PersonaProps> = ({x, z, rumbo, paso, k, estrellas = 0, apagadas = 0, quieto, celu = 0, escala = 1}) => {
  const frame = useCurrentFrame();
  const mueve = quieto ? 0 : 1;
  const piernas = Math.sin(paso) * 0.55 * mueve;
  const rebote = Math.abs(Math.sin(paso)) * 0.04 * mueve;
  const ropa = ROPA[k % ROPA.length];
  return (
    <group position={[x, 0.18 + rebote, z]} scale={escala}>
      <group rotation={[0, rumbo, 0]}>
        <mesh position={[0, 0.66, 0]} castShadow>
          <capsuleGeometry args={[0.17, 0.4, 4, 10]} />
          <meshStandardMaterial color={ropa} roughness={0.8} />
        </mesh>
        <mesh position={[0, 1.1, 0]} castShadow>
          <sphereGeometry args={[0.15, 14, 14]} />
          <meshStandardMaterial color={PIEL[k % PIEL.length]} roughness={0.7} />
        </mesh>
        <mesh position={[0, 1.15, -0.02]} scale={[1.06, 0.72, 1.06]}>
          <sphereGeometry args={[0.15, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color={PELO[(k * 3) % PELO.length]} roughness={0.9} />
        </mesh>
        {[-1, 1].map((s) => (
          <mesh key={'p' + s} position={[s * 0.08, 0.4, 0]} rotation={[s * piernas, 0, 0]}>
            <boxGeometry args={[0.09, 0.4, 0.1]} />
            <meshStandardMaterial color="#26262c" />
          </mesh>
        ))}
        {[-1, 1].map((s) => (
          <group key={'b' + s} position={[s * 0.215, 0.86, 0]} rotation={[s === 1 && celu > 0 ? -1.25 * celu : -s * piernas * 0.8, 0, s * 0.08]}>
            <mesh position={[0, -0.17, 0]} castShadow>
              <capsuleGeometry args={[0.05, 0.24, 3, 8]} />
              <meshStandardMaterial color={ropa} roughness={0.8} />
            </mesh>
            {s === 1 && celu > 0 && (
              <mesh position={[0, -0.36, 0.03]} rotation={[0.3, 0, 0]} scale={celu}>
                <boxGeometry args={[0.1, 0.17, 0.014]} />
                <meshStandardMaterial color="#121214" roughness={0.3} />
              </mesh>
            )}
          </group>
        ))}
      </group>
      {estrellas > 0 && <EstrellasCabeza escala={estrellas} apagadas={apagadas} frame={frame} />}
    </group>
  );
};

const formaEstrella = (() => {
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? 0.042 : 0.1;
    const a = Math.PI / 2 + (i * Math.PI) / 5;
    if (i === 0) s.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    else s.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  s.closePath();
  return s;
})();
const GEO_ESTRELLA = new THREE.ShapeGeometry(formaEstrella);
const GRIS = new THREE.Color('#55555b');
const ORO = new THREE.Color(COLOR.dorado);

// cinco estrellas arriba de la cabeza: aparecen al salir contentos; después se ponen grises y caen al piso, una por una
const EstrellasCabeza: React.FC<{escala: number; apagadas: number; frame: number}> = ({escala, apagadas, frame}) => {
  const q = mirada(frame);
  const gris = Math.min(1, apagadas / 0.3);
  const cae = Math.max(0, (apagadas - 0.25) / 0.75);
  return (
    <group position={[0, 1.62, 0]} quaternion={q} scale={1.5 * escala}>
      {[-2, -1, 0, 1, 2].map((i) => {
        const propia = Math.min(1, Math.max(0, cae * 1.6 - (i + 2) * 0.12));
        const color = ORO.clone().lerp(GRIS, gris);
        return (
          <mesh
            key={i}
            geometry={GEO_ESTRELLA}
            position={[i * 0.22 + i * propia * 0.08, Math.sin(frame * 0.25 + i) * 0.02 * (1 - gris) - propia * propia * 1.1, 0]}
            rotation={[0, 0, propia * (i % 2 ? 2.4 : -2.0)]}
            scale={1 - propia * 0.35}
          >
            <meshBasicMaterial color={color} toneMapped={false} transparent opacity={1 - propia * 0.9} />
          </mesh>
        );
      })}
    </group>
  );
};

// El globito de Google arriba de la cabeza (va adelante de todo: metido en la escena, el toldo del café lo cortaba): escribe "café cerca", tiembla y se tacha (le dio fiaca)
const BUSCA = 'café cerca de mí';
const Globito: React.FC<{frame: number; desde: number; fiaca: number}> = ({frame, desde, fiaca}) => {
  const {fps} = useVideoConfig();
  const lienzo = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 680;
    c.height = 160;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return {c, t};
  }, []);
  const letras = Math.floor(interpolate(frame, [desde + 4, fiaca], [0, BUSCA.length], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const tacha = entre(frame, fiaca + 6, fiaca + 12);
  const g = lienzo.c.getContext('2d')!;
  g.clearRect(0, 0, 680, 160);
  g.fillStyle = tacha > 0 ? '#e6e6e6' : '#ffffff';
  g.beginPath();
  g.roundRect(8, 8, 664, 144, 72);
  g.fill();
  const colores = ['#4285f4', '#ea4335', '#fbbc05', '#4285f4', '#34a853', '#ea4335'];
  g.font = '700 52px Arial, sans-serif';
  g.textBaseline = 'middle';
  let x = 44;
  'Google'.split('').forEach((l, k) => {
    g.fillStyle = tacha > 0 ? '#9a9a9a' : colores[k];
    g.fillText(l, x, 82);
    x += g.measureText(l).width;
  });
  g.fillStyle = tacha > 0 ? '#9a9a9a' : '#3c4043';
  g.font = '500 38px Arial, sans-serif';
  g.fillText(BUSCA.slice(0, letras) + (letras < BUSCA.length && frame % 16 < 8 ? '|' : ''), x + 22, 84);
  if (tacha > 0) {
    g.strokeStyle = COLOR.rojo;
    g.lineWidth = 14;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(40, 30);
    g.lineTo(40 + 600 * tacha, 30 + 100 * tacha);
    g.stroke();
  }
  lienzo.t.needsUpdate = true;
  const aparece = sp(frame, desde, fps, 12, 220);
  const sale = entre(frame, fiaca + 22, fiaca + 30);
  const tiembla = frame >= fiaca && frame < fiaca + 9 ? Math.sin((frame - fiaca) * 2.4) * 0.07 : 0;
  return (
    <group position={[tiembla, 2.25, 0]} quaternion={mirada(frame)} scale={1.6 * aparece * (1 - sale)}>
      <mesh renderOrder={10}>
        <planeGeometry args={[1.99, 0.47]} />
        <meshBasicMaterial map={lienzo.t} toneMapped={false} transparent depthTest={false} depthWrite={false} />
      </mesh>
    </group>
  );
};

const PASEANTES = Array.from({length: 6}, (_, k) => ({
  z: FRENTE + 0.55 + (k % 2) * 0.55,
  x0: -14 + random('px' + k) * 28,
  v: (random('pv' + k) < 0.5 ? -1 : 1) * (0.028 + random('pvv' + k) * 0.02),
}));

// los que salen del café contentos (y se les caen las estrellas en "pero casi nunca dejan la reseña")
const CLIENTES = [
  {f: 120, lado: -1},
  {f: 134, lado: 1},
  {f: 148, lado: -1},
];
// el que saca el celu para buscar el café, le da fiaca y se va ("Y no es que no quieran. Es que les da fiaca...")
const FIACA = {sale: VOZ[2] + 4, para: 30, guarda: PALABRA.fiaca + 18};
// los clientes nuevos que entran en "y más clientes nuevos le van a entrar"
const NUEVOS = [-2.4, 2.6, -1.3, 3.4].map((x, k) => ({f: VOZ[6] + k * 5, x}));

const Gente: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const puerta = {x: 0.85, z: FRENTE - 0.1};
  // el de la fiaca
  const tf = frame - FIACA.sale;
  let fiaca: React.ReactNode = null;
  if (tf >= 0 && frame < T.real) {
    const sale = Math.min(tf, 18) / 18;
    const camina = Math.min(Math.max(0, tf - 18), FIACA.para - 18);
    const sigue = Math.max(0, frame - FIACA.guarda);
    const x = puerta.x - camina * 0.07 - sigue * 0.06;
    const z = puerta.z + sale * 0.95;
    const quieto = tf >= FIACA.para && frame < FIACA.guarda;
    const celu = entre(frame, FIACA.sale + 24, FIACA.sale + 32) * (1 - entre(frame, FIACA.guarda - 8, FIACA.guarda));
    const rumbo = tf < 18 ? 0 : quieto ? 0.25 : -Math.PI / 2;
    fiaca = (
      <group>
        <Persona k={5} x={x} z={z} rumbo={rumbo} paso={frame * 0.42} quieto={quieto} celu={celu} />
        {frame >= FIACA.sale + 32 && frame < FIACA.guarda + 30 && (
          <group position={[x, 0.18, z]}>
            <Globito frame={frame} desde={FIACA.sale + 32} fiaca={PALABRA.fiaca} />
          </group>
        )}
      </group>
    );
  }
  return (
    <>
      {PASEANTES.map((p, k) => {
        let x = p.x0 + p.v * frame;
        x = ((((x + 15) % 30) + 30) % 30) - 15;
        return <Persona key={'p' + k} k={k + 3} x={x} z={p.z} rumbo={p.v > 0 ? Math.PI / 2 : -Math.PI / 2} paso={frame * 0.42 + k} />;
      })}
      {CLIENTES.map((c, k) => {
        const t = frame - c.f;
        if (t < 0 || t > 200) return null;
        const sale = Math.min(t, 18) / 18;
        const camina = Math.max(0, t - 18);
        const x = puerta.x + c.lado * camina * 0.065;
        const z = puerta.z + sale * 0.95;
        const rumbo = t < 18 ? 0 : c.lado > 0 ? Math.PI / 2 : -Math.PI / 2;
        const escala = sp(frame, c.f + 6, fps, 11, 160);
        const apagadas = entre(t, 40, 70);
        return <Persona key={'c' + k} k={k} x={x} z={z} rumbo={rumbo} paso={frame * 0.42 + k * 2} estrellas={escala} apagadas={apagadas} />;
      })}
      {fiaca}
      {NUEVOS.map((n, k) => {
        const t = frame - n.f;
        if (t < 0 || t > 32) return null;
        // de la vereda a la puerta en 30 frames; al llegar, entran (se achican en la puerta)
        const u = Easing.inOut(Easing.quad)(Math.min(1, t / 24));
        const x = n.x + (puerta.x - n.x) * u;
        const z = FRENTE + 1.1 + (puerta.z - (FRENTE + 1.1)) * u;
        const rumbo = Math.atan2(puerta.x - n.x, puerta.z - (FRENTE + 1.1));
        const escala = 1 - entre(t, 24, 30);
        return <Persona key={'n' + k} k={k + 6} x={x} z={z} rumbo={rumbo} paso={frame * 0.42 + k} escala={escala} />;
      })}
    </>
  );
};

const Auto: React.FC = () => {
  const frame = useCurrentFrame();
  const x = -22 + Math.max(0, frame - 150) * 0.22;
  if (x > 40) return null;
  return (
    <group position={[x, 0.2, 7.4]}>
      <mesh position={[0, 0.32, 0]} castShadow>
        <boxGeometry args={[1.9, 0.42, 0.95]} />
        <meshStandardMaterial color="#7d2f2a" roughness={0.5} />
      </mesh>
      <mesh position={[-0.1, 0.68, 0]} castShadow>
        <boxGeometry args={[1.0, 0.32, 0.85]} />
        <meshStandardMaterial color="#1d2433" roughness={0.3} />
      </mesh>
      {[0.3, -0.3].map((zz) => (
        <mesh key={zz} position={[0.96, 0.32, zz]}>
          <boxGeometry args={[0.02, 0.1, 0.18]} />
          <meshBasicMaterial color="#fff3d6" toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
};

// ---------- La placa: el diseño real, 110 x 110 x 3 mm con esquinas de 4,5 mm ----------
// La cara sale de una forma de 0 a 1, así las coordenadas de la textura son las de la forma y el diseño entra justo.
const GEO_PLACA = (() => {
  const r = 4.5 / 110;
  const s = new THREE.Shape();
  s.moveTo(r, 0);
  s.lineTo(1 - r, 0);
  s.quadraticCurveTo(1, 0, 1, r);
  s.lineTo(1, 1 - r);
  s.quadraticCurveTo(1, 1, 1 - r, 1);
  s.lineTo(r, 1);
  s.quadraticCurveTo(0, 1, 0, 1 - r);
  s.lineTo(0, r);
  s.quadraticCurveTo(0, 0, r, 0);
  const prof = 3 / 110;
  const g = new THREE.ExtrudeGeometry(s, {depth: prof, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 3, curveSegments: 10});
  g.translate(-0.5, -0.5, -prof / 2);
  return g;
})();

const Placa: React.FC<{lado: number}> = ({lado}) => {
  const tex = useLoader(THREE.TextureLoader, staticFile('r2/placa-negro.jpg'));
  const mats = useMemo(() => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    const cara = new THREE.MeshStandardMaterial({map: tex, roughness: 0.3, metalness: 0});
    const canto = new THREE.MeshStandardMaterial({color: '#f4f2ec', roughness: 0.6});
    return [cara, canto];
  }, [tex]);
  return <mesh geometry={GEO_PLACA} material={mats} scale={lado} castShadow />;
};

// ---------- El pin de Google sobre el café y los pines de la ciudad ----------
const Pin: React.FC<{escala: number}> = ({escala}) => (
  <group scale={escala}>
    <mesh position={[0, 0.62, 0]}>
      <sphereGeometry args={[0.42, 24, 24]} />
      <meshStandardMaterial color={CELESTE} emissive={CELESTE} emissiveIntensity={0.6} roughness={0.35} />
    </mesh>
    <mesh position={[0, 0.2, 0]} rotation={[Math.PI, 0, 0]}>
      <coneGeometry args={[0.3, 0.62, 24]} />
      <meshStandardMaterial color={CELESTE} emissive={CELESTE} emissiveIntensity={0.6} roughness={0.35} />
    </mesh>
    <mesh position={[0, 0.64, 0.4]}>
      <sphereGeometry args={[0.14, 16, 16]} />
      <meshBasicMaterial color="#fff6e2" toneMapped={false} />
    </mesh>
  </group>
);

const PinCafe: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < T.pin || frame > T.caja) return null;
  const e = sp(frame, T.pin, fps, 9, 150);
  const flota = Math.sin((frame - T.pin) * 0.12) * 0.08;
  const q = mirada(frame);
  // estrellitas que suben desde la puerta hasta el pin: las reseñas que llegan
  const subidas = [0, 1, 2, 3, 4, 5].map((i) => {
    const t = frame - (T.pin + 6 + i * 7);
    if (t < 0 || t > 24) return null;
    const u = Easing.inOut(Easing.quad)(t / 24);
    return (
      <mesh key={i} geometry={GEO_ESTRELLA} quaternion={q} position={[0.85 - u * 0.85 + Math.sin(i) * 0.3 * (1 - u), 1.2 + u * 4.2, FRENTE + 0.4 - u * 1.2]} scale={2.2 * (1 - u * 0.4)}>
        <meshBasicMaterial color={COLOR.dorado} toneMapped={false} />
      </mesh>
    );
  });
  return (
    <>
      <group position={[0, 5.0 + flota, 2.4]}>
        <Pin escala={1.1 * e} />
      </group>
      {subidas}
    </>
  );
};

// 50 pines, como dice Pedro (no son direcciones de nadie): uno arriba de cada edificio que se ve desde la cámara
const PINES = (() => {
  const out: {x: number; z: number; h: number}[] = [];
  // en la zona que ve la cámara entran solo 38: se abre a los costados para que sean 50 (el contador tiene que llegar)
  const lista = EDIFICIOS.filter((e) => Math.abs(e.x) <= 31 && e.z >= -34 && e.z <= 26 && !(Math.abs(e.x) < 6 && Math.abs(e.z) < 6));
  const orden = lista.map((e, k) => ({e, r: random('pin' + k)})).sort((a, b) => a.r - b.r);
  for (const {e} of orden) if (out.length < 50) out.push({x: e.x, z: e.z, h: e.h});
  return out;
})();
// cuándo aparece cada pin: arrancan de a uno y se aceleran hasta "locales"
const aparecePin = (k: number) => Math.round(T.pines + (FIN_PINES - T.pines) * Math.pow(k / (PINES.length - 1), 0.75));

const PinesCiudad: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < T.pines || frame > T.caja + 10) return null;
  return (
    <>
      {PINES.map((p, k) => {
        const desde = aparecePin(k);
        if (frame < desde) return null;
        const e = sp(frame, desde, fps, 8, 180);
        return (
          <group key={k} position={[p.x, p.h + 0.3 + Math.sin((frame + k * 7) * 0.1) * 0.15, p.z]}>
            <Pin escala={2.6 * e * (1 - entre(frame, T.caja - 2, T.caja + 8)) + 0.0001} />
          </group>
        );
      })}
    </>
  );
};

// miles de luces doradas: todos los negocios de la ciudad
const LUCES = Array.from({length: 900}, (_, k) => {
  const i = Math.floor(random('li' + k) * (2 * N + 1)) - N;
  const j = Math.floor(random('lj' + k) * (2 * N + 1)) - N;
  const lado = Math.floor(random('ll' + k) * 4);
  const u = (random('lu' + k) - 0.5) * 9;
  const borde = 4.85;
  const [dx, dz] = lado === 0 ? [u, borde] : lado === 1 ? [u, -borde] : lado === 2 ? [borde, u] : [-borde, u];
  return {x: i * PASO + dx, z: j * PASO + dz, d: random('ld' + k) * 30};
});

const Luces: React.FC = () => {
  const frame = useCurrentFrame();
  const ref = useRef<THREE.InstancedMesh>(null);
  const t = frame - T.miles;
  useLayoutEffect(() => {
    if (!ref.current) return;
    const m = new THREE.Object3D();
    LUCES.forEach((l, k) => {
      const u = Math.max(0, Math.min(1, (t - l.d) / 8));
      // se apagan cuando arranca la caja: atrás del celular y del cierre quedaban como manchas
      const s = u === 0 ? 0.0001 : Easing.out(Easing.back(2))(u) * (1 - entre(frame, T.caja - 2, T.caja + 8)) + 0.0001;
      m.position.set(l.x, 0.5, l.z);
      m.scale.setScalar(s);
      m.updateMatrix();
      ref.current!.setMatrixAt(k, m.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  }, [t]);
  if (t < 0 || frame > T.caja + 10) return null;
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, LUCES.length]}>
      <sphereGeometry args={[0.6, 10, 10]} />
      <meshBasicMaterial color="#9cc3ff" toneMapped={false} />
    </instancedMesh>
  );
};

// ---------- Lo 2D: textos grandes (los de siempre: mayúsculas, borde negro, la clave en dorado) ----------
const borde = (px: number): React.CSSProperties => ({
  WebkitTextStroke: `${px}px ${COLOR.negro}`,
  paintOrder: 'stroke fill',
  textShadow: '0 8px 22px rgba(0,0,0,0.55)',
});
const letra = (tam: number, oro = false): React.CSSProperties => ({
  fontFamily: FUENTE, fontWeight: 800, fontSize: tam, lineHeight: 1.04, letterSpacing: '-0.01em',
  textTransform: 'uppercase', color: oro ? CELESTE : '#FFFFFF', ...borde(Math.round(tam * 0.14)),
});
const Renglon: React.FC<{tam?: number; oro?: boolean; children: React.ReactNode}> = ({tam = 84, oro, children}) => (
  <div style={letra(tam, oro)}>{children}</div>
);

const Estrellitas: React.FC<{n: number}> = ({n}) => (
  <span style={{color: '#fbbc04', letterSpacing: 2}}>
    {'★★★★★'.slice(0, n)}
    <span style={{color: '#dadce0'}}>{'★★★★★'.slice(n)}</span>
  </span>
);

// la lista de Google: "Tu café" pasa del tercer puesto al primero (como se ve en Google, sin números)
const Lista: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const desde = T.pin + 6;
  const hasta = VOZ[6] - 4;
  if (frame < desde || frame > hasta) return null;
  const entra = sp(frame, desde, fps, 14, 160);
  const sale = interpolate(frame, [hasta - 8, hasta], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const sube = interpolate(frame, [desde + 14, desde + 36], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const alto = 128;
  const filas = [
    {nombre: 'Café de la esquina', estrellas: 4, puesto: 0 + sube},
    {nombre: 'Café de enfrente', estrellas: 4, puesto: 1 + sube},
    {nombre: 'Tu café', estrellas: 5, puesto: 2 - sube * 2, tuyo: true},
  ];
  return (
    <div style={{position: 'absolute', top: 1160, left: 150, right: 150, opacity: Math.min(entra, sale), transform: `translateY(${(1 - entra) * 50}px)`}}>
      <div style={{...letra(34), textAlign: 'center', marginBottom: 22}}>
        Buscan en Google <span style={{color: CELESTE}}>"café"</span>
      </div>
      <div style={{position: 'relative', height: alto * 3}}>
        {filas.map((f) => (
          <div
            key={f.nombre}
            style={{
              position: 'absolute', left: 0, right: 0, top: f.puesto * alto, height: alto - 18, borderRadius: 26,
              background: f.tuyo ? '#E8F0FE' : 'rgba(255,255,255,.94)', display: 'flex', alignItems: 'center', gap: 22, padding: '0 28px',
              boxShadow: f.tuyo ? `0 0 0 4px ${CELESTE}, 0 18px 40px rgba(0,0,0,.45)` : '0 12px 30px rgba(0,0,0,.35)',
              zIndex: f.tuyo ? 2 : 1, fontFamily: FUENTE,
            }}
          >
            <div style={{width: 58, height: 58, borderRadius: 29, background: f.tuyo ? CELESTE : '#e8eaed', color: f.tuyo ? COLOR.negro : '#5f6368', fontWeight: 800, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              {Math.round(f.puesto) + 1}
            </div>
            <div>
              <div style={{fontWeight: 800, fontSize: 38, color: '#202124', letterSpacing: -0.5}}>{f.nombre}</div>
              <div style={{fontSize: 30}}>
                <Estrellitas n={f.estrellas} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Contador: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const desde = aparecePin(0);
  const hasta = T.miles;
  if (frame < desde || frame > hasta) return null;
  const n = PINES.filter((_, k) => aparecePin(k) <= frame).length;
  const golpe = sp(frame, aparecePin(n - 1), fps, 10, 300);
  const sale = interpolate(frame, [hasta - 6, hasta], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', top: 430, left: 0, right: 0, textAlign: 'center', opacity: sale}}>
      <div style={{...letra(230, true), lineHeight: 1, transform: `scale(${0.9 + golpe * 0.1})`}}>{n}</div>
    </div>
  );
};

const s = (f: number) => f / FPS;
// cuándo termina cada nota: los sonidos de los cambios de escena van en el respiro, nunca encima de una palabra
const finNota = (n: number) => VOZ[n] + Math.ceil(LARGO[n] * FPS);

// ---------- El cierre ----------
const PlacaGirando: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const e = sp(frame, T.cierre + 4, fps, 13, 120);
  return (
    <group position={[0, Math.sin(frame * 0.06) * 0.05, 0]} rotation={[-0.08, Math.sin((frame - T.cierre) * 0.045) * 0.45, 0]} scale={e}>
      <Placa lado={2.2} />
    </group>
  );
};

const Cierre: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width} = useVideoConfig();
  if (frame < T.cierre) return null;
  const fondo = interpolate(frame, [T.cierre, T.cierre + 14], [0, 0.82], {extrapolateRight: 'clamp'});
  const titulo = sp(frame, VOZ[11], fps, 14, 170);
  const comenta = sp(frame, PALABRA.comenta, fps, 12, 170);
  const globo = sp(frame, PALABRA.revendo - 3, fps, 10, 200);
  const paso = sp(frame, PALABRA.paso, fps, 12, 170);
  // REVENDO se escribe letra por letra, como un comentario; las que faltan ocupan su lugar (nada se corre)
  const letras = Math.max(0, Math.min(7, Math.floor((frame - PALABRA.revendo + 3) / 1.5)));
  return (
    <>
      <AbsoluteFill style={{backgroundColor: `rgba(9,10,14,${fondo})`}} />
      <AbsoluteFill style={{top: 650, height: 640}}>
        <ThreeCanvas width={width} height={640} camera={{fov: 30, position: [0, 0, 6.2]}}>
          <ambientLight intensity={0.9} />
          <directionalLight position={[2, 3, 4]} intensity={1.6} />
          <directionalLight position={[-3, 1, 2]} intensity={0.6} color="#ffd9a0" />
          <PlacaGirando />
        </ThreeCanvas>
      </AbsoluteFill>
      <div style={{position: 'absolute', top: 360, left: 60, right: 60, textAlign: 'center', opacity: titulo, transform: `translateY(${(1 - titulo) * 40}px) scale(${0.92 + titulo * 0.08})`}}>
        <Renglon>¿Qué esperás</Renglon>
        <Renglon>para arrancar</Renglon>
        <Renglon oro>a revender?</Renglon>
      </div>
      <div style={{position: 'absolute', top: 1290, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24}}>
        <div style={{...letra(66), opacity: comenta, transform: `translateY(${(1 - comenta) * 30}px)`}}>Comentá</div>
        <div style={{position: 'relative', opacity: frame < PALABRA.revendo - 3 ? 0 : Math.min(1, globo * 1.6), transform: `scale(${0.55 + globo * 0.45})`, transformOrigin: '10% 100%',
                     background: '#FFFFFF', borderRadius: 28, padding: '10px 26px 12px', boxShadow: '0 12px 34px rgba(0,0,0,.5)'}}>
          <span style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 62, lineHeight: 1.04, letterSpacing: '0.01em', color: '#0E1018'}}>
            {'REVENDO'.slice(0, letras)}
            <span style={{color: 'transparent'}}>{'REVENDO'.slice(letras)}</span>
          </span>
          {/* la colita del globo */}
          <div style={{position: 'absolute', left: 22, bottom: -15, width: 0, height: 0, borderRight: '18px solid transparent', borderTop: '18px solid #FFFFFF'}} />
        </div>
      </div>
      <div style={{position: 'absolute', top: 1420, left: 0, right: 0, textAlign: 'center', opacity: frame < PALABRA.paso ? 0 : paso, transform: `translateY(${(1 - paso) * 30}px)`}}>
        <Renglon tam={42} oro>y te paso precios mayoristas</Renglon>
      </div>
    </>
  );
};

// un destello entre escenas
const Corte: React.FC<{en: number}> = ({en}) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [en - 3, en, en + 6], [0, 0.85, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  if (o <= 0) return null;
  return <AbsoluteFill style={{backgroundColor: `rgba(255,240,214,${o})`}} />;
};

const Toma: React.FC<{src: string; desde: number; hasta: number}> = ({src, desde, hasta}) => (
  <Sequence from={desde} durationInFrames={hasta - desde}>
    <OffthreadVideo src={staticFile(src)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
  </Sequence>
);

// Los efectos van bajitos: la voz manda. Los de cambio de escena, en el respiro entre frases.
const SONIDOS: [number, string, number][] = [
  [finNota(0) + 1, 'whoosh', 0.2],
  ...CLIENTES.map((c): [number, string, number] => [c.f + 8, 'tic', 0.1]),
  [FIACA.sale + 32, 'tic', 0.1],
  [finNota(3) + 1, 'whoosh', 0.18],
  [T.real + 36, 'ding', 0.12], // el toque NFC
  [finNota(4) + 1, 'whoosh', 0.18],
  ...[0, 1, 2, 3, 4, 5].map((i): [number, string, number] => [T.pin + 28 + i * 7, 'tic', 0.08]),
  [T.sube + 6, 'woosh-grave', 0.15],
  ...PINES.filter((_, k) => k % 4 === 0).map((_, k): [number, string, number] => [aparecePin(k * 4), 'tic', 0.07]),
  [finNota(8) + 1, 'whip', 0.18],
  [T.activar + 17, 'mouse-click', 0.15], // toca el negocio
  [T.activar + 23, 'mouse-click', 0.15], // toca Activar
  [finNota(10) + 1, 'whoosh', 0.18],
  [PALABRA.revendo - 3, 'tic', 0.12], // aparece el globo del comentario
];

export const R2AntonioReel: React.FC = () => {
  cargarFuente();
  const {width, height} = useVideoConfig();
  return (
    <AbsoluteFill style={{backgroundColor: '#0b0f1a'}}>
      <ThreeCanvas width={width} height={height} shadows camera={{fov: 36, near: 0.05, far: 400, position: [26, 92, 72]}}>
        <color attach="background" args={['#0b0f1a']} />
        <fog attach="fog" args={['#0d1322', 70, 200]} />
        <hemisphereLight args={['#6273a6', '#1a1410', 0.75]} />
        <directionalLight
          position={[-30, 38, 26]} color="#ffb27a" intensity={1.5} castShadow
          shadow-mapSize-width={2048} shadow-mapSize-height={2048}
          shadow-camera-left={-34} shadow-camera-right={34} shadow-camera-top={34} shadow-camera-bottom={-34}
          shadow-camera-far={140} shadow-bias={-0.0004}
        />
        <Camara />
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[260, 260]} />
          <meshStandardMaterial color="#12141b" roughness={1} />
        </mesh>
        <Ciudad />
        <Plaza />
        <Locales />
        <Gente />
        <Auto />
        <PinCafe />
        <PinesCiudad />
        <Luces />
      </ThreeCanvas>

      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0) 45%, rgba(0,0,0,.5) 100%)'}} />
      <AbsoluteFill style={{background: 'linear-gradient(rgba(5,7,12,.5), rgba(5,7,12,0) 34%)'}} />

      {/* las tomas reales: el toque en American Cotton, el QR, y la caja con las placas */}
      <Toma src="r2/nfc.mp4" desde={T.real} hasta={T.qr} />
      <Toma src="r2/qr.mp4" desde={T.qr} hasta={T.afuera} />
      <Toma src="r2/caja.mp4" desde={T.caja} hasta={T.activar} />
      <Celular desde={T.activar} panel={T.panel} hasta={T.cierre} cuantas={PALABRA.cuantas} cada={PALABRA.cada} color={CELESTE} />

      <Corte en={T.real} />
      <Corte en={T.afuera} />
      <Corte en={T.caja} />
      <Corte en={T.cierre} />

      <Lista />
      <Contador />
      <Cierre />
      <Subtitulos
        palabras={PALABRAS}
        doradas={DORADAS}
        color={CELESTE}
        y={1420}
        alturas={[
          {desde: s(T.afuera), hasta: s(VOZ[6]), y: 620}, // arriba de la lista de Google
          {desde: s(T.activar), hasta: s(T.cierre), y: SUBS_CELULAR}, // debajo del celular
        ]}
      />

      {/* la voz de Pedro */}
      {VOZ.slice(0, ULTIMA + 1).map((f, k) => (
        <Sequence key={'v' + k} from={f}>
          <Audio src={staticFile(k === ULTIMA ? 'r2/antonio-reel/voz-13.wav' : `r2/antonio/voz-${k + 1}.wav`)} volume={1} />
        </Sequence>
      ))}
      {SONIDOS.map(([f, sfx, vol], k) => (
        <Sequence key={'s' + k} from={f}>
          <Audio src={staticFile(`sfx/${sfx}.wav`)} volume={vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
