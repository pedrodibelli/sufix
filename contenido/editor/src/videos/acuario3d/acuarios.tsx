// Los dos acuarios de "Dos acuarios 3D" (7/11/2026), en los mismos lugares que las heladerías y los restaurantes:
// Aguaviva (el 1: peces sanos, plantas naturales y un dueño que asesora; 18 reseñas) a la izquierda y Peceland (el 2:
// peces comunes; 500 reseñas) a la derecha. Afuera, el toldo, el cartel y un pez gigante en el techo (se reconoce de
// lejos); la vidriera brilla azul. Adentro, la pared de peceras con los peces que nadan, la pecera grande del medio con
// burbujas (donde en la heladería iba la vitrina, así sirven las mismas tomas), tres peceras sobre pedestales (donde
// iban las mesas, y ahí van las placas "al lado de las peceras") y el mostrador con la placa.
import React, {useMemo} from 'react';
import {useCurrentFrame} from 'remotion';
import * as THREE from 'three';
import {azar, mate, type Grupo} from '../dosresto/mundo';
import {Persona} from '../dosresto/restos';
import {MOSTRADOR, PlacaChica, VITRINA, W, D} from '../helad3d/heladerias';
import {crearLocal, type EstiloLocal, type IconoProps, type InteriorProps} from '../kit3d/local';

export {MOSTRADOR, VITRINA};

export const AGUAVIVA: EstiloLocal = {nombre: 'AGUAVIVA', toldo: '#2B8FC9', banda: '#15456B', colores: ['#FF7A1A', '#FFFFFF']}; // pez payaso
export const PECELAND: EstiloLocal = {nombre: 'PECELAND', toldo: '#E8A23A', banda: '#6B3F12', colores: ['#2F6BFF', '#FFD23F']}; // cirujano azul

// los peces de las peceras
const COLORES_PEZ = ['#FF7A1A', '#FFD23F', '#E8453C', '#3FA9F5', '#B566E8', '#FF9EC4', '#7CE07A', '#FFFFFF'];

// ---------- Lo que se repite ----------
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
let texPisoAcuario: THREE.Texture | null = null;
const pisoAcuario = () =>
  (texPisoAcuario ??= lienzo(
    128,
    128,
    (c) => {
      c.fillStyle = '#E4EBEE';
      c.fillRect(0, 0, 128, 128);
      c.fillStyle = 'rgba(40,80,110,.07)';
      for (const k of [0, 64]) {
        c.fillRect(k, 0, 2, 128);
        c.fillRect(0, k, 128, 2);
      }
      c.fillStyle = 'rgba(255,255,255,.35)';
      c.fillRect(4, 4, 56, 56);
      c.fillRect(68, 68, 56, 56);
    },
    [10, 14],
  ));

// el agua de una pecera: azul que brilla (no transparente: los peces nadan pegados al vidrio de adelante)
const aguas = new Map<string, THREE.MeshLambertMaterial>();
const agua = (grupo: Grupo, tono = '#2E9BD6') => {
  const k = grupo + tono;
  if (!aguas.has(k)) {
    const m = mate(tono, grupo, {emissive: '#3FB4F2'}) as THREE.MeshLambertMaterial;
    m.emissiveIntensity = 0.55;
    aguas.set(k, m);
  }
  return aguas.get(k)!;
};
const vidrioPecera = new THREE.MeshLambertMaterial({color: '#D6F3FF', transparent: true, opacity: 0.22, depthWrite: false});

// ---------- Un pez chiquito (cuerpo, cola y un ojo) ----------
const Pez: React.FC<{x: number; y: number; z: number; color: string; tam?: number; mira: 1 | -1; grupo: Grupo}> = ({x, y, z, color, tam = 1, mira, grupo}) => (
  <group position={[x, y, z]} scale={[tam * mira, tam, tam]}>
    <mesh scale={[0.1, 0.06, 0.035]} material={mate(color, grupo)}>
      <sphereGeometry args={[1, 10, 8]} />
    </mesh>
    <mesh position={[-0.11, 0, 0]} rotation={[0, 0, -Math.PI / 2]} scale={[1, 1, 0.4]} material={mate(color, grupo)}>
      <coneGeometry args={[0.05, 0.07, 6]} />
    </mesh>
    <mesh position={[0.055, 0.015, 0.03]} material={mate('#141414', grupo)}>
      <sphereGeometry args={[0.012, 6, 5]} />
    </mesh>
  </group>
);

