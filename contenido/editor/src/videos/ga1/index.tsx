// GA1 "¿Querés aprender a fabricar estas placas?" (13/11/2026): la guía en pesos, para TikTok (público argentino, sin
// dueños; el perfil lleva a coloznfc.com/inicio, que al argentino le ofrece /fabricar-ar). Guion de Pedro con su idea
// ("te doy mi sistema, mis diseños y dónde comprar, a cuánto la vendo, cuánto le saco") y la fórmula de las guías que se
// venden en Argentina (contenido/anuncios-referencia.md, 13/11): qué trae, el regalo, "al instante" y un solo llamado.
//   las placas nítidas desde el cuadro 0 (3 clips en el gancho) · el escritorio y "ACÁ EN ARGENTINA" · el panel, los
//   diseños y la guía de hoy grabados · la cuenta ($29.000 y menos de $7.000) · los 10 QR de regalo y $50.000 para
//   arrancar · activar, la ficha con los usos y el mensaje al dueño · "El link está en mi perfil".
// Sin mostrar cómo se fabrica (la guía, solo sus títulos). Sin música (la pone Pedro).
// Voz: MODELO=eleven_v4 TEMPO=1.2 PAUSA=0.38 node crudo-narrado.mjs ga1 colo (478 caracteres)
import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {cargarFuente} from '../../coloz/marca';
import {Subtitulos} from '../../coloz/Subtitulos';
import {armarVoz, Corte, Sonidos, Toma, Velo, VERDE, Voz, type Datos} from '../rev/comun';
import {Titulo} from '../ganuncios/escenas';
import {Pizarra} from '../ganuncios/nuevas';
import {DiezQR, Estampa, Grabacion, Gratis, Insignia, ORO} from '../gl/escenas';
import datos from '../../../public/ga1/colo/datos.json';

const V = armarVoz(datos as Datos, 6);
const N = (n: number) => V.nota(n) - 2; // cada escena entra 2 cuadros antes de su frase
const T = {
  fabricar: V.dice(0, 'fabricar') - 2,
  placas: V.dice(0, 'placas') - 2,
  mis: V.dice(2, 'mis') - 2,
  donde: V.dice(2, 'dónde') - 2,
  mostras: V.dice(6, 'mostrás') - 2,
  asi: V.dice(6, 'así') - 2,
  comenta: V.dice(7, 'Comentá') - 2,
};
const CLAVES = ['Argentina', 'sistema', 'diseños', 'comprar', '29.000', '7.000', '50.000', 'regalo', 'QR', '290.000', 'celu', 'dueño', 'instante', 'GUÍA'];
// el gancho va como título (sin subtítulos encima de las placas)
const PALABRAS = V.subtitulos([0]);
const SONIDOS: [number, string, number][] = [
  [T.fabricar, 'whip', 0.12],
  [T.placas, 'whoosh', 0.12],
  [N(1), 'woosh-grave', 0.14],
  [V.dice(1, 'Argentina'), 'punch', 0.09],
  [N(2), 'whip', 0.12],
  [T.mis, 'whoosh', 0.12],
  [T.donde, 'zoom', 0.1],
  [N(3), 'woosh-grave', 0.14],
  [V.dice(3, '29.000'), 'cha-ching', 0.12],
  [V.dice(3, '7.000'), 'pop', 0.1],
  [N(4), 'whip', 0.12],
  [V.dice(4, '50.000'), 'pop', 0.09],
  [V.dice(4, 'regalo'), 'punch', 0.08],
  [V.dice(5, '290.000'), 'cha-ching', 0.12],
  [N(6), 'whoosh', 0.14],
  [T.mostras, 'whip', 0.12],
  [T.asi, 'zoom', 0.1],
  [N(7), 'woosh-grave', 0.14],
  [T.comenta, 'fahhh', 0.08],
];

