// "Si abriera un restaurante" (12/11/2026): los escenarios. Un bistró de noche (verde profundo, madera, bronce, lámparas
// cálidas) y su fachada en la calle. Nada de la maqueta isométrica de "Dos restaurantes": cámara a la altura de la mesa.
import React from 'react';
import * as THREE from 'three';
import {staticFile} from 'remotion';
import {CAJA, CIL, ESF, LOOKS, Persona, caps, mat, type Pose, type V3} from './gente';

// ---------- texturas (se cargan antes de armar la escena) ----------
export const TX: {[k: string]: THREE.Texture} = {};
export const lienzo = (w: number, h: number, dibuja: (c: CanvasRenderingContext2D) => void, srgb = true) => {
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  dibuja(cv.getContext('2d')!);
  const t = new THREE.CanvasTexture(cv);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
};
// números al azar repetibles
export const azar = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

let promesa: Promise<void> | null = null;
export const preparar = () =>
  (promesa ??= (async () => {
    const L = new THREE.TextureLoader();
    const carga = async (k: string, src: string) => {
      const t = await L.loadAsync(staticFile(src));
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 16;
      TX[k] = t;
    };
    const letra = async (nombre: string, archivo: string, datos: FontFaceDescriptors = {}) => {
      const f = new FontFace(nombre, `url(${staticFile(`fonts/${archivo}`)}) format('woff2')`, datos);
      await f.load();
      document.fonts.add(f);
    };
    await Promise.all([carga('bn', 'gh/disenos/bn.jpg'), carga('negro', 'gh/disenos/negro.jpg'), letra('Shadows Into Light', 'shadows-into-light.woff2'), letra('League Gothic', 'league-gothic.woff2')]);
    // el resplandor de lámparas y velas
    TX.brillo = lienzo(256, 256, (c) => {
      const g = c.createRadialGradient(128, 128, 0, 128, 128, 128);
      g.addColorStop(0, 'rgba(255,255,255,1)');
      g.addColorStop(0.25, 'rgba(255,255,255,0.45)');
      g.addColorStop(0.6, 'rgba(255,255,255,0.1)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = g;
      c.fillRect(0, 0, 256, 256);
    });
    // el piso de madera en espiga
    TX.piso = lienzo(1024, 1024, (c) => {
      c.fillStyle = '#6a4326';
      c.fillRect(0, 0, 1024, 1024);
      const w = 64;
      const l = 256;
      let n = 0;
      for (let y = -l; y < 1024 + l; y += w) {
        for (let x = -l; x < 1024 + l; x += l) {
          const corr = ((y / w) % 4) * (l / 4);
          const v = azar(n++);
          c.fillStyle = `hsl(${24 + v * 6}, ${42 + v * 10}%, ${21 + v * 9}%)`;
          c.fillRect(x + corr, y, l - 3, w - 3);
          c.fillStyle = 'rgba(0,0,0,0.10)';
          for (let k = 0; k < 3; k++) c.fillRect(x + corr, y + 10 + k * 18 + v * 6, l - 3, 1.5);
        }
      }
    });
    TX.piso.wrapS = TX.piso.wrapT = THREE.RepeatWrapping;
    TX.piso.repeat.set(4, 6);
    // la madera de las mesas
    TX.madera = lienzo(512, 512, (c) => {
      c.fillStyle = '#5E3A20';
      c.fillRect(0, 0, 512, 512);
      for (let k = 0; k < 90; k++) {
        const y = azar(k) * 512;
        c.strokeStyle = `rgba(${azar(k + 9) > 0.5 ? '30,16,8' : '150,96,52'},${0.1 + azar(k + 3) * 0.22})`;
        c.lineWidth = 1 + azar(k + 5) * 3;
        c.beginPath();
        c.moveTo(0, y);
        c.bezierCurveTo(170, y + (azar(k + 1) - 0.5) * 26, 340, y + (azar(k + 2) - 0.5) * 26, 512, y + (azar(k + 4) - 0.5) * 12);
        c.stroke();
      }
    });
    // el cartel de neón
    TX.neon = lienzo(1024, 384, (c) => {
      c.clearRect(0, 0, 1024, 384);
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = "400 190px 'Shadows Into Light'";
      c.shadowColor = '#FFB347';
      for (const b of [60, 34, 16]) {
        c.shadowBlur = b;
        c.fillStyle = '#FFC978';
        c.fillText('Mi restaurante', 512, 196);
      }
      c.shadowBlur = 0;
      c.fillStyle = '#FFF6E0';
      c.fillText('Mi restaurante', 512, 196);
    });
    TX.neon2 = lienzo(1024, 384, (c) => {
      c.clearRect(0, 0, 1024, 384);
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = "400 170px 'Shadows Into Light'";
      c.shadowColor = '#FF4F9A';
      for (const b of [60, 34, 16]) {
        c.shadowBlur = b;
        c.fillStyle = '#FF8FC0';
        c.fillText('El de al lado', 512, 196);
      }
      c.shadowBlur = 0;
      c.fillStyle = '#FFEAF3';
      c.fillText('El de al lado', 512, 196);
    });
    TX.neonOff = lienzo(1024, 384, (c) => {
      c.clearRect(0, 0, 1024, 384);
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = "400 190px 'Shadows Into Light'";
      c.fillStyle = '#4a4f55';
      c.fillText('Mi restaurante', 512, 196);
    });
    // el toldo a rayas
    TX.toldo = lienzo(512, 64, (c) => {
      for (let k = 0; k < 8; k++) {
        c.fillStyle = k % 2 ? '#F3EAD7' : '#1F5A49';
        c.fillRect(k * 64, 0, 64, 64);
      }
    });
    // la vidriera: adentro, cálido, con lámparas y siluetas
    TX.vidriera = lienzo(512, 512, (c) => {
      const g = c.createLinearGradient(0, 0, 0, 512);
      g.addColorStop(0, '#FFD08A');
      g.addColorStop(0.55, '#F6A654');
      g.addColorStop(1, '#8E4A22');
      c.fillStyle = g;
      c.fillRect(0, 0, 512, 512);
      for (let k = 0; k < 4; k++) {
        const x = 70 + k * 125;
        const r = c.createRadialGradient(x, 120, 0, x, 120, 90);
        r.addColorStop(0, 'rgba(255,250,225,0.95)');
        r.addColorStop(1, 'rgba(255,220,150,0)');
        c.fillStyle = r;
        c.fillRect(x - 90, 30, 180, 180);
        c.fillStyle = '#3a2416';
        c.fillRect(x - 1.5, 0, 3, 100);
      }
      c.fillStyle = 'rgba(58,30,16,0.82)';
      for (const [x, y, r] of [[110, 360, 44], [215, 372, 40], [330, 356, 46], [430, 370, 40]] as const) {
        c.beginPath();
        c.arc(x, y, r, 0, Math.PI * 2);
        c.fill();
        c.beginPath();
        c.ellipse(x, y + 120, r * 1.25, 90, 0, 0, Math.PI * 2);
        c.fill();
      }
      c.fillRect(0, 440, 512, 72);
    });
    // el cielo de noche
    TX.cielo = lienzo(512, 1024, (c) => {
      const g = c.createLinearGradient(0, 0, 0, 1024);
      g.addColorStop(0, '#070B1C');
      g.addColorStop(0.55, '#141B3F');
      g.addColorStop(0.85, '#3A2A5E');
      g.addColorStop(1, '#6A3D6C');
      c.fillStyle = g;
      c.fillRect(0, 0, 512, 1024);
      for (let k = 0; k < 130; k++) {
        c.fillStyle = `rgba(255,255,255,${0.25 + azar(k) * 0.7})`;
        const r = 0.6 + azar(k + 500) * 1.3;
        c.beginPath();
        c.arc(azar(k + 100) * 512, azar(k + 200) * 700, r, 0, Math.PI * 2);
        c.fill();
      }
    });
    // la pantalla de inicio de un celu (colores, sin marcas)
    TX.celu = lienzo(128, 256, (c) => {
      const g = c.createLinearGradient(0, 0, 128, 256);
      g.addColorStop(0, '#5B7CFA');
      g.addColorStop(1, '#C86DD7');
      c.fillStyle = g;
      c.fillRect(0, 0, 128, 256);
      const col = ['#fff', '#FFD166', '#06D6A0', '#EF476F', '#fff', '#118AB2', '#FFD166', '#fff'];
      for (let k = 0; k < 16; k++) {
        c.fillStyle = col[k % 8];
        c.beginPath();
        c.roundRect(14 + (k % 4) * 27, 40 + Math.floor(k / 4) * 34, 20, 20, 5);
        c.fill();
      }
    });
  })());

// ---------- la tarjeta: el diseño real, 11 x 11 cm x 3 mm, esquinas redondeadas ----------
const GEO_TARJETA = (() => {
  const r = 4.5 / 110;
  const s = new THREE.Shape();
  s.moveTo(r, 0);
  s.lineTo(1 - r, 0);
  s.quadraticCurveTo(1, 0, 1, r);
  s.lineTo(1, 1 - r);
  s.quadraticCurveTo(1, 1, 1 - r, 1);
  s.lineTo(r, 1);
  s.quadraticCurveTo(0, 1, 0, 1 - r);
  s.lineTo(0, r);
  s.quadraticCurveTo(0, 0, r, 0);
  const prof = 3 / 110;
  const g = new THREE.ExtrudeGeometry(s, {depth: prof, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 3, curveSegments: 12});
  g.translate(-0.5, -0.5, -prof / 2);
  return g;
})();
export const LADO = 0.12;
let matsTarjeta: THREE.Material[] | null = null;
let matsTarjetaMate: THREE.Material[] | null = null;
// de frente mira a +z; acostada se gira -90° en x (el texto queda derecho visto desde +z)
// mate: sin el barniz que refleja la lámpara (en el primer plano de arriba el reflejo lavaba los negros y la G)
export const Tarjeta: React.FC<{pos: V3; rot?: V3; escala?: number; mate?: boolean}> = ({pos, rot = [-Math.PI / 2, 0, 0], escala = 1, mate = false}) => {
  matsTarjetaMate ??= [new THREE.MeshStandardMaterial({map: TX.bn, roughness: 0.78, envMapIntensity: 0.15}), new THREE.MeshStandardMaterial({color: '#e9e6df', roughness: 0.7})];
  matsTarjeta ??= [new THREE.MeshPhysicalMaterial({map: TX.bn, roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.25}), new THREE.MeshStandardMaterial({color: '#f1efe9', roughness: 0.5})];
  return <mesh geometry={GEO_TARJETA} material={mate ? matsTarjetaMate : matsTarjeta} position={pos} rotation={rot} scale={LADO * escala} castShadow receiveShadow />;
};

// un resplandor que siempre mira a la cámara
export const Brillo: React.FC<{pos: V3; tam: number; color?: string; fuerza?: number}> = ({pos, tam, color = '#FFC98A', fuerza = 1}) => (
  <sprite position={pos} scale={[tam, tam, 1]}>
    <spriteMaterial map={TX.brillo} color={color} opacity={fuerza} transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
  </sprite>
);

// ---------- la mesa puesta ----------
const PANTALLA_LAMP = new THREE.LatheGeometry([new THREE.Vector2(0.03, 0.2), new THREE.Vector2(0.08, 0.18), new THREE.Vector2(0.2, 0.06), new THREE.Vector2(0.25, 0)], 40);
export const BRONCE = () => mat('#C9973F', 0.32, 0.85);
let matMadera: THREE.MeshStandardMaterial | null = null;
const MADERA = () => (matMadera ??= new THREE.MeshStandardMaterial({map: TX.madera, color: '#C9A27C', roughness: 0.38}));
const TELAS = ['#B5533C', '#C8963E', '#2F6F62', '#B5533C', '#8C3F4E', '#C8963E', '#2F6F62'];
const COMIDAS = ['#E8B04A', '#C8553D', '#7FB069', '#F2D9A0', '#D98C4A', '#B8402E', '#EAD27A'];

const Silla: React.FC<{z: number; tela: string}> = ({z, tela}) => (
  <group position={[0, 0, z]} rotation={[0, z > 0 ? Math.PI : 0, 0]}>
    <mesh geometry={CIL} material={mat(tela, 0.85)} position={[0, 0.42, 0]} scale={[0.2, 0.07, 0.2]} castShadow receiveShadow />
    <mesh geometry={caps(0.05, 0.28)} material={mat(tela, 0.85)} position={[0, 0.72, -0.2]} rotation={[0, 0, Math.PI / 2]} castShadow />
    <mesh geometry={caps(0.045, 0.16)} material={mat(tela, 0.85)} position={[0, 0.58, -0.2]} rotation={[0, 0, Math.PI / 2]} castShadow />
    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], k) => (
      <mesh key={k} geometry={CIL} material={BRONCE()} position={[a * 0.14, 0.2, b * 0.14]} scale={[0.012, 0.4, 0.012]} castShadow />
    ))}
    {[-1, 1].map((a) => (
      <mesh key={a} geometry={CIL} material={BRONCE()} position={[a * 0.15, 0.58, -0.2]} scale={[0.012, 0.36, 0.012]} />
    ))}
  </group>
);

