// "El trato" (14/11/2026): lo 2D que va arriba de la escena. Todo con el mismo contorno negro grueso de los personajes.
import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame} from 'remotion';
import {COLOR, FUENTE, LETRAS} from '../../coloz/marca';

const FPS = 30;
const NEGRO = '#0d0c0b';
export const ORO = COLOR.dorado;
export const sp = (frame: number, desde: number, damping = 12, stiffness = 220) => spring({frame: frame - desde, fps: FPS, config: {damping, stiffness}});
export const tramo = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

// una etiqueta que salta pegada a un punto de la escena
export const Etiqueta: React.FC<{desde: number; hasta: number; p: [number, number]; children: React.ReactNode; tam?: number; color?: string; fondo?: string; dx?: number; dy?: number; giro?: number}> = ({desde, hasta, p, children, tam = 54, color = NEGRO, fondo = '#FFFFFF', dx = 0, dy = -90, giro = -4}) => {
  const frame = useCurrentFrame();
  if (frame < desde || frame >= hasta) return null;
  const e = sp(frame, desde, 9, 260);
  const x = Math.min(1080 - 230, Math.max(230, p[0] + dx));
  return (
    <div style={{position: 'absolute', left: x, top: p[1] + dy, width: 0, height: 0}}>
      <div style={{position: 'absolute', left: 0, top: 0, translate: '-50% -50%', scale: e, rotate: `${giro + (1 - e) * 14}deg`, whiteSpace: 'nowrap', fontFamily: FUENTE, fontWeight: 900, fontSize: tam, lineHeight: 1, color, background: fondo, border: `${Math.round(tam * 0.13)}px solid ${NEGRO}`, borderRadius: tam * 0.42, padding: `${tam * 0.26}px ${tam * 0.44}px`, boxShadow: `0 ${tam * 0.16}px 0 ${NEGRO}`, textTransform: 'uppercase'}}>{children}</div>
    </div>
  );
};

// el globo de lo que dice alguien
export const Burbuja: React.FC<{desde: number; hasta: number; p: [number, number]; children: React.ReactNode; tam?: number; dx?: number; dy?: number}> = ({desde, hasta, p, children, tam = 60, dx = 150, dy = -210}) => {
  const frame = useCurrentFrame();
  if (frame < desde || frame >= hasta) return null;
  const e = sp(frame, desde, 10, 240);
  return (
    <div style={{position: 'absolute', left: p[0] + dx, top: p[1] + dy, width: 0, height: 0}}>
      <div style={{position: 'absolute', translate: '-50% -50%', scale: e, transformOrigin: '20% 100%', whiteSpace: 'nowrap', fontFamily: FUENTE, fontWeight: 900, fontSize: tam, lineHeight: 1.05, color: NEGRO, background: '#FFFFFF', border: `9px solid ${NEGRO}`, borderRadius: 44, padding: '26px 38px', boxShadow: `0 10px 0 ${NEGRO}`, textAlign: 'center'}}>
        {children}
        <div style={{position: 'absolute', left: 46, bottom: -34, width: 40, height: 40, background: '#FFFFFF', borderRight: `9px solid ${NEGRO}`, borderBottom: `9px solid ${NEGRO}`, rotate: '45deg', translate: '0 -14px'}} />
      </div>
    </div>
  );
};

// un título enorme con contorno
export const Golpe: React.FC<{desde: number; hasta: number; top: number; tam: number; children: React.ReactNode; color?: string; letra?: string; giro?: number}> = ({desde, hasta, top, tam, children, color = '#FFFFFF', letra = LETRAS.alta, giro = 0}) => {
  const frame = useCurrentFrame();
  if (frame < desde || frame >= hasta) return null;
  const e = sp(frame, desde, 10, 300);
  return (
    <div style={{position: 'absolute', top, left: 0, right: 0, textAlign: 'center', fontFamily: letra, fontWeight: letra === FUENTE ? 900 : 400, fontSize: tam, lineHeight: 0.95, color, WebkitTextStroke: `${Math.round(tam * 0.11)}px ${NEGRO}`, paintOrder: 'stroke fill', textShadow: `0 ${Math.round(tam * 0.07)}px 0 ${NEGRO}`, scale: 1.45 - e * 0.45, rotate: `${giro}deg`, textTransform: 'uppercase', whiteSpace: 'nowrap'}}>{children}</div>
  );
};

