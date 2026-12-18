// SA2 "Si abriera una barbería" (13/11/2026), el segundo de la serie "Si abriera un…" (Pedro: el mismo guion adaptado,
// con escenarios y personajes nuevos). Mismo esqueleto que sa1/index.tsx (voz, planos, 2D): la calle y lo 2D
// son los de SA1 (con el tema de barbería), el local es sa2/mundo.tsx.
//   la tarjeta al lado del espejo · vuela a cámara · en cada espejo · ¿por qué? · los dos amigos miran Google · el
//   cliente con el mejor corte de su vida promete la reseña · sale y se olvida · al que le arruinaron el corte deja 1
//   estrella · la leen y se van al de al lado · apoya el celu (toma real) · 5 segundos · el contento ahora la deja ·
//   corte por corte · las buenas tapan a la mala · vuelven y llega gente · se apaga el neón · las tarjetas reales
// Voz: MODELO=eleven_v4 TEMPO=1.2 PAUSA=0.38 node crudo-narrado.mjs sa2 colo
// Render: npx remotion render src/index-sa.ts sa2-reel "../Videos/Por subir/TikTok/Si abriera una barbería.mp4" --gl=angle
import React, {useEffect, useMemo, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, Easing, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {cargarFuente} from '../../coloz/marca';
import {Subtitulos} from '../../coloz/Subtitulos';
import {armarVoz, s, Sonidos, Toma, Voz, type Datos} from '../rev/comun';
import {Celu, ESF, Persona, caps, mat, type Look, type Pose, type V3} from '../sa1/gente';
import {Brillo, Calle, TX, Tarjeta} from '../sa1/mundo';
import {Anillos, Busqueda, Cierre, Contador, Enojo, Estrellas, FichaResenas, Globo, Tapan, Marcador, Pin, ResenaBuena, ResenaMala, Sube, Titulo, Velo, sp, tramo} from '../sa1/capas';
import {BARBEROS, Barberia, ENOJADO_B as ENOJADO, ESTACIONES, Estacion, LOOKS_B as LOOKS, TEMA_BARBERIA, prepararB, sillaDe, tarjetaDe} from './mundo';
import datosReel from '../../../public/sa2/colo/datos.json';

type Cam = {p: V3; t: V3; fov: number; roll?: number};
type Set = 'salon' | 'calle' | 'toma' | 'fin';
type Plano = {id: string; desde: number; hasta: number; set: Set; cam?: (u: number, f: number) => Cam};
const mix = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const mas = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sale = Easing.out(Easing.cubic);
const C = tarjetaDe(0); // la tarjeta del protagonista, pegada al lado de su espejo
const S0 = sillaDe(0);
const GS = 1.0; // hacia dónde mira el sillón del protagonista (girado hacia el salón)
const CABEZA: V3 = [S0[0], 1.42, S0[2]];
const ESC = 1.15; // los que están parados adentro
const BUENAS = ['¡Quedó increíble!', 'Vuelvo seguro', 'El mejor corte', '10 de 10', 'Súper recomendable', 'Unos cracks'];
const MALA = '“Me arruinó el corte.”';
// el celu contra la pared: la pantalla mira al salón y el largo va para arriba
const Q_PARED = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 0, 1), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0)));
const VEREDA = 0.08;
const GENTE = 1.12; // en la calle van un poco más grandes (la puerta mide 1,72)

