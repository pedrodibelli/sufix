// Las dos cafeterías de "Dos cafeterías 3D" (7/11/2026, de las ideas de Claude), con el local del kit (../kit3d/local.tsx):
// Grano (la 1: café de especialidad y medialunas caseras; 26 reseñas) a la izquierda y Café Central (la 2: café normal;
// 800 reseñas) a la derecha. Afuera, una taza gigante humeando en el techo y mesitas en la vereda. Adentro, la barra con
// la cafetera de espresso (el vapor), la vitrina de las medialunas y el barista (donde en la heladería iba la vitrina,
// así sirven las mismas tomas), el pizarrón del menú, las mesitas con su café (ahí van las placas) y la caja con la placa.
import React, {useMemo} from 'react';
import {useCurrentFrame} from 'remotion';
import * as THREE from 'three';
import {mate, type Grupo} from '../dosresto/mundo';
import {Persona} from '../dosresto/restos';
import {D, MESAS, MOSTRADOR, PLACA_MESA, PlacaChica, VITRINA, W} from '../helad3d/heladerias';
import {crearLocal, type EstiloLocal, type IconoProps, type InteriorProps} from '../kit3d/local';

export {MESAS, PLACA_MESA};
export const GRANO: EstiloLocal = {nombre: 'GRANO', toldo: '#3E2A20', banda: '#1E130D', colores: ['#FFFFFF', '#6B4226']};
export const CENTRAL: EstiloLocal = {nombre: 'CAFÉ CENTRAL', toldo: '#1F5F5B', banda: '#0D2F2C', colores: ['#FFFFFF', '#6B4226']};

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
// el piso en espiga (madera clara)
let texPiso: THREE.Texture | null = null;
const espiga = () =>
  (texPiso ??= lienzo(
    128,
    128,
    (c) => {
      c.fillStyle = '#C9A27A';
      c.fillRect(0, 0, 128, 128);
      for (let k = 0; k < 8; k++) {
        c.fillStyle = k % 2 ? 'rgba(90,55,25,.16)' : 'rgba(255,235,205,.12)';
        c.fillRect(0, k * 16, 128, 14);
        c.fillStyle = 'rgba(90,55,25,.25)';
        for (let x = (k % 2) * 32; x < 128; x += 64) c.fillRect(x, k * 16, 2, 16);
      }
    },
    [4, 6],
  ));
// el pizarrón del menú
let texPizarron: THREE.Texture | null = null;
const pizarron = () =>
  (texPizarron ??= lienzo(256, 128, (c) => {
    c.fillStyle = '#26302B';
    c.fillRect(0, 0, 256, 128);
    c.fillStyle = 'rgba(255,255,255,.85)';
    c.font = 'bold 22px sans-serif';
    c.fillText('CAFÉ', 20, 32);
    c.font = '15px sans-serif';
    for (const [k, t] of ['Espresso', 'Cortado', 'Latte', 'Medialunas'].entries()) {
      c.fillText(t, 20, 56 + k * 19);
      c.fillRect(150, 51 + k * 19, 70, 1.5);
    }
  }));

