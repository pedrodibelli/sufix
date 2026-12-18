// GL2 "De cero a tu primera venta" (12/11/2026): la otra mitad de la landing de la guía en video (qué vas a lograr, los
// 6 pasos, por qué funciona hoy, lo que no se promete y el precio contra una tarjeta). Gancho de prueba elegido por
// Pedro entre los propuestos, "Si sabés mandar un WhatsApp, sabés hacer esto" (el cliente que compra tiene 45 o más y
// lo frena "no sé de tecnología"); la plata va al final.
//   la mesa de placas y la Google negra · el toque en cámara rápida y la reseña abierta · la guía de hoy grabada · el camino de
//   6 pasos · cada paso con su número arriba (el escritorio, la activación grabada en el panel de hoy, el local, la ficha
//   de una tarjeta grabada, mesas y cajas, las placas paradas)
//   · Google Maps con las estrellas · la ciudad donde casi nadie la tiene · el globo con los países · "DEPENDE DE VOS"
//   · la guía ≈ una tarjeta · Tocá el botón.
// Voz: MODELO=eleven_v4 TEMPO=1.2 PAUSA=0.38 node crudo-narrado.mjs gl2 colo
import React from 'react';
import {AbsoluteFill, Easing, OffthreadVideo, Sequence, staticFile} from 'remotion';
import {cargarFuente} from '../../coloz/marca';
import {Subtitulos} from '../../coloz/Subtitulos';
import {SUBS_CELULAR, Telefono} from '../r2/celular';
import {armarVoz, CELESTE, Corte, s, Sonidos, Toma, Velo, VERDE, Voz, type Datos} from '../rev/comun';
import {EscenaCiudad, FotoPlena, Globo, PantallaMaps, PuntosNegocios, Titulo} from '../ganuncios/escenas';
import {Punto} from '../gh/escenas';
import {Boton, Camino, Estampa, Grabacion, Insignia, UnaTarjeta} from '../gl/escenas';
import datos from '../../../public/gl2/colo/datos.json';

