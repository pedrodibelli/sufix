// "El trato · Día 2" (15/11/2026): la estrategia, en una sola toma como el Día 1 que aprobó Pedro. No es "cómo empezó"
// (lo rechazó): es "cómo pienso llegar a los 3.000 y por qué elegí esto" (no trading ni dropshipping; apuesta a lo que
// empezó hace casi dos meses: vio un video, en su zona ninguno la tenía, pensó que podía ser él, la diseñó, salió a
// ofrecerlas, armó la web y los anuncios en Instagram), para que en el día 3 se entienda de dónde sale cada venta. La cámara sale de la casa a la cuadra de negocios y vuelve, sin cortes.
// REHECHO EL 16/11/2026 con el gancho y el cierre fijos de la serie (Pedro: TikTok 100 vistas, YouTube 11; arrancaba con
// 2 s de la casa de lejos). Abre con Pedro y "USD 3.000" desde el cuadro 0, "Día 2 de 47" va después del papá, y cierra
// "Me quedan 46 días. ¿Llego o no llego?". El cuerpo que aprobó (notas 2 a 9) no se tocó.
// Voz: MODELO=eleven_v4 TEMPO=1.15 PAUSA=0.42 node crudo-narrado.mjs reto2/ini colo  (gancho, "Día 2 de 47. Y hoy te cuento…" y la vecina)
//      MODELO=eleven_v4 TEMPO=1.15 PAUSA=0.42 node crudo-narrado.mjs reto2/fin colo  (la vecina, "Y con esto…" y el cierre)
//      node empalmar.mjs public/reto2/colo public/reto2/ini/colo:0-1 public/reto2/cuerpo/colo:2-9 public/reto2/fin/colo:1-2
//   (cuerpo = la voz del 15/11). LA FRASE FIJA DEL GANCHO, para los otros días: public/reto2/ini/colo:0-0.
// Render: npx remotion render src/index-reto.ts reto-dia2 "../Videos/Por subir/TikTok/El trato - Día 2.mp4" --gl=angle
// LLEVA es el acumulado real al cierre del día anterior (../../../../el-trato.md); la voz no lo dice.
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {cargarFuente} from '../../coloz/marca';
import {Subtitulos} from '../../coloz/Subtitulos';
import {armarVoz, s, Sonidos, Voz, type Datos} from '../rev/comun';
import {Tarjeta} from '../sa1/mundo';
import {PAPA, PEDRO, Recorte, type LookD, type PoseD, type V3} from '../reto/dibujo';
import {Casa, DIAS, ESCRITORIO, MESA, PLAN, SILLA_CUARTO, SILLA_PAPA, Y2, casillero, prepararReto, type CasaProps} from '../reto/casa';
import {Burbuja, Etiqueta, Golpe, Marcador, Monedas, ORO, Velo, sp, tramo} from '../reto/capas';
import {Ambiente, Camara, Globo, ab, crearCamara, entraSale, lim, mix, sale, sombras, type Clave} from '../reto/toma-comun';
import {Cruz, NEGOCIOS, Negocios, SUELO, VEREDA_Z, VideoTikTok, prepararZona, sobre} from './zona';
import datosVoz from '../../../public/reto2/colo/datos.json';

const DIA = 2;
const DE = 47;
// La ganancia real desde el 15/11, en dólares. Se cambia el día que se sube (la calcula Claude con las ventas y los anuncios).
const LLEVA = 60; // el Día 1 cerrado (15/11): entraron USD 81 y salieron 21 de anuncios
const QUEDAN = 46;

