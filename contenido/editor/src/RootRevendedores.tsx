import React from 'react';
import {Composition} from 'remotion';
import {DURACION_R3, R3} from './videos/r3';
import {DURACION_R4, R4} from './videos/r4';
import {DURACION_R5, R5} from './videos/r5';

const FPS = 30;

// los anuncios de revendedores (los mismos del Root)
export const RootRevendedores: React.FC = () => (
  <>
    <Composition id="r3" component={R3} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_R3 * FPS)} />
    <Composition id="r4" component={R4} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_R4 * FPS)} />
    <Composition id="r5" component={R5} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_R5 * FPS)} />
  </>
);
