// #57 · "¿Cuánta plata vale una estrella?" (25/10/2026). Curiosidad con plata para cualquier dueño: el estudio de
// Harvard (Michael Luca, Harvard Business School: con restaurantes de Seattle en Yelp, una estrella más dio entre 5 y
// 9 % más de ventas; a las cadenas no les cambió). El ejemplo de los 10 millones es eso, un ejemplo, y lo dice.
// Cierre: "Mandáselo a alguien que tenga un local" (pide compartidos, que es lo que más empuja).
//   1. La estrella que gira y la lluvia de monedas (título).
//   2. Harvard, Seattle, Yelp ≈ Google Maps.
//   3. Una estrella más: +5 % a +9 %.
//   4. El ejemplo: 10 millones por mes → +900 mil, por mes.
//   5. La cadena (no cambia) contra el local de barrio (sube).
//   6. Al de barrio lo elegís por lo que dicen los demás: las reseñas alrededor.
//   7. El que se fue contento y no se acordó.
//   8. La barra del bodegón, el mostrador de American Cotton y el toque.
//   9. "Mandáselo a alguien que tenga un local".
// Voz: genérica hasta que Pedro grabe la suya (`node voz.mjs 57`).
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import subs from '../../../public/subs/57.json';
import {Estrellas, FPS, Fondo, TituloGancho, frena, pulso, rampa, resorte, suave} from '../../coloz/escena';
import {GuiaTikTok} from '../../coloz/GuiaTikTok';
import {lector} from '../../coloz/guion';
import {COLOR, FUENTE, cargarFuente} from '../../coloz/marca';
import {Sonidos} from '../../coloz/Sonidos';
import {Subtitulos, type Palabra} from '../../coloz/Subtitulos';
import type {Sonido} from '../../coloz/tipos';

cargarFuente();

const PALABRAS = subs as Palabra[];
const {dice, termina} = lector(PALABRAS, '57');

const T = {
  plata: dice('plata'),
  estrella1: dice('estrella', 1),
  harvard: dice('harvard'),
  seattle: dice('seattle'),
  yelp: dice('yelp'),
  maps: dice('maps'),
  cada: dice('cada'),
  mas1: dice('más', 1),
  cinco: dice('5'),
  nueve: dice('9%'),
  ventas: dice('ventas'),
  si: dice('si') - 0.06,
  diez: dice('10'),
  millones: dice('millones'),
  estrella3: dice('estrella', 3),
  novecientos: dice('900'),
  pesos: dice('pesos'),
  porMes: dice('por', 2), // "Por mes."
  y: dice('y', 2) - 0.06, // "Y lo más interesante"
  cadenas: dice('cadenas'),
  nada: dice('nada'),
  locales: dice('locales'),
  si2: dice('sí', 2),
  una: dice('una', 3) - 0.06, // "A una cadena ya la conocés"
  barrio2: dice('barrio', 2),
  dicen: dice('dicen'),
  demas: dice('demás'),
  el: dice('el', 1) - 0.06, // "El problema es que el que se fue contento…"
  contento: dice('contento'),
  acuerda: dice('acuerda'),
  porEso: dice('eso') - 0.14, // "Por eso hice esto"
  cliente: dice('cliente') - 0.08,
  apoya: dice('apoya'),
  manda: dice('mandáselo'),
  local: dice('local', 2),
  fin: termina('local', 2),
};
const T_TOQUE = T.apoya - 0.15; // del mostrador al toque
export const DURACION_57 = Math.round((T.fin + 1.4) * FPS) / FPS;

const LETRA: React.CSSProperties = {fontFamily: FUENTE, fontWeight: 800, letterSpacing: '-0.01em', whiteSpace: 'nowrap'};
const contorno = (px: number): React.CSSProperties => ({WebkitTextStroke: `${px}px ${COLOR.negro}`, paintOrder: 'stroke fill', textShadow: '0 10px 26px rgba(0,0,0,0.6)'});
const ORO = COLOR.dorado;
const VERDE = COLOR.verde;
const sale = (t: number, desde: number, hasta: number) => rampa(t, desde - 0.1, desde + 0.15) * (1 - rampa(t, hasta - 0.12, hasta + 0.1));

