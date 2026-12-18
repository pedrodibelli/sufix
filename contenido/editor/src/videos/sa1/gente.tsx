// "Si abriera un restaurante" (12/11/2026): la gente nueva. Muñecos redondeados tipo juguete de vinilo (cabeza grande,
// ojitos, boca, peinados), distintos de los bloquecitos de la maqueta de "Dos restaurantes". Todo con primitivas.
import React from 'react';
import * as THREE from 'three';

export type V3 = [number, number, number];

// ---------- materiales y geometrías compartidas ----------
const MATS = new Map<string, THREE.MeshStandardMaterial>();
export const mat = (color: string, rough = 0.62, metal = 0, emis?: string, emisI = 1) => {
  const k = `${color}|${rough}|${metal}|${emis}|${emisI}`;
  let m = MATS.get(k);
  if (!m) {
    m = new THREE.MeshStandardMaterial({color, roughness: rough, metalness: metal, emissive: emis ?? '#000000', emissiveIntensity: emis ? emisI : 0});
    MATS.set(k, m);
  }
  return m;
};
export const ESF = new THREE.SphereGeometry(1, 40, 28);
export const CIL = new THREE.CylinderGeometry(1, 1, 1, 40);
export const CAJA = new THREE.BoxGeometry(1, 1, 1);
const CAPS = new Map<string, THREE.CapsuleGeometry>();
export const caps = (r: number, l: number) => {
  const k = `${r}|${l}`;
  let g = CAPS.get(k);
  if (!g) {
    g = new THREE.CapsuleGeometry(r, l, 10, 24);
    CAPS.set(k, g);
  }
  return g;
};
const CASCO = new THREE.SphereGeometry(1, 40, 20, 0, Math.PI * 2, 0, Math.PI * 0.52);
const SONRISA = new THREE.TorusGeometry(0.032, 0.0075, 8, 20, Math.PI);
const BARBA = new THREE.SphereGeometry(1, 40, 16, 0, Math.PI * 2, Math.PI * 0.6, Math.PI * 0.4);
const CAPA = new THREE.CylinderGeometry(0.13, 0.33, 0.52, 40, 1, true);

// ---------- el celular ----------
export const Celu: React.FC<{pantalla?: string; brillo?: number}> = ({pantalla = '#7FB2FF', brillo = 1}) => (
  <group>
    <mesh geometry={CAJA} material={mat('#17181c', 0.35, 0.4)} scale={[0.078, 0.009, 0.158]} castShadow />
    <mesh position={[0, 0.0052, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[0.068, 0.146]} />
      <meshBasicMaterial color={new THREE.Color(pantalla).multiplyScalar(brillo)} toneMapped={false} />
    </mesh>
  </group>
);

// ---------- la persona ----------
export type Peinado = 'corto' | 'largo' | 'rodete' | 'rulos' | 'gorra' | 'pelado' | 'jopo' | 'mal';
export type Look = {piel: string; ropa: string; pelo: string; pantalon: string; peinado: Peinado; delantal?: string; barba?: boolean};
export type Pose = {
  sentado?: boolean;
  paso?: number; // fase de la caminata (rad); sin esto, quieto
  brazoD?: [number, number]; // [hacia adelante, hacia afuera] en rad
  brazoI?: [number, number];
  celu?: 'D' | 'I';
  pantalla?: string;
  enojo?: number;
  feliz?: number;
  cabeza?: [number, number]; // [mira abajo, gira]
  salto?: number;
  inclina?: number; // el torso hacia adelante
  mueca?: boolean; // la boca para abajo (preocupado), sin las cejas del enojado
  capa?: string; // la capa de la barbería (tapa el torso y los brazos)
};

const mezcla = (a: string, b: string, t: number) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), t).getHexString();

const Brazo: React.FC<{lado: 1 | -1; rot: [number, number]; ropa: string; piel: string; celu?: boolean; pantalla?: string}> = ({lado, rot, ropa, piel, celu, pantalla}) => (
  <group position={[lado * 0.19, 0.5, 0]} rotation={[-rot[0], 0, lado * (0.12 + rot[1])]}>
    <mesh geometry={caps(0.052, 0.17)} material={mat(ropa)} position={[0, -0.12, 0]} castShadow />
    <mesh geometry={ESF} material={mat(piel, 0.55)} position={[0, -0.27, 0]} scale={0.058} castShadow />
    {celu ? (
      <group position={[-lado * 0.02, -0.3, 0.05]} rotation={[rot[0] - 1.05, 0, 0]}>
        <Celu pantalla={pantalla} />
      </group>
    ) : null}
  </group>
);

