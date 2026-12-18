// #54 · "Tu SUBE no tiene batería" (25/10/2026; con la voz de Pedro desde el 31/10/2026, 21 notas: crudo-54-voz.mjs).
// Una curiosidad para cualquiera (como las heladerías): cómo funciona el NFC sin batería, explicado con la SUBE, y al
// final su placa, el toque real en American Cotton y el caso real del bodegón.
// Datos (todos verificables): NFC es inducción magnética a 13,56 MHz; la tarjeta no tiene pila, la energía sale del
// campo del lector; alcanza unos pocos centímetros. Bodegón: 553 reseñas el 2/10 y 640 el 30/10 (dio permiso).
// **Centrado (Pedro, 31/10/2026):** todo va alrededor de x 540, no corrido a la izquierda ("TikTok detecta cuando está
// torcido"), y nada de lo que se mueve entra en la franja de los botones: abajo de y 885, entre x 180 y 900.
//   1. "¿Cómo funciona tu SUBE sin batería?": la tarjeta gira; la pila tachada encima.
//   2. Rayos X: el chip ("más chico que el de tu amigo" 🤏) y la antena que se dibuja dando vueltas.
//   3. El lector y el campo magnético (anillos) que se vuelve invisible.
//   4. La antena se carga de energía (el rayo).
//   5. El chip se prende, contesta y se apaga (< 1 s).
//   6. Se acerca al lector (se prende) y se aleja: el campo no llega.
//   7. El celular tiene el mismo lector: NFC.
//   8. Su placa (render) con el chip a la vista.
//   9. La toma real del toque (47-nfc).
//  10. Sin batería, sin app, sin enchufe (47-placa) y para siempre (47-mostrador).
//  11. Las reseñas: el bodegón, 553 → 640 y "+87 EN UN MES".
//  12. Comentá NFC.
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import subs from '../../../public/subs/54.json';
import {Etiqueta, FPS, FichaLocal, Fondo, TituloGancho, camino, frena, pulso, rampa, resorte, suave} from '../../coloz/escena';
import {GuiaTikTok} from '../../coloz/GuiaTikTok';
import {lector} from '../../coloz/guion';
import {COLOR, FUENTE, cargarFuente} from '../../coloz/marca';
import {Sonidos} from '../../coloz/Sonidos';
import {Subtitulos, type Palabra} from '../../coloz/Subtitulos';
import type {Sonido} from '../../coloz/tipos';

cargarFuente();

const PALABRAS = subs as Palabra[];
const {dice, termina} = lector(PALABRAS, '54');

const T = {
  bateria: dice('batería'),
  adentro: dice('adentro'),
  dos: dice('dos'),
  chip1: dice('chip', 1),
  amigo: dice('amigo'),
  antena1: dice('antena', 1),
  tarjeta: dice('tarjeta'),
  cuando: dice('cuando'),
  campo1: dice('campo', 1),
  invisible: dice('invisible'),
  ese: dice('ese', 1),
  genera: dice('genera'),
  electricidad: dice('electricidad'),
  con: dice('con', 1),
  prende: dice('prende'),
  contesta: dice('contesta'),
  apaga: dice('apaga'),
  menos: dice('menos', 1),
  segundo: dice('segundo'),
  porEso: dice('eso', 1) - 0.12, // "Por eso…"
  acercarla: dice('acercarla'),
  alejas: dice('alejás'),
  centimetros: dice('centímetros'),
  llega: dice('llega'),
  celular: dice('celular') - 0.08, // "Tu celular…"
  lector2: dice('lector', 2),
  nfc1: dice('nfc', 1),
  eso2: dice('eso', 2) - 0.1, // "Y eso es lo que uso yo"
  chip3: dice('chip', 3),
  placa: dice('placa'),
  cliente: dice('para', 2) - 0.05, // "para que un cliente…": la toma real
  sin1: dice('sin', 1),
  sin2: dice('sin', 2),
  sin3: dice('sin', 3),
  dura: dice('dura') - 0.14, // "Te dura…"
  siempre: dice('siempre'),
  ya: dice('ya', 2) - 0.08, // "Y ya saben…"
  resenas: dice('reseñas'),
  comenta: dice('comentá'),
  nfc2: dice('nfc', 2),
  info: dice('información'),
  fin: termina('información'),
};
// Las tomas reales, a su velocidad (47-nfc dura 4,66 s, 47-placa 2,3 y 47-mostrador 2,2): [archivo, desde, hasta,
// desde qué segundo de la toma]. Del mostrador va el final: al principio la placa está pegada al borde derecho, debajo
// de los botones de TikTok; después queda al medio.
const TOMAS: [string, number, number, number][] = [
  ['crudos/47-nfc.mp4', T.cliente, T.sin1 - 0.1, 0],
  ['crudos/47-placa.mp4', T.sin1 - 0.1, T.dura, 0],
  ['crudos/47-mostrador.mp4', T.dura, T.ya, 2.18 - (T.ya - T.dura)],
];
const T_CIERRE = T.comenta - 0.1;
export const DURACION_54 = Math.round((T.fin + 1.4) * FPS) / FPS;

// ---------------------------------------------------------------------------------------------------------------
const CX = 540; // el centro del video: todo va centrado
const LETRA: React.CSSProperties = {fontFamily: FUENTE, fontWeight: 800, letterSpacing: '-0.01em', whiteSpace: 'nowrap'};
const contorno = (px: number): React.CSSProperties => ({WebkitTextStroke: `${px}px ${COLOR.negro}`, paintOrder: 'stroke fill', textShadow: '0 10px 26px rgba(0,0,0,0.6)'});
const AZUL = '#8AB4F8';
const COBRE = '#D98C4A';
const ORO = COLOR.dorado;
// Un anillo que se agranda desde el centro se apaga antes de llegar a los botones de TikTok (x 900).
const antesDeLosBotones = (radioX: number) => Math.min(1, Math.max(0, (370 - radioX) / 110));

// La tarjeta: 856 × 540 (85,6 × 54 mm, 10 unidades por mm). El chip va a la derecha, adentro de la antena.
const CW = 856;
const CH = 540;
const CHIP = {x: 733, y: 263, lado: 26};
const VUELTAS = [26, 44, 62, 80];
const ANCHO = 700; // en pantalla: de x 190 a 890, afuera de los botones

