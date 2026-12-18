// HECHO POR hacer-reels.mjs: el G1 para reel ("Comentá ..." en lugar del botón). No editar a mano: se cambia
// src/videos/g1 y se vuelve a correr "node hacer-reels.mjs g1".
// G1 "¿Querés aprender a fabricar estas tarjetas NFC desde cero?" (4/11/2026), anuncio de la guía para otros países:
// el producto. Voz de Juan Carlos (latina, Eleven v4) leída de corrido (MODELO=eleven_v4 node crudo-narrado.mjs g1 juancarlos).
//   el toque real con el título (portada) · los clientes · el toque y el QR reales · Google Maps: el que tiene más
//   reseñas sube · la grilla de clientes · el bodegón 553 → 640 · el escritorio · la guía · cierre
// 6/11/2026, Pedro: sin "Y son simples. Un chip y una placa impresa, sin máquinas" (del bodegón pasa a "Yo las fabrico").
// Se cortó de la voz aprobada (no se generó de nuevo): out/g1-juancarlos.mp3 sigue siendo la toma entera, así que
// crudo-narrado.mjs ya no coincide con guion.json; si alguna vez se rehace la voz, borrar ese mp3 antes.
// Al 1,1 desde el 6/11/2026 (Pedro: "un poquito lento"): la voz cortada se aceleró con atempo y los tiempos de
// datos.json se dividieron por 1,1 (la copia de antes en out/g1-voz-1.0-sin-simples.wav).
// Render: npx remotion render g1 ../material/guia/G1.mp4 --gl=angle
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {cargarFuente} from '../../coloz/marca';
import {Subtitulos} from '../../coloz/Subtitulos';
import {SUBS_CELULAR, Telefono} from '../r2/celular';
import {PantallaResenas} from '../rev/pantallas';
import {armarVoz, CELESTE, Corte, s, Sonidos, Toma, Velo, Voz, type Datos} from '../rev/comun';
import {Cierre10, FotoPlena, GrillaClientes, PantallaMaps, Titulo} from '../ganuncios/escenas';
import {GuiaWeb} from '../ganuncios/guiaweb';
import datos from '../../../public/g1/juancarlos-reel/datos.json';

const V = armarVoz(datos as Datos, 6);
export const DURACION_G1_REEL = V.duracion / 30;

const T = {
  toque: 0,
  fotos: V.nota(1),
  pelu: V.dice(1, 'y'),
  nfc: V.dice(1, 'El') - 2,
  qr: V.dice(1, 'o'),
  maps: V.nota(2),
  grilla: V.nota(3),
  bodegon: V.dice(3, 'Un') - 2,
  mesa: V.nota(4),
  guia: V.dice(4, 'en') - 2,
  cierre: V.nota(5) - 2,
};
// la guía web (6/11/2026, Pedro: "la guía ya no es un PDF"): las pantallas de verdad en celulares, una por pedazo de la frase
const WEB = ['01-inicio', '02-pvc', '03-stand', '04-laser', 'p04', 'p05', '05-pasos'].map((n) => `guia/web/${n}.jpg`);
const ense = V.dice(4, 'enseño') - 4;
const CAMBIOS = [ense, ense + 10, ense + 20, V.dice(4, 'país') - 4, V.dice(4, 'país') + 6, V.dice(4, 'de') - 4];

const CLAVES = ['fabricar', 'restaurantes', 'peluquerías', 'celular', 'QR', 'Google', 'estrellas', 'más', 'clientes', 'cada', '87', 'fabrico', 'guía', 'país', 'cero'];
const PALABRAS = V.subtitulos([0, 5]);

