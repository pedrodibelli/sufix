// G6b "Cuántas tarjetas" (10/11/2026), versión del G6 "La cuenta" para otros países, solo como reel de prueba de
// Instagram (Pedro: "no quiero que esa cuenta la vean mis seguidores que son dueños de locales o revendedores").
// Cambia el gancho: la cuenta al revés, desde la meta ("¿cuántas tarjetas para ganar 800 al mes?"). Los números son
// los mismos del G6 (hacerla, menos de USD 7; se vende a 25 o 30; casi dos por negocio; más de 700 el primer mes).
// Voz clonada de Pedro (colo, Eleven v4, TEMPO 1.2, PAUSA 0.38), con el "Comentá GUÍA" adentro del mismo pedido.
//   el abanico, la plata, cuatro placas (portada con la pregunta; Pedro, 10/11: el inicio con 10-mesa, r4-bolsillo y
//   Riko's era malísimo) · la cuenta arriba de las tomas, la plata,
//   la placa al mostrador, tres frentes de negocios, el toque · "+USD 700" · la ciudad y Google Maps de verdad · USD 27 · la guía web · cierre
// Render: npx remotion render src/index-reels.ts g6b-reel "../Videos/Por subir/Ideas de Claude/G6b - Cuántas tarjetas (reel).mp4" --gl=angle
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {cargarFuente} from '../../coloz/marca';
import {Subtitulos} from '../../coloz/Subtitulos';
import {armarVoz, Corte, Foto, s, Sonidos, Toma, Velo, Voz, type Datos} from '../rev/comun';
import {Cierre10, Contador, Precio, Titulo, UnaPaga} from '../ganuncios/escenas';
import {GuiaWeb} from '../ganuncios/guiaweb';
import {Pizarra} from '../ganuncios/nuevas';
import datos from '../../../public/g6b/colo/datos.json';

const V = armarVoz(datos as Datos, 6);
const T = {
  cuenta: V.nota(1) - 2,
  mes: V.nota(4) - 2,
  ciudad: V.nota(5) - 2,
  precio: V.nota(6) - 2,
  guia: V.dice(6, 'enseño') - 2,
  paga: V.nota(7) - 2,
  cierre: V.dice(7, 'Trae') - 2,
};
const TOMAS: [string, number, number, number][] = [
  ['crudos/10-pila.mp4', 0, V.dice(0, 'vender') - 2, 0.3], // "¿Cuántas tarjetas tenés que": el abanico
  ['crudos/10-plata.mp4', V.dice(0, 'vender') - 2, V.dice(0, 'Menos') - 2, 0], // "vender para ganar 800 al mes?": la plata
  ['crudos/42n-cuatro.mp4', V.dice(0, 'Menos') - 2, T.cuenta, 0.5], // "Menos de las que pensás": cuatro placas
  ['rev/r4-fila.mp4', T.cuenta, V.dice(1, 'vende') - 2, 0.2], // "Hacer una te cuesta…"
  ['rev/r1-local.mp4', V.dice(1, 'vende') - 2, V.nota(2) - 2, 0], // "se vende a 25 o 30": un local
  ['rev/r5-fila.mp4', V.nota(2) - 2, V.dice(2, 'así') - 2, 0.3], // "Te quedan unos 20 por tarjeta"
  ['rev/r4-mesa.mp4', V.dice(2, 'así') - 2, V.nota(3) - 2, 0.3], // "para 800 son 40 tarjetas al mes"
  ['crudos/45-pega-mostrador.mp4', V.nota(3) - 2, V.dice(3, 'o') - 2, 0], // "Cada negocio te compra casi dos"
  ['rev/r4-toque.mp4', V.dice(3, 'Uno') - 2, T.mes, 0.5], // "Uno por día hábil": el toque
  ['rev/r5-escritorio.mp4', T.mes, V.dice(4, 'hice') - 2, 0.3], // "Yo en mi primer mes en Argentina"
  ['rev/r4-caja.mp4', V.dice(4, 'hice') - 2, T.ciudad, 0], // "hice más de 700, así que la cuenta da"
  ['crudos/52-ciudad.mp4', T.ciudad, V.dice(5, 'negocios') - 2, 0], // "Y en tu ciudad hay miles de"
  ['crudos/52-maps.mp4', V.dice(5, 'negocios') - 2, T.precio + 2, 0.5], // "negocios que todavía no la tienen"
];
// fotos: "son 20 negocios" (tres frentes de verdad, uno por tercio)
const N20 = [V.dice(3, 'o') - 2, V.dice(3, 'Uno') - 2];
const tercio = (k: number) => Math.round(N20[0] + ((N20[1] - N20[0]) * k) / 3);
const FOTOS: [string, number, number, string][] = [
  ['crudos/52-frente-1.jpg', tercio(0), tercio(1), '50% 50%'],
  ['crudos/52-frente-2.jpg', tercio(1), tercio(2), '50% 50%'],
  ['crudos/52-frente-3.jpg', tercio(2), N20[1], '50% 50%'],
];
const WEB = ['01-inicio', '02-pvc', 'p07', '05-pasos'].map((n) => `guia/web/${n}.jpg`);
const CAMBIOS = [V.dice(6, 'fabricarlas'), V.dice(6, 'venderlas'), V.dice(6, 'cero')];