// ---------- Una pecera: vidrio, agua, piedritas, plantas y los peces que van y vienen ----------
const Pecera: React.FC<{x: number; y: number; z: number; ancho: number; alto: number; fondo: number; grupo: Grupo; k: number; peces?: number; burbujas?: boolean}> = ({x, y, z, ancho, alto, fondo, grupo, k, peces = 3, burbujas}) => {
  const frame = useCurrentFrame();
  const r = useMemo(() => azar(97 + k * 13), [k]);
  const datos = useMemo(
    () =>
      Array.from({length: peces}, () => ({
        color: COLORES_PEZ[Math.floor(r() * COLORES_PEZ.length)],
        y: 0.25 + r() * 0.55,
        fase: r() * 6.28,
        vel: 0.025 + r() * 0.03,
        tam: 0.8 + r() * 0.6,
        zf: r() * 0.25,
      })),
    [r, peces],
  );
  const plantas = useMemo(() => Array.from({length: 3}, (_, i) => ({px: (i - 1) * ancho * 0.32 + (r() - 0.5) * 0.1, h: alto * (0.35 + r() * 0.35)})), [r, ancho, alto]);
  return (
    <group position={[x, y, z]}>
      {/* el agua y la tapa con la luz */}
      <mesh position={[0, alto / 2, -0.01]} material={agua(grupo)}>
        <boxGeometry args={[ancho - 0.04, alto - 0.04, fondo - 0.06]} />
      </mesh>
      <mesh position={[0, alto + 0.02, 0]} material={mate('#2F3438', grupo)}>
        <boxGeometry args={[ancho + 0.02, 0.05, fondo + 0.02]} />
      </mesh>
      <mesh position={[0, 0.025, 0]} material={mate('#C9B38A', grupo)}>
        <boxGeometry args={[ancho - 0.05, 0.05, fondo - 0.07]} />
      </mesh>
      {/* plantas */}
      {plantas.map((p, i) => (
        <mesh key={i} position={[p.px, 0.05 + p.h / 2, fondo / 2 - 0.08]} material={mate(i % 2 ? '#3E9B4F' : '#58B85E', grupo)}>
          <coneGeometry args={[0.05, p.h, 5]} />
        </mesh>
      ))}
      {/* los peces, contra el vidrio de adelante */}
      {datos.map((p, i) => {
        const ida = Math.sin(frame * p.vel + p.fase);
        const px = ida * (ancho / 2 - 0.15);
        const mira = Math.cos(frame * p.vel + p.fase) >= 0 ? 1 : -1;
        return <Pez key={i} x={px} y={p.y * alto} z={fondo / 2 - 0.035 - p.zf * 0.02} color={p.color} tam={p.tam} mira={mira as 1 | -1} grupo={grupo} />;
      })}
      {/* burbujas que suben */}
      {burbujas &&
        [0, 1, 2, 3, 4, 5].map((i) => {
          const t = ((frame + i * 11) % 60) / 60;
          return (
            <mesh key={'b' + i} position={[ancho * 0.36 + Math.sin(frame / 7 + i) * 0.02, 0.08 + t * (alto - 0.15), fondo / 2 - 0.05]} material={mate('#E8F8FF', grupo)}>
              <sphereGeometry args={[0.018 + (i % 3) * 0.006, 6, 5]} />
            </mesh>
          );
        })}
      {/* el vidrio */}
      <mesh position={[0, alto / 2, 0]} material={vidrioPecera}>
        <boxGeometry args={[ancho, alto, fondo]} />
      </mesh>
    </group>
  );
};

