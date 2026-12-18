// Lo 3D propio de "Dos plomeros 3D" (7/11/2026): los plomeros no tienen local, así que en lugar de dos negocios hay dos
// camionetas con su nombre (y una llave inglesa gigante arriba, el ícono que se reconoce de lejos) y dos casas: la del
// cliente donde trabaja Ramos (el primero), que arregla la pileta y después le muestra la tarjeta al cliente, y la de
// la señora a la que se le rompe el caño (sale agua y se hace un charco). Las casas son el local del kit sin toldo ni
// cartel (../kit3d/local.tsx); lo de adentro, las cocinas de acá.
import React, {useMemo} from 'react';
import {useCurrentFrame} from 'remotion';
import * as THREE from 'three';
import {CORDON, PISO, TECHO, aclarar, azar, mate, texLocal, ventanas, type Grupo, type Lote} from '../dosresto/mundo';
import {Persona, cartelTex} from '../dosresto/restos';
import {D, VITRINA, W} from '../helad3d/heladerias';
import {crearLocal, type EstiloLocal, type IconoProps, type InteriorProps} from '../kit3d/local';

export {VITRINA};
// las casas (sin toldo ni cartel; la banda es el dintel del color de la casa)
export const CASA_CLIENTE: EstiloLocal = {nombre: '', toldo: '#B8A88A', banda: '#CFC2A8', colores: ['#5C8FD6', '#FFFFFF']};
export const CASA_SENORA: EstiloLocal = {nombre: '', toldo: '#C9A0A0', banda: '#D9BDB2', colores: ['#5C8FD6', '#FFFFFF']};
// los dos plomeros: el nombre de la camioneta y sus colores (raya y mameluco)
export type Plomero = {nombre: string; raya: string; ropa: string; oficio?: 'plomero' | 'electricista'}; // el oficio cambia el ícono, el trabajo y la cocina
export const RAMOS: Plomero = {nombre: 'PLOMERÍA RAMOS', raya: '#2F6BFF', ropa: '#2F5D9F'};
export const PLOMERIA_YA: Plomero = {nombre: 'PLOMERÍA YA', raya: '#E8710A', ropa: '#E07B39'};

// dónde están las camionetas: estacionadas junto al cordón de la avenida (el carril de los autos va más adentro)
export const Z_CAMIONETA = -7.4;

// ---------- La llave inglesa gigante (arriba de cada camioneta) ----------
export const Llave: React.FC<{color: string; grupo: Grupo}> = ({color, grupo}) => (
  <group>
    <mesh position={[0, -0.3, 0]} material={mate('#B9C0C8', grupo)} castShadow>
      <boxGeometry args={[0.34, 1.9, 0.16]} />
    </mesh>
    <mesh position={[0, -0.75, 0]} material={mate(color, grupo)}>
      <boxGeometry args={[0.4, 1.0, 0.2]} />
    </mesh>
    {/* la cabeza abierta */}
    <mesh position={[0, 0.9, 0]} rotation={[0, 0, Math.PI * 0.25]} material={mate('#B9C0C8', grupo)} castShadow>
      <torusGeometry args={[0.46, 0.2, 10, 24, Math.PI * 1.5]} />
    </mesh>
  </group>
);

// el rayo gigante del electricista (en vez de la llave)
export const Rayo: React.FC<{grupo: Grupo}> = ({grupo}) => {
  const forma = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0.3, 1.5);
    s.lineTo(-0.6, -0.12);
    s.lineTo(-0.06, -0.12);
    s.lineTo(-0.32, -1.5);
    s.lineTo(0.62, 0.22);
    s.lineTo(0.08, 0.22);
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, {depth: 0.26, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 2});
    g.translate(0, 0, -0.13);
    return g;
  }, []);
  return <mesh geometry={forma} material={mate('#FFC928', grupo)} castShadow />;
};

