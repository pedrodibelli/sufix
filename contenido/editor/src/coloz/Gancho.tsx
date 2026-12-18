import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLOR, FUENTE, LETRAS} from './marca';
import type {Gancho as Datos} from './tipos';

// Los pares de letras: la fina para los renglones `chico` y la pesada para el resto.
const PARES: Record<NonNullable<Datos['par']>, {chica: React.CSSProperties; grande: React.CSSProperties}> = {
  cursiva: {
    chica: {fontFamily: LETRAS.cursiva, fontStyle: 'italic', fontWeight: 400},
    grande: {fontFamily: FUENTE, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '-0.025em'},
  },
  // La manuscrita va torcida y montada sobre la palabra alta; cada renglón alto lleva el tamaño que lo hace
  // ocupar el mismo ancho (`tam`), así quedan de alturas distintas y el bloque cierra parejo.
  bloque: {
    chica: {fontFamily: LETRAS.mano, fontWeight: 400, transform: 'rotate(-5deg)', marginBottom: '-0.22em', zIndex: 1},
    grande: {fontFamily: LETRAS.alta, fontWeight: 400, textTransform: 'uppercase', lineHeight: 0.9},
  },
  serif: {
    chica: {fontFamily: LETRAS.fina, fontWeight: 500, letterSpacing: '-0.01em'},
    grande: {fontFamily: LETRAS.serif, fontWeight: 400, textTransform: 'uppercase', letterSpacing: '-0.01em'},
  },
};

// El título del arranque, con la letra de los subtítulos: cada renglón cae cuando se dice y se queda hasta el corte.
// Los renglones que todavía no cayeron ya ocupan su lugar, así el bloque no salta.
export const Gancho: React.FC<{datos: Datos}> = ({datos}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  if (t >= datos.hasta) return null; // se va con el corte, sin esfumarse
  const par = datos.par ? PARES[datos.par] : null;

  return (
    <AbsoluteFill style={{alignItems: 'center'}}>
      {par ? (
        // Sin borde, el título necesita un fondo tranquilo: la parte de arriba de la toma se oscurece.
        <AbsoluteFill
          style={{background: 'linear-gradient(to bottom, rgba(14,14,12,0.86) 0%, rgba(14,14,12,0.7) 38%, rgba(14,14,12,0) 62%)'}}
        />
      ) : null}
      <div
        style={{
          position: 'absolute',
          top: datos.y ?? 320,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: par ? 0 : 4,
        }}
      >
        {datos.renglones.map((r, k) => {
          const desde = Math.round(r.en * fps);
          if (par) {
            // Con dos tipografías: sin borde, pegados, y cada renglón llega desenfocado y se enfoca.
            const p = interpolate(frame - desde, [0, 9], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
            const letra = r.chico ? par.chica : par.grande;
            return (
              <div
                key={k}
                style={{
                  fontSize: r.tam ?? (r.chico ? 72 : 140),
                  lineHeight: r.chico ? 1.02 : 0.98,
                  whiteSpace: 'nowrap',
                  color: r.dorado ? COLOR.dorado : '#FFFFFF',
                  textShadow: '0 6px 30px rgba(0,0,0,0.75), 0 2px 6px rgba(0,0,0,0.6)',
                  ...letra,
                  opacity: p,
                  filter: `blur(${(1 - p) * 22}px)`,
                  transform: `${letra.transform ?? ''} scale(${1.1 - 0.1 * p})`,
                }}
              >
                {r.texto}
              </div>
            );
          }
          const p = spring({frame: frame - desde, fps, config: {damping: 12, stiffness: 420}});
          return (
            <div
              key={k}
              style={{
                fontFamily: FUENTE,
                fontWeight: 800,
                fontSize: r.tam ?? 96,
                lineHeight: 1.04,
                letterSpacing: '-0.01em',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
                color: r.dorado ? COLOR.dorado : '#FFFFFF',
                WebkitTextStroke: `14px ${COLOR.negro}`,
                paintOrder: 'stroke fill',
                textShadow: '0 8px 22px rgba(0,0,0,0.55)',
                opacity: frame >= desde ? 1 : 0,
                transform: `scale(${1.4 - 0.4 * p}) rotate(${(1 - p) * (k % 2 ? 3 : -3)}deg)`,
              }}
            >
              {r.texto}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
