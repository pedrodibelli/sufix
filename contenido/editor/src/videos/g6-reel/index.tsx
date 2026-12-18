// HECHO POR hacer-reels.mjs: el G6 para reel ("Comentá ..." en lugar del botón). No editar a mano: se cambia
// src/videos/g6 y se vuelve a correr "node hacer-reels.mjs g6".
// G6 "La cuenta" (7/11/2026), anuncio de la guía para otros países, con la estructura del R5 que le gustó a Pedro: un
// guion de plata, una toma real por frase y la cuenta que se arma arriba, renglón por renglón. Los números son los del
// G4 (hacerla, menos de USD 7; se vende a 25 o 30), los de Pedro (cada local le compró casi dos: 30 piezas en 17
// locales) y su primer mes (más de USD 700). Voz clonada de Pedro (colo, Eleven v4, TEMPO 1.2).
//   la plata, las placas, la mesa (portada con la pregunta) · la cuenta arriba de las placas, el local, la instalación
//   · "+USD 700" · la ciudad sin placas · la tapa y USD 27 · la guía web · una tarjeta paga la guía · cierre
// Render: npx remotion render g6 "../Videos/Por subir/Ideas de Claude/G6 - La cuenta.mp4" --gl=angle
import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {cargarFuente} from '../../coloz/marca';
import {Subtitulos} from '../../coloz/Subtitulos';
import {armarVoz, CELESTE, Corte, s, Sonidos, Toma, Velo, Voz, type Datos} from '../rev/comun';
import {Cierre10, Contador, EscenaCiudad, Precio, PuntosNegocios, Titulo, UnaPaga} from '../ganuncios/escenas';
import {GuiaWeb} from '../ganuncios/guiaweb';
import {Pizarra} from '../ganuncios/nuevas';
import datos from '../../../public/g6/colo-reel/datos.json';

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
  ['crudos/10-plata.mp4', 0, V.dice(0, 'vendiendo') - 2, 0], // "¿Cuánto se gana": la plata
  ['crudos/10-pila.mp4', V.dice(0, 'vendiendo') - 2, V.dice(0, 'Te') - 2, 0.3], // "vendiendo estas tarjetas": el abanico
  ['crudos/45-mesa.mp4', V.dice(0, 'Te') - 2, V.dice(0, 'mis') - 2, 0.6], // "Te hago la cuenta": la mesa llena
  ['crudos/42n-cuatro.mp4', V.dice(0, 'mis') - 2, T.cuenta, 0.5], // "con mis números"
  ['crudos/45-paradas.mp4', T.cuenta, V.dice(1, 'vende') - 2, 0.2], // "Hacer una te cuesta…"
  ['rev/r1-local.mp4', V.dice(1, 'vende') - 2, V.nota(2) - 2, 0.2], // "se vende a 25 o 30": un local con la placa
  ['rev/r1-placas.mp4', V.nota(2) - 2, V.dice(2, 'cada') - 2, 0.6], // "Te quedan unos 20 dólares por tarjeta"
  ['crudos/47-mostrador.mp4', V.dice(2, 'cada') - 2, V.nota(3) - 2, 0.1], // "cada negocio te compra casi dos"
  ['crudos/45-instala.mp4', V.nota(3) - 2, V.dice(3, 'son') - 2, 1.2], // "Si cerrás un solo negocio por día": la instalación
  ['crudos/42n-toque.mp4', V.dice(3, 'son') - 2, T.mes, 0.8], // "son 40 dólares por día y unos 800 al mes"
  ['crudos/45-escritorio.mp4', T.mes, V.dice(4, 'hice') - 2, 0.4], // "Yo en mi primer mes en Argentina"
  ['rev/r1-caja.mp4', V.dice(4, 'hice') - 2, T.ciudad, 0], // "hice más de 700, así que la cuenta da"
];
const WEB = ['01-inicio', '02-pvc', 'p07', '05-pasos'].map((n) => `guia/web/${n}.jpg`);
const CAMBIOS = [V.dice(6, 'fabricarlas'), V.dice(6, 'venderlas'), V.dice(6, 'cero')];

