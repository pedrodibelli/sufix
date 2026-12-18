// GH1 "Hace mes y medio" (11/11/2026), la idea de Pedro tal cual: "hace un mes y medio empecé a armar estas en mi
// escritorio sin saber que iba a vender una, hoy ya vendí más de 80, pero tengo un problema, no las puedo enviar al
// exterior porque el envío es carísimo, así que hice una guía completa para que cada uno pueda fabricarlas en su zona".
// "Más de 100" (Pedro, 11/11: había 95 piezas en Ventas y se suben cuando pasen las 100). Final del G6d (Pedro, 11/11):
// "cuesta 27, y encima trae 10 QR de regalo; si los vendés, son otros 200 dólares".
//   la cámara rápida del Día 1 con "● REC DÍA 1" · +80 sobre locales reales · "UN PROBLEMA" con la toma en gris · el
//   globo con los países que escriben y el envío que se pone rojo · la guía web · las ventas reales de la guía (México,
//   Colombia, Chile, Perú y EE. UU.) · 10 QR + USD 27 · reel: Comentá GUÍA / anuncio: Tocá el botón
// Voz: MODELO=eleven_v4 TEMPO=1.2 PAUSA=0.38 node crudo-narrado.mjs gh1/reel colo (y gh1/anuncio)
// Render: npx remotion render src/index-reels.ts gh1-reel "../Videos/Por subir/Ideas de Claude/GH1 - Hace mes y medio (reel).mp4" --gl=angle
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {cargarFuente} from '../../coloz/marca';
import {Subtitulos} from '../../coloz/Subtitulos';
import {armarVoz, Corte, s, Sonidos, Toma, Velo, Voz, type Datos} from '../rev/comun';
import {Envio, FotoPlena, Globo, Titulo} from '../ganuncios/escenas';
import {GuiaWeb} from '../ganuncios/guiaweb';
import {Avisos} from '../ganuncios/nuevas';
import {CierreGuia, Cuenta, Gris, Rec, Sello, type Version} from '../gh/escenas';
import datosReel from '../../../public/gh1/reel/colo/datos.json';
import datosAnuncio from '../../../public/gh1/anuncio/colo/datos.json';

