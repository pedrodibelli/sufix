// Lo que comparten los capítulos de "El trato" en una sola toma (desde el Día 2, 15/11/2026): la cámara que viaja por
// paradas sin cortes, las piezas del lienzo 3D y el globo de pensamiento. El Día 1 (toma.tsx) tiene su propia copia de
// esto, de antes de separarlo: no se tocó para no cambiar un video ya aprobado.
import React, {useMemo} from 'react';
import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import type {V3} from './dibujo';
import {sp, tramo} from './capas';

const NEGRO = '#0E0E0C';
export type Cam = {p: V3; t: V3; fov: number; roll: number; mueve: number};
// Una parada de la cámara: llega en el cuadro f (sale `mov` cuadros antes de donde esté) y desde ahí deriva hasta p2/t2.
// `arco` la saca por afuera en el viaje (para no cruzar una pared ni a un personaje); `suave` es un zoom lento, sin barrido.
export type Clave = {f: number; mov?: number; p: V3; t: V3; p2?: V3; t2?: V3; fov: number; fov2?: number; arco?: V3; ladeo?: number; suave?: boolean; curva?: (u: number) => number};
export const mix = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
export const sale = Easing.out(Easing.cubic);
export const entraSale = Easing.inOut(Easing.cubic);
export const lim = (x: number) => Math.max(0, Math.min(1, x));
// abre la lente (Pedro, 15/11: "la cámara más lejos")
export const ab = (fov: number, k = 1.2) => (2 * Math.atan(Math.tan((fov * Math.PI) / 360) * k) * 180) / Math.PI;

export const crearCamara = (CLAVES: Clave[], fin: number) => {
  CLAVES.forEach((c, k) => {
    if (k && c.f - (c.mov ?? 14) < CLAVES[k - 1].f) console.warn(`reto: la parada ${k} (cuadro ${c.f}) sale antes de que llegue la ${k - 1} (cuadro ${CLAVES[k - 1].f})`);
  });
  const parada = (k: number, f: number) => {
    const c = CLAVES[k];
    const hasta = k + 1 < CLAVES.length ? CLAVES[k + 1].f - (CLAVES[k + 1].mov ?? 14) : fin;
    const u0 = lim((f - c.f) / Math.max(1, hasta - c.f));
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
    const golpe = c.suave ? 0 : lomo;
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
  // dónde cae en la pantalla un punto del mundo (para pegarle lo 2D)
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
  return {camara, proy};
};

export const Camara: React.FC<{c: {p: V3; t: V3; fov: number; roll?: number}}> = ({c}) => {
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
export const Ambiente: React.FC<{fondo: string; niebla: number}> = ({fondo, niebla}) => {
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
export const sombras = (lado: number) => ({castShadow: true, 'shadow-mapSize': [lado, lado] as [number, number], 'shadow-bias': -0.0004, 'shadow-normalBias': 0.02, 'shadow-radius': 5});

// El globo de pensamiento: un círculo con contorno de historieta y tres bolitas que salen de la cabeza. Adentro va lo
// que se le pase (un lienzo 3D o un dibujo 2D); `fondo` es el color de atrás.
export const Globo: React.FC<{desde: number; hasta: number; cabeza: [number, number]; centro: [number, number]; diam?: number; gris?: boolean; fondo?: string; children: React.ReactNode}> = ({desde, hasta, cabeza, centro, diam = 760, gris, fondo = '#B9C0CC', children}) => {
  const frame = useCurrentFrame();
  if (frame < desde || frame > hasta + 5) return null;
  const entra = sp(frame, desde, 11, 200);
  const revienta = tramo(frame, hasta, hasta + 5);
  const borde: [number, number] = [centro[0] + (cabeza[0] - centro[0]) * 0.62, centro[1] + diam * 0.46];
  const bolitas = [0.12, 0.42, 0.74].map((u, k) => ({x: cabeza[0] + (borde[0] - cabeza[0]) * u, y: cabeza[1] + (borde[1] - cabeza[1]) * u, r: 13 + k * 9, e: sp(frame, desde - 4 + k * 2, 10, 260)}));
  return (
    <AbsoluteFill style={{opacity: 1 - revienta}}>
      {bolitas.map((b, k) => (
        <div key={k} style={{position: 'absolute', left: b.x - b.r, top: b.y - b.r, width: b.r * 2, height: b.r * 2, borderRadius: '50%', background: '#FFFFFF', border: `${7 + k}px solid ${NEGRO}`, boxSizing: 'border-box', scale: b.e}} />
      ))}
      <div
        style={{
          position: 'absolute',
          left: centro[0] - diam / 2,
          top: centro[1] - diam / 2,
          width: diam,
          height: diam,
          borderRadius: '50%',
          overflow: 'hidden',
          scale: entra * (1 + revienta * 0.22),
          boxShadow: `0 0 0 12px ${NEGRO}, 0 0 0 30px #FFFFFF, 0 0 0 42px ${NEGRO}, 0 26px 0 42px rgba(0,0,0,0.35)`,
          filter: gris ? 'grayscale(0.6) brightness(0.9)' : undefined,
          background: fondo,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};
