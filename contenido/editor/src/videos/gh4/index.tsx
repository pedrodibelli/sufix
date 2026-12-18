// GH4 "Le cambio el link sin tocarla" (11/11/2026): el gancho del reel que más anduvo (121.000 en Instagram, 5.093
// guardados, 31/10) llevado a la guía. La toma real del #53 (Pedro, 28/10: escanea → Kansas, cambia en el panel →
// Lucciano's, escanea → Lucciano's, apoya el celu → Lucciano's) con la velocidad atada a la voz nueva, sin cámara lenta.
//   la placa con el título · la toma con la pastilla "QR → destino" · locales reales · la ciudad donde casi nadie la
//   tiene · la guía web · 10 QR con este sistema + USD 27 · reel: Comentá GUÍA / anuncio: Tocá el botón
// Voz: MODELO=eleven_v4 TEMPO=1.2 PAUSA=0.38 node crudo-narrado.mjs gh4/reel colo (y gh4/anuncio)
import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {cargarFuente} from '../../coloz/marca';
import {Subtitulos} from '../../coloz/Subtitulos';
import {armarVoz, Corte, s, Sonidos, Toma, Velo, Voz, type Datos} from '../rev/comun';
import {EscenaCiudad, FotoPlena, PuntosNegocios, Titulo} from '../ganuncios/escenas';
import {GuiaWeb} from '../ganuncios/guiaweb';
import {CierreGuia, Destino, ORO, Sello, TomaTramos, type Version} from '../gh/escenas';
import datosReel from '../../../public/gh4/reel/colo/datos.json';
import datosAnuncio from '../../../public/gh4/anuncio/colo/datos.json';

