// HECHO POR hacer-reels.mjs: el R3 para reel ("Comentá ..." en lugar del botón). No editar a mano: se cambia
// src/videos/r3 y se vuelve a correr "node hacer-reels.mjs r3".
// R3 "Antes de revender NFC", anuncio para revendedores que ya conocen el NFC (4/11/2026, rehecho con la estructura del
// R5). Pedro: la pared de tarjetas inventadas era "cero atractiva"; abrir con sus placas de verdad y, para comparar, una
// tarjeta genérica pero de Google (con la G y "Dejá tu reseña"). Voz de Juan Carlos en Eleven v4 (crudo-narrado.mjs r3
// juancarlos, TEMPO=1.1):
//   el escritorio con toda la tanda (IMG_4252) · la tarjeta común contra la placa Coloz · la tarjeta común: el link
//   grabado en el chip y el dueño que nunca sabe si sirvió · reprogramarla, y otro celu que se la cambia · la placa con
//   QR en la mano (IMG_4474) · la placa: chip, QR, contraseña y el sistema · el panel de verdad cambiando el destino
//   (IMG_1058) con el cronómetro de 2 segundos · el celu que vuelve a escanear · el panel · el bodegón (553 → 640) ·
//   Google Maps · las placas en fila con "hasta $20.000 de margen" · cierre con coloznfc.com/revender
// Render: npx remotion render src/index-revendedores.ts r3 out/r3.mp4 --gl=angle
import React, {useMemo} from 'react';
import {AbsoluteFill, Easing, Img, interpolate, useCurrentFrame, useVideoConfig, staticFile} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';
import {cargarFuente, FUENTE} from '../../coloz/marca';
import {Subtitulos} from '../../coloz/Subtitulos';
import {MisLocales, SUBS_CELULAR, Telefono} from '../r2/celular';
import {CierreComenta, Crono, FichaBodegon, GananciaVerde} from '../rev/kit';
import {armarVoz, CELESTE, Corte, entre, Foto, letra, PLACAS, Placa3D, ROJO, s, Sonidos, sp, suave, Toma, Velo, Voz, type Datos} from '../rev/comun';
import datos from '../../../public/r3/juancarlos-reel/datos.json';

const V = armarVoz(datos as Datos, 6);
export const DURACION_R3_REEL = V.duracion / 30;

const T = {
  vs: V.dice(0, 'tarjetas') - 2,
  mira: V.dice(0, 'mirá'),
  tarjeta: V.nota(1) - 3,
  rayos: V.dice(1, 'tarjeta'),
  link: V.dice(1, 'link'),
  grabado: V.dice(1, 'grabado'),
  nunca: V.dice(1, 'nunca'),
  otro: V.dice(2, 'otro'),
  reprog: V.dice(2, 'reprogramarla'),
  cualquiera: V.dice(2, 'cualquiera'),
  cambiar: V.dice(2, 'cambiar'),
  mias: V.nota(3) - 3,
  coloz: V.dice(3, 'con') - 2,
  contrasena: V.dice(3, 'contraseña'),
  pasan: V.dice(3, 'pasan'),
  panel: V.nota(4) - 3,
  cambias: V.dice(4, 'cambiás'),
  segundos: V.dice(4, 'segundos'),
  rescan: V.dice(4, 'sin') - 2,
  mide: V.dice(4, 'y') - 2,
  bodegon: V.nota(5) - 3,
  ficha: V.dice(5, 'sumó') - 2,
  ochenta: V.dice(5, '87'),
  mes: V.dice(5, 'mes'),
  mapa: V.dice(5, 'con') - 2,
  margen: V.nota(6) - 3,
  hasta: V.dice(6, 'hasta'),
  pesos: V.dice(6, 'pesos'),
  cierre: V.nota(7) - 4,
};