export type MesaProps = {
  k: number;
  x: number;
  z: number;
  giro: number;
  frame: number;
  tarjeta?: boolean; // false: la tarjeta de esa mesa la dibuja otro (la del protagonista)
  poses?: [Pose | null, Pose | null]; // [el de +z, el de -z]; null = silla vacía
  luz?: number;
};
export const ALTO_MESA = 0.757;
export const MesaPuesta: React.FC<MesaProps> = ({k, x, z, giro, frame, tarjeta = true, poses, luz = 1}) => {
  const come = (j: number): Pose => {
    const a = Math.max(0, Math.sin(frame * 0.11 + k * 1.7 + j * 2.4));
    return {sentado: true, brazoD: [0.55 + a * 0.75, 0.05], brazoI: [0.55, 0.05], cabeza: [0.1 + a * 0.08, Math.sin(frame * 0.05 + k + j) * 0.12], feliz: 0.4};
  };
  const p0 = poses ? poses[0] : come(0);
  const p1 = poses ? poses[1] : come(1);
  return (
    <group position={[x, 0, z]} rotation={[0, giro, 0]}>
      {/* la mesa */}
      <mesh geometry={CIL} material={MADERA()} position={[0, 0.735, 0]} scale={[0.38, 0.04, 0.38]} castShadow receiveShadow />
      <mesh position={[0, 0.735, 0]} rotation={[Math.PI / 2, 0, 0]} material={BRONCE()}>
        <torusGeometry args={[0.38, 0.012, 10, 60]} />
      </mesh>
      <mesh geometry={CIL} material={mat('#1c1a18', 0.4, 0.6)} position={[0, 0.37, 0]} scale={[0.035, 0.72, 0.035]} castShadow />
      <mesh geometry={CIL} material={mat('#1c1a18', 0.4, 0.6)} position={[0, 0.015, 0]} scale={[0.22, 0.03, 0.22]} receiveShadow />
      {/* platos, copas y vela */}
      {[1, -1].map((s, j) => (
        <group key={s} position={[0, ALTO_MESA, s * 0.215]}>
          <mesh geometry={CIL} material={mat('#F6F2EA', 0.25)} scale={[0.105, 0.012, 0.105]} receiveShadow castShadow />
          <mesh geometry={ESF} material={mat(COMIDAS[(k * 2 + j) % 7], 0.6)} position={[0, 0.02, 0]} scale={[0.06, 0.028, 0.06]} />
          <mesh geometry={ESF} material={mat(COMIDAS[(k * 2 + j + 3) % 7], 0.6)} position={[0.03, 0.035, 0.01]} scale={[0.028, 0.02, 0.028]} />
          {[-1, 1].map((c2) => (
            <mesh key={c2} geometry={CAJA} material={mat('#D8D8DC', 0.25, 0.9)} position={[c2 * 0.135, 0.004, 0]} scale={[0.012, 0.004, 0.15]} castShadow />
          ))}
          <group position={[s * 0.2, 0, -s * 0.15]}>
            <mesh geometry={CIL} position={[0, 0.05, 0]} scale={[0.027, 0.1, 0.027]}>
              <meshStandardMaterial color="#dfeaf0" transparent opacity={0.28} roughness={0.08} />
            </mesh>
            <mesh geometry={CIL} material={mat(j ? '#8E1F2B' : '#E7B24A', 0.2)} position={[0, 0.03, 0]} scale={[0.022, 0.055, 0.022]} />
          </group>
        </group>
      ))}
      <group position={[0.24, ALTO_MESA, 0]}>
        <mesh geometry={CIL} material={mat('#F4E9D2', 0.6, 0, '#FFB060', 0.5)} position={[0, 0.025, 0]} scale={[0.022, 0.05, 0.022]} />
        <mesh geometry={ESF} position={[0, 0.066 + Math.sin(frame * 0.7 + k) * 0.002, 0]} scale={[0.008, 0.016, 0.008]}>
          <meshBasicMaterial color="#FFE9A8" toneMapped={false} />
        </mesh>
        <Brillo pos={[0, 0.07, 0]} tam={0.2 + Math.sin(frame * 0.5 + k * 3) * 0.015} color="#FFB35A" fuerza={0.8 * luz} />
      </group>
      {tarjeta ? <Tarjeta pos={[0, ALTO_MESA + 0.004, 0]} rot={[-Math.PI / 2, 0, -giro + 0.12 * (k % 2 ? 1 : -1)]} /> : null}
      {/* sillas y gente */}
      <Silla z={0.62} tela={TELAS[k % 7]} />
      <Silla z={-0.62} tela={TELAS[k % 7]} />
      {p0 ? <Persona look={LOOKS[(k * 2 + 1) % LOOKS.length]} pos={[0, 0, 0.62]} giro={Math.PI} pose={p0} /> : null}
      {p1 ? <Persona look={LOOKS[(k * 2) % LOOKS.length]} pos={[0, 0, -0.62]} pose={p1} /> : null}
      {/* la lámpara colgante */}
      <group position={[0, 1.78, 0]}>
        <mesh geometry={PANTALLA_LAMP} scale={1}>
          <meshStandardMaterial color="#C9973F" roughness={0.3} metalness={0.85} side={THREE.DoubleSide} emissive="#FF9A3C" emissiveIntensity={0.25 * luz} />
        </mesh>
        <mesh geometry={CIL} material={mat('#1c1a18', 0.5)} position={[0, 1.1, 0]} scale={[0.006, 1.8, 0.006]} />
        <mesh geometry={ESF} position={[0, 0.06, 0]} scale={0.05}>
          <meshBasicMaterial color={new THREE.Color('#FFE2B0').multiplyScalar(luz)} toneMapped={false} />
        </mesh>
        <Brillo pos={[0, 0.04, 0]} tam={0.95} fuerza={0.55 * luz} />
        <pointLight position={[0, -0.05, 0]} color="#FFC07A" intensity={2.6 * luz} distance={4.5} decay={2} />
      </group>
    </group>
  );
};

