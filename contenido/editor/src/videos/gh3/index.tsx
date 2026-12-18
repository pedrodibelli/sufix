// GH3 "Lo vi en TikTok" (11/11/2026): la historia de Pedro desde el principio (la del CLAUDE.md madre: lo vio en
// TikTok, traerlo era carísimo, lo diseñó él y lo arma en su escritorio), sin contar cómo se fabrica.
//   "Lo vi en TikTok y lo hice yo" sobre la cámara rápida · el celu con el video en el feed · "CARÍSIMO" · los diseños
//   y el Día 1 · clientes reales con su rubro · el globo con Latinoamérica · la guía web · 10 QR + USD 27
// Voz: MODELO=eleven_v4 TEMPO=1.2 PAUSA=0.38 node crudo-narrado.mjs gh3/reel colo (y gh3/anuncio)
import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {cargarFuente} from '../../coloz/marca';
import {Subtitulos} from '../../coloz/Subtitulos';
import {SUBS_CELULAR} from '../r2/celular';
import {armarVoz, Corte, entre, s, Sonidos, Toma, Velo, Voz, type Datos} from '../rev/comun';
import {Enjambre, FotoPlena, Globo, Titulo} from '../ganuncios/escenas';
import {GuiaWeb} from '../ganuncios/guiaweb';
import {CierreGuia, Disenos, FeedTikTok, Rec, Rotulo, Sello, type Version} from '../gh/escenas';
import datosReel from '../../../public/gh3/reel/colo/datos.json';
import datosAnuncio from '../../../public/gh3/anuncio/colo/datos.json';