// ---------- La tarjeta común, pero de Google: la G, "Dejá tu reseña", estrellas y el NFC ----------
const dibujarTarjeta = (g: CanvasRenderingContext2D) => {
  g.fillStyle = '#f7f7f5';
  g.fillRect(0, 0, 1024, 646);
  // la G de Google
  const cx = 210, cy = 323, r = 120, t = 46;
  g.lineWidth = t;
  const arco = (a: number, b: number, color: string) => {
    g.strokeStyle = color;
    g.beginPath();
    g.arc(cx, cy, r, (a * Math.PI) / 180, (b * Math.PI) / 180);
    g.stroke();
  };
  arco(-140, -40, '#ea4335');
  arco(140, 220, '#fbbc05');
  arco(40, 140, '#34a853');
  arco(0, 40, '#4285f4');
  g.fillStyle = '#4285f4';
  g.fillRect(cx, cy - t / 2, r + t / 2, t);
  g.fillStyle = '#202124';
  g.font = '900 96px "Inter Tight", Arial, sans-serif';
  g.fillText('Dejá tu', 400, 270);
  g.fillText('reseña', 400, 370);
  g.fillStyle = '#fbbc04';
  g.font = '60px Arial';
  g.fillText('★★★★★', 402, 470);
  // el símbolo del NFC
  g.strokeStyle = '#5f6368';
  g.lineWidth = 9;
  g.beginPath();
  g.arc(900, 545, 52, 0, Math.PI * 2);
  g.stroke();
  for (let k = 0; k < 3; k++) {
    g.beginPath();
    g.arc(878, 545, 14 + k * 11, -0.7, 0.7);
    g.stroke();
  }
};
const lienzo = (w: number, h: number, dibujar: (g: CanvasRenderingContext2D) => void) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  dibujar(c.getContext('2d')!);
  return c;
};
const textura = (c: HTMLCanvasElement) => {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
};

