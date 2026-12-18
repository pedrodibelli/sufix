// Escenas propias del G8 "Tu zona" (8/11/2026): los rubros sobre el mapa con sus fichas y el remate "la zona es tuya".
import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {FUENTE} from '../../coloz/marca';
import {entre, letra, sp} from '../rev/comun';

const ORO = '#FBBC04';
const GRIS_ESTRELLA = '#DADCE0';

// ---------- Los rubros sobre un mapa como el de Google Maps (Pedro, 8/11/2026: "fotos reales de ese tipo de negocios,
// con el fondo del mapa"). Por cada rubro cae un pin y se abre su ficha con la foto, primero grande en el centro y
// después a su lugar en la grilla; con "todos necesitan reseñas" a cada ficha se le llenan las cinco estrellas.
// Las fotos son de bancos libres (StockSnap y rawpixel, CC0) y la farmacia es la de Farmacia Artiga, cliente de Pedro.
export type RubroMapa = {en: number; nombre: string; foto: string};

// el mapa: manzanas, calles blancas, dos avenidas amarillas, plazas y agua, girado como cualquier ciudad
const Mapa: React.FC = () => {
  const calles = Array.from({length: 13}, (_, i) => -500 + i * 190);
  const cruces = Array.from({length: 17}, (_, i) => -300 + i * 165);
  const borde = (d: string, k: string, ancho: number, color: string, linea: string) => (
    <g key={k}>
      <path d={d} stroke={linea} strokeWidth={ancho + 5} fill="none" />
      <path d={d} stroke={color} strokeWidth={ancho} fill="none" />
    </g>
  );
  return (
    <svg width={1500} height={2400} viewBox="0 0 1500 2400" style={{position: 'absolute', left: -210, top: -240}}>
      <rect width={1500} height={2400} fill="#ECE9E2" />
      <path d="M0 2060 Q330 1960 620 2090 T1180 2160 L1500 2120 L1500 2400 L0 2400 Z" fill="#AAD3F2" />
      <g transform="rotate(-13 750 1200)">
        <rect x={930} y={560} width={300} height={250} rx={26} fill="#C8E6C0" />
        <rect x={200} y={1530} width={290} height={230} rx={26} fill="#C8E6C0" />
        {calles.map((x) => borde(`M${x} -600 V3000`, `v${x}`, 22, '#FFFFFF', '#D6D2C8'))}
        {cruces.map((y) => borde(`M-600 ${y} H2200`, `h${y}`, 22, '#FFFFFF', '#D6D2C8'))}
        {borde('M-600 1035 H2200', 'av1', 44, '#FCE29A', '#E8C56A')}
        {borde('M710 -600 V3000', 'av2', 44, '#FCE29A', '#E8C56A')}
        <text x={880} y={1022} fontSize={24} fill="#8A877F" fontFamily={FUENTE} fontWeight={600}>
          Av. Central
        </text>
        <text x={724} y={1400} fontSize={24} fill="#8A877F" fontFamily={FUENTE} fontWeight={600} transform="rotate(90 724 1400)">
          Av. del Parque
        </text>
      </g>
    </svg>
  );
};

const PIN = 'M12 0C5.4 0 0 5.3 0 11.9 0 20.8 12 34 12 34s12-13.2 12-22.1C24 5.3 18.6 0 12 0z';
// dónde cae cada pin (abajo de la grilla, lejos de los botones de TikTok) y el lugar de cada ficha en la grilla
const PINES: [number, number][] = [
  [170, 1420],
  [420, 1500],
  [650, 1400],
  [860, 1490],
  [300, 1610],
  [720, 1600],
];
const LUGAR: [number, number][] = [
  [290, 418],
  [760, 418],
  [290, 778],
  [760, 778],
  [290, 1138],
  [760, 1138],
];
const CENTRO: [number, number] = [540, 860];
const GRANDE = 1.95;