const V = armarVoz(datos as Datos, 6);
const N = (n: number) => V.nota(n) - 2;
const T = {
  mandar: V.dice(0, 'mandar') - 2,
  sabes: V.dice(0, 'sabés', 1) - 2,
  guia: V.dice(1, 'hecha') - 2, // "La guía está" sigue sobre la reseña abierta
  negocio: V.dice(5, 'negocio') - 2,
  digo: V.dice(5, 'digo') - 2,
  mesa: V.dice(7, 'mesa') - 2,
  caja: V.dice(7, 'caja') - 2,
  sucursal: V.dice(7, 'sucursal') - 2,
  ciudad: V.dice(9, 'y') - 2,
  eso: V.dice(11, 'Eso') - 2,
  salgas: V.dice(11, 'salgas') - 2,
};
// el toque de "sabés hacer esto": el celular llega a la placa en cámara rápida y corta a la reseña abierta (otra toma)
const TOQUE = {inicio: 0.5, fin: 2.3, rapido: 1.8};
const RESENA = T.sabes + Math.round(((TOQUE.fin - TOQUE.inicio) / TOQUE.rapido) * 30);
const TOMAS: [string, number, number, number][] = [
  ['crudos/45-mesa.mp4', 0, T.mandar, 0], // cuadro 0 (la portada): la mesa llena de placas de colores
  ['crudos/42n-cuatro.mp4', T.mandar, T.sabes, 2.0], // "mandar un WhatsApp": la Google negra al medio
  ['crudos/42n-resena.mp4', RESENA, T.guia, 4.95], // la reseña abierta
  ['gh/dia2.mp4', N(3), V.dice(3, 'hechas') - 2, 1.5], // paso 1: el escritorio en cámara rápida (no 28 a 31 ni 36 a 39: los chips)
  ['gh/dia2.mp4', V.dice(3, 'hechas') - 2, N(4), 14.0],
  ['crudos/47-mostrador.mp4', N(5), T.negocio, 0.2], // paso 3: tu primera venta
  ['rev/r1-local.mp4', T.digo, N(6), 0],
  ['crudos/45-paradas.mp4', N(8), N(9), 0], // paso 6: las placas paradas (el Día 1 mostraba la hoja de chips)
  ['crudos/51-negra.mp4', N(11), V.dice(11, 'plata') - 2, 0.6], // "No te garantizo ganar plata" (después se da vuelta y se ve blanca: cortar en "plata")
  ['crudos/52-ciudad.mp4', V.dice(11, 'plata') - 2, N(12), 0.5], // "Eso depende de que salgas a ofrecerla": la calle
];
const FOTOS: [string, number, number][] = [
  ['rev/clientes/american-cotton.webp', T.negocio, T.digo],
  ['rev/clientes/dulce-natural.webp', N(7), T.mesa],
  ['crudos/52-mesas.jpg', T.mesa, T.caja],
  ['crudos/52-cli-farmacia.jpg', T.caja, T.sucursal],
  ['crudos/52-frente-2.jpg', T.sucursal, N(8)],
];
const PASOS = ['Tus tarjetas', 'Activadas con tu celular', 'Tu primera venta', 'Tu panel', 'Clientes que vuelven', 'Tu propio negocio'];
// los títulos de cada paso, cortos (arriba van con el número y no pueden pisar el celular)
const PUNTOS = ['Tus tarjetas', 'Activadas', 'Tu primera venta', 'Tu panel', 'Clientes que vuelven', 'Tu negocio'];
const CAMBIOS = [V.dice(1, 'alguien'), V.dice(1, 'nunca'), V.dice(1, 'chip')];
// el segundo de la grabación de activar, en frames (va de 0,7 a 7,6 s en la nota 4)
const ACT = (t: number) => Math.round(N(4) + ((t - 0.7) / (7.6 - 0.7)) * (N(5) - N(4)));
const CLAVES = ['WhatsApp', 'esto', 'nunca', 'chip', 'casa', 'celular', 'máquinas', 'venta', 'barrio', 'panel', 'reseñas', 'vuelven', 'propio', 'estrellas', 'nuevas', 'país', 'exactamente', 'garantizo', 'ofrecerla'];
const ms = (f: number) => (f / 30) * 1000 - 20;
// "Si sabés mandar un WhatsApp" va como título; el camino, el precio y el botón, escritos en grande
const PALABRAS = V.subtitulos([2, 12, 13]).filter((p) => p.startMs >= ms(T.sabes));
const SONIDOS: [number, string, number][] = [
  [T.mandar, 'whip', 0.12],
  [T.sabes, 'whoosh', 0.14],
  [T.sabes + 22, 'mouse-click', 0.12],
  [RESENA, 'ding', 0.08],
  [T.guia, 'woosh-grave', 0.14],
  ...CAMBIOS.map((c): [number, string, number] => [c, 'tic', 0.08]),
  [N(2), 'whoosh', 0.15],
  [V.dice(2, 'venta') + 6, 'yippee', 0.06],
  ...[3, 4, 5, 6, 7, 8].map((n): [number, string, number] => [N(n), n % 2 ? 'whip' : 'shutter-modern', n % 2 ? 0.12 : 0.08]),
  ...[3, 4, 5, 6, 7, 8].map((n): [number, string, number] => [V.nota(n) + 2, 'pop', 0.08]),
  [T.negocio, 'whoosh', 0.1],
  [T.digo, 'whip', 0.1],
  [V.dice(6, 'reseñas'), 'zoom', 0.1],
  [T.mesa, 'tic', 0.08],
  [T.caja, 'tic', 0.08],
  [T.sucursal, 'tic', 0.08],
  [N(9), 'woosh-grave', 0.15],
  [V.dice(9, 'estrellas'), 'ding', 0.08],
  [T.ciudad, 'whoosh', 0.14],
  [N(10), 'woosh-grave', 0.15],
  [N(11), 'record-scratch', 0.08],
  [V.dice(11, 'depende'), 'punch', 0.09],
  [V.dice(11, 'plata') - 2, 'whip', 0.12],
  [N(12), 'woosh-grave', 0.15],
  [V.dice(12, '27'), 'punch', 0.08],
  [V.dice(12, 'tarjeta'), 'cha-ching', 0.12],
  [V.nota(13), 'whoosh', 0.12],
];

