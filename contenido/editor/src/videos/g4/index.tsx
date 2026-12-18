// G4 "Cada negocio de tu ciudad necesita esto" (4/11/2026), anuncio de la guía para otros países: la oportunidad.
// Voz de Juan Carlos (latina, Eleven v4) leída de corrido (MODELO=eleven_v4 node crudo-narrado.mjs g4 juancarlos).
//   la ciudad del R2 desde arriba con el título (portada) · baja a la cuadra: salen contentos y las estrellas se caen ·
//   el toque real · lo que cuesta hacerla y a cuánto se vende · la ciudad se llena de pines y los rubros · la guía ·
//   cierre
// Render: npx remotion render g4 ../material/guia/G4.mp4 --gl=angle
import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {cargarFuente} from '../../coloz/marca';
import {Subtitulos} from '../../coloz/Subtitulos';
import {armarVoz, CELESTE, Corte, s, Sonidos, Toma, Velo, Voz, type Datos} from '../rev/comun';
import {Cierre10, Costo, EscenaCiudad, GenteSale, PinesCiudad, Rubros, Titulo} from '../ganuncios/escenas';
import {GuiaWeb} from '../ganuncios/guiaweb';
import datosJC from '../../../public/g4/juancarlos/datos.json';
import datosColo from '../../../public/g4/colo/datos.json';

