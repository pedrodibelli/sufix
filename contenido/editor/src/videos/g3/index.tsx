// G3 "Por 27 dólares te enseño" (4/11/2026, rehecho), anuncio de la guía para otros países, para el que quiere
// revenderlas (Pedro: el de "después te dejo la reseña" era para dueños). Voz de Juan Carlos (latina, Eleven v4) leída
// de corrido (MODELO=eleven_v4 node crudo-narrado.mjs g3 juancarlos).
//   el escritorio con el título (portada) · tres clientes y "+USD 700" en el primer mes · el toque y el QR reales ·
//   el globo: me escriben de Latinoamérica, el envío es carísimo · el escritorio y la guía (censurada) · la ciudad
//   llena de negocios sin placa · una tarjeta paga la guía · la ciudad se llena de pines · cierre
// 6/11/2026, Pedro: el arranque era la toma del escritorio de 4,9 s y fotos de clientes; ahora cortes de ~1 s como el
// G3b y el G3c, uno por pedazo de la frase. Y la guía web en celulares en lugar de las hojas del PDF.
// Render: npx remotion render g3 "../material/guia/G3 - Por 27 dólares te enseño.mp4" --gl=angle
import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {cargarFuente} from '../../coloz/marca';
import {Subtitulos} from '../../coloz/Subtitulos';
import {armarVoz, CELESTE, Corte, Foto, s, Sonidos, Toma, Velo, Voz, type Datos} from '../rev/comun';
import {Cierre10, Contador, Envio, EscenaCiudad, Globo, PinesCiudad, PuntosNegocios, Titulo, UnaPaga} from '../ganuncios/escenas';
import {GuiaWeb} from '../ganuncios/guiaweb';
import datosJC from '../../../public/g3/juancarlos/datos.json';
import datosColo from '../../../public/g3/colo/datos.json';