export type Version = 'reel';
const crear = (datos: Datos, _version: Version) => {
  const V = armarVoz(datos, 6);
  const T = {
    tendria: V.dice(0, 'tendría') - 2,
    esto: V.dice(0, 'esto'),
    en: V.dice(0, 'en') - 2,
    porque0: V.nota(1) - 2,
    porque: V.dice(1, 'Porque') - 2,
    sin: V.dice(1, 'sin') - 2,
    resenas: V.dice(1, 'reseñas'),
    google: V.dice(1, 'Google'),
    cliente: V.nota(2) - 2,
    riquisimo: V.dice(2, 'mejor'), // "el mejor corte de su vida"
    te: V.dice(2, 'te') - 2,
    pero: V.dice(2, 'Pero') - 2,
    olvida: V.dice(2, 'olvida'),
    elque: V.nota(3) - 2,
    es: V.dice(3, 'es') - 2,
    enojado: V.dice(3, 'enojado'),
    estrella: V.nota(4) - 2,
    estrella2: V.dice(4, 'estrella'),
    lee: V.dice(4, 'La') - 2,
    con: V.nota(5) - 2,
    apoya: V.dice(5, 'apoya') - 2,
    ya: V.dice(5, 'ya') - 2,
    cinco: V.dice(5, 'Cinco') - 2,
    antes: V.dice(5, 'antes') - 2,
    asi: V.nota(6) - 2,
    tambien: V.dice(6, 'también') - 2,
    mesa: V.dice(6, 'Corte') - 2, // "corte por corte"
    todos: V.dice(6, 'todos'),
    tapan: V.dice(6, 'Las') - 2,
    y: V.dice(6, 'Entonces') - 2,
    busca: V.dice(6, 'busca') - 2,
    encuentra: V.dice(6, 'encuentra'),
    yo: V.nota(7) - 2,
    no: V.dice(7, 'no'),
    pero2: V.dice(7, 'Pero') - 2,
    las: V.dice(7, 'las') - 2,
    comenta: V.nota(8) - 2,
  };
  const FIN = V.duracion;
  const toca = T.apoya + Math.round((T.ya - T.apoya) * 0.62); // el celu llega a la tarjeta

  // ---------- los planos: cada uno, su escenario y su cámara ----------
  const PLANOS: Plano[] = [
    {id: 'A', desde: 0, hasta: T.tendria, set: 'salon', cam: (u) => ({p: mix(mas(C, [0.62, 0.02, 0.02]), mas(C, [0.53, 0.012, 0.0]), sale(u)), t: mas(C, [0, 0.03, 0]), fov: 30, roll: (1 - sale(u)) * -0.05})},
    {id: 'B', desde: T.tendria, hasta: T.en, set: 'salon', cam: (u) => ({p: mix([0.37, 1.4, 4.1], [0.37, 1.4, 4.0], u), t: [-1.08, 1.2, 1.7], fov: 34})},
    {id: 'C', desde: T.en, hasta: T.porque0, set: 'salon', cam: (u) => ({p: mix([0, 3.7, 7.5], [0, 3.5, 7.1], u), t: [0, 1.0, -2.4], fov: 54})},
    {id: 'D', desde: T.porque0, hasta: T.porque, set: 'salon', cam: (u) => ({p: mix([0, 3.5, 7.1], [0, 3.4, 6.9], u), t: [0, 1.0, -2.4], fov: 54 - sale(Math.min(1, u * 2.5)) * 7})},
    {id: 'E', desde: T.porque, hasta: T.sin, set: 'calle', cam: (u) => ({p: mix([0.6, 1.6, 12.6], [0.3, 1.6, 11.8], u), t: [0, 1.15, 0], fov: 36})},
    {id: 'F', desde: T.sin, hasta: T.cliente, set: 'calle', cam: (u) => ({p: mix([0.3, 1.3, 4.9], [0.15, 1.3, 4.6], u), t: [-0.5, 1.5, 1.4], fov: 31})},
    {id: 'G', desde: T.cliente, hasta: T.te, set: 'salon', cam: (u) => ({p: mix([1.02, 1.4, 4.5], [0.92, 1.38, 4.3], u), t: [-0.73, 0.95, 1.45], fov: 34})},
    {id: 'H', desde: T.te, hasta: T.pero, set: 'salon', cam: (u) => ({p: mix([0.17, 1.45, 5.0], [0.12, 1.42, 4.8], u), t: [-0.78, 1.0, 1.3], fov: 34})},
    {id: 'I', desde: T.pero, hasta: T.elque, set: 'calle', cam: (u) => ({p: mix([1.2, 1.3, 7.6], [1.6, 1.3, 7.2], u), t: [0.3 + u * 0.5, 1.25, 0.9], fov: 32})},
    {id: 'J1', desde: T.elque, hasta: T.es, set: 'calle', cam: (u) => ({p: mix([-1.7, 1.2, 6.8], [-1.5, 1.2, 6.4], u), t: [-0.15, 1.25, 0.9], fov: 32})},
    {id: 'J2', desde: T.es, hasta: T.estrella, set: 'calle', cam: (u, f) => ({p: mix([0.1, 1.4, 5.3], [0.0, 1.4, 5.0], u), t: [-0.3 + (f >= T.enojado && f < T.enojado + 8 ? Math.sin(f * 2.2) * 0.02 : 0), 1.38, 1.5], fov: 27})},
    {id: 'X1', desde: T.estrella, hasta: T.lee, set: 'calle', cam: (u) => ({p: mix([-1.5, 1.35, 4.9], [-1.35, 1.35, 4.7], u), t: [-0.5, 1.5, 1.45], fov: 31})},
    {id: 'X2', desde: T.lee, hasta: T.con, set: 'calle', cam: (u) => ({p: mix([-2.2, 1.5, 9.6], [-1.8, 1.5, 9.2], u), t: [2.2, 1.3, 0.6], fov: 36})},
    {id: 'K', desde: T.con, hasta: T.apoya, set: 'salon', cam: (u) => ({p: mix(mas(C, [0.5, 0.05, 0.3]), mas(C, [0.43, 0.04, 0.25]), sale(u)), t: mas(C, [0, -0.05, 0]), fov: 30})},
    {id: 'L', desde: T.apoya, hasta: T.ya, set: 'salon', cam: (u) => ({p: mix(mas(C, [0.56, 0.0, 0.46]), mas(C, [0.5, 0.0, 0.4]), u), t: mas(C, [0, -0.06, 0.03]), fov: 30})},
    {id: 'M', desde: T.ya, hasta: T.cinco, set: 'toma'},
    {id: 'N', desde: T.cinco, hasta: T.asi, set: 'salon', cam: (u) => ({p: mix([0.8, 1.5, 6.7], [0.7, 1.48, 6.5], u), t: [-0.75, 1.48, 2.15], fov: 34})},
    {id: 'O1a', desde: T.asi, hasta: T.tambien, set: 'salon', cam: (u) => ({p: mix([0.22, 1.4, 5.0], [0.17, 1.38, 4.85], u), t: [-1.38, 1.15, 2.2], fov: 32})},
    {id: 'O1b', desde: T.tambien, hasta: T.mesa, set: 'salon', cam: (u) => ({p: mix([0, 2.5, 6.9], [0, 2.4, 6.5], u), t: [0, 1.15, -2.0], fov: 54})},
    {id: 'O', desde: T.mesa, hasta: T.y, set: 'salon', cam: (u) => ({p: mix([0, 9.6, 2.6], [0, 9.2, 2.3], u), t: [0, 0, -1.3], fov: 38})},
    {id: 'Q1', desde: T.y, hasta: T.busca, set: 'calle', cam: (u) => ({p: mix([0.5, 1.35, 5.0], [0.4, 1.35, 4.8], u), t: [-0.5, 1.5, 1.45], fov: 31})},
    {id: 'P', desde: T.busca, hasta: T.pero2, set: 'calle', cam: (u) => ({p: mix([0.5, 1.6, 12.4], [0.15, 1.55, 10.2], sale(u)), t: [0, 1.2, 0], fov: 36})},
    {id: 'R', desde: T.pero2, hasta: T.las, set: 'toma'},
    {id: 'S', desde: T.las, hasta: T.comenta, set: 'toma'},
    {id: 'T', desde: T.comenta, hasta: FIN + 30, set: 'fin', cam: () => ({p: [0, 0, 0.66], t: [0, -0.022, 0], fov: 30})},
  ];
  const plano = (f: number) => PLANOS.find((p) => f >= p.desde && f < p.hasta) ?? PLANOS[PLANOS.length - 1];
  const camara = (f: number): Cam | null => {
    const p = plano(f);
    return p.cam ? p.cam((f - p.desde) / Math.max(1, p.hasta - p.desde), f) : null;
  };
  // de un punto de la escena a la pantalla
  const lente = new THREE.PerspectiveCamera(30, 1080 / 1920, 0.05, 200);
  const proy = (f: number, p: V3): [number, number] => {
    const c = camara(f);
    if (!c) return [-999, -999];
    lente.position.set(...c.p);
    lente.fov = c.fov;
    lente.updateProjectionMatrix();
    lente.lookAt(...c.t);
    lente.updateMatrixWorld();
    const v = new THREE.Vector3(...p).project(lente);
    return [(v.x * 0.5 + 0.5) * 1080, (1 - (v.y * 0.5 + 0.5)) * 1920];
  };

  // ---------- la gente de la calle, plano por plano ----------
  type Actor = {look: Look; pos: V3; giro: number; pose: Pose};
  const camina = (de: [number, number], a: [number, number], u: number, f: number, ritmo = 0.45): {pos: V3; giro: number; paso?: number} => {
    const v = Math.min(1, Math.max(0, u));
    const x = de[0] + (a[0] - de[0]) * v;
    const z = de[1] + (a[1] - de[1]) * v;
    return {pos: [x, VEREDA, z], giro: Math.atan2(a[0] - de[0], a[1] - de[1]), paso: v > 0 && v < 1 ? f * ritmo : undefined};
  };
  const LLEGAN: {look: Look; de: [number, number]; a: [number, number]; sale: number}[] = [
    {look: LOOKS[4], de: [-0.78, 1.5], a: [-0.1, 0.5], sale: 0},
    {look: LOOKS[5], de: [-0.28, 1.55], a: [0.35, 0.75], sale: 0.02},
    {look: LOOKS[7], de: [-2.6, 1.3], a: [-0.75, 1.0], sale: 0.05},
    {look: LOOKS[8], de: [2.7, 1.5], a: [0.55, 0.95], sale: 0.06},
    {look: LOOKS[10], de: [-2.9, 1.9], a: [-1.3, 1.5], sale: 0.14},
    {look: LOOKS[12], de: [3.0, 1.1], a: [1.15, 1.25], sale: 0.2},
    {look: LOOKS[11], de: [3.4, 1.8], a: [1.8, 1.65], sale: 0.36},
  ];
  const calle = (f: number): Actor[] => {
    const p = plano(f);
    const u = (f - p.desde) / (p.hasta - p.desde);
    if (p.id === 'E' || p.id === 'F') {
      // la pareja que elige dónde comer mirando el celu; en "Google", van a la puerta
      const va = tramo(f, T.google + 6, T.google + 30);
      const a = camina([-0.78, 1.5], [-0.2, 0.5], va, f);
      const b = camina([-0.28, 1.55], [0.2, 0.75], va, f);
      const pasa = camina([2.6, 0.7], [-0.4, 0.7], p.id === 'E' ? u * 0.7 : 0.7 + u * 0.3, f);
      return [
        {look: LOOKS[4], pos: a.pos, giro: va > 0 ? a.giro : 0.75, pose: va > 0 ? {paso: a.paso, feliz: 0.7} : {celu: 'D', pantalla: '#DCE8FF', brazoD: [1.25, -0.1], cabeza: [0.32, 0], feliz: 0.5, salto: f >= T.google ? Math.abs(Math.sin((f - T.google) * 0.5)) * 0.03 : 0}},
        {look: LOOKS[5], pos: b.pos, giro: va > 0 ? b.giro : -0.65, pose: va > 0 ? {paso: b.paso, feliz: 0.7} : {cabeza: [0.3, 0.35], brazoD: f >= T.resenas ? [1.5, 0.1] : undefined, feliz: 0.5}},
        ...(p.id === 'E' ? [{look: LOOKS[9], pos: pasa.pos, giro: pasa.giro, pose: {paso: pasa.paso}}] : []),
      ];
    }
    if (p.id === 'X1' || p.id === 'Q1') {
      // la pareja con el celu: lee la estrella y se preocupa (X1), o ve todas buenas y festeja (Q1)
      const mal = p.id === 'X1' && f >= T.estrella2 + 4;
      const bien = p.id === 'Q1';
      const niega = mal ? Math.sin(f * 0.55) * 0.22 : 0;
      return [
        {look: LOOKS[4], pos: [-0.78, VEREDA, 1.5], giro: 0.75, pose: {celu: 'D', pantalla: mal ? '#FFD9D4' : '#DCE8FF', brazoD: [1.25, -0.1], cabeza: [0.32, niega], feliz: bien ? 1 : mal ? 0 : 0.4, mueca: mal, salto: bien ? Math.abs(Math.sin(f * 0.45)) * 0.03 : 0}},
        {look: LOOKS[5], pos: [-0.28, VEREDA, 1.55], giro: -0.65, pose: {cabeza: [0.3, 0.35 - niega], feliz: bien ? 1 : mal ? 0 : 0.4, mueca: mal, brazoD: bien ? [2.6, 0.3] : undefined}},
      ];
    }
    if (p.id === 'X2') {
      // se van al de al lado
      const a = camina([-0.78, 1.5], [2.3, 1.05], u * 1.02, f, 0.6);
      const b = camina([-0.28, 1.55], [2.85, 1.3], u * 1.02, f, 0.6);
      return [
        {look: LOOKS[4], pos: a.pos, giro: a.giro, pose: {paso: a.paso}},
        {look: LOOKS[5], pos: b.pos, giro: b.giro, pose: {paso: b.paso, brazoD: [1.5, 0.2]}},
      ];
    }
    if (p.id === 'I') {
      // el cliente contento sale por la puerta... y se olvida
      const a = u < 0.5 ? camina([0, 0.2], [0.25, 1.35], u / 0.5, f) : camina([0.25, 1.35], [1.15, 1.55], (u - 0.5) / 0.5, f, 0.4);
      return [{look: LOOKS[0], pos: a.pos, giro: a.giro, pose: {paso: a.paso, feliz: f < T.olvida ? 0.9 : 0.2, cabeza: f >= T.olvida ? [-0.15, 0] : [0, 0]}}];
    }
    if (p.id === 'J1') {
      const a = camina([0, 0.2], [-0.3, 1.5], u * 1.05, f, 0.62);
      return [{look: ENOJADO, pos: a.pos, giro: a.giro, pose: {paso: a.paso, enojo: 1, brazoD: [-0.35, 0.12], brazoI: [-0.35, 0.12], cabeza: [0.12, 0]}}];
    }
    if (p.id === 'J2') {
      const tic = Math.sin(f * 1.4) * 0.07;
      return [{look: ENOJADO, pos: [-0.3 + Math.sin(f * 1.9) * 0.004, VEREDA, 1.5], giro: 0.12, pose: {enojo: 1, celu: 'D', pantalla: '#FFE3E0', brazoD: [1.3, -0.12], brazoI: [1.22 + tic, -0.3], cabeza: [0.3, 0]}}];
    }
    if (p.id === 'P') {
      const quieto = f >= T.no; // "yo no tengo un restaurante": se quedan duros
      return LLEGAN.map((g, k) => {
        const v = tramo(u, g.sale, g.sale + 0.42);
        const a = camina(g.de, g.a, v, f, 0.5);
        const llego = v >= 1;
        return {look: g.look, pos: a.pos, giro: llego ? Math.atan2(-g.a[0], -g.a[1]) : a.giro, pose: llego || quieto ? {celu: k % 2 ? 'D' : undefined, brazoD: k % 2 ? [1.2, -0.1] : undefined, cabeza: quieto ? [-0.25, 0] : [0, 0], feliz: quieto ? 0 : 0.7} : {paso: a.paso, celu: 'D', pantalla: '#DCE8FF', brazoD: [1.2, -0.1], cabeza: [0.25, 0], feliz: 0.6}};
      });
    }
    return [];
  };

  // ---------- la escena 3D ----------
  const Camara: React.FC<{c: Cam}> = ({c}) => {
    const camera = useThree((st) => st.camera) as THREE.PerspectiveCamera;
    camera.position.set(...c.p);
    camera.fov = c.fov;
    camera.near = 0.05;
    camera.far = 120;
    camera.updateProjectionMatrix();
    camera.lookAt(...c.t);
    if (c.roll) camera.rotateZ(c.roll);
    camera.updateMatrixWorld();
    return null;
  };
  const FONDO: {[k in Set]: [string, number]} = {salon: ['#0d1117', 0.028], calle: ['#0A0F22', 0.008], fin: ['#0E0E0C', 0], toma: ['#000000', 0]};
  const Ambiente: React.FC<{set: Set}> = ({set}) => {
    const scene = useThree((st) => st.scene);
    const gl = useThree((st) => st.gl);
    useMemo(() => {
      const pm = new THREE.PMREMGenerator(gl);
      scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environmentIntensity = 0.22;
      gl.toneMappingExposure = 1.12;
    }, [gl, scene]);
    const [c, d] = FONDO[set];
    scene.background = new THREE.Color(c);
    scene.fog = d ? new THREE.FogExp2(c, d) : null;
    return null;
  };

  const Mundo: React.FC = () => {
    const frame = useCurrentFrame();
    const p = plano(frame);
    const c = camara(frame);
    if (!c) return null;
    const u = (frame - p.desde) / (p.hasta - p.desde);
    const sombra = {castShadow: true, 'shadow-mapSize': [4096, 4096] as [number, number], 'shadow-bias': -0.0004, 'shadow-normalBias': 0.02, 'shadow-radius': 5};
    if (p.set === 'salon') {
      // la tarjeta del protagonista: pegada al lado de su espejo, o volando a cámara en "tendría esto"
      let tPos: V3 = C;
      let tRot: V3 = [0, Math.PI / 2, 0];
      let brilloT = 0;
      let dB: THREE.Vector3 | null = null;
      if (p.id === 'B') {
        const v = sale(Math.min(1, 0.3 + u * 1.2));
        dB = new THREE.Vector3(c.t[0] - c.p[0], c.t[1] - c.p[1], c.t[2] - c.p[2]).normalize();
        const fin: V3 = [c.p[0] + dB.x * 0.52, c.p[1] + dB.y * 0.52 - 0.035, c.p[2] + dB.z * 0.52];
        tPos = mix(C, fin, v);
        tRot = [0, Math.PI / 2 + (Math.atan2(-dB.x, -dB.z) - Math.PI / 2) * v + Math.sin(frame * 0.2) * 0.06 * v, (1 - v) * 0.2];
        brilloT = v;
      }
      // el protagonista en su sillón (o parado al lado de la tarjeta) y su barbero
      const corta: Pose = {feliz: 0.5, brazoD: [2.0 + Math.sin(frame * 0.45) * 0.2, -0.25], brazoI: [1.45 + Math.sin(frame * 0.3) * 0.1, 0.2], cabeza: [0.28, 0]};
      let cliente: Pose = {sentado: true, capa: '#F4F1EA', feliz: 0.5, cabeza: [0.05, Math.sin(frame * 0.05) * 0.1]};
      let cliPos: V3 = [S0[0], -0.07, S0[2]];
      let cliGiro = GS;
      let cliEsc = 1;
      let barbero: {pos: V3; giro: number; pose: Pose} = {pos: [S0[0] + 0.087, 0, S0[2] - 0.6], giro: -0.14, pose: corta};
      if (p.id === 'G') {
        // "el mejor corte de su vida": el barbero le saca la capa y los dos festejan
        const listo = frame >= T.riquisimo;
        const b = Math.abs(Math.sin((frame - p.desde) * 0.32));
        cliente = listo ? {sentado: true, feliz: 1, salto: b * 0.03, brazoD: [2.95, 0.45], brazoI: [2.95, 0.45], cabeza: [-0.12, -0.3]} : {sentado: true, capa: '#F4F1EA', feliz: 0.8, cabeza: [-0.05, -0.3]};
        if (listo) barbero.pose = {feliz: 1, brazoD: [2.7, 0.4], brazoI: [0.2, 0.1], cabeza: [0.1, -0.2]};
      }
      if (p.id === 'H') {
        cliente = {sentado: true, feliz: 0.9, brazoD: [1.55 + Math.sin(frame * 0.5) * 0.12, 0.2], brazoI: [0.55, 0.05], cabeza: [-0.1, 0.3 + Math.sin(frame * 0.25) * 0.08]};
        barbero.pose = {feliz: 0.8, brazoD: [frame >= V.dice(2, 'deja') ? 2.4 : 0.2, 0.3], brazoI: [0.2, 0.1], cabeza: [0.2, -0.2]};
      }
      if (p.id === 'N') {
        // ya la dejó: parado al lado de su espejo con el celu, y el barbero festeja con él
        const publ = frame >= T.cinco + 26;
        cliPos = [-1.08, 0, 2.35];
        cliGiro = 0.6;
        cliEsc = ESC;
        cliente = {feliz: 1, celu: 'D', pantalla: '#FFFFFF', brazoD: [1.05, 0.1], brazoI: publ ? [2.8, 0.35] : [0.1, 0.05], cabeza: [publ ? -0.08 : 0.28, 0], salto: publ ? Math.abs(Math.sin((frame - T.cinco) * 0.3)) * 0.02 : 0};
        barbero = {pos: [-0.43, 0, 1.95], giro: 0.2, pose: {feliz: 1, brazoD: publ ? [2.8, 0.35] : [0.1, 0.05], brazoI: [0.1, 0.05], cabeza: [0.1, -0.35]}};
      }
      if (p.id === 'O1a') {
        // el contento ahora sí la deja: apoya el celu en la tarjeta antes de irse
        const ya = frame >= T.asi + 14;
        cliPos = [-1.3, 0, 2.2];
        cliGiro = -Math.PI / 2 + 0.2;
        cliEsc = ESC;
        cliente = {feliz: 1, celu: 'D', pantalla: '#FFFFFF', brazoD: [1.95, 0], brazoI: ya ? [2.9, 0.4] : [0.1, 0.05], cabeza: [ya ? -0.1 : 0.1, ya ? 1.0 : 0.15]};
        barbero.pose = {feliz: 0.9, brazoD: ya ? [2.7, 0.4] : [0.2, 0.1], brazoI: [0.2, 0.1], cabeza: [0, -0.6]};
      }
      // el celu que sube a la tarjeta (L)
      const baja = p.id === 'L' ? sale(tramo(frame, p.desde, toca)) : 0;
      const A = p.id === 'A';
      return (
        <>
          <Ambiente set="salon" />
          <Camara c={c} />
          <hemisphereLight args={['#FFF3E2', '#20242c', A ? 0.45 : 0.6]} />
          <directionalLight position={[2.5, 7, 6]} intensity={A ? 0.6 : 1.15} color="#FFF1DE" {...sombra} shadow-camera-left={-7} shadow-camera-right={7} shadow-camera-top={8} shadow-camera-bottom={-8} shadow-camera-near={1} shadow-camera-far={30} />
          <Barberia frame={frame} looks={LOOKS} />
          {ESTACIONES.map((_, k) => (
            <Estacion key={k} k={k} frame={frame} tarjeta={k !== 0} gente={k !== 0} luz={k === 0 && A ? 0.6 : 1} looks={LOOKS} barberos={BARBEROS} />
          ))}
          <Tarjeta pos={tPos} rot={tRot} mate={A} />
          {brilloT > 0 && dB ? <Brillo pos={[tPos[0] + dB.x * 0.08, tPos[1], tPos[2] + dB.z * 0.08]} tam={0.55} color="#FFC46B" fuerza={0.7 * brilloT} /> : null}
          <Persona look={LOOKS[0]} pos={cliPos} giro={cliGiro} pose={cliente} escala={cliEsc} />
          <Persona look={BARBEROS[0]} pos={barbero.pos} giro={barbero.giro} pose={barbero.pose} escala={1.18} />
          {p.id === 'L' ? (
            <group position={mix(mas(C, [0.17, -0.16, 0.2]), mas(C, [0.022, -0.075, 0.012]), baja)}>
              <group quaternion={Q_PARED}>
                <group rotation={[0.3 * (1 - baja), 0, 0.5 * (1 - baja)]}>
                  <Celu pantalla={frame >= toca ? '#FFFFFF' : '#9DB8FF'} />
                  {frame < toca ? (
                    <mesh position={[0, 0.0054, 0]} rotation={[-Math.PI / 2, 0, Math.PI]}>
                      <planeGeometry args={[0.068, 0.146]} />
                      <meshBasicMaterial map={TX.celu} toneMapped={false} />
                    </mesh>
                  ) : null}
                </group>
              </group>
              {/* la mano y el antebrazo */}
              <mesh geometry={ESF} material={mat(LOOKS[0].piel, 0.55)} position={[0.018, -0.085, 0.0]} scale={[0.013, 0.024, 0.032]} castShadow />
              <mesh geometry={caps(0.009, 0.022)} material={mat(LOOKS[0].piel, 0.55)} position={[0.012, -0.06, 0.036]} rotation={[0, 0, 0.2]} />
              <mesh geometry={caps(0.016, 0.1)} material={mat(LOOKS[0].ropa)} position={[0.05, -0.16, 0.012]} rotation={[0, 0, 0.5]} castShadow />
            </group>
          ) : null}
        </>
      );
    }
    if (p.set === 'calle') {
      const apagado = frame >= T.no;
      const parpadea = p.id === 'E' && frame < p.desde + 9 ? ((frame - p.desde) % 4 < 2 ? 0 : 1) : 1;
      return (
        <>
          <Ambiente set="calle" />
          <Camara c={c} />
          <hemisphereLight args={['#7C8CD0', '#1a1a22', 0.85]} />
          <directionalLight position={[-4, 9, 7]} intensity={0.95} color="#B9C8FF" {...sombra} shadow-camera-left={-6} shadow-camera-right={6} shadow-camera-top={8} shadow-camera-bottom={-3} shadow-camera-near={1} shadow-camera-far={30} />
          <Calle frame={frame} neon={apagado ? 0 : parpadea} luz={apagado ? 0 : 1} tema={TEMA_BARBERIA} />
          {calle(frame).map((a, k) => (
            <Persona key={k} look={a.look} pos={a.pos} giro={a.giro} pose={a.pose} escala={GENTE} />
          ))}
        </>
      );
    }
    // el cierre: la tarjeta girando sola sobre negro y dorado
    const e = sp(frame, p.desde + 2, 13, 130);
    return (
      <>
        <Ambiente set="fin" />
        <Camara c={c} />
        <hemisphereLight args={['#FFFFFF', '#5a4630', 1.5]} />
        <directionalLight position={[3.5, 3.5, 2.2]} intensity={1.1} color="#FFF1DC" />
        <directionalLight position={[-3.5, 1.5, 1.5]} intensity={0.5} color="#FFC46B" />
        <Brillo pos={[0, 0, -0.25]} tam={1.0} color="#DDA850" fuerza={0.55 * e} />
        <Tarjeta pos={[0, Math.sin(frame * 0.07) * 0.004, 0]} rot={[-0.05, Math.sin((frame - p.desde) * 0.05) * 0.32 + (1 - e) * 2.4, 0]} escala={e} />
      </>
    );
  };

  const Escena: React.FC = () => {
    const {width, height} = useVideoConfig();
    const [listo, setListo] = useState(false);
    const [espera] = useState(() => delayRender('sa2: texturas'));
    useEffect(() => {
      prepararB().then(() => {
        setListo(true);
        continueRender(espera);
      });
    }, [espera]);
    if (!listo) return null;
    return (
      <ThreeCanvas width={width} height={height} shadows="soft" camera={{fov: 30, near: 0.05, far: 120, position: [0, 2, 6]}} gl={{antialias: true}}>
        <Mundo />
      </ThreeCanvas>
    );
  };

  // ---------- lo 2D ----------
  const mesaEn = (f: number, k: number) => proy(f, plano(f).id === 'O' ? [sillaDe(k)[0], 1.2, sillaDe(k)[2]] : tarjetaDe(k));
  const ORDEN = [0, 1, 2, 3, 4, 5, 6];
  const GOLPES_C = ORDEN.map((k) => T.en + 2 + k * 3);
  // "mesa por mesa, todos los días": de cada mesa sube una reseña, y vuelve a subir
  const GOLPES_O = [0, 1, 2, 3, 4, 5, 6, 2, 5, 0, 3, 6, 1, 4].map((k, n): [number, number] => [k, T.mesa + 3 + Math.round(n * ((T.tapan - T.mesa - 10) / 14))]);
  const GOLPES_B = [0, 1, 2, 3, 4, 5, 6].map((k): [number, number] => [k, T.tambien + 2 + k * 4]);
  const CAEN = [0, 1, 2, 3, 4, 5].map((k) => T.tapan + 7 + Math.round(k * ((T.y - T.tapan - 16) / 6)));
  const PALABRAS = V.subtitulos([0, 8]).filter((w) => w.startMs >= (T.porque / 30) * 1000 - 40);
  const CLAVES = ['corte', 'vida', 'espejo', 'puerta', 'pelo', 'nadie', 'reseñas', 'Google', 'riquísimo', 'deja', 'olvida', 'nunca', 'enojado', 'esto', 'celular', 'reseña', 'Cinco', 'segundos', 'cuenta', 'mesa', 'días', 'encuentra', 'mí', 'no', 'tarjetas', 'fabrico', 'yo', 'estrella', 'primero', 'lado', 'contentos', 'buenas', 'mala', 'próximo'];
  const SONIDOS: [number, string, number][] = [
    [0, 'whoosh', 0.1],
    [T.tendria, 'whip', 0.12],
    [T.esto, 'fahhh', 0.045],
    [T.en, 'woosh-grave', 0.14],
    ...GOLPES_C.map((g): [number, string, number] => [g, 'pop', 0.07]),
    [T.porque0, 'punch', 0.09],
    [T.porque, 'whoosh', 0.13],
    [T.sin, 'shutter-modern', 0.08],
    [T.resenas, 'tic', 0.09],
    [T.google, 'mouse-click', 0.12],
    [T.cliente, 'whip', 0.12],
    [T.riquisimo, 'pop', 0.1],
    [T.te, 'shutter-modern', 0.08],
    [T.pero, 'woosh-grave', 0.14],
    [T.olvida, 'tun', 0.12],
    [T.elque, 'whoosh', 0.13],
    [T.es, 'whip', 0.11],
    [T.enojado, 'vine-boom', 0.12],
    [T.estrella, 'shutter-modern', 0.08],
    [T.estrella2, 'tun', 0.11],
    [T.lee, 'whoosh', 0.12],
    [T.con, 'woosh-grave', 0.13],
    [T.apoya, 'whoosh', 0.12],
    [toca, 'pop', 0.14],
    [T.ya, 'shutter-modern', 0.08],
    [T.ya + 18, 'ding', 0.1],
    [T.cinco, 'whip', 0.12],
    ...[0, 1, 2, 3, 4].map((k): [number, string, number] => [T.cinco + 6 + k * 4, 'tic', 0.09]),
    [T.cinco + 26, 'ding', 0.11],
    [T.asi, 'whoosh', 0.12],
    [T.asi + 14, 'ding', 0.1],
    [T.tambien, 'whip', 0.1],
    ...GOLPES_B.map(([, g]): [number, string, number] => [g, 'pop', 0.06]),
    [T.mesa, 'woosh-grave', 0.14],
    ...GOLPES_O.map(([, g]): [number, string, number] => [g, 'pop', 0.06]),
    [T.tapan, 'shutter-modern', 0.08],
    ...CAEN.map((g): [number, string, number] => [g + 3, 'pop', 0.09]),
    [T.y, 'whoosh', 0.13],
    [T.busca, 'whip', 0.1],
    [T.encuentra, 'ding', 0.11],
    [T.no, 'record-scratch', 0.09],
    [T.pero2, 'whip', 0.12],
    [T.las, 'shutter-modern', 0.08],
    [T.comenta, 'woosh-grave', 0.14],
    [V.dice(8, 'NFC'), 'pop', 0.12],
  ];

  const Componente: React.FC = () => {
    cargarFuente();
    const frame = useCurrentFrame();
    const p = plano(frame);
    const gris = p.id === 'P' ? tramo(frame, T.no, T.no + 5) : 0;
    const tomiCabeza = (f: number): V3 => {
      const a = calle(f)[0];
      return a ? [a.pos[0], a.pos[1] + 1.52 * GENTE, a.pos[2]] : [0, 0, 0];
    };
    return (
      <AbsoluteFill style={{backgroundColor: '#0E0E0C'}}>
        <AbsoluteFill style={{filter: gris ? `grayscale(${gris}) brightness(${1 - gris * 0.3})` : undefined}}>
          <Escena />
        </AbsoluteFill>
        {p.set === 'fin' ? <AbsoluteFill style={{background: 'radial-gradient(ellipse 60% 34% at 50% 50%, rgba(221,168,80,.20), transparent 70%)'}} /> : null}
        {/* las tomas reales: la reseña que se abre, y el escritorio lleno de tarjetas */}
        <Toma src="crudos/47-nfc.mp4" desde={T.ya} hasta={T.cinco} inicio={2.3} />
        <Toma src="crudos/45-mesa.mp4" desde={T.pero2} hasta={T.las} inicio={0} />
        <Toma src="crudos/42n-cuatro.mp4" desde={T.las} hasta={T.comenta} inicio={2.0} />
        <Velo fuerza={p.set === 'toma' ? 0.7 : 1} />

        {/* el gancho */}
        <Titulo desde={0} hasta={T.tendria} renglones={[['Si abriera una', 84, false, 0], ['barbería', 150, true, V.dice(0, 'barbería') - 2]]} />
        <Titulo desde={T.tendria} hasta={T.en} renglones={[['tendría', 96, false, T.tendria], ['esto', 170, true, T.esto - 2]]} />
        <Titulo desde={T.en} hasta={T.porque0} renglones={[['en cada', 96, false, T.en], ['espejo', 170, true, V.dice(0, 'espejo') - 2]]} />
        <Titulo desde={T.porque0} hasta={T.porque} renglones={[['¿Por qué?', 176, true, T.porque0]]} top={640} />
        {ORDEN.map((k, n) => (
          <Marcador key={k} desde={GOLPES_C[n]} hasta={T.porque0} p={mesaEn(frame, k)} tam={k < 2 ? 150 : k < 4 ? 124 : 100} />
        ))}

        {/* por qué: Google */}
        <Busqueda desde={T.sin - 2} hasta={T.cliente} resenas={T.resenas} toca={T.google} busca="barbería cerca" a="Barbería A" b="Barbería B" iconos={['💈', '✂️']} />

        {/* el contento que promete y se olvida */}
        <Globo desde={T.riquisimo} hasta={T.te} p={proy(frame, CABEZA)} tam={58}>¡Quedó increíble! 🔥</Globo>
        <Globo desde={T.te + 4} hasta={T.pero} p={proy(frame, CABEZA)} tam={48}>Después te dejo la reseña ⭐</Globo>
        {p.id === 'I' ? (
          <Globo desde={T.pero + 3} hasta={T.olvida + 3} p={proy(frame, tomiCabeza(frame))} tam={40} margen={220}>
            <Estrellas llenas={Math.max(0, Math.min(5, 5 - Math.floor((frame - (T.olvida - 9)) / 2)))} tam={56} />
          </Globo>
        ) : null}
        {p.id === 'I' && frame >= T.olvida + 2 ? <Globo desde={T.olvida + 2} hasta={T.elque} p={proy(frame, tomiCabeza(frame))} tam={120} margen={140}>💤</Globo> : null}
        {(p.id === 'J1' || p.id === 'J2') && calle(frame)[0] ? <Enojo p={proy(frame, [calle(frame)[0].pos[0] + 0.2, calle(frame)[0].pos[1] + 1.72 * GENTE, calle(frame)[0].pos[2]])} tam={p.id === 'J2' ? 150 : 96} /> : null}

        {/* el enojado */}
        <ResenaMala desde={T.enojado - 1} hasta={T.estrella} texto={MALA} />
        {/* y esa estrella es lo primero que ve el próximo */}
        <FichaResenas desde={T.estrella + 3} hasta={T.lee} mala golpe={T.estrella2} nombre="Mi barbería" icono="💈" textoMala={MALA} />

        {/* con esto en la mesa */}
        <Anillos desde={T.con + 3} hasta={T.apoya} p={proy(frame, C)} tam={520} />
        <Anillos desde={toca} hasta={T.ya} p={proy(frame, mas(C, [0, 0.03, 0.06]))} tam={760} cada={9} color="#FFFFFF" />
        <ResenaBuena desde={T.cinco} hasta={T.asi} estrellas={T.cinco + 6} publica={T.cinco + 26} />

        {/* los contentos también la dejan */}
        <Anillos desde={T.asi + 6} hasta={T.tambien} p={proy(frame, C)} tam={300} cada={10} />
        <Globo desde={T.asi + 14} hasta={T.tambien} p={proy(frame, [-1.3, 1.6, 2.2])} tam={40}>
          <Estrellas llenas={Math.max(0, Math.min(5, Math.floor((frame - T.asi - 14) / 2)))} tam={64} />
        </Globo>
        {p.id === 'O1b' ? GOLPES_B.map(([k, g], n) => <Sube key={n} desde={g} p={mesaEn(frame, k)} alto={230} />) : null}

        {/* mesa por mesa, todos los días */}
        {p.id === 'O' ? GOLPES_O.map(([k, g], n) => <Sube key={n} desde={g} p={mesaEn(frame, k)} />) : null}
        <Contador desde={T.mesa + 2} hasta={T.tapan} golpes={GOLPES_O.map(([, g]) => g)} dias={T.todos - 2} />
        <Tapan desde={T.tapan} hasta={T.y} buenas={BUENAS} textoMala={MALA} />
        <FichaResenas desde={T.y + 3} hasta={T.busca} nombre="Mi barbería" icono="💈" buenas={BUENAS} />

        {/* me encuentra a mí */}
        <Pin desde={T.encuentra - 2} hasta={T.no} p={proy(frame, [0, 2.45, 0.6])} />

        <Subtitulos
          palabras={PALABRAS}
          doradas={CLAVES}
          y={1420}
          alturas={[
            {desde: s(T.porque), hasta: s(T.cliente), y: 1560},
            {desde: s(T.ya), hasta: s(T.cinco), y: 560},
            {desde: s(T.pero), hasta: s(T.con), y: 1560},
            {desde: s(T.mesa), hasta: s(T.tapan), y: 1500},
            {desde: s(T.tapan), hasta: s(T.y), y: 1560},
            {desde: s(T.y), hasta: s(T.pero2), y: 1560},
            {desde: s(T.las), hasta: s(T.comenta), y: 1600},
          ]}
        />
        <Cierre comenta={T.comenta + 2} clave={V.dice(8, 'NFC')} sigue={V.dice(8, 'y')} palabra="NFC" abajo="y te cuento todo" />
        <Voz src="sa2/colo/voz.wav" inicio={V.inicio} />
        <Sonidos lista={SONIDOS} />
      </AbsoluteFill>
    );
  };
  return {Componente, duracion: FIN / 30};
};

const reel = crear(datosReel as Datos, 'reel');
export const SA2Reel = reel.Componente;
export const DURACION_SA2_REEL = reel.duracion;
