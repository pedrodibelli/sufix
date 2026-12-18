// La escena 3D de "Dos plomeros 3D" (7/11/2026): la ciudad de "Dos restaurantes", las dos casas (la del cliente donde
// trabaja Ramos y la de la señora del caño roto, en los lugares de los locales), las dos camionetas con su llave
// gigante, los plomeros, la gente, los autos, la luz y la cámara. Lo que cambia por frame viene de `estado` (index.tsx).
import React, {useEffect, useMemo, useState} from 'react';
import {continueRender, delayRender, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {CORDON, GRIS, R1, R2, armarCiudad} from '../dosresto/mundo';
import {Autos, Caminantes} from '../dosresto/restos';
import {posicion, type Pose} from '../dosresto/camara';
import {prepararPlaca, type Adentro} from '../helad3d/heladerias';
import {CASA_CLIENTE, CASA_SENORA, Camioneta, CocinaSenora, EdificioMedio, PLOMERIA_YA, PlomeroPersona, RAMOS, Z_CAMIONETA, crearCasa, crearCocinaCliente, esElEdificio, type Plomero} from './objetos';

let ciudad: THREE.Group | null = null;
const CasaSenora = crearCasa(CocinaSenora);

const Camara: React.FC<{pose: (f: number) => Pose}> = ({pose}) => {
  const frame = useCurrentFrame();
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const p = pose(frame);
  camera.position.set(...posicion(p));
  camera.fov = p.fov;
  camera.near = Math.max(0.2, p.d * 0.05);
  camera.far = p.d * 6 + 400;
  camera.updateProjectionMatrix();
  camera.lookAt(...p.t);
  return null;
};

const Sol: React.FC<{pose: (f: number) => Pose}> = ({pose}) => {
  const frame = useCurrentFrame();
  const p = pose(frame);
  const luz = useMemo(() => {
    const l = new THREE.DirectionalLight('#FFF7EA', 2.3);
    l.castShadow = true;
    l.shadow.mapSize.set(4096, 4096);
    l.shadow.bias = -0.0003;
    l.shadow.normalBias = 0.02;
    return l;
  }, []);
  const lado = Math.min(260, Math.max(12, p.d * 0.62));
  luz.position.set(p.t[0] - 70, 110, p.t[2] + 55);
  luz.target.position.set(p.t[0], 0, p.t[2]);
  luz.target.updateMatrixWorld();
  const c = luz.shadow.camera;
  c.left = -lado;
  c.right = lado;
  c.top = lado;
  c.bottom = -lado;
  c.near = 10;
  c.far = 400;
  c.updateProjectionMatrix();
  return (
    <>
      <primitive object={luz} />
      <primitive object={luz.target} />
    </>
  );
};

export type Casa = {luz: number; corte: number; adentro: Adentro};
export type EstadoServicio = {
  gris: {ciudad: number; r1: number; r2: number};
  casa1: Casa; // la del cliente de Ramos
  casa2: Casa; // la de la esquina derecha (cerrada)
  depto: {abre: number; agua: number; charco: number; apagon?: number}; // el departamento de la señora, en el cuarto piso del edificio del medio
  van1: {x: number; icono: number};
  van2: {x: number; icono: number; rueda: number};
  ramosAfuera: {x: number; z: number; rumbo: number} | null; // Ramos en la vereda, junto a su camioneta
  ya: {x: number; z: number; rumbo: number; brazo: number} | null; // el de Plomería Ya, junto a la suya
};

// uno: el bueno (Ramos), dos: el que aparece primero en Google (los plomeros o los electricistas)
export const crearEscenaOficio = (uno: Plomero, dos: Plomero) => {
const CasaCliente = crearCasa(crearCocinaCliente(uno));
const Escena: React.FC<{pose: (f: number) => Pose; estado: (f: number) => EstadoServicio}> = ({pose, estado}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const [listo, setListo] = useState(false);
  const [espera] = useState(() => delayRender('escena 3D'));
  useEffect(() => {
    Promise.all([document.fonts.load('600 64px Poppins'), prepararPlaca()]).then(() => {
      setListo(true);
      continueRender(espera);
    });
  }, [espera]);
  if (!listo) return null;
  if (!ciudad) ciudad = armarCiudad(esElEdificio);
  const e = estado(frame);
  GRIS.ciudad.value = e.gris.ciudad;
  GRIS.r1.value = e.gris.r1;
  GRIS.r2.value = e.gris.r2;
  return (
    <ThreeCanvas width={width} height={height} shadows flat camera={{fov: 28, near: 1, far: 2000, position: [0, 200, 200]}} gl={{antialias: true}}>
      <color attach="background" args={['#ECEBE6']} />
      <hemisphereLight args={['#FFFFFF', '#CFC8BC', 1.55]} />
      <Sol pose={pose} />
      <Camara pose={pose} />
      <primitive object={ciudad} />
      <CasaCliente cx={R1.x} e={CASA_CLIENTE} grupo="r1" lado={-1} luz={e.casa1.luz} corte={e.casa1.corte} cono={0} adentro={e.casa1.adentro} />
      <CasaSenora cx={R2.x} e={CASA_SENORA} grupo="r2" lado={1} luz={e.casa2.luz} corte={e.casa2.corte} cono={0} adentro={e.casa2.adentro} />
      <Camioneta x={e.van1.x} z={Z_CAMIONETA} p={uno} grupo="r1" icono={e.van1.icono} />
      <Camioneta x={e.van2.x} z={Z_CAMIONETA} p={dos} grupo="r2" icono={e.van2.icono} rueda={e.van2.rueda} rumbo={-Math.PI / 2} />
      <EdificioMedio {...e.depto} />
      {e.ramosAfuera && <PlomeroPersona {...e.ramosAfuera} y={CORDON} p={uno} grupo="r1" />}
      {e.ya && <PlomeroPersona {...e.ya} y={CORDON} p={dos} grupo="r2" k={7} />}
      <Caminantes />
      <Autos />
    </ThreeCanvas>
  );
};
return Escena;
};
export const Escena3D = crearEscenaOficio(RAMOS, PLOMERIA_YA);