export const GA1: React.FC = () => {
  cargarFuente();
  return (
    <AbsoluteFill style={{backgroundColor: '#0b0f1a'}}>
      {/* el gancho: un clip por pedazo de frase, las placas a la vista desde el cuadro 0 */}
      <Toma src="crudos/45-mesa.mp4" desde={0} hasta={T.fabricar} inicio={0} />
      <Toma src="crudos/42n-cuatro.mp4" desde={T.fabricar} hasta={T.placas} inicio={2.0} />
      <Toma src="crudos/45-paradas.mp4" desde={T.placas} hasta={N(1)} inicio={0.3} />
      {/* "acá en Argentina": el escritorio donde las arma */}
      <Toma src="crudos/45-escritorio.mp4" desde={N(1)} hasta={N(2)} inicio={0.5} />
      {/* la cuenta, arriba de la pila de placas */}
      <Toma src="crudos/45-pila.mp4" desde={N(3)} hasta={N(4)} inicio={0.3} />
      {/* el cierre, otra vez las placas */}
      <Toma src="crudos/42n-cuatro.mp4" desde={N(7)} hasta={V.duracion} inicio={2.4} />
      <Velo />

      <Titulo hasta={N(1)} renglones={[['¿Querés aprender', 84], ['a fabricar estas', 84], ['placas NFC?', 118, true, ORO]]} />
      <Estampa en={V.dice(1, 'Argentina') - 2} hasta={N(2)} texto="ACÁ EN ARGENTINA" tam={84} top={700} left={null} />

      {/* lo que le da: el panel, los 64 diseños y la guía de hoy, grabados (lo que explica cómo se fabrica va borroso) */}
      <Grabacion desde={N(2)} hasta={T.mis} src="gl/grab/inicio.mp4" inicio={1.9} tramos={[{hasta: T.mis, fin: 4.3}]} zooms={[{en: N(2) + 4, a: 1.3, x: 195, y: 140}]} entra="der" />
      <Insignia desde={N(2)} hasta={T.mis} texto="Mi sistema" />
      <Grabacion desde={T.mis} hasta={T.donde} src="gl/grab/disenos.mp4" inicio={0.6} tramos={[{hasta: T.donde, fin: 4.45}]} zooms={[{en: T.mis + 4, a: 1.3, x: 195, y: 110}]} entra="izq" />
      <Insignia desde={T.mis} hasta={T.donde} texto="64 diseños" />
      <Grabacion desde={T.donde} hasta={N(3)} src="gl/grab/guia.mp4" inicio={7.95} tramos={[{hasta: N(3), fin: 13.7}]} oscuro ejemplo={false} top={300} entra="der" />
      <Insignia desde={T.donde} hasta={N(3)} texto="Dónde comprar cada cosa" />

      <Pizarra
        desde={N(3)}
        hasta={N(4)}
        renglones={[
          {en: V.dice(3, '29.000'), izq: 'Cada placa', der: '$29.000', verde: true, grande: true},
          {en: V.dice(3, '7.000'), izq: 'Hacerla', der: 'menos de $7.000'},
        ]}
      />

      <DiezQR desde={N(4)} hasta={N(6)} />
      <Insignia desde={N(4)} hasta={N(5)} texto="Arrancás con $50.000" />
      <Gratis en={V.dice(4, 'regalo')} hasta={N(5)} top={930} left={null} />
      <Insignia desde={N(5)} hasta={N(6)} texto="Si vendés las 10" />
      <Estampa en={V.dice(5, '290.000') - 2} hasta={N(6)} texto="$290.000" tam={130} top={900} left={null} fondo={VERDE} tinta="#06210f" rot={-6} />

      {/* programarlas desde el celu, la ficha con los usos y el mensaje para el dueño */}
      <Grabacion desde={N(6)} hasta={T.mostras} src="gl/grab/activar.mp4" inicio={0.7} tramos={[{hasta: T.mostras, fin: 7.0}]} zooms={[{en: N(6) + 4, a: 1.3, x: 195, y: 450}]} entra="der" />
      <Grabacion desde={T.mostras} hasta={T.asi} src="gl/grab/ficha.mp4" inicio={0.55} tramos={[{hasta: T.asi, fin: 3.5}]} zooms={[{en: T.mostras + 4, a: 1.45, x: 195, y: 190}]} entra="izq" />
      <Grabacion desde={T.asi} hasta={N(7)} src="gl/grab/mensaje.mp4" inicio={0.6} tramos={[{hasta: N(7), fin: 4.7}]} zooms={[{en: T.asi + 4, a: 1.45, x: 195, y: 150}]} entra="der" />

      <Insignia desde={N(7)} hasta={T.comenta} texto="La recibís al instante" />
      {/* TikTok (Pedro, 13/11/2026): el cierre pide el comentario, que es lo que empuja el video */}
      <Sequence from={T.comenta}>
        <Titulo hasta={9999} renglones={[['Comentá', 96], ['GUÍA', 160, true, ORO], ['y te paso el link', 80]]} />
      </Sequence>

      <Corte en={T.fabricar} />
      <Corte en={T.placas} />
      <Corte en={N(1)} />
      <Corte en={N(2)} />
      <Corte en={N(3)} />
      <Corte en={N(4)} />
      <Corte en={N(6)} />
      <Corte en={N(7)} />

      <Subtitulos palabras={PALABRAS} doradas={CLAVES} y={1440} />
      <Voz src="ga1/colo/voz.wav" inicio={V.inicio} />
      <Sonidos lista={SONIDOS} />
    </AbsoluteFill>
  );
};
export const DURACION_GA1 = V.duracion / 30;