export const GL2: React.FC = () => {
  cargarFuente();
  return (
    <AbsoluteFill style={{backgroundColor: '#0b0f1a'}}>
      {TOMAS.map(([src, d, h, i], k) => <Toma key={k} src={src} desde={d} hasta={h} inicio={i} />)}
      <Sequence from={T.sabes} durationInFrames={RESENA - T.sabes}>
        <OffthreadVideo src={staticFile('crudos/42n-toque.mp4')} muted startFrom={Math.round(TOQUE.inicio * 30)} playbackRate={TOQUE.rapido} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </Sequence>
      {FOTOS.map(([src, d, h]) => <FotoPlena key={src} src={src} desde={d} hasta={h} />)}
      <Velo />
      <Titulo hasta={T.sabes} renglones={[['Si sabés mandar', 84], ['un WhatsApp', 128, true, VERDE]]} />

      {/* la guía de hoy grabada: el inicio y las tres opciones (lo que explica cómo se hace, borroso) */}
      <Grabacion desde={T.guia} hasta={N(2)} src="gl/grab/guia.mp4" inicio={0.2} tramos={[{hasta: N(2), fin: 3.9}]} oscuro ejemplo={false} top={300} entra="der" />
      <Insignia desde={T.guia} hasta={N(2)} texto="Para empezar de cero" top={200} />
      <Camino desde={N(2)} hasta={N(3)} pasos={PASOS} llena={[V.dice(2, 'cero'), V.dice(2, 'venta') + 6]} />
      {/* paso 2: activar una tarjeta en el panel de hoy (datos de ejemplo) */}
      <Grabacion desde={N(4)} hasta={N(5)} src="gl/grab/activar.mp4" inicio={0.7} tramos={[{hasta: N(5), fin: 7.6}]} zooms={[{en: ACT(0.8), a: 1.3, x: 195, y: 450}, {en: ACT(5.2), a: 1, x: 195, y: 400}, {en: ACT(6.5), a: 1.3, x: 195, y: 120}]} entra="der" top={450} ancho={440} centro={1060} />
      {/* paso 4: el panel, la ficha de una tarjeta con sus usos y sus reseñas */}
      <Grabacion desde={N(6)} hasta={N(7)} src="gl/grab/ficha.mp4" inicio={0.55} tramos={[{hasta: V.dice(6, 'usa'), fin: 2.0}, {hasta: V.dice(6, 'reseñas'), fin: 2.9}, {hasta: N(7), fin: 3.6}]} zooms={[{en: V.dice(6, 'usa') - 4, a: 1.3, x: 195, y: 190}, {en: V.dice(6, 'reseñas') - 6, a: 1.3, x: 195, y: 300}]} entra="izq" top={450} ancho={440} centro={1060} />
      {[3, 4, 5, 6, 7, 8].map((n, k) => (
        <Punto key={n} en={V.nota(n)} hasta={N(n + 1)} n={k + 1} titulo={PUNTOS[k]} top={230} />
      ))}

      <Telefono desde={N(9)} hasta={T.ciudad} color={CELESTE} fondo={1}>
        <PantallaMaps desde={N(9)} estrellas={V.dice(9, 'estrellas')} sube={V.dice(9, 'antes')} clientes={V.dice(9, 'entrar')} />
      </Telefono>
      <EscenaCiudad
        desde={T.ciudad}
        hasta={N(10)}
        claves={[
          {f: T.ciudad, p: [30, 72, 62], t: [0, 0, 0], fov: 40},
          {f: N(10), p: [14, 60, 62], t: [0, 0, -2], fov: 40, e: Easing.out(Easing.quad)},
        ]}
      >
        <PuntosNegocios desde={V.dice(9, 'tu') - 4} tienen={V.dice(9, 'nuevas')} />
      </EscenaCiudad>
      <Globo
        desde={N(10)}
        hasta={N(11)}
        focos={[{f: N(10), lat: 4, lon: -82, zoom: 0.95}]}
        pines={(['mx', 'co', 'pe', 'cl', 'ec', 'us'] as const).map((p, k): ['mx' | 'co' | 'pe' | 'cl' | 'ec' | 'us', number] => [p, V.dice(10, 'cualquier') + k * 3])}
      />
      <Estampa en={V.dice(11, 'depende')} hasta={N(12)} texto="DEPENDE DE VOS" top={760} tam={110} />

      <UnaTarjeta desde={N(12)} hasta={V.duracion} guia={V.dice(12, 'guía')} precio={V.dice(12, '27')} igual={V.dice(12, 'más')} tarjeta={V.dice(12, 'tarjeta')} />
      <Boton toca={V.nota(13)} top={1120} />

      <Corte en={T.mandar} />
      <Corte en={T.sabes} />
      <Corte en={T.guia} />
      <Corte en={N(2)} />
      <Corte en={N(9)} />
      <Corte en={N(10)} />
      <Corte en={N(12)} />

      <Subtitulos
        palabras={PALABRAS}
        doradas={CLAVES}
        y={1440}
        alturas={[
          {desde: s(T.guia), hasta: s(N(2)), y: 1470},
          {desde: s(N(4)), hasta: s(N(5)), y: 1480},
          {desde: s(N(6)), hasta: s(N(7)), y: 1480},
          {desde: s(N(9)), hasta: s(T.ciudad), y: SUBS_CELULAR},
        ]}
      />
      <Voz src="gl2/colo/voz.wav" inicio={V.inicio} />
      <Sonidos lista={SONIDOS} />
    </AbsoluteFill>
  );
};
export const DURACION_GL2 = V.duracion / 30;