// ---------- La camioneta del plomero, con su nombre a los dos lados y una escalera en el techo ----------
export const Camioneta: React.FC<{x: number; z: number; p: Plomero; grupo: Grupo; icono: number; rumbo?: number; rueda?: number}> = ({x, z, p, grupo, icono, rumbo = Math.PI / 2, rueda = 0}) => {
  const frame = useCurrentFrame();
  const nombre = cartelTex(p.nombre, p.raya);
  const cartel = useMemo(() => mate('#ffffff', grupo, {map: nombre, transparent: true}), [nombre, grupo]);
  const blanco = mate('#F4F4F1', grupo);
  return (
    <group position={[x, 0, z]} rotation={[0, rumbo, 0]}>
      {/* la caja y la cabina (el frente mira hacia +z del grupo) */}
      <mesh position={[0, 0.98, -0.35]} material={blanco} castShadow receiveShadow>
        <boxGeometry args={[1.4, 1.3, 2.6]} />
      </mesh>
      <mesh position={[0, 0.72, 1.3]} material={blanco} castShadow>
        <boxGeometry args={[1.4, 0.78, 0.9]} />
      </mesh>
      <mesh position={[0, 1.26, 1.06]} rotation={[-0.5, 0, 0]} material={mate('#3C4652', grupo)}>
        <boxGeometry args={[1.3, 0.5, 0.06]} />
      </mesh>
      {/* la raya y el nombre */}
      <mesh position={[0, 0.62, -0.35]} material={mate(p.raya, grupo)}>
        <boxGeometry args={[1.42, 0.16, 2.62]} />
      </mesh>
      {[1, -1].map((l) => (
        <mesh key={l} position={[l * 0.711, 1.1, -0.35]} rotation={[0, (l * Math.PI) / 2, 0]} material={cartel}>
          <planeGeometry args={[2.35, 0.39]} />
        </mesh>
      ))}
      {/* las ruedas */}
      {[[-0.7, 0.95], [0.7, 0.95], [-0.7, -1.15], [0.7, -1.15]].map(([wx, wz], k) => (
        <mesh key={k} position={[wx, 0.26, wz]} rotation={[rueda, 0, Math.PI / 2]} material={mate('#1E1F23', grupo)}>
          <cylinderGeometry args={[0.26, 0.26, 0.2, 12]} />
        </mesh>
      ))}
      {/* la escalera del techo */}
      {[-0.35, 0.35].map((lx) => (
        <mesh key={lx} position={[lx, 1.7, -0.4]} material={mate('#A9B0B8', grupo)}>
          <boxGeometry args={[0.05, 0.05, 2.4]} />
        </mesh>
      ))}
      {Array.from({length: 7}, (_, k) => (
        <mesh key={k} position={[0, 1.7, -1.5 + k * 0.36]} material={mate('#A9B0B8', grupo)}>
          <boxGeometry args={[0.7, 0.04, 0.04]} />
        </mesh>
      ))}
      {/* la llave gigante, que flota y gira arriba */}
      {icono > 0.001 && (
        <group position={[0, 3.6 + Math.sin(frame / 18) * 0.1, -0.3]} scale={icono * 1.7} rotation={[0, Math.sin(frame / 40) * 0.6 - rumbo, 0.25]}>
          {p.oficio === 'electricista' ? <Rayo grupo={grupo} /> : <Llave color={p.raya} grupo={grupo} />}
        </group>
      )}
    </group>
  );
};

// ---------- Un plomero: el mameluco de su color y una gorra ----------
export const PlomeroPersona: React.FC<{x: number; z: number; y?: number; rumbo: number; p: Plomero; grupo: Grupo; k?: number; sentado?: boolean; brazo?: number; paso?: number}> = ({x, z, y = CORDON, rumbo, p, grupo, k = 3, sentado, brazo, paso}) => (
  <group>
    <Persona x={x} z={z} y={y} rumbo={rumbo} k={k} ropa={p.ropa} grupo={grupo} sentado={sentado} brazo={brazo} paso={paso} />
    <group position={[x, y + (sentado ? -0.32 : 0) + 1.21, z]} rotation={[0, rumbo, 0]}>
      <mesh material={mate(p.raya, grupo)}>
        <cylinderGeometry args={[0.16, 0.16, 0.08, 14]} />
      </mesh>
      <mesh position={[0, -0.03, 0.15]} material={mate(p.raya, grupo)}>
        <boxGeometry args={[0.24, 0.02, 0.14]} />
      </mesh>
    </group>
  </group>
);

// ---------- Adentro: una cocina con la isla de la pileta (donde en la heladería iba la vitrina) ----------
let texPiso: THREE.Texture | null = null;
const pisoCocina = () => {
  if (texPiso) return texPiso;
  const cv = document.createElement('canvas');
  cv.width = cv.height = 128;
  const c = cv.getContext('2d')!;
  c.fillStyle = '#F3EEE4';
  c.fillRect(0, 0, 128, 128);
  c.fillStyle = '#D9CFBF';
  c.fillRect(0, 0, 64, 64);
  c.fillRect(64, 64, 64, 64);
  texPiso = new THREE.CanvasTexture(cv);
  texPiso.colorSpace = THREE.SRGBColorSpace;
  texPiso.wrapS = texPiso.wrapT = THREE.RepeatWrapping;
  texPiso.repeat.set(10, 14);
  return texPiso;
};
const ISLA = 2.8; // largo de la isla con la pileta

