// Las dos pizzerías de "Dos pizzerías 3D" (7/11/2026), con el local del kit (../kit3d/local.tsx): Fornalia (la 1:
// pizza a la piedra con masa casera; 27 reseñas) a la izquierda y Pizzarama (la 2: pizza normal; 800 reseñas) a la
// derecha. Afuera, una porción gigante en el techo y mesitas en la vereda. Adentro, el horno a leña con el fuego, el
// mostrador con las pizzas y el pizzero (donde en la heladería iba la vitrina, así sirven las mismas tomas), las mesas
// con mantel a cuadros y su pizza (las mismas de la heladería: ahí van las placas) y la caja con la placa.
import React, {useMemo} from 'react';
import {useCurrentFrame} from 'remotion';
import * as THREE from 'three';
import {mate, type Grupo} from '../dosresto/mundo';
import {Persona} from '../dosresto/restos';
import {D, MESAS, MOSTRADOR, PLACA_MESA, PlacaChica, VITRINA, W} from '../helad3d/heladerias';
import {crearLocal, type EstiloLocal, type IconoProps, type InteriorProps} from '../kit3d/local';

export {MESAS, PLACA_MESA};
export const FORNALIA: EstiloLocal = {nombre: 'FORNALIA', toldo: '#C0392B', banda: '#5C1D16', colores: ['#F6C445', '#C4342D']};
export const PIZZARAMA: EstiloLocal = {nombre: 'PIZZARAMA', toldo: '#2E7D4F', banda: '#16402A', colores: ['#F6C445', '#C4342D']};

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
      c.fillStyle = '#C98B56';
      c.fillRect(0, 0, 256, 256);
      for (let y = 0; y < 256; y += 32) {
        c.fillStyle = 'rgba(90,45,15,.18)';
        c.fillRect(0, y, 256, 2);
        for (let x = (y / 32) % 2 ? 0 : 64; x < 256; x += 128) c.fillRect(x, y, 2, 32);
        c.fillStyle = 'rgba(255,225,180,.08)';
        c.fillRect(0, y + 4, 256, 24);
      }
    },
    [3, 4],
  ));
let texMantel: THREE.Texture | null = null;
const mantel = () =>
  (texMantel ??= lienzo(
    64,
    64,
    (c) => {
      c.fillStyle = '#FFFFFF';
      c.fillRect(0, 0, 64, 64);
      c.fillStyle = 'rgba(200,40,40,.85)';
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2 === 0) c.fillRect(i * 16, j * 16, 16, 16);
    },
    [2, 2],
  ));

// ---------- Una pizza redonda (masa, salsa, queso y rodajas de pepperoni) ----------
const Pizza: React.FC<{x: number; y: number; z: number; r?: number; grupo: Grupo; giro?: number}> = ({x, y, z, r = 0.2, grupo, giro = 0}) => (
  <group position={[x, y, z]} rotation={[0, giro, 0]}>
    <mesh material={mate('#D9A35B', grupo)}>
      <cylinderGeometry args={[r, r, 0.03, 20]} />
    </mesh>
    <mesh position={[0, 0.018, 0]} material={mate('#F6D26B', grupo)}>
      <cylinderGeometry args={[r * 0.86, r * 0.86, 0.012, 20]} />
    </mesh>
    {[[0.4, 0.2], [-0.35, 0.3], [0.1, -0.45], [-0.3, -0.25], [0.45, -0.25]].map(([a, b], k) => (
      <mesh key={k} position={[a * r, 0.027, b * r]} material={mate('#C4342D', grupo)}>
        <cylinderGeometry args={[r * 0.15, r * 0.15, 0.008, 10]} />
      </mesh>
    ))}
  </group>
);

