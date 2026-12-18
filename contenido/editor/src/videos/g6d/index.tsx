// G6d "Depende de vos" (10/11/2026), idea de Pedro, de la familia del G6 "La cuenta", solo como reel de prueba de
// Instagram (la cuenta no la tienen que ver sus seguidores, que son dueños y revendedores). "Si vendés una por día,
// ganás 600. Si vendés dos, 1.200. Si vendés tres, 1.800. Todo de ganancia, depende de vos… la guía cuesta tanto, viene
// con 10 de regalo y esos 10 te pueden generar 200" (Pedro). Cuentas con los números del G6: unos USD 20 por tarjeta
// (se hace con menos de 7 y se vende a 25 o 30) por 30 días. Voz clonada de Pedro (colo, Eleven v4, TEMPO 1.2,
// PAUSA 0.38), con el "Comentá GUÍA" adentro del mismo pedido. Tomas solo de las del G6, que ya funcionaron (Pedro).
//   "Una tarjeta por día" · la escalera 600 / 1.200 / 1.800 · la cuenta y "depende de vos" · USD 27 · la guía web ·
//   los 10 QR, +20 cada uno, +USD 200 · Comentá GUÍA
// Render: npx remotion render src/index-reels.ts g6d-reel "../Videos/Por subir/Ideas de Claude/G6d - Depende de vos (reel).mp4" --gl=angle
import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {cargarFuente} from '../../coloz/marca';
import {Subtitulos} from '../../coloz/Subtitulos';
import {armarVoz, Corte, Sonidos, Toma, Velo, Voz, type Datos} from '../rev/comun';
import {Precio, Titulo} from '../ganuncios/escenas';
import {GuiaWeb} from '../ganuncios/guiaweb';
import {Pizarra} from '../ganuncios/nuevas';
import {CierreRegalo, Escalera} from './escenas';
import datos from '../../../public/g6d/colo/datos.json';

const V = armarVoz(datos as Datos, 6);
const T = {
  escalera: V.dice(0, 'ganás') - 4,
  cuenta: V.nota(3) - 2,
  vos: V.nota(4) - 2,
  precio: V.nota(5) - 2,
  guia: V.dice(5, 'enseño') - 2,
  cierre: V.nota(6) - 2,
};
const TOMAS: [string, number, number, number][] = [
  ['crudos/10-pila.mp4', 0, V.dice(0, 'por') - 2, 0.3], // "Si vendés una de estas tarjetas": el abanico
  ['crudos/45-instala.mp4', V.dice(0, 'por') - 2, V.dice(0, 'ganás') - 2, 1.2], // "por día": la instalación
  ['crudos/10-plata.mp4', V.dice(0, 'ganás') - 2, V.nota(1) - 2, 0.2], // "ganás unos 600 dólares al mes": la plata
  ['crudos/42n-toque.mp4', V.nota(1) - 2, V.nota(2) - 2, 0.8], // "Si vendés dos por día, 1.200"
  ['rev/r1-local.mp4', V.nota(2) - 2, T.cuenta, 0], // "Si vendés tres, 1.800": un local
  ['crudos/45-paradas.mp4', T.cuenta, V.dice(3, 'hacer') - 2, 0.2], // "Y todo eso es ganancia"
  ['crudos/45-mesa.mp4', V.dice(3, 'hacer') - 2, V.dice(3, 'vende') - 2, 0.6], // "hacer una te cuesta menos de 7"
  ['rev/r1-placas.mp4', V.dice(3, 'vende') - 2, T.vos, 0.6], // "se vende a 25 o 30"
  ['crudos/47-mostrador.mp4', T.vos, T.precio + 2, 0.1], // "Cuánto ganás depende de vos"
];
const WEB = ['01-inicio', '02-pvc', 'p07', '05-pasos'].map((n) => `guia/web/${n}.jpg`);
const CAMBIOS = [V.dice(5, 'fabricarlas'), V.dice(5, 'venderlas'), V.dice(5, 'cero')];

const CLAVES = ['27', 'fabricarlas', 'venderlas', 'cero'];
// todo lo demás va escrito en grande (la escalera, la cuenta, "depende de vos" y el cierre)
const PALABRAS = V.subtitulos([0, 1, 2, 3, 4, 6]);

