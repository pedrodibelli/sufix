// La entrada de la serie "Si abriera un…" (12/11/2026). Aparte de Root.tsx y RootReels.tsx, para no pisarse con otro chat.
import React from 'react';
import {Composition} from 'remotion';
import {DURACION_SA1_REEL, SA1Reel} from './index';
import {DURACION_SA2_REEL, SA2Reel} from '../sa2/index';
import {DURACION_SA3_ANUNCIO, DURACION_SA3_REEL, SA3Anuncio, SA3Reel} from '../sa3/index';

const comp = (id: string, C: React.FC, dur: number) => <Composition id={id} component={C} durationInFrames={Math.round(dur * 30)} fps={30} width={1080} height={1920} />;
export const RootSA: React.FC = () => (
  <>
    {comp('sa1-reel', SA1Reel, DURACION_SA1_REEL)}
    {comp('sa2-reel', SA2Reel, DURACION_SA2_REEL)}
    {comp('sa3-reel', SA3Reel, DURACION_SA3_REEL)}
    {comp('sa3-anuncio', SA3Anuncio, DURACION_SA3_ANUNCIO)}
  </>
);