// ---------- La porción gigante del techo ----------
const Porcion: React.FC<IconoProps> = ({e, grupo}) => {
  const forma = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-1.15, 1.55);
    s.lineTo(1.15, 1.55);
    s.lineTo(0, -1.45);
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, {depth: 0.26, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 2});
    g.translate(0, 0, -0.13);
    return g;
  }, []);
  const [queso, pepperoni] = e.colores;
  return (
    <group>
      <mesh position={[0, 0.45, 0]} material={mate('#5A6066', grupo)}>
        <cylinderGeometry args={[0.07, 0.09, 0.9, 8]} />
      </mesh>
      <group position={[0, 2.35, 0]} rotation={[0.12, 0, 0]}>
        <mesh geometry={forma} material={mate(queso, grupo)} castShadow />
        {/* el borde de masa, arriba */}
        <mesh position={[0, 1.62, 0]} rotation={[0, 0, Math.PI / 2]} material={mate('#C98A4B', grupo)} castShadow>
          <capsuleGeometry args={[0.24, 2.2, 6, 12]} />
        </mesh>
        {/* el pepperoni, de los dos lados */}
        {[1, -1].map((l) =>
          [[-0.45, 0.85], [0.42, 0.95], [0, 0.25], [-0.12, -0.5]].map(([x, y], k) => (
            <mesh key={l + '-' + k} position={[x, y, l * 0.19]} rotation={[Math.PI / 2, 0, 0]} material={mate(pepperoni, grupo)}>
              <cylinderGeometry args={[0.2, 0.2, 0.06, 16]} />
            </mesh>
          )),
        )}
        {[1, -1].map((l) => (
          <mesh key={'h' + l} position={[0.22, 0.55, l * 0.2]} rotation={[Math.PI / 2, 0, 0.6]} scale={[1, 1, 0.5]} material={mate('#3E9B4F', grupo)}>
            <cylinderGeometry args={[0.1, 0.1, 0.04, 8]} />
          </mesh>
        ))}
      </group>
    </group>
  );
};