const Mueble: React.FC<{x: number; y: number; z: number; ancho: number; alto: number; fondo: number; grupo: Grupo; color: string; puertas?: number}> = ({x, y, z, ancho, alto, fondo, grupo, color, puertas = 0}) => (
  <group position={[x, y, z]}>
    <mesh material={mate(color, grupo)} castShadow receiveShadow>
      <boxGeometry args={[ancho, alto, fondo]} />
    </mesh>
    {Array.from({length: Math.max(0, puertas - 1)}, (_, k) => (
      <mesh key={k} position={[-ancho / 2 + ((k + 1) * ancho) / puertas, 0, fondo / 2 + 0.003]} material={mate('#BDB4A6', grupo)}>
        <boxGeometry args={[0.015, alto * 0.86, 0.004]} />
      </mesh>
    ))}
  </group>
);

const Cocina: React.FC<{grupo: Grupo; color: string; children?: React.ReactNode}> = ({grupo, color, children}) => {
  const piso = useMemo(() => mate('#ffffff', grupo, {map: pisoCocina()}), [grupo]);
  return (
    <group>
      <mesh position={[0, 0.02, -D / 2]} rotation={[-Math.PI / 2, 0, 0]} material={piso} receiveShadow>
        <planeGeometry args={[W * 2 - 0.3, D - 0.3]} />
      </mesh>
      {/* la mesada del fondo con los muebles de abajo y de arriba, la cocina y la heladera */}
      <Mueble x={-0.6} y={0.43} z={-D + 0.6} ancho={W * 2 - 1.8} alto={0.86} fondo={0.62} grupo={grupo} color={color} puertas={6} />
      <mesh position={[-0.6, 0.88, -D + 0.6]} material={mate('#EAE6DF', grupo)}>
        <boxGeometry args={[W * 2 - 1.75, 0.05, 0.66]} />
      </mesh>
      <Mueble x={-0.6} y={1.95} z={-D + 0.45} ancho={W * 2 - 1.8} alto={0.6} fondo={0.34} grupo={grupo} color={color} puertas={6} />
      <mesh position={[-2.0, 0.92, -D + 0.6]} material={mate('#2D2C30', grupo)}>
        <boxGeometry args={[0.7, 0.04, 0.5]} />
      </mesh>
      <mesh position={[2.85, 0.95, -D + 0.6]} material={mate('#E8ECEF', grupo)} castShadow>
        <boxGeometry args={[0.75, 1.9, 0.68]} />
      </mesh>
      {/* la isla con la pileta y la canilla */}
      <Mueble x={VITRINA.x} y={0.43} z={VITRINA.z} ancho={ISLA} alto={0.86} fondo={0.8} grupo={grupo} color={color} puertas={4} />
      <mesh position={[VITRINA.x, 0.88, VITRINA.z]} material={mate('#EAE6DF', grupo)} receiveShadow>
        <boxGeometry args={[ISLA + 0.06, 0.05, 0.86]} />
      </mesh>
      <mesh position={[VITRINA.x, 0.89, VITRINA.z]} material={mate('#9AA3AB', grupo)}>
        <boxGeometry args={[0.8, 0.02, 0.5]} />
      </mesh>
      <mesh position={[VITRINA.x, 1.05, VITRINA.z - 0.3]} material={mate('#C9CFD5', grupo)}>
        <cylinderGeometry args={[0.025, 0.025, 0.32, 8]} />
      </mesh>
      <mesh position={[VITRINA.x, 1.2, VITRINA.z - 0.2]} rotation={[Math.PI / 2, 0, 0]} material={mate('#C9CFD5', grupo)}>
        <cylinderGeometry args={[0.022, 0.022, 0.22, 8]} />
      </mesh>
      {/* la mesa del comedor */}
      <group position={[-2.1, 0, -2.6]}>
        <mesh position={[0, 0.74, 0]} material={mate('#B98A5E', grupo)} castShadow receiveShadow>
          <boxGeometry args={[1.1, 0.06, 0.8]} />
        </mesh>
        {[[-0.48, -0.33], [0.48, -0.33], [-0.48, 0.33], [0.48, 0.33]].map(([a, b], k) => (
          <mesh key={k} position={[a, 0.37, b]} material={mate('#8B5A3C', grupo)}>
            <boxGeometry args={[0.05, 0.74, 0.05]} />
          </mesh>
        ))}
        {[-1, 1].map((l) => (
          <mesh key={l} position={[0, 0.24, l * 0.62]} material={mate('#8B5A3C', grupo)} castShadow>
            <boxGeometry args={[0.4, 0.48, 0.36]} />
          </mesh>
        ))}
      </group>
      {children}
    </group>
  );
};

