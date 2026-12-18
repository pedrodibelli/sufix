// La escena 3D de "Dos heladerías 3D": la ciudad de "Dos restaurantes", las dos heladerías, la gente, los autos, el
// turista, la luz y la cámara. Lo que cambia por frame viene de `estado` (index.tsx).
import React, {useEffect, useMemo, useState} from 'react';
import {continueRender, delayRender, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {GRIS, R1, R2, armarCiudad} from '../dosresto/mundo';
import {Autos, Caminantes} from '../dosresto/restos';
import {posicion, type Pose} from '../dosresto/camara';
import {BRISAMAR, Cola, Heladeria, MONTELUNA, Turista, prepararPlaca, type Adentro} from './heladerias';

let ciudad: THREE.Group | null = null;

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

// el sol sigue a la cámara: la sombra siempre bien definida donde se mira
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

export type Local = {luz: number; corte: number; cono: number; adentro: Adentro; cola: number; colaCuantos?: number};
export type EstadoEscena = {
  gris: {ciudad: number; r1: number; r2: number};
  monteluna: Local;
  brisamar: Local;
  turista: {x: number; z: number; rumbo: number; paso: number; celu: number} | null;
};

export const Escena3D: React.FC<{pose: (f: number) => Pose; estado: (f: number) => EstadoEscena}> = ({pose, estado}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  // primero la letra de los carteles y la foto de la placa; recién ahí se arma la escena (si no, salen vacíos)
  const [listo, setListo] = useState(false);
  const [espera] = useState(() => delayRender('escena 3D'));
  useEffect(() => {
    Promise.all([document.fonts.load('600 64px Poppins'), document.fonts.load('700 38px Poppins'), prepararPlaca()]).then(() => {
      setListo(true);
      continueRender(espera);
    });
  }, [espera]);
  if (!listo) return null;
  if (!ciudad) ciudad = armarCiudad();
  const e = estado(frame);
  GRIS.ciudad.value = e.gris.ciudad;
  GRIS.r1.value = e.gris.r1;
  GRIS.r2.value = e.gris.r2;
  const m = e.monteluna, b = e.brisamar;
  return (
    <ThreeCanvas width={width} height={height} shadows flat camera={{fov: 28, near: 1, far: 2000, position: [0, 200, 200]}} gl={{antialias: true}}>
      <color attach="background" args={['#ECEBE6']} />
      <hemisphereLight args={['#FFFFFF', '#CFC8BC', 1.55]} />
      <Sol pose={pose} />
      <Camara pose={pose} />
      <primitive object={ciudad} />
      <Heladeria cx={R1.x} e={MONTELUNA} grupo="r1" lado={-1} luz={m.luz} corte={m.corte} cono={m.cono} adentro={m.adentro} />
      <Heladeria cx={R2.x} e={BRISAMAR} grupo="r2" lado={1} cola={-1} luz={b.luz} corte={b.corte} cono={b.cono} adentro={b.adentro} />
      {/* la cola de Brisamar sale hacia el medio de la cuadra: ahí se suma el turista */}
      <Cola cx={R2.x} lado={-1} aparece={b.cola} grupo="r2" cuantos={b.colaCuantos ?? 10} />
      <Cola cx={R1.x} lado={-1} aparece={m.cola} grupo="r1" cuantos={m.colaCuantos ?? 8} />
      {e.turista && <Turista {...e.turista} />}
      <Caminantes />
      <Autos />
    </ThreeCanvas>
  );
};
