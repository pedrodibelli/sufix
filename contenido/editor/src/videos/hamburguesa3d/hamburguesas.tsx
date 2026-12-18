// Las dos hamburgueserías de "Dos hamburgueserías 3D" (7/11/2026, de las ideas de Claude), con el local del kit
// (../kit3d/local.tsx): Brava (la 1: hamburguesas caseras con pan de papa; 25 reseñas) a la izquierda y Burger Town (la
// 2: hamburguesas normales; 600 reseñas) a la derecha. Afuera, una hamburguesa gigante en el techo y mesitas en la
// vereda. Adentro, la plancha con las carnes que chisporrotean y el cocinero (donde en la heladería iba la vitrina, así
// sirven las mismas tomas), el cartel del menú, las mesas con su hamburguesa y sus papas (ahí van las placas) y la caja.
import React, {useMemo} from 'react';
import {useCurrentFrame} from 'remotion';
import * as THREE from 'three';
import {mate, type Grupo} from '../dosresto/mundo';
import {Persona} from '../dosresto/restos';
import {D, MESAS, MOSTRADOR, PLACA_MESA, PlacaChica, VITRINA, W} from '../helad3d/heladerias';
import {crearLocal, type EstiloLocal, type IconoProps, type InteriorProps} from '../kit3d/local';

export {MESAS, PLACA_MESA};
export const BRAVA: EstiloLocal = {nombre: 'BRAVA', toldo: '#E07B1F', banda: '#5A2E06', colores: ['#E8A548', '#6B3A1E']};
export const TOWN: EstiloLocal = {nombre: 'BURGER TOWN', toldo: '#1F4FA8', banda: '#0D2450', colores: ['#E8A548', '#6B3A1E']};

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
// el piso de baldosas de cemento, blanco y gris
let texPiso: THREE.Texture | null = null;
const baldosas = () =>
  (texPiso ??= lienzo(
    64,
    64,
    (c) => {
      c.fillStyle = '#E9E6DF';
      c.fillRect(0, 0, 64, 64);
      c.fillStyle = '#C9C4BA';
      c.fillRect(0, 0, 32, 32);
      c.fillRect(32, 32, 32, 32);
    },
    [10, 14],
  ));