// Para acercarse al chip se calcula dónde tiene que estar el centro de la tarjeta para que el chip quede en (540, yChip).
const centroParaChip = (ancho: number, yChip: number) => {
  const u = ancho / CW;
  return [CX - (CHIP.x - CW / 2) * u, yChip - (CHIP.y - CH / 2) * u] as const;
};
const ZOOM1 = 2430;
const [Z1X, Z1Y] = centroParaChip(ZOOM1, 930);
const ZOOM2 = 2280;
const [Z2X, Z2Y] = centroParaChip(ZOOM2, 900);

const pistaTarjeta = (t: number) => {
  const x = camino(t, [
    [0, CX],
    [T.chip1 - 0.1, CX],
    [T.chip1 + 0.35, Z1X],
    [T.antena1 - 0.2, Z1X],
    [T.antena1 + 0.3, CX],
    [T.con - 0.05, CX],
    [T.con + 0.4, Z2X],
    [T.porEso - 0.1, Z2X],
    [T.porEso + 0.35, CX],
  ]);
  const y = camino(t, [
    [0, 1085],
    [T.adentro, 1085],
    [T.adentro + 0.45, 950],
    [T.chip1 - 0.1, 950],
    [T.chip1 + 0.35, Z1Y],
    [T.antena1 - 0.2, Z1Y],
    [T.antena1 + 0.3, 950],
    [T.cuando, 950],
    [T.cuando + 0.5, 900],
    [T.con - 0.05, 900],
    [T.con + 0.4, Z2Y],
    [T.porEso - 0.1, Z2Y],
    [T.porEso + 0.35, 900],
    [T.acercarla, 900],
    [T.acercarla + 0.4, 1040], // "acercarla": casi toca el lector
    [T.alejas, 1040],
    [T.llega + 0.1, 520], // "si la alejás…"
  ]);
  const w = camino(t, [
    [0, ANCHO],
    [T.chip1 - 0.1, ANCHO],
    [T.chip1 + 0.35, ZOOM1],
    [T.antena1 - 0.2, ZOOM1],
    [T.antena1 + 0.3, ANCHO],
    [T.con - 0.05, ANCHO],
    [T.con + 0.4, ZOOM2],
    [T.porEso - 0.1, ZOOM2],
    [T.porEso + 0.35, ANCHO],
    [T.alejas, ANCHO],
    [T.llega + 0.1, 640],
  ]);
  // al final se va de un latigazo a la izquierda (llega el celular)
  const sale = rampa(t, T.celular, T.celular + 0.3, suave);
  return {x: x - 1300 * sale, y, w, sale};
};
// Mientras está quieta al principio, flota un poco.
const flota = (t: number) => Math.sin(t * 2.1) * 12 * (1 - rampa(t, T.adentro, T.adentro + 0.3));

// La energía de la antena y el brillo del chip.
const energia = (t: number) => {
  if (t < T.alejas) return rampa(t, T.genera - 0.1, T.electricidad + 0.2);
  return 1 - rampa(t, T.centimetros - 0.2, T.llega - 0.1);
};
const brilloChip = (t: number) =>
  Math.max(
    rampa(t, T.prende - 0.06, T.prende + 0.12) * (1 - rampa(t, T.apaga, T.apaga + 0.25)),
    0.8 * rampa(t, T.acercarla + 0.25, T.acercarla + 0.45) * (1 - rampa(t, T.alejas + 0.1, T.alejas + 0.35)),
  );

// ---------------------------------------------------------------------------------------------------------------
// Un rectángulo redondeado como camino (para la antena: se dibuja y la energía corre por ella).
const rectRed = (m: number, r: number, w = CW, h = CH) =>
  `M ${m + r} ${m} H ${w - m - r} Q ${w - m} ${m} ${w - m} ${m + r} V ${h - m - r} Q ${w - m} ${h - m} ${w - m - r} ${h - m} H ${m + r} Q ${m} ${h - m} ${m} ${h - m - r} V ${m + r} Q ${m} ${m} ${m + r} ${m} Z`;