const crear = (datos: Datos, version: Version) => {
  const V = armarVoz(datos, 6);
  const T = {
    feed: V.dice(0, 'en') - 2,
    disene: V.nota(1) - 2,
    armo: V.dice(1, 'y') - 2,
    pila: V.dice(1, 'escritorio') - 2,
    clientes: V.nota(2) - 2,
    farmacias: V.dice(2, 'farmacias') - 2,
    tiendas: V.dice(2, 'tiendas') - 2,
    globo: V.nota(3) - 2,
    guia: V.nota(4) - 2,
    cierre: V.nota(5) - 2,
  };
  const toca = V.dice(7, version === 'reel' ? 'comentá' : 'tocá');
  const TOMAS: [string, number, number, number][] = [
    ['gh/dia1.mp4', 0, T.feed, 1.0], // la portada: la cámara rápida del Día 1 con el título
    ['gh/dia1.mp4', T.armo, T.pila, 3.2], // "y empecé a armarlas" (no 22 a 25 ni 30: se ve la hoja de chips)
    ['gh/dia1.mp4', T.pila, T.clientes, 26.3], // "en mi escritorio": la pila terminada
  ];
  const FOTOS: [string, number, number, string][] = [
    ['rev/clientes/la-casa-del-pueblo.webp', T.clientes, T.farmacias, 'RESTAURANTES'],
    ['rev/clientes/farmacia-artiga.webp', T.farmacias, T.tiendas, 'FARMACIAS'],
    ['rev/clientes/american-cotton.webp', T.tiendas, T.globo, 'TIENDAS DE ROPA'],
  ];
  const WEB = ['01-inicio', '02-pvc', '05-pasos', 'p04', 'p07'].map((n) => `guia/web/${n}.jpg`);
  const CAMBIOS = [V.dice(4, 'guía'), V.dice(4, 'hagas'), V.dice(4, 'país'), V.dice(4, 'paso')];
  const CLAVES = ['TikTok', 'carísimo', 'yo', 'escritorio', 'restaurantes', 'farmacias', 'ropa', 'Argentina', 'Latinoamérica', 'guía', 'país', 'paso'];
  // la frase de los rubros va sin subtítulos: la dicen las etiquetas doradas (si no, cada rubro sale dos veces)
  const PALABRAS = V.subtitulos([2, 5, 6, 7]);
  const SONIDOS: [number, string, number][] = [
    [T.feed, 'whoosh', 0.14],
    [V.dice(0, 'carísimo'), 'punch', 0.09],
    [T.disene, 'whip', 0.13],
    [T.armo, 'shutter-modern', 0.08],
    [T.pila, 'shutter-modern', 0.08],
    ...FOTOS.map(([, d]): [number, string, number] => [d, 'pop', 0.09]),
    [T.globo, 'woosh-grave', 0.15],
    ...(['ahora', 'escribe', 'gente', 'toda', 'latinoamérica', 'quiere'] as const).map((w): [number, string, number] => [V.dice(3, w), 'tic', 0.1]),
    [T.guia, 'whoosh', 0.15],
    ...CAMBIOS.map((c): [number, string, number] => [c, 'tic', 0.08]),
    [T.cierre, 'woosh-grave', 0.15],
    [V.dice(5, '27'), 'punch', 0.08],
    [V.dice(5, '10'), 'pop', 0.1],
    [V.dice(6, 'vendés'), 'whip', 0.12],
    [V.dice(6, '200') + 6, 'cha-ching', 0.12],
    [toca, version === 'reel' ? 'pop' : 'whoosh', 0.12],
  ];

  const Componente: React.FC = () => {
    cargarFuente();
    return (
      <AbsoluteFill style={{backgroundColor: '#0b0f1a'}}>
        {TOMAS.map(([src, d, h, i], k) => <Toma key={k} src={src} desde={d} hasta={h} inicio={i} />)}
        {FOTOS.map(([src, d, h]) => <FotoPlena key={src} src={src} desde={d} hasta={h} />)}
        <Velo />
        <Titulo hasta={T.feed} renglones={[['Lo vi en TikTok', 92], ['y lo hice yo', 124, true]]} />
        <Rec desde={0} hasta={T.feed} />
        <Rec desde={T.armo} hasta={T.clientes} />
        {/* el feed: entra en "en un video de TikTok" y se queda hasta "carísimo" */}
        <SecuenciaFeed desde={T.feed} hasta={T.disene} tapa={V.dice(0, 'carísimo')} />
        <Sello en={V.dice(0, 'carísimo')} hasta={T.disene} texto="CARÍSIMO" top={760} />
        <Disenos desde={T.disene} hasta={T.armo} />
        {FOTOS.map(([src, d, h, txt]) => <Rotulo key={src} en={d + 2} hasta={h} texto={txt} />)}
        <Globo
          desde={T.globo}
          hasta={T.guia + 2}
          focos={[
            {f: T.globo, lat: 20, lon: -96, zoom: 0.88},
            {f: V.dice(3, 'latinoamérica'), lat: -2, lon: -76, zoom: 0.92},
            {f: T.guia, lat: -8, lon: -72, zoom: 0.94},
          ]}
          pines={[['mx', V.dice(3, 'ahora')], ['co', V.dice(3, 'escribe')], ['pe', V.dice(3, 'gente')], ['ec', V.dice(3, 'toda')], ['cl', V.dice(3, 'latinoamérica')], ['us', V.dice(3, 'quiere')]]}
          extra={<Enjambre desde={V.dice(3, 'gente')} hasta={T.guia} caja={[-40, 25, -110, -60]} n={90} />}
        />
        <GuiaWeb desde={T.guia} hasta={T.cierre + 2} pantallas={WEB} cambios={CAMBIOS} rotulo="Guía paso a paso" />
        <CierreGuia
          desde={T.cierre}
          precio={V.dice(5, '27')}
          regalo={V.dice(5, '10')}
          vendes={V.dice(6, 'vendés')}
          llega={V.dice(6, '200') + 6}
          toca={toca}
          comenta={version === 'reel' ? {clave: V.dice(7, 'guía'), sigue: V.dice(7, 'paso')} : undefined}
        />

        <Corte en={T.feed} />
        <Corte en={T.disene} />
        <Corte en={T.clientes} />
        <Corte en={T.globo} />
        <Corte en={T.guia} />
        <Corte en={T.cierre} />

        <Subtitulos
          palabras={PALABRAS}
          doradas={CLAVES}
          y={1420}
          alturas={[
            {desde: s(T.feed), hasta: s(T.disene), y: SUBS_CELULAR},
            {desde: s(T.globo), hasta: s(T.guia), y: 1600},
            {desde: s(T.guia), hasta: s(T.cierre), y: 1490},
          ]}
        />
        <Voz src={`gh3/${version}/colo/voz.wav`} inicio={V.inicio} />
        <Sonidos lista={SONIDOS} />
      </AbsoluteFill>
    );
  };
  return {Componente, duracion: V.duracion / 30};
};

// el feed adentro de su tramo (FeedTikTok se dibuja desde el cuadro 0, como Comentarios)
const SecuenciaFeed: React.FC<{desde: number; hasta: number; tapa: number}> = ({desde, hasta, tapa}) => (
  <Sequence from={desde} durationInFrames={hasta - desde}>
    <FeedConTapa hasta={hasta - desde} tapa={tapa - desde} />
  </Sequence>
);
const FeedConTapa: React.FC<{hasta: number; tapa: number}> = ({hasta, tapa}) => {
  const f = useCurrentFrame();
  return <FeedTikTok desde={0} hasta={hasta} src="crudos/47-nfc.mp4" inicio={0.4} tapa={entre(f, tapa - 3, tapa + 3)} />;
};

const reel = crear(datosReel as Datos, 'reel');
const anuncio = crear(datosAnuncio as Datos, 'anuncio');
export const GH3Reel = reel.Componente;
export const DURACION_GH3_REEL = reel.duracion;
export const GH3Anuncio = anuncio.Componente;
export const DURACION_GH3_ANUNCIO = anuncio.duracion;
