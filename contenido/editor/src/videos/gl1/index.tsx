// GL1 "Todo lo que te llevás" (12/11/2026): la landing de la guía (q.coloznfc.com/fabricar) contada en video, para
// la campaña de la guía (Pedro: "que hablen y muestren las mismas cosas que dice la landing… así ya saben todo y van a
// comprar directo"; el gancho lo eligió él, "Esto es todo lo que te llevás comprando mi guía", y la plata va al final).
//   la mesa de placas y la Google negra · los 3 libros que caen, "3 EN 1", y el render de cada una cuando se nombra ·
//   la guía de hoy grabada (los 10 pasos y el primero, con lo que explica cómo se hace borroso) con "✕ Sin máquinas /
//   Sin local / Sin saber de tecnología" · los 6 regalos en abanico · cada regalo con GRATIS: los 10 QR, y el panel de
//   hoy grabado con datos de ejemplo (el inicio, la ficha de una tarjeta, activar una, los 64 diseños del Shop y el
//   mensaje para el dueño) · la lista con lo que vale cada cosa, USD 133 tachado y USD 27 · Tocá el botón.
// 13/11/2026 (Pedro): "y la más elegante, en acrílico" (decía "en negro") y nada de pantallas viejas: las grabaciones
// salen de captura-panel/ (el panel y la guía de hoy en la compu, con datos de ejemplo).
// Voz: MODELO=eleven_v4 TEMPO=1.2 PAUSA=0.38 node crudo-narrado.mjs gl1 colo (654 créditos con GL2)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {cargarFuente} from '../../coloz/marca';
import {Subtitulos} from '../../coloz/Subtitulos';
import {armarVoz, Corte, Sonidos, Toma, Velo, Voz, type Datos} from '../rev/comun';
import {Titulo} from '../ganuncios/escenas';
import {Cruces, DiezQR, Grabacion, Gratis, Insignia, ORO, SeisRegalos, TodoJunto, TresGuias, type Fila} from '../gl/escenas';
import datos from '../../../public/gl1/colo/datos.json';

const V = armarVoz(datos as Datos, 6);
const N = (n: number) => V.nota(n) - 2; // cada escena entra 2 cuadros antes de su frase
const T = {
  lo: V.dice(0, 'lo') - 2,
  comprando: V.dice(0, 'comprando') - 2,
  focos: [V.dice(2, 'stand'), V.dice(2, 'tarjeta'), V.dice(2, 'elegante')],
};
// el segundo de la grabación de activar, en frames (va de 0,7 a 7,6 s entre la nota 8 y la 9)
const ACT = (t: number) => Math.round(N(8) + ((t - 0.7) / (7.6 - 0.7)) * (N(9) - N(8)));
const FILAS: Fila[] = [
  {t: 'La guía definitiva', v: 27, precio: true},
  {t: '3 guías en 1', v: 21},
  {t: '10 QR de mi sistema', v: 20},
  {t: 'Tu panel', v: 15},
  {t: 'Estadísticas', v: 15},
  {t: 'Activación desde el celular', v: 10},
  {t: '64 diseños', v: 15},
  {t: 'El mensaje mensual', v: 10},
];
const SIN = [0, 1, 2].map((k) => V.dice(3, 'sin', k));
const CLAVES = ['guías', 'una', 'stand', 'mostrador', 'pega', 'elegante', 'regalos', 'QR', 'imprimir', 'panel', 'clientes', 'estadísticas', 'reseñas', 'activación', 'programas', '64', 'idiomas', 'colores', 'mensaje', 'recompras'];
// el gancho va como título, el paso a paso en las cruces y el cierre escrito en grande
const PALABRAS = V.subtitulos([0, 3, 11, 12, 13]);
const SONIDOS: [number, string, number][] = [
  [T.lo, 'whip', 0.12],
  [T.comprando, 'whoosh', 0.14],
  ...[0, 1, 2].map((k): [number, string, number] => [T.comprando + k * 4 + 6, 'pop', 0.08]),
  [V.dice(1, '3'), 'punch', 0.09],
  [T.focos[0], 'whip', 0.1],
  [T.focos[1], 'shutter-modern', 0.08],
  [T.focos[2], 'whoosh', 0.12],
  [N(3), 'woosh-grave', 0.14],
  ...SIN.map((f): [number, string, number] => [f, 'tic', 0.09]),
  [N(4), 'fahhh', 0.1],
  [V.dice(4, '6'), 'punch', 0.08],
  [N(5), 'whoosh', 0.14],
  [N(6), 'whip', 0.12],
  [N(7), 'whoosh', 0.14],
  [V.dice(7, 'cuántas'), 'zoom', 0.1],
  [N(8), 'whip', 0.12],
  [N(9), 'woosh-grave', 0.14],
  [V.dice(9, 'colores'), 'tic', 0.08],
  [N(10), 'whoosh', 0.14],
  [V.dice(10, 'dueño'), 'zoom', 0.1],
  ...[V.dice(5, 'listos'), V.dice(6, 'clientes'), V.dice(7, 'reseñas'), V.dice(8, 'programas'), V.dice(9, 'colores') + 8, V.dice(10, 'recompras')].map((f): [number, string, number] => [f, 'pop', 0.1]),
  [N(11), 'woosh-grave', 0.15],
  [N(12), 'record-scratch', 0.09],
  [V.dice(12, '27'), 'cha-ching', 0.12],
  [V.nota(13), 'whoosh', 0.12],
];