const Tarjeta: React.FC<{t: number}> = ({t}) => {
  const {x, y, w, sale} = pistaTarjeta(t);
  if (sale >= 1) return null;
  const h = (w * CH) / CW;
  const giro = 360 * rampa(t, 0.12, 1.45, frena) + Math.sin(t * 1.6) * 7 * (1 - rampa(t, T.adentro, T.adentro + 0.3));
  const rx = rampa(t, T.adentro + 0.05, T.adentro + 0.75, suave); // rayos X: barre de izquierda a derecha
  const dibuja = rampa(t, T.antena1, T.tarjeta + 0.45, suave);
  const en = energia(t);
  const brillo = brilloChip(t);
  const muerta = rampa(t, T.llega - 0.15, T.llega + 0.1);
  const marcaChip = pulso(t, T.chip1 + 0.3, 1.1);
  const corre = -t * 0.35; // la energía que da vueltas
  return (
    <div style={{position: 'absolute', left: x, top: y + flota(t), width: w, height: h, transform: `translate(-50%, -50%) perspective(1800px) rotateY(${giro}deg)`, filter: sale > 0 ? `blur(${sale * 16}px)` : undefined}}>
      <svg width={w} height={h} viewBox={`0 0 ${CW} ${CH}`} style={{overflow: 'visible', filter: rx > 0.2 ? 'drop-shadow(0 0 28px rgba(138,180,248,0.35))' : 'drop-shadow(0 24px 40px rgba(0,0,0,0.55))'}}>
        <defs>
          <linearGradient id="sube54" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#7FD0FA" />
            <stop offset="0.55" stopColor="#3A9BEB" />
            <stop offset="1" stopColor="#1C6FD1" />
          </linearGradient>
          <radialGradient id="brillo54">
            <stop offset="0" stopColor="#FFF4D6" stopOpacity="1" />
            <stop offset="0.35" stopColor={ORO} stopOpacity="0.85" />
            <stop offset="1" stopColor={ORO} stopOpacity="0" />
          </radialGradient>
          <clipPath id="rx54">
            <rect x={0} y={0} width={rx * CW} height={CH} />
          </clipPath>
        </defs>
        {/* la tarjeta común */}
        <rect x={0} y={0} width={CW} height={CH} rx={38} fill="url(#sube54)" />
        <path d={`M 0 ${CH * 0.62} C ${CW * 0.3} ${CH * 0.48}, ${CW * 0.55} ${CH * 0.86}, ${CW} ${CH * 0.66} L ${CW} ${CH} L 0 ${CH} Z`} fill="rgba(255,255,255,0.16)" />
        <path d={`M 0 ${CH * 0.74} C ${CW * 0.35} ${CH * 0.62}, ${CW * 0.6} ${CH * 0.98}, ${CW} ${CH * 0.8} L ${CW} ${CH} L 0 ${CH} Z`} fill="rgba(255,255,255,0.14)" />
        <text x={64} y={150} fill="#FFFFFF" style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 118, letterSpacing: '-0.02em'}}>SUBE</text>
        <rect x={64} y={390} width={300} height={22} rx={11} fill="rgba(255,255,255,0.35)" />
        <rect x={64} y={428} width={200} height={22} rx={11} fill="rgba(255,255,255,0.25)" />
        {/* rayos X: adentro */}
        <g clipPath="url(#rx54)">
          <rect x={0} y={0} width={CW} height={CH} rx={38} fill="#0B1E3A" opacity={0.96} />
          <rect x={4} y={4} width={CW - 8} height={CH - 8} rx={35} fill="none" stroke={AZUL} strokeWidth={6} opacity={0.95} />
          {/* la grilla de los rayos X */}
          {Array.from({length: 9}, (_, k) => (
            <line key={`v${k}`} x1={(k + 1) * (CW / 10)} y1={8} x2={(k + 1) * (CW / 10)} y2={CH - 8} stroke={AZUL} strokeWidth={1.4} opacity={0.2} />
          ))}
          {Array.from({length: 5}, (_, k) => (
            <line key={`h${k}`} x1={8} y1={(k + 1) * (CH / 6)} x2={CW - 8} y2={(k + 1) * (CH / 6)} stroke={AZUL} strokeWidth={1.4} opacity={0.2} />
          ))}
          {/* la antena: se dibuja dando vueltas */}
          {VUELTAS.map((m, k) => (
            <path key={k} d={rectRed(m, 34 - k * 4)} fill="none" stroke={muerta > 0.5 ? '#5B4636' : COBRE} strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - dibuja} opacity={0.95 - muerta * 0.5} />
          ))}
          {/* la energía que corre por la antena */}
          {en > 0.01
            ? VUELTAS.map((m, k) => (
                <path key={`e${k}`} d={rectRed(m, 34 - k * 4)} fill="none" stroke="#FFE29A" strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray="0.025 0.06" strokeDashoffset={corre + k * 0.11} opacity={en * dibuja} style={{filter: `drop-shadow(0 0 10px ${ORO})`}} />
              ))
            : null}
          {/* las dos puntas de la antena van al chip */}
          <path d={`M ${CW - 80} ${CHIP.y - 8} H ${CHIP.x + CHIP.lado / 2}`} stroke={COBRE} strokeWidth={5} opacity={dibuja} />
          <path d={`M ${CW - 26} ${CHIP.y + 8} H ${CHIP.x + CHIP.lado / 2}`} stroke={COBRE} strokeWidth={5} opacity={dibuja * 0.8} />
          {/* el chip */}
          <circle cx={CHIP.x} cy={CHIP.y} r={70} fill="url(#brillo54)" opacity={brillo} />
          <rect x={CHIP.x - CHIP.lado / 2} y={CHIP.y - CHIP.lado / 2} width={CHIP.lado} height={CHIP.lado} rx={3} fill={muerta > 0.5 ? '#3A2222' : brillo > 0.3 ? '#FFF1C9' : '#C9CED8'} stroke={muerta > 0.5 ? COLOR.rojo : ORO} strokeWidth={2.2} />
          <rect x={CHIP.x - 6} y={CHIP.y - 6} width={12} height={12} rx={1.5} fill={brillo > 0.3 ? ORO : '#59606E'} />
          {marcaChip > 0 ? <circle cx={CHIP.x} cy={CHIP.y} r={22 + (1 - marcaChip) * 26} fill="none" stroke={ORO} strokeWidth={3} opacity={marcaChip} /> : null}
          {muerta > 0 ? (
            <g opacity={muerta} transform={`translate(${CHIP.x} ${CHIP.y - 60})`}>
              <circle r={26} fill={COLOR.rojo} />
              <path d="M -10 -10 L 10 10 M 10 -10 L -10 10" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
            </g>
          ) : null}
        </g>
        {/* la línea que barre */}
        {rx > 0 && rx < 1 ? <rect x={rx * CW - 4} y={-10} width={8} height={CH + 20} fill="#DFF0FF" style={{filter: `drop-shadow(0 0 18px ${AZUL})`}} /> : null}
      </svg>
    </div>
  );
};

// La pila tachada del arranque, como un sello sobre la tarjeta.
const PilaTachada: React.FC<{t: number}> = ({t}) => {
  const p = resorte(t, T.bateria - 0.05, 11, 210);
  const tacha = rampa(t, T.bateria + 0.12, T.bateria + 0.35);
  const fuera = rampa(t, T.adentro - 0.1, T.adentro + 0.2);
  if (p <= 0 || fuera >= 1) return null;
  const {y} = pistaTarjeta(t);
  return (
    <div style={{position: 'absolute', left: CX, top: y + flota(t), transform: `translate(-50%, -50%) scale(${p * (1 - fuera)}) rotate(${-12 + 12 * p}deg)`}}>
      <svg width={210} height={210} viewBox="-50 -50 100 100" style={{filter: 'drop-shadow(0 14px 24px rgba(0,0,0,0.6))'}}>
        <circle r={46} fill="#0E0E0C" stroke={COLOR.rojo} strokeWidth={5} />
        <rect x={-24} y={-13} width={44} height={26} rx={5} fill="none" stroke="#fff" strokeWidth={5} />
        <rect x={21} y={-6} width={6} height={12} rx={2} fill="#fff" />
        <rect x={-19} y={-8} width={10} height={16} rx={2} fill={COLOR.rojo} />
        <path d="M -33 33 L 33 -33" stroke={COLOR.rojo} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - tacha} />
      </svg>
    </div>
  );
};