const CLAVES = ['gana', 'cuenta', 'números', '700', 'Argentina', 'da', 'miles', 'negocios', 'todavía', '27', 'fabricarlas', 'venderlas', 'cero'];
const ms = (f: number) => (f / 30) * 1000 - 20;
// la pregunta va como título; la cuenta va escrita (sin subtítulos); el cierre, tampoco
const PALABRAS = V.subtitulos([1, 2, 3, 7]).filter((p) => p.startMs >= ms(V.dice(0, 'Te')));

const SONIDOS: [number, string, number][] = [
  [8, 'cha-ching', 0.08],
  ...TOMAS.slice(1, 4).map(([, d]): [number, string, number] => [d, 'shutter-modern', 0.07]),
  [T.cuenta, 'woosh-grave', 0.14],
  [V.dice(1, '7') - 3, 'tic', 0.12],
  [V.dice(1, '25') - 3, 'tic', 0.12],
  [V.dice(2, '20') - 3, 'cha-ching', 0.08],
  [V.dice(2, 'dos') - 3, 'tic', 0.12],
  [V.dice(3, '40') - 3, 'tic', 0.12],
  [V.dice(3, '800') - 3, 'cha-ching', 0.12],
  [T.mes, 'whip', 0.14],
  [V.dice(4, '700'), 'ding', 0.1],
  [T.ciudad, 'whoosh', 0.14],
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

export const G6Reel: React.FC = () => {
  cargarFuente();
  return (
    <AbsoluteFill style={{backgroundColor: '#0b0f1a'}}>
      {TOMAS.map(([src, d, h, i]) => <Toma key={src} src={src} desde={d} hasta={h} inicio={i} />)}
      <Velo />
      <Titulo hasta={V.dice(0, 'Te') - 2} renglones={[['¿Cuánto se gana', 84], ['vendiendo', 66], ['estas tarjetas?', 116, true]]} />
      <Pizarra
        desde={T.cuenta}
        hasta={T.mes}
        renglones={[
          {en: V.dice(1, '7'), izq: 'Hacerla', der: 'menos de USD 7'},
          {en: V.dice(1, '25'), izq: 'Se vende a', der: 'USD 25 a 30'},
          {en: V.dice(2, '20'), izq: 'Te quedan', der: 'USD 20', verde: true},
          {en: V.dice(2, 'dos'), izq: 'Cada negocio', der: '× 2'},
          {en: V.dice(3, '40'), izq: '1 negocio por día', der: 'USD 40', verde: true},
          {en: V.dice(3, '800'), izq: 'Al mes', der: 'USD 800', verde: true, grande: true},
        ]}
      />
      <Contador desde={T.mes} hasta={T.ciudad} arranca={V.dice(4, 'primer')} llega={V.dice(4, '700')} valor={700} arriba="Mi primer mes" />
      <EscenaCiudad
        desde={T.ciudad}
        hasta={T.precio + 2}
        claves={[
          {f: T.ciudad, p: [1.6, 4.2, 14.5], t: [0, 3, 3.8], fov: 50},
          {f: T.ciudad + 50, p: [12, 56, 54], t: [0, 0, 2], fov: 40, e: Easing.inOut(Easing.cubic)},
          {f: T.precio, p: [8, 66, 58], t: [0, 0, 0], fov: 40},
        ]}
      >
        <PuntosNegocios desde={V.dice(5, 'miles') - 6} tienen={99999} />
      </EscenaCiudad>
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

      <Subtitulos palabras={PALABRAS} doradas={CLAVES} color={CELESTE} y={1420} alturas={[{desde: s(T.guia), hasta: s(T.paga), y: 1490}]} />
      <Voz src="g6/colo-reel/voz.wav" inicio={V.inicio} />
      <Sonidos lista={SONIDOS} />
    </AbsoluteFill>
  );
};
export const DURACION_G6_REEL = V.duracion / 30;
