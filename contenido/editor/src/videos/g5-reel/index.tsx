// HECHO POR hacer-reels.mjs: el G5 para reel ("Comentá ..." en lugar del botón). No editar a mano: se cambia
// src/videos/g5 y se vuelve a correr "node hacer-reels.mjs g5".
// G5 "562 anuncios" (7/11/2026), anuncio de la guía para otros países. Pedro: "hay mucha gente de México, Perú,
// Colombia… que tiene esa idea de negocio; cualquier persona que entienda la idea y sepa que en su país no está es un
// cliente". El ángulo: en EE. UU. ya explotó (una sola empresa con 562 anuncios prendidos el 7/11, visto en la
// biblioteca de Meta) y en Latinoamérica recién llega. Voz clonada de Pedro (colo, Eleven v4, TEMPO 1.2).
//   la biblioteca de anuncios recreada con el contador (portada) · las placas · la mesa, la caja, el paquete · el toque
//   y la reseña · el globo: EE. UU. lleno, Latinoamérica casi vacía, Argentina · el escritorio y "+USD 700" · la ciudad
//   y la zona del primero · la guía web · una tarjeta paga la guía · cierre
// Render: npx remotion render g5 "../Videos/Por subir/Ideas de Claude/G5 - 562 anuncios.mp4" --gl=angle
import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {cargarFuente} from '../../coloz/marca';
import {Subtitulos} from '../../coloz/Subtitulos';
import {armarVoz, CELESTE, Corte, s, Sonidos, Toma, Velo, Voz, type Datos} from '../rev/comun';
import {Cierre10, Contador, Enjambre, EscenaCiudad, Globo, PuntosNegocios, Titulo, UnaPaga} from '../ganuncios/escenas';
import {GuiaWeb} from '../ganuncios/guiaweb';
import {Biblioteca} from '../ganuncios/nuevas';
import datos from '../../../public/g5/colo-reel/datos.json';

const V = armarVoz(datos as Datos, 6);
const T = {
  placa: V.dice(0, 'vendiendo') - 2,
  nadie: V.nota(1) - 2,
  toque: V.nota(2) - 2,
  globo: V.nota(3) - 2,
  primer: V.dice(4, 'primer') - 2,
  zona: V.nota(5) - 2,
  guia: V.nota(6) - 2,
  paga: V.dice(6, 'con') - 2,
  cierre: V.nota(7) - 2,
};
// las tomas reales: [toma, desde, hasta, inicio (s)]
const TOMAS: [string, number, number, number][] = [
  ['crudos/10-pila.mp4', T.placa, V.dice(0, 'esta') - 2, 0.2], // "vendiendo": el abanico de placas
  ['crudos/45-paradas.mp4', V.dice(0, 'esta') - 2, T.nadie, 0.3], // "esta tarjeta": las dos paradas, nítidas
  ['crudos/45-mesa.mp4', T.nadie, V.dice(1, 'vendiendo') - 2, 0.5], // "nadie paga tanta publicidad": la mesa llena
  ['rev/r1-caja.mp4', V.dice(1, 'vendiendo') - 2, T.toque, 0.3], // "si no está vendiendo muchísimo": un pedido a la caja
  ['crudos/51-negra.mp4', T.toque, V.dice(2, 'El') - 2, 0.6], // "Es una tarjeta NFC"
  ['crudos/45-toque.mp4', V.dice(2, 'El') - 2, T.globo, 0.9], // "el cliente acerca el celular…": el toque entero, sin cortes
  ['crudos/45-escritorio.mp4', T.primer, V.dice(4, 'hice') - 2, 0.5], // "en mi primer mes"
  ['crudos/10-plata.mp4', V.dice(4, 'hice') - 2, T.zona, 0.1], // "hice más de 700 dólares"
];
const WEB = ['01-inicio', 'p04', '03-stand', '04-laser', '05-pasos'].map((n) => `guia/web/${n}.jpg`);
const CAMBIOS = [V.dice(6, 'enseño'), V.dice(6, 'fabricarlas'), V.dice(6, 'venderlas'), V.dice(6, 'paso')];

const CLAVES = ['562', 'anuncios', 'publicidad', 'muchísimo', 'NFC', 'celular', 'reseña', 'Google', 'segundos', 'todos', 'lados', 'Latinoamérica', 'llegando', 'Argentina', '700', 'dólares', 'primero', 'zona', '27', 'fabricarlas', 'venderlas'];
const ms = (f: number) => (f / 30) * 1000 - 20;
// sin subtítulos en el título, en "una tarjeta paga la guía" (va escrito en grande) ni en el cierre
const PALABRAS = V.subtitulos([0, 7]).filter((p) => p.startMs < ms(V.dice(6, 'con')) || p.startMs >= ms(V.nota(7)));