// "Un chip más chico que el de tu amigo": el nombre debajo del chip y la mano 🤏 cuando dice "amigo".
const Chiquito: React.FC<{t: number}> = ({t}) => {
  const nombre = resorte(t, T.chip1 + 0.3, 12, 220);
  const mano = resorte(t, T.amigo - 0.04, 9, 260);
  const fuera = rampa(t, T.antena1 - 0.3, T.antena1);
  if (nombre <= 0 || fuera >= 1) return null;
  const tiembla = Math.sin(t * 38) * 7 * (1 - rampa(t, T.amigo, T.amigo + 0.5));
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - fuera}}>
      <div style={{position: 'absolute', left: CX, top: 1080, transform: `translate(-50%, -50%) scale(${nombre})`, ...LETRA, ...contorno(10), fontSize: 56, color: ORO}}>CHIP</div>
      {mano > 0 ? (
        <div style={{position: 'absolute', left: CX, top: 740, transform: `translate(-50%, -50%) scale(${mano}) rotate(${-16 + 16 * mano + tiembla}deg)`, fontSize: 200, lineHeight: 1, filter: 'drop-shadow(0 14px 24px rgba(0,0,0,0.6))'}}>🤏</div>
      ) : null}
    </div>
  );
};

// El lector (la máquina del colectivo) y el campo magnético.
const LECTOR = {y: 1430, w: 620, h: 270};
const Lector: React.FC<{t: number}> = ({t}) => {
  const entra = resorte(t, T.cuando - 0.05, 14, 160);
  const sale = rampa(t, T.celular, T.celular + 0.3, suave);
  if (entra <= 0 || sale >= 1) return null;
  const y = LECTOR.y + (1 - entra) * 600;
  const luz = brilloChip(t) > 0.3 ? COLOR.verde : '#2E5E3E';
  return (
    <div style={{position: 'absolute', left: CX - 1300 * sale, top: y, transform: 'translate(-50%, -50%)', filter: sale > 0 ? `blur(${sale * 16}px)` : undefined}}>
      <svg width={LECTOR.w} height={LECTOR.h} viewBox={`0 0 ${LECTOR.w} ${LECTOR.h}`}>
        <defs>
          <linearGradient id="lector54" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2B2F38" />
            <stop offset="1" stopColor="#15171C" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={LECTOR.w} height={LECTOR.h} rx={46} fill="url(#lector54)" stroke="#3E4452" strokeWidth={4} />
        <rect x={34} y={34} width={210} height={120} rx={16} fill="#0A1A12" stroke="#22382B" strokeWidth={3} />
        <text x={139} y={108} textAnchor="middle" fill={COLOR.verde} style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 46}}>$ ---</text>
        <circle cx={139} cy={200} r={14} fill={luz} style={{filter: `drop-shadow(0 0 10px ${luz})`}} />
        {/* el símbolo de apoyar */}
        <g transform={`translate(${LECTOR.w - 150} ${LECTOR.h / 2})`} stroke={AZUL} strokeWidth={9} fill="none" strokeLinecap="round">
          <path d="M -40 -46 A 60 60 0 0 1 -40 46" opacity={0.5} />
          <path d="M -10 -70 A 90 90 0 0 1 -10 70" opacity={0.7} />
          <path d="M 20 -94 A 120 120 0 0 1 20 94" />
        </g>
      </svg>
    </div>
  );
};

