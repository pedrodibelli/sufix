// Los dos gimnasios de "Dos gimnasios 3D" (7/11/2026, de las ideas de Claude), con el local del kit (../kit3d/local.tsx):
// Templo Fit (el 1: profes que te corrigen todo y máquinas nuevas; 22 reseñas) a la izquierda y Power Gym (el 2: un
// gimnasio normal; 700 reseñas) a la derecha. Afuera, una mancuerna gigante en el techo. Adentro, el piso de goma, el
// espejo del fondo con el estante de mancuernas, el que entrena con el profe al lado corrigiéndolo (donde en la
// heladería iba la vitrina, así sirven las mismas tomas), las cintas de correr del frente mirando a la calle (con la
// placa en el tablero de cada una: "o en cada máquina") y la recepción con la placa, donde paga el socio nuevo.
import React, {useMemo} from 'react';
import {useCurrentFrame} from 'remotion';
import * as THREE from 'three';
import {mate, type Grupo} from '../dosresto/mundo';
import {Persona} from '../dosresto/restos';
import {D, MESAS as LUGARES, MOSTRADOR, PlacaChica, VITRINA, W} from '../helad3d/heladerias';
import {crearLocal, type EstiloLocal, type IconoProps, type InteriorProps} from '../kit3d/local';

export const TEMPLO: EstiloLocal = {nombre: 'TEMPLO FIT', toldo: '#1C1C1E', banda: '#0B0B0C', colores: ['#FFC928', '#C9CED3']};
export const POWER: EstiloLocal = {nombre: 'POWER GYM', toldo: '#C62828', banda: '#5A0E0E', colores: ['#1C1C1E', '#C9CED3']};

// las cintas de correr, donde en la heladería iban las mesas; la placa va en el tablero de cada una
export const MESAS: [number, number][] = LUGARES.map(([x, z]) => [x, z]);
export const PLACA_MESA = (k: number): [number, number, number] => [MESAS[k][0] + 0.05, 1.16, MESAS[k][1] + 0.68];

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
// el piso de goma, en placas
let texGoma: THREE.Texture | null = null;
const goma = () =>
  (texGoma ??= lienzo(
    64,
    64,
    (c) => {
      c.fillStyle = '#3A3D43';
      c.fillRect(0, 0, 64, 64);
      c.fillStyle = 'rgba(0,0,0,.35)';
      c.fillRect(0, 0, 64, 2);
      c.fillRect(0, 0, 2, 64);
      for (let k = 0; k < 40; k++) {
        c.fillStyle = `rgba(255,255,255,${0.03 + (k % 3) * 0.02})`;
        c.fillRect((k * 37) % 64, (k * 23) % 64, 2, 2);
      }
    },
    [7, 10],
  ));
let texEspejo: THREE.Texture | null = null;
const espejo = () =>
  (texEspejo ??= lienzo(256, 128, (c) => {
    const g = c.createLinearGradient(0, 0, 256, 128);
    g.addColorStop(0, '#DDE6EC');
    g.addColorStop(1, '#A3B3BF');
    c.fillStyle = g;
    c.fillRect(0, 0, 256, 128);
    c.fillStyle = 'rgba(255,255,255,.5)';
    for (const x of [40, 150]) {
      c.beginPath();
      c.moveTo(x, 0);
      c.lineTo(x + 30, 0);
      c.lineTo(x - 10, 128);
      c.lineTo(x - 40, 128);
      c.closePath();
      c.fill();
    }
  }));