const TRAZO_ESTRELLA = 'M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z';

// 1. La estrella que gira y las monedas que caen.
const Moneda: React.FC<{x: number; y: number; tam: number; giro: number}> = ({x, y, tam, giro}) => (
  <svg width={tam} height={tam} viewBox="-30 -30 60 60" style={{position: 'absolute', left: x - tam / 2, top: y - tam / 2, transform: `rotateY(${giro}deg)`, filter: 'drop-shadow(0 8px 14px rgba(0,0,0,0.5))'}}>
    <circle r={27} fill={ORO} stroke="#9A6A1C" strokeWidth={3} />
    <circle r={21} fill="none" stroke="#9A6A1C" strokeWidth={1.5} />
    <text x={0} y={11} textAnchor="middle" fill="#6B4A16" style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 32}}>$</text>
  </svg>
);
const Arranque: React.FC<{t: number}> = ({t}) => {
  const p = 1 - rampa(t, T.harvard - 0.12, T.harvard + 0.1);
  if (p <= 0) return null;
  const giro = t * 160;
  const late = pulso(t, T.estrella1, 0.6);
  return (
    <AbsoluteFill style={{opacity: p}}>
      {Array.from({length: 22}, (_, k) => {
        const nace = T.plata - 0.2 + (k % 11) * 0.09 + Math.floor(k / 11) * 0.5;
        const d = t - nace;
        if (d < 0) return null;
        const x = 90 + ((k * 211) % 800);
        const y = -100 + d * d * 1400 + d * 300;
        if (y > 2000) return null;
        return <Moneda key={k} x={x} y={y} tam={70 + (k % 3) * 22} giro={d * 500 + k * 40} />;
      })}
      <div style={{position: 'absolute', left: 490, top: 1080, transform: `translate(-50%, -50%) perspective(1200px) rotateY(${giro}deg) scale(${1 + 0.12 * late})`}}>
        <svg width={460} height={460} viewBox="0 0 24 24" style={{filter: `drop-shadow(0 0 40px rgba(221,168,80,0.55))`}}>
          <defs>
            <linearGradient id="estrella57" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#FFE6A8" />
              <stop offset="0.5" stopColor="#F2B53A" />
              <stop offset="1" stopColor="#B57B17" />
            </linearGradient>
          </defs>
          <path d={TRAZO_ESTRELLA} fill="url(#estrella57)" stroke="#8A5A10" strokeWidth={0.4} />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// 2. Harvard, Seattle, Yelp ≈ Google Maps.
const Harvard: React.FC<{t: number}> = ({t}) => {
  const p = sale(t, T.harvard, T.cada);
  if (p <= 0) return null;
  const edificio = resorte(t, T.harvard - 0.1, 12, 170);
  const pin = resorte(t, T.seattle - 0.12, 9, 220);
  const apps = rampa(t, T.yelp - 0.15, T.yelp + 0.15);
  const igual = resorte(t, T.maps - 0.4, 11, 220);
  const subeEdificio = rampa(t, T.yelp - 0.2, T.yelp + 0.2, suave);
  return (
    <AbsoluteFill style={{opacity: p}}>
      <div style={{position: 'absolute', left: 490, top: 820 - subeEdificio * 280, transform: `translate(-50%, -50%) scale(${edificio * (1 - 0.35 * subeEdificio)})`}}>
        <svg width={560} height={420} viewBox="0 0 280 210" style={{filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.6))'}}>
          <path d="M 10 70 L 140 10 L 270 70 Z" fill="#E9E2D0" stroke="#B9AE93" strokeWidth={3} />
          <rect x={22} y={70} width={236} height={14} fill="#D9D0B8" />
          {Array.from({length: 6}, (_, k) => (
            <rect key={k} x={36 + k * 38} y={88} width={18} height={92} fill="#EFE9DA" stroke="#C9BFA4" strokeWidth={2} />
          ))}
          <rect x={14} y={180} width={252} height={18} fill="#D9D0B8" />
          <text x={140} y={58} textAnchor="middle" fill="#7A1F1F" style={{fontFamily: 'Instrument Serif', fontSize: 26}}>HARVARD</text>
        </svg>
      </div>
      {pin > 0 ? (
        <div style={{position: 'absolute', left: 760, top: 560 - subeEdificio * 200, transform: `translate(-50%, -100%) translateY(${(1 - pin) * -260}px)`, opacity: Math.min(1, pin * 2) * (1 - subeEdificio)}}>
          <svg width={110} height={150} viewBox="0 0 24 32"><path d="M12 0C5.4 0 0 5.3 0 12c0 9 12 20 12 20s12-11 12-20C24 5.3 18.6 0 12 0z" fill={COLOR.rojo} /><circle cx={12} cy={12} r={5} fill="#fff" /></svg>
          <div style={{position: 'absolute', left: 55, top: -64, transform: 'translateX(-50%)', ...LETRA, ...contorno(10), fontSize: 50, color: '#FFFFFF'}}>SEATTLE</div>
        </div>
      ) : null}
      {apps > 0
        ? [
            {x: 260, nombre: 'Yelp', color: '#D32323', icono: '★'},
            {x: 720, nombre: 'Google Maps', color: '#1A73E8', icono: '📍'},
          ].map((a, k) => {
            const pa = resorte(t, T.yelp - 0.15 + k * 0.5, 11, 220);
            return (
              <div key={k} style={{position: 'absolute', left: a.x, top: 1060, transform: `translate(-50%, -50%) scale(${pa})`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18}}>
                <div style={{width: 230, height: 230, borderRadius: 56, background: a.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 130, color: '#fff', boxShadow: '0 24px 50px rgba(0,0,0,0.55)'}}>{a.icono}</div>
                <div style={{...LETRA, ...contorno(10), fontSize: 52, color: '#FFFFFF'}}>{a.nombre}</div>
              </div>
            );
          })
        : null}
      {igual > 0 ? <div style={{position: 'absolute', left: 490, top: 1040, transform: `translate(-50%, -50%) scale(${igual})`, ...LETRA, ...contorno(14), fontSize: 150, color: ORO}}>≈</div> : null}
    </AbsoluteFill>
  );
};

// 3. Una estrella más: +5 % a +9 %.
const UnaMas: React.FC<{t: number}> = ({t}) => {
  const p = sale(t, T.cada, T.si);
  if (p <= 0) return null;
  const cuarta = rampa(t, T.mas1 - 0.1, T.mas1 + 0.15);
  const barra = rampa(t, T.cinco - 0.1, T.cinco + 0.25, frena) * 0.55 + rampa(t, T.nueve - 0.05, T.nueve + 0.3, frena) * 0.45;
  const etiqueta = resorte(t, T.nueve, 10, 240);
  return (
    <AbsoluteFill style={{opacity: p}}>
      <div style={{position: 'absolute', left: 490, top: 520, transform: 'translate(-50%, -50%)', display: 'flex', gap: 14}}>
        {[0, 1, 2, 3, 4].map((k) => {
          const llena = k < 3 ? 1 : k === 3 ? cuarta : 0;
          const s = k === 3 ? 1 + 0.4 * pulso(t, T.mas1, 0.5) : 1;
          return (
            <svg key={k} width={140} height={140} viewBox="0 0 24 24" style={{transform: `scale(${s})`, filter: llena > 0.5 ? 'drop-shadow(0 0 18px rgba(251,188,4,0.6))' : undefined}}>
              <path d={TRAZO_ESTRELLA} fill="#3A3A36" />
              <path d={TRAZO_ESTRELLA} fill="#FBBC04" opacity={llena} />
            </svg>
          );
        })}
      </div>
      {/* las ventas: la barra de antes y la de después */}
      <div style={{position: 'absolute', left: 250, top: 1380, width: 200, height: 420, transform: 'translateY(-100%)', borderRadius: '20px 20px 0 0', background: '#5B5A55'}} />
      <div style={{position: 'absolute', left: 350, top: 1400, transform: 'translateX(-50%)', ...LETRA, ...contorno(8), fontSize: 44, color: '#CFCBC0'}}>ANTES</div>
      <div style={{position: 'absolute', left: 530, top: 1380, width: 200, height: 420 * (1 + 0.38 * barra), transform: 'translateY(-100%)', borderRadius: '20px 20px 0 0', background: `linear-gradient(180deg, ${VERDE}, #1F7A45)`, boxShadow: barra > 0.1 ? `0 0 40px rgba(74,222,128,0.35)` : undefined}} />
      <div style={{position: 'absolute', left: 630, top: 1400, transform: 'translateX(-50%)', ...LETRA, ...contorno(8), fontSize: 44, color: '#FFFFFF'}}>+1 ★</div>
      {etiqueta > 0 ? <div style={{position: 'absolute', left: 630, top: 1380 - 420 * (1 + 0.38 * barra) - 30, transform: `translate(-50%, -100%) scale(${etiqueta})`, ...LETRA, ...contorno(14), fontSize: 96, color: VERDE}}>+5 a 9%</div> : null}
    </AbsoluteFill>
  );
};

// 4. El ejemplo de los 10 millones.
const plata = (n: number) => '$' + Math.round(n).toLocaleString('es-AR');
const Ejemplo: React.FC<{t: number}> = ({t}) => {
  const p = sale(t, T.si, T.y);
  if (p <= 0) return null;
  const caja = resorte(t, T.si - 0.05, 12, 190);
  const cuenta = rampa(t, T.diez - 0.1, T.millones + 0.3, frena);
  const mas = resorte(t, T.novecientos - 0.1, 9, 240);
  const porMes = resorte(t, T.porMes - 0.08, 9, 260);
  return (
    <AbsoluteFill style={{opacity: p}}>
      <div style={{position: 'absolute', left: 490, top: 760, transform: `translate(-50%, -50%) scale(${caja})`, width: 780, padding: '36px 40px 30px', borderRadius: 36, background: '#141414', border: '3px solid rgba(255,255,255,0.1)', boxShadow: '0 30px 70px rgba(0,0,0,0.6)', fontFamily: FUENTE}}>
        <div style={{fontSize: 30, fontWeight: 750, letterSpacing: '0.2em', color: ORO}}>EJEMPLO</div>
        <div style={{fontSize: 46, color: '#ABABAB', marginTop: 10}}>Tu local vende por mes</div>
        <div style={{fontSize: 118, fontWeight: 800, color: '#FFFFFF', fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.02em'}}>{plata(10000000 * cuenta)}</div>
      </div>
      {mas > 0 ? (
        <div style={{position: 'absolute', left: 490, top: 1080, transform: `translate(-50%, -50%) scale(${0.5 + 0.5 * mas}) rotate(${-3 * mas}deg)`, display: 'flex', alignItems: 'center', gap: 20}}>
          <div style={{...LETRA, ...contorno(16), fontSize: 140, color: VERDE}}>+ $900.000</div>
        </div>
      ) : null}
      {porMes > 0 ? <div style={{position: 'absolute', left: 490, top: 1250, transform: `translate(-50%, -50%) scale(${0.5 + 0.5 * porMes})`, background: VERDE, color: COLOR.negro, borderRadius: 24, padding: '10px 34px', ...LETRA, fontSize: 80}}>POR MES</div> : null}
      {mas > 0
        ? Array.from({length: 12}, (_, k) => {
            const d = t - (T.novecientos - 0.05);
            const ang = (k / 12) * Math.PI * 2;
            const r = d * 900;
            if (d > 0.9) return null;
            return <Moneda key={k} x={490 + Math.cos(ang) * r} y={1080 + Math.sin(ang) * r + d * d * 600} tam={64} giro={d * 700} />;
          })
        : null}
    </AbsoluteFill>
  );
};

// 5. La cadena contra el local de barrio.
const Cadena: React.FC<{t: number}> = ({t}) => {
  const p = sale(t, T.y, T.una);
  if (p <= 0) return null;
  const izq = resorte(t, T.cadenas - 0.15, 12, 190);
  const der = resorte(t, T.locales - 0.15, 12, 190);
  const plano = rampa(t, T.nada - 0.4, T.nada + 0.1);
  const sube = rampa(t, T.si2 - 0.5, T.si2 + 0.1, frena);
  const linea = (x0: number, sube2: number, color: string) => {
    const pts = Array.from({length: 7}, (_, k) => `${k ? 'L' : 'M'} ${x0 + k * 52} ${1330 - k * k * 7 * sube2 - (k % 2) * 8}`);
    return <path d={pts.join(' ')} fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />;
  };
  return (
    <AbsoluteFill style={{opacity: p}}>
      <div style={{position: 'absolute', left: 270, top: 760, transform: `translate(-50%, -50%) scale(${1.2 * izq})`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16}}>
        <svg width={320} height={300} viewBox="0 0 160 150" style={{filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.5))'}}>
          <rect x={6} y={30} width={148} height={118} fill="#3B4252" />
          <rect x={0} y={20} width={160} height={22} fill="#C62828" />
          <rect x={20} y={56} width={120} height={50} fill="#9FB3C8" opacity={0.6} />
          <rect x={64} y={110} width={32} height={38} fill="#1E222B" />
          <circle cx={80} cy={10} r={14} fill="#FFC107" />
        </svg>
        <div style={{...LETRA, ...contorno(10), fontSize: 56, color: '#FFFFFF'}}>CADENA</div>
      </div>
      <div style={{position: 'absolute', left: 700, top: 760, transform: `translate(-50%, -50%) scale(${1.2 * der})`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16}}>
        <svg width={300} height={300} viewBox="0 0 150 150" style={{filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.5))'}}>
          <rect x={10} y={40} width={130} height={108} fill="#5D4037" />
          <path d="M 4 40 H 146 L 138 70 H 12 Z" fill="#2E7D32" />
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <rect key={k} x={12 + k * 21} y={40} width={10} height={30} fill="#F5F1E8" opacity={0.85} />
          ))}
          <rect x={22} y={82} width={64} height={50} fill="#FFD58A" opacity={0.85} />
          <rect x={98} y={84} width={30} height={64} fill="#2B1E19" />
        </svg>
        <div style={{...LETRA, ...contorno(10), fontSize: 50, color: '#FFFFFF', textAlign: 'center', lineHeight: 1}}>LOCAL DE BARRIO</div>
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <g opacity={izq}>{linea(115, 0, '#9E9E9E')}</g>
        <g opacity={der}>{linea(545, sube, VERDE)}</g>
      </svg>
      {plano > 0 ? <div style={{position: 'absolute', left: 270, top: 1120, transform: `translate(-50%, 0) scale(${plano})`, ...LETRA, ...contorno(12), fontSize: 96, color: '#BDBDBD'}}>≈ 0%</div> : null}
      {sube > 0.3 ? <div style={{position: 'absolute', left: 700, top: 960, transform: `translate(-50%, 0) scale(${resorte(t, T.si2 - 0.05, 10, 240)})`, ...LETRA, ...contorno(12), fontSize: 110, color: VERDE}}>+9%</div> : null}
    </AbsoluteFill>
  );
};

// 6. Lo que dicen los demás: reseñas alrededor del local.
const DICEN = [
  {x: 230, y: 560, texto: '¡Riquísimo!'},
  {x: 720, y: 520, texto: 'Volvemos seguro'},
  {x: 190, y: 1260, texto: 'Atención de 10'},
  {x: 740, y: 1240, texto: 'El mejor del barrio'},
  {x: 470, y: 420, texto: 'Súper recomendable'},
  {x: 470, y: 1400, texto: 'Precio justo'},
];
const LoQueDicen: React.FC<{t: number}> = ({t}) => {
  const p = sale(t, T.una, T.el);
  if (p <= 0) return null;
  const local = resorte(t, T.una - 0.05, 12, 180);
  return (
    <AbsoluteFill style={{opacity: p}}>
      <div style={{position: 'absolute', left: 490, top: 880, transform: `translate(-50%, -50%) scale(${1.25 * local})`}}>
        <svg width={360} height={360} viewBox="0 0 150 150" style={{filter: 'drop-shadow(0 24px 40px rgba(0,0,0,0.55))'}}>
          <rect x={10} y={40} width={130} height={108} fill="#5D4037" />
          <path d="M 4 40 H 146 L 138 70 H 12 Z" fill="#2E7D32" />
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <rect key={k} x={12 + k * 21} y={40} width={10} height={30} fill="#F5F1E8" opacity={0.85} />
          ))}
          <rect x={22} y={82} width={64} height={50} fill="#FFD58A" opacity={0.85 + 0.15 * Math.sin(t * 4)} />
          <rect x={98} y={84} width={30} height={64} fill="#2B1E19" />
        </svg>
      </div>
      {DICEN.map((d, k) => {
        const pd = resorte(t, T.dicen - 0.35 + k * 0.12, 11, 230);
        if (pd <= 0) return null;
        const flota = Math.sin(t * 2 + k) * 8;
        return (
          <div key={k} style={{position: 'absolute', left: d.x, top: d.y + flota, transform: `translate(-50%, -50%) scale(${pd})`, background: '#F5F1E8', borderRadius: 30, padding: '14px 24px', boxShadow: '0 14px 30px rgba(0,0,0,0.5)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
            <Estrellas valor={5} tam={30} paso={34} />
            <div style={{fontFamily: FUENTE, fontWeight: 700, fontSize: 38, color: COLOR.negro, whiteSpace: 'nowrap'}}>{d.texto}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// 7. El que se fue contento y no se acordó.
const SeFue: React.FC<{t: number}> = ({t}) => {
  const p = sale(t, T.el, T.porEso);
  if (p <= 0) return null;
  const camina = rampa(t, T.el, T.porEso, (x) => x);
  const idea = resorte(t, T.contento - 0.1, 11, 220);
  const olvida = rampa(t, T.acuerda - 0.1, T.acuerda + 0.3);
  const paso = Math.sin(t * 14) * 8;
  return (
    <AbsoluteFill style={{opacity: p}}>
      <div style={{position: 'absolute', left: 230, top: 980, transform: 'translate(-50%, -50%)'}}>
        <svg width={320} height={320} viewBox="0 0 150 150" style={{filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.5))'}}>
          <rect x={10} y={40} width={130} height={108} fill="#5D4037" />
          <path d="M 4 40 H 146 L 138 70 H 12 Z" fill="#2E7D32" />
          <rect x={22} y={82} width={64} height={50} fill="#FFD58A" opacity={0.85} />
          <rect x={98} y={84} width={30} height={64} fill="#2B1E19" />
        </svg>
      </div>
      <div style={{position: 'absolute', left: 330 + camina * 470, top: 1060 + Math.abs(paso), transform: 'translate(-50%, -50%)', fontSize: 170}}>😋</div>
      {idea > 0 ? (
        <div style={{position: 'absolute', left: 330 + camina * 470 + 40, top: 760, transform: `translate(-50%, -50%) scale(${idea * (1 - olvida * 0.4)})`, opacity: 1 - olvida}}>
          <div style={{background: '#F5F1E8', borderRadius: 60, padding: '20px 30px', display: 'flex', alignItems: 'center', gap: 14, boxShadow: '0 14px 30px rgba(0,0,0,0.5)'}}>
            <span style={{fontSize: 60}}>💭</span>
            <Estrellas valor={5} tam={44} paso={50} />
          </div>
        </div>
      ) : null}
      {olvida > 0 ? <div style={{position: 'absolute', left: 330 + camina * 470 + 40, top: 760, transform: `translate(-50%, -50%) scale(${0.6 + olvida})`, fontSize: 120, opacity: Math.sin(Math.PI * Math.min(1, olvida * 1.2))}}>💨</div> : null}
    </AbsoluteFill>
  );
};

// 8. Las tomas reales: la barra del bodegón, el mostrador de American Cotton y el toque.
const Tomas: React.FC<{t: number}> = ({t}) => {
  if (t < T.porEso - 0.05 || t >= T.manda) return null;
  const entra = rampa(t, T.porEso - 0.05, T.porEso + 0.25, frena);
  if (t < T.cliente) {
    return (
      <AbsoluteFill style={{transform: `translateX(${1000 * (1 - entra)}px)`}}>
        <Img src={staticFile('crudos/11-barra.jpg')} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, objectFit: 'cover', transform: `scale(${1.04 + 0.06 * rampa(t, T.porEso, T.cliente, (x) => x)})`}} />
      </AbsoluteFill>
    );
  }
  if (t < T_TOQUE) {
    const e = rampa(t, T.cliente, T.cliente + 0.25, frena);
    return (
      <AbsoluteFill style={{transform: `scale(${1.08 - 0.08 * e})`}}>
        <Sequence from={Math.round(T.cliente * FPS)} layout="none">
          <OffthreadVideo src={staticFile('crudos/47-mostrador.mp4')} muted style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, objectFit: 'cover'}} />
        </Sequence>
      </AbsoluteFill>
    );
  }
  const e = rampa(t, T_TOQUE, T_TOQUE + 0.25, frena);
  return (
    <AbsoluteFill style={{transform: `scale(${1.08 - 0.08 * e})`}}>
      <Sequence from={Math.round(T_TOQUE * FPS)} layout="none">
        <OffthreadVideo src={staticFile('crudos/42n-toque.mp4')} startFrom={Math.round(0.5 * FPS)} muted style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, objectFit: 'cover'}} />
      </Sequence>
    </AbsoluteFill>
  );
};