// las mesas: dos filas en zigzag, a lo hondo (el video es vertical). La 0 es la del protagonista, con las sillas a los costados.
export const MESAS: {x: number; z: number; giro: number}[] = [
  {x: -0.95, z: 1.5, giro: Math.PI / 2},
  {x: 1.0, z: 0.45, giro: 0.35},
  {x: -0.95, z: -0.65, giro: -0.3},
  {x: 1.0, z: -1.7, giro: Math.PI / 2 - 0.2},
  {x: -0.95, z: -2.75, giro: 0.25},
  {x: 1.0, z: -3.8, giro: -0.4},
  {x: -0.95, z: -4.85, giro: Math.PI / 2 + 0.25},
];
export const centroMesa = (k: number): V3 => [MESAS[k].x, ALTO_MESA + 0.005, MESAS[k].z];

// ---------- el salón ----------
const VERDE = '#1B4638';
const ZOCALO = '#3A2418';
const Arco: React.FC<{pos: V3; giro: number; cielo: string; dia: number; ancho?: number; alto?: number}> = ({pos, giro, cielo, dia, ancho = 1.1, alto = 1.5}) => (
  <group position={pos} rotation={[0, giro, 0]}>
    <mesh position={[0, 0, 0]}>
      <planeGeometry args={[ancho, alto]} />
      <meshBasicMaterial map={TX.cielo} color="#c9cff0" toneMapped={false} />
    </mesh>
    <mesh position={[0, alto / 2, 0]}>
      <circleGeometry args={[ancho / 2, 40, 0, Math.PI]} />
      <meshBasicMaterial color="#0c1230" toneMapped={false} />
    </mesh>
    {dia > 0.01 ? (
      <>
        <mesh position={[0, 0, 0.004]}>
          <planeGeometry args={[ancho, alto]} />
          <meshBasicMaterial color={cielo} transparent opacity={dia} toneMapped={false} />
        </mesh>
        <mesh position={[0, alto / 2, 0.004]}>
          <circleGeometry args={[ancho / 2, 40, 0, Math.PI]} />
          <meshBasicMaterial color={cielo} transparent opacity={dia} toneMapped={false} />
        </mesh>
      </>
    ) : null}
    {/* marco y cruces de bronce */}
    <mesh position={[0, alto / 2, 0.01]} material={BRONCE()}>
      <torusGeometry args={[ancho / 2, 0.03, 8, 40, Math.PI]} />
    </mesh>
    {[-1, 1].map((l) => (
      <mesh key={l} geometry={CAJA} material={BRONCE()} position={[(l * ancho) / 2, 0, 0.01]} scale={[0.06, alto, 0.05]} />
    ))}
    <mesh geometry={CAJA} material={BRONCE()} position={[0, 0.02, 0.01]} scale={[0.03, alto + ancho, 0.03]} />
    <mesh geometry={CAJA} material={BRONCE()} position={[0, alto / 2, 0.01]} scale={[ancho, 0.03, 0.03]} />
    <mesh geometry={CAJA} material={mat(ZOCALO, 0.5)} position={[0, -alto / 2 - 0.04, 0.06]} scale={[ancho + 0.2, 0.08, 0.16]} />
  </group>
);