const SONIDOS: [number, string, number][] = [
  [54, 'tic', 0.12],
  [96, 'ding', 0.1],
  [T.fotos, 'whoosh', 0.15],
  [T.pelu, 'whip', 0.12],
  [T.nfc, 'chasquido', 0.15],
  [V.dice(1, 'celular'), 'tic', 0.12],
  [T.qr, 'whoosh', 0.14],
  [V.dice(1, 'QR') - 6, 'ding', 0.1],
  [T.maps, 'woosh-grave', 0.15],
  [V.dice(2, 'estrellas'), 'tic', 0.12],
  [V.dice(2, 'más'), 'whoosh', 0.1],
  [V.dice(2, 'clientes'), 'ding', 0.1],
  [T.grilla, 'whip', 0.14],
  [T.bodegon, 'whoosh', 0.15],
  [V.dice(3, '87') + 18, 'cha-ching', 0.1],
  [T.mesa, 'chasquido', 0.15],
  [T.guia, 'whoosh', 0.15],
  ...CAMBIOS.map((c): [number, string, number] => [c, 'tic', 0.08]),
  [T.cierre, 'whip', 0.15],
  [V.dice(5, '10') + 16, 'cha-ching', 0.12],
  [V.dice(5, 'guía') - 3, 'tic', 0.12],
];

export const G1Reel: React.FC = () => {
  cargarFuente();
  return (
    <AbsoluteFill style={{backgroundColor: '#0b0f1a'}}>
      <Toma src="crudos/45-toque.mp4" desde={T.toque} hasta={T.fotos} inicio={0.4} />
      <FotoPlena src="crudos/52-mesas.jpg" desde={T.fotos} hasta={T.pelu} />
      <FotoPlena src="rev/clientes/microscalp.webp" desde={T.pelu} hasta={T.nfc} />
      <Toma src="crudos/47-nfc.mp4" desde={T.nfc} hasta={T.qr} inicio={1.0} />
      <Toma src="crudos/47-qr.mp4" desde={T.qr} hasta={T.maps} />
      <Velo />
      <Titulo hasta={T.fotos - 4} renglones={[['¿Querés aprender', 66], ['a fabricar', 128, true], ['estas tarjetas NFC', 66], ['desde cero?', 66]]} />

      <Telefono desde={T.maps} hasta={T.grilla} color={CELESTE} fondo={1}>
        <PantallaMaps desde={T.maps} estrellas={V.dice(2, 'estrellas')} sube={V.dice(2, 'más')} clientes={V.dice(2, 'clientes')} />
      </Telefono>
      <GrillaClientes desde={T.grilla} hasta={T.bodegon + 4} fotos={['rev/clientes/american-cotton.webp', 'rev/clientes/rikos.webp', 'rev/clientes/farmacia-artiga.webp', 'rev/clientes/farmacia-de-almeida.webp', 'rev/clientes/dulce-natural.webp']} />
      <Telefono desde={T.bodegon} hasta={T.mesa} color={CELESTE} fondo={1}>
        <PantallaResenas desde={T.bodegon} antes={V.dice(3, 'bodegón')} suma={V.dice(3, '87')} color={CELESTE} />
      </Telefono>
      <Toma src="guia/img_4476.mp4" desde={T.mesa} hasta={T.guia + 2} inicio={0.4} />
      <GuiaWeb desde={T.guia} hasta={T.cierre + 6} pantallas={WEB} cambios={CAMBIOS} rotulo="Guía paso a paso" />
      <Cierre10 desde={T.cierre} regalo={V.dice(5, '10')} toca={V.dice(5, 'comentá')} comenta={{clave: V.dice(5, 'guía'), sigue: V.dice(5, 'paso')}} />

      <Corte en={T.fotos} />
      <Corte en={T.nfc} />
      <Corte en={T.maps} />
      <Corte en={T.grilla} />
      <Corte en={T.mesa} />
      <Corte en={T.guia} />

      <Subtitulos
        palabras={PALABRAS}
        doradas={CLAVES}
        color={CELESTE}
        y={1420}
        alturas={[
          {desde: s(T.maps), hasta: s(T.grilla), y: SUBS_CELULAR},
          {desde: s(T.guia), hasta: s(T.cierre), y: 1490},
          {desde: s(T.bodegon), hasta: s(T.mesa), y: SUBS_CELULAR},
        ]}
      />
      <Voz src="g1/juancarlos-reel/voz.wav" inicio={V.inicio} />
      <Sonidos lista={SONIDOS} />
    </AbsoluteFill>
  );
};