const SONIDOS: [number, string, number][] = [
  ...TOMAS.slice(1, 5).map(([, d]): [number, string, number] => [d, 'shutter-modern', 0.07]),
  [T.escalera, 'woosh-grave', 0.14],
  [V.dice(0, '600') + 6, 'cha-ching', 0.1],
  [V.dice(1, '1.200') + 4, 'cha-ching', 0.11],
  [V.dice(2, '1.800') + 4, 'cha-ching', 0.13],
  [T.cuenta, 'whip', 0.14],
  [V.dice(3, '7') - 3, 'tic', 0.12],
  [V.dice(3, '25') - 3, 'tic', 0.12],
  [V.dice(3, '30') + 4, 'cha-ching', 0.08],
  [V.dice(3, '30') + 18, 'tic', 0.12],
  [T.vos, 'woosh-grave', 0.14],
  [V.dice(4, 'vos'), 'ding', 0.1],
  [T.precio, 'woosh-grave', 0.14],
  [V.dice(5, '27'), 'punch', 0.08],
  [T.guia, 'whip', 0.14],
  ...CAMBIOS.map((c): [number, string, number] => [c, 'tic', 0.08]),
  [T.cierre, 'woosh-grave', 0.15],
  [V.dice(6, 'vendés'), 'whip', 0.12],
  [V.dice(6, '200') + 6, 'cha-ching', 0.12],
  [V.dice(6, 'guía') - 3, 'tic', 0.12],
];

export const G6dReel: React.FC = () => {
  cargarFuente();
  return (
    <AbsoluteFill style={{backgroundColor: '#0b0f1a'}}>
      {TOMAS.map(([src, d, h, i]) => <Toma key={src} src={src} desde={d} hasta={h} inicio={i} />)}
      <Velo />
      <Titulo hasta={T.escalera} renglones={[['Una tarjeta', 100], ['por día', 120, true]]} />
      <Escalera
        desde={T.escalera}
        hasta={T.cuenta}
        filas={[
          {en: T.escalera, desde: V.dice(0, 'ganás'), llega: V.dice(0, '600') + 6, por: '1 por día', valor: 600},
          {en: V.nota(1) - 2, desde: V.dice(1, 'dos'), llega: V.dice(1, '1.200') + 4, por: '2 por día', valor: 1200},
          {en: V.nota(2) - 2, desde: V.dice(2, 'tres'), llega: V.dice(2, '1.800') + 4, por: '3 por día', valor: 1800},
        ]}
      />
      <Pizarra
        desde={T.cuenta}
        hasta={T.precio}
        renglones={[
          {en: V.dice(3, '7'), izq: 'Hacer una', der: 'menos de USD 7'},
          {en: V.dice(3, '25'), izq: 'Se vende a', der: 'USD 25 a 30'},
          {en: V.dice(3, '30') + 4, izq: 'Te quedan', der: 'USD 20', verde: true},
          {en: V.dice(3, '30') + 18, izq: 'Una por día, al mes', der: 'USD 600', verde: true, grande: true},
        ]}
      />
      <Sequence from={T.vos} durationInFrames={T.precio - T.vos}>
        <Titulo hasta={T.precio - T.vos} top={1000} renglones={[['Cuánto ganás', 76], ['depende de vos', 112, true]]} />
      </Sequence>
      <Precio desde={T.precio} hasta={T.guia + 2} precio={V.dice(5, '27')} />
      <GuiaWeb desde={T.guia} hasta={T.cierre + 2} pantallas={WEB} cambios={CAMBIOS} rotulo="Guía paso a paso" />
      <CierreRegalo
        desde={T.cierre}
        regalo={V.dice(6, '10')}
        vendes={V.dice(6, 'vendés')}
        llega={V.dice(6, '200') + 6}
        comenta={V.dice(6, 'comentá')}
        clave={V.dice(6, 'guía')}
        sigue={V.dice(6, 'paso')}
      />

      <Corte en={T.cuenta} />
      <Corte en={T.precio} />
      <Corte en={T.guia} />
      <Corte en={T.cierre} />

      <Subtitulos palabras={PALABRAS} doradas={CLAVES} y={1490} />
      <Voz src="g6d/colo/voz.wav" inicio={V.inicio} />
      <Sonidos lista={SONIDOS} />
    </AbsoluteFill>
  );
};
export const DURACION_G6D_REEL = V.duracion / 30;
