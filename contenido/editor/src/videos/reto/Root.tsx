// La entrada de la serie "El trato" (14/11/2026). Aparte de Root.tsx, RootReels.tsx y la de "Si abriera un…", para no pisarse con otro chat.
import React from 'react';
import {Composition} from 'remotion';
import {DURACION_RETO_DIA1, RetoDia1} from './index';
import {DURACION_RETO_TOMA, RetoToma} from './toma';
import {DURACION_RETO_DIA2, RetoDia2} from '../reto2/index';
import {DURACION_RETO_DIA3, RetoDia3} from '../reto3/index';
import {DURACION_RETO_DIA4, RetoDia4} from '../reto4/index';
import {DURACION_RETO_DIA5, RetoDia5} from '../reto5/index';

export const RootReto: React.FC = () => (
  <>
    <Composition id="reto-dia1" component={RetoDia1} durationInFrames={Math.round(DURACION_RETO_DIA1 * 30)} fps={30} width={1080} height={1920} />
    {/* la misma historia en una sola toma: la cámara viaja por la casa sin cortes */}
    <Composition id="reto-dia1-toma" component={RetoToma} durationInFrames={Math.round(DURACION_RETO_TOMA * 30)} fps={30} width={1080} height={1920} />
    <Composition id="reto-dia2" component={RetoDia2} durationInFrames={Math.round(DURACION_RETO_DIA2 * 30)} fps={30} width={1080} height={1920} />
    <Composition id="reto-dia3" component={RetoDia3} durationInFrames={Math.round(DURACION_RETO_DIA3 * 30)} fps={30} width={1080} height={1920} />
    <Composition id="reto-dia4" component={RetoDia4} durationInFrames={Math.round(DURACION_RETO_DIA4 * 30)} fps={30} width={1080} height={1920} />
    <Composition id="reto-dia5" component={RetoDia5} durationInFrames={Math.round(DURACION_RETO_DIA5 * 30)} fps={30} width={1080} height={1920} />
  </>
);
