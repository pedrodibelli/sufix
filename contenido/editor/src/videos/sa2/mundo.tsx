// SA2 "Si abriera una barbería" (13/11/2026): el local. Piso damero, estaciones contra las dos paredes (panel de madera,
// espejo redondo con aro de luz, mesada, sillón de cuero rojo) y la tarjeta pegada al lado de cada espejo. La gente, la
// tarjeta y la fachada son las de SA1 (../sa1), con barba, capa y otro tema.
import React from 'react';
import * as THREE from 'three';
import {CAJA, CIL, ESF, Persona, caps, mat, type Look, type Pose, type V3} from '../sa1/gente';
import {BRONCE, Brillo, TX, Tarjeta, azar, lienzo, preparar, type Tema} from '../sa1/mundo';

export const TEMA_BARBERIA: Tema = {pared: '#161B26', banda: '#0E1118', arriba: '#3A4353', puerta: '#20242E', toldo: 'toldoB', vidriera: 'vidrieraB', neon: 'neonB', neonOff: 'neonBOff', neonColor: '#35D6FF', luz: '#FFE9C8', poste: true};

let promesa: Promise<void> | null = null;
const neon = (texto: string, color: string, halo: string, tam = 190) =>
  lienzo(1024, 384, (c) => {
    c.clearRect(0, 0, 1024, 384);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = `400 ${tam}px 'Shadows Into Light'`;
    if (halo) {
      c.shadowColor = halo;
      for (const b of [60, 34, 16]) {
        c.shadowBlur = b;
        c.fillStyle = color;
        c.fillText(texto, 512, 196);
      }
      c.shadowBlur = 0;
      c.fillStyle = '#FFFFFF';
    } else c.fillStyle = color;
    c.fillText(texto, 512, 196);
  });
export const prepararB = () =>
  (promesa ??= (async () => {
    await preparar();
    // el piso damero
    TX.damero = lienzo(512, 512, (c) => {
      for (let y = 0; y < 4; y++)
        for (let x = 0; x < 4; x++) {
          c.fillStyle = (x + y) % 2 ? '#17181B' : '#EAE5D9';
          c.fillRect(x * 128, y * 128, 128, 128);
        }
    });
    TX.damero.wrapS = TX.damero.wrapT = THREE.RepeatWrapping;
    TX.damero.repeat.set(7, 10.5);
    // azulejos blancos tipo subte
    TX.azulejo = lienzo(512, 512, (c) => {
      c.fillStyle = '#B9C0C8';
      c.fillRect(0, 0, 512, 512);
      for (let y = 0; y < 8; y++)
        for (let x = -1; x < 4; x++) {
          const v = azar(y * 9 + x);
          c.fillStyle = `hsl(40, 18%, ${90 + v * 5}%)`;
          c.fillRect(x * 128 + (y % 2) * 64 + 3, y * 64 + 3, 122, 58);
        }
    });
    TX.azulejo.wrapS = TX.azulejo.wrapT = THREE.RepeatWrapping;
    TX.neonB = neon('Mi barbería', '#9BEBFF', '#19C8FF');
    TX.neonBOff = neon('Mi barbería', '#4a4f55', '');
    TX.neonShop = neon('Barber Shop', '#FF9AA8', '#FF3B55', 180);
    TX.toldoB = lienzo(512, 64, (c) => {
      ['#C8323A', '#F3EFE6', '#27408B', '#F3EFE6'].forEach((col, k) => {
        c.fillStyle = col;
        c.fillRect(k * 64, 0, 64, 64);
        c.fillRect(256 + k * 64, 0, 64, 64);
      });
    });
    // el poste de barbero: rayas en diagonal que suben
    TX.poste = lienzo(128, 256, (c) => {
      c.fillStyle = '#F6F3EC';
      c.fillRect(0, 0, 128, 256);
      ['#D4313B', '#2A47A0'].forEach((col, k) => {
        c.fillStyle = col;
        for (let y = -256; y < 512; y += 128) {
          c.beginPath();
          c.moveTo(0, y + k * 64);
          c.lineTo(128, y + k * 64 - 128);
          c.lineTo(128, y + k * 64 - 96);
          c.lineTo(0, y + k * 64 + 32);
          c.fill();
        }
      });
    });
    TX.poste.wrapS = TX.poste.wrapT = THREE.RepeatWrapping;
    // la vidriera: adentro, luz blanca cálida, los aros de los espejos y la gente en los sillones
    TX.vidrieraB = lienzo(512, 512, (c) => {
      const g = c.createLinearGradient(0, 0, 0, 512);
      g.addColorStop(0, '#FFF4DE');
      g.addColorStop(0.6, '#E9D9BD');
      g.addColorStop(1, '#6B5A48');
      c.fillStyle = g;
      c.fillRect(0, 0, 512, 512);
      for (let k = 0; k < 3; k++) {
        const x = 100 + k * 156;
        c.strokeStyle = 'rgba(255,255,255,0.95)';
        c.lineWidth = 9;
        c.shadowColor = '#fff';
        c.shadowBlur = 24;
        c.beginPath();
        c.arc(x, 150, 62, 0, Math.PI * 2);
        c.stroke();
        c.shadowBlur = 0;
        c.fillStyle = 'rgba(190,206,220,0.75)';
        c.beginPath();
        c.arc(x, 150, 56, 0, Math.PI * 2);
        c.fill();
      }
      c.fillStyle = 'rgba(40,30,26,0.85)';
      for (const [x, y, r] of [[110, 330, 42], [200, 290, 40], [330, 335, 44], [420, 295, 40]] as const) {
        c.beginPath();
        c.arc(x, y, r, 0, Math.PI * 2);
        c.fill();
        c.beginPath();
        c.ellipse(x, y + 130, r * 1.3, 100, 0, 0, Math.PI * 2);
        c.fill();
      }
      c.fillRect(0, 450, 512, 62);
    });
  })());