// ---------- Una hamburguesa (pan, carne, queso, lechuga, pan) ----------
const Burger: React.FC<{x: number; y: number; z: number; r: number; grupo: Grupo; pan: string; carne: string}> = ({x, y, z, r, grupo, pan, carne}) => (
  <group position={[x, y, z]}>
    <mesh position={[0, r * 0.18, 0]} material={mate(pan, grupo)} castShadow>
      <cylinderGeometry args={[r, r * 0.95, r * 0.36, 20]} />
    </mesh>
    <mesh position={[0, r * 0.45, 0]} material={mate(carne, grupo)}>
      <cylinderGeometry args={[r * 1.05, r * 1.05, r * 0.28, 20]} />
    </mesh>
    <mesh position={[0, r * 0.62, 0]} rotation={[0, 0.4, 0]} material={mate('#F6C445', grupo)}>
      <boxGeometry args={[r * 1.7, r * 0.06, r * 1.7]} />
    </mesh>
    <mesh position={[0, r * 0.7, 0]} material={mate('#5DA03A', grupo)}>
      <cylinderGeometry args={[r * 1.08, r * 1.08, r * 0.08, 14]} />
    </mesh>
    <mesh position={[0, r * 0.78, 0]} scale={[1, 0.62, 1]} material={mate(pan, grupo)} castShadow>
      <sphereGeometry args={[r, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
    </mesh>
  </group>
);

// ---------- La hamburguesa gigante del techo ----------
const Gigante: React.FC<IconoProps> = ({e, grupo}) => (
  <group>
    <mesh position={[0, 0.45, 0]} material={mate('#5A6066', grupo)}>
      <cylinderGeometry args={[0.07, 0.09, 0.9, 8]} />
    </mesh>
    <group position={[0, 1.1, 0]} rotation={[0.15, 0, 0]}>
      <Burger x={0} y={0} z={0} r={1.15} grupo={grupo} pan={e.colores[0]} carne={e.colores[1]} />
      {/* las semillas de sésamo */}
      {Array.from({length: 9}, (_, k) => {
        const a = (k / 9) * Math.PI * 2;
        return (
          <mesh key={k} position={[Math.cos(a) * 0.55, 1.6 - (k % 2) * 0.05, Math.sin(a) * 0.55]} material={mate('#FFF3D6', grupo)}>
            <sphereGeometry args={[0.06, 6, 5]} />
          </mesh>
        );
      })}
    </group>
  </group>
);

// ---------- Adentro ----------
const Interior: React.FC<InteriorProps> = ({e, grupo, a}) => {
  const frame = useCurrentFrame();
  const piso = useMemo(() => mate('#ffffff', grupo, {map: baldosas()}), [grupo]);
  const humo = useMemo(() => new THREE.MeshLambertMaterial({color: '#E4E1DA', transparent: true, opacity: 0.5, depthWrite: false}), []);
  const baja = (k: number) => (((frame + k * 23) % 80) < 14 ? 0.45 : 0);
  const PX = VITRINA.x, PZ = VITRINA.z, LARGO = 3.0;
  return (
    <group>
      <mesh position={[0, 0.02, -D / 2]} rotation={[-Math.PI / 2, 0, 0]} material={piso} receiveShadow>
        <planeGeometry args={[W * 2 - 0.3, D - 0.3]} />
      </mesh>
      {/* el cartel del menú, en la pared del fondo */}
      <mesh position={[-0.6, 2.2, -D + 0.32]} material={mate('#1C1C1E', grupo)}>
        <boxGeometry args={[3.2, 1.0, 0.06]} />
      </mesh>
      {[-1.6, -0.6, 0.4].map((x, k) => (
        <group key={'m' + k} position={[x, 2.2, -D + 0.36]}>
          <Burger x={0} y={-0.05} z={0} r={0.22} grupo={grupo} pan={e.colores[0]} carne={e.colores[1]} />
        </group>
      ))}
      {/* la plancha (donde iba la vitrina): el mueble de acero, la plancha negra y las carnes */}
      <mesh position={[PX, 0.42, PZ]} material={mate('#B9C0C8', grupo)} castShadow receiveShadow>
        <boxGeometry args={[LARGO, 0.84, 1.0]} />
      </mesh>
      <mesh position={[PX, 0.86, PZ]} material={mate('#2A2A2E', grupo)} receiveShadow>
        <boxGeometry args={[LARGO - 0.1, 0.04, 0.9]} />
      </mesh>
      {[-1.1, -0.65, -0.2, 0.25].map((dx, k) => (
        <mesh key={'c' + k} position={[PX + dx, 0.9, PZ + (k % 2 ? 0.15 : -0.15)]} material={mate(e.colores[1], grupo)} castShadow>
          <cylinderGeometry args={[0.15, 0.15, 0.05, 16]} />
        </mesh>
      ))}
      {[-0.65, 0.25].map((dx, k) => (
        <mesh key={'q' + k} position={[PX + dx, 0.93, PZ + (k ? 0.15 : 0.15)]} rotation={[0, 0.5, 0]} material={mate('#F6C445', grupo)}>
          <boxGeometry args={[0.22, 0.012, 0.22]} />
        </mesh>
      ))}
      {/* los panes esperando, al costado */}
      {[0.75, 1.05].map((dx, k) => (
        <mesh key={'p' + k} position={[PX + dx, 0.93, PZ - 0.1 + k * 0.25]} scale={[1, 0.6, 1]} material={mate(e.colores[0], grupo)}>
          <sphereGeometry args={[0.13, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
        </mesh>
      ))}
      {Array.from({length: 8}, (_, k) => {
        const t = ((frame + k * 11) % 50) / 50;
        return (
          <mesh key={'h' + k} position={[PX - 1.1 + (k % 4) * 0.45 + Math.sin(frame / 12 + k) * 0.05, 1.0 + t * 1.2, PZ + ((k % 2) - 0.5) * 0.3]} scale={0.06 + t * 0.16} material={humo}>
            <sphereGeometry args={[1, 8, 6]} />
          </mesh>
        );
      })}
      {/* el cocinero, detrás de la plancha, dando vuelta las carnes */}
      <Persona x={PX - 0.5} z={PZ - 0.8} y={0.02} rumbo={Math.sin(frame / 30) * 0.2} k={2} ropa="#2D2C30" grupo={grupo} brazo={0.35 + 0.3 * Math.max(0, Math.sin(frame / 8))} />
      {a.llena && <Persona x={PX + 0.8} z={PZ - 0.8} y={0.02} rumbo={Math.sin(frame / 22 + 1) * 0.3} k={6} ropa="#2D2C30" grupo={grupo} />}
      {/* las mesas con su hamburguesa y sus papas (en la vacía, solo una pareja) */}
      {MESAS.map(([x, z], k) => {
        const llena = a.llena || k === 0;
        return (
          <group key={k} position={[x, 0, z]}>
            <mesh position={[0, 0.74, 0]} material={mate('#2D2C30', grupo)} castShadow receiveShadow>
              <cylinderGeometry args={[0.42, 0.42, 0.06, 20]} />
            </mesh>
            <mesh position={[0, 0.37, 0]} material={mate('#9AA3AB', grupo)}>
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
                <Burger x={-0.1} y={0.775} z={0.02} r={0.11} grupo={grupo} pan={e.colores[0]} carne={e.colores[1]} />
                <mesh position={[0.14, 0.83, -0.12]} material={mate('#C0392B', grupo)}>
                  <boxGeometry args={[0.1, 0.1, 0.07]} />
                </mesh>
                {[-0.03, 0, 0.03].map((dx, j) => (
                  <mesh key={j} position={[0.14 + dx, 0.9, -0.12]} material={mate('#F2C14E', grupo)}>
                    <boxGeometry args={[0.015, 0.08, 0.015]} />
                  </mesh>
                ))}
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
      {/* los que esperan su pedido (en la llena) y la clienta que paga (la que deja la reseña) */}
      {(a.llena ? [[-1.9, -5.55], [-0.9, -5.4], [0.2, -5.5]] : []).map(([x, z], k) => (
        <Persona key={'e' + k} x={x} z={z} y={0.02} rumbo={Math.PI + Math.sin((frame + k * 19) / 30) * 0.15} k={k + 9} grupo={grupo} />
      ))}
      {!a.llena && <Persona x={MOSTRADOR.x - 0.75} z={MOSTRADOR.z + 0.62} y={0.02} rumbo={Math.PI - 0.6} k={5} ropa="#8A5FA8" grupo={grupo} brazo={a.cliente} />}
      <PlacaChica x={MOSTRADOR.x} y={MOSTRADOR.y} z={MOSTRADOR.z} giro={-0.12} s={a.mostrador} brillo={a.brillo} />
    </group>
  );
};

export const Hamburgueseria = crearLocal({Interior, Icono: Gigante, vidrio: ['#56606A', '#FFD49A'], vereda: true});
