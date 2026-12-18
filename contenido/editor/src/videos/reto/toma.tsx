// "El trato · Día 1", versión de UNA SOLA TOMA (15/11/2026, pedido de Pedro después de aprobar la de cortes):
// "la cámara va recorriendo la habitación haciendo zooms en mi cara cuando hablo, en la cara de mi padre cuando habla
// él… se entiende que va moviéndose en un espacio 3D". Misma voz, mismo guion y mismas piezas que index.tsx, pero sin
// un solo corte: la cámara viaja de una cosa a la otra adentro de la casa (CLAVES) y la oficina, que era otro
// escenario, es lo que se imaginan: un globo de pensamiento con su propia escena 3D (Pensamiento).
// Render: npx remotion render src/index-reto.ts reto-dia1-toma "../Videos/Por subir/TikTok/El trato - Día 1 (una toma).mp4" --gl=angle
import React, {useEffect, useMemo, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, Easing, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {cargarFuente} from '../../coloz/marca';
import {Subtitulos} from '../../coloz/Subtitulos';
import {armarVoz, s, Sonidos, Voz, type Datos} from '../rev/comun';
import {AMIGOS, JEFE, PAPA, PEDRO, PEDRO_OFICINA, Recorte, type LookD, type PoseD, type V3} from './dibujo';
import {CALENDARIO, COLS, Casa, DIAS, ESCRITORIO, FILAS, MESA, Oficina, PLAN, SILLA_CUARTO, SILLA_PAPA, SILLA_PEDRO, Y2, casillero, prepararReto, type CasaProps} from './casa';
import {Apreton, Burbuja, Etiqueta, Golpe, Marcador, Monedas, ORO, Rayos, Velo, sp, tramo} from './capas';
import datosVoz from '../../../public/reto/colo/datos.json';

const FALTAN = 47;
const NEGRO = '#0E0E0C';

type Cam = {p: V3; t: V3; fov: number; roll: number; mueve: number};
// Una parada de la cámara: llega en el cuadro f (sale `mov` cuadros antes de donde esté) y desde ahí deriva hasta p2/t2
type Clave = {f: number; mov?: number; p: V3; t: V3; p2?: V3; t2?: V3; fov: number; fov2?: number; arco?: V3; ladeo?: number; suave?: boolean; curva?: (u: number) => number};
const mix = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sale = Easing.out(Easing.cubic);
const entraSale = Easing.inOut(Easing.cubic);
const lim = (x: number) => Math.max(0, Math.min(1, x));
// abre la lente como en la versión de cortes (Pedro: "más lejos")
const ab = (fov: number, k = 1.2) => (2 * Math.atan(Math.tan((fov * Math.PI) / 360) * k) * 180) / Math.PI;
// las tomas de la oficina, adentro del globo (ahí sí hay cortes: es lo que se imaginan)
const mov = (p0: V3, p1: V3, t0: V3, t1: V3 = t0, fov = 32, o: {lineal?: boolean; curva?: (u: number) => number} = {}) => (u: number) => {
  const e = o.curva ? o.curva(u) : o.lineal ? u : 0.7 * sale(Math.min(1, u * 3.2)) + 0.3 * u;
  return {p: mix(p0, p1, e), t: mix(t0, t1, e), fov};
};

const crear = (datos: Datos) => {
  const V = armarVoz(datos, 6);
  const T = {
    hasta: V.dice(0, 'hasta') - 2,
    enero: V.dice(0, 'enero'),
    n1: V.nota(1) - 2,
    anios: V.dice(1, '22'),
    voy: V.dice(1, 'voy') - 2,
    y1: V.dice(1, 'y') - 2,
    vivo: V.dice(1, 'vivo'),
    padres: V.dice(1, 'padres'),
    n2: V.nota(2) - 2,
    mientras: V.dice(2, 'mientras') - 2,
    para2: V.dice(2, 'para') - 2,
    experiencia: V.dice(2, 'experiencia'),
    n3: V.nota(3) - 2,
    todos: V.dice(3, 'todos') - 2,
    n4: V.nota(4) - 2,
    pero4: V.dice(4, 'Pero') - 2,
    n5: V.nota(5) - 2,
    negocio: V.dice(5, 'negocio'),
    uno: V.dice(5, 'Uno') - 2,
    desde: V.dice(5, 'desde') - 2,
    n6: V.nota(6) - 2,
    seguro: V.dice(6, 'seguro'),
    asi: V.dice(6, 'Así') - 2,
    hicimos: V.dice(6, 'hicimos'),
    trato: V.dice(6, 'trato'),
    n7: V.nota(7) - 2,
    enero7: V.dice(7, 'enero'),
    para: V.dice(7, 'para') - 2,
    tresmil: V.dice(7, '3.000'),
    n8: V.nota(8) - 2,
    sigo: V.dice(8, 'sigo'),
    si2: V.dice(8, 'Si', 1) - 2,
    tengo8: V.dice(8, 'tengo') - 2,
    n9: V.nota(9) - 2,
    pero9: V.dice(9, 'Pero') - 2,
    todo9: V.dice(9, 'todo'),
    n10: V.nota(10) - 2,
    dia10: V.dice(10, 'día'),
    de10: V.dice(10, '47') - 4,
  };
  const FIN = V.duracion + 26;
  const E = ESCRITORIO;
  const CABEZA_PAPA: V3 = [SILLA_PAPA[0], 1.21, SILLA_PAPA[2]];
  const CARA_PEDRO: V3 = [SILLA_PEDRO[0], 1.18, SILLA_PEDRO[2]];
  const PLACA: V3 = [E[0] + 0.5, Y2 + 0.81, E[2] - 0.07];
  const MONITOR: V3 = [-0.5, Y2 + 1.16, -1.5];
  const FIESTA: V3 = [-0.3, Y2, 0.35];
  const CARA_PARADO: V3 = [FIESTA[0], Y2 + 1.4, FIESTA[2]];
  const SUBE = Math.max(18, T.n5 - 4 - T.pero4); // lo que tarda la cámara en subir al cuarto

  // ---------- el viaje de la cámara: una sola toma ----------
  const CLAVES: Clave[] = [
    // papá señala
    {f: 0, mov: 0, p: [-0.1, 1.55, 4.6], p2: [-0.72, 1.36, 2.8], t: [-0.85, 1.2, -0.42], t2: [-1.0, 1.2, -0.42], fov: ab(30), curva: sale},
    // el almanaque de la pared
    {f: T.hasta + 8, mov: 10, p: [0.45, 1.85, 1.1], p2: [0.76, 1.66, 0.3], t: [CALENDARIO[0], CALENDARIO[1] - 0.02, CALENDARIO[2]], fov: ab(34), curva: sale},
    // "tengo 22 años"
    {f: T.n1 + 10, mov: 12, p: [0.62, 1.42, 2.95], p2: [0.5, 1.38, 2.65], t: [0.06, 1.16, -0.42], fov: ab(30)},
    // "voy a la universidad": gira al otro lado, más abajo
    {f: T.voy + 10, mov: 12, p: [-0.4, 1.08, 2.8], p2: [-0.25, 1.12, 2.55], t: [0.04, 1.2, -0.42], fov: ab(30), arco: [0, 0, 0.35]},
    // "y vivo con mis padres": la casa entera
    {f: T.y1 + 12, mov: 14, p: [-0.5, 2.1, 8.3], p2: [-0.5, 1.9, 7.2], t: [-0.5, 1.7, 0], t2: [-0.5, 1.45, 0], fov: 38},
    // "él quiere que trabaje": los dos en la mesa
    {f: T.n2 + 12, mov: 14, p: [-0.3, 1.5, 4.9], p2: [-0.42, 1.44, 4.6], t: [-0.5, 1.08, -0.2], fov: ab(32)},
    // el globo de papá: la cámara mira más arriba para dejarle lugar
    {f: T.mientras + 10, mov: 12, p: [-0.15, 1.9, 5.7], p2: [-0.5, 1.95, 5.3], t: [-0.6, 1.92, -0.2], fov: ab(32)},
    {f: T.n3 + 10, mov: 12, p: [-0.95, 1.95, 5.5], p2: [-0.7, 1.95, 5.1], t: [-0.45, 1.92, -0.2], fov: ab(32)},
    // "y yo lo entiendo"
    {f: T.n4 + 10, mov: 12, p: [-0.68, 1.4, 2.95], p2: [-0.5, 1.38, 2.7], t: [0.03, 1.16, -0.42], fov: ab(30)},
    // "pero quiero otra cosa": sube al cuarto por afuera de la losa
    {f: T.pero4 + SUBE, mov: SUBE, p: [-0.45, Y2 + 1.3, 3.5], t: [-0.5, Y2 + 1.05, -1.2], fov: ab(36), arco: [0, 0, 0.9]},
    // las placas
    {f: T.n5 + 12, mov: 14, p: [0.42, Y2 + 1.06, -0.5], p2: [0.3, Y2 + 1.0, -0.62], t: [PLACA[0], PLACA[1], PLACA[2]], fov: ab(30)},
    // "uno que armé yo solo": Pedro en el escritorio
    {f: T.uno + 12, mov: 14, p: [1.1, Y2 + 1.75, 2.5], p2: [0.9, Y2 + 1.68, 2.25], t: [-0.3, Y2 + 1.0, -1.2], fov: ab(34)},
    // "desde mi computadora": pasa al lado de la cabeza hasta el monitor
    {f: T.desde + 10, mov: 12, p: [0.34, Y2 + 1.36, -0.25], p2: [-0.16, Y2 + 1.2, -1.02], t: MONITOR, fov: ab(36)},
    // "mi papá no está tan seguro": sale de la casa, los dos pisos; ahí queda para el trato
    {f: T.n6 + 14, mov: 16, p: [-0.5, 2.9, 9.8], p2: [-0.5, 2.7, 7.6], t: [-0.5, 2.6, 0], fov: 38, arco: [0.8, 0.25, 0]},
    // "tengo hasta enero para ganar 3.000 dólares" (Pedro, 15/11): la hoja entera, un zoom lento al casillero de ENERO
    // (sin llenar la pantalla), vuelve para atrás y un zoom chico al USD 3.000. Nada de barrido.
    {f: T.n7, mov: 14, p: [0.74, Y2 + 1.62, 0.85], p2: [0.74, Y2 + 1.62, 0.7], t: [PLAN[0], PLAN[1], PLAN[2]], fov: ab(32)},
    {f: T.enero7 + 16, mov: 20, suave: true, p: [0.8, Y2 + 1.52, 0.22], p2: [0.81, Y2 + 1.5, 0.14], t: mix([PLAN[0], PLAN[1], PLAN[2]], casillero(DIAS - 1), 0.82), fov: ab(32)},
    {f: T.tresmil + 19, mov: 18, suave: true, p: [0.72, Y2 + 1.8, 0.36], p2: [0.72, Y2 + 1.81, 0.28], t: [PLAN[0], PLAN[1] + 0.24, PLAN[2]], fov: ab(32), arco: [0, 0, 0.3]},
    // "si llego": de abajo, festejando
    {f: T.n8 + 12, mov: 14, p: [0.4, Y2 + 0.55, 3.3], p2: [0.1, Y2 + 0.62, 2.9], t: [-0.3, Y2 + 1.3, 0.3], fov: ab(38, 1.32)},
    // "si no llego": el globo arriba de Pedro
    {f: T.si2 + 12, mov: 14, p: [0.45, Y2 + 2.0, 3.5], p2: [0.1, Y2 + 2.02, 3.2], t: [-0.3, Y2 + 1.98, 0.35], fov: ab(34)},
    // "no sé si voy a llegar"
    {f: T.n9 + 12, mov: 14, p: [-1.05, Y2 + 1.52, 3.5], p2: [-0.9, Y2 + 1.5, 3.2], t: [-0.3, Y2 + 1.38, 0.35], fov: ab(30, 1.32)},
    // "pero lo voy a intentar con todo"
    {f: T.pero9 + 10, mov: 10, p: [0.1, Y2 + 1.4, 3.45], p2: [-0.05, Y2 + 1.4, 3.15], t: [-0.3, Y2 + 1.38, 0.35], fov: ab(30, 1.32)},
    // "este es el día 1": sale de la casa
    {f: T.dia10, mov: T.dia10 - T.n10, p: [0, 4.6, 15], p2: [0, 4.5, 14.1], t: [0, 5.9, 0], fov: 38},
  ];
  CLAVES.forEach((c, k) => {
    if (k && c.f - (c.mov ?? 14) < CLAVES[k - 1].f) console.warn(`reto toma: la parada ${k} sale antes de que llegue la ${k - 1}`);
  });
  const parada = (k: number, f: number) => {
    const c = CLAVES[k];
    const fin = k + 1 < CLAVES.length ? CLAVES[k + 1].f - (CLAVES[k + 1].mov ?? 14) : FIN + 30;
    const u0 = lim((f - c.f) / Math.max(1, fin - c.f));
    const u = c.curva ? 0.75 * c.curva(u0) + 0.25 * u0 : u0;
    return {p: mix(c.p, c.p2 ?? c.p, u), t: mix(c.t, c.t2 ?? c.t, u), fov: c.fov + ((c.fov2 ?? c.fov) - c.fov) * u};
  };
  const camara = (f: number): Cam => {
    let k = 0;
    CLAVES.forEach((c, i) => {
      if (f >= c.f - (c.mov ?? 14)) k = i;
    });
    const c = CLAVES[k];
    const m = c.mov ?? 14;
    const pulso: V3 = [Math.sin(f * 0.13) * 0.006, Math.cos(f * 0.11) * 0.005, 0];
    if (k === 0 || f >= c.f) {
      const a = parada(k, f);
      return {p: [a.p[0] + pulso[0], a.p[1] + pulso[1], a.p[2]], t: a.t, fov: a.fov, roll: 0, mueve: 0};
    }
    const e = entraSale((f - (c.f - m)) / m);
    const a = parada(k - 1, f);
    const b = parada(k, c.f);
    const lomo = Math.sin(Math.PI * e);
    const golpe = c.suave ? 0 : lomo; // un zoom lento no lleva barrido ni ladeo
    const arco = c.arco ?? [0, 0, 0];
    const p = mix(a.p, b.p, e);
    return {
      p: [p[0] + arco[0] * lomo + pulso[0], p[1] + arco[1] * lomo + pulso[1], p[2] + arco[2] * lomo],
      t: mix(a.t, b.t, e),
      fov: a.fov + (b.fov - a.fov) * e + golpe * 3,
      roll: golpe * (c.ladeo ?? (k % 2 ? 0.045 : -0.045)),
      mueve: golpe,
    };
  };
  const lente = new THREE.PerspectiveCamera(30, 1080 / 1920, 0.05, 200);
  const proy = (f: number, p: V3): [number, number] => {
    const c = camara(f);
    lente.position.set(...c.p);
    lente.fov = c.fov;
    lente.updateProjectionMatrix();
    lente.lookAt(...c.t);
    if (c.roll) lente.rotateZ(c.roll);
    lente.updateMatrixWorld();
    const v = new THREE.Vector3(...p).project(lente);
    return [(v.x * 0.5 + 0.5) * 1080, (1 - (v.y * 0.5 + 0.5)) * 1920];
  };

  // ---------- quién está y cómo, cuadro por cuadro ----------
  type Actor = {look: LookD; pos: V3; pose: PoseD; escala?: number; tinte?: string; alto?: number};
  const habla = (f: number) => 0.25 + Math.abs(Math.sin(f * 0.85)) * 0.75;
  const tecleo = (f: number, k = 0): [number, number] => [0.7, -2.3 + Math.sin(f * 1.3 + k * 2) * 0.1];
  const quieto: {brazoI: [number, number]; brazoD: [number, number]} = {brazoI: [0.25, -0.5], brazoD: [0.25, -0.5]};
  const papa = (f: number): Actor | null => {
    const mesa = (pose: PoseD): Actor => ({look: PAPA, pos: SILLA_PAPA, pose: {sentado: true, ...pose}, alto: 2048});
    if (f < T.hasta + 4) return mesa({brazoD: [2.35 + Math.sin(f * 0.5) * 0.08, 0.5], dedo: 'D', giro: 0.55, cejas: -0.6, boca: 'habla', abre: habla(f), inclina: Math.sin(f * 0.4) * 0.03, estira: Math.max(0, 1 - f / 6) * 0.6});
    if (f < T.n2) return mesa({giro: 0.5, boca: 'seria', cejas: -0.3, brazoD: [0.3, -0.6], brazoI: [0.3, -0.6]});
    if (f < T.n3) {
      const gesto = Math.sin(f * 0.45);
      return mesa({giro: 0.6, cejas: -0.4, boca: 'habla', abre: habla(f), brazoD: [1.15 + gesto * 0.25, 0.9], brazoI: [0.3, -0.6], inclina: gesto * 0.04});
    }
    if (f < T.n4) return mesa({giro: 0.4, cejas: -0.2, boca: 'sonrisa', mira: [0.2, 0.9], brazoD: [1.3, 0.9], brazoI: [0.3, -0.6]});
    if (f < T.desde) return mesa({giro: 0.5, boca: 'seria', cejas: -0.3, brazoD: [0.3, -0.6], brazoI: [0.3, -0.6]});
    if (f < T.n8) {
      // de pie abajo, mirando para arriba
      const duda = f >= T.seguro - 4;
      return {look: PAPA, pos: [-0.5, 0, 1.05], pose: {cruzados: true, sube: 1, cejas: duda ? -0.8 : -0.2, boca: duda ? 'mueca' : 'seria', mira: [0, 1], inclina: duda ? -0.12 : 0}};
    }
    return null;
  };
  const pedro = (f: number): Actor => {
    const mesa = (pose: PoseD): Actor => ({look: PEDRO, pos: SILLA_PEDRO, pose: {sentado: true, ...pose}, alto: 2048});
    const escritorio: Actor = {look: PEDRO, pos: SILLA_CUARTO, pose: {sentado: true, espalda: true, brazoI: tecleo(f), brazoD: tecleo(f, 1), inclina: Math.sin(f * 0.2) * 0.03}};
    if (f < T.n1) return mesa({giro: -0.6, sube: -0.2, cejas: 0.6, boca: 'seria', mira: [-0.6, 0], ...quieto});
    if (f < T.voy) return mesa({sube: -0.5, giro: -0.15, cejas: 0.7, boca: 'seria', mira: [0, -0.6], ...quieto});
    if (f < T.y1) return mesa({sube: 0.5, giro: 0.2, cejas: 0.1, boca: 'sonrisa', mira: [0.3, 0.6], ...quieto});
    if (f < T.n2) return mesa({sube: -0.2, cejas: 0.4, boca: 'seria', mira: [0, -0.3], ...quieto});
    if (f < T.n4) return mesa({giro: -0.5, sube: f >= T.mientras ? 0.5 : -0.2, cejas: 0.5, boca: 'seria', mira: f >= T.mientras ? [-0.3, 0.9] : [-0.6, 0], ...quieto, sudor: f >= T.para2});
    if (f < T.pero4) return mesa({giro: -0.6, sube: Math.sin((f - T.n4) * 0.7) * 0.35, cejas: 0.2, boca: 'sonrisa', mira: [-0.5, 0], ...quieto});
    if (f < T.pero4 + SUBE * 0.42) return mesa({sube: 1, cejas: -0.5, boca: 'sonrisa', mira: [0, 1], ...quieto});
    if (f < T.n8) return escritorio;
    if (f < T.si2) {
      // salta de la silla y festeja
      const b = Math.abs(Math.sin((f - T.n8) * 0.42));
      const va = sale(lim((f - T.n8) / 8));
      return {look: PEDRO, pos: mix(SILLA_CUARTO, FIESTA, va), pose: {brazoI: [2.25 + b * 0.2, 0.3], brazoD: [2.25 + b * 0.2, 0.3], boca: 'grande', cejas: -0.2, ojos: 'cerrados', salto: b * 16 + Math.sin(Math.PI * va) * 30, estira: b * 0.5}, alto: 2048};
    }
    if (f < T.n9) return {look: PEDRO, pos: FIESTA, pose: {brazoI: [0.2, -0.2], brazoD: [0.2, -0.2], boca: 'triste', cejas: 1, ojos: 'grandes', mira: [0.1, 1], sube: 0.7, sudor: true, inclina: -0.04, estira: Math.max(0, 1 - (f - T.si2) / 6) * -0.4}, alto: 2048};
    if (f < T.pero9) return {look: PEDRO, pos: FIESTA, pose: {brazoI: [0.2, -0.2], brazoD: [0.2, -0.2], sube: -0.45, cejas: 1, boca: 'triste', mira: [Math.sin(f * 0.25) * 0.4, -0.7], sudor: true, inclina: -0.05}, alto: 2048};
    if (f < T.n10) {
      const pum = Math.max(0, 1 - (f - T.pero9) / 6);
      const arriba = sale(lim((f - T.todo9 + 4) / 7));
      return {look: PEDRO, pos: FIESTA, pose: {brazoI: [0.2, -0.2], brazoD: [0.2 + arriba * 1.9, -0.2 + arriba * 1.0], sube: 0.05, cejas: -1, boca: f >= T.todo9 ? 'sonrisa' : 'seria', mira: [0, 0], estira: pum * 0.7}, alto: 2048};
    }
    // vuelve al escritorio mientras la cámara sale
    const va = entraSale(lim((f - T.n10) / 9));
    if (va < 1) return {look: PEDRO, pos: mix(FIESTA, SILLA_CUARTO, va), pose: {espalda: true, paso: (f - T.n10) * 0.9, brazoI: [0.2, -0.2], brazoD: [0.2, -0.2]}};
    return escritorio;
  };
  const casa = (f: number): CasaProps => {
    const final = f >= T.n10;
    const apaga = tramo(f, T.n10 + 10, T.dia10 - 2);
    const enCuarto = tramo(f, T.pero4, T.pero4 + SUBE);
    return {
      frame: f,
      hora: 10.2 + f * 0.0004,
      hojas: tramo(f, T.hasta + 2, T.hasta + 12) * 2,
      circulo: tramo(f, T.enero - 1, T.enero + 8),
      abajo: final ? 1 - apaga : 1,
      arriba: final ? 0.9 + apaga * 0.6 : f >= T.n8 && f < T.si2 ? 1.2 : f >= T.n6 ? 1 : 0.25 + enCuarto * 0.5,
      placas: f >= T.n5 - 4 && f < T.uno + 6 ? 0.18 : 0,
      plan: f < T.n7 - 12 ? 0 : sp(f, T.n7 - 12, 9, 240),
      corre: f >= T.n7 && f < T.enero7 + 14 ? Math.pow(lim((f - T.n7) / Math.max(1, T.enero7 + 14 - T.n7)), 1.5) * (DIAS - 1) : -1,
      tachado: tramo(f, T.n10, T.n10 + 8),
      resplandor: final ? 0.3 + apaga * 0.7 : 0,
    };
  };

  // ---------- la oficina, adentro del globo ----------
  type TomaOfi = {id: string; desde: number; hasta: number; cam: (u: number) => {p: V3; t: V3; fov: number}; abre: number};
  const OFI: TomaOfi[] = [
    {id: 'W1', desde: T.mientras - 4, hasta: T.para2, cam: mov([-1.0, 1.65, 3.7], [-0.5, 1.4, 2.6], [0.12, 0.98, -0.3], undefined, 30, {curva: sale}), abre: 1.12},
    {id: 'W2', desde: T.para2, hasta: T.n3, cam: mov([0.75, 0.9, 2.7], [0.4, 0.95, 2.05], [0.05, 1.14, -0.42], undefined, 34), abre: 1.12},
    {id: 'F1', desde: T.n3, hasta: T.todos, cam: mov([-1.95, 1.2, 3.0], [1.0, 1.2, 3.0], [-1.85, 1.0, -0.42], [0.95, 1.0, -0.42], 31, {lineal: true}), abre: 1.12},
    {id: 'F2', desde: T.todos, hasta: T.n4 + 8, cam: mov([0, 1.7, 3.6], [0, 2.85, 6.6], [0, 0.9, -1.6], [0, 0.7, -2.9], 42), abre: 1},
    {id: 'N1', desde: T.si2, hasta: T.tengo8, cam: mov([0.5, 1.45, 3.8], [0.15, 1.26, 2.45], [0, 1.05, -0.42], undefined, 30, {curva: sale}), abre: 1.12},
    {id: 'N2', desde: T.tengo8, hasta: T.n9 + 8, cam: mov([0.3, 1.35, 2.6], [0.9, 2.2, 4.9], [0, 1.15, -0.5], [0, 1.0, -1.4], 40), abre: 1},
  ];
  const tomaOfi = (f: number) => OFI.find((o) => f >= o.desde && f < o.hasta) ?? (f < T.n5 ? OFI[3] : OFI[5]);
  const genteOfi = (f: number, id: string): Actor[] => {
    const lista: Actor[] = [];
    COLS.forEach((x, i) =>
      FILAS.forEach((z, j) => {
        const centro = x === 0 && z === 0;
        let look = AMIGOS[(i + j * 3) % AMIGOS.length];
        let pose: PoseD = {sentado: true, ojos: 'medio', boca: 'seria', brazoI: tecleo(f, i), brazoD: tecleo(f, i + 1), sube: -0.25, inclina: Math.sin(f * 0.6 + i + j) * 0.02};
        if (centro && id === 'W1') {
          look = PEDRO_OFICINA;
          pose = {sentado: true, ojos: 'medio', boca: 'seria', cejas: 0.5, sube: -0.2, mira: [0.7, -0.6], brazoI: tecleo(f), brazoD: tecleo(f, 1), inclina: Math.sin(f * 0.5) * 0.03};
        }
        if (centro && id === 'W2') {
          look = PEDRO_OFICINA;
          pose = {sentado: true, boca: 'seria', cejas: 0.7, sube: 0.3, mira: [0, 0.5], brazoI: tecleo(f * 0.6), brazoD: tecleo(f * 0.6, 1), sudor: true};
        }
        if (centro && (id === 'N1' || id === 'N2')) {
          look = PEDRO_OFICINA;
          pose = {sentado: true, ojos: 'medio', boca: 'triste', cejas: 1, sube: -0.3, mira: [0, -0.5], brazoI: tecleo(f * 0.5), brazoD: tecleo(f * 0.5, 1), inclina: 0.06};
        }
        lista.push({look, pos: [x, 0, z - 0.42], pose, alto: j === 0 ? 1024 : 512});
      }),
    );
    if (id === 'N2') lista.push({look: JEFE, pos: [-0.75, 0, -1.15], pose: {cruzados: true, cejas: -1, boca: 'mueca', sube: -0.5, mira: [0.6, -0.8], inclina: 0.04}, escala: 1.38});
    return lista;
  };

  // ---------- las dos escenas 3D ----------
  const Camara: React.FC<{c: {p: V3; t: V3; fov: number; roll?: number}}> = ({c}) => {
    const camera = useThree((st) => st.camera) as THREE.PerspectiveCamera;
    camera.position.set(...c.p);
    camera.fov = c.fov;
    camera.near = 0.05;
    camera.far = 160;
    camera.updateProjectionMatrix();
    camera.lookAt(...c.t);
    if (c.roll) camera.rotateZ(c.roll);
    camera.updateMatrixWorld();
    return null;
  };
  const Ambiente: React.FC<{fondo: string; niebla: number}> = ({fondo, niebla}) => {
    const scene = useThree((st) => st.scene);
    const gl = useThree((st) => st.gl);
    useMemo(() => {
      const pm = new THREE.PMREMGenerator(gl);
      scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environmentIntensity = 0.16;
      gl.toneMappingExposure = 1.1;
    }, [gl, scene]);
    scene.background = new THREE.Color(fondo);
    scene.fog = niebla ? new THREE.FogExp2(fondo, niebla) : null;
    return null;
  };
  const sombras = (lado: number) => ({castShadow: true, 'shadow-mapSize': [lado, lado] as [number, number], 'shadow-bias': -0.0004, 'shadow-normalBias': 0.02, 'shadow-radius': 5});
  const MundoCasa: React.FC = () => {
    const frame = useCurrentFrame();
    const c = camara(frame);
    const props = casa(frame);
    const ab2 = props.abajo ?? 1;
    const ar = props.arriba ?? 1;
    const gente = [papa(frame), pedro(frame)].filter(Boolean) as Actor[];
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
        {gente.map((a, k) => (
          <Recorte key={k} look={a.look} pose={a.pose} pos={a.pos} mira={c.p} escala={a.escala} tinte={a.tinte} alto={a.alto} />
        ))}
      </>
    );
  };
  const MundoOficina: React.FC = () => {
    const frame = useCurrentFrame();
    const o = tomaOfi(frame);
    const u = lim((frame - o.desde) / Math.max(1, o.hasta - o.desde));
    const c0 = o.cam(u);
    const c = {p: c0.p, t: c0.t, fov: ab(c0.fov, o.abre)};
    return (
      <>
        <Ambiente fondo="#B9C0CC" niebla={0.035} />
        <Camara c={c} />
        <hemisphereLight args={['#F2F6FF', '#6f7888', 1.25]} />
        <directionalLight position={[2, 9, 6]} intensity={0.9} color="#EAF1FF" {...sombras(2048)} shadow-camera-left={-7} shadow-camera-right={7} shadow-camera-top={8} shadow-camera-bottom={-8} shadow-camera-near={1} shadow-camera-far={30} />
        <Oficina frame={frame} libros={o.id === 'W1' ? sp(frame, o.desde + 3, 11, 200) : o.id === 'W2' ? 1 : 0} />
        {genteOfi(frame, o.id).map((a, k) => (
          <Recorte key={k} look={a.look} pose={a.pose} pos={a.pos} mira={c.p} escala={a.escala} alto={a.alto} sombra={false} />
        ))}
      </>
    );
  };

  // El globo de pensamiento: un círculo con contorno de historieta y la oficina en 3D adentro
  const DIAM = 760;
  const Pensamiento: React.FC<{desde: number; hasta: number; cabeza: [number, number]; centro: [number, number]; gris?: boolean}> = ({desde, hasta, cabeza, centro, gris}) => {
    const frame = useCurrentFrame();
    if (frame < desde || frame > hasta + 5) return null;
    const entra = sp(frame, desde, 11, 200);
    const revienta = tramo(frame, hasta, hasta + 5);
    const escala = entra * (1 + revienta * 0.22);
    const opacidad = 1 - revienta;
    // las tres bolitas que van de la cabeza al globo
    const borde: [number, number] = [centro[0] + (cabeza[0] - centro[0]) * 0.62, centro[1] + DIAM * 0.46];
    const bolitas = [0.12, 0.42, 0.74].map((u, k) => ({x: cabeza[0] + (borde[0] - cabeza[0]) * u, y: cabeza[1] + (borde[1] - cabeza[1]) * u, r: 13 + k * 9, e: sp(frame, desde - 4 + k * 2, 10, 260)}));
    return (
      <AbsoluteFill style={{opacity: opacidad}}>
        {bolitas.map((b, k) => (
          <div key={k} style={{position: 'absolute', left: b.x - b.r, top: b.y - b.r, width: b.r * 2, height: b.r * 2, borderRadius: '50%', background: '#FFFFFF', border: `${7 + k}px solid ${NEGRO}`, boxSizing: 'border-box', scale: b.e}} />
        ))}
        <div
          style={{
            position: 'absolute',
            left: centro[0] - DIAM / 2,
            top: centro[1] - DIAM / 2,
            width: DIAM,
            height: DIAM,
            borderRadius: '50%',
            overflow: 'hidden',
            scale: escala,
            boxShadow: `0 0 0 12px ${NEGRO}, 0 0 0 30px #FFFFFF, 0 0 0 42px ${NEGRO}, 0 26px 0 42px rgba(0,0,0,0.35)`,
            filter: gris ? 'grayscale(0.6) brightness(0.9)' : undefined,
            background: '#B9C0CC',
          }}
        >
          <ThreeCanvas width={DIAM} height={DIAM} shadows="soft" camera={{fov: 30, near: 0.05, far: 160, position: [0, 2, 6]}} gl={{antialias: true}}>
            <MundoOficina />
          </ThreeCanvas>
        </div>
      </AbsoluteFill>
    );
  };

  // ---------- lo 2D ----------
  const PALABRAS = V.subtitulos([0, 10]).filter((w) => w.startMs < (T.asi / 30) * 1000 || w.startMs >= (T.n7 / 30) * 1000);
  const CLAVES_SUB = ['22', 'universidad', 'padres', 'trabaje', 'estudio', 'experiencia', 'amigos', 'empresa', 'entiendo', 'otra', 'negocio', 'solo', 'computadora', 'seguro', 'enero', '3.000', 'dólares', 'llego', 'mío', 'no', 'trabajo', 'sé', 'todo'];
  const viaje = (f: number, nombre = 'whoosh', vol = 0.1): [number, string, number] => [f, nombre, vol];
  const SONIDOS: [number, string, number][] = [
    [0, 'whoosh', 0.12],
    [3, 'vine-boom', 0.1],
    viaje(T.hasta - 2, 'whip', 0.12),
    [T.hasta + 5, 'page-turn', 0.16],
    [T.hasta + 9, 'page-turn', 0.16],
    [T.enero, 'tun', 0.13],
    viaje(T.n1 - 2),
    [T.anios, 'pop', 0.12],
    viaje(T.voy - 2, 'whip', 0.1),
    [T.voy + 6, 'pop', 0.11],
    viaje(T.y1 - 2, 'woosh-grave', 0.14),
    viaje(T.n2 - 2),
    [T.mientras - 3, 'pop', 0.14],
    [T.para2, 'shutter-modern', 0.08],
    [T.experiencia, 'vine-boom', 0.1],
    [T.n3, 'shutter-modern', 0.08],
    [T.todos, 'woosh-grave', 0.12],
    [T.n4, 'pop', 0.14],
    viaje(T.n4 - 2, 'whip', 0.11),
    viaje(T.pero4, 'woosh-grave', 0.16),
    viaje(T.n5 - 2),
    [T.negocio, 'ding', 0.1],
    viaje(T.uno - 2, 'whip', 0.11),
    viaje(T.desde - 2),
    viaje(T.n6 - 2, 'woosh-grave', 0.14),
    [T.seguro, 'tun', 0.12],
    [T.hicimos + 4, 'punch', 0.1],
    [T.trato, 'ding', 0.1],
    viaje(T.n7 - 12),
    [T.n7 - 8, 'pop', 0.12],
    [T.enero7, 'tic', 0.1],
    [T.tresmil, 'cha-ching', 0.09],
    [T.tresmil, 'vine-boom', 0.08],
    viaje(T.n8 - 2),
    [T.si2, 'record-scratch', 0.1],
    [T.si2 + 5, 'pop', 0.13],
    [T.tengo8, 'shutter-modern', 0.08],
    [T.n9, 'pop', 0.14],
    viaje(T.n9 - 2, 'whip', 0.1),
    [T.pero9, 'punch', 0.1],
    [T.todo9, 'ding', 0.09],
    viaje(T.n10, 'whoosh', 0.16),
    [T.dia10, 'vine-boom', 0.11],
    [T.dia10 + 2, 'ding', 0.1],
    [T.de10, 'pop', 0.13],
  ];
  const CENTRO_GLOBO: [number, number] = [540, 640];

  const Componente: React.FC = () => {
    cargarFuente();
    const frame = useCurrentFrame();
    const [listo, setListo] = useState(false);
    const [espera] = useState(() => delayRender('reto toma: texturas'));
    useEffect(() => {
      prepararReto().then(() => {
        setListo(true);
        continueRender(espera);
      });
    }, [espera]);
    if (!listo) return <AbsoluteFill style={{backgroundColor: '#070B1C'}} />;
    const c = camara(frame);
    const trato = tramo(frame, T.asi, T.asi + 5) * (1 - tramo(frame, T.n7 - 4, T.n7 + 2));
    return (
      <AbsoluteFill style={{backgroundColor: '#070B1C'}}>
        {/* cuando la cámara viaja, un barrido apenas */}
        <AbsoluteFill style={{filter: c.mueve > 0.05 ? `blur(${(c.mueve * 5).toFixed(2)}px)` : undefined}}>
          <ThreeCanvas width={1080} height={1920} shadows="soft" camera={{fov: 30, near: 0.05, far: 160, position: [0, 2, 6]}} gl={{antialias: true}}>
            <MundoCasa />
          </ThreeCanvas>
        </AbsoluteFill>
        <Velo fuerza={1} />

        {/* el gancho */}
        <Golpe desde={0} hasta={T.hasta} top={250} tam={150}>Mi papá me dio</Golpe>
        <Golpe desde={T.hasta + 3} hasta={T.n1} top={230} tam={200} color={ORO} giro={-3}>hasta enero</Golpe>

        {/* 22 años, la universidad (las etiquetas Techo, Comida y Luz salieron: eran del guion de "dependo de mis padres") */}
        <Etiqueta desde={T.anios - 2} hasta={T.voy} p={[540, 330]} tam={120} fondo={ORO} dy={0}>22 años</Etiqueta>
        <Etiqueta desde={T.voy + 6} hasta={T.y1} p={[540, 340]} tam={96} dy={0} giro={-3}>Universidad 🎓</Etiqueta>

        {/* lo que quiere papá: el globo con la oficina */}
        <Burbuja desde={T.n2 + 4} hasta={T.mientras - 3} p={proy(frame, [CABEZA_PAPA[0], 1.5, CABEZA_PAPA[2]])} tam={86} dx={170} dy={-150}>💼</Burbuja>
        <Pensamiento desde={T.mientras - 4} hasta={T.n4} cabeza={proy(frame, [CABEZA_PAPA[0], 1.52, CABEZA_PAPA[2]])} centro={CENTRO_GLOBO} />
        <Golpe desde={T.experiencia - 3} hasta={T.n3} top={170} tam={200} color="#8AB4F8" giro={-3}>experiencia</Golpe>
        <Golpe desde={T.todos} hasta={T.n4} top={170} tam={210}>todos</Golpe>

        {/* el negocio */}
        <Golpe desde={T.negocio - 4} hasta={T.uno} top={300} tam={190} color={ORO} giro={-3}>mi negocio</Golpe>

        {/* el trato */}
        <Burbuja desde={T.seguro - 6} hasta={T.asi} p={proy(frame, [-0.5, 1.75, 1.05])} tam={96} dx={170} dy={-120}>🤨</Burbuja>
        {trato > 0 ? <AbsoluteFill style={{backgroundColor: `rgba(7,9,22,${0.72 * trato})`}} /> : null}
        <Rayos desde={T.hicimos + 4} hasta={T.n7 - 2} p={[540, 930]} />
        <Apreton desde={T.hicimos - 3} hasta={T.n7 - 2} cy={930} />
        <Golpe desde={T.trato - 2} hasta={T.n7 - 2} top={330} tam={300} color={ORO} giro={-4}>trato</Golpe>

        {/* la meta */}
        <Monedas desde={T.tresmil} hasta={T.n8} p={[540, 1300]} n={18} />

        {/* si llego · si no llego */}
        <Golpe desde={T.n8 + 6} hasta={T.si2} top={190} tam={200} color="#7CE38B" giro={-3}>si llego</Golpe>
        <Pensamiento desde={T.si2 + 3} hasta={T.n9} cabeza={proy(frame, [CARA_PARADO[0], CARA_PARADO[1] + 0.32, CARA_PARADO[2]])} centro={CENTRO_GLOBO} gris />
        <Golpe desde={T.si2 + 4} hasta={T.n9} top={170} tam={190} color="#FF6A5E" giro={3}>si no llego</Golpe>

        {/* el final */}
        <Marcador desde={T.dia10 + 2} dia={1} meta="3.000" de={FALTAN} deDesde={T.de10} />

        <Subtitulos
          palabras={PALABRAS}
          doradas={CLAVES_SUB}
          y={1440}
          alturas={[
            {desde: s(T.y1), hasta: s(T.n2), y: 1610},
            {desde: s(T.mientras - 4), hasta: s(T.n4), y: 1130},
            {desde: s(T.n6), hasta: s(T.n7), y: 905},
            {desde: s(T.n7), hasta: s(T.n8), y: 1560},
            {desde: s(T.si2), hasta: s(T.n9), y: 1130},
          ]}
        />
        <Voz src="reto/colo/voz.wav" inicio={V.inicio} />
        <Sonidos lista={SONIDOS} />
      </AbsoluteFill>
    );
  };
  void CARA_PEDRO;
  return {Componente, duracion: FIN / 30};
};

const toma = crear(datosVoz as Datos);
export const RetoToma = toma.Componente;
export const DURACION_RETO_TOMA = toma.duracion;
