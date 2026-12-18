// G8 "Tu zona" (8/11/2026), anuncio de la guía para otros países. Idea de Pedro: que el que lo ve se dé cuenta de dos
// cosas, que la tarjeta sale barata y se vende cara, y que le sirve a cualquier negocio, así piensa en los de su zona,
// sabe que no la tienen y quiere salir a venderla. Es la idea del G4 ("Cada negocio de tu ciudad") con el gancho
// hablándole a él y el remate "la zona es tuya": entra en lugar del G4. Voz clonada de Pedro (colo, Eleven v4, TEMPO 1.2).
//   cortes de ~1 s con el título (portada) · la tarjeta y el toque · la cuenta · dos locales · el mapa con la ficha de
//   cada rubro y sus estrellas · los negocios sin placa y la zona · la tapa y USD 27 · la guía web · una tarjeta paga
//   la guía · cierre
// Render: npx remotion render g8 "../Videos/Por subir/Ideas de Claude/G8 - Tu zona.mp4" --gl=angle
import React from 'react';
import {AbsoluteFill, Easing, OffthreadVideo, Sequence, staticFile} from 'remotion';
import {cargarFuente} from '../../coloz/marca';
import {Subtitulos} from '../../coloz/Subtitulos';
import {armarVoz, CELESTE, Corte, s, Sonidos, Toma, Velo, Voz, type Datos} from '../rev/comun';
import {Cierre10, EscenaCiudad, Precio, PuntosNegocios, Titulo, UnaPaga} from '../ganuncios/escenas';
import {GuiaWeb} from '../ganuncios/guiaweb';
import {Pizarra} from '../ganuncios/nuevas';
import {MapaRubros, ZonaTuya, type RubroMapa} from './zona';
import datos from '../../../public/g8/colo/datos.json';

const V = armarVoz(datos as Datos, 6);
const T = {
  tarjeta: V.nota(1) - 2,
  cuenta: V.nota(2) - 2,
  sirve: V.nota(3) - 2,
  rubros: V.dice(3, 'La') - 2,
  maps: V.dice(4, 'No') - 2,
  limite: V.dice(4, 'límite') - 8,
  precio: V.nota(6) - 2,
  guia: V.dice(6, 'enseño') - 2,
  paga: V.nota(7) - 2,
  cierre: V.dice(7, 'Trae') - 2,
};
// el toque entero, de acercar el celular a que se abre la reseña, en cámara rápida (sin cortar adentro de la toma)
const TOQUE = {desde: V.dice(1, 'El') - 2, inicio: 0.4, fin: 5.8, rapido: 1.6};
const RESENA = TOQUE.desde + Math.floor(((TOQUE.fin - TOQUE.inicio) / TOQUE.rapido) * 30);
const TOMAS: [string, number, number, number][] = [
  ['crudos/10-pila.mp4', 0, V.dice(0, 'venderle') - 2, 0.3], // "Tenés que empezar": el abanico de tarjetas
  ['crudos/47-mostrador.mp4', V.dice(0, 'venderle') - 2, V.dice(0, 'tarjetas') - 2, 0.2], // "a venderle": una en el mostrador
  ['crudos/45-pega-mostrador.mp4', V.dice(0, 'tarjetas') - 2, V.dice(0, 'negocios') - 2, 0.8], // "estas tarjetas": la pone en el local
  ['crudos/52-ciudad.mp4', V.dice(0, 'negocios') - 2, T.tarjeta, 0.5], // "a los negocios de tu zona": la ciudad
  ['crudos/51-negra.mp4', T.tarjeta, V.dice(1, 'El') - 2, 0.6], // "Es una tarjeta NFC"
  ['crudos/42n-resena.mp4', RESENA, T.cuenta, 4.95], // "en Google al negocio, en segundos": la reseña abierta (otra toma)
  ['crudos/45-placas.mp4', T.cuenta, V.dice(2, 'vende') - 2, 0.4], // "Hacerla te cuesta…" (atrás de la cuenta)
  ['crudos/10-plata.mp4', V.dice(2, 'vende') - 2, T.sirve, 0.2], // "y se vende a 25 o 30": la plata
  ['rev/r1-local.mp4', T.sirve, V.dice(3, 'negocio') - 2, 0.2], // "Y le sirve a cualquier": un local
  ['rev/r5-local.mp4', V.dice(3, 'negocio') - 2, T.rubros, 0.5], // "negocio que atiende gente": otro local
];
const RUBROS: RubroMapa[] = ['peluquería', 'restaurante', 'farmacia', 'gimnasio', 'taller', 'veterinaria'].map((r) => ({
  en: V.dice(3, r),
  nombre: r[0].toUpperCase() + r.slice(1),
  foto: `g8/rubros/${r.normalize('NFD').replace(/[̀-ͯ]/g, '')}.jpg`,
}));
const WEB = ['01-inicio', '02-pvc', 'p07', '05-pasos'].map((n) => `guia/web/${n}.jpg`);
const CAMBIOS = [V.dice(6, 'fabricarlas'), V.dice(6, 'venderlas'), V.dice(6, 'cero')];