// oscurece los bordes para que se lean los textos
export const Velo: React.FC<{fuerza?: number}> = ({fuerza = 1}) => (
  <>
    <AbsoluteFill style={{background: `linear-gradient(rgba(6,5,10,${0.5 * fuerza}) 0%, rgba(6,5,10,${0.18 * fuerza}) 20%, rgba(6,5,10,0) 34%)`}} />
    <AbsoluteFill style={{background: `linear-gradient(rgba(6,5,10,0) 64%, rgba(6,5,10,${0.36 * fuerza}) 80%, rgba(6,5,10,${0.16 * fuerza}) 100%)`}} />
  </>
);

// líneas de impacto desde un punto
export const Rayos: React.FC<{desde: number; hasta: number; p: [number, number]; color?: string; n?: number; radio?: number}> = ({desde, hasta, p, color = ORO, n = 14, radio = 520}) => {
  const frame = useCurrentFrame();
  if (frame < desde || frame >= hasta) return null;
  const e = sp(frame, desde, 14, 200);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      {Array.from({length: n}, (_, k) => {
        const a = (k / n) * Math.PI * 2 + frame * 0.012;
        const r0 = radio * (0.52 + (k % 2) * 0.08) * e;
        const r1 = radio * (0.86 + (k % 3) * 0.1) * e;
        return <line key={k} x1={p[0] + Math.cos(a) * r0} y1={p[1] + Math.sin(a) * r0} x2={p[0] + Math.cos(a) * r1} y2={p[1] + Math.sin(a) * r1} stroke={NEGRO} strokeWidth={30} strokeLinecap="round" />;
      })}
      {Array.from({length: n}, (_, k) => {
        const a = (k / n) * Math.PI * 2 + frame * 0.012;
        const r0 = radio * (0.52 + (k % 2) * 0.08) * e;
        const r1 = radio * (0.86 + (k % 3) * 0.1) * e;
        return <line key={k} x1={p[0] + Math.cos(a) * r0} y1={p[1] + Math.sin(a) * r0} x2={p[0] + Math.cos(a) * r1} y2={p[1] + Math.sin(a) * r1} stroke={color} strokeWidth={14} strokeLinecap="round" />;
      })}
    </svg>
  );
};

// el apretón de manos: la manga celeste del papá y la dorada del buzo
export const Apreton: React.FC<{desde: number; hasta: number; cy?: number}> = ({desde, hasta, cy = 900}) => {
  const frame = useCurrentFrame();
  if (frame < desde || frame >= hasta) return null;
  const e = sp(frame, desde, 11, 230);
  const junta = interpolate(e, [0, 1], [420, 0]);
  const sacude = frame > desde + 7 ? Math.sin((frame - desde - 7) * 0.95) * 34 * Math.exp(-(frame - desde - 7) / 22) : 0;
  const B = 15;
  const brazo = (lado: number, manga: string) => (
    <g transform={`translate(${540 + lado * junta} ${cy + sacude}) scale(${lado} 1)`}>
      {/* la manga viene de afuera y de abajo */}
      <g transform="rotate(14)">
        <rect x={-760} y={-92} width={610} height={184} rx={40} fill={manga} stroke={NEGRO} strokeWidth={B} />
        <rect x={-200} y={-104} width={74} height={208} rx={24} fill={manga} stroke={NEGRO} strokeWidth={B} />
        {/* la mano */}
        <path d="M -128 -78 L 40 -86 Q 122 -84 128 -22 L 132 52 Q 128 96 70 96 L -128 84 Z" fill="#F4C9A2" stroke={NEGRO} strokeWidth={B} strokeLinejoin="round" />
        <path d="M -30 -84 Q 20 -150 78 -120 Q 104 -100 70 -74" fill="#F4C9A2" stroke={NEGRO} strokeWidth={B} strokeLinejoin="round" />
        {[-34, 6, 46].map((y) => (
          <path key={y} d={`M 96 ${y} L 132 ${y + 2}`} stroke={NEGRO} strokeWidth={10} strokeLinecap="round" />
        ))}
      </g>
    </g>
  );
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, scale: 0.9 + e * 0.1}}>
      {brazo(-1, '#8FB7E0')}
      {brazo(1, '#E3A93F')}
    </svg>
  );
};

