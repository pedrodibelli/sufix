// G7 "Si vivís en…" (7/11/2026), anuncio de la guía para otros países. Le habla directo al que vive en los países de la
// campaña y le pone una carrera: que no le gane nadie de su ciudad. La prueba es real: clientes de Pedro en Argentina,
// los +700 «QR» y la guía ya comprada desde México, Perú, Colombia y EE. UU. (Impultienda, 3 al 7/11/2026).
// Voz clonada de Pedro (colo, Eleven v4, TEMPO 1.2).
//   el globo que salta de país en país con cada nombre (portada) · las placas y la ciudad · la tarjeta y el toque · los
//   clientes · los comentarios · los avisos de venta de la guía · la ciudad sin placas · la guía web · una tarjeta paga
//   la guía · cierre
// Render: npx remotion render g7 "../Videos/Por subir/Ideas de Claude/G7 - Si vivís en.mp4" --gl=angle
import React from 'react';
import {AbsoluteFill, Easing, Sequence} from 'remotion';
import {cargarFuente} from '../../coloz/marca';
import {Subtitulos} from '../../coloz/Subtitulos';
import {armarVoz, CELESTE, Corte, s, Sonidos, Toma, Velo, Voz, type Datos} from '../rev/comun';
import {Cierre10, Comentarios, EscenaCiudad, Globo, PuntosNegocios, Titulo, UnaPaga} from '../ganuncios/escenas';
import {GuiaWeb} from '../ganuncios/guiaweb';
import {Avisos, RubrosArgentina, type Rubro} from '../ganuncios/nuevas';
import {CierreGuia} from '../gh/escenas';
import datosOriginal from '../../../public/g7/colo/datos.json';
import datos200 from '../../../public/g7/anuncio200/colo/datos.json';

