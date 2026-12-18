// #60 · "¿Cuántas reseñas te faltan?" (25/10/2026). Curiosidad con una cuenta que sorprende (es matemática, no un dato
// de afuera): con 100 reseñas en 4,2 hacen falta 60 de cinco seguidas para llegar a 4,5; de 4,5 a 4,8 (con 160),
// 240 más; con 4,5, una de una estrella se tapa con 7 de cinco (con 4,2, con 4; con 4,8, con 19).
// Fórmula para contestar los comentarios: faltan = reseñas × (meta − actual) / (5 − meta).
//   1. El puntaje en 4,2 con la meta en 4,5 (título).
//   2. Las 100 reseñas en una grilla.
//   3. Entran 60 de cinco y el puntaje sube a 4,5.
//   4. Entran 240 más para llegar a 4,8.
//   5. La balanza: una de una estrella contra siete de cinco.
//   6. Cuanto más arriba, más cuesta: 4, 7 y 19.
//   7. Todos los días: el calendario que se llena.
//   8. La placa en la pared y el toque (tomas reales).
//   9. "COMENTÁ con cuánto está tu local".
// Voz: genérica hasta que Pedro grabe la suya (`node voz.mjs 60`).
import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import subs from '../../../public/subs/60.json';
import {Estrellas, FPS, Fondo, TituloGancho, frena, pulso, rampa, resorte, suave} from '../../coloz/escena';
import {GuiaTikTok} from '../../coloz/GuiaTikTok';
import {lector} from '../../coloz/guion';
import {COLOR, FUENTE, cargarFuente} from '../../coloz/marca';
import {Sonidos} from '../../coloz/Sonidos';
import {Subtitulos, type Palabra} from '../../coloz/Subtitulos';
import type {Sonido} from '../../coloz/tipos';

cargarFuente();

const PALABRAS = subs as Palabra[];
const {dice, termina} = lector(PALABRAS, '60');

const T = {
  a45: dice('4,5', 1),
  hagamos: dice('hagamos'),
  cien: dice('100'),
  si1: dice('si', 1) - 0.06, // "Si todas las que vienen…"
  sesenta: dice('60'),
  seguidas: dice('seguidas'),
  y1: dice('¿y') - 0.06,
  a48: dice('4,8'),
  doscientas: dice('240'),
  y2: dice('y', 2) - 0.06, // "Y si en el medio…"
  estrella: dice('estrella', 1),
  tapas: dice('tapás'),
  siete: dice('7'),
  cinco: dice('5', 3),
  cuanto: dice('cuanto') - 0.06,
  subir: dice('subir'),
  porEso: dice('por') - 0.06,
  todos: dice('todos'),
  dias: dice('días'),
  para: dice('para', 3) - 0.06, // "Para eso hice esto"
  apoya: dice('apoya'),
  comenta: dice('comentá'),
  fin: termina('faltan'),
};
const T_TOQUE = T.apoya - 0.25;
export const DURACION_60 = Math.round((T.fin + 1.4) * FPS) / FPS;

const LETRA: React.CSSProperties = {fontFamily: FUENTE, fontWeight: 800, letterSpacing: '-0.01em', whiteSpace: 'nowrap'};
const contorno = (px: number): React.CSSProperties => ({WebkitTextStroke: `${px}px ${COLOR.negro}`, paintOrder: 'stroke fill', textShadow: '0 10px 26px rgba(0,0,0,0.6)'});
const ORO = COLOR.dorado;
const VERDE = COLOR.verde;
const ROJO = COLOR.rojo;
const coma2 = (n: number) => n.toFixed(2).replace('.', ',');

// El puntaje en cada momento: arranca en 4,20 con 100 reseñas; suben 60 de cinco y después 240 más.
const nuevas60 = (t: number) => Math.round(60 * rampa(t, T.si1 + 0.3, T.sesenta + 0.1, suave));
const nuevas240 = (t: number) => Math.round(240 * rampa(t, T.a48 - 0.2, T.doscientas + 0.3, suave));
const puntaje = (t: number) => {
  const n = 100 + nuevas60(t) + nuevas240(t);
  const suma = 420 + 5 * (nuevas60(t) + nuevas240(t));
  return {n, valor: suma / n};
};