// la cocina del cliente: Ramos arreglando la pileta (arrodillado, con la caja de herramientas) y, cuando termina, parado
// frente al cliente con la tarjeta en la mano. Lo que cambia: a.brillo = la pileta que brilla ("impecable"),
// a.cliente = 0 trabajando / 1 mostrándole la tarjeta, a.mostrador = la tarjeta en la mano.
// ---------- Lo del electricista: la lámpara colgada sobre la isla y la escalera tijera ----------
const LAMPARA: [number, number, number] = [VITRINA.x - 0.2, 1.72, VITRINA.z + 0.5]; // colgante, sobre el borde de la isla, delante de la mano
const Lampara: React.FC<{x: number; y: number; z: number; prendida: number; grupo: Grupo}> = ({x, y, z, prendida, grupo}) => (
  <group position={[x, y, z]}>
    <mesh position={[0, 0.85, 0]} material={mate('#2D2C30', grupo)}>
      <cylinderGeometry args={[0.012, 0.012, 1.7, 5]} />
    </mesh>
    <mesh position={[0, 0, 0]} material={mate('#2D2C30', grupo)} castShadow>
      <cylinderGeometry args={[0.06, 0.26, 0.22, 18, 1, true]} />
    </mesh>
    <mesh position={[0, -0.1, 0]}>
      <sphereGeometry args={[0.075, 12, 10]} />
      <meshBasicMaterial color={prendida > 0.5 ? '#FFF1B8' : '#9A968C'} />
    </mesh>
    {prendida > 0.05 && (
      <mesh position={[0, -0.1, 0]}>
        <sphereGeometry args={[0.34, 16, 12]} />
        <meshBasicMaterial color="#FFE08A" transparent opacity={0.28 * prendida} depthWrite={false} />
      </mesh>
    )}
  </group>
);
const Escalera: React.FC<{x: number; z: number; grupo: Grupo}> = ({x, z, grupo}) => {
  const aluminio = mate('#B9C0C8', grupo);
  return (
    <group position={[x, 0, z]}>
      {[-0.22, 0.22].map((dx) => (
        <group key={dx}>
          <mesh position={[dx, 0.3, -0.08]} rotation={[0.22, 0, 0]} material={aluminio}>
            <boxGeometry args={[0.04, 0.62, 0.05]} />
          </mesh>
          <mesh position={[dx, 0.3, 0.1]} rotation={[-0.26, 0, 0]} material={aluminio}>
            <boxGeometry args={[0.04, 0.62, 0.05]} />
          </mesh>
        </group>
      ))}
      {[0.2].map((y, k) => (
        <mesh key={k} position={[0, y, 0.06]} material={aluminio}>
          <boxGeometry args={[0.46, 0.03, 0.1]} />
        </mesh>
      ))}
      <mesh position={[0, 0.6, 0.01]} material={mate('#E8B04A', grupo)} castShadow>
        <boxGeometry args={[0.5, 0.04, 0.3]} />
      </mesh>
    </group>
  );
};