// ---------- 1. Tarjeta común contra la placa Coloz ----------
const VS: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tarjeta = useMemo(() => lienzo(1024, 646, dibujarTarjeta).toDataURL('image/png'), []);
  if (frame < T.vs || frame >= T.tarjeta + 2) return null;
  const izq = sp(frame, T.vs + 2, fps, 13, 170);
  const der = sp(frame, T.vs + 6, fps, 13, 170);
  const vs = sp(frame, T.vs + 12, fps, 9, 260);
  const mira = entre(frame, T.mira - 2, T.mira + 8, suave);
  return (
    <AbsoluteFill style={{backgroundColor: '#0b0f1a', fontFamily: FUENTE}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 40% 30% at 50% ${70 - mira * 8}%, ${CELESTE}${Math.round(18 + mira * 30).toString(16)}, transparent 70%)`}} />
      {/* arriba, la tarjeta común */}
      <div style={{position: 'absolute', top: 190, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: Math.min(1, izq) * (1 - mira * 0.45), translate: `${(1 - izq) * -300}px 0px`, scale: 1 - mira * 0.1}}>
        <Img src={tarjeta} style={{width: 700, borderRadius: 30, boxShadow: '0 30px 70px rgba(0,0,0,.6)', filter: `grayscale(${mira * 0.8})`}} />
        <div style={{...letra(46), marginTop: 18}}>Tarjeta común</div>
      </div>
      <div style={{position: 'absolute', top: 735, left: 0, right: 0, textAlign: 'center', ...letra(110, true), scale: vs, opacity: Math.min(1, vs)}}>vs</div>
      {/* abajo, la placa Coloz */}
      <div style={{position: 'absolute', top: 880, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: Math.min(1, der), translate: `${(1 - der) * 300}px 0px`, scale: 1 + mira * 0.12}}>
        <Img src={staticFile(PLACAS.negro)} style={{width: 460, height: 460, borderRadius: 20, boxShadow: `0 30px 70px rgba(0,0,0,.6), 0 0 ${mira * 60}px ${CELESTE}`}} />
        <div style={{...letra(46, true), marginTop: 18}}>Placa Coloz</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 2. La tarjeta común en 3D: el link grabado, nadie sabe si sirvió, y cualquiera se la cambia ----------
const TW = 1.6, TH = 1.01;
const GEO_TARJETA = (() => {
  const rx = 3 / 85.6, ry = 3 / 54;
  const sh = new THREE.Shape();
  sh.moveTo(rx, 0);
  sh.lineTo(1 - rx, 0);
  sh.quadraticCurveTo(1, 0, 1, ry);
  sh.lineTo(1, 1 - ry);
  sh.quadraticCurveTo(1, 1, 1 - rx, 1);
  sh.lineTo(rx, 1);
  sh.quadraticCurveTo(0, 1, 0, 1 - ry);
  sh.lineTo(0, ry);
  sh.quadraticCurveTo(0, 0, rx, 0);
  const g = new THREE.ExtrudeGeometry(sh, {depth: 0.02, bevelEnabled: false, curveSegments: 8});
  g.translate(-0.5, -0.5, -0.01);
  g.scale(TW, TH, 1);
  return g;
})();
const dibujarAntena = (g: CanvasRenderingContext2D) => {
  g.clearRect(0, 0, 1024, 646);
  g.strokeStyle = '#d9893a';
  g.lineWidth = 9;
  for (let k = 0; k < 6; k++) {
    const m = 50 + k * 22;
    g.beginPath();
    g.roundRect(m, m * 0.66, 1024 - 2 * m, 646 - 2 * m * 0.66, 30);
    g.stroke();
  }
  g.fillStyle = '#121214';
  g.fillRect(870, 270, 70, 70);
};
const cartel = (txt: string, fondo: string, tinta: string) =>
  lienzo(1024, 200, (g) => {
    g.fillStyle = fondo;
    g.beginPath();
    g.roundRect(8, 8, 1008, 184, 92);
    g.fill();
    g.fillStyle = tinta;
    g.font = '800 76px "Inter Tight", Arial, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(txt, 512, 106);
  });
const pregunta = () =>
  lienzo(256, 256, (g) => {
    g.fillStyle = '#3a3d46';
    g.beginPath();
    g.arc(128, 128, 118, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#ffffff';
    g.font = '900 170px "Inter Tight", Arial, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('?', 128, 140);
  });

const GEO_CELU = (() => {
  const w = 0.62, h = 1.28, r = 0.1;
  const sh = new THREE.Shape();
  sh.moveTo(-w / 2 + r, -h / 2);
  sh.lineTo(w / 2 - r, -h / 2);
  sh.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
  sh.lineTo(w / 2, h / 2 - r);
  sh.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
  sh.lineTo(-w / 2 + r, h / 2);
  sh.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
  sh.lineTo(-w / 2, -h / 2 + r);
  sh.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
  const g = new THREE.ExtrudeGeometry(sh, {depth: 0.06, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 3, curveSegments: 8});
  g.translate(0, 0, -0.03);
  return g;
})();
const Celu3D: React.FC<{pos: [number, number, number]; rot?: [number, number, number]; color: string}> = ({pos, rot = [0, 0, 0], color}) => (
  <group position={pos} rotation={rot}>
    <mesh geometry={GEO_CELU}>
      <meshStandardMaterial color="#141418" roughness={0.3} metalness={0.4} />
    </mesh>
    <mesh position={[0, 0, 0.05]}>
      <planeGeometry args={[0.56, 1.2]} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </mesh>
  </group>
);
const Ondas3D: React.FC<{en: number; color: string; pos: [number, number, number]}> = ({en, color, pos}) => {
  const frame = useCurrentFrame();
  return (
    <group position={pos}>
      {[0, 1, 2].map((k) => {
        const t = frame - en - k * 6;
        if (t < 0 || t > 24) return null;
        const u = t / 24;
        return (
          <mesh key={k} scale={0.3 + u * 1.4}>
            <ringGeometry args={[0.4, 0.46, 48]} />
            <meshBasicMaterial color={color} transparent opacity={1 - u} toneMapped={false} depthTest={false} />
          </mesh>
        );
      })}
    </group>
  );
};

const TarjetaComun: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tex = useMemo(() => ({cara: textura(lienzo(1024, 646, dibujarTarjeta)), antena: textura(lienzo(1024, 646, dibujarAntena)), pregunta: textura(pregunta())}), []);
  const carteles = useMemo(
    () => ({
      link: textura(cartel('g.page/r/tu-negocio', '#ffffff', '#202124')),
      otro: textura(cartel('¿Y si quiere Instagram?', '#3a3d46', '#ffffff')),
      reprog: textura(cartel('Reprogramando…', '#3a3d46', '#ffffff')),
      insta: textura(cartel('Lleva a: Instagram', '#ffffff', '#202124')),
      malo: textura(cartel('Lleva a: otro-link.com', ROJO, '#ffffff')),
    }),
    [],
  );
  const mats = useMemo(() => [new THREE.MeshStandardMaterial({map: tex.cara, roughness: 0.4, transparent: true}), new THREE.MeshStandardMaterial({color: '#e9e9e6', transparent: true})], [tex]);
  const entra = sp(frame, T.tarjeta, fps, 14, 130);
  const rayos = entre(frame, T.rayos - 2, T.rayos + 8) * (1 - entre(frame, T.nunca - 6, T.nunca + 2));
  const gris = entre(frame, T.nunca, T.nunca + 10) * (1 - entre(frame, T.otro - 8, T.otro));
  mats[0].opacity = 1 - rayos * 0.72;
  mats[1].opacity = 1 - rayos * 0.72;
  mats[0].color.setScalar(1 - gris * 0.5);
  const va = entre(frame, T.grabado - 4, T.grabado + 12, Easing.in(Easing.cubic));
  const linkPos = new THREE.Vector3(0, 0.95, 0.2).lerp(new THREE.Vector3(0.61, 0.03, 0), va);
  let c: keyof typeof carteles | null = null;
  if (frame >= T.otro && frame < T.reprog) c = 'otro';
  else if (frame >= T.reprog && frame < T.reprog + 24) c = 'reprog';
  else if (frame >= T.reprog + 24 && frame < T.cambiar) c = 'insta';
  else if (frame >= T.cambiar) c = 'malo';
  const tiembla = frame >= T.cambiar && frame < T.cambiar + 14 ? Math.sin((frame - T.cambiar) * 2.6) * 0.05 : 0;
  const bueno = entre(frame, T.reprog - 8, T.reprog + 4, suave) * (1 - entre(frame, T.reprog + 22, T.reprog + 32));
  const malo = entre(frame, T.cualquiera - 6, T.cualquiera + 8, suave) * (1 - entre(frame, T.cambiar + 22, T.cambiar + 34));
  const giro = Math.sin((frame - T.tarjeta) * 0.03) * 0.12;
  return (
    <group scale={entra} rotation={[-0.06, giro, 0]}>
      <mesh geometry={GEO_TARJETA} material={mats} />
      {rayos > 0 && (
        <mesh position={[0, 0, 0.012]} renderOrder={3}>
          <planeGeometry args={[TW * 0.98, TH * 0.98]} />
          <meshBasicMaterial map={tex.antena} transparent opacity={rayos} toneMapped={false} depthWrite={false} />
        </mesh>
      )}
      {frame >= T.link - 6 && frame < T.grabado + 12 && (
        <mesh position={linkPos.toArray()} scale={sp(frame, T.link - 6, fps, 13, 180) * (1 - va * 0.92)} renderOrder={10}>
          <planeGeometry args={[1.5, 0.3]} />
          <meshBasicMaterial map={carteles.link} transparent depthTest={false} toneMapped={false} />
        </mesh>
      )}
      {/* el dueño nunca sabe si le sirvió */}
      {gris > 0 &&
        [[-0.58, 0.76], [0.6, 0.7], [0.0, 0.92]].map(([x, y], k) => {
          const e = sp(frame, T.nunca + 4 + k * 5, fps, 10, 200);
          return (
            <mesh key={k} position={[x, y + Math.sin(frame * 0.12 + k) * 0.03, 0.3]} scale={e * 0.42 * gris} renderOrder={11}>
              <planeGeometry args={[1, 1]} />
              <meshBasicMaterial map={tex.pregunta} transparent depthTest={false} toneMapped={false} />
            </mesh>
          );
        })}
      {c && (
        <mesh position={[tiembla, 0.95, 0.2]} scale={sp(frame, T.otro, fps, 13, 180)} renderOrder={10}>
          <planeGeometry args={[1.62, 0.32]} />
          <meshBasicMaterial map={carteles[c]} transparent depthTest={false} toneMapped={false} />
        </mesh>
      )}
      {bueno > 0 && <Celu3D pos={[0.05, -1.6 + bueno * 1.25, 0.32]} rot={[0.15, 0, 0]} color="#1f3150" />}
      {bueno > 0.9 && <Ondas3D en={T.reprog + 2} color={CELESTE} pos={[0, -0.2, 0.3]} />}
      {malo > 0 && <Celu3D pos={[2.3 - malo * 1.5, -0.1, 0.36]} rot={[0, -0.3, 0.25]} color="#4a1d22" />}
      {malo > 0.9 && <Ondas3D en={T.cualquiera + 12} color={ROJO} pos={[0.75, 0, 0.3]} />}
    </group>
  );
};

const EscenaTarjeta: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  if (frame < T.tarjeta - 2 || frame >= T.mias + 2) return null;
  const apaga = entre(frame, T.nunca, T.nunca + 10) * (1 - entre(frame, T.otro - 8, T.otro));
  return (
    <AbsoluteFill>
      <ThreeCanvas width={width} height={height} camera={{fov: 40, position: [0, 0.3, 4.6]}}>
        <color attach="background" args={['#0b0f1a']} />
        <ambientLight intensity={0.7 - apaga * 0.3} />
        <directionalLight position={[2, 4, 5]} intensity={1.5 - apaga * 0.7} color="#fff4e6" />
        <directionalLight position={[-4, 1, 2]} intensity={0.6} color={CELESTE} />
        <TarjetaComun />
      </ThreeCanvas>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 45%, rgba(0,0,0,.55) 100%)'}} />
    </AbsoluteFill>
  );
};

// ---------- 3. La placa Coloz: chip, QR, contraseña y el sistema ----------
const dibujarChip = (g: CanvasRenderingContext2D) => {
  g.fillStyle = '#f4f2ec';
  g.beginPath();
  g.arc(256, 256, 252, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = '#c47a2c';
  g.lineWidth = 7;
  for (let k = 0; k < 7; k++) {
    g.beginPath();
    g.arc(256, 256, 220 - k * 15, 0, Math.PI * 2);
    g.stroke();
  }
  g.fillStyle = '#1b1b1f';
  g.fillRect(226, 226, 60, 60);
};
const dibujarNodo = (g: CanvasRenderingContext2D) => {
  g.fillStyle = '#0e0e0c';
  g.beginPath();
  g.roundRect(6, 6, 628, 288, 60);
  g.fill();
  g.strokeStyle = CELESTE;
  g.lineWidth = 8;
  g.stroke();
  g.fillStyle = '#DDA850';
  g.font = '900 120px "Inter Tight", Arial, sans-serif';
  g.textAlign = 'center';
  g.fillText('CZ', 320, 150);
  g.fillStyle = '#ffffff';
  g.font = '700 52px "Inter Tight", Arial, sans-serif';
  g.fillText('q.coloznfc.com', 320, 236);
};
const LADO = 2.3;
const QR_C = new THREE.Vector3(0.207 * LADO, -0.247 * LADO, 0.06);
const NODO = new THREE.Vector3(0, 1.95, 0.2);
const Linea: React.FC<{desde: THREE.Vector3; hasta: THREE.Vector3; u: number}> = ({desde, hasta, u}) => {
  const geo = useMemo(() => {
    const medio = desde.clone().lerp(hasta, 0.5).add(new THREE.Vector3(desde.x * 0.6, 0, 0.5));
    return new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(desde, medio, hasta), 60, 0.022, 8, false);
  }, [desde, hasta]);
  geo.setDrawRange(0, Math.floor(u * 60) * 8 * 6);
  return (
    <mesh geometry={geo} renderOrder={9}>
      <meshBasicMaterial color={CELESTE} toneMapped={false} depthTest={false} />
    </mesh>
  );
};
const PlacaColoz: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tex = useMemo(() => ({chip: textura(lienzo(512, 512, dibujarChip)), nodo: textura(lienzo(640, 300, dibujarNodo))}), []);
  const entra = sp(frame, T.coloz, fps, 14, 140);
  const rayos = entre(frame, T.coloz, T.coloz + 8);
  const qr = entre(frame, T.coloz + 2, T.coloz + 10);
  const candado = sp(frame, T.contrasena - 2, fps, 11, 200);
  const cierra = entre(frame, T.contrasena + 4, T.contrasena + 10);
  const lineas = entre(frame, T.pasan - 4, T.pasan + 14, suave);
  const nodo = sp(frame, T.pasan + 8, fps, 12, 170);
  const giro = Math.sin((frame - T.coloz) * 0.03) * 0.2;
  return (
    <group position={[0, 0.3, 0]} rotation={[-0.05, giro, 0]} scale={entra}>
      <Placa3D lado={LADO} textura={PLACAS.negro} opacidad={1 - rayos * 0.65} />
      <mesh position={[0, 0, -0.05]}>
        <circleGeometry args={[0.273 * LADO, 64]} />
        <meshBasicMaterial map={tex.chip} transparent opacity={rayos} toneMapped={false} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0, -0.04]}>
        <ringGeometry args={[0.273 * LADO, 0.273 * LADO + 0.05, 64]} />
        <meshBasicMaterial color={CELESTE} transparent opacity={rayos} toneMapped={false} />
      </mesh>
      <mesh position={QR_C.toArray()} renderOrder={8}>
        <ringGeometry args={[0.36, 0.4, 4, 1, Math.PI / 4]} />
        <meshBasicMaterial color={CELESTE} transparent opacity={qr} toneMapped={false} depthTest={false} />
      </mesh>
      {candado > 0.01 && (
        <group position={[0, 0.05, 0.3]} scale={candado * 1.6}>
          <mesh position={[0, -0.12, 0]}>
            <boxGeometry args={[0.5, 0.4, 0.12]} />
            <meshStandardMaterial color={CELESTE} emissive={CELESTE} emissiveIntensity={0.5} roughness={0.35} metalness={0.2} />
          </mesh>
          <mesh position={[0, 0.08 + (1 - cierra) * 0.12, 0]}>
            <torusGeometry args={[0.16, 0.045, 12, 32, Math.PI]} />
            <meshStandardMaterial color="#d7e3fb" roughness={0.3} metalness={0.6} />
          </mesh>
          <mesh position={[0, -0.13, 0.065]}>
            <circleGeometry args={[0.05, 20]} />
            <meshBasicMaterial color="#0b1a33" />
          </mesh>
        </group>
      )}
      {lineas > 0 && (
        <>
          <Linea desde={new THREE.Vector3(0, 0, 0.05)} hasta={NODO} u={lineas} />
          <Linea desde={QR_C} hasta={NODO} u={lineas} />
          <mesh position={NODO.toArray()} scale={nodo * 1.1} renderOrder={11}>
            <planeGeometry args={[1.5, 0.7]} />
            <meshBasicMaterial map={tex.nodo} transparent depthTest={false} toneMapped={false} />
          </mesh>
        </>
      )}
    </group>
  );
};
const EscenaColoz: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  if (frame < T.coloz - 2 || frame >= T.panel + 2) return null;
  return (
    <AbsoluteFill>
      <ThreeCanvas width={width} height={height} camera={{fov: 34, position: [0, 0.6, 9.2]}}>
        <color attach="background" args={['#0b0f1a']} />
        <ambientLight intensity={0.8} />
        <directionalLight position={[2, 3, 4]} intensity={1.6} />
        <directionalLight position={[-3, 1, 2]} intensity={0.7} color="#cfe0ff" />
        <PlacaColoz />
      </ThreeCanvas>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 50% 32% at 50% 48%, ${CELESTE}22, transparent 70%)`}} />
    </AbsoluteFill>
  );
};