export const Salon: React.FC<{frame: number; dia?: number; luz?: number}> = ({frame, dia = 0, luz = 1}) => {
  const cielo = '#BFE4FF';
  const botellas = ['#2F7D5B', '#C8553D', '#E7B24A', '#7FB2FF', '#8C3F4E', '#F1EDE4', '#3F6FD8'];
  return (
    <group>
      {/* piso */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -0.5]} receiveShadow>
        <planeGeometry args={[12, 18]} />
        <meshStandardMaterial map={TX.piso} roughness={0.42} metalness={0.05} />
      </mesh>
      {/* paredes */}
      <mesh geometry={CAJA} material={mat(VERDE, 0.85)} position={[0, 2, -6.4]} scale={[5.2, 4, 0.2]} receiveShadow />
      {[-1, 1].map((l) => (
        <group key={l}>
          <mesh geometry={CAJA} material={mat(VERDE, 0.85)} position={[l * 2.6, 2, -1.2]} scale={[0.2, 4, 11]} receiveShadow />
          <mesh geometry={CAJA} material={mat(ZOCALO, 0.55)} position={[l * 2.48, 0.45, -1.2]} scale={[0.06, 0.9, 11]} receiveShadow />
          <mesh geometry={CAJA} material={BRONCE()} position={[l * 2.46, 0.92, -1.2]} scale={[0.05, 0.03, 11]} />
        </group>
      ))}
      {/* ventanales en arco a la izquierda, cuadros y apliques a la derecha */}
      {[1.3, -1.6, -4.4].map((z, k) => (
        <Arco key={k} pos={[-2.49, 1.85, z]} giro={Math.PI / 2} cielo={cielo} dia={dia} />
      ))}
      {[1.5, -1.2, -3.9].map((z, k) => (
        <group key={k} position={[2.49, 0, z]}>
          <mesh geometry={CAJA} material={BRONCE()} position={[-0.01, 1.9, 0]} scale={[0.04, 0.95, 0.75]} />
          <mesh geometry={CAJA} material={mat(['#E9B44C', '#C8553D', '#F1EDE4'][k], 0.8)} position={[-0.03, 1.9, 0]} scale={[0.03, 0.83, 0.63]} />
          <mesh geometry={ESF} material={mat(['#1B4638', '#F1EDE4', '#C8553D'][k], 0.8)} position={[-0.045, 1.85, 0.03]} scale={[0.01, 0.22, 0.18]} />
          <mesh geometry={ESF} position={[-0.12, 2.75, 1.3]} scale={0.07}>
            <meshBasicMaterial color={new THREE.Color('#FFD9A0').multiplyScalar(luz)} toneMapped={false} />
          </mesh>
          <Brillo pos={[-0.14, 2.75, 1.3]} tam={1.1} fuerza={0.5 * luz} />
        </group>
      ))}
      {/* la barra del fondo, con las botellas a contraluz */}
      <group position={[0, 0, -5.85]}>
        <mesh geometry={CAJA} material={mat(ZOCALO, 0.5)} position={[0, 0.52, 0.35]} scale={[4.2, 1.04, 0.55]} castShadow receiveShadow />
        <mesh geometry={CAJA} material={BRONCE()} position={[0, 1.06, 0.35]} scale={[4.3, 0.04, 0.62]} />
        {[1.55, 2.1, 2.65].map((y, r) => (
          <group key={r}>
            <mesh geometry={CAJA} material={mat('#2a1a10', 0.6)} position={[0, y, -0.32]} scale={[4.2, 0.04, 0.26]} />
            <mesh position={[0, y + 0.25, -0.44]}>
              <planeGeometry args={[4.2, 0.5]} />
              <meshBasicMaterial color={new THREE.Color('#FFB868').multiplyScalar(0.85 * luz)} toneMapped={false} />
            </mesh>
            {Array.from({length: 17}, (_, b) => {
              const h = 0.2 + azar(r * 40 + b) * 0.14;
              return <mesh key={b} geometry={CIL} material={mat(botellas[(b + r * 3) % 7], 0.2)} position={[-1.92 + b * 0.24, y + 0.02 + h / 2, -0.3]} scale={[0.04, h, 0.04]} />;
            })}
          </group>
        ))}
        <Brillo pos={[0, 2.2, 0]} tam={5.5} color="#FFA54A" fuerza={0.35 * luz} />
      </group>
      {/* plantas colgantes */}
      {[[-1.9, 2.9, 0.2], [1.9, 3.0, -2.6], [-1.8, 3.0, -3.6], [2.0, 2.9, 1.2]].map(([x, y, z], k) => (
        <group key={k} position={[x, y, z]}>
          <mesh geometry={CIL} material={mat('#1c1a18', 0.5)} position={[0, 0.6, 0]} scale={[0.005, 1.2, 0.005]} />
          <mesh geometry={ESF} material={mat('#B5533C', 0.7)} scale={[0.14, 0.11, 0.14]} />
          {[0, 1, 2, 3, 4].map((j) => (
            <mesh key={j} geometry={ESF} material={mat(j % 2 ? '#3E8C5A' : '#2F6F4A', 0.8)} position={[Math.cos(j * 1.3) * 0.13, 0.08 - (j % 3) * 0.12, Math.sin(j * 1.3) * 0.13]} scale={0.12} />
          ))}
        </group>
      ))}
    </group>
  );
};