const CLAVES = ['menos', 'pensás', '700', 'Argentina', 'da', 'miles', 'negocios', 'todavía', '27', 'fabricarlas', 'venderlas', 'cero'];
const ms = (f: number) => (f / 30) * 1000 - 20;
// la pregunta va como título; la cuenta va escrita (sin subtítulos); el cierre, tampoco
const PALABRAS = V.subtitulos([1, 2, 3, 7]).filter((p) => p.startMs >= ms(V.dice(0, 'Menos')));

const SONIDOS: [number, string, number][] = [
  [8, 'cha-ching', 0.08],
  ...TOMAS.slice(1, 3).map(([, d]): [number, string, number] => [d, 'shutter-modern', 0.07]),
  ...FOTOS.slice(1).map(([, d]): [number, string, number] => [d, 'shutter-modern', 0.06]),
  [T.cuenta, 'woosh-grave', 0.14],
  [V.dice(1, '7') - 3, 'tic', 0.12],
  [V.dice(1, '25') - 3, 'tic', 0.12],
  [V.dice(2, '20') - 3, 'cha-ching', 0.08],
  [V.dice(2, '40') - 3, 'tic', 0.12],
  [V.dice(3, 'dos') - 3, 'tic', 0.12],
  [V.dice(3, '20') - 3, 'tic', 0.12],
  [V.dice(3, 'Uno') - 3, 'cha-ching', 0.12],
  [T.mes, 'whip', 0.14],
  [V.dice(4, '700'), 'ding', 0.1],
  [T.ciudad, 'whoosh', 0.14],
  [V.dice(5, 'negocios') - 2, 'shutter-modern', 0.07],
  [T.precio, 'woosh-grave', 0.14],
  [V.dice(6, '27'), 'punch', 0.08],
  [T.guia, 'whip', 0.14],
  ...CAMBIOS.map((c): [number, string, number] => [c, 'tic', 0.08]),
  [T.paga, 'whip', 0.14],
  [V.dice(7, 'pagaste'), 'ding', 0.12],
  [T.cierre, 'woosh-grave', 0.15],
  [V.dice(7, '10') + 16, 'cha-ching', 0.12],
  [V.dice(7, 'guía') - 3, 'tic', 0.12],
];

export const G6bReel: React.FC = () => {
  cargarFuente();
  return (
    <AbsoluteFill style={{backgroundColor: '#0b0f1a'}}>
      {TOMAS.map(([src, d, h, i]) => <Toma key={src} src={src} desde={d} hasta={h} inicio={i} />)}
      {FOTOS.map(([src, d, h, pos]) => <Foto key={src} src={src} desde={d} hasta={h} pos={pos} />)}
      <Velo />
      <Titulo hasta={V.dice(0, 'Menos') - 2} renglones={[['¿Cuántas tarjetas', 84], ['para ganar', 66], ['USD 800 al mes?', 110, true]]} />
      <Pizarra
        desde={T.cuenta}
        hasta={T.mes}
        renglones={[
          {en: V.dice(1, '7'), izq: 'Hacer una', der: 'menos de USD 7'},
          {en: V.dice(1, '25'), izq: 'Se vende a', der: 'USD 25 a 30'},
          {en: V.dice(2, '20'), izq: 'Te quedan', der: 'USD 20', verde: true},
          {en: V.dice(2, '40'), izq: 'Para USD 800', der: '40 tarjetas'},
          {en: V.dice(3, 'dos'), izq: 'Cada negocio', der: '× 2'},
          {en: V.dice(3, '20'), izq: 'Al mes', der: '20 negocios'},
          {en: V.dice(3, 'Uno'), izq: 'Por día hábil', der: '1 negocio', verde: true, grande: true},
        ]}
      />
      <Contador desde={T.mes} hasta={T.ciudad} arranca={V.dice(4, 'primer')} llega={V.dice(4, '700')} valor={700} arriba="Mi primer mes" />
      <Precio desde={T.precio} hasta={T.guia + 2} precio={V.dice(6, '27')} />
      <GuiaWeb desde={T.guia} hasta={T.paga + 2} pantallas={WEB} cambios={CAMBIOS} rotulo="Guía paso a paso" />
      <UnaPaga desde={T.paga} hasta={T.cierre + 2} tarjeta={T.paga + 2} guia={V.dice(7, 'vendas')} pagada={V.dice(7, 'pagaste')} />
      <Cierre10 desde={T.cierre} regalo={V.dice(7, '10')} toca={V.dice(7, 'comentá')} comenta={{clave: V.dice(7, 'guía'), sigue: V.dice(7, 'paso')}} />

      <Corte en={T.cuenta} />
      <Corte en={T.mes} />
      <Corte en={T.ciudad} />
      <Corte en={T.precio} />
      <Corte en={T.guia} />
      <Corte en={T.paga} />

      <Subtitulos palabras={PALABRAS} doradas={CLAVES} y={1420} alturas={[{desde: s(T.guia), hasta: s(T.paga), y: 1490}]} />
      <Voz src="g6b/colo/voz.wav" inicio={V.inicio} />
      <Sonidos lista={SONIDOS} />
    </AbsoluteFill>
  );
};
export const DURACION_G6B_REEL = V.duracion / 30;