// ---------- las estaciones ----------
export const PARED = 1.8;
export const ESTACIONES: {lado: 1 | -1; z: number; silla: number}[] = [
  {lado: -1, z: 1.5, silla: 1.0 - Math.PI / 2}, // la del protagonista: el sillón girado hacia el salón
  {lado: 1, z: 0.45, silla: Math.PI + 0.35},
  {lado: -1, z: -0.65, silla: Math.PI - 0.4},
  {lado: 1, z: -1.7, silla: Math.PI + 0.9},
  {lado: -1, z: -2.75, silla: Math.PI - 0.8},
  {lado: 1, z: -3.8, silla: Math.PI + 0.3},
  {lado: -1, z: -4.85, silla: Math.PI - 0.5},
];
export const ALTO_TARJETA = 1.15;
// la tarjeta va pegada al panel, del lado de la cámara
export const tarjetaDe = (k: number): V3 => [ESTACIONES[k].lado * (PARED - 0.046), ALTO_TARJETA, ESTACIONES[k].z + 0.66];
export const giroTarjeta = (k: number): V3 => [0, -ESTACIONES[k].lado * (Math.PI / 2), 0];
export const sillaDe = (k: number): V3 => [ESTACIONES[k].lado * (PARED - 1.05), 0, ESTACIONES[k].z];

const CUERO = '#A32A2E';
const CROMO = () => mat('#D8DADF', 0.22, 0.95);
let matPanel: THREE.MeshStandardMaterial | null = null;
let matEspejo: THREE.MeshStandardMaterial | null = null;