export const Persona: React.FC<{look: Look; pos: V3; giro?: number; pose?: Pose; escala?: number}> = ({look, pos, giro = 0, pose = {}, escala = 1}) => {
  const {sentado, paso, enojo = 0, feliz = 0, cabeza = [0, 0], salto = 0, inclina = 0} = pose;
  const anda = paso !== undefined;
  const sw = anda ? Math.sin(paso!) * 0.75 : 0;
  const cadera = sentado ? 0.47 : 0.4;
  const bob = anda ? Math.abs(Math.cos(paso!)) * 0.028 : 0;
  const piel = enojo > 0 ? mezcla(look.piel, '#E0463A', enojo * 0.55) : look.piel;
  const bD: [number, number] = pose.brazoD ?? [anda ? -sw * 0.8 : sentado ? 0.55 : 0.05, 0];
  const bI: [number, number] = pose.brazoI ?? [anda ? sw * 0.8 : sentado ? 0.55 : 0.05, 0];
  const mPiel = mat(piel, 0.55);
  const mPant = mat(look.pantalon, 0.7);
  const mZap = mat('#1d1a1a', 0.5);
  const mPelo = mat(look.pelo, 0.75);
  return (
    <group position={[pos[0], pos[1] + salto + bob, pos[2]]} rotation={[0, giro, 0]} scale={escala}>
      {/* piernas */}
      {sentado ? (
        [-1, 1].map((l) => (
          <group key={l} position={[l * 0.085, cadera, 0]}>
            <mesh geometry={caps(0.07, 0.16)} material={mPant} position={[0, 0, 0.13]} rotation={[Math.PI / 2, 0, 0]} castShadow />
            <mesh geometry={caps(0.062, 0.2)} material={mPant} position={[0, -0.16, 0.26]} castShadow />
            <mesh geometry={ESF} material={mZap} position={[0, -0.33, 0.29]} scale={[0.065, 0.045, 0.1]} castShadow />
          </group>
        ))
      ) : (
        [-1, 1].map((l) => (
          <group key={l} position={[l * 0.085, cadera, 0]} rotation={[l * sw, 0, 0]}>
            <mesh geometry={caps(0.068, 0.22)} material={mPant} position={[0, -0.17, 0]} castShadow />
            <mesh geometry={ESF} material={mZap} position={[0, -0.36, 0.03]} scale={[0.066, 0.045, 0.1]} castShadow />
          </group>
        ))
      )}
      {/* torso, brazos y cabeza (se inclinan juntos) */}
      <group position={[0, cadera - 0.02, 0]} rotation={[inclina, 0, 0]}>
        <mesh geometry={caps(0.165, 0.2)} material={mat(look.ropa)} position={[0, 0.27, 0]} castShadow />
        {look.delantal ? <mesh geometry={caps(0.17, 0.12)} material={mat(look.delantal, 0.7)} position={[0, 0.18, 0.012]} scale={[0.86, 1, 1]} castShadow /> : null}
        {pose.capa ? (
          <>
            <mesh geometry={CAPA} position={[0, 0.3, 0.03]} castShadow>
              <meshStandardMaterial color={pose.capa} roughness={0.75} side={THREE.DoubleSide} />
            </mesh>
            <mesh geometry={CIL} material={mat('#C9973F', 0.4, 0.6)} position={[0, 0.555, 0.03]} scale={[0.135, 0.02, 0.135]} />
          </>
        ) : (
          <>
            <Brazo lado={1} rot={bD} ropa={look.ropa} piel={piel} celu={pose.celu === 'D'} pantalla={pose.pantalla} />
            <Brazo lado={-1} rot={bI} ropa={look.ropa} piel={piel} celu={pose.celu === 'I'} pantalla={pose.pantalla} />
          </>
        )}
        <group position={[0, 0.72, 0.01]} rotation={[cabeza[0], cabeza[1], 0]}>
          <mesh geometry={ESF} material={mPiel} scale={[0.205, 0.195, 0.195]} castShadow />
          {/* ojos */}
          {[-1, 1].map((l) => (
            <mesh key={l} geometry={ESF} material={mat('#1b1b1f', 0.3)} position={[l * 0.068, 0.012, 0.18]} scale={[0.021, 0.026 * (1 - feliz * 0.35), 0.014]} />
          ))}
          {/* cachetes */}
          {[-1, 1].map((l) => (
            <mesh key={l} geometry={ESF} position={[l * 0.115, -0.045, 0.15]} scale={[0.034, 0.022, 0.012]}>
              <meshStandardMaterial color="#FF7F8A" transparent opacity={0.25 + feliz * 0.45} roughness={0.8} />
            </mesh>
          ))}
          {/* boca: sonrisa o mueca */}
          <mesh geometry={SONRISA} material={mat('#3a1d1d', 0.5)} position={[0, enojo > 0.5 || pose.mueca ? -0.088 : -0.055, 0.185]} rotation={[0, 0, enojo > 0.5 || pose.mueca ? 0 : Math.PI]} scale={[1 + feliz * 0.2, 1 + feliz * 0.25, 1]} />
          {/* cejas del enojado */}
          {enojo > 0.3
            ? [-1, 1].map((l) => <mesh key={l} geometry={CAJA} material={mat('#2a1a16', 0.6)} position={[l * 0.07, 0.075, 0.178]} rotation={[0, 0, l * 0.5]} scale={[0.08, 0.02, 0.012]} />)
            : null}
          {look.barba ? <mesh geometry={BARBA} material={mPelo} scale={[0.213, 0.21, 0.207]} position={[0, 0.004, 0.004]} /> : null}
          {/* pelo */}
          {look.peinado === 'mal' ? (
            <>
              <mesh geometry={CAJA} material={mPelo} position={[0.07, 0.185, 0.02]} rotation={[0, 0.5, 0.25]} scale={[0.07, 0.06, 0.3]} castShadow />
              <mesh geometry={ESF} material={mPelo} position={[-0.13, 0.1, -0.08]} scale={[0.07, 0.09, 0.08]} castShadow />
              <mesh geometry={ESF} material={mPelo} position={[-0.02, 0.17, -0.12]} scale={[0.05, 0.05, 0.06]} castShadow />
            </>
          ) : look.peinado !== 'pelado' ? (
            <mesh geometry={CASCO} material={look.peinado === 'gorra' ? mat(look.pelo, 0.6) : mPelo} scale={[0.214, 0.208, 0.208]} rotation={[-0.42, 0, 0]} position={[0, 0.006, -0.004]} castShadow />
          ) : null}
          {look.peinado === 'jopo' ? <mesh geometry={ESF} material={mPelo} position={[0, 0.17, 0.085]} rotation={[-0.3, 0, 0]} scale={[0.15, 0.085, 0.13]} castShadow /> : null}
          {look.peinado === 'largo' ? <mesh geometry={ESF} material={mPelo} position={[0, -0.1, -0.09]} scale={[0.205, 0.26, 0.15]} castShadow /> : null}
          {look.peinado === 'rodete' ? <mesh geometry={ESF} material={mPelo} position={[0, 0.2, -0.07]} scale={0.085} castShadow /> : null}
          {look.peinado === 'rulos'
            ? [0, 1, 2, 3, 4, 5, 6, 7].map((k) => {
                const a = (k / 8) * Math.PI * 2;
                return <mesh key={k} geometry={ESF} material={mPelo} position={[Math.cos(a) * 0.15, 0.12 + (k % 2) * 0.03, Math.sin(a) * 0.15 - 0.03]} scale={0.085} castShadow />;
              })
            : null}
          {look.peinado === 'gorra' ? <mesh geometry={CIL} material={mat(look.pelo, 0.6)} position={[0, 0.085, 0.17]} rotation={[0.25, 0, 0]} scale={[0.125, 0.018, 0.13]} castShadow /> : null}
        </group>
      </group>
    </group>
  );
};

