import React, {useMemo} from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile} from 'remotion';
import {Camara} from './Camara';
import {Destellos, Gris} from './Clima';
import {Cronometro} from './Cronometro';
import {Gancho} from './Gancho';
import {GuiaTikTok} from './GuiaTikTok';
import {Iconos} from './Iconos';
import {Imagenes} from './Imagenes';
import {COLOR, cargarFuente} from './marca';
import {Marcador} from './Marcador';
import {Sonidos} from './Sonidos';
import {Subtitulos, type Palabra} from './Subtitulos';
import {Textos} from './Textos';
import type {Plan} from './tipos';

cargarFuente();

export const VideoColoz: React.FC<{plan: Plan; palabras: Palabra[]}> = ({plan, palabras}) => {
  // Lo que se dice antes de `subsDesde` ya está escrito en el gancho. La palabra que se está diciendo justo ahí aparece en ese momento.
  const subs = useMemo(() => {
    const desde = (plan.subsDesde ?? 0) * 1000;
    return palabras.filter((w) => w.endMs > desde).map((w) => (w.startMs < desde ? {...w, startMs: desde} : w));
  }, [palabras, plan.subsDesde]);
  return (
    <AbsoluteFill style={{backgroundColor: COLOR.negro}}>
      <Camara tomas={plan.camara}>
        <Gris tramos={plan.grises ?? []}>
          {/* A pantalla completa aunque el crudo sea más grande que 1080 × 1920 (así el zoom no se ve blando). */}
          <OffthreadVideo src={staticFile(plan.crudo)} volume={plan.volumenVoz ?? 1} style={{width: '100%', height: '100%'}} />
        </Gris>
      </Camara>
      {plan.destellos ? <Destellos destellos={plan.destellos} /> : null}
      <Subtitulos palabras={subs} doradas={plan.doradas} y={plan.subsY} alturas={plan.subsAlturas} escala={plan.subsEscala} />
      {plan.iconos ? <Iconos iconos={plan.iconos} /> : null}
      {plan.marcador ? <Marcador datos={plan.marcador} /> : null}
      {plan.gancho ? <Gancho datos={plan.gancho} /> : null}
      <Textos textos={plan.textos} />
      {plan.imagenes ? <Imagenes imagenes={plan.imagenes} /> : null}
      {plan.cronometro ? <Cronometro datos={plan.cronometro} /> : null}
      <Sonidos sonidos={plan.sonidos} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};