// 9. "Mandáselo a alguien que tenga un local".
const Cierre: React.FC<{t: number}> = ({t}) => {
  if (t < T.manda - 0.1) return null;
  const entra = rampa(t, T.manda - 0.1, T.manda + 0.2, frena);
  const a = resorte(t, T.manda - 0.05, 11, 220);
  const b = resorte(t, T.local - 0.45, 11, 220);
  const vuela = rampa(t, T.local + 0.1, T.local + 0.9, suave);
  return (
    <AbsoluteFill style={{transform: `translateX(${1000 * (1 - entra)}px)`}}>
      <Fondo t={t} tono="dorado" />
      <div style={{position: 'absolute', left: 490 + vuela * 600, top: 800 - vuela * 500, transform: `translate(-50%, -50%) rotate(${-20 + vuela * 10}deg) scale(${a})`, fontSize: 240}}>📨</div>
      {a > 0 ? <div style={{position: 'absolute', left: 490, top: 1060, transform: `translate(-50%, -50%) scale(${0.7 + 0.3 * a})`, opacity: Math.min(1, a * 2), ...LETRA, ...contorno(14), fontSize: 112, color: '#FFFFFF'}}>MANDÁSELO</div> : null}
      {b > 0 ? (
        <div style={{position: 'absolute', left: 490, top: 1200, transform: `translate(-50%, -50%) scale(${0.7 + 0.3 * b})`, opacity: Math.min(1, b * 2), ...LETRA, ...contorno(12), fontSize: 64, color: ORO, textAlign: 'center', lineHeight: 1.1}}>
          a alguien que
          <br />
          tenga un local
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------------------------------------------
const SONIDOS: Sonido[] = [
  {en: 0.02, sfx: 'whoosh', vol: 0.3},
  {en: 0.3, sfx: 'tun', vol: 0.3},
  {en: T.plata - 0.05, sfx: 'cha-ching', vol: 0.28}, // las monedas
  {en: T.estrella1 - 0.04, sfx: 'ding', vol: 0.26},
  {en: T.harvard - 0.08, sfx: 'whoosh', vol: 0.28}, // Harvard
  {en: T.seattle - 0.1, sfx: 'tun', vol: 0.32}, // el pin
  {en: T.yelp - 0.12, sfx: 'mouse-click', vol: 0.4},
  {en: T.maps - 0.4, sfx: 'mouse-click', vol: 0.4},
  {en: T.cada - 0.08, sfx: 'whoosh', vol: 0.26}, // las estrellas
  {en: T.mas1 - 0.06, sfx: 'ding', vol: 0.3},
  {en: T.cinco - 0.08, sfx: 'zoom', vol: 0.24},
  {en: T.nueve - 0.02, sfx: 'punch', vol: 0.38},
  {en: T.si - 0.05, sfx: 'whoosh', vol: 0.26}, // el ejemplo
  {en: T.diez - 0.08, sfx: 'zoom', vol: 0.22},
  {en: T.novecientos - 0.08, sfx: 'cha-ching', vol: 0.34},
  {en: T.porMes - 0.06, sfx: 'punch', vol: 0.4},
  {en: T.y - 0.05, sfx: 'whip', vol: 0.28}, // la cadena
  {en: T.nada - 0.1, sfx: 'record-scratch', vol: 0.2},
  {en: T.si2 - 0.06, sfx: 'ding', vol: 0.3},
  {en: T.una - 0.05, sfx: 'whoosh', vol: 0.26},
  {en: T.dicen - 0.35, sfx: 'mouse-click', vol: 0.3},
  {en: T.dicen - 0.11, sfx: 'mouse-click', vol: 0.3},
  {en: T.dicen + 0.13, sfx: 'mouse-click', vol: 0.3},
  {en: T.el - 0.05, sfx: 'whoosh', vol: 0.24},
  {en: T.acuerda - 0.08, sfx: 'oof', vol: 0.28},
  {en: T.porEso - 0.05, sfx: 'whip', vol: 0.3}, // las tomas
  {en: T.cliente, sfx: 'chasquido', vol: 0.3},
  {en: T_TOQUE, sfx: 'chasquido', vol: 0.28},
  {en: T.manda - 0.1, sfx: 'whoosh', vol: 0.28},
  {en: T.local + 0.1, sfx: 'zoom', vol: 0.26},
];

// Sin subtítulo lo que ya está escrito en grande: el título y el cierre.
const SUBS = PALABRAS.filter((w) => {
  const s = w.startMs / 1000;
  return s >= T.harvard - 0.05 && s < T.manda - 0.05;
});

const temblor = (t: number) => {
  const golpes: [number, number][] = [
    [T.nueve, 10],
    [T.novecientos, 14],
    [T.porMes, 10],
  ];
  let x = 0;
  for (const [en, f] of golpes) {
    const d = t - en;
    if (d >= 0 && d < 0.35) x += Math.sin(d * 90) * f * (1 - d / 0.35);
  }
  return x;
};

export const V57: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const sacude = temblor(t);
  return (
    <AbsoluteFill style={{backgroundColor: COLOR.negro}}>
      <AbsoluteFill style={{transform: `translate(${sacude}px, ${sacude * 0.5}px)`}}>
        {t < T.porEso + 0.3 ? <Fondo t={t} tono={t < T.harvard || (t >= T.si && t < T.y) ? 'dorado' : 'azul'} /> : null}
        <Arranque t={t} />
        <Harvard t={t} />
        <UnaMas t={t} />
        <Ejemplo t={t} />
        <Cadena t={t} />
        <LoQueDicen t={t} />
        <SeFue t={t} />
        <Tomas t={t} />
        <Cierre t={t} />
        {t < T.harvard + 0.3 ? (
          <TituloGancho
            t={t}
            renglones={[
              {texto: '¿CUÁNTA PLATA', tam: 110},
              {texto: 'VALE UNA ESTRELLA?', tam: 82, dorado: true},
            ]}
            sale={T.harvard}
            late={T.estrella1}
          />
        ) : null}
      </AbsoluteFill>
      <Subtitulos
        palabras={SUBS}
        doradas={['Harvard', 'Seattle', 'Yelp', 'estrella', '9%', 'ventas', 'millones', '900', 'mes.', 'cadenas', 'barrio,', 'demás.', 'contento', 'nunca', 'esto.', 'sola.']}
        alturas={[
          {desde: 0, hasta: T.cada, y: 1500},
          {desde: T.cada, hasta: T.si, y: 1560},
          {desde: T.si, hasta: T.y, y: 1480},
          {desde: T.y, hasta: T.una, y: 1580},
          {desde: T.una, hasta: T.el, y: 1580},
          {desde: T.el, hasta: T.porEso, y: 1440},
          {desde: T.porEso, hasta: 999, y: 330},
        ]}
      />
      <Audio src={staticFile('crudos/57-voz.wav')} />
      <Sonidos sonidos={SONIDOS} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};
