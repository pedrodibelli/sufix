// La guía web en los anuncios (6/11/2026, Pedro: "la guía ya no es un PDF" y "que quede increíble"). En lugar de las
// hojas del PDF, celulares con las pantallas de verdad de q.coloznfc.com/guia (capturas-guia.mjs + .py: el título a la
// vista, lo demás borroso) que pasan en carrusel, uno por pedazo de la frase, y el del centro baja un poco como si lo
// recorrieras. Las de los costados se ven más chicas y oscuras, para que se note que son muchas.
import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {FUENTE} from '../../coloz/marca';
import {CELESTE, entre, sp} from '../rev/comun';

const FONDO = '#0b0f1a';
const ORO = '#DDA850';
// el celular: 520 x 1131 con 14 de marco; adentro la barra de estado (46) y la web a lo ancho (492 px = 390 de la página)
const CEL = {ancho: 520, alto: 1131, marco: 14, radio: 80, top: 250, estado: 46};
const PANTALLA = CEL.ancho - 2 * CEL.marco;
const ESCALA = PANTALLA / 1170; // las capturas son de 390 px por 3
const PASO = 460; // distancia entre celulares
const CAMBIO = 9; // frames que tarda en pasar al siguiente

// cuántos pasó: cada cambio suma de 0 a 1 mientras dura
const posicion = (f: number, cambios: number[]) =>
  cambios.reduce((p, c) => p + interpolate(f, [c, c + CAMBIO], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)}), 0);

const Celu: React.FC<{src: string; baja: number}> = ({src, baja}) => (
  <div
    style={{
      position: 'absolute', inset: 0, borderRadius: CEL.radio,
      background: 'linear-gradient(145deg, #2a2b2f, #0c0c0e 40%, #1b1c1f)',
      boxShadow: '0 0 0 2px rgba(255,255,255,.14), 0 60px 140px rgba(0,0,0,.7), inset 0 0 0 1px rgba(255,255,255,.06)',
    }}
  >
    <div style={{position: 'absolute', inset: CEL.marco, borderRadius: CEL.radio - CEL.marco, overflow: 'hidden', background: '#0E0E0C'}}>
      <Img src={staticFile(src)} style={{position: 'absolute', left: 0, top: CEL.estado, width: PANTALLA, translate: `0px ${-baja}px`}} />
      {/* la barra de estado, la isla y la barrita de abajo */}
      <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: CEL.estado, background: '#0E0E0C'}} />
      <div style={{position: 'absolute', top: 14, left: 40, fontFamily: FUENTE, fontWeight: 700, fontSize: 22, color: '#F2F0EA'}}>9:41</div>
      <div style={{position: 'absolute', top: 15, right: 34, display: 'flex', gap: 6, alignItems: 'center', color: '#F2F0EA'}}>
        <span style={{display: 'flex', gap: 3, alignItems: 'flex-end'}}>
          {[6, 9, 12, 15].map((h) => (
            <span key={h} style={{width: 4, height: h, borderRadius: 2, background: 'currentColor'}} />
          ))}
        </span>
        <span style={{width: 32, height: 16, borderRadius: 5, border: '2px solid currentColor', padding: 2, boxSizing: 'border-box'}}>
          <span style={{display: 'block', width: '78%', height: '100%', borderRadius: 2, background: 'currentColor'}} />
        </span>
      </div>
      <div style={{position: 'absolute', top: 12, left: '50%', width: 128, height: 36, marginLeft: -64, borderRadius: 18, background: '#000'}} />
      <div style={{position: 'absolute', bottom: 10, left: '50%', width: 150, height: 5, marginLeft: -75, borderRadius: 3, background: '#F2F0EA', opacity: 0.8}} />
    </div>
  </div>
);

export const GuiaWeb: React.FC<{desde: number; hasta: number; pantallas: string[]; cambios: number[]; rotulo?: string}> = ({desde, hasta, pantallas, cambios, rotulo = 'Todo esto trae la guía'}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < desde - 2 || f >= hasta) return null;
  const entra = sp(f, desde, fps, 14, 140);
  const pos = posicion(f, cambios);
  // cuándo quedó cada uno en el centro (para que baje desde ahí)
  const llega = [desde, ...cambios.map((c) => c + CAMBIO)];
  return (
    <AbsoluteFill style={{backgroundColor: FONDO, overflow: 'hidden'}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 70% 42% at 50% 44%, ${CELESTE}2a, transparent 70%)`}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse 30% 22% at 50% 46%, ${ORO}22, transparent 70%)`}} />
      <div
        style={{
          position: 'absolute', inset: 0, perspective: 2400,
          opacity: Math.min(1, entra * 1.4), translate: `0px ${(1 - entra) * 160}px`,
          scale: (0.9 + entra * 0.1) * interpolate(f, [desde, hasta], [1, 1.03]),
        }}
      >
        {pantallas.map((src, j) => {
          const d = j - pos;
          if (Math.abs(d) > 2.6) return null;
          const a = Math.min(Math.abs(d), 1);
          const baja = interpolate(f, [llega[j] ?? desde, (llega[j] ?? desde) + 45], [0, 70], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)});
          return (
            <div
              key={src}
              style={{
                position: 'absolute', left: 540 - CEL.ancho / 2, top: CEL.top, width: CEL.ancho, height: CEL.alto,
                transform: `translateX(${d * PASO}px) translateZ(${-Math.min(Math.abs(d), 2) * 320}px) rotateY(${Math.max(-1, Math.min(1, -d)) * 26}deg)`,
                zIndex: 100 - Math.round(Math.abs(d) * 10),
                filter: `brightness(${1 - a * 0.55})`,
                opacity: interpolate(Math.abs(d), [2, 2.6], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
              }}
            >
              <Celu src={src} baja={baja} />
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 160, textAlign: 'center', opacity: entre(f, desde + 6, desde + 14), translate: `0px ${(1 - entre(f, desde + 6, desde + 16)) * -20}px`}}>
        <span style={{display: 'inline-block', fontFamily: FUENTE, fontWeight: 900, fontSize: 40, letterSpacing: 1, textTransform: 'uppercase', color: '#0b1a33', background: CELESTE, padding: '10px 28px', borderRadius: 40}}>{rotulo}</span>
      </div>
    </AbsoluteFill>
  );
};
