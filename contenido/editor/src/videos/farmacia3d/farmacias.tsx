// Las dos farmacias de "Dos farmacias 3D" (7/11/2026), con el local del kit (../kit3d/local.tsx): Vitalis (la 1:
// atención de diez, precios justos y un farmacéutico que explica todo; 21 reseñas) a la izquierda y Farmalia (la 2:
// atención normal; 700 reseñas) a la derecha. Afuera, la cruz verde de neón gigante en el techo. Adentro, las
// estanterías del fondo llenas de cajitas, el mostrador largo con vitrina y el farmacéutico de guardapolvo (donde en la
// heladería iba la vitrina, así sirven las mismas tomas), tres góndolas (donde iban las mesas: ahí van las placas "o en
// las góndolas") y la caja con la placa.
import React, {useMemo} from 'react';
import {useCurrentFrame} from 'remotion';
import * as THREE from 'three';
import {azar, mate, type Grupo} from '../dosresto/mundo';
import {Persona} from '../dosresto/restos';
import {D, MOSTRADOR, PlacaChica, VITRINA, W} from '../helad3d/heladerias';
import {crearLocal, type EstiloLocal, type IconoProps, type InteriorProps} from '../kit3d/local';

export const VITALIS: EstiloLocal = {nombre: 'VITALIS', toldo: '#2FA36B', banda: '#145C3A', colores: ['#22C55E', '#FFFFFF']};
export const FARMALIA: EstiloLocal = {nombre: 'FARMALIA', toldo: '#2F6FD6', banda: '#173A75', colores: ['#22C55E', '#FFFFFF']};

// los colores de las cajitas de remedios y de cosmética
const CAJAS = ['#FFFFFF', '#E8453C', '#3FA9F5', '#FFD23F', '#7CE07A', '#FF9EC4', '#B566E8', '#F4A259', '#2F6BFF', '#F1F1F1'];

let texPiso: THREE.Texture | null = null;
const pisoFarmacia = () => {
  if (texPiso) return texPiso;
  const cv = document.createElement('canvas');
  cv.width = cv.height = 128;
  const c = cv.getContext('2d')!;
  c.fillStyle = '#F4F5F2';
  c.fillRect(0, 0, 128, 128);
  c.fillStyle = 'rgba(0,0,0,.05)';
  for (const k of [0, 64]) {
    c.fillRect(k, 0, 2, 128);
    c.fillRect(0, k, 128, 2);
  }
  texPiso = new THREE.CanvasTexture(cv);
  texPiso.colorSpace = THREE.SRGBColorSpace;
  texPiso.wrapS = texPiso.wrapT = THREE.RepeatWrapping;
  texPiso.repeat.set(10, 14);
  return texPiso;
};

// ---------- Un estante lleno de cajitas (posiciones fijas por semilla: sale igual en cada frame) ----------
const Estante: React.FC<{x: number; y: number; z: number; ancho: number; grupo: Grupo; k: number; fondo?: number}> = ({x, y, z, ancho, grupo, k, fondo = 0.34}) => {
  const cajas = useMemo(() => {
    const r = azar(211 + k * 17);
    const lista: [number, number, number, number, string][] = []; // x, ancho, alto, profundidad, color
    let px = -ancho / 2 + 0.04;
    while (px < ancho / 2 - 0.12) {
      const w = 0.09 + r() * 0.09;
      lista.push([px + w / 2, w, 0.12 + r() * 0.12, 0.12 + r() * 0.12, CAJAS[Math.floor(r() * CAJAS.length)]]);
      px += w + 0.015;
    }
    return lista;
  }, [ancho, k]);
  return (
    <group position={[x, y, z]}>
      <mesh position={[0, -0.02, 0]} material={mate('#E7E4DC', grupo)}>
        <boxGeometry args={[ancho, 0.04, fondo]} />
      </mesh>
      {cajas.map(([cx, w, h, d, color], i) => (
        <mesh key={i} position={[cx, h / 2, fondo / 2 - d / 2 - 0.02]} material={mate(color, grupo)}>
          <boxGeometry args={[w, h, d]} />
        </mesh>
      ))}
    </group>
  );
};