// ---------- El pez gigante del techo (el local lo pone arriba, lo escala y lo hace girar) ----------
const PezGigante: React.FC<IconoProps> = ({e, grupo}) => {
  const frame = useCurrentFrame();
  const [cuerpo, raya] = e.colores;
  const cola = Math.sin(frame / 5) * 0.25;
  return (
    <group>
      <mesh position={[0, 0.45, 0]} material={mate('#5A6066', grupo)}>
        <cylinderGeometry args={[0.07, 0.09, 0.9, 8]} />
      </mesh>
      <group position={[0, 1.75 + Math.sin(frame / 18) * 0.08, 0]}>
        <mesh scale={[1.35, 0.85, 0.45]} material={mate(cuerpo, grupo)} castShadow>
          <sphereGeometry args={[1, 24, 16]} />
        </mesh>
        {[-0.35, 0.45].map((x) => (
          <mesh key={x} position={[x, 0, 0]} scale={[0.16, 0.8 * Math.sqrt(1 - (x / 1.35) ** 2), 0.43 * Math.sqrt(1 - (x / 1.35) ** 2) + 0.02]} material={mate(raya, grupo)}>
            <sphereGeometry args={[1, 16, 12]} />
          </mesh>
        ))}
        <group position={[-1.25, 0, 0]} rotation={[0, cola, 0]}>
          <mesh position={[-0.35, 0, 0]} rotation={[0, 0, -Math.PI / 2]} scale={[1, 1, 0.3]} material={mate(raya === '#FFD23F' ? raya : cuerpo, grupo)} castShadow>
            <coneGeometry args={[0.6, 0.8, 16]} />
          </mesh>
        </group>
        <mesh position={[0.1, 0.78, 0]} rotation={[0, 0, 0.5]} scale={[1, 1, 0.22]} material={mate(cuerpo, grupo)}>
          <coneGeometry args={[0.38, 0.6, 12]} />
        </mesh>
        {[1, -1].map((l) => (
          <group key={l} position={[0.85, 0.18, l * 0.36]}>
            <mesh material={mate('#FFFFFF', grupo)}>
              <sphereGeometry args={[0.17, 14, 10]} />
            </mesh>
            <mesh position={[0.07, 0, l * 0.1]} material={mate('#141414', grupo)}>
              <sphereGeometry args={[0.09, 10, 8]} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
};

// ---------- Adentro ----------
// las tres peceras sobre pedestales (donde en la heladería iban las mesas); la placa va al lado de cada pecera
export const PEDESTALES: [number, number][] = [[-2.25, -2.4], [0.35, -2.1], [2.45, -2.7]];
export const PLACA_PEDESTAL = (k: number): [number, number, number] => [PEDESTALES[k][0] + 0.24, 0.603, PEDESTALES[k][1] + 0.1];

const Interior: React.FC<InteriorProps> = ({e, grupo, a}) => {
  const frame = useCurrentFrame();
  const piso = useMemo(() => mate('#ffffff', grupo, {map: pisoAcuario()}), [grupo]);
  return (
    <group>
      <mesh position={[0, 0.02, -D / 2]} rotation={[-Math.PI / 2, 0, 0]} material={piso} receiveShadow>
        <planeGeometry args={[W * 2 - 0.3, D - 0.3]} />
      </mesh>
      {/* la pared del fondo: un rack de peceras de tres pisos */}
      {[0, 1, 2].map((fila) => (
        <group key={fila}>
          <mesh position={[-0.3, 0.12 + fila * 0.72, -D + 0.55]} material={mate('#3A3F45', grupo)}>
            <boxGeometry args={[W * 2 - 0.9, 0.06, 0.62]} />
          </mesh>
          {[0, 1, 2, 3, 4].map((c) => (
            <Pecera key={c} x={-2.85 + c * 1.27} y={0.15 + fila * 0.72} z={-D + 0.55} ancho={1.18} alto={0.55} fondo={0.5} grupo={grupo} k={fila * 5 + c} peces={3} />
          ))}
        </group>
      ))}
      {[-3.4, 2.7].map((x) => (
        <mesh key={x} position={[x, 1.1, -D + 0.55]} material={mate('#3A3F45', grupo)}>
          <boxGeometry args={[0.06, 2.2, 0.62]} />
        </mesh>
      ))}
      {/* la pecera grande del medio, sobre su mueble, con burbujas (donde iba la vitrina) */}
      <mesh position={[VITRINA.x, 0.2, VITRINA.z]} material={mate(e.banda, grupo)} castShadow receiveShadow>
        <boxGeometry args={[VITRINA.largo, 0.4, 0.85]} />
      </mesh>
      <Pecera x={VITRINA.x} y={0.4} z={VITRINA.z} ancho={VITRINA.largo - 0.1} alto={0.6} fondo={0.75} grupo={grupo} k={40} peces={9} burbujas />
      {/* el dueño, atrás de la pecera grande, con la redecita */}
      <Persona x={VITRINA.x - 0.6} z={VITRINA.z - 0.85} y={0.02} rumbo={Math.sin(frame / 28) * 0.25} k={2} ropa={e.toldo} grupo={grupo} />
      <group position={[VITRINA.x - 0.35, 0.9, VITRINA.z - 0.6]} rotation={[0.6 + Math.sin(frame / 16) * 0.15, 0, 0.3]}>
        <mesh position={[0, 0.25, 0]} material={mate('#8A6A4A', grupo)}>
          <cylinderGeometry args={[0.012, 0.012, 0.5, 5]} />
        </mesh>
        <mesh position={[0, 0.52, 0]} material={mate('#2D7F5E', grupo)}>
          <torusGeometry args={[0.07, 0.008, 5, 12]} />
        </mesh>
      </group>
      {a.llena && <Persona x={VITRINA.x + 1.2} z={VITRINA.z - 0.85} y={0.02} rumbo={Math.sin(frame / 22 + 1) * 0.3} k={6} ropa={e.toldo} grupo={grupo} />}
      {/* las peceras sobre pedestales, con la placa al lado de cada una */}
      {PEDESTALES.map(([x, z], k) => (
        <group key={k} position={[x, 0, z]}>
          <mesh position={[0, 0.3, 0]} material={mate('#F4F6F7', grupo)} castShadow receiveShadow>
            <boxGeometry args={[0.95, 0.6, 0.55]} />
          </mesh>
          <Pecera x={-0.14} y={0.6} z={0} ancho={0.6} alto={0.42} fondo={0.42} grupo={grupo} k={50 + k} peces={2} />
          <PlacaChica x={PLACA_PEDESTAL(k)[0] - x} y={0.603} z={PLACA_PEDESTAL(k)[2] - z} giro={0.2 - k * 0.2} s={Math.min(1, Math.max(0, a.placas * 3 - k))} brillo={a.brillo} />
        </group>
      ))}
      {/* el mostrador con la caja y la placa */}
      <mesh position={[2.62, 0.4, MOSTRADOR.z - 0.24]} material={mate(e.toldo, grupo)} castShadow receiveShadow>
        <boxGeometry args={[1.5, 0.8, 0.9]} />
      </mesh>
      <mesh position={[2.62, 0.835, MOSTRADOR.z - 0.24]} material={mate('#EDE6D6', grupo)} receiveShadow>
        <boxGeometry args={[1.6, 0.07, 1.0]} />
      </mesh>
      <mesh position={[2.95, 0.99, MOSTRADOR.z - 0.38]} rotation={[-0.3, 0, 0]} material={mate('#2D2C30', grupo)}>
        <boxGeometry args={[0.46, 0.24, 0.34]} />
      </mesh>
      {/* los clientes mirando la pecera grande */}
      {(a.llena ? [[-2.1, -5.55], [-1.2, -5.4], [-0.2, -5.6], [0.7, -5.45], [-1.7, -4.7], [-0.6, -4.6]] : [[-1.3, -5.5]]).map(([x, z], k) => (
        <Persona key={k} x={x} z={z} y={0.02} rumbo={Math.PI + Math.sin((frame + k * 19) / 30) * 0.15} k={k + (a.llena ? 9 : 4)} grupo={grupo} />
      ))}
      {/* la clienta del mostrador (la que deja la reseña) */}
      {!a.llena && <Persona x={MOSTRADOR.x - 0.75} z={MOSTRADOR.z + 0.62} y={0.02} rumbo={Math.PI - 0.6} k={5} ropa="#8A5FA8" grupo={grupo} brazo={a.cliente} />}
      <PlacaChica x={MOSTRADOR.x} y={MOSTRADOR.y} z={MOSTRADOR.z} giro={-0.12} s={a.mostrador} brillo={a.brillo} />
    </group>
  );
};

// ---------- Un acuario en la esquina: la fachada del kit, con la vidriera azul de las peceras ----------
export const Acuario = crearLocal({Interior, Icono: PezGigante, vidrio: ['#2E6F95', '#5CC6FF']});
