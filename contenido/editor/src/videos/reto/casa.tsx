// "El trato" (14/11/2026): los escenarios en 3D. Una casa de dos pisos cortada como casa de muñecas (abajo el comedor,
// arriba el cuarto de Pedro) y la oficina de cubículos. Todo con primitivas; los personajes son los recortes de dibujo.tsx.
import React from 'react';
import * as THREE from 'three';
import {staticFile} from 'remotion';
import {CAJA, CIL, ESF, mat, type V3} from '../sa1/gente';
import {Brillo, TX, Tarjeta, azar, lienzo, preparar} from '../sa1/mundo';

export const Y2 = 2.8; // el piso de arriba
export const MESA: V3 = [-0.5, 0.765, 0.25];
export const SILLA_PAPA: V3 = [-1.05, 0, -0.42];
export const SILLA_PEDRO: V3 = [0.05, 0, -0.42];
export const CALENDARIO: V3 = [0.78, 1.62, -1.695];
export const ESCRITORIO: V3 = [-0.5, Y2 + 0.765, -1.3];
export const SILLA_CUARTO: V3 = [-0.5, Y2, -0.74];
export const PLAN: V3 = [0.72, Y2 + 1.62, -1.695]; // la hoja de la pared con la meta y los días
export const PLAN_W = 0.74;
export const PLAN_H = 1.04;
export const RELOJ: V3 = [-0.5, Y2 + 2.12, -1.68];
export const DIAS = 48; // casilleros de la hoja (6 × 8)

// el centro de un casillero de la hoja, en el mundo
export const casillero = (n: number): V3 => {
  const col = n % 6;
  const fila = Math.floor(n / 6);
  return [PLAN[0] + (-0.5 + (38 + col * 72.7 + 32) / 512) * PLAN_W, PLAN[1] + (0.5 - (238 + fila * 59 + 25) / 720) * PLAN_H, PLAN[2] + 0.012];
};
// el día 1 de enero en la hoja del almanaque, en el mundo
export const DIA_UNO: V3 = [CALENDARIO[0] + 0.071, CALENDARIO[1] + 0.082, CALENDARIO[2] + 0.03];

const Caja: React.FC<{p: V3; s: V3; c: string; r?: number; m?: number; e?: string; ei?: number; rot?: V3; sombra?: boolean}> = ({p, s, c, r = 0.7, m = 0, e, ei = 1, rot, sombra = true}) => <mesh geometry={CAJA} material={mat(c, r, m, e, ei)} position={p} scale={s} rotation={rot} castShadow={sombra} receiveShadow />;
const Cil: React.FC<{p: V3; r: number; h: number; c: string; rr?: number; m?: number; e?: string; ei?: number; rot?: V3}> = ({p, r, h, c, rr = 0.6, m = 0, e, ei = 1, rot}) => <mesh geometry={CIL} material={mat(c, rr, m, e, ei)} position={p} scale={[r, h, r]} rotation={rot} castShadow receiveShadow />;
const Esf: React.FC<{p: V3; s: V3 | number; c: string; r?: number; e?: string; ei?: number}> = ({p, s, c, r = 0.7, e, ei = 1}) => <mesh geometry={ESF} material={mat(c, r, 0, e, ei)} position={p} scale={s} castShadow receiveShadow />;
// una imagen plana (cuadro, pantalla, hoja): con luz propia si `luz`
const MATS = new Map<string, THREE.Material>();
const Lamina: React.FC<{p: V3; s: [number, number]; tx: string; rot?: V3; luz?: boolean; brillo?: number; opacidad?: number}> = ({p, s, tx, rot, luz, brillo = 1, opacidad = 1}) => {
  const k = `${tx}|${luz}|${brillo}|${opacidad}`;
  let m = MATS.get(k);
  if (!m) {
    m = luz ? new THREE.MeshBasicMaterial({map: TX[tx], toneMapped: false, color: new THREE.Color(brillo, brillo, brillo), transparent: opacidad < 1, opacity: opacidad}) : new THREE.MeshStandardMaterial({map: TX[tx], roughness: 0.85, transparent: opacidad < 1, opacity: opacidad});
    MATS.set(k, m);
  }
  return (
    <mesh position={p} rotation={rot} material={m} receiveShadow>
      <planeGeometry args={s} />
    </mesh>
  );
};

