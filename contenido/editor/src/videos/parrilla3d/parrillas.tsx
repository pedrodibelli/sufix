// Las dos parrillas de "Dos parrillas 3D" (7/11/2026, de las ideas de Claude), con el local del kit (../kit3d/local.tsx):
// El Fogón (la 1: asado a la leña y carne de primera; 28 reseñas) a la izquierda y La Brasera (la 2: carne normal; 900
// reseñas) a la derecha. Afuera, un choripán gigante en el techo y mesitas en la vereda. Adentro, la parrilla de
// ladrillo con las brasas que titilan, los chorizos, las morcillas y la tira de asado, el humo y el parrillero (donde en
// la heladería iba la vitrina, así sirven las mismas tomas), el estante de los vinos, las mesas con mantel, su vino y
// su plato (ahí van las placas) y la caja con la placa.
import React, {useMemo} from 'react';
import {useCurrentFrame} from 'remotion';
import * as THREE from 'three';
import {mate, type Grupo} from '../dosresto/mundo';
import {Persona} from '../dosresto/restos';
import {D, MESAS, MOSTRADOR, PLACA_MESA, PlacaChica, VITRINA, W} from '../helad3d/heladerias';
import {crearLocal, type EstiloLocal, type IconoProps, type InteriorProps} from '../kit3d/local';

export {MESAS, PLACA_MESA};
export const FOGON: EstiloLocal = {nombre: 'EL FOGÓN', toldo: '#7A2E1F', banda: '#3A140C', colores: ['#D9A35B', '#8E3B2A']};
export const BRASERA: EstiloLocal = {nombre: 'LA BRASERA', toldo: '#2F4A3A', banda: '#14231A', colores: ['#D9A35B', '#8E3B2A']};

const lienzo = (w: number, h: number, dibujar: (c: CanvasRenderingContext2D) => void, repetir?: [number, number]) => {
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  dibujar(cv.getContext('2d')!);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (repetir) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(...repetir);
  }
  return t;
};
let texMadera: THREE.Texture | null = null;
const madera = () =>
  (texMadera ??= lienzo(
    256,
    256,
    (c) => {
      c.fillStyle = '#A8703F';
      c.fillRect(0, 0, 256, 256);
      for (let y = 0; y < 256; y += 32) {
        c.fillStyle = 'rgba(70,35,10,.2)';
        c.fillRect(0, y, 256, 2);
        for (let x = (y / 32) % 2 ? 0 : 64; x < 256; x += 128) c.fillRect(x, y, 2, 32);
        c.fillStyle = 'rgba(255,225,180,.07)';
        c.fillRect(0, y + 4, 256, 24);
      }
    },
    [3, 4],
  ));
let texLadrillo: THREE.Texture | null = null;
const ladrillo = () =>
  (texLadrillo ??= lienzo(
    128,
    64,
    (c) => {
      c.fillStyle = '#E8DCCB';
      c.fillRect(0, 0, 128, 64);
      for (let f = 0; f < 4; f++)
        for (let k = -1; k < 4; k++) {
          c.fillStyle = ['#A9472E', '#9C3F28', '#B4523A'][(f + k + 3) % 3];
          c.fillRect(k * 40 + (f % 2) * 20 + 2, f * 16 + 2, 36, 12);
        }
    },
    [6, 1.2],
  ));

// ---------- El choripán gigante del techo ----------
const Choripan: React.FC<IconoProps> = ({e, grupo}) => {
  const [pan, chori] = e.colores;
  return (
    <group>
      <mesh position={[0, 0.45, 0]} material={mate('#5A6066', grupo)}>
        <cylinderGeometry args={[0.07, 0.09, 0.9, 8]} />
      </mesh>
      <group position={[0, 2.2, 0]} rotation={[0.15, 0, Math.PI / 2]}>
        {/* el pan abierto: las dos mitades */}
        {[1, -1].map((s) => (
          <mesh key={s} position={[0, 0, s * 0.3]} scale={[1, 1, 0.62]} material={mate(pan, grupo)} castShadow>
            <capsuleGeometry args={[0.45, 2.0, 6, 14]} />
          </mesh>
        ))}
        {/* el chorizo, con las marcas de la parrilla */}
        <mesh position={[0.12, 0, 0]} material={mate(chori, grupo)} castShadow>
          <capsuleGeometry args={[0.33, 2.3, 6, 14]} />
        </mesh>
        {[-0.8, -0.3, 0.2, 0.7].map((y, k) => (
          <mesh key={k} position={[0.43, y, 0]} rotation={[0, 0, 0.5]} material={mate('#3A1A12', grupo)}>
            <boxGeometry args={[0.04, 0.12, 0.5]} />
          </mesh>
        ))}
        {/* el chimichurri */}
        {[-0.9, -0.5, -0.1, 0.3, 0.7, 1.0].map((y, k) => (
          <mesh key={'c' + k} position={[0.45, y, (k % 2 ? 0.12 : -0.12)]} material={mate('#3E8B3A', grupo)}>
            <sphereGeometry args={[0.07, 8, 6]} />
          </mesh>
        ))}
      </group>
    </group>
  );
};

