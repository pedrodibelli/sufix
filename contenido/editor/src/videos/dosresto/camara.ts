// La cámara de "Dos restaurantes": nunca corta, va de pose en pose (como en la referencia). Cada pose es a dónde mira
// (t), a qué distancia (d), desde qué lado (yaw) y desde qué altura (pitch), en grados. La distancia se mezcla en
// escala logarítmica: así el zoom va parejo de lejos y de cerca.
import {interpolate} from 'remotion';
import * as THREE from 'three';

export type V3 = [number, number, number];
export type Pose = {t: V3; d: number; yaw: number; pitch: number; fov: number};
export type Clave = {f: number; pose: Pose; e?: (x: number) => number};

export const posicion = (p: Pose): V3 => {
  const y = (p.yaw * Math.PI) / 180, a = (p.pitch * Math.PI) / 180;
  return [p.t[0] + p.d * Math.sin(y) * Math.cos(a), p.t[1] + p.d * Math.sin(a), p.t[2] + p.d * Math.cos(y) * Math.cos(a)];
};

export const crearCamara = (claves: Clave[]) => {
  const pose = (f: number): Pose => {
    let i = 0;
    while (i < claves.length - 2 && f > claves[i + 1].f) i++;
    const a = claves[i], b = claves[i + 1];
    const x = (b.e ?? ((v: number) => v))(interpolate(f, [a.f, b.f], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
    const m = (u: number, v: number) => u + (v - u) * x;
    return {
      t: [m(a.pose.t[0], b.pose.t[0]), m(a.pose.t[1], b.pose.t[1]), m(a.pose.t[2], b.pose.t[2])],
      d: Math.exp(m(Math.log(a.pose.d), Math.log(b.pose.d))),
      yaw: m(a.pose.yaw, b.pose.yaw),
      pitch: m(a.pose.pitch, b.pose.pitch),
      fov: m(a.pose.fov, b.pose.fov),
    };
  };
  // de un punto de la ciudad a un punto de la pantalla (para los carteles en 2D que siguen a un local)
  const cam = new THREE.PerspectiveCamera(30, 1080 / 1920, 0.5, 3000);
  const v = new THREE.Vector3();
  const proyectar = (f: number, punto: V3): [number, number] => {
    const p = pose(f);
    cam.fov = p.fov;
    cam.updateProjectionMatrix();
    cam.position.set(...posicion(p));
    cam.lookAt(...p.t);
    cam.updateMatrixWorld();
    v.set(...punto).project(cam);
    return [((v.x + 1) / 2) * 1080, ((1 - v.y) / 2) * 1920];
  };
  return {pose, proyectar};
};