// ---------- La taza gigante del techo, humeando ----------
const Taza: React.FC<IconoProps> = ({e, grupo}) => {
  const frame = useCurrentFrame();
  const loza = mate(e.colores[0], grupo);
  return (
    <group>
      <mesh position={[0, 0.45, 0]} material={mate('#5A6066', grupo)}>
        <cylinderGeometry args={[0.07, 0.09, 0.9, 8]} />
      </mesh>
      <group position={[0, 1.4, 0]}>
        {/* el plato y la taza con el café */}
        <mesh position={[0, -0.05, 0]} material={loza} castShadow>
          <cylinderGeometry args={[1.25, 1.1, 0.12, 32]} />
        </mesh>
        <mesh position={[0, 0.65, 0]} material={loza} castShadow>
          <cylinderGeometry args={[0.85, 0.62, 1.3, 32, 1, true]} />
        </mesh>
        <mesh position={[0, 0.06, 0]} material={loza}>
          <cylinderGeometry args={[0.62, 0.62, 0.06, 32]} />
        </mesh>
        <mesh position={[0, 1.22, 0]} material={mate(e.colores[1], grupo)}>
          <cylinderGeometry args={[0.8, 0.8, 0.04, 32]} />
        </mesh>
        <mesh position={[0.92, 0.7, 0]} rotation={[0, 0, Math.PI / 2]} material={loza} castShadow>
          <torusGeometry args={[0.3, 0.09, 10, 20, Math.PI]} />
        </mesh>
        {/* el vapor */}
        {[0, 1, 2].map((k) => {
          const t = ((frame + k * 20) % 60) / 60;
          return (
            <mesh key={k} position={[(k - 1) * 0.3 + Math.sin(frame / 12 + k) * 0.1, 1.5 + t * 1.2, 0]} scale={(0.2 + t * 0.25) * (1 - t * 0.6)} material={mate('#F2F2EE', grupo)}>
              <sphereGeometry args={[1, 10, 8]} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
};

// una tacita con su plato (sobre las mesas y la barra)
const Tacita: React.FC<{x: number; y: number; z: number; grupo: Grupo}> = ({x, y, z, grupo}) => (
  <group position={[x, y, z]}>
    <mesh material={mate('#FFFFFF', grupo)}>
      <cylinderGeometry args={[0.09, 0.08, 0.015, 14]} />
    </mesh>
    <mesh position={[0, 0.045, 0]} material={mate('#FFFFFF', grupo)}>
      <cylinderGeometry args={[0.05, 0.04, 0.08, 12]} />
    </mesh>
    <mesh position={[0, 0.086, 0]} material={mate('#6B4226', grupo)}>
      <cylinderGeometry args={[0.045, 0.045, 0.004, 12]} />
    </mesh>
  </group>
);
// una medialuna
const Medialuna: React.FC<{x: number; y: number; z: number; grupo: Grupo; giro?: number}> = ({x, y, z, grupo, giro = 0}) => (
  <mesh position={[x, y, z]} rotation={[Math.PI / 2, 0, giro]} material={mate('#D9963F', grupo)} castShadow>
    <torusGeometry args={[0.07, 0.035, 8, 14, Math.PI * 1.25]} />
  </mesh>
);

// ---------- Adentro ----------
const Interior: React.FC<InteriorProps> = ({e, grupo, a}) => {
  const frame = useCurrentFrame();
  const piso = useMemo(() => mate('#ffffff', grupo, {map: espiga()}), [grupo]);
  const menu = useMemo(() => mate('#ffffff', grupo, {map: pizarron()}), [grupo]);
  const vapor = useMemo(() => new THREE.MeshLambertMaterial({color: '#F2F2EE', transparent: true, opacity: 0.6, depthWrite: false}), []);
  const vidrio = useMemo(() => new THREE.MeshLambertMaterial({color: '#DDEFF5', transparent: true, opacity: 0.35, depthWrite: false}), []);
  const baja = (k: number) => (((frame + k * 23) % 80) < 14 ? 0.45 : 0);
  const BX = VITRINA.x, BZ = VITRINA.z;
  return (
    <group>
      <mesh position={[0, 0.02, -D / 2]} rotation={[-Math.PI / 2, 0, 0]} material={piso} receiveShadow>
        <planeGeometry args={[W * 2 - 0.3, D - 0.3]} />
      </mesh>
      {/* el pizarrón del menú y el estante de las tazas, en la pared del fondo */}
      <mesh position={[-1.4, 2.0, -D + 0.32]} material={menu}>
        <planeGeometry args={[2.2, 1.1]} />
      </mesh>
      <mesh position={[1.2, 1.6, -D + 0.4]} material={mate('#5B3A26', grupo)}>
        <boxGeometry args={[1.8, 0.05, 0.3]} />
      </mesh>
      {Array.from({length: 7}, (_, k) => (
        <mesh key={'t' + k} position={[0.5 + k * 0.23, 1.68, -D + 0.4]} material={mate(k % 2 ? '#FFFFFF' : '#E8B04A', grupo)}>
          <cylinderGeometry args={[0.06, 0.05, 0.12, 10]} />
        </mesh>
      ))}
      {/* la barra (donde iba la vitrina): madera con mesada clara */}
      <mesh position={[BX, 0.45, BZ]} material={mate('#6B4226', grupo)} castShadow receiveShadow>
        <boxGeometry args={[VITRINA.largo, 0.9, 0.8]} />
      </mesh>
      <mesh position={[BX, 0.92, BZ]} material={mate('#EDE6D6', grupo)} receiveShadow>
        <boxGeometry args={[VITRINA.largo + 0.04, 0.05, 0.86]} />
      </mesh>
      {/* la cafetera de espresso, con su vapor */}
      <group position={[BX - 1.0, 0.95, BZ - 0.1]}>
        <mesh position={[0, 0.3, 0]} material={mate('#C9CED3', grupo)} castShadow>
          <boxGeometry args={[0.9, 0.6, 0.5]} />
        </mesh>
        <mesh position={[0, 0.62, 0]} material={mate('#8E2A1E', grupo)}>
          <boxGeometry args={[0.92, 0.06, 0.52]} />
        </mesh>
        {[-0.22, 0.22].map((dx) => (
          <mesh key={dx} position={[dx, 0.12, 0.28]} material={mate('#2D2C30', grupo)}>
            <cylinderGeometry args={[0.06, 0.06, 0.1, 10]} />
          </mesh>
        ))}
        <Tacita x={-0.22} y={0.02} z={0.3} grupo={grupo} />
        {Array.from({length: 5}, (_, k) => {
          const t = ((frame + k * 12) % 60) / 60;
          return (
            <mesh key={'v' + k} position={[0.38 + Math.sin(frame / 10 + k) * 0.04, 0.4 + t * 0.9, 0.25]} scale={0.05 + t * 0.12} material={vapor}>
              <sphereGeometry args={[1, 8, 6]} />
            </mesh>
          );
        })}
      </group>
      {/* la vitrina de las medialunas, sobre la barra */}
      <group position={[BX + 0.7, 0.95, BZ + 0.05]}>
        <mesh position={[0, 0.2, 0]} material={vidrio}>
          <boxGeometry args={[1.3, 0.4, 0.6]} />
        </mesh>
        <mesh position={[0, 0.01, 0]} material={mate('#FFFFFF', grupo)}>
          <boxGeometry args={[1.25, 0.02, 0.55]} />
        </mesh>
        {[-0.45, -0.25, -0.05, 0.15, 0.35, -0.35, -0.15, 0.05, 0.25, 0.45].map((dx, k) => (
          <Medialuna key={k} x={dx} y={0.06} z={k < 5 ? -0.1 : 0.12} grupo={grupo} giro={k * 0.7} />
        ))}
      </group>
      {/* el barista, detrás de la barra, con su delantal */}
      <Persona x={BX + 0.05} z={BZ - 0.62} y={0.02} rumbo={-0.5 + Math.sin(frame / 30) * 0.2} k={2} ropa="#2D2C30" grupo={grupo} brazo={0.3 + 0.25 * Math.max(0, Math.sin(frame / 11))} />
      {a.llena && <Persona x={BX + 0.9} z={BZ - 0.75} y={0.02} rumbo={Math.sin(frame / 22 + 1) * 0.3} k={6} ropa="#2D2C30" grupo={grupo} />}
      {/* las mesitas con su café (en la vacía, solo una pareja) */}
      {MESAS.map(([x, z], k) => {
        const llena = a.llena || k === 0;
        return (
          <group key={k} position={[x, 0, z]}>
            <mesh position={[0, 0.74, 0]} material={mate('#F4F1EA', grupo)} castShadow receiveShadow>
              <cylinderGeometry args={[0.4, 0.4, 0.05, 20]} />
            </mesh>
            <mesh position={[0, 0.37, 0]} material={mate('#2D2C30', grupo)}>
              <cylinderGeometry args={[0.04, 0.04, 0.74, 6]} />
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
                <Tacita x={-0.14} y={0.77} z={0.05} grupo={grupo} />
                <Tacita x={0.12} y={0.77} z={-0.14} grupo={grupo} />
                <Medialuna x={-0.02} y={0.79} z={-0.18} grupo={grupo} />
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
      {/* los que esperan su café en la barra (en la llena) y la clienta que paga (la que deja la reseña) */}
      {(a.llena ? [[-1.9, -5.55], [-1.0, -5.4], [0.2, -5.5]] : []).map(([x, z], k) => (
        <Persona key={'e' + k} x={x} z={z} y={0.02} rumbo={Math.PI + Math.sin((frame + k * 19) / 30) * 0.15} k={k + 9} grupo={grupo} />
      ))}
      {!a.llena && <Persona x={MOSTRADOR.x - 0.75} z={MOSTRADOR.z + 0.62} y={0.02} rumbo={Math.PI - 0.6} k={5} ropa="#8A5FA8" grupo={grupo} brazo={a.cliente} />}
      <PlacaChica x={MOSTRADOR.x} y={MOSTRADOR.y} z={MOSTRADOR.z} giro={-0.12} s={a.mostrador} brillo={a.brillo} />
    </group>
  );
};

export const Cafeteria = crearLocal({Interior, Icono: Taza, vidrio: ['#56606A', '#FFD9A0'], vereda: true});