export const LOOKS: Look[] = [
  {piel: '#F2C9A5', ropa: '#E9B44C', pelo: '#3B2417', pantalon: '#2B3A55', peinado: 'corto'}, // 0 Tomi
  {piel: '#C98F62', ropa: '#E86A5C', pelo: '#1E1512', pantalon: '#30343F', peinado: 'largo'}, // 1 Ana
  {piel: '#8D5B3B', ropa: '#F1EDE4', pelo: '#15100E', pantalon: '#3A2E2A', peinado: 'rulos'},
  {piel: '#F5D4B8', ropa: '#4FA5A0', pelo: '#C98A3B', pantalon: '#2A2F45', peinado: 'rodete'},
  {piel: '#E0AC84', ropa: '#B79CE8', pelo: '#5A3420', pantalon: '#22262E', peinado: 'largo'},
  {piel: '#F2C9A5', ropa: '#3F6FD8', pelo: '#D7D2CB', pantalon: '#3B3B3B', peinado: 'corto'},
  {piel: '#6F4630', ropa: '#F4A63B', pelo: '#120D0B', pantalon: '#263247', peinado: 'corto'},
  {piel: '#F7DCC6', ropa: '#D9577E', pelo: '#8A4B22', pantalon: '#2E2A3A', peinado: 'rodete'},
  {piel: '#C98F62', ropa: '#2F9E6E', pelo: '#2A1A12', pantalon: '#1F2430', peinado: 'gorra'},
  {piel: '#F2C9A5', ropa: '#F1EDE4', pelo: '#E8C36A', pantalon: '#41506B', peinado: 'largo'},
  {piel: '#A9704A', ropa: '#C8553D', pelo: '#1A1310', pantalon: '#2A2A2A', peinado: 'pelado'},
  {piel: '#F5D4B8', ropa: '#7FB2FF', pelo: '#3B2417', pantalon: '#333A4D', peinado: 'rulos'},
  {piel: '#E0AC84', ropa: '#F2D06B', pelo: '#2A1A12', pantalon: '#3A2E2A', peinado: 'rodete'},
  {piel: '#8D5B3B', ropa: '#E8E2D6', pelo: '#0F0C0B', pantalon: '#2B3A55', peinado: 'corto'},
];
export const MOZO: Look = {piel: '#E8B890', ropa: '#F4F1EA', pelo: '#2A1A12', pantalon: '#1B1B1F', peinado: 'corto', delantal: '#1B1B1F'};
export const ENOJADO: Look = {piel: '#F0C7A3', ropa: '#6C7A89', pelo: '#3A2A20', pantalon: '#2A2A30', peinado: 'pelado'};
