// La escena 3D de "Dos restaurantes": la ciudad, los dos restaurantes, la gente, los autos, la luz y la cámara.
import React, {useEffect, useMemo, useState} from 'react';
import {continueRender, delayRender, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {GRIS, R1, R2, armarCiudad} from './mundo';
import {Autos, Caminantes, Cola, Resto, Salen, prepararFotos, type Mostrador} from './restos';
import {posicion, type Pose} from './camara';

let ciudad: THREE.Group | null = null;

const Camara: React.FC<{pose: (f: number) => Pose}> = ({pose}) => {
  const frame = useCurrentFrame();
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const p = pose(frame);
  camera.position.set(...posicion(p));
  camera.fov = p.fov;
  camera.near = Math.max(0.3, p.d * 0.05);
  camera.far = p.d * 6 + 400;
  camera.updateProjectionMatrix();
  camera.lookAt(...p.t);
  return null;
};

// el sol sigue a la cámara: la sombra siempre con buena definición donde se mira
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
  const lado = Math.min(260, Math.max(14, p.d * 0.62));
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

export type EstadoEscena = {
  gris: {ciudad: number; r1: number; r2: number};
  luz1: number;
  luz2: number;
  corte: number;
  cola: number; // frame en que llega la cola al Resto 2
  mostrador: Mostrador;
  salen: number; // frame en que salen los clientes del Resto 1
};

export const Escena3D: React.FC<{pose: (f: number) => Pose; estado: (f: number) => EstadoEscena; children?: React.ReactNode}> = ({pose, estado, children}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  // primero la letra de los carteles y la foto del exhibidor; recién ahí se arma la escena (si no, salen vacíos)
  const [listo, setListo] = useState(false);
  const [espera] = useState(() => delayRender('escena 3D'));
  useEffect(() => {
    Promise.all([document.fonts.load('600 64px Poppins'), prepararFotos()]).then(() => {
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
  return (
    <ThreeCanvas width={width} height={height} shadows flat camera={{fov: 28, near: 1, far: 2000, position: [0, 200, 200]}} gl={{antialias: true}}>
      <color attach="background" args={['#ECEBE6']} />
      <hemisphereLight args={['#FFFFFF', '#CFC8BC', 1.55]} />
      <Sol pose={pose} />
      <Camara pose={pose} />
      <primitive object={ciudad} />
      <Resto cx={R1.x} nombre="RESTO 1" grupo="r1" lado={-1} luz={e.luz1} />
      <Resto cx={R2.x} nombre="RESTO 2" grupo="r2" lado={1} luz={e.luz2} corte={e.corte} mostrador={e.mostrador} />
      <Salen desde={e.salen} />
      <Cola cx={R2.x} aparece={e.cola} grupo="r2" />
      <Caminantes />
      <Autos />
      {children}
    </ThreeCanvas>
  );
};