// Los anillos del campo magnético, desde el lector. Más altos que anchos y se apagan antes de los botones.
const Campo: React.FC<{t: number}> = ({t}) => {
  const prende = rampa(t, T.campo1 - 0.25, T.campo1 + 0.3);
  const sale = rampa(t, T.celular, T.celular + 0.25);
  if (prende <= 0 || sale >= 1) return null;
  const invisible = 1 - 0.75 * Math.sin(Math.PI * rampa(t, T.invisible - 0.05, T.ese - 0.1, (x) => x));
  const alcance = 430 - 100 * rampa(t, T.alejas, T.alejas + 0.5); // al alejarla se ve hasta dónde llega
  const cy = LECTOR.y - 40;
  const n = 7;
  return (
    <AbsoluteFill style={{opacity: prende * (1 - sale) * invisible, mixBlendMode: 'screen'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {Array.from({length: n}, (_, k) => {
          const fase = ((t * 0.75 + k / n) % 1 + 1) % 1;
          const r = 60 + fase * alcance;
          const rx = r * 0.8;
          return <ellipse key={k} cx={CX} cy={cy} rx={rx} ry={r} fill="none" stroke={AZUL} strokeWidth={6 + (1 - fase) * 6} opacity={(1 - fase) * 0.85 * antesDeLosBotones(rx)} />;
        })}
        <line x1={220} y1={cy - 390} x2={860} y2={cy - 390} stroke={COLOR.rojo} strokeWidth={5} strokeDasharray="22 16" opacity={rampa(t, T.centimetros - 0.2, T.centimetros + 0.2)} />
      </svg>
    </AbsoluteFill>
  );
};

// La distancia mientras se aleja: una flecha en el medio, entre la tarjeta y el lector, con los centímetros.
const Distancia: React.FC<{t: number}> = ({t}) => {
  const fuera = rampa(t, T.celular - 0.1, T.celular + 0.1);
  if (t < T.alejas || fuera >= 1) return null;
  const {y, w} = pistaTarjeta(t);
  const abajo = y + (w * CH) / CW / 2 + 16;
  const arriba = LECTOR.y - LECTOR.h / 2 - 16;
  const aire = Math.min(1, Math.max(0, (arriba - abajo - 80) / 120)); // aparece cuando ya hay lugar
  if (aire <= 0) return null;
  const cm = 1 + 5 * rampa(t, T.alejas + 0.1, T.llega, (x) => x);
  const color = cm > 4.2 ? COLOR.rojo : '#FFFFFF';
  return (
    <div style={{position: 'absolute', left: 0, top: 0, opacity: aire * (1 - fuera)}}>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={CX} y1={abajo} x2={CX} y2={arriba} stroke={color} strokeWidth={5} />
        <path d={`M ${CX - 18} ${abajo + 22} L ${CX} ${abajo} L ${CX + 18} ${abajo + 22}`} fill="none" stroke={color} strokeWidth={5} />
        <path d={`M ${CX - 18} ${arriba - 22} L ${CX} ${arriba} L ${CX + 18} ${arriba - 22}`} fill="none" stroke={color} strokeWidth={5} />
      </svg>
      <div style={{position: 'absolute', left: CX, top: abajo + (arriba - abajo) * 0.32, transform: 'translate(-50%, -50%)', ...LETRA, fontSize: 80, color, background: 'rgba(14,14,12,0.92)', border: `5px solid ${color}`, borderRadius: 26, padding: '4px 26px', fontVariantNumeric: 'tabular-nums', boxShadow: '0 14px 34px rgba(0,0,0,0.55)'}}>
        {cm.toFixed(0)} cm
      </div>
    </div>
  );
};

// "Genera electricidad": el rayo.
const Rayo: React.FC<{t: number}> = ({t}) => {
  const p = resorte(t, T.electricidad - 0.08, 10, 230);
  const fuera = rampa(t, T.con - 0.15, T.con + 0.1);
  if (p <= 0 || fuera >= 1) return null;
  const late = 0.5 + 0.5 * Math.sin(t * 9);
  return (
    <div style={{position: 'absolute', left: CX, top: 405, transform: `translate(-50%, -50%) scale(${p})`, opacity: 1 - fuera}}>
      <svg width={160} height={210} viewBox="-60 -80 120 160" style={{overflow: 'visible', filter: `drop-shadow(0 0 ${14 + 16 * late}px ${ORO})`}}>
        <path d="M 14 -76 L -40 8 L -4 8 L -16 76 L 42 -16 L 4 -16 Z" fill={ORO} stroke={COLOR.negro} strokeWidth={5} strokeLinejoin="round" />
      </svg>
    </div>
  );
};

// Lo que pasa en el chip: los datos que salen al contestar y el cronómetro de "menos de un segundo".
const Respuesta: React.FC<{t: number}> = ({t}) => {
  const items: React.ReactNode[] = [];
  // los datos: cuadraditos dorados que bajan del chip hacia el lector
  for (let k = 0; k < 8; k++) {
    const sale = T.contesta + k * 0.06;
    const d = rampa(t, sale, sale + 0.55, (x) => x);
    if (d <= 0 || d >= 1) continue;
    const bit = [1, 0, 1, 1, 0, 1, 0, 1][k];
    items.push(
      <div key={k} style={{position: 'absolute', left: CX + (k % 2 ? 40 : -40) * Math.sin(d * 3), top: 930 + d * 700, transform: 'translate(-50%, -50%)', ...LETRA, ...contorno(8), fontSize: 64, color: ORO, opacity: 1 - d * 0.6}}>
        {bit}
      </div>,
    );
  }
  // el cronómetro
  const p = resorte(t, T.segundo - 0.1, 12, 200);
  const fuera = rampa(t, T.porEso, T.porEso + 0.2);
  if (p > 0 && fuera < 1) {
    const vuelta = rampa(t, T.menos - 0.05, T.segundo + 0.15, suave);
    items.push(
      <div key="reloj" style={{position: 'absolute', left: CX, top: 410, transform: `translate(-50%, -50%) scale(${p})`, opacity: 1 - fuera, display: 'flex', alignItems: 'center', gap: 22}}>
        <svg width={120} height={120} viewBox="-60 -60 120 120">
          <circle r={48} fill="#0E0E0C" stroke="#fff" strokeWidth={7} />
          <circle r={36} fill="none" stroke={COLOR.verde} strokeWidth={14} pathLength={1} strokeDasharray={`${vuelta} 1`} transform="rotate(-90)" />
          <rect x={-8} y={-66} width={16} height={12} rx={3} fill="#fff" />
        </svg>
        <div style={{...LETRA, ...contorno(12), fontSize: 110, color: '#FFFFFF'}}>{'< 1 s'}</div>
      </div>,
    );
  }
  return <>{items}</>;
};

// El celular: entra de costado, los rayos X le muestran la antena NFC y aparece "NFC" grande.
const Celular: React.FC<{t: number}> = ({t}) => {
  const entra = rampa(t, T.celular, T.celular + 0.35, frena);
  const sale = rampa(t, T.eso2, T.eso2 + 0.3, suave);
  if (entra <= 0 || sale >= 1) return null;
  const rx = rampa(t, T.celular + 0.5, T.celular + 1.2, suave);
  const nfc = resorte(t, T.nfc1 - 0.06, 10, 260);
  const late = pulso(t, T.nfc1, 0.5);
  const corre = -t * 0.4;
  const W = 440;
  const H = 900;
  const x = CX + 1300 * (1 - entra) - 1300 * sale;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, filter: entra < 1 || sale > 0 ? `blur(${(1 - entra + sale) * 14}px)` : undefined}}>
      <div style={{position: 'absolute', left: x, top: 1010, transform: `translate(-50%, -50%) rotate(${(1 - entra) * 18}deg) scale(${1 + late * 0.05})`}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{overflow: 'visible', filter: 'drop-shadow(0 30px 50px rgba(0,0,0,0.7))'}}>
          <defs>
            <clipPath id="rxCel54">
              <rect x={0} y={0} width={W} height={rx * H} />
            </clipPath>
          </defs>
          <rect x={0} y={0} width={W} height={H} rx={74} fill="#1A1C22" stroke="#4A5060" strokeWidth={6} />
          <rect x={34} y={34} width={170} height={170} rx={44} fill="#22252D" stroke="#3A3F4A" strokeWidth={4} />
          <circle cx={84} cy={84} r={34} fill="#0B0C10" stroke="#3A3F4A" strokeWidth={4} />
          <circle cx={154} cy={150} r={34} fill="#0B0C10" stroke="#3A3F4A" strokeWidth={4} />
          <g clipPath="url(#rxCel54)">
            <rect x={6} y={6} width={W - 12} height={H - 12} rx={70} fill="#06101F" opacity={0.92} />
            {[0, 1, 2, 3].map((k) => (
              <rect key={k} x={110 + k * 18} y={300 + k * 18} width={W - 220 - k * 36} height={260 - k * 36} rx={36 - k * 6} fill="none" stroke={COBRE} strokeWidth={7} />
            ))}
            {[0, 1, 2, 3].map((k) => (
              <rect key={`e${k}`} x={110 + k * 18} y={300 + k * 18} width={W - 220 - k * 36} height={260 - k * 36} rx={36 - k * 6} fill="none" stroke="#FFE29A" strokeWidth={10} pathLength={1} strokeDasharray="0.03 0.07" strokeDashoffset={corre + k * 0.1} style={{filter: `drop-shadow(0 0 10px ${ORO})`}} opacity={rampa(t, T.lector2 - 0.1, T.lector2 + 0.3)} />
            ))}
            <rect x={150} y={640} width={140} height={200} rx={14} fill="none" stroke={AZUL} strokeWidth={3} opacity={0.35} />
          </g>
          {rx > 0 && rx < 1 ? <rect x={-10} y={rx * H - 4} width={W + 20} height={8} fill="#DFF0FF" style={{filter: `drop-shadow(0 0 18px ${AZUL})`}} /> : null}
        </svg>
      </div>
      {nfc > 0 ? (
        <div style={{position: 'absolute', left: CX, top: 430, transform: `translate(-50%, -50%) scale(${0.6 + 0.4 * nfc})`, opacity: Math.min(1, nfc * 2), ...LETRA, ...contorno(16), fontSize: 230, color: ORO}}>NFC</div>
      ) : null}
    </div>
  );
};

