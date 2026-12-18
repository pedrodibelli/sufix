// #56 · "Los 3 cuadrados del QR" (25/10/2026). Curiosidad para cualquiera, como las heladerías y la SUBE (#54):
// para qué sirven los tres cuadrados de un QR, que se le puede arrancar un pedazo y sigue andando, y quién lo
// inventó. Al final sus placas y "comentá QR", que lo contesta el #53 (los dos tipos de QR).
// Datos (verificables): los tres cuadrados son los patrones de posición (dónde está y cómo está girado); el chico,
// el de alineación (corrige la perspectiva); la corrección de errores Reed-Solomon recupera hasta ~30 % (nivel H;
// las placas de Coloz usan el M, 15 %: el guion habla del QR en general); lo inventó Denso Wave (grupo Toyota) en
// 1994 para seguir piezas de autos, y no cobra por la patente.
//   1. El QR se arma con el título; los tres cuadrados laten con su número.
//   2. El visor de la cámara y el triángulo entre los cuadrados; el QR gira.
//   3. Torcido y dado vuelta: lo lee igual.
//   4. El cuadradito chico; el QR de costado se endereza.
//   5. Se le arranca un pedazo y funciona.
//   6. Se reconstruye; hasta 30 %.
//   7. El logo en el medio (el CZ de Coloz).
//   8. 1994: la fábrica, cajas con QR en una cinta.
//   9. No cobra: QR por todos lados.
//  10. Su placa y la toma real del escaneo; "COMENTÁ QR".
// Voz: genérica hasta que Pedro grabe la suya (`node voz.mjs 56`).
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import subs from '../../../public/subs/56.json';
import {Etiqueta, FPS, Fondo, TituloGancho, camino, frena, pulso, rampa, resorte, suave} from '../../coloz/escena';
import {GuiaTikTok} from '../../coloz/GuiaTikTok';
import {lector} from '../../coloz/guion';
import {COLOR, FUENTE, cargarFuente} from '../../coloz/marca';
import {Sonidos} from '../../coloz/Sonidos';
import {Subtitulos, type Palabra} from '../../coloz/Subtitulos';
import type {Sonido} from '../../coloz/tipos';

cargarFuente();

const PALABRAS = subs as Palabra[];
const {dice, termina} = lector(PALABRAS, '56');

const T = {
  tres: dice('tres'),
  qr1: dice('qr', 1),
  le: dice('le', 1) - 0.06, // "Le dicen a tu cámara…"
  camara: dice('cámara'),
  donde: dice('dónde'),
  girado: dice('girado'),
  por1: dice('por', 1) - 0.06, // "Por eso lo podés escanear…"
  torcido: dice('torcido'),
  vuelta: dice('vuelta'),
  y1: dice('y', 2) - 0.06, // "Y el cuadradito más chico…"
  cuadradito: dice('cuadradito'),
  corrige: dice('corrige'),
  costado: dice('costado'),
  pero: dice('pero') - 0.06,
  esto: dice('esto'),
  arrancar: dice('arrancar'),
  pedazo: dice('pedazo'),
  sigue: dice('sigue'),
  el2: dice('el', 3) - 0.06, // "El QR guarda información…"
  respaldo: dice('respaldo'),
  reconstruir: dice('reconstruir'),
  falta: dice('falta'),
  romper: dice('romper'),
  treinta: dice('30%'),
  porEso2: dice('por', 2) - 0.06, // "Por eso existen los QR con un logo…"
  logo: dice('logo'),
  medio: dice('medio'),
  invento: dice('inventó') - 0.1,
  anio: dice('1994'),
  toyota: dice('toyota'),
  piezas: dice('piezas'),
  decidio: dice('decidió') - 0.08,
  cobrar: dice('cobrar'),
  todos: dice('todos'),
  yo: dice('yo') - 0.06,
  placas: dice('placas'),
  chip1: dice('chip', 1),
  si: dice('si', 2) - 0.06, // "Si el celu no lee el chip…"
  escanea: dice('escanea'),
  comenta: dice('comentá'),
  qrFin: dice('qr', 5),
  link: dice('link'),
  fin: termina('reimprimirlo'),
};
const DURA_TOMA = 6.1; // 47-qr.mp4: escanea el QR de la placa y se abre la reseña
export const DURACION_56 = Math.round(Math.max(T.fin + 1.3, T.si + DURA_TOMA) * FPS) / FPS;