// la voz de Juan Carlos (la de los anuncios del 4 al 7/11) o la clonada de Pedro (colo, desde el 7/11/2026)
const crear = (datos: Datos, voz: string) => {
  const V = armarVoz(datos, 6);

  const T = {
    ciudad: 0,
    toque: V.nota(2) - 2,
    costo: V.nota(3) - 2,
    rubros: V.nota(4) - 2,
    guia: V.nota(5) - 2,
    cierre: V.nota(6) - 2,
  };
  // las cuatro hojas que se pasan, parejas entre que arranca la guía y el cierre
  // la guía web (6/11/2026, Pedro: "la guía ya no es un PDF"): las pantallas de verdad en celulares, una por pedazo de la frase
  const WEB = ['01-inicio', '02-pvc', '03-stand', '04-laser', 'p04', 'p07', '05-pasos'].map((n) => `guia/web/${n}.jpg`);
  const mue = V.dice(5, 'muestro') - 2;
  const CAMBIOS = [mue, mue + 10, mue + 20, V.dice(5, 'fabricarlas') + 4, V.dice(5, 'venderlas') - 4, V.dice(5, 'de') - 4];
  const RUBROS: ['restaurantes' | 'peluquerias' | 'gimnasios' | 'veterinarias', number][] = [
    ['restaurantes', V.dice(4, 'Restaurantes')],
    ['peluquerias', V.dice(4, 'peluquerías')],
    ['gimnasios', V.dice(4, 'gimnasios')],
    ['veterinarias', V.dice(4, 'veterinarias')],
  ];

  const CLAVES = ['contentos', 'no', 'tiempo', 'acercan', 'celular', 'segundos', 'cuesta', '7', 'dólares', '25', '30', 'cualquiera', 'clientes', 'guía', 'fabricarlas', 'venderlas', 'ciudad', 'cero'];
  // en el costo los números van escritos en grande: sin subtítulos
  const PALABRAS = V.subtitulos([0, 3, 6]);

  const SONIDOS: [number, string, number][] = [
    [24, 'woosh-grave', 0.12],
    [V.nota(1) - 10, 'whoosh', 0.1],
    [V.dice(1, 'no'), 'tun', 0.08],
    [T.toque, 'whip', 0.14],
    [T.toque + 39, 'tic', 0.12],
    [T.toque + 81, 'ding', 0.1],
    [T.costo, 'woosh-grave', 0.15],
    [T.costo + 4, 'tic', 0.1],
    [T.costo + 9, 'tic', 0.1],
    [T.costo + 14, 'tic', 0.1],
    [V.dice(3, '7') - 4, 'punch', 0.08],
    [V.dice(3, 'vende'), 'whoosh', 0.1],
    [V.dice(3, '25') - 4, 'cha-ching', 0.1],
    [T.rubros, 'whoosh', 0.14],
    ...RUBROS.map(([, en]): [number, string, number] => [en - 2, 'tic', 0.12]),
    [T.guia, 'whip', 0.15],
    ...CAMBIOS.map((c): [number, string, number] => [c, 'tic', 0.08]),
    [T.cierre, 'woosh-grave', 0.15],
    [V.dice(6, '10') + 16, 'cha-ching', 0.12],
  ];

  const Componente: React.FC = () => {
    cargarFuente();
    return (
      <AbsoluteFill style={{backgroundColor: '#0b0f1a'}}>
        <EscenaCiudad
          desde={T.ciudad}
          hasta={T.toque + 2}
          claves={[
            {f: 0, p: [26, 92, 72], t: [0, 0, 0], fov: 36},
            {f: 24, p: [23, 86, 69], t: [0, 0, 0], fov: 36},
            {f: V.nota(1) - 8, p: [2.2, 4.4, 15], t: [0, 3.3, 3.8], fov: 50, e: Easing.inOut(Easing.cubic)},
            {f: T.toque, p: [1.4, 3.9, 15.6], t: [0.3, 2.4, 3.8], fov: 50},
          ]}
          encima={<Titulo hasta={V.nota(1) - 4} renglones={[['Cada negocio de tu ciudad', 62], ['necesita', 132, true], ['más reseñas', 62]]} />}
        >
          <GenteSale sale={V.nota(1) - 12} apaga={V.dice(1, 'no')} />
        </EscenaCiudad>
        <Toma src="crudos/45-toque.mp4" desde={T.toque} hasta={T.costo} inicio={0.9} />
        <Velo />
        <Costo desde={T.costo} hasta={T.rubros + 2} cuesta={V.dice(3, 'cuesta')} siete={V.dice(3, '7')} vende={V.dice(3, 'vende')} precio={V.dice(3, '25')} />
        <EscenaCiudad
          desde={T.rubros}
          hasta={T.guia + 2}
          claves={[
            {f: T.rubros, p: [1.6, 4.2, 14.5], t: [0, 3, 3.8], fov: 50},
            {f: T.rubros + 60, p: [10, 52, 50], t: [0, 0, 2], fov: 40, e: Easing.inOut(Easing.cubic)},
            {f: T.guia, p: [6, 64, 56], t: [0, 0, 0], fov: 40},
          ]}
          encima={<Rubros lista={RUBROS} hasta={T.guia} />}
        >
          <PinesCiudad desde={V.dice(4, 'cualquiera')} hasta={V.dice(4, 'veterinarias')} />
        </EscenaCiudad>
        <GuiaWeb desde={T.guia} hasta={T.cierre + 6} pantallas={WEB} cambios={CAMBIOS} rotulo="Guía paso a paso" />
        <Cierre10 desde={T.cierre} regalo={V.dice(6, '10')} toca={V.dice(6, 'tocá')} />

        <Corte en={T.toque} />
        <Corte en={T.costo} />
        <Corte en={T.rubros} />
        <Corte en={T.guia} />

        <Subtitulos palabras={PALABRAS} doradas={CLAVES} color={CELESTE} y={1420} alturas={[{desde: s(T.guia), hasta: s(T.cierre), y: 1490}]} />
        <Voz src={voz} inicio={V.inicio} />
        <Sonidos lista={SONIDOS} />
      </AbsoluteFill>
    );
  };
  return {Componente, duracion: V.duracion / 30};
};
const jc = crear(datosJC as Datos, 'g4/juancarlos/voz.wav');
const colo = crear(datosColo as Datos, 'g4/colo/voz.wav');
export const G4 = jc.Componente;
export const DURACION_G4 = jc.duracion;
export const G4Colo = colo.Componente;
export const DURACION_G4_COLO = colo.duracion;