const Ficha: React.FC<{r: RubroMapa; estrellas: number; k: number}> = ({r, estrellas, k}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <div style={{width: 400, borderRadius: 24, background: '#fff', overflow: 'hidden', boxShadow: '0 18px 44px rgba(0,0,0,.38)'}}>
      <Img src={staticFile(r.foto)} style={{display: 'block', width: 400, height: 225, objectFit: 'cover'}} />
      <div style={{padding: '12px 20px 16px'}}>
        <div style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 36, lineHeight: 1.1, color: '#202124'}}>{r.nombre}</div>
        <div style={{display: 'flex', gap: 4, marginTop: 6}}>
          {[0, 1, 2, 3, 4].map((j) => {
            const en = estrellas + k * 3 + j * 2;
            const a = f >= en ? sp(f, en, fps, 9, 260) : 0;
            const salto = a > 0 && a < 1 ? (1 - a) * 0.6 : 0;
            return (
              <svg key={j} width={34} height={34} viewBox="0 0 24 24" style={{scale: 1 + salto}}>
                <path d="M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z" fill={a > 0.05 ? ORO : GRIS_ESTRELLA} />
              </svg>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const MapaRubros: React.FC<{desde: number; hasta: number; rubros: RubroMapa[]; estrellas: number}> = ({desde, hasta, rubros, estrellas}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < desde || f >= hasta) return null;
  return (
    <AbsoluteFill style={{backgroundColor: '#ECE9E2', overflow: 'hidden'}}>
      <AbsoluteFill style={{scale: interpolate(f, [desde, hasta], [1.0, 1.08])}}>
        <Mapa />
        {/* los pines que caen cuando se nombra cada rubro */}
        {rubros.map((r, k) => {
          if (f < r.en - 3) return null;
          const [x, y] = PINES[k];
          const e = sp(f, r.en - 3, fps, 9, 190);
          return (
            <React.Fragment key={r.nombre}>
              <div style={{position: 'absolute', left: x - 22, top: y - 6, width: 44, height: 14, borderRadius: '50%', background: 'rgba(0,0,0,.25)', scale: Math.min(1, e)}} />
              <svg width={60} height={85} viewBox="0 0 24 34" style={{position: 'absolute', left: x - 30, top: y - 85, translate: `0px ${(1 - Math.min(1, e)) * -320}px`}}>
                <path d={PIN} fill="#EA4335" stroke="#B31412" strokeWidth={0.8} />
                <circle cx={12} cy={12} r={4.6} fill="#8E1A10" />
              </svg>
            </React.Fragment>
          );
        })}
      </AbsoluteFill>
      {/* la barra de búsqueda */}
      <div style={{position: 'absolute', left: 60, right: 60, top: 80, height: 104, borderRadius: 52, background: '#fff', boxShadow: '0 6px 20px rgba(0,0,0,.18)', display: 'flex', alignItems: 'center', gap: 22, padding: '0 34px'}}>
        <svg width={44} height={44} viewBox="0 0 24 24">
          <circle cx={10} cy={10} r={6.5} stroke="#5F6368" strokeWidth={2.4} fill="none" />
          <path d="M15 15 L21 21" stroke="#5F6368" strokeWidth={2.6} strokeLinecap="round" />
        </svg>
        <span style={{fontFamily: FUENTE, fontWeight: 600, fontSize: 40, color: '#3C4043'}}>Negocios cerca de mí</span>
      </div>
      {/* las fichas: cada una se abre grande y después va a su lugar */}
      {rubros.map((r, k) => {
        if (f < r.en - 3) return null;
        const entra = sp(f, r.en - 3, fps, 12, 200);
        const va = k + 1 < rubros.length ? rubros[k + 1].en - 3 : estrellas - 10;
        const p = entre(f, va, va + 9, Easing.inOut(Easing.cubic));
        const cx = CENTRO[0] + (LUGAR[k][0] - CENTRO[0]) * p;
        const cy = CENTRO[1] + (LUGAR[k][1] - CENTRO[1]) * p;
        const escala = (GRANDE + (1 - GRANDE) * p) * Math.max(0, entra);
        return (
          <div key={r.nombre} style={{position: 'absolute', left: cx - 200, top: cy - 168, scale: escala, rotate: `${(1 - Math.min(1, entra)) * (k % 2 ? 8 : -8)}deg`}}>
            <Ficha r={r} estrellas={estrellas} k={k} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// el remate arriba de la ciudad: "si ninguno la tiene" chiquito y "la zona es tuya" estampado
export const ZonaTuya: React.FC<{si: number; zona: number; hasta: number}> = ({si, zona, hasta}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < si - 3 || f >= hasta) return null;
  const a = sp(f, si - 3, fps, 13, 200);
  const b = f >= zona - 3 ? sp(f, zona - 3, fps, 10, 230) : 0;
  const late = 1 + Math.sin((f - zona) * 0.2) * 0.015 * Math.min(1, b);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 230, textAlign: 'center'}}>
      <div style={{...letra(62), opacity: Math.min(1, a), translate: `0px ${(1 - Math.min(1, a)) * -40}px`}}>Si ninguno la tiene</div>
      {b > 0 && (
        <div style={{marginTop: 18, scale: (1 + (1 - Math.min(1, b)) * 1.4) * late, rotate: `${-3 * Math.min(1, b)}deg`}}>
          <div style={letra(132, true)}>La zona</div>
          <div style={letra(132, true)}>es tuya</div>
        </div>
      )}
    </div>
  );
};
