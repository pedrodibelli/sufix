// "El trato · Día 1" (14/11/2026), idea de Pedro: la historia real del trato con su papá ("me dio hasta enero"),
// contada como narración. Personajes dibujados en 2D con contorno negro adentro de una casa 3D de dos pisos, la cámara
// siempre en movimiento. Sin precio ni "comentá": es el primero de una serie con contador.
//   papá señala · el almanaque vuela hasta enero · 22 años · la casa entera con lo que paga papá · un trabajo ·
//   sueldo, horario, jefe (la oficina) · los amigos en cubículos · "pero quiero otra cosa" y la cámara sube al cuarto ·
//   las placas · Pedro en su escritorio · el monitor · papá abajo mirando arriba · el apretón · la hoja de la meta ·
//   USD 3.000 · si llego (festeja) · si no llego (él de traje en el cubículo) · no sé si voy a llegar (la cara con la
//   luz del monitor) · el reloj corre · la cámara sale de la casa, se apaga el comedor · DÍA 1
// Voz: MODELO=eleven_v4 TEMPO=1.15 PAUSA=0.42 node crudo-narrado.mjs reto colo
// Render: npx remotion render src/index-reto.ts reto-dia1 "../Videos/Por subir/TikTok/El trato - Día 1.mp4" --gl=angle
import React, {useEffect, useMemo, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, Easing, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {cargarFuente} from '../../coloz/marca';
import {Subtitulos} from '../../coloz/Subtitulos';
import {armarVoz, s, Sonidos, Voz, type Datos} from '../rev/comun';
import {AMIGOS, JEFE, PAPA, PEDRO, PEDRO_OFICINA, Recorte, type LookD, type PoseD, type Region, type V3} from './dibujo';
import {CALENDARIO, COLS, Casa, DIAS, DIA_UNO, ESCRITORIO, FILAS, MESA, Oficina, PLAN, RELOJ, SILLA_CUARTO, SILLA_PAPA, SILLA_PEDRO, Y2, casillero, prepararReto, type CasaProps} from './casa';
import {Apreton, Burbuja, Etiqueta, Golpe, Marcador, Monedas, ORO, Rayos, Velo, sp, tramo} from './capas';
import datosVoz from '../../../public/reto/colo/datos.json';

// Los días del trato: del día que se sube al 1 de enero (15/11/2026 = 47). Lo dice la voz ("día 1 de 47").
const FALTAN = 47;

type Cam = {p: V3; t: V3; fov: number; roll?: number};
type Set = 'casa' | 'oficina';
type Plano = {id: string; desde: number; hasta: number; set: Set; cam: (u: number, f: number) => Cam};
const mix = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sale = Easing.out(Easing.cubic);
const entraSale = Easing.inOut(Easing.cubic);
// la cámara de un plano: llega de golpe y sigue derivando (nunca queda quieta)
const mov = (p0: V3, p1: V3, t0: V3, t1: V3 = t0, fov = 32, o: {lineal?: boolean; roll?: number; fov1?: number; curva?: (u: number) => number} = {}) => (u: number): Cam => {
  const e = o.curva ? o.curva(u) : o.lineal ? u : 0.7 * sale(Math.min(1, u * 3.2)) + 0.3 * u;
  return {p: mix(p0, p1, e), t: mix(t0, t1, e), fov: fov + ((o.fov1 ?? fov) - fov) * e, roll: (o.roll ?? 0) * (1 - e)};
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
  const CABEZA_PEDRO: V3 = [SILLA_PEDRO[0], 1.21, SILLA_PEDRO[2]];
  const PLACA: V3 = [E[0] + 0.56, Y2 + 0.83, E[2] - 0.02];
  const FIESTA: V3 = [-0.3, Y2, 0.35];
  const CARA_CUARTO: V3 = [SILLA_CUARTO[0], Y2 + 1.21, SILLA_CUARTO[2]];
  const AFUERA: V3 = [0, 4.6, 15];

  // ---------- los planos ----------
  const PLANOS: Plano[] = [
    {id: 'A', desde: 0, hasta: T.hasta, set: 'casa', cam: mov([-0.1, 1.55, 4.6], [-0.72, 1.36, 2.7], [-0.85, 1.2, -0.42], [-1.0, 1.2, -0.42], 30, {roll: -0.07, curva: sale})},
    {id: 'B', desde: T.hasta, hasta: T.n1, set: 'casa', cam: mov([0.2, 1.9, 1.5], [0.76, 1.66, 0.22], [CALENDARIO[0], CALENDARIO[1] - 0.02, CALENDARIO[2]], undefined, 34, {roll: 0.08})},
    {id: 'C1', desde: T.n1, hasta: T.voy, set: 'casa', cam: mov([1.0, 1.55, 4.1], [0.55, 1.4, 2.85], [0.06, 1.16, -0.42], undefined, 30, {roll: 0.05, curva: sale})},
    {id: 'U', desde: T.voy, hasta: T.y1, set: 'casa', cam: mov([-0.75, 1.05, 3.5], [-0.35, 1.1, 2.75], [0.04, 1.2, -0.42], undefined, 30, {roll: -0.05, curva: sale})},
    {id: 'C2', desde: T.y1, hasta: T.n2, set: 'casa', cam: mov([-0.5, 2.3, 9.6], [-0.5, 1.9, 7.2], [-0.5, 1.75, 0], [-0.5, 1.45, 0], 38)},
    {id: 'D', desde: T.n2, hasta: T.mientras, set: 'casa', cam: mov([-0.1, 1.55, 5.6], [-0.42, 1.44, 4.5], [-0.5, 1.08, -0.2], undefined, 32)},
    {id: 'W1', desde: T.mientras, hasta: T.para2, set: 'oficina', cam: mov([-1.0, 1.65, 3.7], [-0.5, 1.4, 2.6], [0.12, 0.98, -0.3], undefined, 30, {curva: sale})},
    {id: 'W2', desde: T.para2, hasta: T.n3, set: 'oficina', cam: mov([0.75, 0.9, 2.7], [0.4, 0.95, 2.05], [0.05, 1.14, -0.42], undefined, 34, {roll: 0.06})},
    {id: 'F1', desde: T.n3, hasta: T.todos, set: 'oficina', cam: mov([-1.95, 1.2, 3.0], [1.0, 1.2, 3.0], [-1.85, 1.0, -0.42], [0.95, 1.0, -0.42], 31, {lineal: true})},
    {id: 'F2', desde: T.todos, hasta: T.n4, set: 'oficina', cam: mov([0, 1.7, 3.6], [0, 2.85, 6.6], [0, 0.9, -1.6], [0, 0.7, -2.9], 42)},
    {id: 'G1', desde: T.n4, hasta: T.pero4, set: 'casa', cam: mov([-1.3, 1.55, 3.9], [-0.68, 1.4, 2.75], [0.03, 1.16, -0.42], undefined, 30, {roll: -0.05, curva: sale})},
    {id: 'G2', desde: T.pero4, hasta: T.n5, set: 'casa', cam: mov([0.05, 1.3, 3.6], [-0.45, Y2 + 1.3, 3.3], [0.05, 1.22, -0.42], [-0.5, Y2 + 1.05, -1.2], 36, {curva: entraSale})},
    {id: 'H', desde: T.n5, hasta: T.uno, set: 'casa', cam: mov([0.95, Y2 + 1.2, -0.25], [0.3, Y2 + 1.0, -0.62], [PLACA[0] - 0.06, PLACA[1] - 0.02, PLACA[2] - 0.05], undefined, 30, {roll: 0.08})},
    {id: 'I1', desde: T.uno, hasta: T.desde, set: 'casa', cam: mov([1.6, Y2 + 2.0, 3.3], [0.95, Y2 + 1.7, 2.35], [-0.3, Y2 + 1.0, -1.2], undefined, 34, {curva: sale})},
    {id: 'I2', desde: T.desde, hasta: T.n6, set: 'casa', cam: mov([0.34, Y2 + 1.36, -0.25], [-0.16, Y2 + 1.2, -1.02], [-0.5, Y2 + 1.16, -1.5], undefined, 36, {lineal: true})},
    {id: 'J', desde: T.n6, hasta: T.asi, set: 'casa', cam: mov([-0.5, 2.9, 10.4], [-0.5, 2.75, 8.4], [-0.5, 2.6, 0], undefined, 38)},
    {id: 'K', desde: T.asi, hasta: T.n7, set: 'casa', cam: mov([-0.5, 2.75, 8.4], [-0.5, 2.7, 7.6], [-0.5, 2.6, 0], undefined, 38, {lineal: true})},
    {id: 'L1', desde: T.n7, hasta: T.para, set: 'casa', cam: mov([0.36, Y2 + 1.95, -0.5], [1.0, Y2 + 1.22, -0.72], [0.56, Y2 + 1.86, -1.7], casillero(DIAS - 1), 32, {lineal: true, roll: -0.06})},
    {id: 'L2', desde: T.para, hasta: T.n8, set: 'casa', cam: mov([0.86, Y2 + 1.4, -0.9], [0.72, Y2 + 1.66, 0.62], [0.9, Y2 + 1.3, -1.7], [PLAN[0], PLAN[1], PLAN[2]], 32)},
    {id: 'M', desde: T.n8, hasta: T.si2, set: 'casa', cam: mov([0.5, Y2 + 0.5, 3.5], [0.1, Y2 + 0.62, 2.8], [-0.3, Y2 + 1.3, 0.3], undefined, 38, {roll: -0.08})},
    {id: 'N1', desde: T.si2, hasta: T.tengo8, set: 'oficina', cam: mov([0.5, 1.45, 3.8], [0.15, 1.26, 2.45], [0, 1.05, -0.42], undefined, 30, {curva: sale})},
    {id: 'N2', desde: T.tengo8, hasta: T.n9, set: 'oficina', cam: mov([0.3, 1.35, 2.6], [0.9, 2.2, 4.9], [0, 1.15, -0.5], [0, 1.0, -1.4], 40)},
    {id: 'O1', desde: T.n9, hasta: T.pero9, set: 'casa', cam: mov([-0.05, Y2 + 1.55, -4.6], [-0.4, Y2 + 1.4, -3.8], [-0.5, Y2 + 1.16, -0.74], undefined, 30, {roll: 0.05, curva: sale})},
    {id: 'O2', desde: T.pero9, hasta: T.n10, set: 'casa', cam: mov([-0.45, Y2 + 1.4, -3.8], [-0.5, Y2 + 1.32, -3.2], [-0.5, Y2 + 1.16, -0.74], undefined, 30, {curva: sale})},
    {id: 'Q', desde: T.n10, hasta: T.dia10, set: 'casa', cam: mov([0.5, Y2 + 1.74, -0.62], AFUERA, casillero(0), [0, 5.9, 0], 34, {curva: Easing.in(Easing.quad), fov1: 38})},
    {id: 'R', desde: T.dia10, hasta: FIN + 30, set: 'casa', cam: mov(AFUERA, [0, 4.5, 14.1], [0, 5.9, 0], undefined, 38, {lineal: true})},
  ];
  const GENERALES = ['C2', 'F2', 'J', 'K', 'N2', 'Q', 'R'];
  // las que seguían con la cara llenando el cuadro
  const MAS_LEJOS = ['W1', 'W2', 'F1', 'M', 'N1', 'O1', 'O2'];
  const plano = (f: number) => PLANOS.find((p) => f >= p.desde && f < p.hasta) ?? PLANOS[PLANOS.length - 1];
  const camara = (f: number): Cam => {
    const p = plano(f);
    const c = p.cam((f - p.desde) / Math.max(1, p.hasta - p.desde), f);
    // el golpe de entrada de cada plano y un pulso apenas, como cámara en mano
    const entra = 1 - sale(Math.min(1, (f - p.desde) / 5));
    // Pedro, 15/11: "la mayoría está demasiado cerca". Todo se abre un 20 % (misma cámara, lente más abierta);
    // las tomas que ya son generales quedan como estaban
    const abre = GENERALES.includes(p.id) ? 1 : MAS_LEJOS.includes(p.id) ? 1.32 : 1.2;
    const fov = (2 * Math.atan(Math.tan((c.fov * Math.PI) / 360) * abre) * 180) / Math.PI;
    return {...c, fov: fov + entra * (p.desde === 0 ? 0 : 5), p: [c.p[0] + Math.sin(f * 0.13) * 0.006, c.p[1] + Math.cos(f * 0.11) * 0.005, c.p[2]]};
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

  // ---------- quién está en cada plano ----------
  type Actor = {look: LookD; pos: V3; pose: PoseD; region?: Region; escala?: number; tinte?: string; alto?: number};
  const habla = (f: number) => 0.25 + Math.abs(Math.sin(f * 0.85)) * 0.75;
  const tecleo = (f: number, k = 0): [number, number] => [0.7, -2.3 + Math.sin(f * 1.3 + k * 2) * 0.1];
  const casa = (f: number): {actores: Actor[]; props: CasaProps} => {
    const p = plano(f);
    const u = (f - p.desde) / Math.max(1, p.hasta - p.desde);
    const papaMesa = (pose: PoseD, alto?: number): Actor => ({look: PAPA, pos: SILLA_PAPA, pose: {sentado: true, ...pose}, alto});
    const pedroMesa = (pose: PoseD, alto?: number): Actor => ({look: PEDRO, pos: SILLA_PEDRO, pose: {sentado: true, ...pose}, alto});
    const pedroEscritorio: Actor = {look: PEDRO, pos: SILLA_CUARTO, pose: {sentado: true, espalda: true, brazoI: tecleo(f), brazoD: tecleo(f, 1), inclina: Math.sin(f * 0.2) * 0.03}};
    const base: CasaProps = {frame: f, abajo: 1, arriba: 0.75, plan: 0, hora: 10.2, hojas: 2, circulo: 1};
    switch (p.id) {
      case 'A':
        return {actores: [papaMesa({brazoD: [2.35 + Math.sin(f * 0.5) * 0.08, 0.5], dedo: 'D', giro: 0.55, cejas: -0.6, boca: 'habla', abre: habla(f), inclina: Math.sin(f * 0.4) * 0.03, estira: Math.max(0, 1 - f / 6) * 0.6}, 2048), pedroMesa({giro: -0.6, sube: -0.2, cejas: 0.6, boca: 'seria', mira: [-0.6, 0], brazoI: [0.25, -0.5], brazoD: [0.25, -0.5]})], props: {...base, hojas: 0, circulo: 0}};
      case 'B':
        return {actores: [], props: {...base, hojas: tramo(f, p.desde - 1, p.desde + 9) * 2, circulo: tramo(f, T.enero - 1, T.enero + 8)}};
      case 'C1':
        return {actores: [pedroMesa({sube: -0.5, giro: -0.15, cejas: 0.7, boca: 'seria', mira: [0, -0.6], brazoI: [0.25, -0.5], brazoD: [0.25, -0.5]}, 2048), papaMesa({giro: 0.5, boca: 'seria', cejas: -0.3, brazoD: [0.3, -0.6], brazoI: [0.3, -0.6]})], props: {...base, hojas: 2, circulo: 1}};
      case 'U':
        return {actores: [pedroMesa({sube: 0.5, giro: 0.2, cejas: 0.1, boca: 'sonrisa', mira: [0.3, 0.6], brazoI: [0.25, -0.5], brazoD: [0.25, -0.5], estira: Math.max(0, 1 - (f - p.desde) / 6) * 0.5}, 2048), papaMesa({giro: 0.5, boca: 'seria', cejas: -0.3, brazoD: [0.3, -0.6], brazoI: [0.3, -0.6]})], props: {...base, hojas: 2, circulo: 1}};
      case 'C2':
        return {actores: [papaMesa({giro: 0.5, boca: 'seria', cejas: -0.3, brazoD: [0.3, -0.6], brazoI: [0.3, -0.6]}), pedroMesa({sube: -0.5, cejas: 0.7, boca: 'triste', mira: [0, -0.6], brazoI: [0.25, -0.5], brazoD: [0.25, -0.5]})], props: {...base, hojas: 2, circulo: 1, arriba: 0.25}};
      case 'D': {
        const gesto = Math.sin(f * 0.45);
        return {actores: [papaMesa({giro: 0.6, cejas: -0.4, boca: 'habla', abre: habla(f), brazoD: [1.15 + gesto * 0.25, 0.9], brazoI: [0.3, -0.6], inclina: gesto * 0.04}), pedroMesa({giro: -0.5, sube: -0.2, cejas: 0.5, boca: 'seria', mira: [-0.6, 0], brazoI: [0.25, -0.5], brazoD: [0.25, -0.5]})], props: {...base, hojas: 2, circulo: 1}};
      }
      case 'G1':
        return {actores: [pedroMesa({giro: -0.6, sube: Math.sin((f - p.desde) * 0.7) * 0.35, cejas: 0.2, boca: 'sonrisa', mira: [-0.5, 0], brazoI: [0.25, -0.5], brazoD: [0.25, -0.5]}, 2048), papaMesa({giro: 0.5, boca: 'seria', cejas: -0.3, brazoD: [0.3, -0.6], brazoI: [0.3, -0.6]})], props: {...base, hojas: 2, circulo: 1}};
      case 'G2':
        return {actores: [papaMesa({giro: 0.5, boca: 'seria', brazoD: [0.3, -0.6], brazoI: [0.3, -0.6]}), pedroMesa({sube: 1, cejas: -0.5, boca: 'sonrisa', mira: [0, 1], brazoI: [0.25, -0.5], brazoD: [0.25, -0.5]})], props: {...base, hojas: 2, circulo: 1}};
      case 'H':
        return {actores: [], props: {...base, placas: 0.18, arriba: 0.7}};
      case 'I1':
      case 'I2':
        return {actores: [pedroEscritorio], props: {...base, arriba: 0.85}};
      case 'J':
      case 'K': {
        const duda = f >= T.seguro - 4;
        return {actores: [{look: PAPA, pos: [-0.5, 0, 1.05], pose: {cruzados: true, sube: 1, cejas: duda ? -0.8 : -0.2, boca: duda ? 'mueca' : 'seria', mira: [0, 1], inclina: duda ? -0.12 : 0}}, pedroEscritorio], props: {...base, arriba: 1}};
      }
      case 'L1':
        return {actores: [], props: {...base, plan: sp(f, p.desde, 9, 240), corre: Math.max(0, Math.pow(u, 1.5) * (DIAS - 1)), arriba: 1}};
      case 'L2':
        return {actores: [], props: {...base, plan: 1, arriba: 1}};
      case 'M': {
        const b = Math.abs(Math.sin((f - p.desde) * 0.42));
        return {actores: [{look: PEDRO, pos: FIESTA, pose: {brazoI: [2.25 + b * 0.2, 0.3], brazoD: [2.25 + b * 0.2, 0.3], boca: 'grande', cejas: -0.2, ojos: 'cerrados', salto: b * 16, estira: b * 0.5}}], props: {...base, plan: 1, arriba: 1.25}};
      }
      case 'O1':
        return {actores: [{look: PEDRO, pos: SILLA_CUARTO, pose: {sentado: true, sube: -0.45, cejas: 1, boca: 'triste', mira: [Math.sin(f * 0.25) * 0.4, -0.7], sudor: true, brazoI: [0.3, -0.6], brazoD: [0.3, -0.6], inclina: -0.05}, alto: 2048, tinte: '#C6D6FF'}], props: {...base, plan: 1, abajo: 0.6, arriba: 0.2, frente: true, sinFondo: true, sinMonitor: true}};
      case 'O2': {
        const pum = Math.max(0, 1 - (f - p.desde) / 6);
        return {actores: [{look: PEDRO, pos: SILLA_CUARTO, pose: {sentado: true, sube: 0.05, cejas: -1, boca: f >= T.todo9 ? 'sonrisa' : 'seria', mira: [0, 0], brazoI: tecleo(f * 1.6), brazoD: tecleo(f * 1.6, 1), estira: pum * 0.7, cuerpo: 0}, alto: 2048, tinte: '#E4ECFF'}], props: {...base, plan: 1, abajo: 0.6, arriba: 0.45, frente: true, sinFondo: true, sinMonitor: true}};
      }
      case 'Q':
      case 'R': {
        const apaga = p.id === 'R' ? 1 : tramo(u, 0.5, 0.9);
        return {actores: [pedroEscritorio], props: {...base, plan: 1, tachado: tramo(f, T.n10 + 2, T.n10 + 10), corre: -1, abajo: 1 - apaga, arriba: 1.5, resplandor: 0.3 + apaga * 0.7, hora: 12 + f * 0.05}};
      }
      default:
        return {actores: [], props: base};
    }
  };
  const oficina = (f: number): Actor[] => {
    const p = plano(f);
    const lista: Actor[] = [];
    COLS.forEach((x, i) =>
      FILAS.forEach((z, j) => {
        const centro = x === 0 && z === 0;
        const cerca = j === 0;
        let look = AMIGOS[(i + j * 3) % AMIGOS.length];
        let pose: PoseD = {sentado: true, ojos: 'medio', boca: 'seria', brazoI: tecleo(f, i), brazoD: tecleo(f, i + 1), sube: -0.25, inclina: Math.sin(f * 0.6 + i + j) * 0.02};
        // "mientras estudio, para ganar experiencia": Pedro de traje, con los libros al lado
        if (centro && p.id === 'W1') {
          look = PEDRO_OFICINA;
          pose = {sentado: true, ojos: 'medio', boca: 'seria', cejas: 0.5, sube: -0.2, mira: [0.7, -0.6], brazoI: tecleo(f), brazoD: tecleo(f, 1), inclina: Math.sin(f * 0.5) * 0.03};
        }
        if (centro && p.id === 'W2') {
          look = PEDRO_OFICINA;
          pose = {sentado: true, boca: 'seria', cejas: 0.7, sube: 0.3, mira: [0, 0.5], brazoI: tecleo(f * 0.6), brazoD: tecleo(f * 0.6, 1), sudor: true};
        }
        if (centro && (p.id === 'N1' || p.id === 'N2')) {
          look = PEDRO_OFICINA;
          pose = {sentado: true, ojos: 'medio', boca: 'triste', cejas: 1, sube: -0.3, mira: [0, -0.5], brazoI: tecleo(f * 0.5), brazoD: tecleo(f * 0.5, 1), inclina: 0.06};
        }
        lista.push({look, pos: [x, 0, z - 0.42], pose, alto: cerca ? 1280 : 640});
      }),
    );
    // el jefe, atrás del cubículo
    if (p.id === 'N2') lista.push({look: JEFE, pos: [-0.75, 0, -1.15], pose: {cruzados: true, cejas: -1, boca: 'mueca', sube: -0.5, mira: [0.6, -0.8], inclina: 0.04}, escala: 1.38});
    return lista;
  };

  // ---------- la escena 3D ----------
  const Camara: React.FC<{c: Cam}> = ({c}) => {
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
  const Mundo: React.FC = () => {
    const frame = useCurrentFrame();
    const p = plano(frame);
    const c = camara(frame);
    const sombra = {castShadow: true, 'shadow-mapSize': [4096, 4096] as [number, number], 'shadow-bias': -0.0004, 'shadow-normalBias': 0.02, 'shadow-radius': 5};
    if (p.set === 'oficina') {
      const u = (frame - p.desde) / Math.max(1, p.hasta - p.desde);
      return (
        <>
          <Ambiente fondo="#B9C0CC" niebla={0.035} />
          <Camara c={c} />
          <hemisphereLight args={['#F2F6FF', '#6f7888', 1.25]} />
          <directionalLight position={[2, 9, 6]} intensity={0.9} color="#EAF1FF" {...sombra} shadow-camera-left={-7} shadow-camera-right={7} shadow-camera-top={8} shadow-camera-bottom={-8} shadow-camera-near={1} shadow-camera-far={30} />
          <Oficina frame={frame} hora={9 + Math.pow(u, 1.2) * 9} libros={p.id === 'W1' ? sp(frame, p.desde, 11, 200) : p.id === 'W2' ? 1 : 0} />
          {oficina(frame).map((a, k) => (
            <Recorte key={k} look={a.look} pose={a.pose} pos={a.pos} mira={c.p} escala={a.escala} alto={a.alto} sombra={false} />
          ))}
        </>
      );
    }
    const {actores, props} = casa(frame);
    const ab = props.abajo ?? 1;
    const ar = props.arriba ?? 1;
    return (
      <>
        <Ambiente fondo="#070B1C" niebla={0} />
        <Camara c={c} />
        <hemisphereLight args={['#8FA2E8', '#1a1a26', 0.42]} />
        <directionalLight position={[3, 10, 9]} intensity={0.55} color="#B9C8FF" {...sombra} shadow-camera-left={-8} shadow-camera-right={8} shadow-camera-top={9} shadow-camera-bottom={-3} shadow-camera-near={1} shadow-camera-far={40} />
        {/* la lámpara del comedor, el monitor y la lámpara del escritorio */}
        <pointLight position={[MESA[0], 1.6, MESA[2]]} color="#FFC37A" intensity={9 * ab} distance={9} decay={1.5} />
        <pointLight position={[MESA[0], 1.9, 1.4]} color="#FFD7A6" intensity={3.5 * ab} distance={8} decay={1.6} />
        <pointLight position={[E[0], Y2 + 1.2, E[2] + 0.35]} color="#9DB8FF" intensity={3.2 * ar} distance={6} decay={1.5} />
        <pointLight position={[E[0] + 0.3, Y2 + 1.9, 0.6]} color="#FFCF8A" intensity={5.5 * ar} distance={8} decay={1.5} />
        <Casa {...props} />
        {actores.map((a, k) => (
          <Recorte key={k} look={a.look} pose={a.pose} pos={a.pos} mira={c.p} region={a.region} escala={a.escala} tinte={a.tinte} alto={a.alto} />
        ))}
      </>
    );
  };
  const Escena: React.FC = () => {
    const {width, height} = useVideoConfig();
    const [listo, setListo] = useState(false);
    const [espera] = useState(() => delayRender('reto: texturas'));
    useEffect(() => {
      prepararReto().then(() => {
        setListo(true);
        continueRender(espera);
      });
    }, [espera]);
    if (!listo) return null;
    return (
      <ThreeCanvas width={width} height={height} shadows="soft" camera={{fov: 30, near: 0.05, far: 160, position: [0, 2, 6]}} gl={{antialias: true}}>
        <Mundo />
      </ThreeCanvas>
    );
  };

  // ---------- lo 2D ----------
  // con las manos del trato no hay subtítulos (Pedro, 15/11): el cartel ya lo dice
  const PALABRAS = V.subtitulos([0, 10]).filter((w) => w.startMs < (T.asi / 30) * 1000 || w.startMs >= (T.n7 / 30) * 1000);
  const CLAVES = ['22', 'padres', 'universidad', 'trabaje', 'estudio', 'experiencia', 'amigos', 'empresa', 'entiendo', 'otra', 'negocio', 'solo', 'computadora', 'seguro', 'trato', 'enero', '3.000', 'dólares', 'llego', 'mío', 'no', 'trabajo', 'sé', 'todo', 'tiempo', 'corriendo', 'día'];
  const SONIDOS: [number, string, number][] = [
    [0, 'whoosh', 0.12],
    [3, 'vine-boom', 0.1],
    [T.hasta, 'whip', 0.13],
    [T.hasta + 3, 'page-turn', 0.16],
    [T.hasta + 7, 'page-turn', 0.16],
    [T.enero, 'tun', 0.13],
    [T.n1, 'whoosh', 0.12],
    [T.anios, 'pop', 0.12],
    [T.y1, 'woosh-grave', 0.14],
    [T.voy, 'whip', 0.11],
    [T.voy + 4, 'pop', 0.11],
    [T.vivo - 2, 'pop', 0.1],
    [T.vivo + 6, 'pop', 0.1],
    [T.padres, 'pop', 0.1],
    [T.n2, 'whip', 0.12],
    [T.mientras, 'shutter-modern', 0.09],
    [T.mientras + 4, 'tun', 0.1],
    [T.para2, 'whip', 0.11],
    [T.experiencia, 'vine-boom', 0.1],
    [T.n3, 'whoosh', 0.12],
    [T.todos, 'woosh-grave', 0.15],
    [T.n4, 'whip', 0.12],
    [T.pero4, 'whoosh', 0.16],
    [T.n5, 'shutter-modern', 0.09],
    [T.negocio, 'ding', 0.1],
    [T.uno, 'whip', 0.11],
    [T.desde, 'whoosh', 0.12],
    [T.n6, 'woosh-grave', 0.14],
    [T.seguro, 'tun', 0.12],
    [T.asi, 'whip', 0.12],
    [T.hicimos + 4, 'punch', 0.1],
    [T.trato, 'ding', 0.1],
    [T.n7, 'pop', 0.14],
    [T.n7 + 4, 'whoosh', 0.1],
    [T.enero7, 'tic', 0.1],
    [T.para, 'whip', 0.12],
    [T.tresmil, 'cha-ching', 0.09],
    [T.tresmil, 'vine-boom', 0.08],
    [T.n8, 'whoosh', 0.12],
    [T.sigo, 'yippee', 0.06],
    [T.si2, 'record-scratch', 0.1],
    [T.tengo8, 'woosh-grave', 0.14],
    [T.n9, 'whip', 0.11],
    [T.pero9, 'punch', 0.1],
    [T.todo9, 'ding', 0.09],
    [T.n10, 'whoosh', 0.16],
    [T.dia10, 'vine-boom', 0.11],
    [T.dia10 + 2, 'ding', 0.1],
    [T.de10, 'pop', 0.13],
  ];

  const Componente: React.FC = () => {
    cargarFuente();
    const frame = useCurrentFrame();
    const p = plano(frame);
    const gris = p.id === 'N1' || p.id === 'N2' ? 0.55 : 0;
    const flash = Math.max(0, 1 - (frame - p.desde) / 3) * (p.desde === 0 ? 0 : 0.22);
    return (
      <AbsoluteFill style={{backgroundColor: '#070B1C'}}>
        <AbsoluteFill style={{filter: gris ? `grayscale(${gris}) brightness(0.9)` : undefined}}>
          <Escena />
        </AbsoluteFill>
        <Velo fuerza={p.set === 'oficina' ? 0.5 : 1} />
        {flash > 0 ? <AbsoluteFill style={{backgroundColor: `rgba(255,255,255,${flash})`}} /> : null}

        {/* el gancho */}
        <Golpe desde={0} hasta={T.hasta} top={250} tam={150}>Mi papá me dio</Golpe>
        <Golpe desde={T.hasta} hasta={T.n1} top={230} tam={200} color={ORO} giro={-3}>hasta enero</Golpe>

        {/* 22 años, y lo que paga papá */}
        <Etiqueta desde={T.anios - 2} hasta={T.voy} p={[540, 330]} tam={120} fondo={ORO} dy={0}>22 años</Etiqueta>
        <Etiqueta desde={T.voy + 3} hasta={T.y1} p={[540, 340]} tam={96} dy={0} giro={-3}>Universidad 🎓</Etiqueta>
        <Etiqueta desde={T.padres - 3} hasta={T.n2} p={proy(frame, [MESA[0], 1.72, MESA[2]])} tam={66} dx={230} dy={-20} giro={5}>Luz 💡</Etiqueta>
        <Etiqueta desde={T.vivo + 6} hasta={T.n2} p={proy(frame, [SILLA_PEDRO[0], 0.8, 0.05])} tam={66} dx={120} dy={190} giro={-5}>Comida 🍝</Etiqueta>
        <Etiqueta desde={T.vivo - 2} hasta={T.n2} p={proy(frame, [-0.5, 2.7, 1.9])} tam={66} dx={-230} dy={10} giro={3}>Techo 🏠</Etiqueta>

        {/* un trabajo */}
        <Burbuja desde={T.n2 + 4} hasta={T.mientras} p={proy(frame, [CABEZA_PAPA[0], 1.5, CABEZA_PAPA[2]])} tam={86} dx={170} dy={-150}>💼</Burbuja>
        <Golpe desde={T.experiencia - 3} hasta={T.n3} top={170} tam={215} color="#8AB4F8" giro={-3}>experiencia</Golpe>
        <Golpe desde={T.todos} hasta={T.n4} top={280} tam={210}>todos</Golpe>

        {/* el negocio */}
        <Golpe desde={T.negocio - 4} hasta={T.uno} top={300} tam={190} color={ORO} giro={-3}>mi negocio</Golpe>

        {/* el trato */}
        <Burbuja desde={T.seguro - 6} hasta={T.asi} p={proy(frame, [-0.5, 1.75, 1.05])} tam={96} dx={170} dy={-120}>🤨</Burbuja>
        {p.id === 'K' ? <AbsoluteFill style={{backgroundColor: `rgba(7,9,22,${0.72 * tramo(frame, T.asi, T.asi + 5)})`}} /> : null}
        <Rayos desde={T.hicimos + 4} hasta={T.n7} p={[540, 930]} />
        <Apreton desde={T.hicimos - 3} hasta={T.n7} cy={930} />
        <Golpe desde={T.trato - 2} hasta={T.n7} top={330} tam={300} color={ORO} giro={-4}>trato</Golpe>

        {/* la meta */}
        <Monedas desde={T.tresmil} hasta={T.n8} p={[540, 1300]} n={18} />

        {/* si llego · si no llego */}
        <Golpe desde={T.n8 + 3} hasta={T.si2} top={190} tam={200} color="#7CE38B" giro={-3}>si llego</Golpe>
        <Golpe desde={T.si2 + 2} hasta={T.n9} top={170} tam={190} color="#FF6A5E" giro={3}>si no llego</Golpe>

        {/* el final */}
        <Marcador desde={T.dia10 + 2} dia={1} meta="3.000" de={FALTAN} deDesde={T.de10} />

        <Subtitulos
          palabras={PALABRAS}
          doradas={CLAVES}
          y={1440}
          alturas={[
            {desde: s(T.y1), hasta: s(T.n2), y: 1610},
            {desde: s(T.n6), hasta: s(T.n7), y: 905},
            {desde: s(T.para), hasta: s(T.n8), y: 1560},
          ]}
        />
        <Voz src="reto/colo/voz.wav" inicio={V.inicio} />
        <Sonidos lista={SONIDOS} />
      </AbsoluteFill>
    );
  };
  return {Componente, duracion: FIN / 30, T, PLANOS};
};

const dia1 = crear(datosVoz as Datos);
export const RetoDia1 = dia1.Componente;
export const DURACION_RETO_DIA1 = dia1.duracion;
export const PLANOS_RETO = dia1.PLANOS;
