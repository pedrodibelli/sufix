// G6c "Un negocio por día" (10/11/2026), versión del G6 "La cuenta" para otros países, solo como reel de prueba de
// Instagram (Pedro: "no quiero que esa cuenta la vean mis seguidores que son dueños de locales o revendedores").
// Cambia el gancho: arranca con el resultado ("un negocio por día, unos 800 al mes") y después lo demuestra. Los
// números son los mismos del G6 (hacerla, menos de USD 7; se vende a 25 o 30; casi dos por negocio, unos 40 por
// negocio; más de 700 el primer mes). Voz clonada de Pedro (colo, Eleven v4, TEMPO 1.2, PAUSA 0.38), con el
// "Comentá GUÍA" adentro del mismo pedido.
//   la placa en un local, el toque, la plata, la mesa (portada con el resultado) · la cuenta arriba de las tomas, la
//   farmacia, las dos placas en el auto, Microscalp, dos frentes de negocios, el pedido · "+USD 700" · la ciudad sin placas (3D) · USD 27 · la guía web · cierre
// Render: npx remotion render src/index-reels.ts g6c-reel "../Videos/Por subir/Ideas de Claude/G6c - Un negocio por día (reel).mp4" --gl=angle
import React from 'react';
import {AbsoluteFill, Easing, useCurrentFrame, useVideoConfig} from 'remotion';
import {cargarFuente} from '../../coloz/marca';
import {Subtitulos} from '../../coloz/Subtitulos';
import {armarVoz, Corte, entre, Foto, s, sp, Sonidos, Toma, Velo, Voz, type Datos} from '../rev/comun';
import {Cierre10, Contador, EscenaCiudad, Precio, PuntosNegocios, Texto, UnaPaga} from '../ganuncios/escenas';
import {CierreGuia} from '../gh/escenas';
import {GuiaWeb} from '../ganuncios/guiaweb';
import {Pizarra} from '../ganuncios/nuevas';
import datosReel from '../../../public/g6c/colo/datos.json';
import datosAnuncio from '../../../public/g6c/anuncio/colo/datos.json';

// 12/11/2026: la misma edición en dos versiones, el reel de prueba ("Comentá GUÍA") y el anuncio ("Tocá el botón",
// la voz del reel con el final de gh/fin-anuncio, armada con empalmar.mjs).
// el título del arranque va apareciendo con la voz (Pedro, 12/11/2026): "Un negocio" / "por día" y, cuando dice "800",
// USD 800 grande y centrado con "al mes" chiquito abajo, sin el igual
const TituloHablado: React.FC<{hasta: number; negocio: number; dia: number; plata: number; mes: number}> = ({hasta, negocio, dia, plata, mes}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f >= hasta) return null;
  const sale = entre(f, hasta - 6, hasta);
  const entra = (desde: number, tam = 1): React.CSSProperties => {
    const e = sp(f, desde, fps, 13, 200);
    return {opacity: f < desde ? 0 : Math.min(1, e * 1.4), translate: `0px ${(1 - e) * 28}px`, scale: tam === 1 ? 1 : 0.55 + Math.min(1, e) * 0.45};
  };
  return (
    <div style={{position: 'absolute', top: 330, left: 70, right: 70, textAlign: 'center', opacity: 1 - sale, translate: `0px ${-sale * 30}px`}}>
      <div style={entra(negocio)}><Texto tam={96}>Un negocio</Texto></div>
      <div style={entra(dia)}><Texto tam={74}>por día</Texto></div>
      <div style={{...entra(plata, 2), marginTop: 26}}><Texto tam={176} clave>USD 800</Texto></div>
      <div style={entra(mes)}><Texto tam={52}>al mes</Texto></div>
    </div>
  );
};