export const Sillon: React.FC = () => (
  <group>
    <mesh geometry={CIL} material={CROMO()} position={[0, 0.02, 0]} scale={[0.27, 0.04, 0.27]} receiveShadow castShadow />
    <mesh geometry={CIL} material={CROMO()} position={[0, 0.16, 0]} scale={[0.055, 0.28, 0.055]} castShadow />
    <mesh geometry={caps(0.07, 0.36)} material={mat(CUERO, 0.45)} position={[0, 0.33, 0]} rotation={[0, 0, Math.PI / 2]} scale={[1, 1, 3.4]} castShadow receiveShadow />
    <mesh geometry={caps(0.06, 0.36)} material={mat(CUERO, 0.45)} position={[0, 0.72, -0.27]} rotation={[0, 0, Math.PI / 2]} scale={[5.2, 1, 1]} castShadow />
    <mesh geometry={caps(0.05, 0.16)} material={mat(CUERO, 0.45)} position={[0, 1.1, -0.28]} rotation={[0, 0, Math.PI / 2]} scale={[1.6, 1, 1]} castShadow />
    {[-1, 1].map((l) => (
      <group key={l}>
        <mesh geometry={caps(0.035, 0.3)} material={mat(CUERO, 0.45)} position={[l * 0.3, 0.6, -0.02]} rotation={[Math.PI / 2, 0, 0]} castShadow />
        <mesh geometry={CIL} material={CROMO()} position={[l * 0.3, 0.47, 0.1]} scale={[0.014, 0.24, 0.014]} />
      </group>
    ))}
    <mesh geometry={CAJA} material={CROMO()} position={[0, 0.13, 0.36]} scale={[0.34, 0.025, 0.14]} castShadow />
    <mesh geometry={CAJA} material={CROMO()} position={[0, 0.2, 0.26]} rotation={[0.9, 0, 0]} scale={[0.04, 0.025, 0.26]} />
  </group>
);

