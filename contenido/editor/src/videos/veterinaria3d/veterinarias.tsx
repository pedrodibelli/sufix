// Las dos veterinarias de "Dos veterinarias 3D" (7/11/2026), con el local del kit (../kit3d/local.tsx): Colita Feliz
// (la 1: cuidan a tu mascota como si fuera suya; 24 reseñas) a la izquierda y VetPlus (la 2: atención normal; 400
// reseñas) a la derecha. Afuera, una huella gigante en el techo. Adentro, el consultorio del fondo (la camilla de acero
// con el perro y la veterinaria, donde en la heladería iba la vitrina, así sirven las mismas tomas), el estante de los
// remedios, la sala de espera del frente (las mesitas con su placa: "o en la sala de espera", gente con su perro) y la
// recepción con la placa, donde paga la clienta que deja la reseña, con su perro a los pies.
import React, {useMemo} from 'react';
import {useCurrentFrame} from 'remotion';
import * as THREE from 'three';
import {mate, type Grupo} from '../dosresto/mundo';
import {Persona} from '../dosresto/restos';
import {D, MESAS, MOSTRADOR, PLACA_MESA, PlacaChica, VITRINA, W} from '../helad3d/heladerias';
import {crearLocal, type EstiloLocal, type IconoProps, type InteriorProps} from '../kit3d/local';
import {Perro} from '../kit3d/perro';

export {MESAS, PLACA_MESA};
export const COLITA: EstiloLocal = {nombre: 'COLITA FELIZ', toldo: '#2E8B7A', banda: '#164A41', colores: ['#2E8B7A', '#FFFFFF']};
export const VETPLUS: EstiloLocal = {nombre: 'VETPLUS', toldo: '#3B5BA9', banda: '#1C2C55', colores: ['#3B5BA9', '#FFFFFF']};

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
// el piso de baldosas claras, como de clínica
let texPiso: THREE.Texture | null = null;
const baldosas = () =>
  (texPiso ??= lienzo(
    64,
    64,
    (c) => {
      c.fillStyle = '#E4EEEB';
      c.fillRect(0, 0, 64, 64);
      c.fillStyle = '#D3E2DE';
      c.fillRect(0, 0, 32, 32);
      c.fillRect(32, 32, 32, 32);
      c.fillStyle = 'rgba(120,150,145,.25)';
      c.fillRect(0, 0, 64, 1);
      c.fillRect(0, 0, 1, 64);
      c.fillRect(0, 32, 64, 1);
      c.fillRect(32, 0, 1, 64);
    },
    [8, 11],
  ));

// ---------- La huella gigante del techo ----------
const Huella: React.FC<IconoProps> = ({e, grupo}) => {
  const color = mate(e.colores[0], grupo);
  const fondo = mate(e.colores[1], grupo);
  return (
    <group>
      <mesh position={[0, 0.45, 0]} material={mate('#5A6066', grupo)}>
        <cylinderGeometry args={[0.07, 0.09, 0.9, 8]} />
      </mesh>
      <group position={[0, 2.35, 0]} rotation={[Math.PI / 2 + 0.12, 0, 0]}>
        {/* el disco blanco de atrás y la huella encima, de los dos lados */}
        <mesh material={fondo} castShadow>
          <cylinderGeometry args={[1.55, 1.55, 0.2, 40]} />
        </mesh>
        {[1, -1].map((l) => (
          <group key={l} position={[0, l * 0.12, 0]}>
            <mesh position={[0, 0, 0.35]} scale={[1.15, 1, 0.9]} material={color}>
              <cylinderGeometry args={[0.55, 0.55, 0.06, 28]} />
            </mesh>
            {[[-0.78, -0.2], [-0.3, -0.62], [0.3, -0.62], [0.78, -0.2]].map(([x, z], k) => (
              <mesh key={k} position={[x, 0, z]} scale={[1, 1, 1.25]} material={color}>
                <cylinderGeometry args={[0.24, 0.24, 0.06, 20]} />
              </mesh>
            ))}
          </group>
        ))}
      </group>
    </group>
  );
};