// ---------- texturas ----------
const MESES: [string, string, number, number][] = [
  ['NOVIEMBRE', '2026', 6, 30],
  ['DICIEMBRE', '2026', 1, 31],
  ['ENERO', '2027', 4, 31],
];
let promesa: Promise<void> | null = null;
export const prepararReto = () =>
  (promesa ??= (async () => {
    await preparar();
    const inter = new FontFace('Inter Tight', `url(${staticFile('fonts/inter-tight-var.woff2')}) format('woff2')`, {weight: '100 900'});
    await inter.load();
    document.fonts.add(inter);
    // las hojas del almanaque
    MESES.forEach(([mes, anio, primero, dias], k) => {
      TX[`mes${k}`] = lienzo(512, 640, (c) => {
        c.fillStyle = '#FBF8F0';
        c.fillRect(0, 0, 512, 640);
        c.fillStyle = '#C8372D';
        c.fillRect(0, 0, 512, 150);
        c.fillStyle = '#ffffff';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.font = "400 118px 'League Gothic'";
        c.fillText(mes, 256, 72);
        c.font = "700 26px 'Inter Tight'";
        c.fillText(anio, 256, 130);
        c.fillStyle = '#8a8478';
        c.font = "800 26px 'Inter Tight'";
        ['L', 'M', 'M', 'J', 'V', 'S', 'D'].forEach((d, i) => c.fillText(d, (i + 0.5) * 73.1, 176));
        c.font = "800 40px 'Inter Tight'";
        for (let d = 1; d <= dias; d++) {
          const n = primero + d - 1;
          const col = n % 7;
          c.fillStyle = col === 6 ? '#C8372D' : '#1d1b18';
          c.fillText(String(d), (col + 0.5) * 73.1, 236 + Math.floor(n / 7) * 70);
        }
        // los agujeritos del anillado
        c.fillStyle = '#1d1b18';
        for (let i = 0; i < 9; i++) c.fillRect(34 + i * 55.5, 6, 8, 16);
      });
    });
    // el mantel a cuadros
    TX.mantel = lienzo(256, 256, (c) => {
      c.fillStyle = '#F7F1E6';
      c.fillRect(0, 0, 256, 256);
      c.fillStyle = 'rgba(196,52,44,0.55)';
      for (let i = 0; i < 4; i++) {
        c.fillRect(i * 64, 0, 32, 256);
        c.fillRect(0, i * 64, 256, 32);
      }
    });
    TX.mantel.wrapS = TX.mantel.wrapT = THREE.RepeatWrapping;
    TX.mantel.repeat.set(5, 2.5);
    // la pantalla del monitor: el negocio (sin números)
    TX.pantalla = lienzo(1024, 600, (c) => {
      c.fillStyle = '#0E0E0C';
      c.fillRect(0, 0, 1024, 600);
      c.fillStyle = '#17171a';
      c.fillRect(0, 0, 210, 600);
      c.fillStyle = '#DDA850';
      c.font = "900 64px 'Inter Tight'";
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('CZ', 105, 70);
      for (let i = 0; i < 6; i++) {
        c.fillStyle = i === 0 ? '#DDA850' : '#3a3a40';
        c.beginPath();
        c.roundRect(34, 150 + i * 62, 142, 34, 10);
        c.fill();
      }
      c.fillStyle = '#F2F0EA';
      c.font = "900 54px 'Inter Tight'";
      c.textAlign = 'left';
      c.fillText('COLOZ NFC', 256, 72);
      // tarjetas de la pantalla: barras que suben
      for (let i = 0; i < 3; i++) {
        c.fillStyle = '#1b1b1f';
        c.beginPath();
        c.roundRect(256 + i * 250, 130, 226, 150, 18);
        c.fill();
        c.fillStyle = i === 0 ? '#DDA850' : i === 1 ? '#4ADE80' : '#8AB4F8';
        c.beginPath();
        c.roundRect(280 + i * 250, 158, 90, 16, 8);
        c.fill();
        c.fillStyle = '#3a3a40';
        c.beginPath();
        c.roundRect(280 + i * 250, 200, 160, 44, 10);
        c.fill();
      }
      c.fillStyle = '#1b1b1f';
      c.beginPath();
      c.roundRect(256, 310, 726, 250, 18);
      c.fill();
      for (let i = 0; i < 12; i++) {
        const h = 30 + azar(i + 3) * 60 + i * 9;
        c.fillStyle = i === 11 ? '#DDA850' : '#4a4a52';
        c.beginPath();
        c.roundRect(292 + i * 56, 530 - h, 34, h, 6);
        c.fill();
      }
    });
    // la hoja de la pared: la meta y un casillero por día
    TX.plan = lienzo(512, 720, (c) => {
      c.fillStyle = '#FBF7EA';
      c.fillRect(0, 0, 512, 720);
      c.fillStyle = '#1d1b18';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = "400 44px 'Shadows Into Light'";
      c.fillText('la meta', 256, 44);
      c.font = "400 148px 'League Gothic'";
      c.fillText('USD 3.000', 256, 128);
      c.strokeStyle = '#C8372D';
      c.lineWidth = 7;
      c.beginPath();
      c.moveTo(70, 196);
      c.quadraticCurveTo(256, 212, 442, 192);
      c.stroke();
      c.strokeStyle = '#1d1b18';
      c.lineWidth = 3.5;
      for (let n = 0; n < DIAS; n++) {
        const x = 38 + (n % 6) * 72.7;
        const y = 238 + Math.floor(n / 6) * 59;
        c.strokeRect(x + 4, y + 2, 56, 46);
        if (n === DIAS - 1) {
          c.fillStyle = '#C8372D';
          c.font = "400 34px 'League Gothic'";
          c.fillText('ENERO', x + 32, y + 27);
        }
      }
    });
    // la esfera del reloj
    TX.reloj = lienzo(512, 512, (c) => {
      c.clearRect(0, 0, 512, 512);
      c.fillStyle = '#FBF8F0';
      c.beginPath();
      c.arc(256, 256, 250, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#1d1b18';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = "800 64px 'Inter Tight'";
      for (let h = 1; h <= 12; h++) c.fillText(String(h), 256 + Math.sin((h / 12) * Math.PI * 2) * 190, 260 - Math.cos((h / 12) * Math.PI * 2) * 190);
    });
    // el cielo de noche
    TX.cielo = lienzo(1024, 2048, (c) => {
      const g = c.createLinearGradient(0, 0, 0, 2048);
      g.addColorStop(0, '#050816');
      g.addColorStop(0.55, '#0E1638');
      g.addColorStop(1, '#27305E');
      c.fillStyle = g;
      c.fillRect(0, 0, 1024, 2048);
      for (let i = 0; i < 420; i++) {
        const r = azar(i) * 2.1 + 0.4;
        c.fillStyle = `rgba(255,255,255,${0.25 + azar(i + 7) * 0.75})`;
        c.beginPath();
        c.arc(azar(i + 1) * 1024, azar(i + 2) * 1500, r, 0, Math.PI * 2);
        c.fill();
      }
    });
    // el recibo de sueldo
    TX.recibo = lienzo(384, 512, (c) => {
      c.fillStyle = '#FDFCF8';
      c.fillRect(0, 0, 384, 512);
      c.fillStyle = '#1d1b18';
      c.font = "400 64px 'League Gothic'";
      c.textAlign = 'center';
      c.fillText('RECIBO DE SUELDO', 192, 76);
      c.fillStyle = '#c9c5ba';
      for (let i = 0; i < 6; i++) c.fillRect(40, 130 + i * 44, 200 + azar(i) * 100, 14);
      c.fillStyle = '#2E8B57';
      c.font = "400 150px 'League Gothic'";
      c.fillText('$', 300, 470);
    });
    // la ventana de noche
    TX.ventana = lienzo(256, 256, (c) => {
      const g = c.createLinearGradient(0, 0, 0, 256);
      g.addColorStop(0, '#0B1230');
      g.addColorStop(1, '#2A3A78');
      c.fillStyle = g;
      c.fillRect(0, 0, 256, 256);
      c.fillStyle = '#F4F0D8';
      c.beginPath();
      c.arc(180, 70, 26, 0, Math.PI * 2);
      c.fill();
      for (let i = 0; i < 26; i++) {
        c.fillStyle = 'rgba(255,255,255,0.8)';
        c.fillRect(azar(i + 30) * 256, azar(i + 60) * 200, 2.5, 2.5);
      }
    });
    // dos cuadros y un póster
    TX.cuadro1 = lienzo(256, 320, (c) => {
      c.fillStyle = '#E8D9B8';
      c.fillRect(0, 0, 256, 320);
      c.fillStyle = '#D9824A';
      c.beginPath();
      c.arc(128, 120, 62, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#3E6B5A';
      c.beginPath();
      c.moveTo(0, 320);
      c.lineTo(90, 170);
      c.lineTo(160, 250);
      c.lineTo(210, 190);
      c.lineTo(256, 250);
      c.lineTo(256, 320);
      c.fill();
    });
    TX.poster = lienzo(384, 512, (c) => {
      c.fillStyle = '#0E0E0C';
      c.fillRect(0, 0, 384, 512);
      c.strokeStyle = '#DDA850';
      c.lineWidth = 10;
      c.strokeRect(22, 22, 340, 468);
      c.fillStyle = '#DDA850';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = "900 190px 'Inter Tight'";
      c.fillText('CZ', 192, 250);
    });
    TX.alfombra = lienzo(256, 256, (c) => {
      c.fillStyle = '#7A2E2A';
      c.fillRect(0, 0, 256, 256);
      c.strokeStyle = '#E3B76A';
      c.lineWidth = 8;
      c.strokeRect(16, 16, 224, 224);
      c.lineWidth = 3;
      c.strokeRect(34, 34, 188, 188);
    });
  })());

// ---------- piezas ----------
const Silla: React.FC<{p: V3; c?: string}> = ({p, c = '#7A4A2A'}) => (
  <group position={p}>
    <Caja p={[0, 0.45, 0]} s={[0.44, 0.045, 0.42]} c={c} />
    <Caja p={[0, 0.82, -0.2]} s={[0.44, 0.72, 0.04]} c={c} />
    {[-1, 1].flatMap((a) => [-1, 1].map((b) => <Caja key={`${a}${b}`} p={[a * 0.19, 0.22, b * 0.18]} s={[0.04, 0.44, 0.04]} c={c} />))}
  </group>
);
export const Reloj: React.FC<{p: V3; r: number; hora: number}> = ({p, r, hora}) => (
  <group position={p}>
    <Cil p={[0, 0, 0]} r={r} h={0.05} c="#1d1b18" rot={[Math.PI / 2, 0, 0]} />
    <mesh position={[0, 0, 0.027]}>
      <circleGeometry args={[r * 0.9, 48]} />
      <meshBasicMaterial map={TX.reloj} toneMapped={false} />
    </mesh>
    <group position={[0, 0, 0.034]} rotation={[0, 0, -(hora / 12) * Math.PI * 2]}>
      <Caja p={[0, r * 0.22, 0]} s={[r * 0.07, r * 0.5, 0.008]} c="#1d1b18" sombra={false} />
    </group>
    <group position={[0, 0, 0.042]} rotation={[0, 0, -(hora % 1) * Math.PI * 2]}>
      <Caja p={[0, r * 0.33, 0]} s={[r * 0.045, r * 0.72, 0.008]} c="#C8372D" sombra={false} />
    </group>
    <Cil p={[0, 0, 0.05]} r={r * 0.06} h={0.012} c="#1d1b18" rot={[Math.PI / 2, 0, 0]} />
  </group>
);
const Ventana: React.FC<{p: V3; cortina?: string}> = ({p, cortina = '#B6483D'}) => (
  <group position={p}>
    <Lamina p={[0, 0, 0.012]} s={[1.0, 1.1]} tx="ventana" luz />
    <Caja p={[0, 0.58, 0.03]} s={[1.16, 0.07, 0.06]} c="#F1ECE0" />
    <Caja p={[0, -0.58, 0.04]} s={[1.2, 0.07, 0.1]} c="#F1ECE0" />
    <Caja p={[-0.54, 0, 0.03]} s={[0.07, 1.16, 0.06]} c="#F1ECE0" />
    <Caja p={[0.54, 0, 0.03]} s={[0.07, 1.16, 0.06]} c="#F1ECE0" />
    <Caja p={[0, 0, 0.03]} s={[0.035, 1.1, 0.04]} c="#F1ECE0" />
    <Caja p={[0, 0, 0.03]} s={[1.0, 0.035, 0.04]} c="#F1ECE0" />
    <Caja p={[-0.7, 0, 0.07]} s={[0.26, 1.35, 0.05]} c={cortina} r={0.95} />
    <Caja p={[0.7, 0, 0.07]} s={[0.26, 1.35, 0.05]} c={cortina} r={0.95} />
    <Cil p={[0, 0.72, 0.08]} r={0.018} h={1.8} c="#3a2a20" rot={[0, 0, Math.PI / 2]} />
  </group>
);

export type CasaProps = {
  frame: number;
  abajo?: number; // la luz del comedor, 0..1
  arriba?: number; // la del cuarto
  hojas?: number; // 0..2: cuántas hojas del almanaque ya volaron
  circulo?: number; // 0..1: el círculo rojo en el 1 de enero
  hora?: number; // el reloj del cuarto
  plan?: number; // 0..1: la hoja de la meta aparece (rebote)
  tachado?: number; // 0..1: la cruz en el primer casillero
  corre?: number; // -1 o el casillero que se enciende ("día por día")
  frente?: boolean; // la pared del frente del cuarto (para la toma desde el monitor)
  sinFondo?: boolean; // saca la pared de atrás del cuarto y lo que cuelga de ella
  sinMonitor?: boolean;
  placas?: number; // 0..1: brillo sobre las placas del escritorio
  resplandor?: number; // 0..1: la luz del cuarto vista desde afuera
  pantalla?: string; // qué muestra el monitor (una textura de TX); por defecto el panel
  dia?: number; // el casillero de hoy en la hoja (los anteriores van tachados); por defecto solo el primero con `tachado`
};
const ROJO = '#D63A2F';
const PARED_AB = '#E9D9BC';
const PARED_AR = '#2B3350';
const MADERA = '#7A4A2A';

export const Casa: React.FC<CasaProps> = ({frame, abajo = 1, arriba = 1, hojas = 0, circulo = 0, hora = 10.15, plan = 1, tachado = 0, corre = -1, frente, sinFondo, sinMonitor, placas = 0, resplandor = 0, pantalla = 'pantalla', dia = 1}) => {
  const lamp = 0.25 + abajo * 0.75;
  const E = ESCRITORIO;
  return (
    <>
      {/* ---------- el terreno y el cielo ---------- */}
      <mesh position={[0, 6, -38]}>
        <planeGeometry args={[70, 70]} />
        <meshBasicMaterial map={TX.cielo} toneMapped={false} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.2, 0]} receiveShadow>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial color="#1E3B2C" roughness={1} />
      </mesh>
      <Caja p={[0, -0.19, 5]} s={[1.4, 0.03, 7]} c="#8E8676" r={1} />
      <Brillo pos={[7.5, 13.5, -30]} tam={5} color="#FFF6D8" fuerza={0.9} />
      <Esf p={[7.5, 13.5, -30.5]} s={1.15} c="#FFF8E0" e="#FFF3C4" ei={1.6} />
      {/* los vecinos y los árboles, de fondo */}
      {[-13, -6.5, 6.8, 13.5].map((x, k) => (
        <group key={k} position={[x, -0.2, -14 - (k % 2) * 3]}>
          <Caja p={[0, 1.7, 0]} s={[4.2, 3.4, 3]} c="#1B2240" />
          <Caja p={[0, 3.9, 0]} s={[3.2, 1.0, 3]} c="#141a33" rot={[0, 0, 0]} />
          <Caja p={[-0.9, 1.9, 1.52]} s={[0.7, 0.8, 0.02]} c="#FFD98A" e="#FFC866" ei={k % 2 ? 1.2 : 0.5} sombra={false} />
          <Caja p={[0.9, 1.9, 1.52]} s={[0.7, 0.8, 0.02]} c="#27305E" e="#8AB4F8" ei={0.15} sombra={false} />
        </group>
      ))}
      {[-4.4, 4.6, -9, 9.5].map((x, k) => (
        <group key={k} position={[x, -0.2, -4.5 - k * 1.3]}>
          <Cil p={[0, 0.8, 0]} r={0.16} h={1.6} c="#3a2a20" />
          <Esf p={[0, 2.4, 0]} s={[1.2, 1.5, 1.2]} c="#1F4733" r={1} />
          <Esf p={[0.5, 1.9, 0.2]} s={[0.8, 0.9, 0.8]} c="#235239" r={1} />
        </group>
      ))}
      {[-3.3, 3.3].map((x) => (
        <Esf key={x} p={[x, 0.15, 1.6]} s={[0.6, 0.5, 0.6]} c="#2B5E40" r={1} />
      ))}

      {/* ---------- la cáscara de la casa ---------- */}
      <Caja p={[0, -0.1, 0]} s={[5.2, 0.2, 3.8]} c="#5a4a3c" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 0]} receiveShadow>
        <planeGeometry args={[4.8, 3.4]} />
        <meshStandardMaterial map={TX.piso} roughness={0.7} />
      </mesh>
      <Caja p={[0, 1.3, -1.8]} s={[5.2, 2.6, 0.2]} c={PARED_AB} r={0.95} />
      {sinFondo ? null : <Caja p={[0, Y2 + 1.3, -1.8]} s={[5.2, 2.6, 0.2]} c={PARED_AR} r={0.95} />}
      {[-1, 1].map((a) => (
        <React.Fragment key={a}>
          <Caja p={[a * 2.5, 2.7, 0]} s={[0.2, 5.4, 3.8]} c="#D8C9AE" r={0.95} />
          <Caja p={[a * 2.396, 1.3, 0]} s={[0.012, 2.6, 3.4]} c={PARED_AB} r={0.95} sombra={false} />
          <Caja p={[a * 2.396, Y2 + 1.3, 0]} s={[0.012, 2.6, 3.4]} c={PARED_AR} r={0.95} sombra={false} />
        </React.Fragment>
      ))}
      {/* el entrepiso, con el hueco de la escalera a la derecha */}
      <Caja p={[-0.45, 2.7, 0]} s={[3.9, 0.2, 3.8]} c="#4a3526" />
      <Caja p={[1.95, 2.7, -1.42]} s={[0.9, 0.2, 0.56]} c="#4a3526" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-0.45, Y2 + 0.004, 0]} receiveShadow>
        <planeGeometry args={[3.9, 3.4]} />
        <meshStandardMaterial color="#3B4466" roughness={0.95} />
      </mesh>
      <Caja p={[0, 5.47, 0]} s={[5.2, 0.14, 3.8]} c="#D8C9AE" />
      {/* el techo a dos aguas y la chimenea */}
      <Caja p={[-1.42, 6.28, 0]} s={[3.5, 0.16, 4.3]} c="#8C3B2E" rot={[0, 0, 0.5]} r={0.9} />
      <Caja p={[1.42, 6.28, 0]} s={[3.5, 0.16, 4.3]} c="#7C3328" rot={[0, 0, -0.5]} r={0.9} />
      <mesh position={[0, 5.54, -1.82]} material={mat('#D8C9AE', 0.95)}>
        <shapeGeometry args={[TRIANGULO]} />
      </mesh>
      <Caja p={[1.5, 6.9, -0.6]} s={[0.5, 1.2, 0.5]} c="#9A4A3A" />
      {/* la escalera */}
      {Array.from({length: 14}, (_, k) => (
        <Caja key={k} p={[1.97, (k + 1) * 0.1, 1.45 - k * 0.21]} s={[0.84, (k + 1) * 0.2, 0.21]} c={k % 2 ? '#8A5630' : MADERA} />
      ))}
      {/* la baranda del hueco, arriba */}
      {[1.6, 0.9, 0.2, -0.5, -1.1].map((z) => (
        <Caja key={z} p={[1.52, Y2 + 0.42, z]} s={[0.05, 0.84, 0.05]} c="#C9B48A" />
      ))}
      <Caja p={[1.52, Y2 + 0.86, 0.25]} s={[0.07, 0.06, 2.8]} c="#C9B48A" />

      {/* ---------- el comedor ---------- */}
      <Caja p={[-0.45, 0.48, -1.692]} s={[3.9, 0.96, 0.016]} c="#B9895B" r={0.8} sombra={false} />
      <Caja p={[-0.45, 0.98, -1.685]} s={[3.9, 0.05, 0.03]} c="#8A5630" sombra={false} />
      <Lamina p={[-0.5, 0.008, 0.25]} s={[2.9, 1.9]} tx="alfombra" rot={[-Math.PI / 2, 0, 0]} />
      {/* la mesa */}
      <mesh geometry={CAJA} position={[MESA[0], 0.74, MESA[2]]} scale={[1.9, 0.05, 0.9]} castShadow receiveShadow>
        <meshStandardMaterial map={TX.mantel} roughness={0.9} />
      </mesh>
      <Caja p={[MESA[0], 0.66, MESA[2] + 0.452]} s={[1.9, 0.16, 0.012]} c="#F2E9DA" r={0.95} />
      {[-1, 1].flatMap((a) => [-1, 1].map((b) => <Cil key={`${a}${b}`} p={[MESA[0] + a * 0.85, 0.36, MESA[2] + b * 0.36]} r={0.04} h={0.72} c={MADERA} />))}
      <Silla p={SILLA_PAPA} />
      <Silla p={SILLA_PEDRO} />
      {/* lo que hay en la mesa */}
      {[SILLA_PAPA[0], SILLA_PEDRO[0]].map((x, k) => (
        <group key={k} position={[x, 0.767, 0.02]}>
          <Cil p={[0, 0.008, 0]} r={0.13} h={0.016} c="#FBF8F0" rr={0.3} />
          <Esf p={[-0.02, 0.035, 0]} s={[0.07, 0.03, 0.06]} c={k ? '#D9A14A' : '#B5562E'} />
          <Esf p={[0.05, 0.03, 0.03]} s={[0.04, 0.025, 0.04]} c="#5E9B4A" />
          <Cil p={[0.2, 0.06, -0.06]} r={0.032} h={0.12} c="#CFE6F2" rr={0.1} />
          <Caja p={[-0.19, 0.006, 0]} s={[0.018, 0.006, 0.18]} c="#C9CDD2" r={0.3} m={0.8} />
        </group>
      ))}
      <Cil p={[MESA[0], 0.84, 0.3]} r={0.07} h={0.15} c="#7FB8D8" rr={0.2} />
      <Cil p={[MESA[0] + 0.55, 0.8, 0.42]} r={0.13} h={0.07} c="#C98A4A" />
      <Esf p={[MESA[0] + 0.55, 0.84, 0.42]} s={[0.11, 0.05, 0.11]} c="#E7C27A" />
      {/* la lámpara colgante */}
      <Cil p={[MESA[0], 2.2, MESA[2]]} r={0.008} h={0.8} c="#1d1b18" />
      <mesh position={[MESA[0], 1.72, MESA[2]]} material={mat('#C8372D', 0.5)} castShadow>
        <coneGeometry args={[0.3, 0.26, 40, 1, true]} />
      </mesh>
      <Esf p={[MESA[0], 1.66, MESA[2]]} s={0.06} c="#FFF2D0" e="#FFD98A" ei={2.2 * lamp} />
      <Brillo pos={[MESA[0], 1.62, MESA[2] + 0.05]} tam={1.5} color="#FFC46B" fuerza={0.5 * abajo} />
      {/* la pared: la ventana, los cuadros y el almanaque */}
      <Ventana p={[-1.72, 1.6, -1.7]} />
      <Caja p={[-0.42, 1.7, -1.69]} s={[0.46, 0.56, 0.03]} c="#3a2a20" />
      <Lamina p={[-0.42, 1.7, -1.672]} s={[0.38, 0.48]} tx="cuadro1" />
      {/* el aparador y la planta */}
      <Caja p={[-2.1, 0.45, 0.9]} s={[0.5, 0.9, 1.1]} c="#6B4126" />
      <Cil p={[-2.1, 1.0, 0.9]} r={0.12} h={0.2} c="#D9824A" />
      <Esf p={[-2.1, 1.3, 0.9]} s={[0.26, 0.3, 0.26]} c="#3E7B4F" r={1} />
      {/* el almanaque: las hojas que vuelan y el círculo rojo */}
      <Caja p={[CALENDARIO[0], CALENDARIO[1], CALENDARIO[2] + 0.004]} s={[0.56, 0.69, 0.012]} c="#3a2a20" />
      {[2, 1, 0].map((k) => {
        const u = Math.min(1, Math.max(0, hojas - k));
        if (k < 2 && u >= 1) return null;
        const vuela = k < 2 ? u : 0;
        return (
          <group key={k} position={[CALENDARIO[0], CALENDARIO[1] + 0.3125, CALENDARIO[2] + 0.014 + (2 - k) * 0.002]} rotation={[-vuela * 2.2, 0, vuela * 0.5 * (k ? -1 : 1)]}>
            <Lamina p={[vuela * 0.25 * (k ? -1 : 1), -0.3125 + vuela * 0.5, vuela * 0.9]} s={[0.5, 0.625]} tx={`mes${k}`} opacidad={vuela > 0.7 ? 0.99 - (vuela - 0.7) * 3.2 : 1} />
          </group>
        );
      })}
      {circulo > 0 ? (
        <mesh position={DIA_UNO} rotation={[0, 0, Math.PI / 2]}>
          <ringGeometry args={[0.041, 0.052, 48, 1, 0, -Math.PI * 2 * Math.min(1, circulo) - 0.01]} />
          <meshBasicMaterial color={ROJO} toneMapped={false} side={THREE.DoubleSide} />
        </mesh>
      ) : null}

      {/* el comedor a oscuras, cuando se apaga la luz */}
      {abajo < 1 ? (
        <mesh position={[0, 1.3, 1.72]}>
          <planeGeometry args={[4.8, 2.6]} />
          <meshBasicMaterial color="#04060f" transparent opacity={(1 - abajo) * 0.78} depthWrite={false} toneMapped={false} />
        </mesh>
      ) : null}

      {resplandor > 0 ? <Brillo pos={[-0.4, Y2 + 1.35, 1.2]} tam={5.2} color="#FFC98A" fuerza={0.28 * resplandor} /> : null}
      {/* ---------- el cuarto de Pedro ---------- */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[SILLA_CUARTO[0], Y2 + 0.01, -0.6]} receiveShadow>
        <circleGeometry args={[1.05, 48]} />
        <meshStandardMaterial color="#C9A24A" roughness={1} />
      </mesh>
      {/* el escritorio */}
      <Caja p={[E[0], Y2 + 0.74, E[2]]} s={[1.75, 0.05, 0.72]} c="#D9B98A" r={0.55} />
      <Caja p={[E[0] - 0.82, Y2 + 0.36, E[2]]} s={[0.05, 0.72, 0.68]} c="#2a2a30" />
      <Caja p={[E[0] + 0.62, Y2 + 0.36, E[2]]} s={[0.42, 0.72, 0.68]} c="#2a2a30" />
      {[0.52, 0.3, 0.08].map((y) => (
        <Caja key={y} p={[E[0] + 0.62, Y2 + y + 0.04, E[2] + 0.345]} s={[0.36, 0.17, 0.01]} c="#3a3a42" sombra={false} />
      ))}
      {sinMonitor ? null : (
        <>
          <Cil p={[E[0], Y2 + 0.78, E[2] - 0.2]} r={0.12} h={0.02} c="#1b1b1f" />
          <Caja p={[E[0], Y2 + 0.9, E[2] - 0.22]} s={[0.05, 0.24, 0.04]} c="#1b1b1f" />
          <Caja p={[E[0], Y2 + 1.16, E[2] - 0.2]} s={[0.8, 0.49, 0.035]} c="#1b1b1f" r={0.4} />
          <Lamina p={[E[0], Y2 + 1.16, E[2] - 0.18]} s={[0.75, 0.44]} tx={pantalla} luz brillo={0.55 + arriba * 0.45} />
        </>
      )}
      <Caja p={[E[0], Y2 + 0.776, E[2] + 0.1]} s={[0.44, 0.022, 0.15]} c="#1b1b1f" r={0.5} />
      <Esf p={[E[0] + 0.34, Y2 + 0.78, E[2] + 0.1]} s={[0.035, 0.02, 0.055]} c="#1b1b1f" r={0.4} />
      {/* la notebook, a la izquierda */}
      <Caja p={[E[0] - 0.55, Y2 + 0.775, E[2] + 0.05]} s={[0.36, 0.018, 0.25]} c="#9aa0aa" r={0.35} m={0.6} />
      <group position={[E[0] - 0.55, Y2 + 0.784, E[2] - 0.075]} rotation={[-0.28, 0.25, 0]}>
        <Caja p={[0, 0.12, 0]} s={[0.36, 0.24, 0.012]} c="#9aa0aa" r={0.35} m={0.6} />
        <Caja p={[0, 0.12, 0.007]} s={[0.33, 0.21, 0.002]} c="#1b1b1f" e="#8AB4F8" ei={0.5} sombra={false} />
      </group>
      {/* las placas: las de verdad, sobre el escritorio */}
      <Tarjeta pos={[E[0] + 0.52, Y2 + 0.832, E[2] - 0.12]} rot={[-0.22, -0.2, 0]} />
      <Caja p={[E[0] + 0.52, Y2 + 0.775, E[2] - 0.15]} s={[0.1, 0.02, 0.06]} c="#1b1b1f" />
      <Tarjeta pos={[E[0] + 0.68, Y2 + 0.772, E[2] + 0.14]} rot={[-Math.PI / 2, 0, 0.3]} />
      <Tarjeta pos={[E[0] + 0.5, Y2 + 0.775, E[2] + 0.2]} rot={[-Math.PI / 2, 0, -0.2]} />
      {[0, 1, 2, 3].map((k) => (
        <Caja key={k} p={[E[0] + 0.74, Y2 + 0.772 + k * 0.006, E[2] - 0.12]} s={[0.118, 0.005, 0.118]} c={k % 2 ? '#f1efe9' : '#1b1b1f'} rot={[0, 0.2 + k * 0.12, 0]} />
      ))}
      {placas > 0 ? <Brillo pos={[E[0] + 0.56, Y2 + 0.86, E[2] + 0.02]} tam={0.9} color="#FFC46B" fuerza={0.55 * placas} /> : null}
      {/* la lámpara del escritorio */}
      {sinMonitor ? null : (
        <>
          <Cil p={[E[0] - 0.2, Y2 + 0.775, E[2] - 0.24]} r={0.07} h={0.02} c="#DDA850" rr={0.35} m={0.7} />
          <Caja p={[E[0] - 0.2, Y2 + 0.96, E[2] - 0.26]} s={[0.02, 0.36, 0.02]} c="#DDA850" r={0.35} m={0.7} rot={[0.15, 0, 0]} />
        </>
      )}
      {/* la silla (baja, para que se vea la espalda) */}
      <Cil p={[SILLA_CUARTO[0], Y2 + 0.03, SILLA_CUARTO[2]]} r={0.26} h={0.04} c="#1b1b1f" />
      <Cil p={[SILLA_CUARTO[0], Y2 + 0.24, SILLA_CUARTO[2]]} r={0.03} h={0.4} c="#6a6f7a" m={0.8} rr={0.3} />
      <Caja p={[SILLA_CUARTO[0], Y2 + 0.46, SILLA_CUARTO[2]]} s={[0.48, 0.07, 0.46]} c="#1b1b1f" />
      <Caja p={[SILLA_CUARTO[0], Y2 + 0.68, SILLA_CUARTO[2] + 0.23]} s={[0.42, 0.34, 0.06]} c="#1b1b1f" />
      {/* la cama */}
      <Caja p={[-1.86, Y2 + 0.17, -0.55]} s={[1.02, 0.34, 2.1]} c="#5a4030" />
      <Caja p={[-1.86, Y2 + 0.42, -0.55]} s={[0.96, 0.18, 2.02]} c="#EDEAE2" r={0.95} />
      <Caja p={[-1.86, Y2 + 0.47, -0.2]} s={[0.98, 0.14, 1.36]} c="#3A6EA5" r={0.98} />
      <Caja p={[-1.86, Y2 + 0.57, -1.3]} s={[0.62, 0.12, 0.38]} c="#FFFFFF" r={0.98} />
      {sinFondo ? null : (
        <>
          <Ventana p={[-1.72, Y2 + 1.62, -1.7]} cortina="#DDA850" />
          <Reloj p={RELOJ} r={0.2} hora={hora} />
          {/* la tira de luz */}
          <Caja p={[-0.45, Y2 + 2.48, -1.69]} s={[3.9, 0.03, 0.02]} c="#DDA850" e="#DDA850" ei={1.6 * (0.3 + arriba * 0.7)} sombra={false} />
          {/* la hoja de la meta */}
          {plan > 0 ? (
            <group position={PLAN} scale={plan} rotation={[0, 0, (1 - plan) * 0.35 - 0.02]}>
              <Lamina p={[0, 0, 0.006]} s={[PLAN_W, PLAN_H]} tx="plan" />
              <Caja p={[-0.2, PLAN_H / 2 - 0.01, 0.01]} s={[0.12, 0.045, 0.004]} c="#E7D08A" rot={[0, 0, 0.2]} sombra={false} />
              <Caja p={[0.2, PLAN_H / 2 - 0.01, 0.01]} s={[0.12, 0.045, 0.004]} c="#E7D08A" rot={[0, 0, -0.15]} sombra={false} />
            </group>
          ) : null}
          {corre >= 0
            ? Array.from({length: Math.min(DIAS - 1, Math.floor(corre) + 1)}, (_, n) => (
                <mesh key={n} position={casillero(n)}>
                  <planeGeometry args={[0.07, 0.058]} />
                  <meshBasicMaterial color={n === Math.floor(corre) ? '#FFD98A' : '#DDA850'} transparent opacity={n === Math.floor(corre) ? 0.95 : 0.4} toneMapped={false} />
                </mesh>
              ))
            : null}
          {Array.from({length: Math.max(0, dia - 1)}, (_, n) =>
            [1, -1].map((s2) => {
              const c0 = casillero(n);
              return (
                <mesh key={`${n}${s2}`} position={[c0[0], c0[1], c0[2] + 0.004]} rotation={[0, 0, s2 * 0.7]}>
                  <planeGeometry args={[0.012, 0.085]} />
                  <meshBasicMaterial color={ROJO} toneMapped={false} />
                </mesh>
              );
            }),
          )}
          {tachado > 0 && dia === 1
            ? [1, -1].map((s2, k) => {
                const u = Math.min(1, Math.max(0, tachado * 2 - k));
                const c0 = casillero(0);
                return u > 0 ? (
                  <mesh key={k} position={[c0[0] - (1 - u) * 0.03 * s2, c0[1] + (1 - u) * 0.025, c0[2] + 0.004]} rotation={[0, 0, s2 * 0.7]}>
                    <planeGeometry args={[0.012, 0.085 * u]} />
                    <meshBasicMaterial color={ROJO} toneMapped={false} />
                  </mesh>
                ) : null;
              })
            : null}
        </>
      )}
      <Lamina p={[-2.385, Y2 + 1.55, 0.6]} s={[0.6, 0.8]} tx="poster" rot={[0, Math.PI / 2, 0]} />
      {/* la pared del frente del cuarto, solo para la toma desde el monitor */}
      {frente ? (
        <>
          <Caja p={[-0.45, Y2 + 1.3, 1.75]} s={[3.9, 2.6, 0.1]} c={PARED_AR} r={0.95} />
          <Caja p={[0.75, Y2 + 1.02, 1.69]} s={[0.86, 2.04, 0.04]} c="#D9B98A" />
          <Esf p={[0.44, Y2 + 1.0, 1.65]} s={0.035} c="#DDA850" r={0.3} />
          <Lamina p={[-0.75, Y2 + 1.6, 1.695]} s={[0.66, 0.88]} tx="poster" rot={[0, Math.PI, 0]} />
          <Caja p={[-1.6, Y2 + 1.2, 1.6]} s={[0.9, 0.04, 0.24]} c="#D9B98A" />
          <Caja p={[-1.6, Y2 + 1.34, 1.6]} s={[0.5, 0.24, 0.18]} c="#C8372D" />
        </>
      ) : null}
    </>
  );
};
const TRIANGULO = (() => {
  const s = new THREE.Shape();
  s.moveTo(-2.6, 0);
  s.lineTo(2.6, 0);
  s.lineTo(0, 1.45);
  s.closePath();
  return s;
})();

