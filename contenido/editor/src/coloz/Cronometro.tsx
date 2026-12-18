import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLOR, FUENTE} from './marca';
import type {Cronometro as Datos} from './tipos';

const GRIS = '#8E8C84';

// Cada carácter en su celda de ancho fijo: los números corren sin que el cartel tiemble.
const Cifra: React.FC<{c: string}> = ({c}) => (
  <span style={{display: 'inline-block', width: c === ',' ? '0.3em' : '0.6em', textAlign: 'center'}}>{c}</span>
);

const Tilde: React.FC = () => (
  <svg width="30" height="30" viewBox="0 0 24 24" style={{marginRight: 12, marginBottom: -4}}>
    <circle cx="12" cy="12" r="12" fill={COLOR.dorado} />
    <path d="M6.5 12.5l3.6 3.6 7.4-7.6" stroke={COLOR.negro} strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Cronómetro real: cuenta los segundos del video entre `desde` y `hasta` y se queda clavado en dorado.
// El renglón de arriba va diciendo el paso que se está viendo.
export const Cronometro: React.FC<{datos: Datos}> = ({datos}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const aparece = datos.aparece ?? datos.desde;
  if (t < aparece) return null;

  const entra = spring({frame: frame - Math.round(aparece * fps), fps, config: {damping: 14, stiffness: 180}});
  const freno = spring({frame: frame - Math.round(datos.hasta * fps), fps, config: {damping: 9, stiffness: 220}});
  const listo = t >= datos.hasta;
  const corriendo = t >= datos.desde && !listo;
  const segundos = Math.min(Math.max(t - datos.desde, 0), datos.hasta - datos.desde);

  const paso = listo ? null : [...datos.pasos].reverse().find((p) => t >= p.desde);
  const desdePaso = listo ? datos.hasta : paso?.desde ?? aparece;
  const cambio = interpolate(t - desdePaso, [0, 0.2], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const numero = paso ? datos.pasos.indexOf(paso) + 1 : 0;

  return (
    <AbsoluteFill style={{alignItems: 'center'}}>
      <div
        style={{
          position: 'absolute',
          top: datos.y ?? 270,
          minWidth: 600,
          textAlign: 'center',
          fontFamily: FUENTE,
          background: 'rgba(14,14,12,0.93)',
          border: `3px solid ${listo ? COLOR.dorado : 'rgba(221,168,80,0.45)'}`,
          borderRadius: 40,
          padding: '20px 48px 16px',
          boxShadow: listo ? '0 0 70px rgba(221,168,80,0.4), 0 20px 60px rgba(0,0,0,0.5)' : '0 20px 60px rgba(0,0,0,0.5)',
          opacity: entra,
          transform: `translateY(${(1 - entra) * -40}px) scale(${listo ? 1.1 - 0.1 * freno : 1})`,
        }}
      >
        <div
          style={{
            fontWeight: 700,
            fontSize: 30,
            lineHeight: '38px',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
            color: listo ? COLOR.dorado : COLOR.doradoClaro,
            opacity: cambio,
            transform: `translateY(${(1 - cambio) * 10}px)`,
          }}
        >
          {listo ? (
            <>
              <Tilde />
              {datos.fin}
            </>
          ) : paso ? (
            <>
              <span style={{color: COLOR.dorado}}>{numero}</span>
              <span style={{color: GRIS}}> · </span>
              {paso.texto}
            </>
          ) : (
            datos.titulo
          )}
        </div>
        <div
          style={{
            fontWeight: 800,
            fontSize: 140,
            lineHeight: '142px',
            color: listo ? COLOR.dorado : corriendo ? COLOR.texto : GRIS,
          }}
        >
          {segundos
            .toFixed(2)
            .split('')
            .map((c, k) => (
              <Cifra key={k} c={c === '.' ? ',' : c} />
            ))}
          <span style={{fontSize: 56, fontWeight: 700, marginLeft: 14, color: listo ? COLOR.dorado : GRIS}}>seg</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