// La placa de Pedro (el render, centrado), con el chip a la vista. El símbolo de NFC está en (432, 686) de la foto.
const CHIP_PLACA = {x: 432, y: 686};
const Placa: React.FC<{t: number}> = ({t}) => {
  const entra = rampa(t, T.eso2, T.eso2 + 0.35, frena);
  if (entra <= 0 || t >= T.cliente + 0.1) return null;
  const zoom = 1 + 0.07 * rampa(t, T.eso2, T.cliente, (x) => x) + 0.05 * pulso(t, T.placa, 0.45);
  const chip = rampa(t, T.chip3 - 0.15, T.chip3 + 0.25);
  const corre = -t * 0.4;
  const ondas = [0, 1, 2].map((k) => ((t * 0.9 + k / 3) % 1 + 1) % 1);
  const origen = `${CHIP_PLACA.x}px ${CHIP_PLACA.y}px`;
  return (
    <AbsoluteFill style={{transform: `translateX(${1300 * (1 - entra)}px)`, filter: entra < 1 ? `blur(${(1 - entra) * 14}px)` : undefined}}>
      <AbsoluteFill style={{backgroundColor: '#0B0B0A'}} />
      <Img src={staticFile('crudos/53-placa.jpg')} style={{position: 'absolute', left: 0, top: 420, width: 1080, height: 1080, transform: `scale(${zoom})`, transformOrigin: origen}} />
      <div style={{position: 'absolute', left: 0, top: 420, width: 1080, height: 1080, transform: `scale(${zoom})`, transformOrigin: origen}}>
        <svg width={1080} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: chip}}>
          {[0, 1, 2].map((k) => (
            <circle key={k} cx={CHIP_PLACA.x} cy={CHIP_PLACA.y} r={82 - k * 14} fill="none" stroke={COBRE} strokeWidth={6} />
          ))}
          {[0, 1, 2].map((k) => (
            <circle key={`e${k}`} cx={CHIP_PLACA.x} cy={CHIP_PLACA.y} r={82 - k * 14} fill="none" stroke="#FFE29A" strokeWidth={9} pathLength={1} strokeDasharray="0.04 0.08" strokeDashoffset={corre + k * 0.13} style={{filter: `drop-shadow(0 0 10px ${ORO})`}} />
          ))}
          {ondas.map((f, k) => (
            <circle key={`o${k}`} cx={CHIP_PLACA.x} cy={CHIP_PLACA.y} r={100 + f * 260} fill="none" stroke={AZUL} strokeWidth={6} opacity={(1 - f) * 0.7} />
          ))}
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// Una toma real, a su velocidad y entera en su tramo.
const Toma: React.FC<{t: number; src: string; desde: number; hasta: number; inicio: number}> = ({t, src, desde, hasta, inicio}) => {
  if (t < desde || t >= hasta) return null;
  const entra = rampa(t, desde, desde + 0.3, frena);
  return (
    <AbsoluteFill style={{transform: `scale(${1.1 - 0.1 * entra})`, filter: entra < 1 ? `blur(${(1 - entra) * 10}px)` : undefined}}>
      <Sequence from={Math.round((desde - inicio) * FPS)} layout="none">
        <OffthreadVideo src={staticFile(src)} muted style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, objectFit: 'cover'}} />
      </Sequence>
    </AbsoluteFill>
  );
};

// Sin batería, sin app, sin enchufe y para siempre: centrados, arriba de la placa.
const Tildes: React.FC<{t: number}> = ({t}) => {
  if (t < T.sin1 - 0.1) return null;
  const vuela = rampa(t, T.ya - 0.12, T.ya + 0.2, suave);
  if (vuela >= 1) return null;
  const lista: [number, React.ReactNode, 'si' | 'nada'][] = [
    [T.sin1, 'SIN BATERÍA', 'si'],
    [T.sin2, 'SIN APP', 'si'],
    [T.sin3 + 0.1, 'SIN ENCHUFE', 'si'],
    [
      T.siempre - 0.1,
      <>
        <span style={{color: ORO, fontSize: "1.35em", lineHeight: 0.8, verticalAlign: "-0.06em"}}>∞</span> PARA SIEMPRE
      </>,
      'nada',
    ],
  ];
  return (
    <AbsoluteFill style={{transform: `translateY(${-500 * vuela}px)`, opacity: 1 - vuela}}>
      {lista.map(([en, texto, marca], k) => (
        <Etiqueta key={k} y={380 + k * 124} texto={texto} marca={marca} p={resorte(t, en - 0.05, 12, 230)} tam={62} />
      ))}
    </AbsoluteFill>
  );
};