// ---------- La cruz verde de neón gigante del techo ----------
const Cruz: React.FC<IconoProps> = ({e, grupo}) => {
  const frame = useCurrentFrame();
  // titila de a ratos, como los carteles de neón de las farmacias
  const luz = 0.75 + 0.25 * Math.sin(frame / 7) * (Math.floor(frame / 45) % 3 === 0 ? 1 : 0.2);
  const neon = useMemo(() => {
    const m = mate(e.colores[0], grupo, {emissive: e.colores[0]}) as THREE.MeshLambertMaterial;
    return m;
  }, [e.colores, grupo]);
  neon.emissiveIntensity = luz * 0.85;
  const borde = mate(e.colores[1], grupo);
  return (
    <group>
      <mesh position={[0, 0.45, 0]} material={mate('#5A6066', grupo)}>
        <cylinderGeometry args={[0.07, 0.09, 0.9, 8]} />
      </mesh>
      <group position={[0, 2.25, 0]}>
        {/* el borde blanco de atrás */}
        <mesh position={[0, 0, -0.05]} material={borde} castShadow>
          <boxGeometry args={[1.2, 3.2, 0.32]} />
        </mesh>
        <mesh position={[0, 0, -0.05]} material={borde} castShadow>
          <boxGeometry args={[3.2, 1.2, 0.32]} />
        </mesh>
        {/* la cruz verde que brilla, de los dos lados */}
        <mesh position={[0, 0, 0]} material={neon}>
          <boxGeometry args={[0.95, 2.95, 0.44]} />
        </mesh>
        <mesh position={[0, 0, 0]} material={neon}>
          <boxGeometry args={[2.95, 0.95, 0.44]} />
        </mesh>
      </group>
    </group>
  );
};

// ---------- Adentro ----------
// las tres góndolas (donde en la heladería iban las mesas); la placa va arriba de cada una
export const GONDOLAS: [number, number][] = [[-2.25, -2.4], [0.35, -2.1], [2.45, -2.7]];
export const PLACA_GONDOLA = (k: number): [number, number, number] => [GONDOLAS[k][0] + 0.22, 0.773, GONDOLAS[k][1] + 0.05];

