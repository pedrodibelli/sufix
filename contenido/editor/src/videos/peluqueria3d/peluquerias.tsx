// Las dos peluquerías de "Dos peluquerías 3D" (7/11/2026, de las ideas de Claude): el local de la barbería
// (../barberia3d) con lo propio. Studio Bella (la 1: cortes perfectos y color de salón; 17 reseñas) a la izquierda y
// Glam (la 2: cortes normales; 700 reseñas) a la derecha. Afuera, un secador de pelo gigante en el techo. Adentro, el
// piso claro, los tres puestos (espejo, repisa y sillón rosa) con la peluquera cortando, la sala de espera con los
// secadores de casco y la caja con la placa. Las placas "en cada espejo" van sobre la repisa de cada puesto.
import React, {useMemo} from 'react';
import {useCurrentFrame} from 'remotion';
import * as THREE from 'three';
import {mate, type Grupo} from '../dosresto/mundo';
import {Persona} from '../dosresto/restos';
import {D, MOSTRADOR, PlacaChica, VITRINA, W} from '../helad3d/heladerias';
import {crearLocal, type EstiloLocal, type IconoProps, type InteriorProps} from '../kit3d/local';

export const BELLA: EstiloLocal = {nombre: 'STUDIO BELLA', toldo: '#D9789A', banda: '#7A2E48', colores: ['#E8A0B4', '#2D2C30']};
export const GLAM: EstiloLocal = {nombre: 'GLAM', toldo: '#6B4FA0', banda: '#2E1F4A', colores: ['#B9A6E0', '#2D2C30']};

// los tres puestos, sobre la línea de la vitrina de la heladería (el del medio es el de la toma de cerca)
const PUESTOS = [VITRINA.x - 1.5, VITRINA.x, VITRINA.x + 1.5];
const Z_SILLON = VITRINA.z + 0.25;
const Z_REPISA = VITRINA.z - 0.75;
// las placas "en cada espejo": sobre la repisa de cada puesto
export const MESAS: [number, number][] = PUESTOS.map((x) => [x, Z_REPISA]);
export const PLACA_MESA = (k: number): [number, number, number] => [PUESTOS[k] + 0.28, 0.935, Z_REPISA + 0.05];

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
// el piso a cuadros blanco y negro de las barberías
let texPiso: THREE.Texture | null = null;
const pisoCuadros = () =>
  (texPiso ??= lienzo(
    64,
    64,
    (c) => {
      c.fillStyle = '#F4F1EC';
      c.fillRect(0, 0, 64, 64);
      c.fillStyle = '#E6E0D8';
      c.fillRect(0, 0, 32, 32);
      c.fillRect(32, 32, 32, 32);
      c.fillStyle = 'rgba(160,150,140,.35)';
      c.fillRect(0, 31, 64, 1);
      c.fillRect(31, 0, 1, 64);
    },
    [15, 21],
  ));
// el poste: rayas en diagonal roja, blanca y azul (con la textura que corre, parece que gira)
let texPoste: THREE.Texture | null = null;
const poste = (rojo: string, azul: string) =>
  (texPoste ??= lienzo(
    256,
    256,
    (c) => {
      c.fillStyle = '#FFFFFF';
      c.fillRect(0, 0, 256, 256);
      const raya = (desde: number, color: string) => {
        c.fillStyle = color;
        for (const k of [-256, 0, 256]) {
          c.beginPath();
          c.moveTo(desde + k, 0);
          c.lineTo(desde + k + 46, 0);
          c.lineTo(desde + k + 46 + 256, 256);
          c.lineTo(desde + k + 256, 256);
          c.closePath();
          c.fill();
        }
      };
      raya(0, rojo);
      raya(128, azul);
    },
    [1, 1.6],
  ));
