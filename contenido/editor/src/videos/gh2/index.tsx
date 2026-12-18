// GH2 "No te las puedo mandar" (11/11/2026): la historia de Pedro, arrancando por el problema. Variante de GH1 para
// probar qué gancho pega más.
//   la caja que se cierra con "No te las puedo mandar" · los comentarios reales · el envío que se pone rojo · "ALGO
//   MEJOR" sobre la cámara rápida del escritorio · +80 sobre locales reales · la ciudad donde casi nadie la tiene · la
//   guía web · 10 QR + USD 27 · reel: Comentá GUÍA / anuncio: Tocá el botón
// Arranque rehecho el 12/11/2026 (Pedro: "el hook fueron 3 segundos de 2 clips malos, la gente se fue"): antes, la
// caja cerrándose (no se veía la placa) y 3,3 s de comentarios chiquitos scrolleando. Ahora, un clip por pedazo de
// frase (~1 s) y la placa a la vista desde el cuadro 0: la mesa llena de placas · las cuatro placas paradas · los
// comentarios grandes · el globo con los países · el toque en la placa · y sigue el globo del envío.
// Voz: MODELO=eleven_v4 TEMPO=1.2 PAUSA=0.38 node crudo-narrado.mjs gh2/reel colo (y gh2/anuncio)
import React from 'react';
import {AbsoluteFill, Easing, Sequence} from 'remotion';
import {cargarFuente} from '../../coloz/marca';
import {Subtitulos} from '../../coloz/Subtitulos';
import {SUBS_CELULAR} from '../r2/celular';
import {armarVoz, Corte, ROJO, s, Sonidos, Toma, Velo, Voz, type Datos} from '../rev/comun';
import {Comentarios, Envio, EscenaCiudad, FotoPlena, Globo, PuntosNegocios, Titulo} from '../ganuncios/escenas';
import {GuiaWeb} from '../ganuncios/guiaweb';
import {CierreGuia, Cuenta, ORO, Sello, type Version} from '../gh/escenas';
import datosReel from '../../../public/gh2/reel/colo/datos.json';
import datosAnuncio from '../../../public/gh2/anuncio/colo/datos.json';

