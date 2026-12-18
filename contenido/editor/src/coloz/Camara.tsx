import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import type {Toma} from './tipos';

// Mueve la "cámara" sobre el video: zoom suave, golpe de zoom o entrada con desenfoque.
export const Camara: React.FC<{tomas: Toma[]; children: React.ReactNode}> = ({tomas, children}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const toma = tomas.find((x) => t >= x.desde && t < x.hasta);

  let escala = 1;
  let desenfoque = 0;
  let corrido = 0; // % del ancho
  let [fx, fy] = toma?.foco ?? [50, 50];
  if (toma?.focoHasta) {
    // El foco se mueve de un punto a otro con el zoom puesto: la cámara pasa de una cosa a la otra.
    const p = interpolate(t, [toma.desde, toma.hasta], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.quad)});
    fx += (toma.focoHasta[0] - fx) * p;
    fy += (toma.focoHasta[1] - fy) * p;
  }
  if (toma) {
    const [a, b] = toma.zoom;
    const efecto = toma.efecto ?? 'suave';
    if (efecto === 'suave') {
      escala = interpolate(t, [toma.desde, toma.hasta], [a, b], {easing: Easing.inOut(Easing.quad)});
    } else if (efecto === 'golpe') {
      const p = spring({frame: frame - Math.round(toma.desde * fps), fps, config: {damping: 15, stiffness: 240}});
      escala = a + (b - a) * p;
    } else if (efecto === 'latigazo') {
      const p = interpolate(t - toma.desde, [0, 0.27], [0, 1], {
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.cubic),
      });
      escala = a + (b - a) * p;
      desenfoque = 12 * (1 - p);
      corrido = (toma.lado === 'izq' ? -1 : 1) * 10 * (1 - p);
    } else {
      const p = interpolate(t - toma.desde, [0, 0.3], [0, 1], {
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.cubic),
      });
      escala = a + (b - a) * p;
      desenfoque = 14 * (1 - p);
    }
  }

  return (
    // El latigazo corre todo de costado; mientras, se agranda lo justo para que no asome el fondo.
    <AbsoluteFill style={{transform: corrido ? `translateX(${corrido}%) scale(${1 + Math.abs(corrido) / 50})` : undefined}}>
      <AbsoluteFill
        style={{
          transform: `scale(${escala})`,
          transformOrigin: `${fx}% ${fy}%`,
          filter: desenfoque > 0.2 ? `blur(${desenfoque}px)` : undefined,
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
