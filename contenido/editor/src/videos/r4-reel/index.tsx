// HECHO POR hacer-reels.mjs: el R4 para reel ("Comentá ..." en lugar del botón). No editar a mano: se cambia
// src/videos/r4 y se vuelve a correr "node hacer-reels.mjs r4".
// R4 "Lo vi en TikTok", anuncio para revendedores (4/11/2026, rehecho con la estructura del R5, que Pedro tomó de
// referencia). La historia de Pedro y lo que gana el que revende. Voz de Juan Carlos en Eleven v4 (crudo-narrado.mjs r4
// juancarlos, TEMPO=1.1). Casi todo tomas reales:
//   el feed de videos que frena en las placas · el escritorio con la tanda (IMG_4252) · las fotos de 6 clientes y +50
//   el globo: traerlo salía carísimo · el diseño en la mesa de trabajo · el paquete de la imprenta (IMG_4217) · los
//   chips (42n-chips) · armando una placa (IMG_1045) · sale con las placas en la mano (IMG_4499) · la demo (42n-toque)
//   · la placa puesta en un mostrador (IMG_4279); el dorso con el chip (IMG_4280) en "fabricarlas" · el toque y la reseña (IMG_6694) · la ciudad con las zonas de los
//   revendedores · las placas en fila con "hasta $20.000 de margen" · la lista que se tilda (fabrico, programo, pruebo)
//   · la caja · el celu en 2 segundos · la guía · cierre con coloznfc.com/revender
// Render: npx remotion render r4 out/r4.mp4 --gl=angle
import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {AbsoluteFill, Easing, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {cargarFuente} from '../../coloz/marca';
import {Subtitulos} from '../../coloz/Subtitulos';
import {SUBS_CELULAR, Telefono} from '../r2/celular';
import {Ciudad, Pin} from '../r2';
import {PantallaFeed} from '../rev/pantallas';
import {CeluActivar, CierreComenta, Crono, DisenoMesa, GananciaVerde, GuiaHojas, Tareas} from '../rev/kit';
import {armarVoz, CELESTE, Corte, entre, letra, PLACAS, ROJO, s, Sonidos, sp, Toma, Velo, Voz, type Datos} from '../rev/comun';
import datos from '../../../public/r4/juancarlos-reel/datos.json';

const V = armarVoz(datos as Datos, 6);
export const DURACION_R4_REEL = V.duracion / 30;

const T = {
  like: V.dice(0, 'TikTok'),
  mesa: V.dice(0, 'lo') - 2,
  fotos: V.dice(0, 'y') - 2,
  cincuenta: V.dice(0, '50'),
  globo: V.nota(1) - 3,
  carisimo: V.dice(1, 'carísimo'),
  diseno: V.dice(1, 'así') - 2,
  imprenta: V.dice(1, 'busqué') - 2,
  chips: V.dice(1, 'conseguí') - 2,
  armo: V.dice(1, 'y') - 2,
  ofrecer: V.nota(2) - 3,
  demo: V.dice(2, 'y') - 2,
  compraban: V.dice(2, 'me') - 2,
  toque: V.nota(3) - 3,
  zonas: V.nota(4) - 3,
  gente: V.dice(4, 'gente'),
  revende: V.dice(4, 'revende'),
  buscando: V.dice(4, 'ciudad'),
  caja: V.dice(4, 'y') - 2, // acá termina la ciudad y entran las placas en fila con la ganancia
  hasta: V.dice(4, 'hasta'),
  pesos: V.dice(4, 'pesos'),
  encargo: V.nota(5) - 3,
  tick: [V.dice(5, 'fabricarlas'), V.dice(5, 'programarlas'), V.dice(5, 'probarlas')],
  prog: V.dice(5, 'programarlas') - 2,
  prueba: V.dice(5, 'y') - 2,
  listas: V.nota(6) - 3,
  celu: V.dice(6, 'las') - 4,
  guia: V.dice(6, 'y') - 2,
  cierre: V.nota(7) - 4,
};

// ---------- 2. El globo: traerlas salía carísimo ----------
const lienzoTexto = (texto: string, fondo: string, tinta: string, ancho = 512, alto = 180, tam = 96) => {
  const c = document.createElement('canvas');
  c.width = ancho;
  c.height = alto;
  const g = c.getContext('2d')!;
  g.fillStyle = fondo;
  g.beginPath();
  g.roundRect(6, 6, ancho - 12, alto - 12, 40);
  g.fill();
  g.fillStyle = tinta;
  g.font = `900 ${tam}px "Inter Tight", Arial, sans-serif`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(texto, ancho / 2, alto / 2 + 6);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

const PUNTOS = (() => {
  const out: THREE.Vector3[] = [];
  const n = 1400;
  for (let k = 0; k < n; k++) {
    const y = 1 - (k / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const a = k * 2.399963;
    out.push(new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r));
  }
  return out;
})();
const DESDE_GLOBO = new THREE.Vector3(-0.62, 0.62, 0.48).normalize();
const HASTA_GLOBO = new THREE.Vector3(0.38, -0.6, 0.7).normalize();
const arco = (u: number) => {
  const p = DESDE_GLOBO.clone().lerp(HASTA_GLOBO, u).normalize();
  return p.multiplyScalar(2.2 * (1 + 0.42 * Math.sin(Math.PI * u)));
};

const Globo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const m = new THREE.Object3D();
    PUNTOS.forEach((p, k) => {
      m.position.copy(p).multiplyScalar(2.21);
      m.updateMatrix();
      ref.current!.setMatrixAt(k, m.matrix);
    });
    ref.current!.instanceMatrix.needsUpdate = true;
  }, []);
  const u = entre(frame, T.globo + 4, T.carisimo + 4, Easing.inOut(Easing.cubic));
  const curva = useMemo(() => new THREE.CatmullRomCurve3(Array.from({length: 40}, (_, k) => arco(k / 39))), []);
  const tubo = useMemo(() => new THREE.TubeGeometry(curva, 120, 0.025, 8, false), [curva]);
  tubo.setDrawRange(0, Math.floor(u * 120) * 8 * 6);
  const caja = arco(u);
  const precio = useMemo(() => [lienzoTexto('$$$', CELESTE, '#0b1a33'), lienzoTexto('$$$$$', ROJO, '#ffffff')], []);
  const caro = frame >= T.carisimo;
  const crece = sp(frame, T.globo + 10, fps, 12, 160) * (1 + entre(frame, T.globo + 10, T.carisimo) * 0.5 + (caro ? 0.35 : 0));
  const tiembla = caro && frame < T.carisimo + 12 ? Math.sin((frame - T.carisimo) * 2.2) * 0.08 : 0;
  return (
    <group rotation={[0.15, frame * 0.004, 0]}>
      <mesh>
        <sphereGeometry args={[2.18, 64, 64]} />
        <meshStandardMaterial color="#0f1a33" roughness={0.9} />
      </mesh>
      <instancedMesh ref={ref} args={[undefined, undefined, PUNTOS.length]}>
        <sphereGeometry args={[0.018, 6, 6]} />
        <meshBasicMaterial color="#5f7fb8" toneMapped={false} />
      </instancedMesh>
      <mesh geometry={tubo}>
        <meshBasicMaterial color={CELESTE} toneMapped={false} />
      </mesh>
      {/* la Argentina: el punto de llegada */}
      <group position={HASTA_GLOBO.clone().multiplyScalar(2.2).toArray()} scale={0.32}>
        <Pin escala={1} />
      </group>
      <group position={caja.toArray()}>
        <mesh rotation={[frame * 0.05, frame * 0.07, 0]}>
          <boxGeometry args={[0.5, 0.36, 0.4]} />
          <meshStandardMaterial color="#c99a60" roughness={0.9} />
        </mesh>
        <mesh position={[tiembla + 0.2, 0.75, 0.3]} scale={crece * 0.75} renderOrder={10}>
          <planeGeometry args={[1.6, 0.56]} />
          <meshBasicMaterial map={precio[caro ? 1 : 0]} transparent depthTest={false} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
};