const SONIDOS: [number, string, number][] = [
  [8, 'woosh-grave', 0.12],
  [V.dice(0, '562'), 'cha-ching', 0.1],
  ...TOMAS.slice(0, 6).map(([, d]): [number, string, number] => [d, 'shutter-modern', 0.07]),
  [T.globo, 'woosh-grave', 0.15],
  [V.dice(3, 'lados'), 'tic', 0.1],
  [V.dice(3, 'Latinoamérica'), 'whoosh', 0.1],
  [V.dice(4, 'Argentina'), 'ding', 0.1],
  [T.primer, 'whip', 0.14],
  [V.dice(4, '700'), 'cha-ching', 0.1],
  [T.zona, 'whoosh', 0.14],
  [V.dice(5, 'primero'), 'tic', 0.12],
  [T.guia, 'whip', 0.15],
  ...CAMBIOS.map((c): [number, string, number] => [c, 'tic', 0.08]),
  [T.paga, 'whip', 0.14],
  [V.dice(6, 'pagaste'), 'ding', 0.12],
  [T.cierre, 'woosh-grave', 0.15],
  [V.dice(7, '10') + 16, 'cha-ching', 0.12],
  [V.dice(7, 'guía') - 3, 'tic', 0.12],
];

export const G5Reel: React.FC = () => {
  cargarFuente();
  return (
    <AbsoluteFill style={{backgroundColor: '#0b0f1a'}}>
      <Biblioteca desde={0} hasta={T.placa} cuenta={[V.dice(0, 'tiene') - 6, V.dice(0, '562') + 4]} zoom={[V.dice(0, 'Estados'), V.dice(0, '562'), V.dice(0, 'prendidos') - 4]} />
      {TOMAS.map(([src, d, h, i]) => <Toma key={src} src={src} desde={d} hasta={h} inicio={i} />)}
      <Velo />
      <Titulo hasta={T.placa} top={820} renglones={[['Una empresa de EE. UU.', 56], ['562 anuncios', 150, true], ['vendiendo esto', 64]]} />
      <Globo
        desde={T.globo}
        hasta={T.primer + 2}
        focos={[
          {f: T.globo, lat: 36, lon: -97, zoom: 1.3},
          {f: V.dice(3, 'pero'), lat: 33, lon: -95, zoom: 1.3},
          {f: V.dice(3, 'llegando'), lat: -6, lon: -74, zoom: 1.0},
          {f: V.dice(4, 'Argentina') + 4, lat: -22, lon: -66, zoom: 1.05},
        ]}
        pines={[['us', T.globo + 6], ['ar', V.dice(4, 'Argentina')]]}
        extra={
          <>
            <Enjambre desde={T.globo + 2} hasta={V.dice(3, 'lados') + 4} caja={[26, 49, -124, -68]} n={170} />
            <Enjambre desde={V.dice(3, 'recién')} hasta={V.dice(3, 'llegando') + 6} caja={[-40, 30, -112, -60]} n={7} color="#ffffff" />
          </>
        }
      />
      <Contador desde={T.primer} hasta={T.zona} arranca={V.dice(4, 'primer')} llega={V.dice(4, '700')} valor={700} arriba="Mi primer mes" />
      <EscenaCiudad
        desde={T.zona}
        hasta={T.guia + 2}
        claves={[
          {f: T.zona, p: [-28, 72, 64], t: [0, 0, 0], fov: 40},
          {f: T.guia, p: [-8, 58, 62], t: [0, 0, -2], fov: 40, e: Easing.out(Easing.quad)},
        ]}
      >
        <PuntosNegocios desde={T.zona - 4} tienen={V.dice(5, 'primero')} />
      </EscenaCiudad>
      <GuiaWeb desde={T.guia} hasta={T.paga + 2} pantallas={WEB} cambios={CAMBIOS} rotulo="Guía paso a paso" />
      <UnaPaga desde={T.paga} hasta={T.cierre + 2} tarjeta={V.dice(6, 'primera') - 4} guia={V.dice(6, 'vendas')} pagada={V.dice(6, 'pagaste')} />
      <Cierre10 desde={T.cierre} regalo={V.dice(7, '10')} toca={V.dice(7, 'comentá')} comenta={{clave: V.dice(7, 'guía'), sigue: V.dice(7, 'paso')}} />

      <Corte en={T.placa} />
      <Corte en={T.toque} />
      <Corte en={T.globo} />
      <Corte en={T.primer} />
      <Corte en={T.zona} />
      <Corte en={T.guia} />
      <Corte en={T.paga} />

      <Subtitulos palabras={PALABRAS} doradas={CLAVES} color={CELESTE} y={1420} alturas={[{desde: s(T.guia), hasta: s(T.paga), y: 1490}]} />
      <Voz src="g5/colo-reel/voz.wav" inicio={V.inicio} />
      <Sonidos lista={SONIDOS} />
    </AbsoluteFill>
  );
};
export const DURACION_G5_REEL = V.duracion / 30;