// ---------- La mancuerna gigante del techo ----------
const Mancuerna: React.FC<IconoProps> = ({e, grupo}) => {
  const disco = mate(e.colores[0], grupo);
  const barra = mate(e.colores[1], grupo);
  return (
    <group>
      <mesh position={[0, 0.45, 0]} material={mate('#5A6066', grupo)}>
        <cylinderGeometry args={[0.07, 0.09, 0.9, 8]} />
      </mesh>
      <group position={[0, 2.1, 0]} rotation={[0, 0, 0.18]}>
        <mesh rotation={[0, 0, Math.PI / 2]} material={barra} castShadow>
          <cylinderGeometry args={[0.13, 0.13, 2.6, 14]} />
        </mesh>
        {[1, -1].map((s) =>
          [0.85, 1.15].map((d, k) => (
            <mesh key={s + '-' + k} position={[s * d, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={disco} castShadow>
              <cylinderGeometry args={[k ? 0.62 : 0.78, k ? 0.62 : 0.78, 0.26, 6]} />
            </mesh>
          )),
        )}
      </group>
    </group>
  );
};

// ---------- Una cinta de correr (mira a la calle, +z) ----------
const Cinta: React.FC<{x: number; z: number; grupo: Grupo; color: string}> = ({x, z, grupo, color}) => {
  const negro = mate('#1F2024', grupo);
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 0.08, 0]} material={negro} castShadow receiveShadow>
        <boxGeometry args={[0.66, 0.16, 1.5]} />
      </mesh>
      <mesh position={[0, 0.165, -0.05]} material={mate('#2D2F34', grupo)}>
        <boxGeometry args={[0.5, 0.01, 1.3]} />
      </mesh>
      {[1, -1].map((s) => (
        <mesh key={s} position={[s * 0.3, 0.6, 0.62]} rotation={[-0.15, 0, 0]} material={mate('#9AA3AB', grupo)}>
          <boxGeometry args={[0.04, 1.0, 0.06]} />
        </mesh>
      ))}
      {/* el tablero, inclinado, del color del gimnasio */}
      <mesh position={[0, 1.1, 0.68]} rotation={[-0.5, 0, 0]} material={mate(color, grupo)} castShadow>
        <boxGeometry args={[0.66, 0.06, 0.3]} />
      </mesh>
    </group>
  );
};