const CLAVES = ['NFC', 'reseña', 'Google', 'segundos', 'cualquier', 'gente', 'Todos', 'reseñas', 'rubro', 'límite', 'clientes', 'cuadra', '27', 'fabricarlas', 'venderlas', 'cero'];
const ms = (f: number) => (f / 30) * 1000 - 20;
// el gancho va como título, la cuenta escrita, los rubros en sus globos, "la zona es tuya" estampado y el cierre en grande
const PALABRAS = V.subtitulos([0, 2, 7]).filter(
  (p) => !(p.startMs >= ms(V.dice(3, 'La')) && p.startMs < ms(V.nota(4))) && !(p.startMs >= ms(V.dice(5, 'Si')) && p.startMs < ms(V.nota(6))),
);

const SONIDOS: [number, string, number][] = [
  [6, 'woosh-grave', 0.12],
  ...TOMAS.slice(1, 4).map(([, d]): [number, string, number] => [d, 'shutter-modern', 0.07]),
  [T.tarjeta, 'whip', 0.14],
  [RESENA, 'shutter-modern', 0.07],
  [T.cuenta, 'woosh-grave', 0.14],
  [V.dice(2, '7') - 3, 'tic', 0.12],
  [V.dice(2, '25') - 3, 'tic', 0.12],
  [V.dice(2, '30') + 6, 'cha-ching', 0.1],
  [T.sirve, 'whip', 0.14],
  [V.dice(3, 'negocio') - 2, 'shutter-modern', 0.07],
  [T.rubros, 'woosh-grave', 0.14],
  ...RUBROS.map((r): [number, string, number] => [r.en - 3, 'pop', 0.07]),
  ...RUBROS.map((_, k): [number, string, number] => [V.nota(4) + k * 2, 'tic', 0.05]),
  [T.maps, 'whip', 0.14],
  [T.limite, 'whoosh', 0.14],
  [V.dice(5, 'Si') - 3, 'tic', 0.1],
  [V.dice(5, 'zona') - 3, 'punch', 0.1],
  [V.dice(5, 'zona') + 3, 'ding', 0.1],
  [T.precio, 'woosh-grave', 0.14],
  [V.dice(6, '27'), 'punch', 0.08],
  [T.guia, 'whip', 0.14],
  ...CAMBIOS.map((c): [number, string, number] => [c, 'tic', 0.08]),
  [T.paga, 'whip', 0.14],
  [V.dice(7, 'pagaste'), 'ding', 0.12],
  [T.cierre, 'woosh-grave', 0.15],
  [V.dice(7, '10') + 16, 'cha-ching', 0.12],
];