const CAPAS = ['#F4F1EA', '#1E2530', '#F4F1EA', '#2D4B8E', '#F4F1EA', '#1E2530', '#B33A3A'];
export type EstacionProps = {
  k: number;
  frame: number;
  tarjeta?: boolean;
  gente?: boolean; // false: a esa estación la gente se la pone otro (el protagonista)
  luz?: number;
  looks: Look[];
  barberos: Look[];
};
export const Estacion: React.FC<EstacionProps> = ({k, frame, tarjeta = true, gente = true, luz = 1, looks, barberos}) => {
  const {lado, z, silla} = ESTACIONES[k];
  matPanel ??= new THREE.MeshStandardMaterial({map: TX.madera, color: '#C79A70', roughness: 0.5});
  matEspejo ??= new THREE.MeshStandardMaterial({color: '#C9D4E0', metalness: 1, roughness: 0.07});
  const frascos = ['#2F7D8B', '#F1EDE4', '#C8553D', '#E7B24A', '#1E2530', '#7FB2FF'];
  const corta: Pose = {feliz: 0.5, brazoD: [2.0 + Math.sin(frame * 0.45 + k * 1.3) * 0.2, -0.25], brazoI: [1.45 + Math.sin(frame * 0.3 + k) * 0.1, 0.2], cabeza: [0.28, 0]};
  return (
    <group position={[lado * PARED, 0, z]} rotation={[0, -lado * (Math.PI / 2), 0]}>
      {/* el panel de madera, el espejo con su aro de luz y la tarjeta */}
      <mesh geometry={CAJA} material={matPanel} position={[0, 1.55, 0.02]} scale={[1.78, 1.4, 0.04]} receiveShadow />
      <mesh position={[0, 1.52, 0.045]} material={matEspejo}>
        <circleGeometry args={[0.43, 48]} />
      </mesh>
      <mesh position={[0, 1.52, 0.05]} material={mat('#101216', 0.4, 0.5)}>
        <torusGeometry args={[0.44, 0.022, 10, 60]} />
      </mesh>
      <mesh position={[0, 1.52, 0.06]}>
        <torusGeometry args={[0.475, 0.012, 8, 60]} />
        <meshBasicMaterial color={new THREE.Color('#FFF0D6').multiplyScalar(0.25 + 0.75 * luz)} toneMapped={false} />
      </mesh>
      <Brillo pos={[0, 1.52, 0.12]} tam={1.7} color="#FFE9C8" fuerza={0.32 * luz} />
      {tarjeta ? <Tarjeta pos={[lado * 0.66, ALTO_TARJETA, 0.046]} rot={[0, 0, 0]} /> : null}
      <pointLight position={[0, 1.6, 0.75]} color="#FFE9C8" intensity={2.4 * luz} distance={4.5} decay={2} />
      {/* la mesada con sus cosas */}
      <mesh geometry={CAJA} material={matPanel} position={[0, 0.82, 0.2]} scale={[1.34, 0.05, 0.38]} castShadow receiveShadow />
      <mesh geometry={CAJA} material={mat('#15171c', 0.45, 0.2)} position={[0, 0.4, 0.18]} scale={[1.24, 0.8, 0.32]} castShadow receiveShadow />
      {[-1, 1].map((a) => (
        <mesh key={a} geometry={CAJA} material={BRONCE()} position={[a * 0.3, 0.55, 0.345]} scale={[0.2, 0.02, 0.02]} />
      ))}
      {[-0.5, -0.38, -0.25, 0.3, 0.44].map((x, j) => {
        const h = 0.1 + azar(k * 11 + j) * 0.09;
        return <mesh key={j} geometry={CIL} material={mat(frascos[(j + k) % 6], 0.25)} position={[x, 0.845 + h / 2, 0.16 + (j % 2) * 0.08]} scale={[0.03, h, 0.03]} castShadow />;
      })}
      <mesh geometry={CAJA} material={mat('#1E2530', 0.4)} position={[0.05, 0.86, 0.26]} rotation={[0, 0.4, 0]} scale={[0.05, 0.04, 0.16]} castShadow />
      {/* el sillón, el cliente con la capa y el barbero */}
      <group position={[0, 0, 1.05]} rotation={[0, silla, 0]}>
        <Sillon />
        {gente ? (
          <>
            <Persona look={looks[(k * 2) % looks.length]} pos={[0, -0.07, 0.02]} pose={{sentado: true, capa: CAPAS[k % 7], feliz: 0.4, cabeza: [0.05, Math.sin(frame * 0.05 + k) * 0.1]}} />
            <Persona look={barberos[k % barberos.length]} pos={[0.55, 0, -0.25]} giro={-1.14} pose={corta} escala={1.18} />
          </>
        ) : null}
      </group>
    </group>
  );
};

