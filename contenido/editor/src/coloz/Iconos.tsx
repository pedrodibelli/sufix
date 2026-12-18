import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import type {Icono} from './tipos';

// Un emoji que salta mientras se dice una palabra: entra con un rebote, queda apenas torcido y se va de golpe.
export const Iconos: React.FC<{iconos: Icono[]}> = ({iconos}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill>
      {iconos.map((ic, k) => {
        if (t < ic.en || t >= ic.hasta) return null;
        const p = spring({frame: frame - Math.round(ic.en * fps), fps, config: {damping: 9, stiffness: 260}});
        const sale = interpolate(t, [ic.hasta - 0.1, ic.hasta], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const tam = ic.tam ?? 170;
        return (
          <div
            key={k}
            style={{
              position: 'absolute',
              left: (ic.x ?? 540) - tam,
              top: ic.y - tam,
              width: tam * 2,
              height: tam * 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: tam,
              lineHeight: 1,
              fontFamily: '"Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif',
              filter: 'drop-shadow(0 10px 22px rgba(0,0,0,0.55))',
              opacity: sale,
              transform: `scale(${0.3 + 0.7 * p}) rotate(${(k % 2 ? 6 : -6) * p}deg)`,
            }}
          >
            {ic.emoji}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};