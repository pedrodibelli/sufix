// El perro de la maqueta (7/11/2026, para "Dos veterinarias 3D"): camina al lado de su dueño con la correa, mueve la
// cola, o está echado a los pies (en la sala de espera, en la cola). Mira hacia +z, como las personas con rumbo 0.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import * as THREE from 'three';
import {mate, type Grupo} from '../dosresto/mundo';

const PELO: [string, string][] = [
  ['#C8874B', '#8E5A2C'],
  ['#2B2B2E', '#141416'],
  ['#EFE4CF', '#C9B48E'],
  ['#8B5A3C', '#5E3A24'],
  ['#E0B26A', '#B5853F'],
];

export const Perro: React.FC<{x: number; z: number; y?: number; rumbo: number; paso?: number; k: number; grupo: Grupo; echado?: boolean; escala?: number}> = ({x, z, y = 0, rumbo, paso = 0, k, grupo, echado, escala = 1}) => {
  const frame = useCurrentFrame();
  const [pelo, oreja] = PELO[k % PELO.length];
  const cuerpo = mate(pelo, grupo);
  const oscuro = mate(oreja, grupo);
  const cola = Math.sin(frame / 2.4 + k) * 0.55;
  const baja = echado ? -0.15 : 0;
  const pata = (s: number) => (echado ? 0 : Math.sin(paso * 1.6 + s) * 0.55);
  return (
    <group position={[x, y, z]} rotation={[0, rumbo, 0]} scale={escala}>
      <group position={[0, baja, 0]}>
        <mesh position={[0, 0.27, 0]} rotation={[Math.PI / 2, 0, 0]} material={cuerpo} castShadow>
          <capsuleGeometry args={[0.1, 0.24, 4, 10]} />
        </mesh>
        <mesh position={[0, 0.4, 0.2]} material={cuerpo} castShadow>
          <sphereGeometry args={[0.095, 12, 10]} />
        </mesh>
        <mesh position={[0, 0.375, 0.29]} material={cuerpo}>
          <boxGeometry args={[0.08, 0.065, 0.09]} />
        </mesh>
        <mesh position={[0, 0.395, 0.335]} material={mate('#141416', grupo)}>
          <sphereGeometry args={[0.022, 8, 6]} />
        </mesh>
        {[1, -1].map((s) => (
          <mesh key={'o' + s} position={[s * 0.075, 0.43, 0.17]} rotation={[0.2, 0, s * 0.5]} material={oscuro}>
            <boxGeometry args={[0.035, 0.1, 0.06]} />
          </mesh>
        ))}
        {/* la cola, que se mueve */}
        <group position={[0, 0.33, -0.2]} rotation={[-0.7, 0, cola]}>
          <mesh position={[0, 0.07, 0]} material={cuerpo}>
            <cylinderGeometry args={[0.018, 0.024, 0.15, 6]} />
          </mesh>
        </group>
      </group>
      {/* las patas (echado, recogidas abajo del cuerpo) */}
      {!echado &&
        [
          [0.055, 0.12, 0],
          [-0.055, 0.12, Math.PI],
          [0.055, -0.12, Math.PI],
          [-0.055, -0.12, 0],
        ].map(([px, pz, fase], j) => (
          <group key={j} position={[px, 0.21, pz]} rotation={[pata(fase), 0, 0]}>
            <mesh position={[0, -0.1, 0]} material={cuerpo} castShadow>
              <cylinderGeometry args={[0.024, 0.022, 0.2, 6]} />
            </mesh>
          </group>
        ))}
      {echado &&
        [1, -1].map((s) => (
          <mesh key={'e' + s} position={[s * 0.05, 0.04, 0.2]} material={cuerpo}>
            <boxGeometry args={[0.04, 0.04, 0.14]} />
          </mesh>
        ))}
    </group>
  );
};

// la correa: una línea fina entre la mano y el collar
const arriba = new THREE.Vector3(0, 1, 0);
export const Correa: React.FC<{de: [number, number, number]; a: [number, number, number]; grupo: Grupo}> = ({de, a, grupo}) => {
  const d = new THREE.Vector3(a[0] - de[0], a[1] - de[1], a[2] - de[2]);
  const largo = d.length();
  const q = new THREE.Quaternion().setFromUnitVectors(arriba, d.clone().normalize());
  return (
    <mesh position={[(a[0] + de[0]) / 2, (a[1] + de[1]) / 2, (a[2] + de[2]) / 2]} quaternion={q} material={mate('#C0392B', grupo)}>
      <cylinderGeometry args={[0.008, 0.008, largo, 4]} />
    </mesh>
  );
};