const crear = (datos: Datos, anuncio: boolean) => {

const V = armarVoz(datos, 6);
const T = {
  cuenta: V.nota(1) - 2,
  mes: V.nota(4) - 2,
  ciudad: V.nota(5) - 2,
  precio: V.nota(6) - 2,
  guia: V.dice(6, 'enseño') - 2,
  paga: V.nota(7) - 2,
  cierre: V.dice(7, 'Trae') - 2,
};
// "Cada negocio te compra casi dos": la foto de las dos placas en el auto, camino al local
const DOS = {desde: V.nota(2) - 2, hasta: V.dice(2, 'así') - 2};
const TOMAS: [string, number, number, number][] = [
  ['crudos/47-placa.mp4', 0, V.dice(0, 'Con') - 2, 0], // "Un negocio por día": la placa en un local
  ['crudos/47-nfc.mp4', V.dice(0, 'Con') - 2, V.dice(0, 'dólares') - 2, 0.5], // "Con eso ganás unos 800": el toque
  ['crudos/10-plata.mp4', V.dice(0, 'dólares') - 2, V.dice(0, 'vendiendo') - 2, 0], // "dólares al mes": la plata
  ['crudos/42n-mesa.mp4', V.dice(0, 'vendiendo') - 2, T.cuenta, 0.5], // "vendiendo estas tarjetas"
  ['crudos/45-placas.mp4', T.cuenta, V.dice(1, 'Hacer') - 2, 0.3], // "Te hago la cuenta"
  ['crudos/10-qr-negro.mp4', V.dice(1, 'Hacer') - 2, V.dice(1, 'vende') - 2, 0], // "Hacer una te cuesta menos de 7"
  ['crudos/48-a.mp4', V.dice(3, 'son') - 2, T.mes, 0], // "son unos 800 al mes": el pedido
  ['crudos/43n-pila.mp4', T.mes, V.dice(4, 'hice') - 2, 0.3], // "Yo en mi primer mes en Argentina"
  ['rev/r1-cierra.mp4', V.dice(4, 'hice') - 2, T.ciudad, 0], // "hice más de 700, así que la cuenta da"
];
// fotos: "se vende a 25 o 30" (la farmacia), "te quedan unos 40 por negocio" (Microscalp) y "Si cerrás uno por día"
// (dos frentes de negocios, mitad y mitad)
const UNO = [V.nota(3) - 2, V.dice(3, 'son') - 2];
const mitad = Math.round((UNO[0] + UNO[1]) / 2);
const FOTOS: [string, number, number, string][] = [
  ['crudos/52-cli-farmacia.jpg', V.dice(1, 'vende') - 2, DOS.desde, '50% 60%'],
  ['crudos/45-dos-placas.jpg', DOS.desde, DOS.hasta, '50% 60%'],
  ['crudos/52-cli-microscalp.jpg', DOS.hasta, V.nota(3) - 2, '50% 55%'],
  ['crudos/52-t-restaurante.jpg', UNO[0], mitad, '50% 50%'],
  ['crudos/52-t-barberia.jpg', mitad, UNO[1], '50% 50%'],
];
const WEB = ['01-inicio', '02-pvc', 'p07', '05-pasos'].map((n) => `guia/web/${n}.jpg`);
const CAMBIOS = [V.dice(6, 'fabricarlas'), V.dice(6, 'venderlas'), V.dice(6, 'cero')];

const CLAVES = ['700', 'Argentina', 'da', 'miles', 'negocios', 'todavía', '27', 'fabricarlas', 'venderlas', 'cero'];
// el resultado va como título; la cuenta va escrita (sin subtítulos); el cierre, tampoco
const PALABRAS = V.subtitulos([0, 1, 2, 3, 7]);

const SONIDOS: [number, string, number][] = [
  [V.dice(0, '800'), 'cha-ching', 0.08],
  ...TOMAS.slice(1, 4).map(([, d]): [number, string, number] => [d, 'shutter-modern', 0.07]),
  [T.cuenta, 'woosh-grave', 0.14],
  [V.dice(1, '7') - 3, 'tic', 0.12],
  [V.dice(1, '25') - 3, 'tic', 0.12],
  ...FOTOS.map(([, d]): [number, string, number] => [d, 'shutter-modern', 0.06]),
  [V.dice(2, 'dos') - 3, 'tic', 0.12],
  [V.dice(2, '40') - 3, 'cha-ching', 0.08],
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
  ...((anuncio
    ? [[V.dice(7, '10'), 'pop', 0.1], [V.dice(7, 'vendés'), 'whip', 0.12], [V.dice(7, '200') + 6, 'cha-ching', 0.12], [V.dice(7, 'botón') - 3, 'tic', 0.12]]
    : [[V.dice(7, '10') + 16, 'cha-ching', 0.12], [V.dice(7, 'guía') - 3, 'tic', 0.12]]) as [number, string, number][]),
];

const Comp: React.FC = () => {
  cargarFuente();
  return (
    <AbsoluteFill style={{backgroundColor: '#0b0f1a'}}>
      {TOMAS.map(([src, d, h, i]) => <Toma key={src} src={src} desde={d} hasta={h} inicio={i} />)}
      {FOTOS.map(([src, d, h, pos]) => <Foto key={src} src={src} desde={d} hasta={h} pos={pos} />)}
      <Velo />
      <TituloHablado hasta={T.cuenta} negocio={V.dice(0, 'Un') - 2} dia={V.dice(0, 'por') - 2} plata={V.dice(0, '800') - 2} mes={V.dice(0, 'mes') - 2} />
      <Pizarra
        desde={T.cuenta}
        hasta={T.mes}
        renglones={[
          {en: V.dice(1, '7'), izq: 'Hacer una', der: 'menos de USD 7'},
          {en: V.dice(1, '25'), izq: 'Se vende a', der: 'USD 25 a 30'},
          {en: V.dice(2, 'dos'), izq: 'Cada negocio', der: '× 2'},
          {en: V.dice(2, '40'), izq: 'Por negocio', der: 'USD 40', verde: true},
          {en: V.dice(3, '800'), izq: 'Uno por día, al mes', der: 'USD 800', verde: true, grande: true},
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
      {anuncio ? (
        <CierreGuia desde={T.cierre} precio={V.dice(6, '27')} regalo={V.dice(7, '10')} vendes={V.dice(7, 'vendés')} llega={V.dice(7, '200') + 6} toca={V.dice(7, 'tocá')} />
      ) : (
        <Cierre10 desde={T.cierre} regalo={V.dice(7, '10')} toca={V.dice(7, 'comentá')} comenta={{clave: V.dice(7, 'guía'), sigue: V.dice(7, 'paso')}} />
      )}

      <Corte en={T.cuenta} />
      <Corte en={T.mes} />
      <Corte en={T.ciudad} />
      <Corte en={T.precio} />
      <Corte en={T.guia} />
      <Corte en={T.paga} />

      <Subtitulos palabras={PALABRAS} doradas={CLAVES} y={1420} alturas={[{desde: s(T.guia), hasta: s(T.paga), y: 1490}]} />
      <Voz src={anuncio ? 'g6c/anuncio/colo/voz.wav' : 'g6c/colo/voz.wav'} inicio={V.inicio} />
      <Sonidos lista={SONIDOS} />
    </AbsoluteFill>
  );
};
return {Comp, duracion: V.duracion / 30};
};

const reel = crear(datosReel as Datos, false);
export const G6cReel = reel.Comp;
export const DURACION_G6C_REEL = reel.duracion;
const anuncio = crear(datosAnuncio as Datos, true);
export const G6cAnuncio = anuncio.Comp;
export const DURACION_G6C_ANUNCIO = anuncio.duracion;