const crear = (datos: Datos) => {
  const V = armarVoz(datos, 3);
  const T = {
    tresmil1: V.dice(0, '3.000'),
    antes: V.dice(0, 'antes') - 2,
    sino: V.dice(0, 'Si') - 2,
    manda: V.dice(0, 'manda'),
    dia: V.nota(1) - 2, // "Día 2 de 47"
    de0: V.dice(1, 'de') - 2,
    yhoy: V.dice(1, 'Y') - 2,
    como: V.dice(1, 'cómo') - 2,
    no: V.nota(2) - 2,
    tampoco: V.dice(2, 'Tampoco') - 2,
    trading: V.dice(2, 'trading'),
    drop: V.dice(2, 'dropshipping'),
    apostar: V.nota(3) - 2,
    algo: V.dice(3, 'algo') - 2,
    n2: V.dice(3, 'cuando') - 2, // desde acá, el video que vio
    vi: V.dice(3, 'vi') - 2,
    una: V.dice(3, 'Una') - 2,
    tocas: V.dice(3, 'tocas'),
    lleva: V.dice(3, 'lleva') - 2,
    resena: V.dice(3, 'reseña'),
    n3: V.nota(4) - 2,
    negocios3: V.dice(4, 'negocios'),
    ninguno: V.dice(4, 'Ninguno'),
    n4: V.nota(5) - 2,
    podia: V.dice(5, 'podía') - 2,
    yo: V.dice(5, 'yo'),
    crear: V.dice(5, 'Crear') - 2,
    marca: V.dice(5, 'marca'),
    llenar: V.dice(5, 'llenar'),
    zona4: V.dice(5, 'zona'),
    n5: V.nota(6) - 2,
    y5: V.dice(6, 'y') - 2,
    n6: V.nota(7) - 2,
    negocio6: V.dice(7, 'negocio'),
    por6: V.dice(7, 'por'),
    n7: V.nota(8) - 2,
    web: V.dice(8, 'web'),
    sin: V.dice(8, 'sin') - 2,
    n8: V.nota(9) - 2,
    anuncios: V.dice(9, 'anuncios'),
    instagram: V.dice(9, 'Instagram'),
    n9: V.nota(10) - 2,
    n10: V.nota(10) - 2,
    tresmil: V.dice(10, '3.000'),
    me: V.nota(11) - 2,
    cuarentaseis: V.dice(11, '46'),
    llego: V.dice(11, 'Llego') - 2, // "¿Llego o no llego?"
  };
  const FIN = V.duracion + 26;
  const E = ESCRITORIO;
  const PLACA: V3 = [E[0] + 0.5, Y2 + 0.81, E[2] - 0.07];
  const MONITOR: V3 = [-0.5, Y2 + 1.16, -1.5];
  const FIESTA: V3 = [-0.3, Y2, 0.35];
  const ENERO: V3 = mix([PLAN[0], PLAN[1], PLAN[2]], casillero(DIAS - 1), 0.82);
  const CABEZA_PARADO: V3 = [FIESTA[0], Y2 + 1.72, FIESTA[2]];
  // la primera caminata (mira los negocios) y la segunda (sale a ofrecerlas)
  const X1: [number, number] = [4.8, 16.2];
  const F1: [number, number] = [T.n3 + 14, T.n4 - 2];
  const X2: [number, number] = [5.0, 12.2];
  const F2: [number, number] = [T.n6 + 6, T.n7 - 2];
  const x1 = (f: number) => X1[0] + (X1[1] - X1[0]) * lim((f - F1[0]) / (F1[1] - F1[0]));
  const x2 = (f: number) => X2[0] + (X2[1] - X2[0]) * lim((f - F2[0]) / (F2[1] - F2[0]));
  // dónde está Pedro: en el cuarto, o en la vereda (los cambios pasan mientras la cámara viaja)
  const AFUERA1: [number, number] = [T.n3 + 6, T.n5 + 6];
  const AFUERA2: [number, number] = [T.n6 + 6, T.n7 + 6];

  // ---------- el viaje de la cámara: una sola toma ----------
  const CLAVES: Clave[] = [
    // El gancho fijo de la serie, una imagen de ~1 s por frase y nítida desde el cuadro 0 (sin viaje ni desenfoque).
    // "tengo que ganar": Pedro de frente, con el número ya puesto
    {f: 0, mov: 0, p: [0.3, Y2 + 1.5, 3.75], p2: [0.2, Y2 + 1.49, 3.5], t: [-0.3, Y2 + 1.46, 0.35], fov: ab(30, 1.32)},
    // "3.000 dólares": un golpe hacia la cara
    {f: T.tresmil1 + 6, mov: 6, p: [0.05, Y2 + 1.5, 3.05], p2: [0.0, Y2 + 1.5, 2.9], t: [-0.3, Y2 + 1.5, 0.35], fov: ab(30, 1.32)},
    // "antes de enero": el último casillero de la hoja
    {f: T.antes + 9, mov: 10, p: [0.8, Y2 + 1.5, 0.3], p2: [0.82, Y2 + 1.44, -0.1], t: ENERO, fov: ab(21)},
    // "si no, mi papá": baja al comedor, el papá de brazos cruzados mirando para arriba
    {f: T.sino + 12, mov: 14, p: [-0.15, 1.52, 4.7], p2: [-0.3, 1.48, 4.45], t: [-0.5, 1.22, 1.05], fov: ab(32), arco: [0, 0, 1.2]},
    // "me manda a trabajar": se le va encima
    {f: T.manda + 6, mov: 6, p: [-0.42, 1.5, 3.55], p2: [-0.46, 1.5, 3.4], t: [-0.5, 1.34, 1.05], fov: ab(32)},
    // "Día 2 de 47": sale de la casa para atrás y cae el contador
    {f: T.dia + 13, mov: 14, p: [0, 4.6, 15.2], p2: [0, 4.4, 13.3], t: [0, 5.9, 0], fov: 38},
    // "y hoy te cuento cómo pienso hacerlo": vuelve a Pedro, del otro lado
    {f: T.yhoy + 12, mov: 13, p: [-0.95, Y2 + 1.5, 3.5], p2: [-0.7, Y2 + 1.48, 3.1], t: [-0.3, Y2 + 1.46, 0.35], fov: ab(30, 1.32)},
    // "cómo pienso hacerlo": se le acerca de frente (y aparece la idea)
    {f: T.como + 8, mov: 9, p: [0.12, Y2 + 1.5, 3.0], p2: [0.2, Y2 + 1.5, 2.85], t: [-0.3, Y2 + 1.5, 0.35], fov: ab(30, 1.32)},
    // "no voy a hacer trading": el monitor con el gráfico
    {f: T.no + 12, mov: 14, p: [0.34, Y2 + 1.38, -0.15], p2: [0.22, Y2 + 1.33, -0.38], t: MONITOR, fov: ab(36), arco: [0.7, 0.25, 0]},
    // "tampoco dropshipping": cambia la pantalla y la cámara se corre apenas
    {f: T.tampoco + 10, mov: 10, suave: true, p: [-0.02, Y2 + 1.3, -0.3], p2: [-0.12, Y2 + 1.28, -0.45], t: MONITOR, fov: ab(36)},
    // "voy a apostar todo": la cara, con el puño arriba
    {f: T.apostar + 12, mov: 14, p: [0.3, Y2 + 1.5, 3.4], p2: [0.2, Y2 + 1.48, 3.15], t: [-0.3, Y2 + 1.46, 0.35], fov: ab(30, 1.32), arco: [0.7, 0.25, 0]},
    // "a algo que empecé hace casi dos meses": eso que empezó, las tarjetas sobre el escritorio
    {f: T.algo + 11, mov: 12, p: [0.42, Y2 + 1.06, -0.5], p2: [0.3, Y2 + 1.0, -0.62], t: [PLACA[0], PLACA[1], PLACA[2]], fov: ab(30), arco: [0.6, 0.3, 0]},
    // "cuando vi un video": mira más arriba para el globo
    {f: T.n2 + 12, mov: 14, p: [0.45, Y2 + 2.06, 3.5], p2: [0.2, Y2 + 2.08, 3.3], t: [-0.3, Y2 + 2.04, 0.35], fov: ab(34)},
    {f: T.lleva + 8, mov: 14, suave: true, p: [-0.6, Y2 + 2.08, 3.4], p2: [-0.45, Y2 + 2.08, 3.2], t: [-0.3, Y2 + 2.04, 0.35], fov: ab(34)},
    // "miré en los negocios de mi zona": sale a la calle y lo sigue caminando por la cuadra
    {f: T.n3 + 14, mov: 16, p: [X1[0] + 0.8, 1.7, 9.6], p2: [X1[1] + 0.4, 1.7, 9.6], t: [X1[0] + 0.4, 1.2, 0], t2: [X1[1], 1.2, 0], fov: ab(34), arco: [0, 1.2, 2.5]},
    // "y pensé que… podía ser yo": la cara, con el último negocio atrás
    {f: T.n4 + 12, mov: 14, p: [X1[1] + 0.75, 1.42, 6.9], p2: [X1[1] + 0.55, 1.4, 6.5], t: [X1[1], SUELO + 1.36, VEREDA_Z], fov: ab(30, 1.32)},
    {f: T.podia + 8, mov: 8, p: [X1[1] - 0.45, 1.38, 6.0], p2: [X1[1] - 0.35, 1.37, 5.8], t: [X1[1], SUELO + 1.36, VEREDA_Z], fov: ab(30, 1.32)},
    // "crear mi propia marca, y llenar mi zona": toda la cuadra en diagonal, desde arriba (de frente y de lejos quedaba una tira chiquita)
    {f: T.crear + 14, mov: 16, p: [2.2, 6.6, 13.8], p2: [3.0, 6.0, 13.0], t: [10.45, 3.0, 0.78], fov: 70},
    // "así que la diseñé": vuelve al cuarto, al monitor
    {f: T.n5 + 14, mov: 16, p: [0.36, Y2 + 1.42, 0.0], p2: [0.1, Y2 + 1.32, -0.45], t: MONITOR, fov: ab(36), arco: [0, 1.5, 3]},
    // "y empecé a fabricarlas en mi escritorio": las tarjetas
    {f: T.y5 + 12, mov: 12, p: [0.42, Y2 + 1.06, -0.5], p2: [0.3, Y2 + 1.0, -0.62], t: [PLACA[0], PLACA[1], PLACA[2]], fov: ab(30)},
    // "salí a ofrecerlas negocio por negocio": otra vez la calle, más cerca
    {f: T.n6 + 14, mov: 16, p: [X2[0] + 1.0, 1.3, 8.4], p2: [X2[1] + 0.5, 1.3, 8.4], t: [X2[0] + 0.5, 0.66, 0], t2: [X2[1], 0.66, 0], fov: ab(32), arco: [0, 1.2, 2.5]},
    // "después armé una web": el monitor
    {f: T.n7 + 14, mov: 16, p: [0.75, Y2 + 1.48, 0.45], p2: [0.5, Y2 + 1.36, -0.1], t: MONITOR, fov: ab(36), arco: [0, 1.5, 3]},
    // "y empecé a hacer anuncios en Instagram": se abre para atrás
    {f: T.n8 + 12, mov: 12, p: [1.05, Y2 + 1.6, 0.9], p2: [1.25, Y2 + 1.78, 2.0], t: [-0.4, Y2 + 1.15, -1.3], fov: ab(34)},
    // "con esto tengo que llegar a los 3.000": la hoja de la meta y un zoom chico al número
    {f: T.n10 + 14, mov: 16, p: [0.74, Y2 + 1.62, 0.85], p2: [0.74, Y2 + 1.62, 0.7], t: [PLAN[0], PLAN[1], PLAN[2]], fov: ab(32)},
    {f: T.tresmil + 12, mov: 16, suave: true, p: [0.72, Y2 + 1.8, 0.36], p2: [0.72, Y2 + 1.81, 0.3], t: [PLAN[0], PLAN[1] + 0.24, PLAN[2]], fov: ab(32)},
    // "me quedan 46 días": sale de la casa
    {f: T.me + 24, mov: 24, p: [0, 4.6, 15], p2: [0, 4.5, 14.1], t: [0, 5.9, 0], fov: 38},
  ];
  const {camara, proy} = crearCamara(CLAVES, FIN + 30);
  const SALE = T.me; // desde acá la cámara se va y el comedor se apaga

  // ---------- quién está y cómo ----------
  type Actor = {look: LookD; pos: V3; pose: PoseD; alto?: number};
  const habla = (f: number) => 0.25 + Math.abs(Math.sin(f * 0.85)) * 0.75;
  const tecleo = (f: number, k = 0): [number, number] => [0.7, -2.3 + Math.sin(f * 1.3 + k * 2) * 0.1];
  const abajo: {brazoI: [number, number]; brazoD: [number, number]} = {brazoI: [0.2, -0.2], brazoD: [0.2, -0.2]};
  const enCalle = (f: number) => (f >= AFUERA1[0] && f < AFUERA1[1]) || (f >= AFUERA2[0] && f < AFUERA2[1]);
  const pedro = (f: number): Actor => {
    const escritorio: Actor = {look: PEDRO, pos: SILLA_CUARTO, pose: {sentado: true, espalda: true, brazoI: tecleo(f), brazoD: tecleo(f, 1), inclina: Math.sin(f * 0.2) * 0.03}};
    const parado = (pose: PoseD): Actor => ({look: PEDRO, pos: FIESTA, pose, alto: 2048});
    // la primera vez en la calle: camina mirando los negocios, se frena y piensa
    if (f >= AFUERA1[0] && f < AFUERA1[1]) {
      const x = x1(f);
      const pos: V3 = [x, SUELO + 0.06, VEREDA_Z];
      if (f < F1[1]) return {look: PEDRO, pos, pose: {paso: (f - F1[0]) * 0.62, giro: 0.5, mira: [0.5, 0.5], cejas: f >= T.ninguno ? 0.8 : 0.2, boca: f >= T.ninguno ? 'triste' : 'seria', ...abajo}, alto: 2048};
      if (f < T.podia) return {look: PEDRO, pos, pose: {sube: 0.8, mira: [0.3, 0.9], cejas: 0.3, boca: 'seria', brazoI: [0.2, -0.2], brazoD: [1.9, 2.2], inclina: 0.04}, alto: 2048};
      const pum = Math.max(0, 1 - (f - T.podia) / 6);
      return {look: PEDRO, pos, pose: {cejas: -0.7, boca: 'sonrisa', mira: [0, 0], estira: pum * 0.7, brazoI: [0.2, -0.2], brazoD: f >= T.yo - 4 ? [2.1, 0.8] : [0.2, -0.2]}, alto: 2048};
    }
    // la segunda: sale con la tarjeta en la mano
    if (f >= AFUERA2[0] && f < AFUERA2[1]) return {look: PEDRO, pos: [x2(f), SUELO + 0.06, VEREDA_Z], pose: {paso: (f - F2[0]) * 0.62, giro: 0.45, mira: [0.5, 0.2], cejas: -0.3, boca: 'sonrisa', brazoI: [0.2, -0.2], brazoD: [1.25, 1.0]}, alto: 2048};
    if (f < T.no) {
      const gesto = Math.sin(f * 0.4);
      // arranca decidido, con el puño arriba; en "3.000 dólares" abre los ojos y levanta los dos brazos; en "cómo pienso hacerlo" señala
      if (f < T.tresmil1 - 2) return parado({boca: 'habla', abre: habla(f), cejas: -0.6, brazoD: [2.0 + gesto * 0.12, 0.9], brazoI: [0.25, -0.3], inclina: gesto * 0.03});
      if (f < T.antes + 6) return parado({boca: 'grande', ojos: 'grandes', cejas: 0.8, brazoI: [2.2, 0.4], brazoD: [2.2, 0.4], estira: Math.max(0, 1 - (f - T.tresmil1) / 6) * 0.7});
      if (f >= T.como) return parado({boca: 'sonrisa', cejas: -0.6, brazoD: [2.1, 0.8], brazoI: [0.25, -0.3], estira: Math.max(0, 1 - (f - T.como) / 6) * 0.6});
      if (f >= T.yhoy) return parado({boca: 'habla', abre: habla(f), cejas: -0.3, brazoD: [2.3 + gesto * 0.08, 0.5], dedo: 'D', brazoI: [0.25, -0.3], inclina: gesto * 0.03, estira: Math.max(0, 1 - (f - T.yhoy - 10) / 6) * 0.4});
      return parado({boca: 'habla', abre: habla(f), cejas: 0.1 + gesto * 0.2, brazoD: [1.1 + gesto * 0.25, 0.9], brazoI: [0.25, -0.3], inclina: gesto * 0.03});
    }
    // "no voy a hacer trading": de brazos cruzados, diciendo que no con la cabeza
    if (f < T.apostar) return parado({cruzados: true, boca: 'habla', abre: habla(f) * 0.7, cejas: -0.5, giro: Math.sin((f - T.no) * 0.5) * 0.4});
    if (f < T.n2) {
      const gesto = Math.sin(f * 0.4);
      return parado({boca: 'habla', abre: habla(f), cejas: -0.6, brazoD: [2.0 + gesto * 0.12, 0.9], brazoI: [0.25, -0.3], inclina: gesto * 0.03, estira: Math.max(0, 1 - (f - T.apostar - 8) / 6) * 0.5});
    }
    if (f < AFUERA1[0]) return parado({sube: 0.8, mira: [0.1, 1], cejas: f >= T.tocas ? 0.9 : 0.3, ojos: f >= T.tocas ? 'grandes' : undefined, boca: f >= T.resena ? 'grande' : f >= T.tocas ? 'o' : 'seria', ...abajo});
    return escritorio;
  };
  const papa = (f: number): Actor | null =>
    f >= T.sino - 8 && f < T.yhoy + 8
      ? {look: PAPA, pos: [-0.5, 0, 1.05], pose: {cruzados: true, sube: 1, mira: [0, 1], cejas: -0.8, boca: f >= T.manda ? 'mueca' : 'seria', inclina: f >= T.manda ? -0.1 : 0}, alto: 2048}
      : papaMesa(f);
  const papaMesa = (f: number): Actor | null => (f < SALE + 14 ? {look: PAPA, pos: SILLA_PAPA, pose: {sentado: true, giro: 0.3, boca: 'seria', cejas: -0.2, brazoD: [0.3, -0.6], brazoI: [0.3, -0.6], mira: [0, -0.5]}} : null);
  const casa = (f: number): CasaProps => {
    const apaga = tramo(f, SALE + 8, SALE + 22);
    // el rato del gancho en que se ve la casa de afuera ("Día 2 de 47")
    const fuera = tramo(f, T.dia + 2, T.dia + 12) * (1 - tramo(f, T.yhoy, T.yhoy + 8));
    return {
      frame: f,
      hora: 10.4 + f * 0.0004,
      hojas: 2,
      circulo: 1,
      abajo: f < SALE ? 0.8 : 0.8 * (1 - apaga),
      arriba: f >= SALE ? 1 + apaga * 0.5 : 1 + fuera * 0.4,
      placas: (f >= T.algo - 2 && f < T.n2 + 8) || (f >= T.y5 - 4 && f < T.n6 + 4) ? 0.18 : 0,
      plan: 1,
      dia: DIA,
      corre: DIA - 1,
      pantalla: f >= T.no - 6 && f < T.tampoco + 4 ? 'trading' : f >= T.tampoco + 4 && f < T.apostar + 8 ? 'drop' : f >= T.n5 - 4 && f < T.n7 - 6 ? 'diseno' : f >= T.n7 - 6 && f < T.n8 - 2 ? 'web' : f >= T.n8 - 2 && f < T.n10 ? 'anuncio' : 'pantalla',
      resplandor: f >= SALE ? 0.3 + apaga * 0.7 : fuera * 0.7,
    };
  };
  // los negocios: en la idea de Pedro se prenden todos; cuando sale a ofrecerlas, los dos primeros
  const ORO_IDEA = [T.marca, T.marca + 7, T.llenar, T.zona4 - 2];
  const oro = (f: number) => NEGOCIOS.map((_, k) => (f < T.n5 + 6 ? tramo(f, ORO_IDEA[k], ORO_IDEA[k] + 6) : k === 0 ? tramo(f, T.negocio6 + 2, T.negocio6 + 8) : k === 1 ? tramo(f, T.por6 + 8, T.por6 + 14) : 0));
  const flota = (f: number) => NEGOCIOS.map((_, k) => (f < T.n5 + 6 ? sp(f, ORO_IDEA[k], 11, 200) : 0));

  const Mundo: React.FC = () => {
    const frame = useCurrentFrame();
    const c = camara(frame);
    const props = casa(frame);
    const ab2 = props.abajo ?? 1;
    const ar = props.arriba ?? 1;
    const gente = [papa(frame), pedro(frame)].filter(Boolean) as Actor[];
    const conTarjeta = frame >= AFUERA2[0] && frame < AFUERA2[1];
    return (
      <>
        <Ambiente fondo="#070B1C" niebla={0} />
        <Camara c={c} />
        <hemisphereLight args={['#8FA2E8', '#1a1a26', 0.42]} />
        <directionalLight position={[3, 10, 9]} intensity={0.55} color="#B9C8FF" {...sombras(4096)} shadow-camera-left={-8} shadow-camera-right={8} shadow-camera-top={9} shadow-camera-bottom={-3} shadow-camera-near={1} shadow-camera-far={40} />
        <pointLight position={[MESA[0], 1.6, MESA[2]]} color="#FFC37A" intensity={9 * ab2} distance={9} decay={1.5} />
        <pointLight position={[MESA[0], 1.9, 1.4]} color="#FFD7A6" intensity={3.5 * ab2} distance={8} decay={1.6} />
        <pointLight position={[E[0], Y2 + 1.2, E[2] + 0.35]} color="#9DB8FF" intensity={3.2 * ar} distance={6} decay={1.5} />
        <pointLight position={[E[0] + 0.3, Y2 + 1.9, 0.6]} color="#FFCF8A" intensity={5.5 * ar} distance={8} decay={1.5} />
        <Casa {...props} />
        <Negocios frame={frame} oro={oro(frame)} flota={flota(frame)} />
        {gente.map((a, k) => (
          <Recorte key={k} look={a.look} pose={a.pose} pos={a.pos} mira={c.p} alto={a.alto} />
        ))}
        {/* la tarjeta que lleva en la mano cuando sale a ofrecerlas */}
        {conTarjeta ? <Tarjeta pos={[x2(frame) + 0.4, SUELO + 1.02 + Math.abs(Math.cos((frame - F2[0]) * 0.62)) * 0.016, VEREDA_Z + 0.08]} rot={[0, 0.25, 0.12]} escala={2.3} mate /> : null}
      </>
    );
  };

  // ---------- lo 2D ----------
  const ms = (f: number) => (f / 30) * 1000;
  // sin "tengo que ganar 3.000 dólares" (va de título, con el número en verde), ni "Día 2 de 47" (el contador), ni el final (el contador y la pregunta)
  const PALABRAS = V.subtitulos().filter((w) => w.startMs >= ms(T.antes + 1) && w.startMs < ms(T.me) && !(w.startMs >= ms(T.dia - 1) && w.startMs < ms(T.yhoy + 1)));
  const CLAVES_SUB = ['3.000', 'enero', 'trading', 'dropshipping', 'apostar', 'video', 'tarjeta', 'reseña', 'negocios', 'zona', 'Ninguno', 'marca', 'diseñé', 'escritorio', 'negocio', 'web', 'anuncios', 'Instagram', 'papá', 'trabajar'];
  const ROJO = '#D63A2F';
  const VERDE = '#4ADE80';
  const SONIDOS: [number, string, number][] = [
    [0, 'vine-boom', 0.1],
    [T.tresmil1 - 2, 'cha-ching', 0.1],
    [T.tresmil1, 'punch', 0.09],
    [T.antes, 'whip', 0.11],
    [T.antes + 10, 'tun', 0.12],
    [T.sino - 2, 'woosh-grave', 0.14],
    [T.manda, 'tun', 0.12],
    [T.dia - 2, 'whoosh', 0.14],
    [T.dia + 2, 'vine-boom', 0.1],
    [T.de0, 'pop', 0.12],
    [T.dia + 10, 'ding', 0.08],
    [T.yhoy - 2, 'woosh-grave', 0.11],
    [T.como, 'pop', 0.13],
    [T.no - 2, 'whip', 0.12],
    [T.trading + 5, 'punch', 0.11],
    [T.tampoco + 4, 'shutter-modern', 0.09],
    [T.drop + 8, 'punch', 0.11],
    [T.apostar - 2, 'whoosh', 0.13],
    [T.algo, 'whip', 0.1],
    [T.algo + 10, 'ding', 0.08],
    [T.n2 - 2, 'whoosh', 0.1],
    [T.vi, 'pop', 0.14],
    [T.tocas, 'mouse-click', 0.14],
    [T.resena, 'ding', 0.11],
    [T.n3 - 2, 'woosh-grave', 0.16],
    ...[0, 1, 2, 3].map((k): [number, string, number] => [T.negocios3 + 10 + k * 13, 'tun', 0.1]),
    [T.ninguno, 'record-scratch', 0.08],
    [T.n4 - 2, 'whip', 0.11],
    [T.podia, 'punch', 0.1],
    [T.crear, 'woosh-grave', 0.16],
    [T.marca, 'ding', 0.09],
    [T.marca + 7, 'ding', 0.09],
    [T.llenar, 'ding', 0.09],
    [T.zona4 - 2, 'ding', 0.1],
    [T.zona4, 'vine-boom', 0.1],
    [T.n5 - 2, 'whoosh', 0.16],
    [T.y5, 'whip', 0.1],
    [T.n6 - 2, 'woosh-grave', 0.15],
    [T.negocio6 + 2, 'ding', 0.1],
    [T.por6 + 8, 'ding', 0.1],
    [T.n7 - 2, 'whoosh', 0.15],
    [T.web, 'pop', 0.12],
    [T.sin, 'cha-ching', 0.08],
    [T.n8 - 2, 'whip', 0.1],
    [T.anuncios, 'pop', 0.12],
    [T.instagram, 'pop', 0.12],
    [T.n10 - 2, 'whoosh', 0.12],
    [T.tresmil, 'cha-ching', 0.08],
    [T.me, 'whoosh', 0.16],
    [T.me + 24, 'vine-boom', 0.11],
    [T.me + 26, 'ding', 0.1],
    [Math.max(T.cuarentaseis + 8, T.me + 42), 'pop', 0.13],
    [T.llego, 'whip', 0.1],
    [T.llego + 3, 'tun', 0.12],
  ];
  const CENTRO_GLOBO: [number, number] = [540, 640];

  const Componente: React.FC = () => {
    cargarFuente();
    const frame = useCurrentFrame();
    const [listo, setListo] = useState(false);
    const [espera] = useState(() => delayRender('reto 2: texturas'));
    useEffect(() => {
      prepararReto().then(() => {
        prepararZona();
        setListo(true);
        continueRender(espera);
      });
    }, [espera]);
    if (!listo) return <AbsoluteFill style={{backgroundColor: '#070B1C'}} />;
    const c = camara(frame);
    const calle1 = frame >= AFUERA1[0] && frame < T.n4;
    return (
      <AbsoluteFill style={{backgroundColor: '#070B1C'}}>
        <AbsoluteFill style={{filter: c.mueve > 0.05 ? `blur(${(c.mueve * 5).toFixed(2)}px)` : undefined}}>
          <ThreeCanvas width={1080} height={1920} shadows="soft" camera={{fov: 30, near: 0.05, far: 160, position: [0, 2, 6]}} gl={{antialias: true}}>
            <Mundo />
          </ThreeCanvas>
        </AbsoluteFill>
        <Velo fuerza={1} />

        {/* el gancho, cuadro 0: la frase de título y el número en verde ya puestos (es la portada); el número salta cuando lo dice */}
        <Monedas desde={T.tresmil1} hasta={T.antes + 4} p={[540, 760]} n={16} />
        {frame < T.antes + 4 ? (
          <AbsoluteFill style={{opacity: 1 - tramo(frame, T.antes, T.antes + 4)}}>
            <Golpe desde={-30} hasta={T.antes + 4} top={318} tam={118} giro={-2}>Tengo que ganar</Golpe>
            <AbsoluteFill style={{transformOrigin: '540px 560px', scale: String(1 + 0.2 * Math.max(0, 1 - Math.abs(frame - T.tresmil1 - 1) / 6))}}>
              <Golpe desde={-30} hasta={T.antes + 4} top={440} tam={250} color={VERDE} giro={-4}>USD 3.000</Golpe>
            </AbsoluteFill>
          </AbsoluteFill>
        ) : null}

        {/* "Día 2 de 47": el contador con lo que lleva, sobre la casa de afuera */}
        {frame >= T.dia && frame < T.yhoy + 4 ? (
          <AbsoluteFill style={{opacity: 1 - tramo(frame, T.yhoy - 4, T.yhoy + 3)}}>
            <Marcador desde={T.dia + 2} dia={DIA} meta="3.000" de={DE} deDesde={T.de0} lleva={LLEVA} />
          </AbsoluteFill>
        ) : null}

        {frame >= T.antes + 9 && frame < T.sino + 6
          ? (() => {
              const [x, y] = proy(frame, casillero(DIAS - 1));
              const e = sp(frame, T.antes + 9, 9, 240);
              const r = 92 * (2 - e) + Math.sin(frame * 0.5) * 4;
              return <div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', border: `14px solid ${ROJO}`, boxSizing: 'border-box', boxShadow: '0 0 0 6px #0E0E0C, inset 0 0 0 6px #0E0E0C', opacity: Math.min(1, e * 2)}} />;
            })()
          : null}
        <Burbuja desde={T.como} hasta={T.no} p={proy(frame, CABEZA_PARADO)} tam={110} dx={230} dy={-150}>💡</Burbuja>
        <Burbuja desde={T.manda - 2} hasta={T.dia + 2} p={proy(frame, [-0.5, 1.4, 1.05])} tam={110} dx={300} dy={-40}>💼</Burbuja>
        <Cruz desde={T.trading + 5} hasta={T.tampoco + 5} p={proy(frame, MONITOR)} />
        <Cruz desde={T.drop + 8} hasta={T.apostar + 2} p={proy(frame, MONITOR)} />

        {/* el video que vio */}
        <Globo desde={T.vi} hasta={T.n3} cabeza={proy(frame, CABEZA_PARADO)} centro={CENTRO_GLOBO} diam={820} fondo="#1B2140">
          <VideoTikTok desde={T.vi} toca={T.tocas} />
        </Globo>

        {/* los negocios de la zona: ninguno la tenía */}
        {calle1
          ? NEGOCIOS.map((_, k) => (
              <Etiqueta key={k} desde={T.negocios3 + 10 + k * 13} hasta={T.n4} p={proy(frame, sobre(k, 3.3, 0))} tam={96} fondo={ROJO} color="#FFFFFF" dy={0} giro={k % 2 ? 5 : -5}>
                ✗
              </Etiqueta>
            ))
          : null}

        {/* podía ser yo · mi zona */}
        <Golpe desde={T.podia} hasta={T.crear} top={190} tam={170} color={ORO} giro={-3}>podía ser yo</Golpe>
        <Golpe desde={T.zona4 - 2} hasta={T.n5} top={300} tam={280} color={ORO} giro={-4}>mi zona</Golpe>

        {/* sale a ofrecerlas */}
        {frame >= AFUERA2[0] && frame < T.n7 ? (
          <>
            <Etiqueta desde={T.negocio6 + 4} hasta={T.n7} p={proy(frame, sobre(0, 2.3, 1.0))} tam={96} fondo={VERDE} dy={0} giro={-5}>✓</Etiqueta>
            <Etiqueta desde={T.por6 + 10} hasta={T.n7} p={proy(frame, sobre(1, 2.3, 1.0))} tam={96} fondo={VERDE} dy={0} giro={5}>✓</Etiqueta>
          </>
        ) : null}

        {/* la web y los anuncios */}
        <Golpe desde={T.web - 4} hasta={T.sin} top={230} tam={210} color={ORO} giro={-3}>mi web</Golpe>
        <Etiqueta desde={T.sin} hasta={T.n8} p={[540, 380]} tam={84} dy={0} giro={-4}>Nuevo pedido 🛒</Etiqueta>
        <Golpe desde={T.anuncios - 3} hasta={T.n10} top={230} tam={200} color="#8AB4F8" giro={3}>anuncios</Golpe>
        <Etiqueta desde={T.instagram} hasta={T.n10} p={[540, 520]} tam={78} dy={0} giro={-3}>en Instagram 📲</Etiqueta>

        {/* la meta y el final */}
        <Monedas desde={T.tresmil} hasta={T.me + 6} p={[540, 1300]} n={14} />
        <Marcador desde={T.me + 26} dia={DIA} meta="3.000" de={DE} deDesde={T.me + 34} lleva={LLEVA} />
        <Etiqueta desde={Math.max(T.cuarentaseis + 8, T.me + 42)} hasta={FIN + 60} p={[540, 900]} tam={64} fondo={ROJO} color="#FFFFFF" dy={0} giro={-3}>Quedan {QUEDAN} días</Etiqueta>
        <Golpe desde={T.llego} hasta={FIN + 60} top={1060} tam={164} giro={-2}>¿Llego o no llego?</Golpe>

        <Subtitulos
          palabras={PALABRAS}
          doradas={CLAVES_SUB}
          y={1440}
          alturas={[
            // cuando habla de frente, arriba de la cabeza (Pedro, 15/11: dorado sobre el buzo dorado no se lee)
            {desde: s(T.antes), hasta: s(T.sino), y: 1560},
            {desde: s(T.sino), hasta: s(T.dia), y: 420},
            {desde: s(T.yhoy), hasta: s(T.no), y: 400},
            {desde: s(T.no), hasta: s(T.apostar), y: 1500},
            {desde: s(T.apostar), hasta: s(T.algo + 4), y: 400},
            {desde: s(T.n2 - 2), hasta: s(T.n3), y: 1165},
            {desde: s(T.n3), hasta: s(T.n4), y: 1570},
            {desde: s(T.n6), hasta: s(T.n7), y: 1520},
            {desde: s(T.n10), hasta: s(T.me), y: 1560},
          ]}
        />
        <Voz src="reto2/colo/voz.wav" inicio={V.inicio} />
        <Sonidos lista={SONIDOS} />
      </AbsoluteFill>
    );
  };
  void sale;
  void entraSale;
  void mix;
  return {Componente, duracion: FIN / 30};
};

const dia2 = crear(datosVoz as Datos);
export const RetoDia2 = dia2.Componente;
export const DURACION_RETO_DIA2 = dia2.duracion;