// "Lo importante que son las reseñas": el bodegón (caso real, con permiso) y su ficha, de 553 a 640. La ficha va
// arriba del exhibidor (que está en el medio de la foto, y 1020 a 1340) y ancha, porque ahí no hay botones; el "+87",
// abajo, en la madera de la barra.
const Bodegon: React.FC<{t: number}> = ({t}) => {
  if (t < T.ya - 0.01 || t >= T_CIERRE + 0.35) return null;
  const e = rampa(t, T.ya, T.ya + 0.25, frena);
  const z = 1.06 + 0.1 * rampa(t, T.ya, T_CIERRE, (x) => x);
  const llega = T.ya + 1.3; // la cuenta termina acá, así el "+87" se lee más de un segundo
  const cuenta = Math.round(553 + 87 * rampa(t, T.ya + 0.25, llega, suave));
  const ficha = resorte(t, T.ya + 0.1, 12, 200);
  const mas = resorte(t, llega + 0.05, 9, 250);
  const mes = resorte(t, llega + 0.3, 11, 230);
  return (
    <AbsoluteFill style={{transform: `translateX(${700 * (1 - e)}px)`}}>
      <Img src={staticFile('crudos/11-barra.jpg')} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, objectFit: 'cover', transform: `scale(${z})`, transformOrigin: '585px 1180px'}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.3) 44%, rgba(0,0,0,0) 56%, rgba(0,0,0,0.15) 70%, rgba(0,0,0,0.7) 100%)'}} />
      <div style={{position: 'absolute', left: 0, top: 0, transform: `translateY(${(1 - ficha) * -60}px)`, opacity: Math.min(1, ficha * 2)}}>
        <FichaLocal x={70} y={540} ancho={940} sello="CASO REAL" nombre="La Casa del Pueblo" rubro="Bodegón · Ingeniero Maschwitz" puntaje={cuenta >= 640 ? 4.6 : 4.5} resenas={cuenta} enfasisResenas={0.7} colorResenas={ORO} />
      </div>
      {mas > 0 ? <div style={{position: 'absolute', left: CX, top: 1500, transform: `translate(-50%, -50%) scale(${0.4 + 0.6 * mas}) rotate(${-4 * (1 - mas)}deg)`, ...LETRA, ...contorno(20), fontSize: 210, color: ORO}}>+87</div> : null}
      {mes > 0 ? <div style={{position: 'absolute', left: CX, top: 1645, transform: `translate(-50%, -50%) scale(${mes})`, ...LETRA, ...contorno(14), fontSize: 72, color: '#FFFFFF'}}>EN UN MES</div> : null}
    </AbsoluteFill>
  );
};