// ---------- El video ----------
const CLAVES = [
  'revender', 'tarjetas', 'NFC', 'mirá', 'esto', 'tarjeta', 'link', 'grabado', 'nunca', 'sirvió', 'otro', 'lado', 'reprogramarla',
  'cualquiera', 'cambiar', 'mías', 'chip', 'QR', 'contraseña', 'sistema', 'panel', 'dos', 'segundos', 'placa', 'mide', 'reseñas',
  'bodegón', '87', 'mes', 'número', 'fácil', '20.000', 'margen',
];
const PALABRAS = V.subtitulos([7]);

const SONIDOS: [number, string, number][] = [
  [T.vs, 'whoosh', 0.15],
  [T.vs + 12, 'punch', 0.1],
  [T.tarjeta, 'whoosh', 0.14],
  [T.grabado + 8, 'tic', 0.13],
  [T.nunca + 4, 'tun', 0.09],
  [T.reprog + 2, 'tic', 0.12],
  [T.cualquiera + 12, 'tic', 0.12],
  [T.cambiar + 1, 'record-scratch', 0.08],
  [T.mias, 'whoosh', 0.15],
  [T.contrasena + 4, 'switch', 0.13],
  [T.pasan + 8, 'ding', 0.1],
  [T.panel, 'whoosh', 0.14],
  [T.segundos + 6, 'ding', 0.11],
  [T.mide, 'whoosh', 0.13],
  [T.bodegon, 'whoosh', 0.14],
  [T.ochenta + 2, 'ding', 0.11],
  [T.mapa, 'whoosh', 0.13],
  [T.pesos, 'cha-ching', 0.13],
  [T.cierre, 'whoosh', 0.18],
  [V.dice(7, 'revendo') - 3, 'tic', 0.12],
];

