import React from 'react';
import {AbsoluteFill, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {TAPA} from './zonas';
import type {Imagen} from './tipos';

// Cae desde arriba como una notificación del celu, rebota y queda apenas torcida.
const Una: React.FC<{i: Imagen}> = ({i}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const dur = Math.round((i.hasta - i.desde) * fps);
  const entra = spring({frame, fps, config: {damping: 11, stiffness: 190}});
  const aparece = interpolate(frame, [0, 3], [0, 1], {extrapolateRight: 'clamp'});
  const sale = interpolate(frame, [dur - 6, dur], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{alignItems: 'center'}}>
      <Img
        src={staticFile(i.archivo)}
        style={{
          position: 'absolute',
          top: i.y,
          width: i.ancho ?? 1080 - 2 * TAPA.costado,
          borderRadius: 38,
          boxShadow: '0 26px 70px rgba(0,0,0,0.6)',
          opacity: Math.min(aparece, sale),
          transform: `translateY(${(1 - entra) * -160}px) scale(${0.72 + 0.28 * entra}) rotate(${(1 - entra) * -5 - 1.2}deg)`,
        }}
      />
    </AbsoluteFill>
  );
};

export const Imagenes: React.FC<{imagenes: Imagen[]}> = ({imagenes}) => {
  const {fps} = useVideoConfig();
  return (
    <>
      {imagenes.map((i, k) => (
        <Sequence key={k} from={Math.round(i.desde * fps)} durationInFrames={Math.round((i.hasta - i.desde) * fps)}>
          <Una i={i} />
        </Sequence>
      ))}
    </>
  );
};