// la voz de Juan Carlos (la de los anuncios del 4 al 7/11) o la clonada de Pedro (colo, desde el 7/11/2026)
const crear = (datos: Datos, voz: string) => {
  const V = armarVoz(datos, 6);

  const T = {
    primer: V.nota(1) - 2, // "Yo empecé en Argentina"
    negocios: V.nota(2) - 2,
    qr: V.dice(2, 'Google') - 2,
    globo: V.nota(3) - 2,
    mesa2: V.nota(4) - 2,
    guia: V.dice(4, 'fabricarlas') - 2,
    nicho: V.nota(5) - 2,
    paga: V.dice(5, 'Con') - 2,
    zona: V.nota(6) - 2,
    cierre: V.dice(6, 'Trae') - 2,
  };
  // el gancho: [toma o foto (.jpg), hasta (frame), inicio (s)]
  const GANCHO: [string, number, number][] = [
    ['guia/img_4253.jpg', V.dice(0, 'dólares') - 2, 0], // "Por 27": el escritorio lleno de placas, desde lejos
    ['rev/r1-caja.mp4', V.dice(0, 'fabricar') - 2, 0.5], // "dólares te enseño a": un pedido a la caja
    ['crudos/43n-pila.mp4', V.dice(0, 'estas') - 2, 0], // "fabricar y vender": la pila de placas
    ['crudos/42n-cuatro.mp4', V.dice(0, 'NFC') + 4, 0.3], // "estas tarjetas NFC": los cuatro diseños
    ['crudos/45-mesa.mp4', T.primer, 0], // la pausa: las filas de placas en la mesa
    ['rev/r1-local.mp4', V.dice(1, 'y') - 2, 1.0], // "Yo empecé en Argentina": un local con la placa
    ['crudos/47-pega-mostrador.mp4', V.dice(1, 'vendí') - 2, 0], // "y en mi primer mes": pegada en un mostrador
    ['crudos/10-plata.mp4', T.negocios, 0.1], // "vendí más de 700 dólares": la plata
  ];
  // la guía web: "fabricarlas" Armalas, "en tu país" el inicio, las opciones y en "lo que hago yo" la B ("Lo que hago yo")
  const WEB = ['p04', '01-inicio', '03-stand', '04-laser', '02-pvc'].map((n) => `guia/web/${n}.jpg`);
  const CAMBIOS = [V.dice(4, 'país') - 4, V.dice(4, 'con') - 2, V.dice(4, 'con') + 8, V.dice(4, 'hago') - 8];

  const CLAVES = ['27', 'fabricar', 'vender', 'Argentina', '700', 'dólares', 'negocios', 'clientes', 'Google', 'segundos', 'Latinoamérica', 'carísimo', 'país', 'tendencia', 'explotó', 'zona', 'explote'];
  // sin subtítulos en el título, en "una tarjeta paga la guía" (va escrito en grande) ni en el cierre
  const ms = (f: number) => (f / 30) * 1000 - 20;
  const PALABRAS = V.subtitulos([0]).filter((p) => (p.startMs < ms(V.dice(5, 'Con')) || p.startMs >= ms(V.nota(6))) && p.startMs < ms(V.dice(6, 'Trae')));

  const SONIDOS: [number, string, number][] = [
    ...GANCHO.slice(0, -1).map(([, hasta]): [number, string, number] => [hasta, 'shutter-modern', 0.08]),
    [V.dice(1, '700'), 'cha-ching', 0.1],
    [T.negocios, 'chasquido', 0.15],
    [T.negocios + 42, 'tic', 0.12],
    [T.qr, 'whoosh', 0.1],
    [T.globo, 'woosh-grave', 0.15],
    [V.dice(3, 'Latinoamérica'), 'tic', 0.1],
    [V.dice(3, 'carísimo'), 'record-scratch', 0.08],
    [T.mesa2, 'whip', 0.14],
    [T.guia, 'whoosh', 0.15],
    ...CAMBIOS.map((c): [number, string, number] => [c, 'tic', 0.08]),
    [T.nicho, 'woosh-grave', 0.14],
    [T.paga, 'whip', 0.14],
    [T.paga + 2, 'tic', 0.12],
    [V.dice(5, 'vendas'), 'tic', 0.12],
    [V.dice(5, 'ya'), 'ding', 0.12],
    [T.zona, 'whoosh', 0.14],
    [V.dice(6, 'zona'), 'tic', 0.1],
    [T.cierre, 'woosh-grave', 0.15],
    [V.dice(6, '10') + 16, 'cha-ching', 0.12],
  ];

  const Componente: React.FC = () => {
    cargarFuente();
    return (
      <AbsoluteFill style={{backgroundColor: '#0b0f1a'}}>
        {GANCHO.map(([src, hasta, inicio], k) => {
          const desde = k ? GANCHO[k - 1][1] : 0;
          return src.endsWith('.jpg') ? <Foto key={src} src={src} desde={desde} hasta={hasta} /> : <Toma key={src} src={src} desde={desde} hasta={hasta} inicio={inicio} />;
        })}
        <Toma src="crudos/47-nfc.mp4" desde={T.negocios} hasta={T.qr} inicio={0.6} />
        <Toma src="crudos/47-qr.mp4" desde={T.qr} hasta={T.globo} inicio={0.3} />
        <Toma src="guia/img_4474.mp4" desde={T.mesa2} hasta={T.guia + 2} inicio={0.8} />
        <Velo />
        <Titulo hasta={T.primer - 2} renglones={[['Por', 70], ['USD 27', 150, true], ['te enseño a fabricar', 56], ['y vender estas tarjetas', 56]]} />
        <Contador desde={V.dice(1, 'primer') - 8} hasta={T.negocios} arranca={V.dice(1, 'primer')} llega={V.dice(1, '700')} valor={700} arriba="Mi primer mes" />

        <Globo
          desde={T.globo}
          hasta={T.mesa2 + 2}
          focos={[
            {f: T.globo, lat: -4, lon: -80, zoom: 0.95},
            {f: T.mesa2, lat: 2, lon: -76, zoom: 0.95},
          ]}
          pines={[
            ['mx', V.dice(3, 'Latinoamérica')], ['co', V.dice(3, 'Latinoamérica') + 3], ['pe', V.dice(3, 'Latinoamérica') + 6], ['cl', V.dice(3, 'Latinoamérica') + 9],
            ['ar', V.dice(3, 'mande') - 6],
          ]}
          arco={{de: 'ar', a: 'mx', desde: V.dice(3, 'mande'), hasta: V.dice(3, 'pero') + 10}}
        >
          <Envio desde={V.dice(3, 'pero')} caro={V.dice(3, 'carísimo')} top={330} />
        </Globo>
        <GuiaWeb desde={T.guia} hasta={T.nicho + 2} pantallas={WEB} cambios={CAMBIOS} rotulo="Guía paso a paso" />
        <EscenaCiudad
          desde={T.nicho}
          hasta={T.paga + 2}
          claves={[
            {f: T.nicho, p: [-28, 72, 64], t: [0, 0, 0], fov: 40},
            {f: T.paga, p: [-10, 60, 66], t: [0, 0, -2], fov: 40, e: Easing.out(Easing.quad)},
          ]}
        >
          <PuntosNegocios desde={V.dice(5, 'nicho') - 4} tienen={99999} />
        </EscenaCiudad>
        <UnaPaga desde={T.paga} hasta={T.zona + 2} tarjeta={T.paga + 2} guia={V.dice(5, 'vendas')} pagada={V.dice(5, 'ya')} />
        <EscenaCiudad
          desde={T.zona}
          hasta={T.cierre + 6}
          claves={[
            {f: T.zona, p: [1.6, 4.2, 14.5], t: [0, 3, 3.8], fov: 50},
            {f: T.zona + 45, p: [10, 52, 50], t: [0, 0, 2], fov: 40, e: Easing.inOut(Easing.cubic)},
            {f: T.cierre + 6, p: [6, 64, 56], t: [0, 0, 0], fov: 40},
          ]}
        >
          <PinesCiudad desde={V.dice(6, 'zona')} hasta={V.dice(6, 'explote')} />
        </EscenaCiudad>
        <Cierre10 desde={T.cierre} regalo={V.dice(6, '10')} toca={V.dice(6, 'tocá')} />

        <Corte en={T.negocios} />
        <Corte en={T.globo} />
        <Corte en={T.mesa2} />
        <Corte en={T.guia} />
        <Corte en={T.nicho} />
        <Corte en={T.paga} />
        <Corte en={T.zona} />

        <Subtitulos palabras={PALABRAS} doradas={CLAVES} color={CELESTE} y={1420} alturas={[{desde: s(T.guia), hasta: s(T.nicho), y: 1490}]} />
        <Voz src={voz} inicio={V.inicio} />
        <Sonidos lista={SONIDOS} />
      </AbsoluteFill>
    );
  };
  return {Componente, duracion: V.duracion / 30};
};
const jc = crear(datosJC as Datos, 'g3/juancarlos/voz.wav');
const colo = crear(datosColo as Datos, 'g3/colo/voz.wav');
export const G3 = jc.Componente;
export const DURACION_G3 = jc.duracion;
export const G3Colo = colo.Componente;
export const DURACION_G3_COLO = colo.duracion;