const crear = (datos: Datos, version: Version) => {
  const V = armarVoz(datos, 6);
  const T = {
    toma: V.nota(1) - 2,
    negocios: V.nota(5) - 2,
    si: V.dice(5, 'si') - 2,
    tarjeta: V.dice(5, 'tarjeta') - 2,
    ciudad: V.nota(6) - 2,
    guia: V.nota(7) - 2,
    cierre: V.nota(8) - 2,
  };
  const toca = V.dice(10, version === 'reel' ? 'comentá' : 'tocá');
  // [segundo de crudos/53-toma.mp4, frame del video]: lo que pasa en la toma, atado a la palabra que lo dice
  const ANCLAS: [number, number][] = [
    [0.0, T.toma], // abre la cámara frente a la placa
    [0.63, V.dice(1, 'QR') + 4], // apunta al QR y toca el link
    [1.77, V.dice(1, 'restaurante')], // aparece Kansas
    [2.67, V.nota(2) - 2], // "Ahora…": la cámara va al monitor
    [4.93, V.dice(2, 'otro')], // elige Lucciano's en el panel
    [6.3, V.fin(2) + 2], // guarda
    [6.93, V.nota(3) - 2], // vuelve a la placa y abre la cámara
    [7.83, V.dice(3, 'nuevo') + 6], // toca el link
    [8.57, V.dice(3, 'otro')], // aparece Lucciano's
    [9.43, V.nota(4) - 2], // baja el celu
    [10.13, V.dice(4, 'celu') + 4], // el toque
    [10.83, V.dice(4, 'también')], // Lucciano's por el chip
    [11.55, T.negocios],
  ];
  const CLAVES = ['link', 'sin', 'tocarla', 'QR', 'restaurante', 'panel', 'otro', 'celu', 'también', 'negocios', 'compran', 'sirviendo', 'vos', 'ciudad', 'nadie', 'guía', 'fabricarlas', 'venderlas', 'cero'];
  const PALABRAS = V.subtitulos([8, 9, 10]);
  const WEB = ['01-inicio', '02-pvc', '05-pasos', 'p02', 'p07'].map((n) => `guia/web/${n}.jpg`);
  const CAMBIOS = [V.dice(7, 'enseño'), V.dice(7, 'fabricarlas'), V.dice(7, 'venderlas'), V.dice(7, 'cero')];
  const SONIDOS: [number, string, number][] = [
    [T.toma, 'whoosh', 0.13],
    [V.dice(1, 'QR') + 4, 'mouse-click', 0.12],
    [V.dice(1, 'restaurante'), 'ding', 0.08],
    [V.nota(2) - 2, 'whip', 0.12],
    [V.dice(2, 'otro'), 'mouse-click', 0.12],
    [V.nota(3) - 2, 'whip', 0.12],
    [V.dice(3, 'otro'), 'ding', 0.09],
    [V.dice(4, 'celu') + 4, 'pop', 0.1],
    [V.dice(4, 'también'), 'ding', 0.1],
    [T.negocios, 'whoosh', 0.14],
    [T.si, 'shutter-modern', 0.08],
    [V.dice(5, 'mañana'), 'punch', 0.07],
    [T.tarjeta, 'shutter-modern', 0.08],
    [T.ciudad, 'woosh-grave', 0.14],
    [V.dice(6, 'nadie'), 'ding', 0.08],
    [T.guia, 'whoosh', 0.15],
    ...CAMBIOS.map((c): [number, string, number] => [c, 'tic', 0.08]),
    [T.cierre, 'woosh-grave', 0.15],
    [V.dice(8, '27'), 'punch', 0.08],
    [V.dice(8, '10'), 'pop', 0.1],
    [V.dice(9, 'vendés'), 'whip', 0.12],
    [V.dice(9, '200') + 6, 'cha-ching', 0.12],
    [toca, version === 'reel' ? 'pop' : 'whoosh', 0.12],
  ];

  const Componente: React.FC = () => {
    cargarFuente();
    return (
      <AbsoluteFill style={{backgroundColor: '#0b0f1a'}}>
        <Toma src="crudos/45-placas.mp4" desde={0} hasta={T.toma} inicio={0.2} />
        <TomaTramos src="crudos/53-toma.mp4" anclas={ANCLAS} min={0.75} />
        <Toma src="rev/r1-local.mp4" desde={T.negocios} hasta={T.si} inicio={0} />
        <Toma src="crudos/47-pega-mostrador.mp4" desde={T.si} hasta={T.tarjeta} inicio={0} />
        <FotoPlena src="rev/clientes/microscalp.webp" desde={T.tarjeta} hasta={T.ciudad} />
        <Velo />
        <Titulo hasta={T.toma} renglones={[['Le cambio el link', 88], ['sin tocarla', 140, true]]} />
        <Destino
          desde={T.toma + 4}
          hasta={T.negocios}
          pasos={[
            {en: T.toma, que: 'QR', a: '?'},
            {en: V.dice(1, 'restaurante'), que: 'QR', a: 'Kansas'},
            {en: V.dice(2, 'otro'), que: 'QR', a: "Lucciano's"},
            {en: V.dice(4, 'celu') + 4, que: 'NFC', a: "Lucciano's"},
          ]}
        />
        <Sello en={V.dice(5, 'mañana')} hasta={T.ciudad} texto="SIN REIMPRIMIR" color={ORO} top={330} tam={110} />
        <EscenaCiudad
          desde={T.ciudad}
          hasta={T.guia + 2}
          claves={[
            {f: T.ciudad, p: [30, 72, 62], t: [0, 0, 0], fov: 40},
            {f: T.guia, p: [12, 60, 64], t: [0, 0, -2], fov: 40, e: Easing.out(Easing.quad)},
          ]}
        >
          <PuntosNegocios desde={V.dice(6, 'ciudad') - 4} tienen={V.dice(6, 'nadie')} />
        </EscenaCiudad>
        <GuiaWeb desde={T.guia} hasta={T.cierre + 2} pantallas={WEB} cambios={CAMBIOS} rotulo="Guía paso a paso" />
        <CierreGuia
          desde={T.cierre}
          precio={V.dice(8, '27')}
          regalo={V.dice(8, '10')}
          vendes={V.dice(9, 'vendés')}
          llega={V.dice(9, '200') + 6}
          toca={toca}
          comenta={version === 'reel' ? {clave: V.dice(10, 'guía'), sigue: V.dice(10, 'paso')} : undefined}
        />

        <Corte en={T.toma} />
        <Corte en={T.negocios} />
        <Corte en={T.ciudad} />
        <Corte en={T.guia} />
        <Corte en={T.cierre} />

        <Subtitulos
          palabras={PALABRAS}
          doradas={CLAVES}
          y={1420}
          alturas={[
            {desde: s(T.toma), hasta: s(T.negocios), y: 600},
            {desde: s(T.guia), hasta: s(T.cierre), y: 1490},
          ]}
        />
        <Voz src={`gh4/${version}/colo/voz.wav`} inicio={V.inicio} />
        <Sonidos lista={SONIDOS} />
      </AbsoluteFill>
    );
  };
  return {Componente, duracion: V.duracion / 30};
};

const reel = crear(datosReel as Datos, 'reel');
const anuncio = crear(datosAnuncio as Datos, 'anuncio');
export const GH4Reel = reel.Componente;
export const DURACION_GH4_REEL = reel.duracion;
export const GH4Anuncio = anuncio.Componente;
export const DURACION_GH4_ANUNCIO = anuncio.duracion;
