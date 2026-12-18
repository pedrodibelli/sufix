import React from 'react';
import {Audio, Sequence, staticFile, useVideoConfig} from 'remotion';
import type {Sonido} from './tipos';

export const Sonidos: React.FC<{sonidos: Sonido[]}> = ({sonidos}) => {
  const {fps} = useVideoConfig();
  return (
    <>
      {sonidos.map((s, k) => (
        <Sequence key={k} from={Math.max(0, Math.round(s.en * fps))} durationInFrames={s.dur ? Math.max(1, Math.round(s.dur * fps)) : undefined}>
          <Audio src={staticFile(`sfx/${s.sfx}.wav`)} volume={s.vol ?? 0.45} />
        </Sequence>
      ))}
    </>
  );
};
