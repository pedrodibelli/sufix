import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLOR, FUENTE} from './marca';
import {conDorado} from './Textos';
import type {Marcador as Datos, Resultado} from './tipos';

// Medidas de la pastilla (px de 1080 × 1920). Las casillas van a mano, sin medir el DOM: así el resultado
// grande sabe a dónde volar.
const ALTO = 88;
const BORDE = 26; // aire a los costados
const ROTULO = 200; // lugar del texto de la izquierda
const HUECO = 18; // entre el texto y las casillas
const D = 50; // diámetro de una casilla
const G = 14; // entre casillas
const SEPARA = 34; // entre los locales y una casilla extra (con su rayita)
const GRANDE = 230; // el resultado cuando cae en el medio de la pantalla
const QUIETO = 0.7; // segundos que se queda grande
const VUELO = 0.3; // segundos que tarda en llegar a su casilla

const FONDO: Record<Resultado, string> = {si: COLOR.verde, no: COLOR.rojo, nada: '#6B6962'};

// Tilde, cruz o raya. Se dibuja en 100 × 100 y se estira: es la misma en la casilla y en grande.
const Ficha: React.FC<{tipo: Resultado; tam: number; contorno?: boolean}> = ({tipo, tam, contorno}) => (
  <div
    style={{
      width: tam,
      height: tam,
      borderRadius: '50%',
      background: FONDO[tipo],
      boxShadow: contorno ? `0 0 0 ${tam * 0.05}px ${COLOR.negro}, 0 ${tam * 0.08}px ${tam * 0.2}px rgba(0,0,0,0.55)` : undefined,
    }}
  >
    <svg viewBox="0 0 100 100" width={tam} height={tam}>
      <path
        d={tipo === 'si' ? 'M27 53 L43 69 L74 33' : tipo === 'no' ? 'M32 32 L68 68 M68 32 L32 68' : 'M30 50 L70 50'}
        fill="none"
        stroke={tipo === 'si' ? COLOR.negro : '#FFFFFF'}
        strokeWidth={13}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

export const Marcador: React.FC<{datos: Datos}> = ({datos}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  if (t < datos.desde) return null;

  const arriba = datos.y ?? 430;
  const cuadro = (seg: number) => Math.round(seg * fps);
  const entra = spring({frame: frame - cuadro(datos.desde), fps, config: {damping: 14, stiffness: 180}});

  // Cada casilla extra abre su lugar cuando se activa: la pastilla se ensancha.
  const locales = datos.casillas.filter((c) => !c.extra).length;
  const abre = datos.casillas.map((c) => (c.extra ? spring({frame: frame - cuadro(c.activa), fps, config: {damping: 16, stiffness: 160}}) : 1));
  const anchoLocales = locales * D + (locales - 1) * G;
  const anchoExtras = datos.casillas.reduce((n, c, k) => n + (c.extra ? abre[k] * (SEPARA + D) : 0), 0);
  const ancho = BORDE + ROTULO + HUECO + anchoLocales + anchoExtras + BORDE;
  const izq = 540 - ancho / 2;
  const cy = arriba + ALTO / 2;
  let extras = 0;
  let local = 0;
  const cx = datos.casillas.map((c) => {
    const base = izq + BORDE + ROTULO + HUECO;
    if (!c.extra) return base + local++ * (D + G) + D / 2;
    return base + anchoLocales + extras++ * (SEPARA + D) + SEPARA + D / 2;
  });

  const rotulo = [...datos.rotulos].reverse().find((r) => t >= r.desde);
  const sube = rotulo ? spring({frame: frame - cuadro(rotulo.desde), fps, config: {damping: 18, stiffness: 260}}) : 0;

  return (
    <AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          left: izq,
          top: arriba,
          width: ancho,
          height: ALTO,
          boxSizing: 'border-box',
          borderRadius: 999,
          background: 'rgba(14,14,12,0.88)',
          border: '2px solid rgba(221,168,80,0.55)',
          boxShadow: '0 14px 40px rgba(0,0,0,0.45)',
          opacity: entra,
          transform: `translateY(${(1 - entra) * -50}px)`,
        }}
      />
      <div style={{position: 'absolute', inset: 0, opacity: entra, transform: `translateY(${(1 - entra) * -50}px)`}}>
        {rotulo ? (
          <div
            style={{
              position: 'absolute',
              left: izq + BORDE + 6,
              top: arriba,
              height: ALTO,
              display: 'flex',
              alignItems: 'center',
              fontFamily: FUENTE,
              fontWeight: 800,
              fontSize: 34,
              letterSpacing: '0.03em',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
              color: COLOR.doradoClaro,
              opacity: sube,
              transform: `translateY(${(1 - sube) * 16}px)`,
            }}
          >
            {conDorado(rotulo.texto)}
          </div>
        ) : null}
        {datos.casillas.map((c, k) => {
          const llego = t >= c.en + QUIETO + VUELO;
          const activa = t >= c.activa && !llego;
          const golpe = llego ? spring({frame: frame - cuadro(c.en + QUIETO + VUELO), fps, config: {damping: 9, stiffness: 300}}) : 1;
          const late = activa ? 0.5 + 0.5 * Math.sin((t - c.activa) * 7) : 0;
          return (
            <React.Fragment key={k}>
              {c.extra ? (
                <div
                  style={{
                    position: 'absolute',
                    left: cx[k] - D / 2 - SEPARA / 2 - 1,
                    top: cy - 20,
                    width: 2,
                    height: 40,
                    background: 'rgba(242,240,234,0.28)',
                    opacity: abre[k],
                  }}
                />
              ) : null}
              <div
                style={{
                  position: 'absolute',
                  left: cx[k] - D / 2,
                  top: cy - D / 2,
                  width: D,
                  height: D,
                  opacity: abre[k],
                  transform: `scale(${llego ? 1.45 - 0.45 * golpe : 1 + 0.07 * late})`,
                }}
              >
                {llego ? (
                  <Ficha tipo={c.resultado} tam={D} />
                ) : (
                  <div
                    style={{
                      width: D,
                      height: D,
                      boxSizing: 'border-box',
                      borderRadius: '50%',
                      border: activa ? `4px solid ${COLOR.dorado}` : '3px solid rgba(242,240,234,0.3)',
                      boxShadow: activa ? `0 0 ${10 + 14 * late}px rgba(221,168,80,${0.35 + 0.4 * late})` : undefined,
                    }}
                  />
                )}
              </div>
            </React.Fragment>
          );
        })}
      </div>
      {/* El resultado: cae grande en el medio, se queda un momento y vuela a su casilla. */}
      {datos.casillas.map((c, k) => {
        if (t < c.en || t >= c.en + QUIETO + VUELO) return null;
        const cae = spring({frame: frame - cuadro(c.en), fps, config: {damping: 11, stiffness: 300}});
        const v = interpolate(t, [c.en + QUIETO, c.en + QUIETO + VUELO], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.inOut(Easing.cubic),
        });
        const x = 540 + (cx[k] - 540) * v;
        const yGrande = c.y ?? datos.yGrande ?? 690;
        const y = yGrande + (cy - yGrande) * v;
        const tam = GRANDE + (D - GRANDE) * v;
        return (
          <div
            key={k}
            style={{
              position: 'absolute',
              left: x - tam / 2,
              top: y - tam / 2,
              opacity: Math.min(1, cae * 3),
              transform: `scale(${2.3 - 1.3 * cae}) rotate(${(1 - cae) * -14}deg)`,
            }}
          >
            <Ficha tipo={c.resultado} tam={tam} contorno />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