const LETRA: React.CSSProperties = {fontFamily: FUENTE, fontWeight: 800, letterSpacing: '-0.01em', whiteSpace: 'nowrap'};
const contorno = (px: number): React.CSSProperties => ({WebkitTextStroke: `${px}px ${COLOR.negro}`, paintOrder: 'stroke fill', textShadow: '0 10px 26px rgba(0,0,0,0.6)'});
const ORO = COLOR.dorado;

// ---------------------------------------------------------------------------------------------------------------
// El QR: 25 × 25 con los tres cuadrados, el chico y las líneas punteadas; el resto al azar (siempre igual). Es un
// dibujo: no lleva a ningún lado.
const azar = (semilla: number) => {
  let a = semilla >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let x = Math.imul(a ^ (a >>> 15), 1 | a);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
};
const N = 25;
type Mod = {c: number; r: number; fijo: boolean; ojo: number; chico: boolean; roto: boolean; logo: boolean; a: number; b: number; d: number};
const armar = (semilla: number): Mod[] => {
  const rnd = azar(semilla);
  const m: boolean[][] = Array.from({length: N}, () => Array(N).fill(false));
  const fijo: number[][] = Array.from({length: N}, () => Array(N).fill(0)); // 0 nada, 1-3 cuadrado, 4 chico, 5 líneas
  const ojo = (c0: number, r0: number, k: number) => {
    for (let r = -1; r <= 7; r++)
      for (let c = -1; c <= 7; c++) {
        const cc = c0 + c;
        const rr = r0 + r;
        if (cc < 0 || rr < 0 || cc >= N || rr >= N) continue;
        fijo[rr][cc] = k;
        const dentro = r >= 0 && r <= 6 && c >= 0 && c <= 6;
        m[rr][cc] = dentro && (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
      }
  };
  ojo(0, 0, 1);
  ojo(N - 7, 0, 2);
  ojo(0, N - 7, 3);
  for (let r = -2; r <= 2; r++)
    for (let c = -2; c <= 2; c++) {
      fijo[18 + r][18 + c] = 4;
      m[18 + r][18 + c] = Math.max(Math.abs(r), Math.abs(c)) !== 1;
    }
  for (let k = 8; k < N - 8; k++) {
    if (!fijo[6][k]) [fijo[6][k], m[6][k]] = [5, k % 2 === 0];
    if (!fijo[k][6]) [fijo[k][6], m[k][6]] = [5, k % 2 === 0];
  }
  const lista: Mod[] = [];
  for (let r = 0; r < N; r++)
    for (let c = 0; c < N; c++) {
      if (!fijo[r][c]) m[r][c] = rnd() < 0.5;
      const a = rnd();
      const b = rnd();
      const d = rnd();
      if (!m[r][c]) continue;
      // el pedazo que se arranca: abajo a la derecha, con el borde serruchado; no toca los cuadrados ni el chico
      const borde = (c - 12) + (r - 12) + Math.floor(a * 3);
      const roto = c >= 12 && r >= 12 && borde > 4 && fijo[r][c] !== 4;
      const logo = Math.abs(c - 12) <= 3 && Math.abs(r - 12) <= 3;
      lista.push({c, r, fijo: fijo[r][c] > 0, ojo: fijo[r][c], chico: fijo[r][c] === 4, roto, logo, a, b, d});
    }
  return lista;
};
const MODS = armar(56);

// Dónde está el QR y cómo está girado en cada momento.
const QX = 490;
const QY = 1000;
const QT = 640;
const pista = (t: number) => {
  const giro = camino(t, [
    [0, 0],
    [T.girado - 0.1, 0],
    [T.girado + 0.35, 90],
    [T.torcido - 0.15, 90],
    [T.torcido + 0.25, 64],
    [T.vuelta - 0.25, 64],
    [T.vuelta + 0.3, 244],
    [T.y1, 244],
    [T.y1 + 0.45, 360],
  ]);
  const costado = camino(t, [
    [0, 0],
    [T.corrige - 0.1, 0],
    [T.corrige + 0.35, 52],
    [T.costado, 52],
    [T.costado + 0.4, 0],
  ]);
  return {giro, costado};
};

const QRGrande: React.FC<{t: number}> = ({t}) => {
  const sale = rampa(t, T.invento - 0.05, T.invento + 0.3, suave);
  if (sale >= 1) return null;
  const {giro, costado} = pista(t);
  const u = QT / N;
  const late = [1, 2, 3].map((k) => pulso(t, T.tres + 0.08 * (k - 1), 0.7));
  const brilloOjos = rampa(t, T.tres - 0.1, T.tres + 0.2) * (1 - rampa(t, T.y1, T.y1 + 0.3));
  const chico = rampa(t, T.cuadradito - 0.1, T.cuadradito + 0.2) * (1 - rampa(t, T.pero, T.pero + 0.3));
  const arranca = T.arrancar + 0.05;
  const reconstruye = (m: Mod) => rampa(t, T.respaldo + m.d * 1.1, T.respaldo + m.d * 1.1 + 0.25);
  const hueco = rampa(t, T.logo - 0.15, T.logo + 0.1) * (1 - rampa(t, T.invento - 0.2, T.invento));
  const rojo = rampa(t, T.romper - 0.1, T.romper + 0.3) * (1 - rampa(t, T.porEso2 - 0.15, T.porEso2 + 0.1));
  return (
    <div style={{position: 'absolute', left: QX, top: QY, transform: `translate(-50%, -50%) translateY(${sale * -400}px) scale(${1 - sale * 0.6}) perspective(1500px) rotateY(${costado}deg) rotate(${giro}deg)`, opacity: 1 - sale}}>
      <svg width={QT + 80} height={QT + 80} viewBox={`-40 -40 ${QT + 80} ${QT + 80}`} style={{overflow: 'visible', filter: 'drop-shadow(0 30px 60px rgba(0,0,0,0.6))'}}>
        <rect x={-34} y={-34} width={QT + 68} height={QT + 68} rx={28} fill="#F5F1E8" />
        {MODS.map((m, k) => {
          // se arma al principio, de a poco
          const nace = Math.min(0.5, (m.r + m.c) * 0.012 + m.a * 0.1);
          const p = m.fijo ? 1 : rampa(t, nace - 0.02, nace + 0.12);
          if (p <= 0) return null;
          let x = m.c * u;
          let y = m.r * u;
          let rot = 0;
          let op = 1;
          let color = COLOR.negro;
          if (m.ojo >= 1 && m.ojo <= 3 && brilloOjos > 0) color = brilloOjos > 0.5 ? '#B8862E' : COLOR.negro;
          if (m.chico && chico > 0.5) color = '#2E9E5B';
          if (m.roto && t >= arranca) {
            // vuela con gravedad
            const d = t - arranca;
            const r2 = reconstruye(m);
            if (r2 <= 0) {
              const vx = (m.a - 0.25) * 700;
              const vy = -m.b * 600 - 100;
              x += vx * d;
              y += vy * d + 1500 * d * d;
              rot = (m.d - 0.5) * 900 * d;
              op = Math.max(0, 1 - d * 0.7);
            } else {
              color = r2 < 1 ? ORO : COLOR.negro;
              op = r2;
            }
          }
          if (m.logo && hueco > 0) op *= 1 - hueco;
          if (op <= 0.01) return null;
          return <rect key={k} x={x + (1 - p) * u * 0.5} y={y + (1 - p) * u * 0.5} width={u * p + 0.6} height={u * p + 0.6} fill={color} opacity={op} transform={rot ? `rotate(${rot} ${x + u / 2} ${y + u / 2})` : undefined} />;
        })}
        {/* los tres cuadrados: un aro que late y su número */}
        {[
          [3.5, 3.5],
          [21.5, 3.5],
          [3.5, 21.5],
        ].map(([c, r], k) =>
          brilloOjos > 0 ? (
            <g key={k} opacity={brilloOjos}>
              <rect x={(c - 4.3) * u} y={(r - 4.3) * u} width={8.6 * u} height={8.6 * u} rx={18} fill="none" stroke={ORO} strokeWidth={8 + 10 * late[k]} />
            </g>
          ) : null,
        )}
        {chico > 0 ? <rect x={15.3 * u} y={15.3 * u} width={5.4 * u} height={5.4 * u} rx={12} fill="none" stroke={COLOR.verde} strokeWidth={8} opacity={chico} /> : null}
        {/* el triángulo que arma la cámara */}
        {t >= T.donde - 0.1 && t < T.y1 + 0.2 ? (
          <path d={`M ${3.5 * u} ${3.5 * u} L ${21.5 * u} ${3.5 * u} L ${3.5 * u} ${21.5 * u} Z`} fill="rgba(221,168,80,0.22)" stroke={ORO} strokeWidth={9} strokeDasharray="18 12" opacity={rampa(t, T.donde - 0.1, T.donde + 0.2) * (1 - rampa(t, T.y1, T.y1 + 0.2))} />
        ) : null}
        {/* lo dañado: hasta 30 % */}
        {rojo > 0 ? (
          <g opacity={rojo}>
            <path d={`M ${QT * 0.42} ${QT + 34} L ${QT * 0.52} ${QT * 0.62} L ${QT * 0.66} ${QT * 0.55} L ${QT * 0.7} ${QT * 0.36} L ${QT + 34} ${QT * 0.3} L ${QT + 34} ${QT + 34} Z`} fill="rgba(240,86,74,0.45)" stroke={COLOR.rojo} strokeWidth={6} />
          </g>
        ) : null}
      </svg>
      {/* el logo de Coloz en el medio */}
      {hueco > 0 ? (
        <div style={{position: 'absolute', left: 40 + 12.5 * u - 105, top: 40 + 12.5 * u - 105, width: 210, height: 210, borderRadius: 36, background: COLOR.negro, border: `6px solid ${ORO}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${resorte(t, T.logo - 0.1, 10, 220)})`, boxShadow: '0 10px 30px rgba(0,0,0,0.5)'}}>
          <Img src={staticFile('crudos/logo-dorado.png')} style={{width: 170, height: 170, objectFit: 'contain'}} />
        </div>
      ) : null}
      {/* los números de los tres cuadrados */}
      {[
        [3.5, 3.5, 1],
        [21.5, 3.5, 2],
        [3.5, 21.5, 3],
      ].map(([c, r, n], k) => {
        const p = resorte(t, T.tres + 0.08 * k, 11, 240) * (1 - rampa(t, T.le + 0.6, T.le + 0.9));
        if (p <= 0) return null;
        return (
          <div key={k} style={{position: 'absolute', left: 40 + c * u, top: 40 + r * u, transform: `translate(-50%, -50%) rotate(${-giro}deg) scale(${p})`, width: 96, height: 96, borderRadius: 48, background: ORO, color: COLOR.negro, ...LETRA, fontSize: 62, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 26px rgba(0,0,0,0.5)'}}>
            {n}
          </div>
        );
      })}
    </div>
  );
};

// El visor de la cámara: cuatro esquinas y una línea que barre; se pone verde cuando lee.
const Visor: React.FC<{t: number}> = ({t}) => {
  const p = rampa(t, T.camara - 0.25, T.camara + 0.1);
  const sale = rampa(t, T.invento - 0.1, T.invento + 0.1);
  if (p <= 0 || sale >= 1) return null;
  const lee = [T.girado + 0.4, T.torcido + 0.35, T.vuelta + 0.4, T.costado + 0.45, T.sigue + 0.05].some((s) => t >= s && t < s + 0.55);
  const color = lee ? COLOR.verde : '#FFFFFF';
  const L = QT / 2 + 70;
  const s = 1 + 0.06 * (1 - p);
  const barre = ((t * 0.9) % 1) * 2 * L - L;
  return (
    <div style={{position: 'absolute', left: QX, top: QY, transform: `translate(-50%, -50%) scale(${s})`, opacity: p * (1 - sale)}}>
      <svg width={2 * L + 20} height={2 * L + 20} viewBox={`${-L - 10} ${-L - 10} ${2 * L + 20} ${2 * L + 20}`} style={{overflow: 'visible'}}>
        {[
          [-1, -1],
          [1, -1],
          [-1, 1],
          [1, 1],
        ].map(([sx, sy], k) => (
          <path key={k} d={`M ${sx * L} ${sy * (L - 90)} L ${sx * L} ${sy * L} L ${sx * (L - 90)} ${sy * L}`} fill="none" stroke={color} strokeWidth={12} strokeLinecap="round" style={{filter: lee ? `drop-shadow(0 0 16px ${COLOR.verde})` : undefined}} />
        ))}
        {!lee ? <line x1={-L + 30} y1={barre} x2={L - 30} y2={barre} stroke="#8AB4F8" strokeWidth={5} opacity={0.6} style={{filter: 'drop-shadow(0 0 10px #8AB4F8)'}} /> : null}
      </svg>
    </div>
  );
};

// Los avisos de "lo leyó".
const Leido: React.FC<{t: number}> = ({t}) => {
  const lista: [number, string][] = [
    [T.torcido + 0.35, 'LO LEE'],
    [T.vuelta + 0.4, 'LO LEE'],
    [T.sigue + 0.05, 'FUNCIONA'],
  ];
  return (
    <>
      {lista.map(([en, texto], k) => {
        const p = resorte(t, en, 12, 240);
        const fuera = rampa(t, en + 0.75, en + 0.95);
        if (p <= 0 || fuera >= 1) return null;
        return <Etiqueta key={k} y={455} texto={texto} marca="si" p={p} tam={64} opacidad={1 - fuera} />;
      })}
    </>
  );
};

// El 30 %: un aro que se llena y el número que sube.
const Treinta: React.FC<{t: number}> = ({t}) => {
  const p = resorte(t, T.romper - 0.15, 12, 220);
  const fuera = rampa(t, T.porEso2 - 0.15, T.porEso2 + 0.1);
  if (p <= 0 || fuera >= 1) return null;
  const llena = rampa(t, T.romper, T.treinta + 0.25, suave);
  return (
    <div style={{position: 'absolute', left: 490, top: 500, transform: `translate(-50%, -50%) scale(${p})`, opacity: 1 - fuera, display: 'flex', alignItems: 'center', gap: 26}}>
      <svg width={150} height={150} viewBox="-60 -60 120 120">
        <circle r={48} fill="#0E0E0C" stroke="rgba(255,255,255,0.25)" strokeWidth={12} />
        <circle r={48} fill="none" stroke={COLOR.rojo} strokeWidth={12} pathLength={1} strokeDasharray={`${0.3 * llena} 1`} transform="rotate(-90)" strokeLinecap="round" />
      </svg>
      <div style={{...LETRA, ...contorno(14), fontSize: 150, color: COLOR.rojo, fontVariantNumeric: 'tabular-nums'}}>{Math.round(30 * llena)}%</div>
    </div>
  );
};

// 8. 1994: la fábrica.
const QR_MINI = armar(94);
const MiniQR: React.FC<{tam: number; color?: string; fondo?: string}> = ({tam, color = COLOR.negro, fondo = '#F5F1E8'}) => {
  const u = tam / N;
  return (
    <svg width={tam + u * 4} height={tam + u * 4} viewBox={`${-2 * u} ${-2 * u} ${tam + 4 * u} ${tam + 4 * u}`}>
      <rect x={-2 * u} y={-2 * u} width={tam + 4 * u} height={tam + 4 * u} rx={u * 2} fill={fondo} />
      {QR_MINI.map((m, k) => (
        <rect key={k} x={m.c * u} y={m.r * u} width={u + 0.3} height={u + 0.3} fill={color} />
      ))}
    </svg>
  );
};
const Fabrica: React.FC<{t: number}> = ({t}) => {
  const entra = rampa(t, T.invento, T.invento + 0.35, frena);
  const sale = rampa(t, T.decidio - 0.05, T.decidio + 0.25, suave);
  if (entra <= 0 || sale >= 1) return null;
  const anio = Math.round(2026 - 32 * rampa(t, T.anio - 0.15, T.anio + 0.5, frena));
  const pa = resorte(t, T.anio - 0.15, 11, 200);
  const cinta = (t * 230) % 120;
  const cajas = Array.from({length: 6}, (_, k) => {
    const x = ((t - T.invento) * 230 + k * 300) % 1800 - 500;
    return x;
  });
  const fuente = rampa(t, T.toyota - 0.2, T.toyota + 0.2);
  return (
    <AbsoluteFill style={{transform: `translateX(${1100 * (1 - entra) - 1100 * sale}px)`, opacity: 1 - sale * 0.4}}>
      {pa > 0 ? <div style={{position: 'absolute', left: 490, top: 520, transform: `translate(-50%, -50%) scale(${0.6 + 0.4 * pa})`, ...LETRA, ...contorno(16), fontSize: 230, color: ORO, fontVariantNumeric: 'tabular-nums'}}>{anio}</div> : null}
      <div style={{position: 'absolute', left: 490, top: 680, transform: 'translate(-50%, 0)', ...LETRA, ...contorno(8), fontSize: 42, color: '#CFCBC0', opacity: fuente}}>Denso Wave · grupo Toyota</div>
      {/* la cinta */}
      <div style={{position: 'absolute', left: -20, top: 1300, width: 1120, height: 70, borderRadius: 20, background: '#2A2D33', backgroundImage: 'repeating-linear-gradient(90deg, #3A3E46 0 60px, #2A2D33 60px 120px)', backgroundPosition: `${cinta}px 0`, boxShadow: '0 20px 40px rgba(0,0,0,0.5)'}} />
      {cajas.map((x, k) => {
        const escaneada = x > 380 && x < 600;
        return (
          <div key={k} style={{position: 'absolute', left: x, top: 1060, width: 220, height: 240}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: 'linear-gradient(180deg, #C89A5E, #A87A42)', border: '4px solid #8A6232', boxShadow: '0 16px 30px rgba(0,0,0,0.5)'}} />
            <div style={{position: 'absolute', left: 0, right: 0, top: 30, height: 12, background: 'rgba(0,0,0,0.12)'}} />
            <div style={{position: 'absolute', left: 30, top: 70, fontSize: 70}}>⚙️</div>
            <div style={{position: 'absolute', left: 112, top: 80, outline: escaneada ? `5px solid ${COLOR.verde}` : undefined, borderRadius: 6}}>
              <MiniQR tam={80} />
            </div>
          </div>
        );
      })}
      {/* el lector de la fábrica */}
      <div style={{position: 'absolute', left: 430, top: 840, width: 120, height: 90, borderRadius: 16, background: '#1B1D22', border: '4px solid #4A5060'}} />
      <div style={{position: 'absolute', left: 482, top: 930, width: 16, height: 360, background: 'linear-gradient(180deg, rgba(240,86,74,0.9), rgba(240,86,74,0))', filter: 'blur(2px)', opacity: 0.6 + 0.4 * Math.sin(t * 20)}} />
    </AbsoluteFill>
  );
};

// 9. No cobra: QR por todos lados.
const TodosLados: React.FC<{t: number}> = ({t}) => {
  const entra = rampa(t, T.decidio - 0.05, T.decidio + 0.3, frena);
  const sale = rampa(t, T.yo - 0.1, T.yo + 0.2, suave);
  if (entra <= 0 || sale >= 1) return null;
  const moneda = resorte(t, T.cobrar - 0.15, 11, 220);
  const tacha = rampa(t, T.cobrar + 0.05, T.cobrar + 0.3);
  const fueraMoneda = rampa(t, T.todos - 0.4, T.todos - 0.1);
  const cols = 5;
  const filas = 7;
  return (
    <AbsoluteFill style={{opacity: 1 - sale, transform: `scale(${1 + 0.3 * sale})`}}>
      {moneda > 0 && fueraMoneda < 1 ? (
        <div style={{position: 'absolute', left: 490, top: 950, transform: `translate(-50%, -50%) scale(${moneda * (1 - fueraMoneda)}) rotateY(${(1 - moneda) * 180}deg)`}}>
          <svg width={360} height={360} viewBox="-60 -60 120 120" style={{filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.6))'}}>
            <circle r={54} fill={ORO} stroke="#9A6A1C" strokeWidth={5} />
            <circle r={44} fill="none" stroke="#9A6A1C" strokeWidth={2} />
            <text x={0} y={22} textAnchor="middle" fill="#5E3F15" style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 64}}>$</text>
            <path d="M -46 46 L 46 -46" stroke={COLOR.rojo} strokeWidth={11} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - tacha} />
          </svg>
        </div>
      ) : null}
      {Array.from({length: cols * filas}, (_, k) => {
        const c = k % cols;
        const r = Math.floor(k / cols);
        const x = 130 + c * 180;
        const y = 420 + r * 175;
        const dist = Math.hypot(c - 2, r - 3);
        const p = resorte(t, T.todos - 0.35 + dist * 0.07, 11, 220);
        if (p <= 0) return null;
        return (
          <div key={k} style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${p}) rotate(${((k * 37) % 21) - 10}deg)`, filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.5))'}}>
            <MiniQR tam={110} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// 10. Su placa, la toma real y el cierre.
const Placa: React.FC<{t: number}> = ({t}) => {
  const entra = rampa(t, T.yo, T.yo + 0.35, frena);
  if (entra <= 0 || t >= T.si + 0.1) return null;
  const zoom = 1 + 0.06 * rampa(t, T.yo, T.si, (x) => x);
  const qr = rampa(t, T.placas - 0.1, T.placas + 0.2);
  const chip = rampa(t, T.chip1 - 0.15, T.chip1 + 0.15);
  return (
    <AbsoluteFill style={{transform: `translateX(${1100 * (1 - entra)}px)`}}>
      <AbsoluteFill style={{backgroundColor: '#0B0B0A'}} />
      <div style={{position: 'absolute', left: 0, top: 420, width: 1080, height: 1080, transform: `scale(${zoom})`, transformOrigin: '540px 640px'}}>
        <Img src={staticFile('crudos/53-placa.jpg')} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1080}} />
        <svg width={1080} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {/* el QR de la placa (x 600 a 760, y 600 a 770 aprox.) */}
          <rect x={583} y={594} width={140} height={154} rx={14} fill="none" stroke={ORO} strokeWidth={8} opacity={qr} style={{filter: `drop-shadow(0 0 14px ${ORO})`}} />
          <circle cx={414} cy={687} r={72} fill="none" stroke="#8AB4F8" strokeWidth={8} opacity={chip} style={{filter: 'drop-shadow(0 0 14px #8AB4F8)'}} />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

const Toma: React.FC<{t: number}> = ({t}) => {
  if (t < T.si) return null;
  const entra = rampa(t, T.si, T.si + 0.3, frena);
  const cierre = resorte(t, T.comenta - 0.1, 11, 220);
  const qr = resorte(t, T.qrFin - 0.06, 9, 260);
  const linea = resorte(t, T.link - 0.5, 12, 200);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `scale(${1.1 - 0.1 * entra})`, filter: entra < 1 ? `blur(${(1 - entra) * 10}px)` : undefined}}>
        <Sequence from={Math.round(T.si * FPS)} layout="none">
          <OffthreadVideo src={staticFile('crudos/47-qr.mp4')} muted style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, objectFit: 'cover'}} />
        </Sequence>
      </AbsoluteFill>
      {cierre > 0 ? (
        <div style={{position: 'absolute', left: 490, top: 330, transform: 'translate(-50%, 0)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 26, transform: `scale(${0.7 + 0.3 * cierre})`, opacity: Math.min(1, cierre * 2)}}>
            <span style={{...LETRA, ...contorno(14), fontSize: 120, color: '#FFFFFF'}}>COMENTÁ</span>
            <span style={{...LETRA, ...contorno(16), fontSize: 170, color: ORO, transform: `scale(${0.5 + 0.5 * qr})`, display: 'inline-block', opacity: Math.min(1, qr * 2)}}>QR</span>
          </div>
          {linea > 0 ? <div style={{...LETRA, ...contorno(10), fontSize: 54, color: '#FFFFFF', transform: `scale(${0.7 + 0.3 * linea})`, opacity: Math.min(1, linea * 2)}}>y te muestro cómo le cambio el link</div> : null}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------------------------------------------
const SONIDOS: Sonido[] = [
  {en: 0.02, sfx: 'whoosh', vol: 0.3}, // el QR se arma
  {en: 0.35, sfx: 'tun', vol: 0.3},
  {en: T.tres - 0.04, sfx: 'mouse-click', vol: 0.4}, // 1
  {en: T.tres + 0.04, sfx: 'mouse-click', vol: 0.4}, // 2
  {en: T.tres + 0.12, sfx: 'mouse-click', vol: 0.4}, // 3
  {en: T.camara - 0.2, sfx: 'shutter-modern', vol: 0.3}, // el visor
  {en: T.donde - 0.05, sfx: 'zoom', vol: 0.24}, // el triángulo
  {en: T.girado - 0.12, sfx: 'whoosh', vol: 0.28}, // gira
  {en: T.girado + 0.4, sfx: 'ding', vol: 0.26},
  {en: T.torcido - 0.12, sfx: 'whoosh', vol: 0.26},
  {en: T.torcido + 0.35, sfx: 'ding', vol: 0.26},
  {en: T.vuelta - 0.25, sfx: 'whip', vol: 0.3},
  {en: T.vuelta + 0.4, sfx: 'ding', vol: 0.28},
  {en: T.cuadradito - 0.06, sfx: 'mouse-click', vol: 0.4},
  {en: T.corrige - 0.08, sfx: 'zoom', vol: 0.24},
  {en: T.costado + 0.45, sfx: 'ding', vol: 0.26},
  {en: T.esto - 0.05, sfx: 'vine-boom', vol: 0.26}, // "lo más loco es esto"
  {en: T.arrancar, sfx: 'bone-crack', vol: 0.45}, // se arranca
  {en: T.sigue + 0.05, sfx: 'yippee', vol: 0.22}, // funciona
  {en: T.respaldo - 0.05, sfx: 'transicion', vol: 0.24}, // se reconstruye
  {en: T.falta, sfx: 'ding', vol: 0.26},
  {en: T.romper - 0.1, sfx: 'record-scratch', vol: 0.22},
  {en: T.treinta - 0.04, sfx: 'punch', vol: 0.38},
  {en: T.logo - 0.1, sfx: 'chasquido', vol: 0.34}, // el logo
  {en: T.invento - 0.05, sfx: 'whip', vol: 0.3}, // la fábrica
  {en: T.anio - 0.15, sfx: 'woosh-grave', vol: 0.28},
  {en: T.anio + 0.45, sfx: 'punch', vol: 0.36},
  {en: T.decidio - 0.05, sfx: 'whoosh', vol: 0.26},
  {en: T.cobrar - 0.12, sfx: 'cha-ching', vol: 0.28},
  {en: T.cobrar + 0.1, sfx: 'record-scratch', vol: 0.2},
  {en: T.todos - 0.35, sfx: 'zoom', vol: 0.26}, // los QR por todos lados
  {en: T.yo - 0.06, sfx: 'whip', vol: 0.3}, // su placa
  {en: T.placas - 0.06, sfx: 'ding', vol: 0.26},
  {en: T.chip1 - 0.1, sfx: 'mouse-click', vol: 0.36},
  {en: T.si, sfx: 'chasquido', vol: 0.32}, // la toma
  {en: T.comenta - 0.08, sfx: 'zoom', vol: 0.26},
  {en: T.qrFin - 0.04, sfx: 'punch', vol: 0.42},
];

// Sin subtítulo lo que ya está escrito en grande: el título y el cierre.
const SUBS = PALABRAS.filter((w) => {
  const s = w.startMs / 1000;
  return s >= T.le - 0.05 && s < T.comenta - 0.05;
});

const temblor = (t: number) => {
  const golpes: [number, number][] = [
    [T.arrancar, 22],
    [T.treinta, 10],
    [T.anio + 0.45, 12],
    [T.qrFin, 12],
  ];
  let x = 0;
  for (const [en, f] of golpes) {
    const d = t - en;
    if (d >= 0 && d < 0.35) x += Math.sin(d * 90) * f * (1 - d / 0.35);
  }
  return x;
};

export const V56: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const sacude = temblor(t);
  return (
    <AbsoluteFill style={{backgroundColor: COLOR.negro}}>
      <AbsoluteFill style={{transform: `translate(${sacude}px, ${sacude * 0.5}px)`}}>
        {t < T.si + 0.3 ? <Fondo t={t} tono={t >= T.invento && t < T.yo ? 'dorado' : 'azul'} /> : null}
        <QRGrande t={t} />
        <Visor t={t} />
        <Leido t={t} />
        <Treinta t={t} />
        <Fabrica t={t} />
        <TodosLados t={t} />
        <Placa t={t} />
        <Toma t={t} />
        {t < T.le + 0.3 ? (
          <TituloGancho
            t={t}
            renglones={[
              {texto: '¿PARA QUÉ SON', tam: 104},
              {texto: 'ESTOS 3 CUADRADOS?', tam: 80, dorado: true},
            ]}
            sale={T.le}
            late={T.tres}
          />
        ) : null}
      </AbsoluteFill>
      <Subtitulos
        palabras={SUBS}
        doradas={['cámara', 'girado', 'torcido', 'vuelta', 'chico', 'costado', 'loco', 'pedazo', 'funcionando', 'respaldo', 'reconstruir', '30%', 'logo', '1994', 'Toyota', 'autos', 'cobrar', 'todos', 'placas', 'chip', 'reseña', 'Google']}
        alturas={[
          {desde: 0, hasta: T.invento, y: 1480},
          {desde: T.invento, hasta: T.decidio, y: 1560},
          {desde: T.decidio, hasta: T.yo, y: 1620},
          {desde: T.yo, hasta: T.si, y: 1470},
          {desde: T.si, hasta: 999, y: 330},
        ]}
      />
      <Audio src={staticFile('crudos/56-voz.wav')} />
      <Sonidos sonidos={SONIDOS} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};