// ---------- Adentro ----------
const Interior: React.FC<InteriorProps> = ({e, grupo, a}) => {
  const frame = useCurrentFrame();
  const piso = useMemo(() => mate('#ffffff', grupo, {map: madera()}), [grupo]);
  const tela = useMemo(() => mate('#ffffff', grupo, {map: mantel()}), [grupo]);
  // el fuego del horno, que titila
  const fuego = useMemo(() => mate('#FF8A2A', grupo, {emissive: '#FF6A00'}) as THREE.MeshLambertMaterial, [grupo]);
  fuego.emissiveIntensity = 0.75 + 0.25 * Math.sin(frame / 3) * Math.sin(frame / 7 + 1);
  const baja = (k: number) => (((frame + k * 23) % 80) < 14 ? 0.45 : 0);
  return (
    <group>
      <mesh position={[0, 0.02, -D / 2]} rotation={[-Math.PI / 2, 0, 0]} material={piso} receiveShadow>
        <planeGeometry args={[W * 2 - 0.3, D - 0.3]} />
      </mesh>
      {/* el horno a leña del fondo: la base, la cúpula de ladrillo, la boca con el fuego y la chimenea */}
      <group position={[-1.6, 0, -D + 1.15]}>
        <mesh position={[0, 0.4, 0]} material={mate('#8E8A84', grupo)} castShadow receiveShadow>
          <boxGeometry args={[2.0, 0.8, 1.6]} />
        </mesh>
        <mesh position={[0, 0.8, 0]} scale={[1, 0.8, 1]} material={mate('#B5523B', grupo)} castShadow>
          <sphereGeometry args={[0.95, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
        </mesh>
        <mesh position={[0, 0.95, 0.72]} material={mate('#2A1E1A', grupo)}>
          <boxGeometry args={[0.7, 0.42, 0.25]} />
        </mesh>
        <mesh position={[0, 0.92, 0.8]} material={fuego}>
          <boxGeometry args={[0.5, 0.26, 0.12]} />
        </mesh>
        <mesh position={[0.35, 2.0, -0.3]} material={mate('#7A3A2A', grupo)}>
          <cylinderGeometry args={[0.14, 0.16, 1.6, 10]} />
        </mesh>
      </group>
      {/* la leña apilada al lado */}
      {[0, 1, 2].map((fila) =>
        [0, 1, 2].map((k) => (
          <mesh key={fila + '-' + k} position={[0.25 + k * 0.17 + (fila % 2) * 0.08, 0.1 + fila * 0.15, -D + 0.6]} rotation={[0, 0, Math.PI / 2]} material={mate('#8B5A3C', grupo)}>
            <cylinderGeometry args={[0.07, 0.07, 0.5, 8]} />
          </mesh>
        )),
      )}
      {/* el mostrador con las pizzas (donde iba la vitrina) */}
      <mesh position={[VITRINA.x, 0.3, VITRINA.z]} material={mate('#EFE3CB', grupo)} castShadow receiveShadow>
        <boxGeometry args={[VITRINA.largo, 0.6, 0.85]} />
      </mesh>
      <mesh position={[VITRINA.x, 0.62, VITRINA.z]} material={mate('#8B5A3C', grupo)} receiveShadow>
        <boxGeometry args={[VITRINA.largo + 0.04, 0.05, 0.9]} />
      </mesh>
      {[-1.4, -0.1, 1.2].map((dx, k) => (
        <group key={k}>
          <mesh position={[VITRINA.x + dx, 0.655, VITRINA.z]} material={mate('#B98A5E', grupo)}>
            <cylinderGeometry args={[0.36, 0.36, 0.02, 20]} />
          </mesh>
          <Pizza x={VITRINA.x + dx} y={0.68} z={VITRINA.z} r={0.32} grupo={grupo} giro={k} />
        </group>
      ))}
      {/* el pizzero, de blanco y con gorro */}
      <Persona x={VITRINA.x - 0.4} z={VITRINA.z - 0.85} y={0.02} rumbo={Math.sin(frame / 28) * 0.25} k={2} ropa="#F4F2EC" grupo={grupo} />
      <mesh position={[VITRINA.x - 0.4, 0.02 + 1.3, VITRINA.z - 0.85]} material={mate('#FFFFFF', grupo)}>
        <cylinderGeometry args={[0.14, 0.12, 0.2, 12]} />
      </mesh>
      {a.llena && <Persona x={VITRINA.x + 1.2} z={VITRINA.z - 0.85} y={0.02} rumbo={Math.sin(frame / 22 + 1) * 0.3} k={6} ropa="#F4F2EC" grupo={grupo} />}
      {/* las mesas con mantel a cuadros y su pizza (en la vacía, solo una pareja) */}
      {MESAS.map(([x, z], k) => (
        <group key={k} position={[x, 0, z]}>
          <mesh position={[0, 0.74, 0]} material={tela} castShadow receiveShadow>
            <cylinderGeometry args={[0.42, 0.42, 0.06, 20]} />
          </mesh>
          <mesh position={[0, 0.37, 0]} material={mate('#3A3A40', grupo)}>
            <cylinderGeometry args={[0.05, 0.05, 0.74, 6]} />
          </mesh>
          {[0, 1].map((s) => {
            const ang = s * Math.PI + 0.5 + k * 0.4;
            const px = Math.sin(ang) * 0.62, pz = Math.cos(ang) * 0.62;
            const sentado = a.llena || k === 0;
            return (
              <group key={s}>
                <mesh position={[px * 1.05, 0.24, pz * 1.05]} material={mate(e.toldo, grupo)} castShadow>
                  <boxGeometry args={[0.32, 0.48, 0.32]} />
                </mesh>
                {sentado && <Persona x={px} z={pz} y={0.1} rumbo={ang + Math.PI} k={k * 2 + s + (a.llena ? 3 : 0)} grupo={grupo} sentado brazo={baja(k * 2 + s)} />}
              </group>
            );
          })}
          {(a.llena || k === 0) && <Pizza x={-0.1} y={0.785} z={-0.08} r={0.2} grupo={grupo} giro={k} />}
          <PlacaChica x={PLACA_MESA(k)[0] - x} y={0.775} z={PLACA_MESA(k)[2] - z} giro={0.3 - k * 0.25} s={Math.min(1, Math.max(0, a.placas * 3 - k))} brillo={a.brillo} />
        </group>
      ))}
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
      {/* los clientes esperando en el mostrador */}
      {(a.llena ? [[-2.1, -5.55], [-1.2, -5.4], [-0.2, -5.6], [0.7, -5.45], [-1.7, -4.7], [-0.6, -4.6]] : [[-1.3, -5.5]]).map(([x, z], k) => (
        <Persona key={k} x={x} z={z} y={0.02} rumbo={Math.PI + Math.sin((frame + k * 19) / 30) * 0.15} k={k + (a.llena ? 9 : 4)} grupo={grupo} />
      ))}
      {/* la clienta de la caja (la que deja la reseña) */}
      {!a.llena && <Persona x={MOSTRADOR.x - 0.75} z={MOSTRADOR.z + 0.62} y={0.02} rumbo={Math.PI - 0.6} k={5} ropa="#8A5FA8" grupo={grupo} brazo={a.cliente} />}
      <PlacaChica x={MOSTRADOR.x} y={MOSTRADOR.y} z={MOSTRADOR.z} giro={-0.12} s={a.mostrador} brillo={a.brillo} />
    </group>
  );
};

export const Pizzeria = crearLocal({Interior, Icono: Porcion, vidrio: ['#56606A', '#FFC978'], vereda: true});