export const crearCocinaCliente = (p: Plomero): React.FC<InteriorProps> => {
  const Interior: React.FC<InteriorProps> = ({grupo, a}) => {
    const frame = useCurrentFrame();
    const trabajando = a.cliente < 0.5;
    const electricista = p.oficio === 'electricista';
    // la lámpara de arriba de la isla: titila mientras la arregla, queda prendida cuando termina
    const prendida = !trabajando || a.brillo > 0.2 ? 1 : Math.sin(frame / 2.2) * Math.sin(frame / 5.3) > 0.45 ? 0.8 : 0.08;
    return (
      <Cocina grupo={grupo} color="#F4F1EA">
        {electricista && <Lampara x={LAMPARA[0]} y={LAMPARA[1]} z={LAMPARA[2]} prendida={prendida} grupo={grupo} />}
        {electricista && trabajando && <Escalera x={VITRINA.x - 0.2} z={VITRINA.z + 0.95} grupo={grupo} />}
        {/* la caja de herramientas */}
        <group position={[VITRINA.x + 0.9, 0, VITRINA.z + 0.75]}>
          <mesh position={[0, 0.14, 0]} material={mate('#C9483B', grupo)} castShadow>
            <boxGeometry args={[0.5, 0.28, 0.26]} />
          </mesh>
          <mesh position={[0, 0.33, 0]} material={mate('#2D2C30', grupo)}>
            <boxGeometry args={[0.3, 0.06, 0.04]} />
          </mesh>
        </group>
        {trabajando && electricista ? (
          <PlomeroPersona x={VITRINA.x - 0.2} z={VITRINA.z + 0.95} y={0.62} rumbo={Math.PI} p={p} grupo={grupo} brazo={0.85 + 0.15 * Math.sin(frame / 5)} />
        ) : trabajando ? (
          <PlomeroPersona x={VITRINA.x - 0.2} z={VITRINA.z + 0.72} y={0.1} rumbo={Math.PI} p={p} grupo={grupo} sentado brazo={((frame % 40) < 20 ? 0.7 : 0.4)} />
        ) : (
          <>
            {/* terminó: le muestra la tarjeta al cliente */}
            <PlomeroPersona x={VITRINA.x + 0.3} z={VITRINA.z + 1.5} y={0.02} rumbo={Math.PI / 2 - 0.2} p={p} grupo={grupo} brazo={0.8} />
            <Persona x={VITRINA.x + 1.35} z={VITRINA.z + 1.6} y={0.02} rumbo={-Math.PI / 2 + 0.2} k={6} ropa="#4E8F6D" grupo={grupo} brazo={a.mostrador > 0.5 ? 0.5 : 0} />
            {a.mostrador > 0.01 && (
              <group position={[VITRINA.x + 0.62, 0.98, VITRINA.z + 1.62]} rotation={[0, Math.PI / 2 - 0.2, 0]} scale={a.mostrador}>
                <mesh>
                  <boxGeometry args={[0.07, 0.11, 0.004]} />
                  <meshBasicMaterial color="#0B0B0C" />
                </mesh>
                <mesh position={[0, 0, 0.004]}>
                  <planeGeometry args={[0.14, 0.2]} />
                  <meshBasicMaterial color="#FFD27A" transparent opacity={0.35 + 0.25 * Math.sin(frame / 4)} depthWrite={false} />
                </mesh>
              </group>
            )}
          </>
        )}
        {/* el brillo de "te deja todo impecable" en la canilla */}
        {a.brillo > 0 &&
          [0, 1, 2, 3].map((k) => {
            const t = ((frame + k * 9) % 36) / 36;
            return (
              <mesh key={k} position={electricista ? [LAMPARA[0] - 0.33 + k * 0.22, LAMPARA[1] - 0.25 + t * 0.35, LAMPARA[2] + 0.1] : [VITRINA.x - 0.3 + k * 0.22, 1.1 + t * 0.35, VITRINA.z - 0.1]} scale={(1 - t) * a.brillo}>
                <octahedronGeometry args={[0.06, 0]} />
                <meshBasicMaterial color="#FFF3B0" />
              </mesh>
            );
          })}
      </Cocina>
    );
  };
  return Interior;
};