// ---------- la fachada y la calle ----------
// el tema de la fachada: cada rubro cambia colores, toldo, vidrieras y el neón (el del restaurante es el de siempre)
export type Tema = {pared: string; banda: string; arriba: string; puerta: string; toldo: string; vidriera: string; neon: string; neonOff: string; neonColor: string; luz: string; poste?: boolean};
export const TEMA_RESTO: Tema = {pared: '#17392F', banda: '#0F2A22', arriba: '#6A3328', puerta: '#6B3F22', toldo: 'toldo', vidriera: 'vidriera', neon: 'neon', neonOff: 'neonOff', neonColor: '#FFA43C', luz: '#FFB868'};
export const Calle: React.FC<{frame: number; neon?: number; luz?: number; tema?: Tema}> = ({frame, neon = 1, luz = 1, tema = TEMA_RESTO}) => {
  const parp = neon;
  const VIDR = new THREE.Color('#ffffff').multiplyScalar(0.12 + 0.95 * luz);
  return (
    <group>
      {/* cielo y luna */}
      <mesh position={[0, 9, -14]}>
        <planeGeometry args={[40, 30]} />
        <meshBasicMaterial map={TX.cielo} toneMapped={false} />
      </mesh>
      <mesh geometry={ESF} position={[2.3, 7.0, -13]} scale={0.55}>
        <meshBasicMaterial color="#FFF3D6" toneMapped={false} />
      </mesh>
      <Brillo pos={[2.3, 7.0, -12.9]} tam={4} color="#FFF3D6" fuerza={0.35} />
      {/* calle y vereda */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 6]} receiveShadow>
        <planeGeometry args={[40, 16]} />
        <meshStandardMaterial color="#20232B" roughness={0.55} metalness={0.2} />
      </mesh>
      <mesh geometry={CAJA} material={mat('#4A4D57', 0.8)} position={[0, 0.04, 1.2]} scale={[40, 0.08, 2.4]} receiveShadow />
      {Array.from({length: 16}, (_, k) => (
        <mesh key={k} geometry={CAJA} material={mat('#3b3e47', 0.9)} position={[-9 + k * 1.2, 0.082, 1.2]} scale={[0.02, 0.005, 2.4]} />
      ))}
      {[-3, -1, 1, 3].map((x) => (
        <mesh key={x} geometry={CAJA} material={mat('#D9D2B8', 0.8)} position={[x * 1.6, 0.005, 4.4]} scale={[1.2, 0.005, 0.12]} />
      ))}
      {/* el local: planta baja verde con bronce */}
      <mesh geometry={CAJA} material={mat(tema.pared, 0.8)} position={[0, 1.3, -0.25]} scale={[3.7, 2.6, 0.5]} receiveShadow castShadow />
      {/* vidrieras */}
      {[-1, 1].map((l) => (
        <group key={l} position={[l * 1.13, 1.1, 0.01]}>
          <mesh>
            <planeGeometry args={[1.05, 1.2]} />
            <meshBasicMaterial map={TX[tema.vidriera]} color={VIDR} toneMapped={false} />
          </mesh>
          <mesh geometry={CAJA} material={BRONCE()} position={[0, 0.62, 0.01]} scale={[1.13, 0.05, 0.05]} />
          <mesh geometry={CAJA} material={BRONCE()} position={[0, -0.62, 0.01]} scale={[1.13, 0.05, 0.05]} />
          {[-1, 0, 1].map((a) => (
            <mesh key={a} geometry={CAJA} material={BRONCE()} position={[a * 0.54, 0, 0.01]} scale={[a ? 0.05 : 0.025, 1.25, 0.05]} />
          ))}
          {/* cantero */}
          <mesh geometry={CAJA} material={mat('#2a1a10', 0.7)} position={[0, -0.86, 0.2]} scale={[1.0, 0.3, 0.3]} castShadow />
          {[-0.36, -0.12, 0.12, 0.36].map((x, j) => (
            <mesh key={j} geometry={ESF} material={mat(j % 2 ? '#3E8C5A' : '#2F6F4A', 0.85)} position={[x, -0.64, 0.2]} scale={[0.15, 0.14 + (j % 2) * 0.04, 0.15]} castShadow />
          ))}
        </group>
      ))}
      {/* la puerta */}
      <group position={[0, 0.9, 0.01]}>
        <mesh geometry={CAJA} material={mat(tema.puerta, 0.5)} scale={[0.82, 1.72, 0.06]} />
        <mesh position={[0, 0.22, 0.035]}>
          <planeGeometry args={[0.56, 0.95]} />
          <meshBasicMaterial map={TX[tema.vidriera]} color={VIDR} toneMapped={false} />
        </mesh>
        <mesh geometry={ESF} material={BRONCE()} position={[0.3, -0.1, 0.06]} scale={0.035} />
        <mesh geometry={CAJA} material={BRONCE()} position={[0, 0.9, 0.02]} scale={[0.95, 0.06, 0.08]} />
      </group>
      {/* el toldo */}
      <mesh position={[0, 2.02, 0.42]} rotation={[0.5, 0, 0]} castShadow>
        <boxGeometry args={[3.5, 0.03, 0.95]} />
        <meshStandardMaterial map={TX[tema.toldo]} roughness={0.8} />
      </mesh>
      <mesh position={[0, 1.76, 0.83]}>
        <boxGeometry args={[3.5, 0.16, 0.02]} />
        <meshStandardMaterial map={TX[tema.toldo]} roughness={0.8} />
      </mesh>
      {/* la banda del cartel y el neón */}
      <mesh geometry={CAJA} material={mat(tema.banda, 0.7)} position={[0, 2.98, -0.2]} scale={[3.7, 0.9, 0.6]} castShadow />
      <mesh geometry={CAJA} material={BRONCE()} position={[0, 2.54, 0.1]} scale={[3.76, 0.05, 0.08]} />
      <mesh geometry={CAJA} material={BRONCE()} position={[0, 3.44, 0.1]} scale={[3.76, 0.05, 0.08]} />
      <mesh position={[0, 2.99, 0.115]}>
        <planeGeometry args={[2.9, 1.09]} />
        <meshBasicMaterial map={parp > 0.5 ? TX[tema.neon] : TX[tema.neonOff]} transparent toneMapped={false} depthWrite={false} />
      </mesh>
      {parp > 0.5 ? <Brillo pos={[0, 3.0, 0.4]} tam={4.6} color={tema.neonColor} fuerza={0.3} /> : null}
      {/* los postes de barbero a los lados de la puerta */}
      {tema.poste
        ? [-1, 1].map((l) => {
            TX.poste.offset.y = -frame * 0.012;
            return (
              <group key={l} position={[l * 0.56, 1.25, 0.14]}>
                <mesh geometry={CIL} scale={[0.07, 0.62, 0.07]}>
                  <meshBasicMaterial map={TX.poste} color={new THREE.Color('#ffffff').multiplyScalar(0.25 + 0.75 * luz)} toneMapped={false} />
                </mesh>
                {[-1, 1].map((a) => (
                  <mesh key={a} geometry={ESF} material={mat('#D8D8DC', 0.25, 0.9)} position={[0, a * 0.35, 0]} scale={[0.085, 0.07, 0.085]} />
                ))}
                {luz > 0.5 ? <Brillo pos={[0, 0, 0.12]} tam={0.9} color="#DCE8FF" fuerza={0.35} /> : null}
              </group>
            );
          })
        : null}
      {/* el piso de arriba, de ladrillo, con dos ventanas */}
      <mesh geometry={CAJA} material={mat(tema.arriba, 0.9)} position={[0, 4.9, -0.3]} scale={[3.7, 2.95, 0.5]} />
      {[-1, 1].map((l) => (
        <group key={l} position={[l * 0.95, 4.75, -0.04]}>
          <mesh>
            <planeGeometry args={[0.8, 1.2]} />
            <meshBasicMaterial color={l > 0 ? '#F4C777' : '#141A2E'} toneMapped={false} />
          </mesh>
          <mesh geometry={CAJA} material={mat('#E8DFCB', 0.7)} position={[0, -0.64, 0.03]} scale={[0.95, 0.07, 0.12]} />
          <mesh geometry={CAJA} material={mat('#E8DFCB', 0.7)} position={[0, 0, 0.01]} scale={[0.03, 1.2, 0.03]} />
          <mesh geometry={CAJA} material={mat('#E8DFCB', 0.7)} position={[0, 0, 0.01]} scale={[0.8, 0.03, 0.03]} />
        </group>
      ))}
      <mesh geometry={CAJA} material={mat('#E8DFCB', 0.7)} position={[0, 6.42, -0.2]} scale={[3.9, 0.14, 0.75]} />
      {/* vecinos */}
      {[
        [-4.4, 8.4, '#232B45'],
        [4.4, 5.6, '#2B2740'],
      ].map(([x, h, c], k) => (
        <group key={k}>
          <mesh geometry={CAJA} material={mat(c as string, 0.9)} position={[x as number, (h as number) / 2, -0.4]} scale={[5.0, h as number, 0.7]} receiveShadow />
          {Array.from({length: 12}, (_, j) => {
            const enc = azar(k * 50 + j) > 0.55;
            return (
              <mesh key={j} position={[(x as number) + (-1.5 + (j % 3) * 1.5) * 0.95, 1.5 + Math.floor(j / 3) * 1.55, -0.04]}>
                <planeGeometry args={[0.7, 0.95]} />
                <meshBasicMaterial color={enc ? '#E8B766' : '#10152A'} toneMapped={false} />
              </mesh>
            );
          })}
        </group>
      ))}
      {/* el restaurante de al lado */}
      <group position={[3.35, 0, 0]}>
        <mesh geometry={CAJA} material={mat('#3A2748', 0.8)} position={[0, 1.4, -0.02]} scale={[2.8, 2.8, 0.2]} castShadow />
        <mesh position={[0.6, 1.1, 0.09]}>
          <planeGeometry args={[1.3, 1.2]} />
          <meshBasicMaterial map={TX.vidriera} color="#FFC9DC" toneMapped={false} />
        </mesh>
        <mesh geometry={CAJA} material={mat('#5A2A3A', 0.5)} position={[-0.75, 0.94, 0.09]} scale={[0.82, 1.72, 0.06]} />
        <mesh position={[-0.75, 1.16, 0.125]}>
          <planeGeometry args={[0.56, 0.95]} />
          <meshBasicMaterial map={TX.vidriera} color="#FFC9DC" toneMapped={false} />
        </mesh>
        <mesh position={[0, 2.3, 0.1]}>
          <planeGeometry args={[2.4, 0.9]} />
          <meshBasicMaterial map={TX.neon2} transparent toneMapped={false} depthWrite={false} />
        </mesh>
        <Brillo pos={[0, 2.3, 0.4]} tam={3.4} color="#FF4F9A" fuerza={0.25} />
        <pointLight position={[0, 1.5, 1.0]} color="#FF8FB5" intensity={4} distance={4.5} decay={2} />
      </group>
      {/* farol */}
      <group position={[-1.62, 0, 2.15]}>
        <mesh geometry={CIL} material={mat('#15171c', 0.5, 0.5)} position={[0, 1.35, 0]} scale={[0.035, 2.7, 0.035]} castShadow />
        <mesh geometry={ESF} position={[0, 2.78, 0]} scale={0.12}>
          <meshBasicMaterial color="#FFE7BD" toneMapped={false} />
        </mesh>
        <Brillo pos={[0, 2.78, 0]} tam={1.9} fuerza={0.6} />
        <pointLight position={[0, 2.6, 0.1]} color="#FFD49A" intensity={7} distance={7} decay={2} />
      </group>
      {/* la luz que sale del local a la vereda */}
      <pointLight position={[0, 1.4, 1.0]} color={tema.luz} intensity={5.5 * luz} distance={5} decay={2} />
      <pointLight position={[0, 3.0, 1.1]} color={tema.neonColor} intensity={parp > 0.5 ? 3.5 : 0} distance={5} decay={2} />
    </group>
  );
};