// ---------- La comida de la parrilla ----------
const Chorizo: React.FC<{x: number; y: number; z: number; grupo: Grupo; color?: string}> = ({x, y, z, grupo, color = '#8E3B2A'}) => (
  <mesh position={[x, y, z]} rotation={[Math.PI / 2, 0, 0]} material={mate(color, grupo)} castShadow>
    <capsuleGeometry args={[0.07, 0.34, 4, 10]} />
  </mesh>
);
const Tira: React.FC<{x: number; y: number; z: number; grupo: Grupo}> = ({x, y, z, grupo}) => (
  <group position={[x, y, z]}>
    <mesh material={mate('#9A4B30', grupo)} castShadow>
      <boxGeometry args={[0.8, 0.07, 0.3]} />
    </mesh>
    {[-0.27, -0.09, 0.09, 0.27].map((dx, k) => (
      <mesh key={k} position={[dx, 0.04, 0]} material={mate('#EFE6D6', grupo)}>
        <boxGeometry args={[0.06, 0.015, 0.28]} />
      </mesh>
    ))}
  </group>
);

// ---------- Adentro ----------
const Interior: React.FC<InteriorProps> = ({e, grupo, a}) => {
  const frame = useCurrentFrame();
  const piso = useMemo(() => mate('#ffffff', grupo, {map: madera()}), [grupo]);
  const ladrillos = useMemo(() => mate('#ffffff', grupo, {map: ladrillo()}), [grupo]);
  // las brasas, que titilan
  const brasas = useMemo(() => mate('#FF6A2A', grupo, {emissive: '#FF4A00'}) as THREE.MeshLambertMaterial, [grupo]);
  brasas.emissiveIntensity = 0.7 + 0.3 * Math.sin(frame / 3) * Math.sin(frame / 7 + 1);
  const humo = useMemo(() => new THREE.MeshLambertMaterial({color: '#D9D6D0', transparent: true, opacity: 0.5, depthWrite: false}), []);
  const baja = (k: number) => (((frame + k * 23) % 80) < 14 ? 0.45 : 0);
  const PX = VITRINA.x, PZ = VITRINA.z, LARGO = 2.6;
  return (
    <group>
      <mesh position={[0, 0.02, -D / 2]} rotation={[-Math.PI / 2, 0, 0]} material={piso} receiveShadow>
        <planeGeometry args={[W * 2 - 0.3, D - 0.3]} />
      </mesh>
      {/* el estante de los vinos, en la pared del fondo */}
      <group position={[-0.6, 0, -D + 0.45]}>
        <mesh position={[0, 1.1, 0]} material={mate('#5B3A26', grupo)} castShadow>
          <boxGeometry args={[3.4, 2.2, 0.36]} />
        </mesh>
        {[0.55, 1.05, 1.55].map((y, f) =>
          Array.from({length: 11}, (_, k) => (
            <mesh key={f + '-' + k} position={[-1.5 + k * 0.3, y + 0.16, 0.16]} material={mate(['#1F3A26', '#4A1420', '#1C2A1E'][(k + f) % 3], grupo)}>
              <cylinderGeometry args={[0.06, 0.06, 0.32, 8]} />
            </mesh>
          )),
        )}
      </group>
      {/* la parrilla: la base de ladrillo, las brasas, la rejilla, la comida y el humo (donde iba la vitrina) */}
      <mesh position={[PX, 0.28, PZ]} material={ladrillos} castShadow receiveShadow>
        <boxGeometry args={[LARGO, 0.56, 1.25]} />
      </mesh>
      <mesh position={[PX, 0.58, PZ]} material={brasas}>
        <boxGeometry args={[LARGO - 0.16, 0.05, 1.08]} />
      </mesh>
      {Array.from({length: 15}, (_, k) => (
        <mesh key={'r' + k} position={[PX - (LARGO - 0.24) / 2 + k * ((LARGO - 0.24) / 14), 0.66, PZ]} material={mate('#3A3A40', grupo)}>
          <boxGeometry args={[0.022, 0.022, 1.12]} />
        </mesh>
      ))}
      {[-1.05, -0.85, -0.65, -0.45].map((dx, k) => <Chorizo key={'ch' + k} x={PX + dx} y={0.74} z={PZ + 0.18} grupo={grupo} />)}
      {[-1.05, -0.85, -0.65].map((dx, k) => <Chorizo key={'mo' + k} x={PX + dx} y={0.74} z={PZ - 0.3} grupo={grupo} color="#3A1C1C" />)}
      <Tira x={PX + 0.2} y={0.72} z={PZ - 0.25} grupo={grupo} />
      <Tira x={PX + 0.2} y={0.72} z={PZ + 0.15} grupo={grupo} />
      <mesh position={[PX + 0.95, 0.72, PZ - 0.05]} material={mate('#A85A3A', grupo)} castShadow>
        <boxGeometry args={[0.4, 0.08, 0.6]} />
      </mesh>
      {/* la campana de la parrilla, arriba */}
      <mesh position={[PX, 2.85, PZ - 0.1]} material={mate('#8E9298', grupo)}>
        <boxGeometry args={[LARGO + 0.2, 0.5, 1.4]} />
      </mesh>
      {Array.from({length: 9}, (_, k) => {
        const t = ((frame + k * 11) % 60) / 60;
        return (
          <mesh key={'h' + k} position={[PX - 1 + (k % 5) * 0.5 + Math.sin(frame / 15 + k) * 0.08, 0.85 + t * 1.7, PZ + ((k % 3) - 1) * 0.2]} scale={0.08 + t * 0.2} material={humo}>
            <sphereGeometry args={[1, 8, 6]} />
          </mesh>
        );
      })}
      {/* el parrillero, detrás de la parrilla, dando vuelta la carne */}
      <Persona x={PX - 0.3} z={PZ - 0.95} y={0.02} rumbo={Math.sin(frame / 30) * 0.2} k={2} ropa="#F4F2EC" grupo={grupo} brazo={0.35 + 0.25 * Math.max(0, Math.sin(frame / 9))} />
      {a.llena && <Persona x={PX + 0.9} z={PZ - 0.95} y={0.02} rumbo={Math.sin(frame / 22 + 1) * 0.3} k={6} ropa="#F4F2EC" grupo={grupo} />}
      {/* las mesas con mantel, su vino y su plato (en la vacía, solo una pareja) */}
      {MESAS.map(([x, z], k) => {
        const llena = a.llena || k === 0;
        return (
          <group key={k} position={[x, 0, z]}>
            <mesh position={[0, 0.74, 0]} material={mate('#F7F4EE', grupo)} castShadow receiveShadow>
              <cylinderGeometry args={[0.42, 0.42, 0.06, 20]} />
            </mesh>
            <mesh position={[0, 0.37, 0]} material={mate('#3A3A40', grupo)}>
              <cylinderGeometry args={[0.05, 0.05, 0.74, 6]} />
            </mesh>
            {[0, 1].map((s) => {
              const ang = s * Math.PI + 0.5 + k * 0.4;
              const px = Math.sin(ang) * 0.62, pz = Math.cos(ang) * 0.62;
              return (
                <group key={s}>
                  <mesh position={[px * 1.05, 0.24, pz * 1.05]} material={mate(e.toldo, grupo)} castShadow>
                    <boxGeometry args={[0.32, 0.48, 0.32]} />
                  </mesh>
                  {llena && <Persona x={px} z={pz} y={0.1} rumbo={ang + Math.PI} k={k * 2 + s + (a.llena ? 3 : 0)} grupo={grupo} sentado brazo={baja(k * 2 + s)} />}
                </group>
              );
            })}
            {llena && (
              <>
                <mesh position={[-0.12, 0.91, 0.05]} material={mate('#1F3A26', grupo)}>
                  <cylinderGeometry args={[0.05, 0.05, 0.28, 8]} />
                </mesh>
                <mesh position={[0.1, 0.785, -0.12]} material={mate('#FFFFFF', grupo)}>
                  <cylinderGeometry args={[0.13, 0.13, 0.015, 16]} />
                </mesh>
                <mesh position={[0.1, 0.81, -0.12]} material={mate('#9A4B30', grupo)}>
                  <boxGeometry args={[0.14, 0.035, 0.08]} />
                </mesh>
              </>
            )}
            <PlacaChica x={PLACA_MESA(k)[0] - x} y={0.775} z={PLACA_MESA(k)[2] - z} giro={0.3 - k * 0.25} s={Math.min(1, Math.max(0, a.placas * 3 - k))} brillo={a.brillo} />
          </group>
        );
      })}
      {/* la caja con la registradora y la placa */}
      <mesh position={[2.62, 0.4, MOSTRADOR.z - 0.24]} material={mate(e.toldo, grupo)} castShadow receiveShadow>
        <boxGeometry args={[1.5, 0.8, 0.9]} />
      </mesh>
      <mesh position={[2.62, 0.835, MOSTRADOR.z - 0.24]} material={mate('#EDE6D6', grupo)} receiveShadow>
        <boxGeometry args={[1.6, 0.07, 1.0]} />
      </mesh>
      <mesh position={[2.95, 0.99, MOSTRADOR.z - 0.38]} rotation={[-0.3, 0, 0]} material={mate('#2D2C30', grupo)}>
        <boxGeometry args={[0.46, 0.24, 0.34]} />
      </mesh>
      {/* la clienta que paga (la que deja la reseña) */}
      {!a.llena && <Persona x={MOSTRADOR.x - 0.75} z={MOSTRADOR.z + 0.62} y={0.02} rumbo={Math.PI - 0.6} k={5} ropa="#8A5FA8" grupo={grupo} brazo={a.cliente} />}
      <PlacaChica x={MOSTRADOR.x} y={MOSTRADOR.y} z={MOSTRADOR.z} giro={-0.12} s={a.mostrador} brillo={a.brillo} />
    </group>
  );
};

export const Parrilla = crearLocal({Interior, Icono: Choripan, vidrio: ['#56606A', '#FFC27A'], vereda: true});
