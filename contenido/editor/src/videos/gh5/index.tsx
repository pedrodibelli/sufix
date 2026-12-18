// GH5 "3 cosas que aprendí vendiendo +100 tarjetas NFC" (11/11/2026): el formato que más anduvo en Instagram (enseñar
// algo: "programar sin NFC Tools" 20.000, "le cambio el link" 121.000), con tomas reales de Pedro, sin contar cómo se
// fabrica (qué chip, imprenta, pegar o grabar): solo qué hace una buena tarjeta.
//   1 el chip: la comparación casera del 11/10 (la que falla y la que anda) · 2 NFC + QR: el escaneo del QR · 3 QR que
//   se cambia: la toma del #53 · la guía web · 10 QR con mi sistema + USD 27 · reel: Comentá GUÍA / anuncio: el botón
// Voz: MODELO=eleven_v4 TEMPO=1.2 PAUSA=0.38 node crudo-narrado.mjs gh5/reel colo (y gh5/anuncio)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {cargarFuente} from '../../coloz/marca';
import {Subtitulos} from '../../coloz/Subtitulos';
import {armarVoz, Corte, s, Sonidos, Toma, Velo, VERDE, Voz, type Datos} from '../rev/comun';
import {Titulo} from '../ganuncios/escenas';
import {GuiaWeb} from '../ganuncios/guiaweb';
import {CierreGuia, Punto, Sello, TomaTramos, type Version} from '../gh/escenas';
import datosReel from '../../../public/gh5/reel/colo/datos.json';
import datosAnuncio from '../../../public/gh5/anuncio/colo/datos.json';

const crear = (datos: Datos, version: Version) => {
  const V = armarVoz(datos, 6);
  const T = {
    pila: V.dice(0, 'vendiendo') - 2,
    uno: V.nota(1) - 2,
    bueno: V.nota(2) - 2,
    dos: V.nota(3) - 2,
    tres: V.nota(4) - 2,
    guia: V.nota(5) - 2,
    cierre: V.nota(6) - 2,
  };
  const toca = V.dice(8, version === 'reel' ? 'comentá' : 'tocá');
  const CLAVES = ['3', 'cosas', '100', 'chips', 'malo', 'justo', 'cansa', 'bueno', 'sin', 'tocarla', 'QR', 'afuera', 'cambiar', 'reimprimís', 'guía'];
  const PALABRAS = V.subtitulos([6, 7, 8]);
  const WEB = ['01-inicio', '05-pasos', 'p04', 'p07'].map((n) => `guia/web/${n}.jpg`);
  const CAMBIOS = [V.dice(5, 'cómo'), V.dice(5, 'venderlas'), V.dice(5, 'guía')];
  const SONIDOS: [number, string, number][] = [
    [T.pila, 'shutter-modern', 0.08],
    [T.uno, 'whoosh', 0.14],
    [V.dice(1, 'uno'), 'punch', 0.08],
    [V.dice(1, 'malo'), 'spongebob-fail', 0.06],
    [T.bueno, 'whip', 0.12],
    [V.dice(2, 'bueno'), 'ding', 0.09],
    [T.dos, 'whoosh', 0.14],
    [V.dice(3, 'dos'), 'punch', 0.08],
    [T.tres, 'whoosh', 0.14],
    [V.dice(4, 'tres'), 'punch', 0.08],
    [V.dice(4, 'reimprimís'), 'ding', 0.08],
    [T.guia, 'woosh-grave', 0.15],
    ...CAMBIOS.map((c): [number, string, number] => [c, 'tic', 0.08]),
    [T.cierre, 'woosh-grave', 0.15],
    [V.dice(6, '27'), 'punch', 0.08],
    [V.dice(6, '10'), 'pop', 0.1],
    [V.dice(7, 'vendés'), 'whip', 0.12],
    [V.dice(7, '200') + 6, 'cha-ching', 0.12],
    [toca, version === 'reel' ? 'pop' : 'whoosh', 0.12],
  ];

  const Componente: React.FC = () => {
    cargarFuente();
    return (
      <AbsoluteFill style={{backgroundColor: '#0b0f1a'}}>
        <Toma src="crudos/45-mesa.mp4" desde={0} hasta={T.pila} inicio={0.3} />
        <Toma src="gh/dia2.mp4" desde={T.pila} hasta={T.uno} inicio={44.0} />
        {/* 1: la comparación casera de chips (11/10/2026): la que falla y la que anda */}
        <TomaTramos src="gh/chips.mp4" anclas={[[6.2, T.uno], [17.0, T.bueno]]} />
        <TomaTramos src="gh/chips.mp4" anclas={[[21.5, T.bueno], [27.6, T.dos]]} />
        {/* 2: el QR escaneado */}
        <TomaTramos src="crudos/47-qr.mp4" anclas={[[0, T.dos], [6.0, T.tres]]} />
        {/* 3: el cambio de link del #53, del monitor hasta que aparece el otro restaurante */}
        <TomaTramos src="crudos/53-toma.mp4" anclas={[[2.67, T.tres], [4.93, V.dice(4, 'negocio')], [6.93, V.dice(4, 'link') + 4], [8.57, T.guia]]} min={0.75} />
        <Velo />
        <Titulo hasta={T.uno} renglones={[['3 cosas que aprendí', 80], ['vendiendo +100', 104, true], ['tarjetas NFC', 80]]} />
        <Punto en={V.dice(1, 'uno')} hasta={T.dos} n={1} titulo="El chip" />
        <Sello en={V.dice(1, 'malo')} hasta={T.bueno} texto="✕ CHIP MALO" top={540} tam={92} rot={-5} />
        <Sello en={V.dice(2, 'bueno')} hasta={T.dos} texto="✓ CHIP BUENO" color={VERDE} top={540} tam={92} rot={-5} />
        <Punto en={V.dice(3, 'dos')} hasta={T.tres} n={2} titulo="NFC + QR" />
        <Punto en={V.dice(4, 'tres')} hasta={T.guia} n={3} titulo="QR que se cambia" />
        <GuiaWeb desde={T.guia} hasta={T.cierre + 2} pantallas={WEB} cambios={CAMBIOS} rotulo="Guía paso a paso" />
        <CierreGuia
          desde={T.cierre}
          precio={V.dice(6, '27')}
          regalo={V.dice(6, '10')}
          vendes={V.dice(7, 'vendés')}
          llega={V.dice(7, '200') + 6}
          toca={toca}
          comenta={version === 'reel' ? {clave: V.dice(8, 'guía'), sigue: V.dice(8, 'paso')} : undefined}
        />

        <Corte en={T.uno} />
        <Corte en={T.dos} />
        <Corte en={T.tres} />
        <Corte en={T.guia} />
        <Corte en={T.cierre} />

        <Subtitulos
          palabras={PALABRAS}
          doradas={CLAVES}
          y={1420}
          alturas={[
            {desde: s(T.uno), hasta: s(T.guia), y: 1600},
            {desde: s(T.guia), hasta: s(T.cierre), y: 1490},
          ]}
        />
        <Voz src={`gh5/${version}/colo/voz.wav`} inicio={V.inicio} />
        <Sonidos lista={SONIDOS} />
      </AbsoluteFill>
    );
  };
  return {Componente, duracion: V.duracion / 30};
};

const reel = crear(datosReel as Datos, 'reel');
const anuncio = crear(datosAnuncio as Datos, 'anuncio');
export const GH5Reel = reel.Componente;
export const DURACION_GH5_REEL = reel.duracion;
export const GH5Anuncio = anuncio.Componente;
export const DURACION_GH5_ANUNCIO = anuncio.duracion;