// El cierre: "COMENTÁ NFC" y "y te mando información".
const Cierre: React.FC<{t: number}> = ({t}) => {
  if (t < T_CIERRE) return null;
  const entra = rampa(t, T_CIERRE, T_CIERRE + 0.3, frena);
  const c = resorte(t, T.comenta - 0.08, 11, 220);
  const n = resorte(t, T.nfc2 - 0.06, 9, 260);
  const a = resorte(t, T.info - 0.35, 12, 200);
  const ondas = [0, 1, 2, 3].map((k) => ((t * 0.8 + k / 4) % 1 + 1) % 1);
  return (
    <AbsoluteFill style={{transform: `translateX(${900 * (1 - entra)}px)`}}>
      <Fondo t={t} tono="dorado" />
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {ondas.map((f, k) => (
          <ellipse key={k} cx={CX} cy={960} rx={150 + f * 210} ry={120 + f * 520} fill="none" stroke={ORO} strokeWidth={6} opacity={(1 - f) * 0.5 * Math.min(1, n * 2)} />
        ))}
      </svg>
      {c > 0 ? <div style={{position: 'absolute', left: CX, top: 720, transform: `translate(-50%, -50%) scale(${0.7 + 0.3 * c})`, opacity: Math.min(1, c * 2), ...LETRA, ...contorno(14), fontSize: 130, color: '#FFFFFF'}}>COMENTÁ</div> : null}
      {n > 0 ? <div style={{position: 'absolute', left: CX, top: 960, transform: `translate(-50%, -50%) scale(${0.5 + 0.5 * n})`, opacity: Math.min(1, n * 2), ...LETRA, ...contorno(18), fontSize: 300, color: ORO}}>NFC</div> : null}
      {a > 0 ? (
        <div style={{position: 'absolute', left: CX, top: 1225, transform: `translate(-50%, -50%) scale(${0.7 + 0.3 * a})`, opacity: Math.min(1, a * 2), ...LETRA, ...contorno(11), fontSize: 66, lineHeight: 1.1, color: '#FFFFFF', textAlign: 'center'}}>
          y te mando
          <br />
          información
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------------------------------------------
const tics = (desde: number, cada: number, n: number, vol = 0.2): Sonido[] => Array.from({length: n}, (_, k) => ({en: desde + k * cada, sfx: 'tic', vol}));
const SONIDOS: Sonido[] = [
  {en: 0.02, sfx: 'whoosh', vol: 0.32}, // la tarjeta gira
  {en: 0.3, sfx: 'tun', vol: 0.3},
  {en: T.bateria - 0.04, sfx: 'punch', vol: 0.34}, // la pila
  {en: T.bateria + 0.14, sfx: 'record-scratch', vol: 0.22}, // tachada
  {en: T.adentro, sfx: 'transicion', vol: 0.3}, // rayos X
  {en: T.dos - 0.04, sfx: 'mouse-click', vol: 0.4},
  {en: T.chip1 - 0.08, sfx: 'zoom', vol: 0.3}, // al chip
  {en: T.chip1 + 0.3, sfx: 'ding', vol: 0.26},
  // "que el (pip) de tu amigo": tapa todo el hueco, como si tapara una mala palabra (Pedro, 1/11: "más fuerte", "que la tape
  // completa"). Whisper pone "de" 0,08 s tarde: el pip termina justo donde arranca la voz.
  {en: termina('el'), dur: dice('de', 1) - 0.09 - termina('el'), sfx: 'pip', vol: 1},
  {en: T.amigo - 0.04, sfx: 'vine-boom', vol: 0.34}, // 🤏
  {en: T.antena1 - 0.15, sfx: 'whoosh', vol: 0.28}, // la antena se dibuja
  ...tics(T.antena1 + 0.1, 0.32, 4, 0.14),
  {en: T.cuando - 0.05, sfx: 'woosh-grave', vol: 0.3}, // entra el lector
  {en: T.campo1 - 0.1, sfx: 'shocking', vol: 0.18}, // el campo
  {en: T.genera - 0.05, sfx: 'whoosh', vol: 0.24}, // la energía
  {en: T.electricidad - 0.04, sfx: 'ding', vol: 0.3}, // el rayo
  {en: T.con - 0.05, sfx: 'zoom', vol: 0.28}, // al chip otra vez
  {en: T.prende - 0.04, sfx: 'mouse-click', vol: 0.45},
  ...tics(T.contesta, 0.06, 6, 0.16),
  {en: T.apaga - 0.02, sfx: 'tun', vol: 0.3},
  {en: T.segundo - 0.08, sfx: 'ding', vol: 0.26},
  {en: T.porEso, sfx: 'whoosh', vol: 0.24},
  {en: T.acercarla + 0.25, sfx: 'mouse-click', vol: 0.36}, // se prende de nuevo
  {en: T.alejas, sfx: 'woosh-grave', vol: 0.26}, // se aleja
  {en: T.llega - 0.1, sfx: 'tun', vol: 0.36}, // ya no llega
  {en: T.celular, sfx: 'whip', vol: 0.34}, // el celular
  {en: T.celular + 0.5, sfx: 'transicion', vol: 0.24},
  {en: T.nfc1 - 0.04, sfx: 'punch', vol: 0.4}, // NFC
  {en: T.eso2, sfx: 'whoosh', vol: 0.32}, // su placa
  {en: T.chip3 - 0.1, sfx: 'ding', vol: 0.28},
  {en: T.cliente, sfx: 'chasquido', vol: 0.32}, // la toma
  {en: T.sin1 - 0.1, sfx: 'whip', vol: 0.26}, // 47-placa
  {en: T.sin1 - 0.04, sfx: 'mouse-click', vol: 0.42},
  {en: T.sin2 - 0.04, sfx: 'mouse-click', vol: 0.42},
  {en: T.sin3 + 0.06, sfx: 'mouse-click', vol: 0.42},
  {en: T.dura, sfx: 'chasquido', vol: 0.3}, // 47-mostrador
  {en: T.siempre - 0.12, sfx: 'ding', vol: 0.3},
  {en: T.ya, sfx: 'whoosh', vol: 0.28}, // el bodegón
  ...tics(T.ya + 0.3, 0.2, 5, 0.12),
  {en: T.ya + 1.35, sfx: 'punch', vol: 0.36}, // +87
  {en: T_CIERRE, sfx: 'whip', vol: 0.26},
  {en: T.comenta - 0.06, sfx: 'zoom', vol: 0.26},
  {en: T.nfc2 - 0.04, sfx: 'vine-boom', vol: 0.3},
];

// Sin subtítulo lo que ya está escrito en grande: el título, los tildes y el cierre.
const SUBS = PALABRAS.filter((w) => {
  const s = w.startMs / 1000;
  return (s >= T.adentro - 0.05 && s < T.sin1 - 0.05) || (s >= T.ya - 0.05 && s < T.comenta - 0.05);
});

const temblor = (t: number) => {
  const golpes: [number, number][] = [
    [T.bateria, 14],
    [T.amigo, 8],
    [T.llega - 0.1, 12],
    [T.nfc1, 14],
    [T.ya + 1.35, 12],
    [T.nfc2, 12],
  ];
  let x = 0;
  for (const [en, f] of golpes) {
    const d = t - en;
    if (d >= 0 && d < 0.35) x += Math.sin(d * 90) * f * (1 - d / 0.35);
  }
  return x;
};

export const V54: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const sacude = temblor(t);
  const enAnimacion = t < T.cliente + 0.3;
  return (
    <AbsoluteFill style={{backgroundColor: COLOR.negro}}>
      <AbsoluteFill style={{transform: `translate(${sacude}px, ${sacude * 0.5}px)`}}>
        {enAnimacion ? <Fondo t={t} tono="azul" /> : null}
        {t < T.eso2 + 0.4 ? (
          <>
            <Campo t={t} />
            <Lector t={t} />
            <Tarjeta t={t} />
            <PilaTachada t={t} />
            <Chiquito t={t} />
            <Rayo t={t} />
            <Respuesta t={t} />
            <Distancia t={t} />
            <Celular t={t} />
          </>
        ) : null}
        <Placa t={t} />
        {TOMAS.map(([src, desde, hasta, inicio]) => (
          <Toma key={src} t={t} src={src} desde={desde} hasta={hasta} inicio={inicio} />
        ))}
        <Bodegon t={t} />
        <Cierre t={t} />
        <Tildes t={t} />
        {t < T.adentro + 0.3 ? (
          <TituloGancho
            t={t}
            renglones={[
              {texto: '¿CÓMO FUNCIONA', tam: 84},
              {texto: 'TU SUBE', tam: 150},
              {texto: 'SIN BATERÍA?', tam: 96, dorado: true},
            ]}
            sale={T.adentro}
            late={T.bateria}
          />
        ) : null}
      </AbsoluteFill>
      <Subtitulos
        palabras={SUBS}
        doradas={['chip', 'amigo', 'antena', 'magnético', 'electricidad', 'prende', 'segundo', 'centímetros', 'NFC', 'placa', 'reseña', 'Google', '5', 'reseñas']}
        alturas={[
          {desde: 0, hasta: T.cuando, y: 1420},
          {desde: T.cuando, hasta: T.alejas, y: 585},
          {desde: T.alejas, hasta: T.celular, y: 1660},
          {desde: T.celular, hasta: T.eso2, y: 1600},
          {desde: T.eso2, hasta: T.cliente, y: 1470},
          {desde: T.cliente, hasta: T.ya - 0.05, y: 600},
          {desde: T.ya - 0.05, hasta: 999, y: 425},
        ]}
      />
      <Audio src={staticFile('crudos/54-voz.wav')} />
      <Sonidos sonidos={SONIDOS} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};
