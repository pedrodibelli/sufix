import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLOR} from './marca';
import type {Plan} from './tipos';

// La imagen pierde el color de a poco (lo rechazaron) y lo recupera de golpe en el corte.
export const Gris: React.FC<{tramos: NonNullable<Plan['grises']>; children: React.ReactNode}> = ({tramos, children}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const tramo = tramos.find((x) => t >= x.desde && t < x.hasta);
  const g = tramo ? interpolate(t, [tramo.desde, tramo.desde + 0.25], [0, 1], {extrapolateRight: 'clamp'}) : 0;
  return <AbsoluteFill style={{filter: g ? `grayscale(${g}) brightness(${1 - 0.14 * g}) contrast(${1 + 0.06 * g})` : undefined}}>{children}</AbsoluteFill>;
};

// Verde y rojo: un pulso de color en los bordes (una venta, un rechazo). Blanco: el flash de una foto.
export const Destellos: React.FC<{destellos: NonNullable<Plan['destellos']>}> = ({destellos}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  return (
    <>
      {destellos.map((d, k) => {
        const dur = d.color === 'blanco' ? 0.3 : 0.65;
        if (t < d.en || t >= d.en + dur) return null;
        const p = (t - d.en) / dur;
        if (d.color === 'blanco') return <AbsoluteFill key={k} style={{background: '#FFFFFF', opacity: 0.9 * (1 - p) ** 2}} />;
        const color = d.color === 'verde' ? COLOR.verde : COLOR.rojo;
        const fuerza = Math.min(1, p * 9) * (1 - p) ** 1.5;
        return <AbsoluteFill key={k} style={{boxShadow: `inset 0 0 240px 50px ${color}`, opacity: 0.85 * fuerza}} />;
      })}
    </>
  );
};