// el espejo: un degradé frío con un reflejo en diagonal
let texEspejo: THREE.Texture | null = null;
const espejo = () =>
  (texEspejo ??= lienzo(128, 160, (c) => {
    const g = c.createLinearGradient(0, 0, 128, 160);
    g.addColorStop(0, '#DDE6EC');
    g.addColorStop(1, '#9FB0BC');
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 160);
    c.fillStyle = 'rgba(255,255,255,.55)';
    c.beginPath();
    c.moveTo(20, 0);
    c.lineTo(48, 0);
    c.lineTo(8, 160);
    c.lineTo(-20, 160);
    c.closePath();
    c.fill();
    c.beginPath();
    c.moveTo(62, 0);
    c.lineTo(72, 0);
    c.lineTo(32, 160);
    c.lineTo(22, 160);
    c.closePath();
    c.fill();
  }));

// ---------- El secador de pelo gigante del techo ----------
const Poste: React.FC<IconoProps> = ({e, grupo}) => {
  const frame = useCurrentFrame();
  const cuerpo = mate(e.colores[0], grupo);
  const negro = mate(e.colores[1], grupo);
  return (
    <group>
      <mesh position={[0, 0.45, 0]} material={mate('#5A6066', grupo)}>
        <cylinderGeometry args={[0.07, 0.09, 0.9, 8]} />
      </mesh>
      <group position={[0, 2.2, 0]} rotation={[0, 0, 0.2]}>
        {/* el cuerpo, la boquilla y el mango */}
        <mesh rotation={[0, 0, Math.PI / 2]} material={cuerpo} castShadow>
          <cylinderGeometry args={[0.62, 0.62, 1.7, 28]} />
        </mesh>
        <mesh position={[-1.05, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={negro}>
          <cylinderGeometry args={[0.32, 0.45, 0.45, 20]} />
        </mesh>
        <mesh position={[0.9, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={negro}>
          <cylinderGeometry args={[0.55, 0.55, 0.12, 24]} />
        </mesh>
        <mesh position={[0.25, -1.05, 0]} rotation={[0, 0, -0.15]} material={cuerpo} castShadow>
          <capsuleGeometry args={[0.24, 1.0, 6, 14]} />
        </mesh>
        {/* el aire que sale */}
        {[0, 1, 2].map((k) => {
          const t = ((frame + k * 10) % 30) / 30;
          return (
            <mesh key={k} position={[-1.4 - t * 1.0, (k - 1) * 0.25, 0]} rotation={[0, 0, Math.PI / 2]} material={mate('#FFFFFF', grupo)} scale={1 - t}>
              <torusGeometry args={[0.28, 0.03, 6, 20]} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
};

// ---------- El sillón de barbero (mira al espejo) ----------
const Sillon: React.FC<{x: number; grupo: Grupo; cuero: string}> = ({x, grupo, cuero}) => {
  const cromo = mate('#C9CED3', grupo);
  const piel = mate(cuero, grupo);
  return (
    <group position={[x, 0, Z_SILLON]}>
      <mesh position={[0, 0.04, 0]} material={cromo} receiveShadow>
        <cylinderGeometry args={[0.3, 0.32, 0.08, 20]} />
      </mesh>
      <mesh position={[0, 0.26, 0]} material={cromo}>
        <cylinderGeometry args={[0.07, 0.09, 0.4, 10]} />
      </mesh>
      <mesh position={[0, 0.5, 0]} material={piel} castShadow>
        <boxGeometry args={[0.6, 0.14, 0.58]} />
      </mesh>
      {/* el respaldo, detrás de la espalda del que se corta (bajo: se le ve la cabeza) */}
      <mesh position={[0, 0.74, 0.3]} rotation={[-0.12, 0, 0]} material={piel} castShadow>
        <boxGeometry args={[0.58, 0.36, 0.12]} />
      </mesh>
      {[1, -1].map((s) => (
        <mesh key={s} position={[s * 0.33, 0.68, 0.02]} material={piel}>
          <boxGeometry args={[0.08, 0.08, 0.5]} />
        </mesh>
      ))}
      {/* el apoyapié */}
      <mesh position={[0, 0.22, -0.42]} material={cromo}>
        <boxGeometry args={[0.44, 0.04, 0.18]} />
      </mesh>
    </group>
  );
};

// ---------- El que se corta: sentado, con la capa ----------
const Cliente: React.FC<{x: number; grupo: Grupo; k: number}> = ({x, grupo, k}) => (
  <group>
    <Persona x={x} z={Z_SILLON + 0.02} y={0.2} rumbo={Math.PI} k={k} grupo={grupo} sentado />
    <mesh position={[x, 0.63, Z_SILLON - 0.02]} material={mate('#F4F1EC', grupo)} castShadow>
      <cylinderGeometry args={[0.1, 0.38, 0.42, 16]} />
    </mesh>
  </group>
);

// ---------- Adentro ----------
const Interior: React.FC<InteriorProps> = ({e, grupo, a}) => {
  const frame = useCurrentFrame();
  const piso = useMemo(() => mate('#ffffff', grupo, {map: pisoCuadros()}), [grupo]);
  const luna = useMemo(() => mate('#ffffff', grupo, {map: espejo()}), [grupo]);
  const madera = mate('#5B3A26', grupo);
  // el barbero corta: el brazo va y viene
  const tijera = (k: number) => 0.62 + 0.3 * Math.sin(frame / 2.6 + k * 1.7);
  const ocupados = a.llena ? [0, 1, 2] : [1];
  return (
    <group>
      <mesh position={[0, 0.02, -D / 2]} rotation={[-Math.PI / 2, 0, 0]} material={piso} receiveShadow>
        <planeGeometry args={[W * 2 - 0.3, D - 0.3]} />
      </mesh>
      {/* los tres puestos: la repisa, el espejo con su marco y el sillón */}
      {PUESTOS.map((x, k) => (
        <group key={k}>
          <mesh position={[x, 0.45, Z_REPISA]} material={madera} castShadow receiveShadow>
            <boxGeometry args={[1.2, 0.9, 0.42]} />
          </mesh>
          <mesh position={[x, 0.915, Z_REPISA]} material={mate('#E8E4DC', grupo)} receiveShadow>
            <boxGeometry args={[1.26, 0.04, 0.46]} />
          </mesh>
          <mesh position={[x, 1.85, Z_REPISA - 0.2]} material={mate('#1C1C1E', grupo)}>
            <boxGeometry args={[1.08, 1.42, 0.05]} />
          </mesh>
          <mesh position={[x, 1.85, Z_REPISA - 0.17]} material={luna}>
            <planeGeometry args={[0.96, 1.3]} />
          </mesh>
          {/* lo de la repisa: el pulverizador y un frasco */}
          <mesh position={[x - 0.36, 1.03, Z_REPISA]} material={mate('#3FA9F5', grupo)}>
            <cylinderGeometry args={[0.05, 0.05, 0.2, 10]} />
          </mesh>
          <mesh position={[x - 0.2, 1.0, Z_REPISA + 0.04]} material={mate(e.colores[0], grupo)}>
            <cylinderGeometry args={[0.045, 0.045, 0.14, 10]} />
          </mesh>
          <Sillon x={x} grupo={grupo} cuero={e.colores[0]} />
          <PlacaChica x={PLACA_MESA(k)[0]} y={PLACA_MESA(k)[1]} z={PLACA_MESA(k)[2]} giro={-0.15} s={Math.min(1, Math.max(0, a.placas * 3 - k))} brillo={a.brillo} />
        </group>
      ))}
      {/* el que se corta en cada puesto ocupado y su barbero, parado al costado, cortando */}
      {ocupados.map((k) => (
        <group key={'o' + k}>
          <Cliente x={PUESTOS[k]} grupo={grupo} k={k + 3} />
          <Persona x={PUESTOS[k] + 0.5} z={Z_SILLON + 0.38} y={0.02} rumbo={Math.PI + 0.9} k={k + 1} ropa="#2D2C30" grupo={grupo} brazo={tijera(k)} />
        </group>
      ))}
      {/* la sala de espera: los secadores de casco contra la pared de la izquierda */}
      {[-3.1, -2.4, -1.7].map((z, k) => (
        <group key={'s' + k} position={[-W + 0.55, 0, z]}>
          <mesh position={[0, 0.25, 0]} material={mate(e.colores[0], grupo)} castShadow>
            <boxGeometry args={[0.5, 0.5, 0.5]} />
          </mesh>
          <mesh position={[-0.2, 0.75, 0]} material={mate(e.colores[0], grupo)}>
            <boxGeometry args={[0.1, 0.5, 0.5]} />
          </mesh>
          <mesh position={[-0.12, 1.12, 0]} material={mate('#2D2C30', grupo)}>
            <cylinderGeometry args={[0.03, 0.03, 0.5, 8]} />
          </mesh>
          <mesh position={[0.02, 1.32, 0]} rotation={[0, 0, -0.5]} material={mate('#F4F1EC', grupo)} castShadow>
            <sphereGeometry args={[0.3, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          </mesh>
          {a.llena && <Persona x={0.05} z={0} y={0.1} rumbo={Math.PI / 2} k={k + 7} grupo={grupo} sentado />}
        </group>
      ))}
      {/* la caja con la placa */}
      <mesh position={[2.62, 0.4, MOSTRADOR.z - 0.24]} material={mate(e.toldo, grupo)} castShadow receiveShadow>
        <boxGeometry args={[1.5, 0.8, 0.9]} />
      </mesh>
      <mesh position={[2.62, 0.835, MOSTRADOR.z - 0.24]} material={mate('#EDE6D6', grupo)} receiveShadow>
        <boxGeometry args={[1.6, 0.07, 1.0]} />
      </mesh>
      <mesh position={[2.95, 0.99, MOSTRADOR.z - 0.38]} rotation={[-0.3, 0, 0]} material={mate('#2D2C30', grupo)}>
        <boxGeometry args={[0.46, 0.24, 0.34]} />
      </mesh>
      {/* el estante de productos detrás de la caja */}
      {[1.2, 1.7].map((y, k) => (
        <group key={'p' + k}>
          <mesh position={[2.62, y, MOSTRADOR.z - 1.15]} material={madera}>
            <boxGeometry args={[1.5, 0.05, 0.3]} />
          </mesh>
          {[-0.55, -0.25, 0.05, 0.35, 0.6].map((dx, j) => (
            <mesh key={j} position={[2.62 + dx, y + 0.1, MOSTRADOR.z - 1.15]} material={mate(['#C8102E', '#1C1C1E', '#E8B04A', '#1F4FA8', '#EFEFEF'][(j + k) % 5], grupo)}>
              <cylinderGeometry args={[0.06, 0.06, 0.16, 10]} />
            </mesh>
          ))}
        </group>
      ))}
      {/* el que espera en la caja en la llena, y el cliente que paga (el que deja la reseña) */}
      {a.llena && <Persona x={1.95} z={MOSTRADOR.z + 1.0} y={0.02} rumbo={Math.PI - 0.4} k={11} grupo={grupo} />}
      {!a.llena && <Persona x={MOSTRADOR.x - 0.75} z={MOSTRADOR.z + 0.62} y={0.02} rumbo={Math.PI - 0.6} k={5} ropa="#3E6FB0" grupo={grupo} brazo={a.cliente} />}
      <PlacaChica x={MOSTRADOR.x} y={MOSTRADOR.y} z={MOSTRADOR.z} giro={-0.12} s={a.mostrador} brillo={a.brillo} />
    </group>
  );
};

export const Peluqueria = crearLocal({Interior, Icono: Poste, vidrio: ['#56606A', '#FFE2A8']});