const EscenaGlobo: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  if (frame < T.globo - 2 || frame >= T.diseno + 2) return null;
  return (
    <AbsoluteFill>
      <ThreeCanvas width={width} height={height} camera={{fov: 40, position: [0, 0.4, 14]}}>
        <color attach="background" args={['#070a12']} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[-4, 3, 5]} intensity={1.4} color="#cfe0ff" />
        <Globo />
      </ThreeCanvas>
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 50%, ${CELESTE}22, transparent 55%)`}} />
    </AbsoluteFill>
  );
};


// ---------- 6. Las fotos de los clientes y +50 ----------
const CLIENTES = ['american-cotton', 'la-casa-del-pueblo', 'rikos', 'farmacia-de-almeida', 'farmacia-artiga', 'dulce-natural'];
const Fotos: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < T.fotos || frame >= T.globo + 2) return null;
  const n = Math.round(50 * entre(frame, T.fotos + 2, T.cincuenta + 6, Easing.out(Easing.quad)));
  const golpe = sp(frame, T.cincuenta + 6, fps, 9, 260);
  const pos = [
    [80, 620], [400, 580], [720, 620],
    [80, 1060], [400, 1020], [720, 1060],
  ];
  return (
    <AbsoluteFill style={{backgroundColor: '#0b0f1a'}}>
      {CLIENTES.map((c, k) => {
        const e = sp(frame, T.fotos + k * 3, fps, 13, 150);
        return (
          <Img
            key={c}
            src={staticFile(`rev/clientes/${c}.webp`)}
            style={{
              position: 'absolute', left: pos[k][0], top: pos[k][1], width: 280, height: 400, objectFit: 'cover', borderRadius: 22,
              boxShadow: '0 20px 50px rgba(0,0,0,.6)', opacity: Math.min(1, e), scale: 0.6 + e * 0.4, rotate: `${(k % 3 - 1) * 3 * (1 - e) + (k % 2 ? 1.5 : -1.5)}deg`,
            }}
          />
        );
      })}
      <AbsoluteFill style={{background: 'linear-gradient(rgba(11,15,26,.95) 0%, rgba(11,15,26,.7) 26%, rgba(11,15,26,0) 34%)'}} />
      <div style={{position: 'absolute', top: 250, left: 0, right: 0, textAlign: 'center'}}>
        <div style={{...letra(250, true), lineHeight: 1, scale: 0.9 + golpe * 0.1}}>+{n}</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 7. La ciudad: las zonas de los revendedores ----------
const ZONAS = [
  {x: -6, z: 12, en: () => T.gente, mia: true},
  {x: 7, z: -16, en: () => T.revende, mia: true},
  {x: -9, z: -6, en: () => T.buscando, mia: false},
  {x: 9, z: 30, en: () => T.buscando + 4, mia: false},
  {x: 9, z: 4, en: () => T.buscando + 8, mia: false},
  {x: -7, z: -34, en: () => T.buscando + 12, mia: false},
];
const CamaraZonas: React.FC = () => {
  const frame = useCurrentFrame();
  const camera = useThree((st) => st.camera) as THREE.PerspectiveCamera;
  const a = 0.08 + (frame - T.zonas) * 0.002;
  camera.position.set(Math.sin(a) * 58, 74, Math.cos(a) * 58);
  camera.lookAt(0, 0, -2);
  return null;
};
const PinGris: React.FC<{escala: number}> = ({escala}) => (
  <group scale={escala}>
    <mesh position={[0, 0.62, 0]}>
      <sphereGeometry args={[0.42, 24, 24]} />
      <meshBasicMaterial color="#c9cfdb" transparent opacity={0.75} />
    </mesh>
    <mesh position={[0, 0.2, 0]} rotation={[Math.PI, 0, 0]}>
      <coneGeometry args={[0.3, 0.62, 24]} />
      <meshBasicMaterial color="#c9cfdb" transparent opacity={0.75} />
    </mesh>
  </group>
);
const Zonas: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <>
      {ZONAS.map((z, k) => {
        const en = z.en();
        if (frame < en) return null;
        const e = sp(frame, en, fps, 12, 140);
        const late = 1 + Math.sin((frame - en) * 0.15) * 0.04;
        const color = z.mia ? CELESTE : '#c9cfdb';
        return (
          <group key={k} position={[z.x, 0.3, z.z]}>
            <mesh rotation={[-Math.PI / 2, 0, 0]} scale={e * late} renderOrder={5}>
              <circleGeometry args={[7.5, 64]} />
              <meshBasicMaterial color={color} transparent opacity={z.mia ? 0.3 : 0.12} toneMapped={false} depthWrite={false} depthTest={false} />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]} scale={e * late} renderOrder={5}>
              <ringGeometry args={[6.9, 7.5, 64]} />
              <meshBasicMaterial color={color} transparent opacity={z.mia ? 1 : 0.7} toneMapped={false} depthWrite={false} depthTest={false} />
            </mesh>
            <group position={[0, 14, 0]}>{z.mia ? <Pin escala={6 * e} /> : <PinGris escala={4.5 * e} />}</group>
          </group>
        );
      })}
    </>
  );
};
const EscenaZonas: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  if (frame < T.zonas - 2 || frame >= T.caja + 2) return null;
  return (
    <AbsoluteFill>
      <ThreeCanvas width={width} height={height} camera={{fov: 42, near: 0.5, far: 500}}>
        <color attach="background" args={['#0b0f1a']} />
        <fog attach="fog" args={['#0d1322', 110, 220]} />
        <hemisphereLight args={['#6273a6', '#1a1410', 0.8]} />
        <directionalLight position={[-30, 38, 26]} color="#ffb27a" intensity={1.3} />
        <CamaraZonas />
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[400, 400]} />
          <meshStandardMaterial color="#12141b" roughness={1} />
        </mesh>
        <Ciudad />
        <Zonas />
      </ThreeCanvas>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 50%, rgba(0,0,0,.55) 100%)'}} />
    </AbsoluteFill>
  );
};


// ---------- El video ----------
const CLAVES = [
  'TikTok', 'yo', '50', 'carísimo', 'diseñé', 'placa', 'imprenta', 'chips', 'escritorio', 'locales', 'zona', 'funciona', 'compraban',
  'celu', 'segundo', 'reseña', 'Google', 'revende', 'ciudad', '20.000', 'margen', 'fabricarlas', 'programarlas', 'probarlas', 'listas',
  'panel', 'dos', 'segundos', 'guía', 'vender',
];
const PALABRAS = V.subtitulos([7]);

const SONIDOS: [number, string, number][] = [
  [4, 'whoosh', 0.14],
  [T.like, 'tic', 0.12],
  [T.mesa, 'whoosh', 0.14],
  [T.cincuenta + 6, 'cha-ching', 0.12],
  [T.globo, 'woosh-grave', 0.15],
  [T.carisimo, 'record-scratch', 0.08],
  [T.diseno, 'whoosh', 0.14],
  [T.imprenta, 'whoosh', 0.12],
  [T.ofrecer, 'whoosh', 0.14],
  [T.toque + 30, 'ding', 0.1],
  [T.zonas, 'woosh-grave', 0.15],
  [T.gente, 'ding', 0.1],
  [T.revende, 'ding', 0.1],
  [T.pesos, 'cha-ching', 0.13],
  ...T.tick.map((f): [number, string, number] => [f, 'tic', 0.14]),
  [T.listas, 'whoosh', 0.14],
  [T.celu + 22, 'mouse-click', 0.14],
  [T.celu + 34, 'mouse-click', 0.14],
  [T.celu + 40, 'ding', 0.12],
  [T.guia, 'page-turn', 0.14],
  [T.cierre, 'whoosh', 0.18],
  [V.dice(7, 'revendo') - 3, 'tic', 0.12],
];

const VeloReal: React.FC = () => {
  const frame = useCurrentFrame();
  const real = (frame >= T.mesa && frame < T.fotos) || (frame >= T.imprenta && frame < T.zonas) || (frame >= T.caja && frame < T.celu);
  return real ? <Velo /> : null;
};

export const R4Reel: React.FC = () => {
  cargarFuente();
  return (
    <AbsoluteFill style={{backgroundColor: '#0b0f1a'}}>
      {/* el feed: frena en las placas */}
      <Telefono desde={-16} hasta={T.mesa} color={CELESTE} fondo={0} papel="#000" blanca>
        <PantallaFeed desde={0} frena={4} like={T.like} inicio={2} />
      </Telefono>
      <Toma src="rev/r4-mesa.mp4" desde={T.mesa} hasta={T.fotos} inicio={2.4} />
      <Fotos />
      <EscenaGlobo />
      <DisenoMesa desde={T.diseno} hasta={T.imprenta} extras />
      <Toma src="rev/r4-imprenta.mp4" desde={T.imprenta} hasta={T.chips} inicio={3.0} />
      <Toma src="crudos/42n-chips.mp4" desde={T.chips} hasta={T.armo} inicio={1} />
      <Toma src="rev/r4-armo.mp4" desde={T.armo} hasta={T.ofrecer} inicio={0.2} />
      <Toma src="rev/r4-bolsillo.mp4" desde={T.ofrecer} hasta={T.demo} inicio={1.6} />
      <Toma src="crudos/42n-toque.mp4" desde={T.demo} hasta={T.compraban} inicio={0.2} />
      <Toma src="rev/r5-local.mp4" desde={T.compraban} hasta={T.toque} inicio={0.5} />
      <Toma src="rev/r4-toque.mp4" desde={T.toque} hasta={T.zonas} inicio={0.3} />
      <EscenaZonas />
      <Toma src="rev/r4-fila.mp4" desde={T.caja} hasta={T.encargo} />
      <Toma src="rev/r4-instala.mp4" desde={T.encargo} hasta={T.prog} inicio={0.8} />
      <Toma src="rev/r4-programa.mp4" desde={T.prog} hasta={T.prueba} inicio={2.5} />
      <Toma src="rev/r1-prueba2.mp4" desde={T.prueba} hasta={T.listas} />
      <Toma src="rev/r4-tarjeta.mp4" desde={T.listas} hasta={T.celu + 8} inicio={0.3} />
      <VeloReal />
      <GananciaVerde desde={T.hasta - 4} sube={[T.hasta, T.pesos]} hasta={T.encargo} abajo="de margen por placa" />
      <Tareas items={['Fabrico', 'Programo', 'Pruebo']} ticks={T.tick} desde={T.encargo} hasta={T.listas} />
      <CeluActivar desde={T.celu} hasta={T.guia} />
      <Crono desde={T.celu + 2} listo={T.celu + 40} hasta={T.guia + 2} />
      <GuiaHojas desde={T.guia} hasta={T.cierre + 8} />

      <Corte en={T.mesa} />
      <Corte en={T.globo} />
      <Corte en={T.ofrecer} />
      <Corte en={T.zonas} />
      <Corte en={T.listas} />
      <CierreComenta desde={T.cierre} comenta={V.dice(7, 'comentá')} clave={V.dice(7, 'revendo')} sigue={V.dice(7, 'paso')} textura={PLACAS.negro} />

      <Subtitulos
        palabras={PALABRAS}
        doradas={CLAVES}
        color={CELESTE}
        y={1420}
        alturas={[
          {desde: s(0), hasta: s(T.mesa), y: SUBS_CELULAR},
          {desde: s(T.fotos), hasta: s(T.globo), y: 1600},
          {desde: s(T.diseno), hasta: s(T.imprenta), y: 1640},
          {desde: s(T.celu), hasta: s(T.guia), y: SUBS_CELULAR},
          {desde: s(T.guia), hasta: s(T.cierre), y: 1560},
        ]}
      />
      <Voz src="r4/juancarlos-reel/voz.wav" inicio={V.inicio} />
      <Sonidos lista={SONIDOS} />
    </AbsoluteFill>
  );
};