// 1 a 4. El tablero: el puntaje grande, la barra de 4 a 5 y la grilla de reseñas.
const Tablero: React.FC<{t: number}> = ({t}) => {
  const sale = rampa(t, T.y2 - 0.1, T.y2 + 0.2, suave);
  if (sale >= 1) return null;
  const {n, valor} = puntaje(t);
  const meta = t < T.y1 ? 4.5 : 4.8;
  const llegó = valor >= meta - 0.001;
  const grilla = rampa(t, T.hagamos - 0.1, T.hagamos + 0.3, frena);
  const cien = Math.round(100 * rampa(t, T.cien - 0.3, T.cien + 0.5, suave));
  const visibles = t < T.hagamos ? 0 : Math.min(n, cien + nuevas60(t) + nuevas240(t));
  // la grilla se achica cuando entran las 240
  const cols = t < T.y1 ? 16 : 25;
  const lado = t < T.y1 ? 44 : 24;
  const gap = t < T.y1 ? 6 : 4;
  const late = pulso(t, T.sesenta, 0.6) + pulso(t, T.doscientas, 0.6);
  const masCuenta = t < T.y1 ? nuevas60(t) : nuevas240(t);
  return (
    <AbsoluteFill style={{opacity: 1 - sale, transform: `translateY(${-300 * sale}px)`}}>
      {/* el puntaje */}
      <div style={{position: 'absolute', left: 490, top: t < T.hagamos ? 820 : 600, transform: 'translate(-50%, -50%)', display: 'flex', alignItems: 'center', gap: 26, transition: 'none'}}>
        <div style={{...LETRA, ...contorno(16), fontSize: t < T.hagamos ? 230 : 170, color: llegó ? VERDE : '#FFFFFF', fontVariantNumeric: 'tabular-nums', transform: `scale(${1 + 0.1 * late})`}}>{coma2(valor)}</div>
        <svg width={120} height={120} viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" fill="#FBBC04" /></svg>
      </div>
      {/* la barra de 4 a 5 con la meta */}
      <div style={{position: 'absolute', left: 140, top: t < T.hagamos ? 1010 : 730, width: 700, height: 34, borderRadius: 17, background: '#2A2A27'}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${(valor - 4) * 100}%`, borderRadius: 17, background: llegó ? VERDE : ORO, boxShadow: `0 0 24px ${llegó ? 'rgba(74,222,128,0.5)' : 'rgba(221,168,80,0.5)'}`}} />
        <div style={{position: 'absolute', left: `${(meta - 4) * 100}%`, top: -26, width: 6, height: 86, background: '#FFFFFF', transform: 'translateX(-50%)'}} />
        <div style={{position: 'absolute', left: `${(meta - 4) * 100}%`, top: -84, transform: 'translateX(-50%)', ...LETRA, ...contorno(8), fontSize: 46, color: '#FFFFFF'}}>🚩 {coma2(meta).slice(0, 3)}</div>
        <div style={{position: 'absolute', left: 0, top: 46, ...LETRA, fontSize: 32, color: '#8E8C84'}}>4,0</div>
        <div style={{position: 'absolute', right: 0, top: 46, ...LETRA, fontSize: 32, color: '#8E8C84'}}>5,0</div>
      </div>
      {/* la grilla de reseñas */}
      {grilla > 0 ? (
        <div style={{position: 'absolute', left: 490, top: 860, transform: `translate(-50%, 0) scale(${0.9 + 0.1 * grilla})`, opacity: grilla, display: 'grid', gridTemplateColumns: `repeat(${cols}, ${lado}px)`, gap}}>
          {Array.from({length: visibles}, (_, k) => (
            <div key={k} style={{width: lado, height: lado, borderRadius: lado * 0.22, background: k < 100 ? '#6B6A64' : k < 160 ? VERDE : ORO}} />
          ))}
        </div>
      ) : null}
      {/* el contador de las nuevas */}
      {t >= T.si1 + 0.3 && !(t >= T.y1 && t < T.a48 - 0.15) ? (
        <div style={{position: 'absolute', left: 370, top: 420, transform: `translate(-50%, -50%) scale(${1 + 0.15 * late})`, ...LETRA, ...contorno(14), fontSize: 110, color: t < T.y1 ? VERDE : ORO, fontVariantNumeric: 'tabular-nums'}}>+{masCuenta}</div>
      ) : null}
      {t >= T.seguidas - 0.1 && t < T.y1 ? (
        <div style={{position: 'absolute', left: 680, top: 385, transform: `translate(-50%, 0) scale(${resorte(t, T.seguidas - 0.1, 10, 240)}) rotate(-4deg)`, background: VERDE, color: COLOR.negro, borderRadius: 18, padding: '6px 22px', ...LETRA, fontSize: 48}}>SEGUIDAS</div>
      ) : null}
    </AbsoluteFill>
  );
};

// 5. La balanza.
const Balanza: React.FC<{t: number}> = ({t}) => {
  const p = rampa(t, T.y2 - 0.05, T.y2 + 0.25, frena);
  const sale = rampa(t, T.cuanto - 0.1, T.cuanto + 0.15);
  if (p <= 0 || sale >= 1) return null;
  const una = resorte(t, T.estrella - 0.15, 11, 220);
  const cuantas = Math.min(7, Math.max(0, Math.floor((t - (T.tapas - 0.1)) / ((T.cinco - T.tapas + 0.1) / 7)) + 1));
  const peso = una * 3.5 - cuantas * 0.5; // >0: se inclina a la izquierda
  const giro = Math.max(-14, Math.min(14, -peso * 4));
  const equilibrio = cuantas >= 7;
  const cx = 490;
  const cy = 820;
  const L = 330;
  const yIzq = cy - Math.sin((giro * Math.PI) / 180) * L;
  const yDer = cy + Math.sin((giro * Math.PI) / 180) * L;
  return (
    <AbsoluteFill style={{opacity: p * (1 - sale)}}>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <path d={`M ${cx - 90} 1320 L ${cx + 90} 1320 L ${cx + 20} 1250 L ${cx + 20} ${cy} L ${cx - 20} ${cy} L ${cx - 20} 1250 Z`} fill="#5B5A55" />
        <line x1={cx - L} y1={yIzq} x2={cx + L} y2={yDer} stroke="#CFCBC0" strokeWidth={16} strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={22} fill={ORO} />
        {[[cx - L, yIzq], [cx + L, yDer]].map(([x, y], k) => (
          <g key={k}>
            <line x1={x - 120} y1={y + 150} x2={x} y2={y} stroke="#8E8C84" strokeWidth={4} />
            <line x1={x + 120} y1={y + 150} x2={x} y2={y} stroke="#8E8C84" strokeWidth={4} />
            <path d={`M ${x - 140} ${y + 150} Q ${x} ${y + 210} ${x + 140} ${y + 150} Z`} fill="#3A3A36" stroke="#8E8C84" strokeWidth={4} />
          </g>
        ))}
      </svg>
      {/* la de una estrella */}
      {una > 0 ? (
        <div style={{position: 'absolute', left: cx - L, top: yIzq + 120 - (1 - una) * 400, transform: 'translate(-50%, -100%)', background: '#1B1B1B', border: `5px solid ${ROJO}`, borderRadius: 22, padding: '10px 20px', display: 'flex', alignItems: 'center', gap: 10, ...LETRA, fontSize: 56, color: ROJO, boxShadow: '0 12px 26px rgba(0,0,0,0.5)'}}>1 ★</div>
      ) : null}
      {/* las de cinco, apiladas */}
      {Array.from({length: cuantas}, (_, k) => (
        <div key={k} style={{position: 'absolute', left: cx + L + ((k % 2) * 40 - 20), top: yDer + 125 - k * 46, transform: 'translate(-50%, -100%)', background: '#1B1B1B', border: `4px solid ${ORO}`, borderRadius: 18, padding: '4px 16px', ...LETRA, fontSize: 38, color: ORO, boxShadow: '0 8px 18px rgba(0,0,0,0.5)'}}>5 ★</div>
      ))}
      <div style={{position: 'absolute', left: cx + L, top: yDer - 330, transform: 'translate(-50%, 0)', ...LETRA, ...contorno(14), fontSize: 120, color: equilibrio ? VERDE : '#FFFFFF', fontVariantNumeric: 'tabular-nums', opacity: cuantas > 0 ? 1 : 0}}>×{cuantas}</div>
      <div style={{position: 'absolute', left: 490, top: 470, transform: 'translate(-50%, 0)', ...LETRA, ...contorno(10), fontSize: 64, color: ORO, opacity: rampa(t, T.y2, T.y2 + 0.3)}}>con 4,5 ★</div>
    </AbsoluteFill>
  );
};

// 6. Cuanto más arriba, más cuesta: 4, 7 y 19.
const Cuesta: React.FC<{t: number}> = ({t}) => {
  const p = rampa(t, T.cuanto - 0.05, T.cuanto + 0.25, frena);
  const sale = rampa(t, T.porEso - 0.1, T.porEso + 0.15);
  if (p <= 0 || sale >= 1) return null;
  const datos: [string, number][] = [
    ['4,2', 4],
    ['4,5', 7],
    ['4,8', 19],
  ];
  return (
    <AbsoluteFill style={{opacity: p * (1 - sale)}}>
      <div style={{position: 'absolute', left: 490, top: 440, transform: 'translate(-50%, 0)', ...LETRA, ...contorno(10), fontSize: 52, color: '#FFFFFF', textAlign: 'center', lineHeight: 1.15}}>
        Para tapar una de <span style={{color: ROJO}}>1 ★</span>
      </div>
      {datos.map(([etq, n], k) => {
        const crece = rampa(t, T.cuanto + k * 0.35, T.cuanto + k * 0.35 + 0.5, frena);
        const alto = 40 * n * crece;
        const x = 210 + k * 280;
        return (
          <div key={k}>
            <div style={{position: 'absolute', left: x - 80, top: 1330 - alto, width: 160, height: alto, borderRadius: '18px 18px 0 0', background: `linear-gradient(180deg, ${k === 2 ? ROJO : ORO}, #6B4A16)`}} />
            <div style={{position: 'absolute', left: x, top: 1330 - alto - 100, transform: 'translate(-50%, 0)', ...LETRA, ...contorno(12), fontSize: 86, color: '#FFFFFF', opacity: crece, fontVariantNumeric: 'tabular-nums'}}>{Math.round(n * crece)}</div>
            <div style={{position: 'absolute', left: x, top: 1350, transform: 'translate(-50%, 0)', ...LETRA, ...contorno(8), fontSize: 50, color: ORO}}>{etq} ★</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// 7. Todos los días: el calendario.
const Calendario: React.FC<{t: number}> = ({t}) => {
  const p = rampa(t, T.porEso - 0.05, T.porEso + 0.25, frena);
  const sale = rampa(t, T.para - 0.1, T.para + 0.15);
  if (p <= 0 || sale >= 1) return null;
  const dias = 28;
  return (
    <AbsoluteFill style={{opacity: p * (1 - sale)}}>
      <div style={{position: 'absolute', left: 490, top: 900, transform: `translate(-50%, -50%) scale(${0.85 + 0.15 * p})`, width: 800, padding: 30, borderRadius: 40, background: '#F5F1E8', boxShadow: '0 30px 70px rgba(0,0,0,0.6)'}}>
        <div style={{...LETRA, fontSize: 48, color: COLOR.negro, marginBottom: 18}}>Este mes</div>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 12}}>
          {Array.from({length: dias}, (_, k) => {
            const marca = resorte(t, T.todos - 0.3 + k * 0.035, 11, 260);
            return (
              <div key={k} style={{height: 84, borderRadius: 16, background: '#E6E0D2', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', fontFamily: FUENTE, fontWeight: 700, fontSize: 30, color: '#8A857A'}}>
                {k + 1}
                {marca > 0 ? <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 52, transform: `scale(${marca})`}}>⭐</div> : null}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// 8. Las tomas reales.
const Tomas: React.FC<{t: number}> = ({t}) => {
  if (t < T.para || t >= T.comenta) return null;
  const toque = t >= T_TOQUE;
  const desde = toque ? T_TOQUE : T.para;
  const e = rampa(t, desde, desde + 0.25, frena);
  return (
    <AbsoluteFill style={{transform: `scale(${1.08 - 0.08 * e})`}}>
      <Sequence from={Math.round(desde * FPS)} layout="none">
        <OffthreadVideo src={staticFile(toque ? 'crudos/45-toque.mp4' : 'crudos/47-placa.mp4')} startFrom={toque ? Math.round(0.5 * FPS) : 0} muted style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, objectFit: 'cover'}} />
      </Sequence>
    </AbsoluteFill>
  );
};

// 9. El cierre.
const Cierre: React.FC<{t: number}> = ({t}) => {
  if (t < T.comenta - 0.1) return null;
  const entra = rampa(t, T.comenta - 0.1, T.comenta + 0.2, frena);
  const a = resorte(t, T.comenta - 0.05, 10, 230);
  const b = resorte(t, T.comenta + 0.5, 11, 220);
  return (
    <AbsoluteFill style={{transform: `translateX(${1000 * (1 - entra)}px)`}}>
      <Fondo t={t} tono="dorado" />
      <div style={{position: 'absolute', left: 490, top: 740, transform: `translate(-50%, -50%) scale(${a}) rotate(${Math.sin(t * 4) * 4}deg)`, fontSize: 220}}>💬</div>
      <div style={{position: 'absolute', left: 490, top: 990, transform: `translate(-50%, -50%) scale(${0.7 + 0.3 * a})`, ...LETRA, ...contorno(14), fontSize: 124, color: '#FFFFFF'}}>COMENTÁ</div>
      {b > 0 ? (
        <div style={{position: 'absolute', left: 490, top: 1150, transform: `translate(-50%, -50%) scale(${0.7 + 0.3 * b})`, opacity: Math.min(1, b * 2), ...LETRA, ...contorno(11), fontSize: 58, color: ORO, textAlign: 'center', lineHeight: 1.15}}>
          con cuánto está tu local
          <br />y te digo cuántas te faltan
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------------------------------------------
const lluvia = (desde: number, hasta: number, n: number): Sonido[] => Array.from({length: n}, (_, k) => ({en: desde + ((hasta - desde) * k) / n, sfx: 'tic', vol: 0.14}));
const SONIDOS: Sonido[] = [
  {en: 0.02, sfx: 'whoosh', vol: 0.28},
  {en: T.a45 - 0.05, sfx: 'ding', vol: 0.26},
  {en: T.hagamos - 0.1, sfx: 'whoosh', vol: 0.26}, // la grilla
  ...lluvia(T.cien - 0.3, T.cien + 0.5, 6),
  ...lluvia(T.si1 + 0.3, T.sesenta + 0.1, 10),
  {en: T.sesenta, sfx: 'punch', vol: 0.4},
  {en: T.seguidas - 0.08, sfx: 'mouse-click', vol: 0.4},
  {en: T.y1, sfx: 'zoom', vol: 0.24},
  ...lluvia(T.a48 - 0.2, T.doscientas + 0.3, 14),
  {en: T.doscientas - 0.04, sfx: 'vine-boom', vol: 0.3},
  {en: T.y2, sfx: 'whip', vol: 0.28}, // la balanza
  {en: T.estrella - 0.1, sfx: 'tun', vol: 0.36},
  ...Array.from({length: 7}, (_, k): Sonido => ({en: T.tapas - 0.1 + k * ((T.cinco - T.tapas + 0.1) / 7), sfx: 'mouse-click', vol: 0.3})),
  {en: T.cinco + 0.05, sfx: 'ding', vol: 0.3},
  {en: T.cuanto - 0.05, sfx: 'whoosh', vol: 0.24}, // 4, 7, 19
  {en: T.cuanto + 0.75, sfx: 'punch', vol: 0.3},
  {en: T.porEso - 0.05, sfx: 'page-turn', vol: 0.36}, // el calendario
  ...lluvia(T.todos - 0.3, T.todos + 0.7, 10),
  {en: T.para, sfx: 'chasquido', vol: 0.3}, // las tomas
  {en: T_TOQUE, sfx: 'chasquido', vol: 0.28},
  {en: T.comenta - 0.1, sfx: 'whoosh', vol: 0.26},
];

// Sin subtítulo: el título y el cierre.
const SUBS = PALABRAS.filter((w) => {
  const s = w.startMs / 1000;
  return s >= T.hagamos - 0.05 && s < T.comenta - 0.05;
});

const temblor = (t: number) => {
  const golpes: [number, number][] = [
    [T.sesenta, 10],
    [T.doscientas, 16],
    [T.estrella, 10],
  ];
  let x = 0;
  for (const [en, f] of golpes) {
    const d = t - en;
    if (d >= 0 && d < 0.35) x += Math.sin(d * 90) * f * (1 - d / 0.35);
  }
  return x;
};

export const V60: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const sacude = temblor(t);
  return (
    <AbsoluteFill style={{backgroundColor: COLOR.negro}}>
      <AbsoluteFill style={{transform: `translate(${sacude}px, ${sacude * 0.5}px)`}}>
        {t < T.para + 0.3 ? <Fondo t={t} tono={t >= T.y2 && t < T.porEso ? 'dorado' : 'azul'} /> : null}
        <Tablero t={t} />
        <Balanza t={t} />
        <Cuesta t={t} />
        <Calendario t={t} />
        <Tomas t={t} />
        <Cierre t={t} />
        {t < T.hagamos + 0.3 ? (
          <TituloGancho
            t={t}
            renglones={[
              {texto: '¿CUÁNTAS RESEÑAS', tam: 90},
              {texto: 'DE 4,2 A 4,5?', tam: 112, dorado: true},
            ]}
            sale={T.hagamos}
            late={T.a45}
          />
        ) : null}
      </AbsoluteFill>
      <Subtitulos
        palabras={SUBS}
        doradas={['cuenta.', '100', '60.', 'Sesenta', '4,8?', '240', 'estrella,', '7', 'cuesta', 'acuerdan.', 'todos', 'días.', 'momento.']}
        alturas={[
          {desde: 0, hasta: T.para, y: 1580},
          {desde: T.para, hasta: 999, y: 330},
        ]}
      />
      <Audio src={staticFile('crudos/60-voz.wav')} />
      <Sonidos sonidos={SONIDOS} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};