export const G8: React.FC = () => {
  cargarFuente();
  return (
    <AbsoluteFill style={{backgroundColor: '#0b0f1a'}}>
      {TOMAS.map(([src, d, h, i]) => <Toma key={src} src={src} desde={d} hasta={h} inicio={i} />)}
      <Sequence from={TOQUE.desde} durationInFrames={RESENA - TOQUE.desde}>
        <OffthreadVideo src={staticFile('crudos/42n-toque.mp4')} muted startFrom={Math.round(TOQUE.inicio * 30)} playbackRate={TOQUE.rapido} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </Sequence>
      <Velo />
      <Titulo hasta={T.tarjeta} renglones={[['Vendele esto', 70], ['a cada negocio', 104, true], ['de tu zona', 70]]} />
      <Pizarra
        desde={T.cuenta}
        hasta={T.sirve}
        renglones={[
          {en: V.dice(2, '7'), izq: 'Hacerla', der: 'menos de USD 7'},
          {en: V.dice(2, '25'), izq: 'Se vende a', der: 'USD 25 a 30'},
          {en: V.dice(2, '30') + 6, izq: 'Te quedan', der: 'USD 20', verde: true, grande: true},
        ]}
      />
      {/* el mapa: un pin y una ficha con su foto por cada rubro; con "todos necesitan reseñas", las estrellas */}
      <MapaRubros desde={T.rubros} hasta={T.maps + 2} rubros={RUBROS} estrellas={V.nota(4)} />
      {/* desde arriba: aparecen todos los negocios (ninguno con placa), se aleja con "límite" y después la zona */}
      <EscenaCiudad
        desde={T.maps}
        hasta={T.precio + 2}
        claves={[
          {f: T.maps, p: [10, 44, 44], t: [0, 0, 2], fov: 40},
          {f: T.limite, p: [12, 56, 54], t: [0, 0, 2], fov: 40},
          {f: V.nota(5), p: [14, 78, 76], t: [0, 0, 0], fov: 40, e: Easing.out(Easing.cubic)},
          {f: V.dice(5, 'Si'), p: [8, 52, 42], t: [2, 0, -16], fov: 40, e: Easing.inOut(Easing.cubic)},
          {f: T.precio, p: [7, 47, 37], t: [2, 0, -16], fov: 40},
        ]}
      >
        <PuntosNegocios desde={V.dice(4, 'elegir') - 4} tienen={V.dice(5, 'zona') - 4} />
      </EscenaCiudad>
      <ZonaTuya si={V.dice(5, 'Si')} zona={V.dice(5, 'zona')} hasta={T.precio + 2} />
      <Precio desde={T.precio} hasta={T.guia + 2} precio={V.dice(6, '27')} />
      <GuiaWeb desde={T.guia} hasta={T.paga + 2} pantallas={WEB} cambios={CAMBIOS} rotulo="Guía paso a paso" />
      <UnaPaga desde={T.paga} hasta={T.cierre + 2} tarjeta={T.paga + 2} guia={V.dice(7, 'vendas')} pagada={V.dice(7, 'pagaste')} />
      <Cierre10 desde={T.cierre} regalo={V.dice(7, '10')} toca={V.dice(7, 'tocá')} />

      <Corte en={T.tarjeta} />
      <Corte en={T.cuenta} />
      <Corte en={T.sirve} />
      <Corte en={T.rubros} />
      <Corte en={T.maps} />
      <Corte en={T.precio} />
      <Corte en={T.guia} />
      <Corte en={T.paga} />

      <Subtitulos palabras={PALABRAS} doradas={CLAVES} color={CELESTE} y={1420} alturas={[{desde: s(T.guia), hasta: s(T.paga), y: 1490}]} />
      <Voz src="g8/colo/voz.wav" inicio={V.inicio} />
      <Sonidos lista={SONIDOS} />
    </AbsoluteFill>
  );
};
export const DURACION_G8 = V.duracion / 30;