// ---------- Adentro ----------
const Interior: React.FC<InteriorProps> = ({e, grupo, a}) => {
  const frame = useCurrentFrame();
  const piso = useMemo(() => mate('#ffffff', grupo, {map: goma()}), [grupo]);
  const luna = useMemo(() => mate('#ffffff', grupo, {map: espejo()}), [grupo]);
  const corre = frame * 0.55;
  // el que entrena: sube y baja las mancuernas
  const curl = (k: number) => 0.25 + 0.6 * (0.5 + 0.5 * Math.sin(frame / 6 + k * 1.3));
  const ZE = VITRINA.z;
  const entrenando = a.llena ? [VITRINA.x - 1.6, VITRINA.x, VITRINA.x + 1.4] : [VITRINA.x];
  const corriendo = a.llena ? [0, 1, 2] : [1];
  return (
    <group>
      <mesh position={[0, 0.02, -D / 2]} rotation={[-Math.PI / 2, 0, 0]} material={piso} receiveShadow>
        <planeGeometry args={[W * 2 - 0.3, D - 0.3]} />
      </mesh>
      {/* el espejo del fondo y el estante de mancuernas */}
      <mesh position={[-0.8, 1.5, ZE - 1.05]} material={mate('#1C1C1E', grupo)}>
        <boxGeometry args={[4.6, 2.1, 0.05]} />
      </mesh>
      <mesh position={[-0.8, 1.5, ZE - 1.02]} material={luna}>
        <planeGeometry args={[4.45, 1.95]} />
      </mesh>
      <mesh position={[-0.8, 0.32, ZE - 0.75]} material={mate('#2D2F34', grupo)} castShadow receiveShadow>
        <boxGeometry args={[3.8, 0.12, 0.45]} />
      </mesh>
      {Array.from({length: 10}, (_, k) => (
        <group key={'m' + k} position={[-2.5 + k * 0.38, 0.45, ZE - 0.75]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} material={mate('#3A3D43', grupo)}>
            <cylinderGeometry args={[0.025, 0.025, 0.34, 6]} />
          </mesh>
          {[1, -1].map((s) => (
            <mesh key={s} position={[0, 0, s * 0.15]} rotation={[Math.PI / 2, 0, 0]} material={mate('#2A2C31', grupo)}>
              <cylinderGeometry args={[0.07 + (k % 4) * 0.012, 0.07 + (k % 4) * 0.012, 0.06, 6]} />
            </mesh>
          ))}
        </group>
      ))}
      {/* los que entrenan frente al espejo (de espaldas a la puerta) y el profe al lado, corrigiéndolos */}
      {entrenando.map((x, k) => (
        <group key={'e' + k}>
          <Persona x={x} z={ZE + 0.25} y={0.02} rumbo={Math.PI} k={k + 3} ropa={['#3FA9F5', '#2E7D4F', '#B566E8'][k]} grupo={grupo} brazo={curl(k)} />
          <mesh position={[x - 0.24, 0.8 + curl(k) * 0.3, ZE - 0.07]} rotation={[0, 0, Math.PI / 2]} material={mate('#1F2024', grupo)}>
            <cylinderGeometry args={[0.05, 0.05, 0.24, 6]} />
          </mesh>
        </group>
      ))}
      <Persona x={VITRINA.x + 0.75} z={ZE + 0.55} y={0.02} rumbo={-Math.PI / 2 - 0.5} k={1} ropa="#E5483B" grupo={grupo} brazo={0.6 + 0.2 * Math.sin(frame / 10)} />
      {/* las cintas de correr del frente, con su placa en el tablero */}
      {MESAS.map(([x, z], k) => (
        <group key={'c' + k}>
          <Cinta x={x} z={z} grupo={grupo} color={e.toldo === '#1C1C1E' ? '#FFC928' : e.toldo} />
          {corriendo.includes(k) && <Persona x={x} z={z - 0.1} y={0.17} rumbo={0} paso={corre + k} k={k + 6} ropa={['#F4A259', '#2F6BFF', '#14A3A3'][k]} grupo={grupo} />}
          <PlacaChica x={PLACA_MESA(k)[0]} y={PLACA_MESA(k)[1]} z={PLACA_MESA(k)[2]} giro={0} s={Math.min(1, Math.max(0, a.placas * 3 - k))} brillo={a.brillo} />
        </group>
      ))}
      {/* la recepción con la placa */}
      <mesh position={[2.62, 0.4, MOSTRADOR.z - 0.24]} material={mate(e.toldo, grupo)} castShadow receiveShadow>
        <boxGeometry args={[1.5, 0.8, 0.9]} />
      </mesh>
      <mesh position={[2.62, 0.835, MOSTRADOR.z - 0.24]} material={mate('#EDE6D6', grupo)} receiveShadow>
        <boxGeometry args={[1.6, 0.07, 1.0]} />
      </mesh>
      <mesh position={[2.95, 0.99, MOSTRADOR.z - 0.38]} rotation={[-0.3, 0, 0]} material={mate('#2D2C30', grupo)}>
        <boxGeometry args={[0.46, 0.24, 0.34]} />
      </mesh>
      {/* las botellitas de agua y las toallas detrás de la recepción */}
      {[-0.5, -0.25, 0, 0.25, 0.5].map((dx, j) => (
        <mesh key={'b' + j} position={[2.62 + dx, 1.32, MOSTRADOR.z - 1.15]} material={mate(j % 2 ? '#3FA9F5' : '#FFFFFF', grupo)}>
          <cylinderGeometry args={[0.06, 0.06, 0.24, 8]} />
        </mesh>
      ))}
      <mesh position={[2.62, 1.18, MOSTRADOR.z - 1.15]} material={mate('#5B3A26', grupo)}>
        <boxGeometry args={[1.5, 0.05, 0.3]} />
      </mesh>
      {/* el socio nuevo que paga (el que deja la reseña) */}
      {!a.llena && <Persona x={MOSTRADOR.x - 0.75} z={MOSTRADOR.z + 0.62} y={0.02} rumbo={Math.PI - 0.6} k={5} ropa="#8A5FA8" grupo={grupo} brazo={a.cliente} />}
      <PlacaChica x={MOSTRADOR.x} y={MOSTRADOR.y} z={MOSTRADOR.z} giro={-0.12} s={a.mostrador} brillo={a.brillo} />
    </group>
  );
};

export const Gimnasio = crearLocal({Interior, Icono: Mancuerna, vidrio: ['#56606A', '#FFF1D6']});