// 12/11/2026: la versión de "Guía · pruebas" termina como los GH ("Si los vendés, son otros 200 dólares", de
// gh/fin-anuncio, empalmado después de "regalo."); la original sigue igual
const crear = (datos: Datos, doscientos: boolean) => {

const V = armarVoz(datos, 6);
const T = {
  mira: V.dice(0, 'mirá') - 2,
  tarjeta: V.nota(1) - 2,
  clientes: V.nota(2) - 2,
  comentarios: V.nota(3) - 2,
  ventas: V.nota(4) - 2,
  ciudad: V.nota(5) - 2,
  guia: V.nota(6) - 2,
  paga: V.dice(6, 'con') - 2,
  cierre: V.nota(7) - 2,
};
const TOMAS: [string, number, number, number][] = [
  ['crudos/10-pila.mp4', T.mira, V.dice(0, 'antes') - 2, 0.3], // "mirá esto": el abanico de placas
  ['crudos/52-ciudad.mp4', V.dice(0, 'antes') - 2, T.tarjeta, 0.5], // "antes que alguien de tu ciudad": la ciudad
  ['crudos/51-negra.mp4', T.tarjeta, V.dice(1, 'los') - 2, 0.6], // "Con esta tarjeta"
  ['crudos/42n-toque.mp4', V.dice(1, 'los') - 2, T.clientes, 0.4], // "los clientes… con solo acercar el celular": el toque entero
  ['crudos/45-escritorio.mp4', T.ventas, T.ciudad, 1.0], // atrás de los avisos de venta
];
// los clientes: primero caen como polaroids (recortes de g5/fotos) y después un golpe por rubro con su foto
const POLAROIDS = ['sitrap', 'kirke', 'love-and-home', 'microscalp', 'dulce-natural'].map((c) => `g5/fotos/${c}.jpg`);
const CAEN = POLAROIDS.map((_, k) => T.clientes + 2 + k * 6);
const RUBROS: Rubro[] = [
  {en: V.dice(2, 'restaurantes'), nombre: 'Restaurantes', icono: 'cubiertos', foto: 'rev/clientes/rikos.webp', pos: '50% 60%'},
  {en: V.dice(2, 'farmacias'), nombre: 'Farmacias', icono: 'cruz', foto: 'rev/clientes/farmacia-artiga.webp', pos: '75% 50%', inserto: 'g5/fotos/farmacia-de-almeida.jpg'},
  {en: V.dice(2, 'veterinarias'), nombre: 'Veterinarias', icono: 'huella'},
  {en: V.dice(2, 'tiendas'), nombre: 'Tiendas de ropa', icono: 'remera', foto: 'rev/clientes/american-cotton.webp', pos: '40% 50%'},
];
const WEB = ['01-inicio', '03-stand', 'p04', '05-pasos'].map((n) => `guia/web/${n}.jpg`);
const CAMBIOS = [V.dice(6, 'enseño'), V.dice(6, 'fabricarlas'), V.dice(6, 'venderlas')];
const PAIS = (p: string) => V.dice(0, p);

const CLAVES = ['ciudad', 'reseña', 'Google', 'celular', 'Argentina', 'restaurantes', 'farmacias', 'veterinarias', 'ropa', 'Latinoamérica', 'México', 'Perú', 'Colombia', 'Estados', 'Unidos', 'vos', 'todavía', 'explotó', '27', 'fabricarlas', 'venderlas'];
const ms = (f: number) => (f / 30) * 1000 - 20;
// los países van en el globo; "una tarjeta paga la guía" y el cierre van escritos en grande
const CORTE = ms(V.dice(2, 'restaurantes') - 3); // el 'en' no se queda colgado arriba del primer rubro
// los rubros van estampados arriba: sin subtítulos de 'restaurantes' a 'ropa'
const PALABRAS = V.subtitulos([7]).filter((p) => ((p.startMs >= ms(V.dice(0, 'mirá')) && p.startMs < ms(V.dice(6, 'con'))) || p.startMs >= ms(V.nota(7))) && !(p.startMs >= ms(V.dice(2, 'restaurantes')) && p.startMs < ms(V.nota(3))))
  .map((p) => (p.startMs < CORTE && p.endMs > CORTE - 80 ? {...p, endMs: CORTE - 80} : p));

const SONIDOS: [number, string, number][] = [
  [6, 'woosh-grave', 0.12],
  ...['Colombia', 'Perú', 'Chile', 'Ecuador'].map((p): [number, string, number] => [PAIS(p), 'tic', 0.12]),
  [T.mira, 'shutter-modern', 0.08],
  [V.dice(0, 'antes') - 2, 'whoosh', 0.1],
  [T.tarjeta, 'whip', 0.14],
  [T.clientes, 'woosh-grave', 0.14],
  ...CAEN.map((c): [number, string, number] => [c + 4, 'tic', 0.08]),
  [V.dice(2, 'Argentina') - 1, 'tun', 0.11],
  ...RUBROS.map((r): [number, string, number] => [r.en - 4, 'whip', 0.12]),
  ...RUBROS.map((r): [number, string, number] => [r.en + 1, 'pop', 0.05]),
  [V.dice(2, 'farmacias') + 6, 'tic', 0.07],
  [T.comentarios, 'whip', 0.14],
  [T.ventas, 'woosh-grave', 0.14],
  ...['México', 'Perú', 'Colombia', 'Estados'].map((p): [number, string, number] => [V.dice(4, p) - 3, 'ding', 0.09]),
  [T.ciudad, 'whoosh', 0.14],
  [V.dice(5, 'explotó'), 'tun', 0.1],
  [T.guia, 'whip', 0.15],
  ...CAMBIOS.map((c): [number, string, number] => [c, 'tic', 0.08]),
  [T.paga, 'whip', 0.14],
  [V.dice(6, 'pagaste'), 'ding', 0.12],
  [T.cierre, 'woosh-grave', 0.15],
  ...((doscientos
    ? [[V.dice(7, '10'), 'pop', 0.1], [V.dice(7, 'vendés'), 'whip', 0.12], [V.dice(7, '200') + 6, 'cha-ching', 0.12]]
    : [[V.dice(7, '10') + 16, 'cha-ching', 0.12]]) as [number, string, number][]),
];

const Comp: React.FC = () => {
  cargarFuente();
  return (
    <AbsoluteFill style={{backgroundColor: '#0b0f1a'}}>
      <Globo
        desde={0}
        hasta={T.mira + 2}
        focos={[
          {f: 0, lat: 20, lon: -100, zoom: 1.35},
          {f: PAIS('México') + 6, lat: 20, lon: -100, zoom: 1.35},
          {f: PAIS('Colombia') + 4, lat: 5, lon: -75, zoom: 1.35},
          {f: PAIS('Perú') + 4, lat: -9, lon: -76, zoom: 1.35},
          {f: PAIS('Chile') + 4, lat: -28, lon: -71, zoom: 1.3},
          {f: PAIS('Ecuador') + 4, lat: -3, lon: -79, zoom: 1.3},
          {f: T.mira, lat: -6, lon: -82, zoom: 1.05},
        ]}
        pines={[['mx', 0], ['co', PAIS('Colombia')], ['pe', PAIS('Perú')], ['cl', PAIS('Chile')], ['ec', PAIS('Ecuador')]]}
      >
        <Titulo hasta={PAIS('Colombia') - 2} top={170} renglones={[['Si vivís en', 60], ['Latinoamérica', 110, true], ['mirá esto', 60]]} />
      </Globo>
      {TOMAS.map(([src, d, h, i]) => <Toma key={src} src={src} desde={d} hasta={h} inicio={i} />)}
      <Velo />
      <RubrosArgentina desde={T.clientes} hasta={T.comentarios + 2} argentina={V.dice(2, 'Argentina')} caen={CAEN} fotos={POLAROIDS} rubros={RUBROS} />
      {/* Comentarios se dibuja desde el cuadro 0 (en el G2 es la portada): acá entra recién con su frase */}
      <Sequence from={T.comentarios - 2} layout="none">
        <Comentarios desde={2} hasta={T.ventas + 4 - T.comentarios} />
      </Sequence>
      <Avisos desde={T.ventas} hasta={T.ciudad} ventas={[['México', V.dice(4, 'México')], ['Perú', V.dice(4, 'Perú')], ['Colombia', V.dice(4, 'Colombia')], ['Estados Unidos', V.dice(4, 'Estados')]]} />
      <EscenaCiudad
        desde={T.ciudad}
        hasta={T.guia + 2}
        claves={[
          {f: T.ciudad, p: [-30, 70, 60], t: [0, 0, 0], fov: 40},
          {f: T.guia, p: [-6, 52, 64], t: [0, 0, -2], fov: 40, e: Easing.inOut(Easing.cubic)},
        ]}
      >
        <PuntosNegocios desde={T.ciudad - 6} tienen={99999} />
      </EscenaCiudad>
      <GuiaWeb desde={T.guia} hasta={T.paga + 2} pantallas={WEB} cambios={CAMBIOS} rotulo="Guía paso a paso" />
      <UnaPaga desde={T.paga} hasta={T.cierre + 2} tarjeta={V.dice(6, 'primera') - 4} guia={V.dice(6, 'vendas')} pagada={V.dice(6, 'pagaste')} />
      {doscientos ? (
        <CierreGuia desde={T.cierre} precio={V.dice(6, '27')} regalo={V.dice(7, '10')} vendes={V.dice(7, 'vendés')} llega={V.dice(7, '200') + 6} toca={V.dice(7, 'tocá')} />
      ) : (
        <Cierre10 desde={T.cierre} regalo={V.dice(7, '10')} toca={V.dice(7, 'tocá')} />
      )}

      <Corte en={T.mira} />
      <Corte en={T.tarjeta} />
      <Corte en={T.clientes} />
      <Corte en={T.comentarios} />
      <Corte en={T.ventas} />
      <Corte en={T.ciudad} />
      <Corte en={T.guia} />
      <Corte en={T.paga} />

      <Subtitulos palabras={PALABRAS} doradas={CLAVES} color={CELESTE} y={1420} alturas={[{desde: s(T.ventas), hasta: s(T.ciudad), y: 1500}, {desde: s(T.guia), hasta: s(T.paga), y: 1490}]} />
      <Voz src={doscientos ? 'g7/anuncio200/colo/voz.wav' : 'g7/colo/voz.wav'} inicio={V.inicio} />
      <Sonidos lista={SONIDOS} />
    </AbsoluteFill>
  );
};
return {Comp, duracion: V.duracion / 30};
};

const original = crear(datosOriginal as Datos, false);
export const G7 = original.Comp;
export const DURACION_G7 = original.duracion;
const con200 = crear(datos200 as Datos, true);
export const G7Doscientos = con200.Comp;
export const DURACION_G7_200 = con200.duracion;