// ---------- el salón ----------
const AZUL = '#16283A';
export const Barberia: React.FC<{frame: number; luz?: number; looks: Look[]}> = ({frame, luz = 1, looks}) => {
  const frascos = ['#2F7D8B', '#F1EDE4', '#C8553D', '#E7B24A', '#1E2530', '#7FB2FF', '#3E8C5A'];
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -0.5]} receiveShadow>
        <planeGeometry args={[12, 18]} />
        <meshStandardMaterial map={TX.damero} roughness={0.25} metalness={0.05} />
      </mesh>
      {/* paredes: azul noche arriba, azulejos blancos abajo */}
      <mesh geometry={CAJA} material={mat(AZUL, 0.85)} position={[0, 2, -6.4]} scale={[4.0, 4, 0.2]} receiveShadow />
      {[-1, 1].map((l) => (
        <group key={l}>
          <mesh geometry={CAJA} material={mat(AZUL, 0.85)} position={[l * (PARED + 0.13), 2, -1.2]} scale={[0.2, 4, 11]} receiveShadow />
          <mesh position={[l * (PARED + 0.025), 0.42, -1.2]} rotation={[0, -l * (Math.PI / 2), 0]} receiveShadow>
            <planeGeometry args={[11, 0.84]} />
            <meshStandardMaterial map={TX.azulejo} roughness={0.2} />
          </mesh>
          <mesh geometry={CAJA} material={mat('#101216', 0.4, 0.5)} position={[l * (PARED + 0.01), 0.86, -1.2]} scale={[0.04, 0.04, 11]} />
        </group>
      ))}
      {/* el fondo: el neón, los productos a contraluz y el sillón de espera */}
      <mesh position={[0, 2.75, -6.28]}>
        <planeGeometry args={[2.9, 1.09]} />
        <meshBasicMaterial map={TX.neonShop} transparent toneMapped={false} depthWrite={false} />
      </mesh>
      <Brillo pos={[0, 2.75, -6.0]} tam={4.5} color="#FF3B55" fuerza={0.28 * luz} />
      <pointLight position={[0, 2.6, -5.4]} color="#FF6A7C" intensity={5} distance={6} decay={2} />
      {[1.25, 1.75].map((y, r) => (
        <group key={r} position={[0, 0, -6.28]}>
          <mesh geometry={CAJA} material={mat('#101216', 0.5)} position={[0, y, 0.12]} scale={[3.3, 0.04, 0.24]} />
          <mesh position={[0, y + 0.22, 0.01]}>
            <planeGeometry args={[3.3, 0.44]} />
            <meshBasicMaterial color={new THREE.Color('#FFE2B8').multiplyScalar(0.8 * luz)} toneMapped={false} />
          </mesh>
          {Array.from({length: 14}, (_, b) => {
            const h = 0.16 + azar(r * 30 + b) * 0.14;
            return <mesh key={b} geometry={CIL} material={mat(frascos[(b + r * 2) % 7], 0.25)} position={[-1.5 + b * 0.23, y + 0.02 + h / 2, 0.14]} scale={[0.045, h, 0.045]} />;
          })}
        </group>
      ))}
      <group position={[0, 0, -5.75]}>
        <mesh geometry={CAJA} material={mat('#2F5D50', 0.5)} position={[0, 0.3, 0]} scale={[1.9, 0.3, 0.7]} castShadow receiveShadow />
        <mesh geometry={CAJA} material={mat('#2F5D50', 0.5)} position={[0, 0.62, -0.28]} scale={[1.9, 0.6, 0.16]} castShadow />
        {[-1, 1].map((l) => (
          <mesh key={l} geometry={CAJA} material={mat('#2F5D50', 0.5)} position={[l * 1.0, 0.48, 0]} scale={[0.16, 0.5, 0.7]} castShadow />
        ))}
        <Persona look={looks[9]} pos={[-0.45, 0, 0.02]} pose={{sentado: true, celu: 'D', pantalla: '#DCE8FF', brazoD: [1.2, -0.1], cabeza: [0.3, 0]}} />
        <Persona look={looks[11]} pos={[0.42, 0, 0.02]} pose={{sentado: true, cabeza: [0.05, Math.sin(frame * 0.04) * 0.3], feliz: 0.5}} />
      </group>
      {/* luces del techo y plantas */}
      {[2.2, 0, -2.2, -4.4].map((z, k) => (
        <group key={k} position={[0, 3.3, z]}>
          <mesh geometry={CIL} material={mat('#101216', 0.5)} scale={[0.07, 0.16, 0.07]} />
          <mesh geometry={ESF} position={[0, -0.09, 0]} scale={0.05}>
            <meshBasicMaterial color={new THREE.Color('#FFF2DC').multiplyScalar(luz)} toneMapped={false} />
          </mesh>
          <Brillo pos={[0, -0.1, 0]} tam={0.8} color="#FFF2DC" fuerza={0.5 * luz} />
        </group>
      ))}
      {[[1.5, -5.75], [-1.5, -5.75]].map(([x, z], k) => (
        <group key={k} position={[x, 0, z]}>
          <mesh geometry={CIL} material={mat('#C8553D', 0.7)} position={[0, 0.2, 0]} scale={[0.17, 0.4, 0.17]} castShadow />
          {[0, 1, 2, 3, 4, 5].map((j) => (
            <mesh key={j} geometry={ESF} material={mat(j % 2 ? '#3E8C5A' : '#2F6F4A', 0.8)} position={[Math.cos(j * 1.1) * 0.16, 0.55 + (j % 3) * 0.2, Math.sin(j * 1.1) * 0.16]} scale={[0.17, 0.22, 0.17]} castShadow />
          ))}
        </group>
      ))}
    </group>
  );
};