const Interior: React.FC<InteriorProps> = ({e, grupo, a}) => {
  const frame = useCurrentFrame();
  const piso = useMemo(() => mate('#ffffff', grupo, {map: pisoFarmacia()}), [grupo]);
  const vidrio = useMemo(() => new THREE.MeshLambertMaterial({color: '#E6F6FF', transparent: true, opacity: 0.28, depthWrite: false}), []);
  return (
    <group>
      <mesh position={[0, 0.02, -D / 2]} rotation={[-Math.PI / 2, 0, 0]} material={piso} receiveShadow>
        <planeGeometry args={[W * 2 - 0.3, D - 0.3]} />
      </mesh>
      {/* las estanterías del fondo, de punta a punta, llenas de cajitas */}
      <mesh position={[-0.3, 1.2, -D + 0.35]} material={mate('#F7F7F4', grupo)} receiveShadow>
        <boxGeometry args={[W * 2 - 0.9, 2.4, 0.08]} />
      </mesh>
      {[0.3, 0.85, 1.4, 1.95].map((y, k) => (
        <Estante key={k} x={-0.3} y={y} z={-D + 0.58} ancho={W * 2 - 1.0} grupo={grupo} k={k} />
      ))}
      {/* la cruz verde chica en la pared, arriba de las estanterías */}
      <group position={[-0.3, 2.75, -D + 0.42]}>
        <mesh material={mate(e.colores[0], grupo, {emissive: e.colores[0]})}>
          <boxGeometry args={[0.16, 0.48, 0.04]} />
        </mesh>
        <mesh material={mate(e.colores[0], grupo, {emissive: e.colores[0]})}>
          <boxGeometry args={[0.48, 0.16, 0.04]} />
        </mesh>
      </group>
      {/* el mostrador largo con la vitrina (donde iba la vitrina de los helados) */}
      <mesh position={[VITRINA.x, 0.42, VITRINA.z]} material={mate('#FFFFFF', grupo)} castShadow receiveShadow>
        <boxGeometry args={[VITRINA.largo, 0.84, 0.8]} />
      </mesh>
      <mesh position={[VITRINA.x, 0.86, VITRINA.z]} material={mate(e.toldo, grupo)}>
        <boxGeometry args={[VITRINA.largo + 0.04, 0.05, 0.84]} />
      </mesh>
      <Estante x={VITRINA.x} y={0.885} z={VITRINA.z} ancho={VITRINA.largo - 0.2} grupo={grupo} k={9} fondo={0.6} />
      <mesh position={[VITRINA.x, 1.06, VITRINA.z]} material={vidrio}>
        <boxGeometry args={[VITRINA.largo - 0.1, 0.36, 0.7]} />
      </mesh>
      {/* la franja verde del frente del mostrador */}
      <mesh position={[VITRINA.x, 0.42, VITRINA.z + 0.405]} material={mate(e.toldo, grupo)}>
        <boxGeometry args={[VITRINA.largo, 0.12, 0.01]} />
      </mesh>
      {/* el farmacéutico de guardapolvo (y la farmacéutica cuando está llena) */}
      <Persona x={VITRINA.x - 0.5} z={VITRINA.z - 0.8} y={0.02} rumbo={Math.sin(frame / 28) * 0.25} k={2} ropa="#FFFFFF" grupo={grupo} />
      {a.llena && <Persona x={VITRINA.x + 1.2} z={VITRINA.z - 0.8} y={0.02} rumbo={Math.sin(frame / 22 + 1) * 0.3} k={6} ropa="#FFFFFF" grupo={grupo} />}
      {/* las góndolas, con la placa arriba de cada una */}
      {GONDOLAS.map(([x, z], k) => (
        <group key={k} position={[x, 0, z]}>
          {/* abierta al frente: fondo, costados, zócalo y tapa, y dos estantes con productos a la vista */}
          <mesh position={[0, 0.375, -0.22]} material={mate('#F4F4F1', grupo)} castShadow receiveShadow>
            <boxGeometry args={[0.95, 0.75, 0.06]} />
          </mesh>
          {[-1, 1].map((l) => (
            <mesh key={l} position={[l * 0.455, 0.375, 0]} material={mate('#F4F4F1', grupo)} castShadow>
              <boxGeometry args={[0.04, 0.75, 0.5]} />
            </mesh>
          ))}
          <mesh position={[0, 0.04, 0]} material={mate(e.toldo, grupo)}>
            <boxGeometry args={[0.95, 0.08, 0.5]} />
          </mesh>
          <mesh position={[0, 0.75, 0]} material={mate('#FFFFFF', grupo)} castShadow receiveShadow>
            <boxGeometry args={[0.95, 0.04, 0.5]} />
          </mesh>
          <Estante x={0} y={0.1} z={0.02} ancho={0.86} grupo={grupo} k={20 + k} fondo={0.4} />
          <Estante x={0} y={0.42} z={0.02} ancho={0.86} grupo={grupo} k={30 + k} fondo={0.4} />
          <PlacaChica x={PLACA_GONDOLA(k)[0] - x} y={0.773} z={PLACA_GONDOLA(k)[2] - z} giro={0.2 - k * 0.2} s={Math.min(1, Math.max(0, a.placas * 3 - k))} brillo={a.brillo} />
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
      {/* los clientes en el mostrador */}
      {(a.llena ? [[-2.1, -5.55], [-1.2, -5.4], [-0.2, -5.6], [0.7, -5.45], [-1.7, -4.7], [-0.6, -4.6]] : [[-1.3, -5.5]]).map(([x, z], k) => (
        <Persona key={k} x={x} z={z} y={0.02} rumbo={Math.PI + Math.sin((frame + k * 19) / 30) * 0.15} k={k + (a.llena ? 9 : 4)} grupo={grupo} />
      ))}
      {/* la clienta de la caja (la que deja la reseña) */}
      {!a.llena && <Persona x={MOSTRADOR.x - 0.75} z={MOSTRADOR.z + 0.62} y={0.02} rumbo={Math.PI - 0.6} k={5} ropa="#8A5FA8" grupo={grupo} brazo={a.cliente} />}
      <PlacaChica x={MOSTRADOR.x} y={MOSTRADOR.y} z={MOSTRADOR.z} giro={-0.12} s={a.mostrador} brillo={a.brillo} />
    </group>
  );
};

export const Farmacia = crearLocal({Interior, Icono: Cruz, vidrio: ['#5D6A72', '#FFF1D6']});