// la cocina de la señora: el caño roto bajo la pileta tira agua y el charco crece; ella con las manos en la cabeza.
// a.brillo = cuánta agua sale (0 a 1), a.placas = el tamaño del charco (0 a 1).
export const CocinaSenora: React.FC<InteriorProps> = ({grupo, a}) => {
  const frame = useCurrentFrame();
  const gotas = useMemo(() => {
    const r = azar(404);
    return Array.from({length: 26}, () => ({vx: (r() - 0.5) * 0.9, vz: 0.5 + r() * 0.9, vy: 1.2 + r() * 1.2, fase: r()}));
  }, []);
  const agua = useMemo(() => new THREE.MeshLambertMaterial({color: '#7CC6F2', transparent: true, opacity: 0.85}), []);
  const charco = useMemo(() => new THREE.MeshLambertMaterial({color: '#6FB8E8', transparent: true, opacity: 0.7}), []);
  return (
    <Cocina grupo={grupo} color="#F7EDE8">
      {/* el chorro: gotas que salen del mueble de la pileta y caen */}
      {a.brillo > 0.01 &&
        gotas.map((g, k) => {
          const t = ((frame / 30 + g.fase) % 0.7) / 0.7;
          const x = VITRINA.x + 0.1 + g.vx * t;
          const z = VITRINA.z + 0.42 + g.vz * t;
          const y = 0.35 + g.vy * t - 2.6 * t * t;
          if (y < 0.03) return null;
          return (
            <mesh key={k} position={[x, y, z]} material={agua} scale={a.brillo}>
              <sphereGeometry args={[0.035, 6, 5]} />
            </mesh>
          );
        })}
      {a.placas > 0.01 && (
        <mesh position={[VITRINA.x + 0.2, 0.03, VITRINA.z + 1.0]} rotation={[-Math.PI / 2, 0, 0]} scale={[a.placas * 1.4, a.placas, 1]} material={charco}>
          <circleGeometry args={[0.9, 28]} />
        </mesh>
      )}
      {/* la señora, desesperada */}
      <Persona x={VITRINA.x + 1.1} z={VITRINA.z + 1.5} y={0.02} rumbo={Math.PI + 0.5 + Math.sin(frame / 6) * 0.15} k={8} ropa="#D96C8C" grupo={grupo} brazo={0.85 + 0.15 * Math.sin(frame / 4)} />
    </Cocina>
  );
};

// las casas: el local del kit sin toldo ni cartel, con la vidriera de una casa
const SinIcono: React.FC<IconoProps> = () => null;
export const crearCasa = (Interior: React.FC<InteriorProps>) => crearLocal({Interior, Icono: SinIcono, vidrio: ['#5D6A72', '#FFF1D6'], casa: true});

// ---------- El edificio del medio, con el departamento de la señora en el cuarto piso ----------
// (Pedro, 7/11/2026: "que la señora no esté del lado del que tiene más reseñas, que esté en el medio, en el edificio,
// cuatro pisos más arriba"). Es el mismo edificio de la ciudad (mundo.ts lo saltea en este video) con el frente del
// cuarto piso aparte: se borra como el corte de los locales y se ve la cocina, con el caño roto.
export const EDIFICIO: Lote = {x0: -2.2, x1: 3.2, z0: -22, z1: -10.5, pisos: 8, color: '#E8DDC8', estilo: 1, local: 'n'};
export const esElEdificio = (l: Lote) => l.x0 === EDIFICIO.x0 && l.x1 === EDIFICIO.x1 && l.pisos === EDIFICIO.pisos && l.z1 === EDIFICIO.z1;
export const PISO_DEPTO = 4;
const Y_DEPTO = PISO_DEPTO * PISO;
// el centro del departamento (para la cámara)
export const DEPTO_W: [number, number, number] = [0.6, Y_DEPTO + 1.3, EDIFICIO.z1 - 1.5];

// un plano con la textura repetida nu × nv veces
const planosUV = new Map<string, THREE.PlaneGeometry>();
const planoUV = (w: number, h: number, nu: number, nv: number) => {
  const k = [w, h, nu, nv].join('|');
  if (!planosUV.has(k)) {
    const g = new THREE.PlaneGeometry(w, h);
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * nu, uv.getY(i) * nv);
    planosUV.set(k, g);
  }
  return planosUV.get(k)!;
};