export const GL1: React.FC = () => {
  cargarFuente();
  return (
    <AbsoluteFill style={{backgroundColor: '#0b0f1a'}}>
      {/* el gancho: un clip por pedazo de frase, las placas a la vista desde el cuadro 0 */}
      <Toma src="crudos/45-mesa.mp4" desde={0} hasta={T.lo} inicio={0} />
      <Toma src="crudos/42n-cuatro.mp4" desde={T.lo} hasta={T.comprando} inicio={2.0} />
      <Velo />
      <Titulo hasta={T.comprando} renglones={[['Todo lo que', 96], ['te llevás', 132, true, ORO]]} />
      <TresGuias desde={T.comprando} hasta={N(3)} caen={T.comprando} tres={V.dice(1, '3')} focos={T.focos} />

      {/* la guía de hoy: los 10 pasos de la tarjeta con sistema y el primero (lo que explica cómo se hace, borroso) */}
      <Grabacion desde={N(3)} hasta={N(4)} src="gl/grab/guia.mp4" inicio={7.95} tramos={[{hasta: N(4), fin: 13.7}]} oscuro ejemplo={false} top={300} entra="der" />
      <Insignia desde={N(3)} hasta={N(4)} texto="Paso a paso" top={200} />
      <Cruces desde={N(3)} hasta={N(4)} items={[['Sin máquinas', SIN[0]], ['Sin local', SIN[1]], ['Sin saber de tecnología', SIN[2]]]} />

      <SeisRegalos desde={N(4)} hasta={N(5)} seis={V.dice(4, '6')} />

      <DiezQR desde={N(5)} hasta={N(6)} />
      <Gratis en={V.dice(5, 'listos')} hasta={N(6)} top={930} left={null} />
      {/* el panel de hoy: los números, el mapa y los clientes con sus reseñas */}
      <Grabacion desde={N(6)} hasta={N(7)} src="gl/grab/inicio.mp4" inicio={1.9} tramos={[{hasta: V.dice(6, 'clientes'), fin: 4.3}, {hasta: N(7), fin: 6.1}]} zooms={[{en: N(6) + 4, a: 1.3, x: 195, y: 140}, {en: V.dice(6, 'clientes') - 8, a: 1, x: 195, y: 400}]} entra="der" />
      <Gratis en={V.dice(6, 'clientes')} hasta={N(7)} />
      {/* la ficha de una tarjeta: se toca el cliente, suben los usos y las reseñas */}
      <Grabacion desde={N(7)} hasta={N(8)} src="gl/grab/ficha.mp4" inicio={0.55} tramos={[{hasta: V.dice(7, 'cuántas'), fin: 2.0}, {hasta: V.dice(7, 'reseñas'), fin: 2.9}, {hasta: N(8), fin: 3.5}]} zooms={[{en: V.dice(7, 'cuántas') - 4, a: 1.45, x: 195, y: 190}, {en: V.dice(7, 'reseñas') - 6, a: 1.45, x: 195, y: 300}]} entra="izq" />
      <Gratis en={V.dice(7, 'reseñas')} hasta={N(8)} />
      {/* activar una tarjeta: buscar el negocio, elegirlo y queda Activo */}
      <Grabacion desde={N(8)} hasta={N(9)} src="gl/grab/activar.mp4" inicio={0.7} tramos={[{hasta: N(9), fin: 7.6}]} zooms={[{en: ACT(0.8), a: 1.4, x: 195, y: 450}, {en: ACT(5.2), a: 1, x: 195, y: 400}, {en: ACT(6.5), a: 1.35, x: 195, y: 120}]} entra="der" />
      <Gratis en={V.dice(8, 'programas')} hasta={N(9)} />
      {/* los 64 diseños: los 4 idiomas y los 6 colores en el Shop */}
      <Grabacion desde={N(9)} hasta={N(10)} src="gl/grab/disenos.mp4" inicio={0.6} tramos={[{hasta: V.dice(9, 'colores') - 6, fin: 4.45}, {hasta: N(10), fin: 9.0}]} zooms={[{en: V.dice(9, '4') - 6, a: 1.3, x: 195, y: 110}, {en: V.dice(9, 'colores') - 8, a: 1.55, x: 105, y: 300}]} entra="izq" />
      <Gratis en={V.dice(9, 'colores') + 8} hasta={N(10)} />
      {/* el mensaje para el dueño: se arma solo con sus números */}
      <Grabacion desde={N(10)} hasta={N(11)} src="gl/grab/mensaje.mp4" inicio={0.6} tramos={[{hasta: N(11), fin: 4.7}]} zooms={[{en: V.dice(10, 'dueño') - 4, a: 1.45, x: 195, y: 150}]} entra="der" />
      <Gratis en={V.dice(10, 'recompras')} hasta={N(11)} />
      {[N(5), N(6), N(7), N(8), N(9), N(10)].map((d, k, a) => (
        <Insignia key={k} desde={d} hasta={a[k + 1] ?? N(11)} texto={`🎁 Regalo ${k + 1}`} />
      ))}

      <TodoJunto desde={N(11)} filas={FILAS} total={V.dice(11, '133')} tacha={N(12)} precio={V.dice(12, '27')} toca={V.nota(13)} />

      <Corte en={T.lo} />
      <Corte en={T.comprando} />
      <Corte en={N(3)} />
      <Corte en={N(4)} />
      <Corte en={N(5)} />
      <Corte en={N(9)} />
      <Corte en={N(11)} />

      <Subtitulos palabras={PALABRAS} doradas={CLAVES} y={1440} />
      <Voz src="gl1/colo/voz.wav" inicio={V.inicio} />
      <Sonidos lista={SONIDOS} />
    </AbsoluteFill>
  );
};
export const DURACION_GL1 = V.duracion / 30;