// ---------- la oficina ----------
export const COLS = [-3, -1.5, 0, 1.5, 3];
export const FILAS = [0, -1.9, -3.8, -5.7];
export const Oficina: React.FC<{frame: number; hora?: number; recibo?: number; relojV?: boolean; libros?: number}> = ({frame, hora = 9, recibo = 0, relojV = false, libros = 0}) => (
  <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -3]} receiveShadow>
      <planeGeometry args={[40, 30]} />
      <meshStandardMaterial color="#7C8594" roughness={1} />
    </mesh>
    <Caja p={[0, 1.6, -8.6]} s={[40, 3.4, 0.2]} c="#AEB6C2" r={1} />
    <Caja p={[0, 3.2, -3]} s={[40, 0.1, 14]} c="#C7CCD4" r={1} sombra={false} />
    {[-4, -2, 0, 2, 4].flatMap((x) => [1, -1.5, -4, -6.5].map((z) => <Caja key={`${x}${z}`} p={[x, 3.13, z]} s={[1.2, 0.04, 0.5]} c="#ffffff" e="#EAF2FF" ei={2.2 + (Math.sin(frame * 0.9 + x * 3 + z) > 0.94 ? -1.2 : 0)} sombra={false} />))}
    {COLS.flatMap((x) =>
      FILAS.map((z) => (
        <group key={`${x}|${z}`} position={[x, 0, z]}>
          <Caja p={[0, 0.73, 0]} s={[1.25, 0.05, 0.62]} c="#D5D9DF" r={0.6} />
          <Caja p={[-0.58, 0.36, 0]} s={[0.04, 0.72, 0.58]} c="#9099A8" />
          <Caja p={[0.58, 0.36, 0]} s={[0.04, 0.72, 0.58]} c="#9099A8" />
          <Caja p={[0, 0.78, -0.74]} s={[1.46, 1.56, 0.05]} c="#6F7F99" r={1} />
          <Caja p={[-0.72, 0.78, -0.24]} s={[0.05, 1.56, 1.0]} c="#7888A3" r={1} />
          <Caja p={[0.72, 0.78, -0.24]} s={[0.05, 1.56, 1.0]} c="#7888A3" r={1} />
          <Caja p={[0, 0.765, 0.06]} s={[0.36, 0.016, 0.24]} c="#B9BEC7" r={0.4} m={0.5} />
          <Caja p={[0, 0.87, -0.07]} s={[0.36, 0.23, 0.012]} c="#B9BEC7" r={0.4} m={0.5} rot={[-0.2, 0, 0]} />
          <Caja p={[-0.42, 0.79, 0.1]} s={[0.2, 0.07, 0.27]} c="#F4F1EA" />
          <Cil p={[0.5, 0.8, -0.2]} r={0.04} h={0.09} c="#E8E4DA" />
        </group>
      )),
    )}
    {relojV ? <Reloj p={[0, 2.1, -0.55]} r={0.42} hora={hora} /> : null}
    {/* los libros de la universidad, al lado de la compu del cubículo del medio */}
    {libros > 0
      ? ['#C8443A', '#2F5FB3', '#E3A93F', '#3E8E5A'].map((c, k) => {
          const cae = Math.max(0, 1 - libros * 1.3 + k * 0.1) * (0.5 + k * 0.2);
          return (
            <group key={c}>
              <Caja p={[0.4, 0.778 + k * 0.042 + cae, 0.08]} s={[0.21 - k * 0.012, 0.038, 0.28 - k * 0.012]} c={c} r={0.7} rot={[0, 0.12 - k * 0.11, 0]} />
              <Caja p={[0.4, 0.778 + k * 0.042 + cae, 0.08]} s={[0.2 - k * 0.012, 0.026, 0.285 - k * 0.012]} c="#F4F1EA" r={0.9} rot={[0, 0.12 - k * 0.11, 0]} sombra={false} />
            </group>
          );
        })
      : null}
    {recibo > 0 ? (
      <>
        <Lamina p={[0.36, 0.764 + (1 - recibo) * 0.5, 0.14]} s={[0.26, 0.345]} tx="recibo" rot={[-Math.PI / 2, 0, -0.22 + (1 - recibo) * 1.2]} />
        {[0, 1, 2, 3, 4, 5].map((k) => (
          <Cil key={k} p={[0.16 + (k % 2) * 0.006, 0.768 + k * 0.014 + Math.max(0, 1 - recibo * 1.15 + k * 0.03) * (0.5 + k * 0.25), 0.24]} r={0.04} h={0.013} c="#F2C14E" rr={0.35} m={0.3} e="#B8860B" ei={0.35} />
        ))}
      </>
    ) : null}
  </>
);