// apagon (los electricistas): el cuarto se queda a oscuras y la señora alumbra con la linterna del celu
export const EdificioMedio: React.FC<{abre: number; agua: number; charco: number; apagon?: number}> = ({abre, agua, charco, apagon = 0}) => {
  const frame = useCurrentFrame();
  const l = EDIFICIO;
  const ancho = l.x1 - l.x0;
  const fondo = l.z1 - l.z0;
  const alto = l.pisos * PISO;
  const cx = (l.x0 + l.x1) / 2;
  const cz = (l.z0 + l.z1) / 2;
  const ux = Math.max(1, Math.round(ancho / 2.4));
  const uz = Math.max(1, Math.round(fondo / 2.4));
  const pared = useMemo(() => mate('#ffffff', 'ciudad', {map: ventanas(l.color, l.estilo), side: THREE.DoubleSide}), [l.color, l.estilo]);
  // el frente del cuarto piso: se borra cuando se abre
  const panel = useMemo(() => new THREE.MeshLambertMaterial({map: ventanas(l.color, l.estilo), transparent: true}), [l.color, l.estilo]);
  panel.opacity = 1 - Math.min(1, abre * 1.6);
  const local = useMemo(() => mate('#ffffff', 'ciudad', {map: texLocal(l.color)}), [l.color]);
  const borde = mate(aclarar(l.color, 0.35), 'ciudad');
  const gotas = useMemo(() => {
    const g = azar(515);
    return Array.from({length: 26}, () => ({vx: (g() - 0.5) * 0.9, vz: 0.5 + g() * 0.9, vy: 1.2 + g() * 1.2, fase: g()}));
  }, []);
  const aguaMat = useMemo(() => new THREE.MeshLambertMaterial({color: '#7CC6F2', transparent: true, opacity: 0.85}), []);
  const charcoMat = useMemo(() => new THREE.MeshLambertMaterial({color: '#6FB8E8', transparent: true, opacity: 0.7}), []);
  const yd = Y_DEPTO;
  const zf = l.z1; // el frente
  const zFondo = zf - 3.1; // el fondo de la cocina
  return (
    <group>
      {/* el frente: los pisos de abajo, el del departamento (aparte) y los de arriba */}
      <mesh position={[cx, yd / 2, zf]} geometry={planoUV(ancho, yd, ux, PISO_DEPTO)} material={pared} receiveShadow castShadow />
      {panel.opacity > 0.01 && <mesh position={[cx, yd + PISO / 2, zf + 0.005]} geometry={planoUV(ancho, PISO, ux, 1)} material={panel} />}
      <mesh position={[cx, (yd + PISO + alto) / 2, zf]} geometry={planoUV(ancho, alto - yd - PISO, ux, l.pisos - PISO_DEPTO - 1)} material={pared} castShadow />
      {/* los costados, el fondo y el techo con su borde */}
      {[1, -1].map((s) => (
        <mesh key={s} position={[s > 0 ? l.x1 : l.x0, alto / 2, cz]} rotation={[0, (s * Math.PI) / 2, 0]} geometry={planoUV(fondo, alto, uz, l.pisos)} material={pared} castShadow />
      ))}
      <mesh position={[cx, alto / 2, l.z0]} rotation={[0, Math.PI, 0]} geometry={planoUV(ancho, alto, ux, l.pisos)} material={pared} />
      <mesh position={[cx, alto, cz]} rotation={[-Math.PI / 2, 0, 0]} material={mate(TECHO, 'ciudad')} receiveShadow>
        <planeGeometry args={[ancho, fondo]} />
      </mesh>
      {[l.z1 - 0.14, l.z0 + 0.14].map((z, k) => (
        <mesh key={'b' + k} position={[cx, alto + 0.25, z]} material={borde} castShadow>
          <boxGeometry args={[ancho, 0.5, 0.28]} />
        </mesh>
      ))}
      {[l.x0 + 0.14, l.x1 - 0.14].map((x, k) => (
        <mesh key={'c' + k} position={[x, alto + 0.25, cz]} material={borde} castShadow>
          <boxGeometry args={[0.28, 0.5, fondo]} />
        </mesh>
      ))}
      {/* la planta baja con la vidriera, como los demás */}
      <mesh position={[cx, 1.55, zf + 0.25]} geometry={planoUV(ancho - 0.3, 3.1, 1, 1)} material={local} />
      {/* el departamento: paredes, piso y techo propios, y la cocina */}
      <mesh position={[cx, yd + PISO / 2, zFondo]} material={mate('#F3EADF', 'r2')} receiveShadow>
        <planeGeometry args={[ancho - 0.2, PISO]} />
      </mesh>
      {[l.x0 + 0.1, l.x1 - 0.1].map((x, k) => (
        <mesh key={'p' + k} position={[x, yd + PISO / 2, (zf + zFondo) / 2]} rotation={[0, k === 0 ? Math.PI / 2 : -Math.PI / 2, 0]} material={mate('#EFE3D4', 'r2')}>
          <planeGeometry args={[zf - zFondo, PISO]} />
        </mesh>
      ))}
      <mesh position={[cx, yd + 0.02, (zf + zFondo) / 2]} rotation={[-Math.PI / 2, 0, 0]} material={mate('#ffffff', 'r2', {map: pisoCocina()})} receiveShadow>
        <planeGeometry args={[ancho - 0.2, zf - zFondo]} />
      </mesh>
      <mesh position={[cx, yd + PISO - 0.02, (zf + zFondo) / 2]} rotation={[Math.PI / 2, 0, 0]} material={mate('#F7F3EC', 'r2')}>
        <planeGeometry args={[ancho - 0.2, zf - zFondo]} />
      </mesh>
      <pointLight position={[cx, yd + PISO - 0.4, zf - 1.4]} intensity={6 * (1 - 0.95 * apagon)} distance={7} decay={2} color="#FFF3D6" />
      {apagon > 0.01 && (
        <mesh position={[cx, yd + PISO / 2, zf - 0.04]}>
          <planeGeometry args={[ancho - 0.2, PISO - 0.04]} />
          <meshBasicMaterial color="#0A0F1E" transparent opacity={0.5 * apagon} depthWrite={false} />
        </mesh>
      )}
      {/* la mesada con la pileta, los muebles y la heladera */}
      <group position={[0, yd, 0]}>
        <Mueble x={0.1} y={0.43} z={zFondo + 0.32} ancho={3.2} alto={0.86} fondo={0.6} grupo="r2" color="#F7EDE8" puertas={5} />
        <mesh position={[0.1, 0.88, zFondo + 0.32]} material={mate('#EAE6DF', 'r2')}>
          <boxGeometry args={[3.26, 0.05, 0.64]} />
        </mesh>
        <mesh position={[0.3, 0.89, zFondo + 0.32]} material={mate('#9AA3AB', 'r2')}>
          <boxGeometry args={[0.7, 0.02, 0.42]} />
        </mesh>
        <mesh position={[0.3, 1.05, zFondo + 0.12]} material={mate('#C9CFD5', 'r2')}>
          <cylinderGeometry args={[0.025, 0.025, 0.32, 8]} />
        </mesh>
        <Mueble x={0.1} y={1.9} z={zFondo + 0.18} ancho={3.2} alto={0.55} fondo={0.32} grupo="r2" color="#F7EDE8" puertas={5} />
        <mesh position={[2.4, 0.95, zFondo + 0.36]} material={mate('#E8ECEF', 'r2')} castShadow>
          <boxGeometry args={[0.7, 1.9, 0.66]} />
        </mesh>
        {/* el caño roto: las gotas que salen del mueble de la pileta y el charco */}
        {agua > 0.01 &&
          gotas.map((gt, k) => {
            const t = ((frame / 30 + gt.fase) % 0.7) / 0.7;
            const y = 0.35 + gt.vy * t - 2.6 * t * t;
            if (y < 0.03) return null;
            return (
              <mesh key={k} position={[0.3 + gt.vx * t, y, zFondo + 0.65 + gt.vz * t]} material={aguaMat} scale={agua}>
                <sphereGeometry args={[0.035, 6, 5]} />
              </mesh>
            );
          })}
        {charco > 0.01 && (
          <mesh position={[0.4, 0.03, zFondo + 1.3]} rotation={[-Math.PI / 2, 0, 0]} scale={[charco * 1.3, charco * 0.9, 1]} material={charcoMat}>
            <circleGeometry args={[0.9, 28]} />
          </mesh>
        )}
        {/* la señora, con el teléfono en la mano: llama al plomero */}
        <Persona x={1.35} z={zf - 0.9} y={0.02} rumbo={-0.5 + Math.sin(frame / 9) * 0.12} k={8} ropa="#D96C8C" grupo="r2" brazo={1} />
        {/* la linterna del celu, por encima de lo oscuro */}
        {apagon > 0.01 && (
          <group position={[1.53, 1.14, zf - 0.76]} rotation={[0, -0.5, 0]}>
            <mesh renderOrder={5}>
              <sphereGeometry args={[0.05, 10, 8]} />
              <meshBasicMaterial color="#FFFFFF" transparent opacity={apagon} depthTest={false} />
            </mesh>
            <mesh renderOrder={5}>
              <sphereGeometry args={[0.14, 14, 10]} />
              <meshBasicMaterial color="#FFF4C8" transparent opacity={0.35 * apagon} depthTest={false} depthWrite={false} />
            </mesh>
          </group>
        )}
        <mesh position={[1.53, 1.12, zf - 0.78]} rotation={[0, -0.5, 0.3]} material={mate('#16171A', 'r2')}>
          <boxGeometry args={[0.05, 0.16, 0.02]} />
        </mesh>
      </group>
    </group>
  );
};