// monedas que saltan desde un punto
export const Monedas: React.FC<{desde: number; hasta: number; p: [number, number]; n?: number}> = ({desde, hasta, p, n = 16}) => {
  const frame = useCurrentFrame();
  if (frame < desde || frame >= hasta) return null;
  const t = frame - desde;
  return (
    <>
      {Array.from({length: n}, (_, k) => {
        const a = -Math.PI / 2 + ((k / (n - 1)) - 0.5) * 2.6;
        const v = 30 + ((k * 37) % 17);
        const x = p[0] + Math.cos(a) * v * t * 0.9;
        const y = p[1] + Math.sin(a) * v * t + 1.5 * t * t;
        const tam = 100 + ((k * 13) % 44);
        return (
          <div key={k} style={{position: 'absolute', left: x, top: y, width: tam, height: tam, translate: '-50% -50%', borderRadius: '50%', background: '#F2C14E', border: `8px solid ${NEGRO}`, boxShadow: `0 6px 0 ${NEGRO}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FUENTE, fontWeight: 900, fontSize: tam * 0.56, color: '#8A5A12', scale: `${Math.abs(Math.cos(t * 0.35 + k))} 1`}}>
            $
          </div>
        );
      })}
    </>
  );
};

// el final: el día, la plata y lo que falta
export const Marcador: React.FC<{desde: number; dia: number; meta: string; de: number; deDesde: number; lleva?: number; total?: number}> = ({desde, dia, meta, de, deDesde, lleva = 0, total = 3000}) => {
  const frame = useCurrentFrame();
  if (frame < desde) return null;
  const e = sp(frame, desde, 10, 260);
  const e2 = sp(frame, desde + 7, 12, 220);
  const e3 = sp(frame, deDesde, 11, 240);
  return (
    <div style={{position: 'absolute', top: 150, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24}}>
      <div style={{fontFamily: LETRAS.alta, fontSize: 290, lineHeight: 0.86, color: ORO, WebkitTextStroke: `28px ${NEGRO}`, paintOrder: 'stroke fill', textShadow: `0 22px 0 ${NEGRO}`, scale: 1.5 - e * 0.5, opacity: Math.min(1, e * 3)}}>DÍA {dia}</div>
      <div style={{scale: e3, marginTop: -6, fontFamily: LETRAS.alta, fontSize: 150, lineHeight: 0.9, color: '#FFFFFF', WebkitTextStroke: `20px ${NEGRO}`, paintOrder: 'stroke fill', textShadow: `0 14px 0 ${NEGRO}`, rotate: '-3deg'}}>DE {de}</div>
      <div style={{scale: e2, width: 860, background: '#FFFFFF', border: `10px solid ${NEGRO}`, borderRadius: 40, boxShadow: `0 12px 0 ${NEGRO}`, padding: '26px 34px 30px'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontFamily: FUENTE, fontWeight: 900, color: NEGRO}}>
          <span style={{fontSize: 84, lineHeight: 1}}>USD {lleva.toLocaleString('es-AR')}</span>
          <span style={{fontSize: 46, lineHeight: 1, color: '#6b675e'}}>de {meta}</span>
        </div>
        <div style={{marginTop: 20, height: 46, borderRadius: 23, border: `8px solid ${NEGRO}`, background: '#EDE7D8', overflow: 'hidden'}}>
          <div style={{width: Math.max(14, Math.round((Math.min(lleva, total) / total) * 784 * Math.min(1, e2))), height: '100%', background: ORO}} />
        </div>
      </div>
    </div>
  );
};