const VeloReal: React.FC = () => {
  const frame = useCurrentFrame();
  const real = frame < T.vs || (frame >= T.mias && frame < T.coloz) || (frame >= T.panel && frame < T.mide) || (frame >= T.bodegon && frame < T.ficha) || (frame >= T.mapa && frame < T.cierre);
  return real ? <Velo /> : null;
};

export const R3Reel: React.FC = () => {
  cargarFuente();
  return (
    <AbsoluteFill style={{backgroundColor: '#0b0f1a'}}>
      {/* las tomas reales */}
      <Toma src="rev/r4-mesa.mp4" desde={0} hasta={T.vs + 2} inicio={0.3} />
      <VS />
      <EscenaTarjeta />
      <Toma src="rev/r3-placa.mp4" desde={T.mias} hasta={T.coloz} inicio={0.3} />
      <EscenaColoz />
      <Toma src="rev/r3-panel.mp4" desde={T.panel} hasta={T.rescan} />
      <Toma src="rev/r3-rescan.mp4" desde={T.rescan} hasta={T.mide} inicio={0.4} />
      <Telefono desde={T.mide} hasta={T.bodegon} color={CELESTE} fondo={0.88}>
        <MisLocales panel={T.mide + 2} cuantas={V.dice(4, 'cuántas')} cada={V.dice(4, 'local')} color={CELESTE} />
      </Telefono>
      <Foto src="crudos/11-barra.jpg" desde={T.bodegon} hasta={T.ficha + 2} />
      <FichaBodegon desde={T.ficha} ochenta={T.ochenta} mes={T.mes} hasta={T.mapa} />
      <Toma src="rev/maps.mp4" desde={T.mapa} hasta={T.margen} inicio={8.4} />
      <Toma src="rev/r3-fila.mp4" desde={T.margen} hasta={T.cierre + 12} />
      <VeloReal />
      <Crono desde={T.cambias - 2} listo={T.segundos + 6} hasta={T.rescan} top={260} />
      <GananciaVerde desde={T.hasta - 4} sube={[T.hasta, T.pesos]} hasta={T.cierre + 6} abajo="de margen por placa" />

      <Corte en={T.vs} />
      <Corte en={T.tarjeta} />
      <Corte en={T.mias} />
      <Corte en={T.panel} />
      <Corte en={T.bodegon} />
      <CierreComenta desde={T.cierre} comenta={V.dice(7, 'comentá')} clave={V.dice(7, 'revendo')} sigue={V.dice(7, 'paso')} textura={PLACAS.bn} />

      <Subtitulos
        palabras={PALABRAS}
        doradas={CLAVES}
        color={CELESTE}
        y={1420}
        alturas={[
          {desde: s(T.vs), hasta: s(T.tarjeta), y: 1560},
          {desde: s(T.tarjeta), hasta: s(T.mias), y: 1460},
          {desde: s(T.coloz), hasta: s(T.panel), y: 1600},
          {desde: s(T.mide), hasta: s(T.bodegon), y: SUBS_CELULAR},
          {desde: s(T.ficha), hasta: s(T.mapa), y: 1460},
        ]}
      />
      <Voz src="r3/juancarlos-reel/voz.wav" inicio={V.inicio} />
      <Sonidos lista={SONIDOS} />
    </AbsoluteFill>
  );
};