// ---------- la gente de la barbería ----------
export const LOOKS_B: Look[] = [
  {piel: '#E8B890', ropa: '#F1EDE4', pelo: '#2A1A12', pantalon: '#2B3A55', peinado: 'jopo'}, // 0 el protagonista (el mejor corte de su vida)
  {piel: '#C98F62', ropa: '#E86A5C', pelo: '#1E1512', pantalon: '#30343F', peinado: 'corto', barba: true},
  {piel: '#8D5B3B', ropa: '#E9B44C', pelo: '#15100E', pantalon: '#3A2E2A', peinado: 'corto'},
  {piel: '#F5D4B8', ropa: '#4FA5A0', pelo: '#C98A3B', pantalon: '#2A2F45', peinado: 'jopo', barba: true},
  {piel: '#E0AC84', ropa: '#2F9E6E', pelo: '#3B2417', pantalon: '#22262E', peinado: 'corto'}, // 4 y 5: los dos amigos que buscan barbería
  {piel: '#6F4630', ropa: '#F4A63B', pelo: '#120D0B', pantalon: '#263247', peinado: 'rulos', barba: true},
  {piel: '#F2C9A5', ropa: '#3F6FD8', pelo: '#D7D2CB', pantalon: '#3B3B3B', peinado: 'corto', barba: true},
  {piel: '#F7DCC6', ropa: '#D9577E', pelo: '#8A4B22', pantalon: '#2E2A3A', peinado: 'rodete'},
  {piel: '#C98F62', ropa: '#B79CE8', pelo: '#2A1A12', pantalon: '#1F2430', peinado: 'gorra'},
  {piel: '#F2C9A5', ropa: '#C8553D', pelo: '#E8C36A', pantalon: '#41506B', peinado: 'jopo'},
  {piel: '#A9704A', ropa: '#F1EDE4', pelo: '#1A1310', pantalon: '#2A2A2A', peinado: 'pelado', barba: true},
  {piel: '#F5D4B8', ropa: '#7FB2FF', pelo: '#3B2417', pantalon: '#333A4D', peinado: 'rulos'},
  {piel: '#E0AC84', ropa: '#F2D06B', pelo: '#2A1A12', pantalon: '#3A2E2A', peinado: 'corto', barba: true},
  {piel: '#8D5B3B', ropa: '#E8E2D6', pelo: '#0F0C0B', pantalon: '#2B3A55', peinado: 'jopo'},
];
export const BARBEROS: Look[] = [
  {piel: '#E0AC84', ropa: '#F1EDE4', pelo: '#1A1310', pantalon: '#22262E', peinado: 'jopo', barba: true, delantal: '#7A4A28'},
  {piel: '#8D5B3B', ropa: '#E9B44C', pelo: '#0F0C0B', pantalon: '#1B1B1F', peinado: 'corto', barba: true, delantal: '#1E2530'},
  {piel: '#F5D4B8', ropa: '#7FB2FF', pelo: '#C8553D', pantalon: '#22262E', peinado: 'rodete', delantal: '#7A4A28'},
  {piel: '#C98F62', ropa: '#2D4B8E', pelo: '#15100E', pantalon: '#1B1B1F', peinado: 'gorra', barba: true, delantal: '#1E2530'},
];
// el que se fue enojado: le arruinaron el corte
export const ENOJADO_B: Look = {piel: '#F0C7A3', ropa: '#6C7A89', pelo: '#3A2A20', pantalon: '#2A2A30', peinado: 'mal'};
