import React from 'react';
import {AbsoluteFill, Composition, interpolate, useCurrentFrame} from 'remotion';
import {cargarFuente} from '../coloz/marca';
import {SUFIX, TITULOS} from './marca';
import {DURACION as DURACION_VOS_YO, VosYo} from './vos-yo';

// Prueba del motor (19/11/2026): 2 s con el nombre. Sirve para ver que renderiza en una compu nueva.
// Cada video de Sufix se suma acá como otra <Composition>.
const Prueba: React.FC = () => {
  cargarFuente();
  const f = useCurrentFrame();
  const entra = interpolate(f, [0, 12], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: SUFIX.crema, alignItems: 'center', justifyContent: 'center'}}>
      <div
        style={{
          fontFamily: TITULOS,
          fontWeight: 800,
          fontSize: 200,
          letterSpacing: '-0.03em',
          color: SUFIX.verde,
          opacity: entra,
          transform: `translateY(${(1 - entra) * 30}px)`,
        }}
      >
        Sufix
      </div>
    </AbsoluteFill>
  );
};

export const RootSufix: React.FC = () => (
  <>
    <Composition id="prueba-sufix" component={Prueba} durationInFrames={60} fps={30} width={1080} height={1920} />
    <Composition id="vos-yo" component={VosYo} durationInFrames={DURACION_VOS_YO} fps={30} width={1080} height={1920} />
  </>
);