const crear = (datos: Datos, version: Version) => {
  const V = armarVoz(datos, 6);
  const T = {
    escritorio: V.dice(0, 'escritorio') - 2,
    sin: V.dice(0, 'sin') - 2,
    vendi: V.nota(1) - 2,
    problema: V.nota(2) - 2,
    globo: V.nota(3) - 2,
    envio: V.dice(3, 'y') - 2,
    guia: V.nota(4) - 2,
    ventas: V.nota(5) - 2,
    cierre: V.nota(6) - 2,
  };
  const toca = V.dice(8, version === 'reel' ? 'comentá' : 'tocá');
  const TOMAS: [string, number, number, number][] = [
    ['gh/dia1.mp4', 0, V.dice(0, 'armar') - 2, 1.0], // la cámara rápida del Día 1
    ['gh/dia1.mp4', V.dice(0, 'armar') - 2, T.escritorio, 3.2], // (no 22 a 25 ni 30: se ve la hoja de chips)
    ['gh/dia2.mp4', T.escritorio, T.sin, 3.0], // "en mi escritorio": el escritorio con el monitor
    ['gh/dia1.mp4', T.sin, T.vendi, 26.3], // "sin saber si iba a vender una": la pila terminada
    ['crudos/47-nfc.mp4', T.vendi, V.dice(1, 'vendí') - 2, 0.8], // "Hoy ya vendí más de 80": locales reales
    ['rev/r1-local.mp4', V.dice(1, 'vendí') - 2, V.dice(1, '100') - 2, 0],
    ['gh/dia2.mp4', T.ventas, T.cierre + 2, 41.0], // las ventas de la guía, arriba de lo armado
  ];
  const WEB = ['01-inicio', '02-pvc', '03-stand', '05-pasos', 'p02', 'p07'].map((n) => `guia/web/${n}.jpg`);
  const CAMBIOS = [V.dice(4, 'completa'), V.dice(4, 'fabriques'), V.dice(4, 'ciudad'), V.dice(4, 'cero'), V.dice(4, 'primera')];
  const VENTAS: [string, number][] = [['México', V.dice(5, 'México')], ['Colombia', V.dice(5, 'Colombia')], ['Chile', V.dice(5, 'Chile')], ['Perú', V.dice(5, 'Perú')], ['Estados Unidos', V.dice(5, 'Estados')]];
  const CLAVES = ['mes', 'medio', 'escritorio', 'vender', '100', 'Argentina', 'problema', 'Latinoamérica', 'caro', 'guía', 'vos', 'ciudad', 'cero', 'primera', 'venta', 'México', 'Colombia', 'Chile', 'Perú', 'Estados', 'Unidos'];
  const PALABRAS = V.subtitulos([6, 7, 8]);
  const SONIDOS: [number, string, number][] = [
    [V.dice(0, 'armar') - 2, 'shutter-modern', 0.08],
    [T.escritorio, 'whip', 0.12],
    [T.sin, 'shutter-modern', 0.08],
    [T.vendi, 'whoosh', 0.14],
    [V.dice(1, 'vendí') - 2, 'shutter-modern', 0.08],
    [V.dice(1, '100') + 3, 'cha-ching', 0.12],
    [T.problema + 1, 'record-scratch', 0.1],
    [V.dice(2, 'problema'), 'punch', 0.09],
    [T.globo, 'woosh-grave', 0.15],
    ...(['escriben', 'toda', 'latinoamérica', 'mande'] as const).map((w): [number, string, number] => [V.dice(3, w), 'tic', 0.1]),
    [T.envio, 'whip', 0.14],
    [V.dice(3, 'caro'), 'tun', 0.12],
    [T.guia, 'whoosh', 0.15],
    ...CAMBIOS.map((c): [number, string, number] => [c, 'tic', 0.08]),
    [T.ventas, 'chasquido', 0.14],
    ...VENTAS.map(([, en]): [number, string, number] => [en - 2, 'ding', 0.07]),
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
        <FotoPlena src="rev/clientes/farmacia-de-almeida.webp" desde={V.dice(1, '100') - 2} hasta={T.problema} />
        <Gris desde={T.problema} hasta={T.globo}>
          <Toma src="crudos/10-pila.mp4" desde={T.problema} hasta={T.globo} inicio={0.3} />
        </Gris>
        <Velo />
        <Titulo hasta={T.sin} renglones={[['Hace mes y medio', 84], ['empecé con esto', 104, true]]} />
        <Rec desde={0} hasta={T.escritorio} />
        <Rec desde={T.sin} hasta={T.vendi} />
        <Cuenta desde={T.vendi + 2} hasta={T.problema} llega={V.dice(1, '100') + 3} valor={100} abajo="vendidas en Argentina" />
        <Sello en={V.dice(2, 'problema')} hasta={T.globo} texto="UN PROBLEMA" />
        <Globo
          desde={T.globo}
          hasta={T.envio + 2}
          focos={[
            {f: T.globo, lat: 18, lon: -95, zoom: 0.9},
            {f: V.dice(3, 'latinoamérica'), lat: 0, lon: -78, zoom: 0.92},
            {f: T.envio, lat: -4, lon: -76, zoom: 0.92},
          ]}
          pines={[['mx', V.dice(3, 'escriben')], ['co', V.dice(3, 'toda')], ['pe', V.dice(3, 'latinoamérica')], ['ec', V.dice(3, 'latinoamérica') + 4], ['cl', V.dice(3, 'latinoamérica') + 8], ['us', V.dice(3, 'mande')]]}
        />
        <Globo
          desde={T.envio}
          hasta={T.guia + 2}
          focos={[
            {f: T.envio, lat: -8, lon: -72, zoom: 0.92},
            {f: T.guia, lat: 4, lon: -84, zoom: 0.92},
          ]}
          pines={[['ar', T.envio + 2], ['mx', V.dice(3, 'envío') + 14]]}
          arco={{de: 'ar', a: 'mx', desde: V.dice(3, 'envío'), hasta: V.dice(3, 'caro') + 10}}
        >
          <Envio desde={V.dice(3, 'envío')} caro={V.dice(3, 'caro')} top={330} />
        </Globo>
        <GuiaWeb desde={T.guia} hasta={T.ventas + 2} pantallas={WEB} cambios={CAMBIOS} rotulo="Guía paso a paso" />
        <Avisos desde={T.ventas} hasta={T.cierre + 2} ventas={VENTAS} />
        <CierreGuia
          desde={T.cierre}
          precio={V.dice(6, '27')}
          regalo={V.dice(6, '10')}
          vendes={V.dice(7, 'vendés')}
          llega={V.dice(7, '200') + 6}
          toca={toca}
          comenta={version === 'reel' ? {clave: V.dice(8, 'guía'), sigue: V.dice(8, 'paso')} : undefined}
        />

        <Corte en={T.vendi} />
        <Corte en={T.globo} />
        <Corte en={T.guia} />
        <Corte en={T.ventas} />
        <Corte en={T.cierre} />

        <Subtitulos
          palabras={PALABRAS}
          doradas={CLAVES}
          y={1420}
          alturas={[
            {desde: s(T.globo), hasta: s(T.guia), y: 1600},
            {desde: s(T.guia), hasta: s(T.cierre), y: 1490},
          ]}
        />
        <Voz src={`gh1/${version}/colo/voz.wav`} inicio={V.inicio} />
        <Sonidos lista={SONIDOS} />
      </AbsoluteFill>
    );
  };
  return {Componente, duracion: V.duracion / 30};
};

const reel = crear(datosReel as Datos, 'reel');
const anuncio = crear(datosAnuncio as Datos, 'anuncio');
export const GH1Reel = reel.Componente;
export const DURACION_GH1_REEL = reel.duracion;
export const GH1Anuncio = anuncio.Componente;
export const DURACION_GH1_ANUNCIO = anuncio.duracion;