const crear = (datos: Datos, version: Version) => {
  const V = armarVoz(datos, 6);
  const T = {
    puedo: V.dice(0, 'puedo') - 2,
    de: V.dice(1, 'de') - 2,
    que: V.dice(1, 'que') - 2,
    comentarios: V.nota(1) - 2,
    envio: V.nota(2) - 2,
    asi: V.nota(3) - 2, // el globo se va en "Así" (si no, queda quieto 1,3 s)
    mejor: V.dice(3, 'mejor') - 2,
    te: V.dice(3, 'te') - 2,
    como: V.dice(3, 'como') - 2,
    vendi: V.nota(4) - 2,
    ciudad: V.dice(4, 'y') - 2,
    guia: V.nota(5) - 2,
    cierre: V.nota(6) - 2,
  };
  const toca = V.dice(8, version === 'reel' ? 'comentá' : 'tocá');
  const TOMAS: [string, number, number, number][] = [
    ['crudos/45-mesa.mp4', 0, T.puedo, 0], // cuadro 0 (la portada): la mesa llena de placas de colores
    ['crudos/42n-cuatro.mp4', T.puedo, T.comentarios, 2.0], // "puedo mandar": la Google negra nítida al medio
    ['crudos/45-toque.mp4', T.que, T.envio, 0.2], // "que quiere estas tarjetas": el celu va a la placa
    ['gh/dia2.mp4', T.asi, T.te, 1.5], // "algo mejor": la cámara rápida del escritorio
    ['gh/dia2.mp4', T.te, T.como, 14.0],
    ['gh/dia2.mp4', T.como, T.vendi, 6.5], // (no 26,5 a 39: se ven los chips redondos)
    ['crudos/47-mostrador.mp4', T.vendi, V.dice(4, 'vendí') - 2, 0.2], // "En Argentina ya vendí más de 100" (el toque ya va en el arranque: un clip de ese local por video)
    ['rev/r1-local.mp4', V.dice(4, '100') - 2, T.ciudad, 0],
  ];
  const WEB = ['01-inicio', '05-pasos', 'p02', 'p04', 'p07'].map((n) => `guia/web/${n}.jpg`);
  const CAMBIOS = [V.dice(5, 'paso'), V.dice(5, 'paso', 1), V.dice(5, 'cero'), V.dice(5, 'primera')];
  const CLAVES = ['mandar', 'países', 'caro', 'mejor', 'vos', 'escritorio', 'Argentina', '100', 'nadie', 'guía', 'cero', 'primera', 'venta'];
  const PALABRAS = V.subtitulos([0, 6, 7, 8]); // "No te las puedo mandar" ya va en el título
  const SONIDOS: [number, string, number][] = [
    [T.puedo, 'whip', 0.12],
    [V.dice(0, 'mandar'), 'punch', 0.08],
    [T.comentarios, 'whoosh', 0.14],
    [T.de, 'woosh-grave', 0.14],
    ...[2, 5, 8, 11, 14].map((d): [number, string, number] => [T.de + d, 'tic', 0.08]),
    [T.que, 'shutter-modern', 0.08],
    [T.envio, 'woosh-grave', 0.15],
    [V.dice(2, 'caro'), 'record-scratch', 0.09],
    [T.asi, 'fahhh', 0.1],
    [T.te, 'shutter-modern', 0.08],
    [T.como, 'whip', 0.12],
    [T.vendi, 'whoosh', 0.14],
    [V.dice(4, 'vendí') - 2, 'shutter-modern', 0.08],
    [V.dice(4, '100') + 3, 'cha-ching', 0.12],
    [T.ciudad, 'woosh-grave', 0.14],
    [V.dice(4, 'nadie'), 'ding', 0.08],
    [T.guia, 'whoosh', 0.15],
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
        {TOMAS.map(([src, d, h, i], k) => <Toma key={k} src={src} desde={d} hasta={h} inicio={i} />)}
        <FotoPlena src="rev/clientes/american-cotton.webp" desde={V.dice(4, 'vendí') - 2} hasta={V.dice(4, '100') - 2} />
        <Velo />
        <Titulo hasta={T.comentarios} renglones={[['No te las', 96], ['puedo mandar', 124, true, ROJO]]} />
        <Sequence from={T.comentarios} durationInFrames={T.de + 2 - T.comentarios}>
          <Comentarios desde={0} hasta={T.de + 2 - T.comentarios} zoom={1.6} />
        </Sequence>
        <Globo
          desde={T.de}
          hasta={T.que + 2}
          focos={[{f: T.de, lat: 4, lon: -80, zoom: 0.95}]}
          pines={[['mx', T.de + 2], ['co', T.de + 5], ['pe', T.de + 8], ['cl', T.de + 11], ['us', T.de + 14]]}
        />
        <Globo
          desde={T.envio}
          hasta={T.asi + 2}
          focos={[
            {f: T.envio, lat: -8, lon: -72, zoom: 0.92},
            {f: T.mejor, lat: 4, lon: -84, zoom: 0.92},
          ]}
          pines={[['ar', T.envio + 2], ['mx', V.dice(2, 'envío') + 14]]}
          arco={{de: 'ar', a: 'mx', desde: V.dice(2, 'envío'), hasta: V.dice(2, 'caro') + 10}}
        >
          <Envio desde={V.dice(2, 'envío')} caro={V.dice(2, 'caro')} top={330} />
        </Globo>
        <Sello en={V.dice(3, 'mejor')} hasta={T.te + 4} texto="ALGO MEJOR" color={ORO} top={330} />
        <Cuenta desde={T.vendi + 2} hasta={T.ciudad} llega={V.dice(4, '100') + 3} valor={100} abajo="vendidas en Argentina" />
        <EscenaCiudad
          desde={T.ciudad}
          hasta={T.guia + 2}
          claves={[
            {f: T.ciudad, p: [30, 72, 62], t: [0, 0, 0], fov: 40},
            {f: T.guia, p: [12, 60, 64], t: [0, 0, -2], fov: 40, e: Easing.out(Easing.quad)},
          ]}
        >
          <PuntosNegocios desde={V.dice(4, 'tu') - 4} tienen={V.dice(4, 'nadie')} />
        </EscenaCiudad>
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

        <Corte en={T.comentarios} />
        <Corte en={T.de} />
        <Corte en={T.envio} />
        <Corte en={T.asi} />
        <Corte en={T.vendi} />
        <Corte en={T.ciudad} />
        <Corte en={T.guia} />
        <Corte en={T.cierre} />

        <Subtitulos
          palabras={PALABRAS}
          doradas={CLAVES}
          y={1420}
          alturas={[
            {desde: s(T.comentarios), hasta: s(T.de), y: SUBS_CELULAR},
            {desde: s(T.de), hasta: s(T.que), y: 1600},
            {desde: s(T.que), hasta: s(T.envio), y: 780},
            {desde: s(T.envio), hasta: s(T.asi), y: 1600},
            {desde: s(T.guia), hasta: s(T.cierre), y: 1490},
          ]}
        />
        <Voz src={`gh2/${version}/colo/voz.wav`} inicio={V.inicio} />
        <Sonidos lista={SONIDOS} />
      </AbsoluteFill>
    );
  };
  return {Componente, duracion: V.duracion / 30};
};

const reel = crear(datosReel as Datos, 'reel');
const anuncio = crear(datosAnuncio as Datos, 'anuncio');
export const GH2Reel = reel.Componente;
export const DURACION_GH2_REEL = reel.duracion;
export const GH2Anuncio = anuncio.Componente;
export const DURACION_GH2_ANUNCIO = anuncio.duracion;