// ---------- La camilla de acero ----------
const Camilla: React.FC<{x: number; z: number; grupo: Grupo}> = ({x, z, grupo}) => {
  const acero = mate('#C9CED3', grupo);
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 0.84, 0]} material={acero} castShadow receiveShadow>
        <boxGeometry args={[1.3, 0.06, 0.66]} />
      </mesh>
      <mesh position={[0, 0.42, 0]} material={mate('#9AA3AB', grupo)}>
        <cylinderGeometry args={[0.08, 0.1, 0.8, 10]} />
      </mesh>
      <mesh position={[0, 0.03, 0]} material={mate('#9AA3AB', grupo)} receiveShadow>
        <boxGeometry args={[0.7, 0.06, 0.45]} />
      </mesh>
    </group>
  );
};

// ---------- Adentro ----------
const Interior: React.FC<InteriorProps> = ({e, grupo, a}) => {
  const frame = useCurrentFrame();
  const piso = useMemo(() => mate('#ffffff', grupo, {map: baldosas()}), [grupo]);
  const madera = mate('#B98A5E', grupo);
  // la veterinaria lo acaricia: el brazo va y viene despacio
  const caricia = (k: number) => 0.45 + 0.18 * Math.sin(frame / 7 + k * 2);
  const camillas = a.llena ? [VITRINA.x, VITRINA.x - 1.7] : [VITRINA.x];
  const ZC = VITRINA.z;
  return (
    <group>
      <mesh position={[0, 0.02, -D / 2]} rotation={[-Math.PI / 2, 0, 0]} material={piso} receiveShadow>
        <planeGeometry args={[W * 2 - 0.3, D - 0.3]} />
      </mesh>
      {/* el estante de los remedios, en la pared del fondo del consultorio */}
      <group position={[VITRINA.x - 0.6, 0, ZC - 1.05]}>
        <mesh position={[0, 0.95, 0]} material={mate('#F4F1EA', grupo)} castShadow receiveShadow>
          <boxGeometry args={[3.0, 1.9, 0.34]} />
        </mesh>
        {[0.55, 1.05, 1.55].map((y, fila) =>
          [-1.2, -0.85, -0.5, -0.15, 0.2, 0.55, 0.9, 1.2].map((dx, j) => (
            <mesh key={fila + '-' + j} position={[dx, y + 0.11, 0.12]} material={mate(['#2E8B7A', '#E8B04A', '#3FA9F5', '#E8453C', '#FFFFFF', '#B566E8'][(j * 2 + fila) % 6], grupo)}>
              <boxGeometry args={[0.24, 0.22, 0.16]} />
            </mesh>
          )),
        )}
      </group>
      {/* el consultorio: la camilla, el perro arriba, la veterinaria a un costado y el dueño al otro */}
      {camillas.map((x, k) => (
        <group key={'c' + k}>
          <Camilla x={x} z={ZC} grupo={grupo} />
          <Perro x={x - 0.05} z={ZC + 0.02} y={0.87} rumbo={Math.PI / 2 + 0.25} k={k ? 3 : 4} grupo={grupo} />
          <Persona x={x - 0.9} z={ZC - 0.15} y={0.02} rumbo={Math.PI / 2 - 0.3} k={k + 2} ropa="#4DB6AC" grupo={grupo} brazo={caricia(k)} />
          {/* el dueño, al costado de la camilla, mirándolo */}
          <Persona x={x + 1.0} z={ZC + 0.25} y={0.02} rumbo={-Math.PI / 2 - 0.3} k={k + 6} ropa="#5C7CBA" grupo={grupo} />
        </group>
      ))}
      {/* la sala de espera: las mesitas con la placa y las sillas, con gente y sus perros */}
      {MESAS.map(([x, z], k) => (
        <group key={k} position={[x, 0, z]}>
          <mesh position={[0, 0.74, 0]} material={mate('#FFFFFF', grupo)} castShadow receiveShadow>
            <cylinderGeometry args={[0.36, 0.36, 0.06, 20]} />
          </mesh>
          <mesh position={[0, 0.37, 0]} material={mate('#3A3A40', grupo)}>
            <cylinderGeometry args={[0.05, 0.05, 0.74, 6]} />
          </mesh>
          {[0, 1].map((s) => {
            const ang = s * Math.PI + 0.5 + k * 0.4;
            const px = Math.sin(ang) * 0.62, pz = Math.cos(ang) * 0.62;
            const sentado = a.llena || (k === 0 && s === 0);
            return (
              <group key={s}>
                <mesh position={[px * 1.05, 0.24, pz * 1.05]} material={mate(e.toldo, grupo)} castShadow>
                  <boxGeometry args={[0.32, 0.48, 0.32]} />
                </mesh>
                {sentado && <Persona x={px} z={pz} y={0.1} rumbo={ang + Math.PI} k={k * 2 + s + (a.llena ? 3 : 0)} grupo={grupo} sentado />}
                {/* su perro, echado al lado de la silla */}
                {sentado && (s === 0 || a.llena) && <Perro x={px * 1.05 + Math.cos(ang) * 0.42} z={pz * 1.05 - Math.sin(ang) * 0.42} rumbo={ang + Math.PI} k={k + s * 2} grupo={grupo} echado />}
              </group>
            );
          })}
          <PlacaChica x={PLACA_MESA(k)[0] - x} y={0.775} z={PLACA_MESA(k)[2] - z} giro={0.3 - k * 0.25} s={Math.min(1, Math.max(0, a.placas * 3 - k))} brillo={a.brillo} />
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
      {/* las bolsas de alimento detrás de la recepción */}
      {[-0.5, -0.1, 0.3, 0.65].map((dx, j) => (
        <mesh key={'b' + j} position={[2.62 + dx, 0.36, MOSTRADOR.z - 1.15]} rotation={[0, (j - 1.5) * 0.12, 0]} material={mate(['#E8B04A', '#C0392B', '#2E8B7A', '#3B5BA9'][j], grupo)} castShadow>
          <boxGeometry args={[0.34, 0.72, 0.2]} />
        </mesh>
      ))}
      <mesh position={[2.62, 1.45, MOSTRADOR.z - 1.15]} material={madera}>
        <boxGeometry args={[1.5, 0.05, 0.3]} />
      </mesh>
      {[-0.5, -0.15, 0.2, 0.55].map((dx, j) => (
        <mesh key={'j' + j} position={[2.62 + dx, 1.56, MOSTRADOR.z - 1.15]} material={mate(['#FFFFFF', '#E8453C', '#3FA9F5', '#E8B04A'][j], grupo)}>
          <boxGeometry args={[0.2, 0.18, 0.14]} />
        </mesh>
      ))}
      {/* en la llena, otro esperando en la recepción con su perro */}
      {a.llena && (
        <>
          <Persona x={1.95} z={MOSTRADOR.z + 1.0} y={0.02} rumbo={Math.PI - 0.4} k={11} grupo={grupo} />
          <Perro x={1.55} z={MOSTRADOR.z + 1.15} rumbo={Math.PI - 0.6} k={2} grupo={grupo} />
        </>
      )}
      {/* la clienta que paga (la que deja la reseña), con su perro a los pies */}
      {!a.llena && (
        <>
          <Persona x={MOSTRADOR.x - 0.75} z={MOSTRADOR.z + 0.62} y={0.02} rumbo={Math.PI - 0.6} k={5} ropa="#8A5FA8" grupo={grupo} brazo={a.cliente} />
          <Perro x={MOSTRADOR.x - 1.25} z={MOSTRADOR.z + 0.7} rumbo={Math.PI - 0.2} k={0} grupo={grupo} echado />
        </>
      )}
      <PlacaChica x={MOSTRADOR.x} y={MOSTRADOR.y} z={MOSTRADOR.z} giro={-0.12} s={a.mostrador} brillo={a.brillo} />
    </group>
  );
};

export const Veterinaria = crearLocal({Interior, Icono: Huella, vidrio: ['#56606A', '#E8FFF7']});
