// SA3 "Si tuviera que empezar un negocio de cero, vendería esto" (13/11/2026): la serie "Si abriera un…" para la GUÍA,
// en 2 x 1 (reel "Comentá GUÍA" y anuncio "Tocá el botón de acá abajo"). Le habla al que quiere ganar plata, no al dueño.
// Usa los dos locales ya hechos (el bistró de SA1 y la barbería de SA2), tomas reales y el cierre de los GH.
//   la tarjeta sola · el escritorio · vuela a cámara · ¿por qué? · la cuadra con dos locales · el restaurante · la
//   barbería · los que miran las reseñas · el cliente apoya el celu · la reseña (toma real) · la gente que llega ·
//   USD 7 → USD 25 a 30 · la plata y +700 · la ciudad donde casi nadie la vende · la guía web · 27, 10 QR y 200
// Voz: MODELO=eleven_v4 TEMPO=1.2 PAUSA=0.38 node crudo-narrado.mjs sa3/reel colo
//      node empalmar.mjs public/sa3/anuncio/colo public/sa3/reel/colo:0-7 public/gh/fin-anuncio/colo:1-1
// Render: npx remotion render src/index-sa.ts sa3-reel "../Videos/Por subir/Instagram/Si tuviera que empezar de cero (reel de prueba).mp4" --gl=angle
import React, {useEffect, useMemo, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, Easing, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {COLOR, FUENTE, cargarFuente} from '../../coloz/marca';
import {Subtitulos} from '../../coloz/Subtitulos';
import {armarVoz, s, Sonidos, Toma, Voz, type Datos} from '../rev/comun';
import {EscenaCiudad, PuntosNegocios} from '../ganuncios/escenas';
import {GuiaWeb} from '../ganuncios/guiaweb';
import {CierreGuia, Cuenta, type Version} from '../gh/escenas';
import {Confeti} from '../dosresto/capas';
import {LOOKS, Persona, type Look, type Pose, type V3} from '../sa1/gente';
import {Brillo, Calle, MESAS, MesaPuesta, Salon, Tarjeta, centroMesa} from '../sa1/mundo';
import {Anillos, Estrellas, FichaResenas, Globo, Marcador, Pin, Titulo, Velo, sp, tramo} from '../sa1/capas';
import {BARBEROS, Barberia, ESTACIONES, Estacion, LOOKS_B, TEMA_BARBERIA, prepararB, sillaDe, tarjetaDe} from '../sa2/mundo';
import datosReel from '../../../public/sa3/reel/colo/datos.json';
import datosAnuncio from '../../../public/sa3/anuncio/colo/datos.json';

type Cam = {p: V3; t: V3; fov: number; roll?: number};
type Mundo = 'resto' | 'barber' | 'calleR' | 'calleB' | 'fin';
type Plano = {id: string; desde: number; hasta: number; mundo?: Mundo; cam?: (u: number, f: number) => Cam};
const mix = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sale = Easing.out(Easing.cubic);
const CB = tarjetaDe(0); // la tarjeta del primer espejo de la barbería
const S0 = sillaDe(0);
const VEREDA = 0.08;
const GENTE = 1.12;
const BUENAS = ['¡Quedó increíble!', 'Vuelvo seguro', 'El mejor corte'];

const crear = (datos: Datos, version: Version) => {
  const V = armarVoz(datos, 6);
  const T = {
    negocio: V.dice(0, 'un') - 2,
    cero: V.dice(0, 'cero'),
    venderia: V.dice(0, 'vendería') - 2,
    esto: V.dice(0, 'esto'),
    porque0: V.nota(1) - 2,
    porque: V.dice(1, 'Porque') - 2,
    el: V.dice(1, 'El') - 2,
    la: V.dice(1, 'la', 1) - 2, // "la barbería" (el primero es "la necesita")
    y: V.dice(1, 'y') - 2,
    resenas: V.dice(1, 'reseñas'),
    cliente: V.nota(2) - 2,
    apoya: V.dice(2, 'apoya'),
    deja: V.dice(2, 'y') - 2,
    por: V.dice(2, 'Por') - 2,
    hacer: V.nota(3) - 2,
    siete: V.dice(3, '7'),
    y3: V.dice(3, 'y') - 2,
    veinticinco: V.dice(3, '25'),
    yo: V.nota(4) - 2,
    argentina: V.dice(4, 'Argentina') - 2,
    setecientos: V.dice(4, '700'),
    y4: V.dice(4, 'Y') - 2,
    nadie: V.dice(4, 'nadie'),
    guia: V.nota(5) - 2,
    cierre: V.nota(6) - 2,
  };
  const toca = V.dice(8, version === 'reel' ? 'Comentá' : 'Tocá');
  const tap = T.cliente + Math.round((T.deja - T.cliente) * 0.45); // el celu llega a la tarjeta

  const PLANOS: Plano[] = [
    {id: 'A0', desde: 0, hasta: T.negocio, mundo: 'fin', cam: (u) => ({p: mix([0, 0, 0.66], [0, 0, 0.6], sale(u)), t: [0, 0.028, 0], fov: 30})},
    {id: 'A1', desde: T.negocio, hasta: T.venderia},
    {id: 'B', desde: T.venderia, hasta: T.porque0, mundo: 'barber', cam: (u) => ({p: mix([0.37, 1.4, 4.1], [0.37, 1.4, 4.0], u), t: [-1.08, 1.2, 1.7], fov: 34})},
    {id: 'D', desde: T.porque0, hasta: T.porque, mundo: 'resto', cam: (u) => ({p: mix([0, 5.5, 6.9], [0, 5.3, 6.6], u), t: [0, 0.35, -2.75], fov: 40 - sale(Math.min(1, u * 2.5)) * 5})},
    {id: 'E', desde: T.porque, hasta: T.el, mundo: 'calleR', cam: (u) => ({p: mix([-3.4, 1.7, 10.6], [-2.8, 1.65, 9.8], sale(u)), t: [1.25, 1.75, 0.3], fov: 44})},
    {id: 'F', desde: T.el, hasta: T.la, mundo: 'resto', cam: (u) => ({p: mix([0, 5.2, 6.5], [0, 5.0, 6.2], u), t: [0, 0.35, -2.75], fov: 40})},
    {id: 'G', desde: T.la, hasta: T.y, mundo: 'barber', cam: (u) => ({p: mix([0, 3.7, 7.5], [0, 3.5, 7.2], u), t: [0, 1.0, -2.4], fov: 54})},
    {id: 'H', desde: T.y, hasta: T.cliente, mundo: 'calleB', cam: (u) => ({p: mix([0.5, 1.35, 5.0], [0.4, 1.35, 4.8], u), t: [-0.5, 1.5, 1.45], fov: 31})},
    {id: 'I', desde: T.cliente, hasta: T.deja, mundo: 'barber', cam: (u) => ({p: mix([0.22, 1.4, 5.0], [0.17, 1.38, 4.85], u), t: [-1.38, 1.15, 2.2], fov: 32})},
    {id: 'J', desde: T.deja, hasta: T.por},
    {id: 'K', desde: T.por, hasta: T.hacer, mundo: 'calleR', cam: (u) => ({p: mix([0.4, 1.6, 11.4], [0.2, 1.55, 10.6], u), t: [0, 1.2, 0], fov: 36})},
    {id: 'L', desde: T.hacer, hasta: T.y3, mundo: 'fin', cam: (u) => ({p: mix([0.16, -0.04, 0.78], [0.1, -0.04, 0.72], sale(u)), t: [0, -0.075, 0], fov: 30})},
    {id: 'M', desde: T.y3, hasta: T.yo, mundo: 'fin', cam: (u) => ({p: mix([-0.14, -0.04, 0.76], [-0.08, -0.04, 0.68], sale(u)), t: [0, -0.075, 0], fov: 30})},
    {id: 'N', desde: T.yo, hasta: T.y4},
    {id: 'O', desde: T.y4, hasta: T.guia},
    {id: 'P', desde: T.guia, hasta: 99999},
  ];
  const plano = (f: number) => PLANOS.find((p) => f >= p.desde && f < p.hasta) ?? PLANOS[PLANOS.length - 1];
  const camara = (f: number): Cam | null => {
    const p = plano(f);
    return p.cam ? p.cam((f - p.desde) / Math.max(1, p.hasta - p.desde), f) : null;
  };
  const lente = new THREE.PerspectiveCamera(30, 1080 / 1920, 0.05, 200);
  const proy = (f: number, p: V3): [number, number] => {
    const c = camara(f);
    if (!c) return [-999, -999];
    lente.position.set(...c.p);
    lente.fov = c.fov;
    lente.updateProjectionMatrix();
    lente.lookAt(...c.t);
    lente.updateMatrixWorld();
    const v = new THREE.Vector3(...p).project(lente);
    return [(v.x * 0.5 + 0.5) * 1080, (1 - (v.y * 0.5 + 0.5)) * 1920];
  };

  // ---------- la gente de la calle ----------
  type Actor = {look: Look; pos: V3; giro: number; pose: Pose};
  const camina = (de: [number, number], a: [number, number], u: number, f: number, ritmo = 0.45): {pos: V3; giro: number; paso?: number} => {
    const v = Math.min(1, Math.max(0, u));
    return {pos: [de[0] + (a[0] - de[0]) * v, VEREDA, de[1] + (a[1] - de[1]) * v], giro: Math.atan2(a[0] - de[0], a[1] - de[1]), paso: v > 0 && v < 1 ? f * ritmo : undefined};
  };
  const LLEGAN: {look: Look; de: [number, number]; a: [number, number]; sale: number}[] = [
    {look: LOOKS[4], de: [-1.6, 1.4], a: [-0.1, 0.5], sale: 0},
    {look: LOOKS[5], de: [1.5, 1.5], a: [0.4, 0.8], sale: 0.02},
    {look: LOOKS[7], de: [-2.8, 1.2], a: [-0.75, 1.0], sale: 0.05},
    {look: LOOKS[8], de: [2.9, 1.5], a: [1.0, 1.1], sale: 0.1},
    {look: LOOKS[10], de: [-3.1, 1.9], a: [-1.3, 1.5], sale: 0.14},
    {look: LOOKS[12], de: [3.2, 1.1], a: [1.6, 1.4], sale: 0.2},
  ];
  const calle = (f: number): Actor[] => {
    const p = plano(f);
    const u = (f - p.desde) / (p.hasta - p.desde);
    if (p.id === 'E') {
      // la cuadra: gente que pasa por delante de los dos locales
      const a = camina([-2.0, 1.3], [1.2, 1.3], u * 0.9, f);
      const b = camina([4.6, 1.7], [2.6, 1.7], u * 0.9, f);
      const c2 = camina([1.4, 0.7], [3.0, 0.9], u * 0.8, f);
      return [
        {look: LOOKS[9], pos: a.pos, giro: a.giro, pose: {paso: a.paso}},
        {look: LOOKS[3], pos: b.pos, giro: b.giro, pose: {paso: b.paso, celu: 'D', pantalla: '#DCE8FF', brazoD: [1.2, -0.1], cabeza: [0.25, 0]}},
        {look: LOOKS[6], pos: c2.pos, giro: c2.giro, pose: {paso: c2.paso}},
      ];
    }
    if (p.id === 'H') {
      // los dos amigos miran las reseñas de la barbería y festejan
      return [
        {look: LOOKS_B[4], pos: [-0.78, VEREDA, 1.5], giro: 0.75, pose: {celu: 'D', pantalla: '#DCE8FF', brazoD: [1.25, -0.1], cabeza: [0.32, 0], feliz: 1, salto: f >= T.resenas ? Math.abs(Math.sin(f * 0.45)) * 0.03 : 0}},
        {look: LOOKS_B[5], pos: [-0.28, VEREDA, 1.55], giro: -0.65, pose: {cabeza: [0.3, 0.35], feliz: 1, brazoD: f >= T.resenas ? [2.6, 0.3] : undefined}},
      ];
    }
    if (p.id === 'K') {
      return LLEGAN.map((g, k) => {
        const v = tramo(0.45 + u * 0.75, g.sale, g.sale + 0.42);
        const a = camina(g.de, g.a, v, f, 0.5);
        const llego = v >= 1;
        return {look: g.look, pos: a.pos, giro: llego ? Math.atan2(-g.a[0], -g.a[1]) : a.giro, pose: llego ? {celu: k % 2 ? 'D' : undefined, brazoD: k % 2 ? [1.2, -0.1] : undefined, feliz: 0.7} : {paso: a.paso, celu: 'D', pantalla: '#DCE8FF', brazoD: [1.2, -0.1], cabeza: [0.25, 0], feliz: 0.6}};
      });
    }
    return [];
  };

  // ---------- la escena 3D ----------
  const Camara: React.FC<{c: Cam}> = ({c}) => {
    const camera = useThree((st) => st.camera) as THREE.PerspectiveCamera;
    camera.position.set(...c.p);
    camera.fov = c.fov;
    camera.near = 0.05;
    camera.far = 120;
    camera.updateProjectionMatrix();
    camera.lookAt(...c.t);
    if (c.roll) camera.rotateZ(c.roll);
    camera.updateMatrixWorld();
    return null;
  };
  const FONDO: {[k in Mundo]: [string, number]} = {resto: ['#150e09', 0.045], barber: ['#0d1117', 0.028], calleR: ['#0A0F22', 0.008], calleB: ['#0A0F22', 0.008], fin: ['#0E0E0C', 0]};
  const Ambiente: React.FC<{mundo: Mundo}> = ({mundo}) => {
    const scene = useThree((st) => st.scene);
    const gl = useThree((st) => st.gl);
    useMemo(() => {
      const pm = new THREE.PMREMGenerator(gl);
      scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environmentIntensity = 0.22;
      gl.toneMappingExposure = 1.12;
    }, [gl, scene]);
    const [c, d] = FONDO[mundo];
    scene.background = new THREE.Color(c);
    scene.fog = d ? new THREE.FogExp2(c, d) : null;
    return null;
  };

  const Mundo3D: React.FC = () => {
    const frame = useCurrentFrame();
    const p = plano(frame);
    const c = camara(frame);
    if (!c || !p.mundo) return null;
    const u = (frame - p.desde) / (p.hasta - p.desde);
    const sombra = {castShadow: true, 'shadow-mapSize': [4096, 4096] as [number, number], 'shadow-bias': -0.0004, 'shadow-normalBias': 0.02, 'shadow-radius': 5};
    const camaraSombra = {'shadow-camera-left': -7, 'shadow-camera-right': 7, 'shadow-camera-top': 8, 'shadow-camera-bottom': -8, 'shadow-camera-near': 1, 'shadow-camera-far': 30};
    if (p.mundo === 'resto') {
      return (
        <>
          <Ambiente mundo="resto" />
          <Camara c={c} />
          <hemisphereLight args={['#FFD9A8', '#2a1a12', 0.5]} />
          <directionalLight position={[2.5, 7, 6]} intensity={1.25} color="#FFE3BF" {...sombra} {...camaraSombra} />
          <Salon frame={frame} />
          {MESAS.map((m, k) => (
            <MesaPuesta key={k} k={k} x={m.x} z={m.z} giro={m.giro} frame={frame} />
          ))}
        </>
      );
    }
    if (p.mundo === 'barber') {
      // la tarjeta del primer espejo: vuela a cámara en "vendería esto"
      let tPos: V3 = CB;
      let tRot: V3 = [0, Math.PI / 2, 0];
      let brilloT = 0;
      let dB: THREE.Vector3 | null = null;
      if (p.id === 'B') {
        const v = sale(Math.min(1, 0.3 + u * 1.2));
        dB = new THREE.Vector3(c.t[0] - c.p[0], c.t[1] - c.p[1], c.t[2] - c.p[2]).normalize();
        const fin: V3 = [c.p[0] + dB.x * 0.52, c.p[1] + dB.y * 0.52 - 0.035, c.p[2] + dB.z * 0.52];
        tPos = mix(CB, fin, v);
        tRot = [0, Math.PI / 2 + (Math.atan2(-dB.x, -dB.z) - Math.PI / 2) * v + Math.sin(frame * 0.2) * 0.06 * v, (1 - v) * 0.2];
        brilloT = v;
      }
      const corta: Pose = {feliz: 0.5, brazoD: [2.0 + Math.sin(frame * 0.45) * 0.2, -0.25], brazoI: [1.45 + Math.sin(frame * 0.3) * 0.1, 0.2], cabeza: [0.28, 0]};
      let cliente: Pose = {sentado: true, capa: '#F4F1EA', feliz: 0.5, cabeza: [0.05, Math.sin(frame * 0.05) * 0.1]};
      let cliPos: V3 = [S0[0], -0.07, S0[2]];
      let cliGiro = 1.0;
      let cliEsc = 1;
      let barbero: Pose = corta;
      if (p.id === 'I') {
        // el cliente apoya el celu en la tarjeta antes de irse
        const ya = frame >= tap;
        cliPos = [-1.3, 0, 2.2];
        cliGiro = -Math.PI / 2 + 0.2;
        cliEsc = 1.15;
        cliente = {feliz: 1, celu: 'D', pantalla: '#FFFFFF', brazoD: [0.9 + sale(tramo(frame, p.desde, tap)) * 1.05, 0], brazoI: ya ? [2.9, 0.4] : [0.1, 0.05], cabeza: [ya ? -0.1 : 0.1, ya ? 1.0 : 0.15]};
        barbero = {feliz: 0.9, brazoD: ya ? [2.7, 0.4] : [0.2, 0.1], brazoI: [0.2, 0.1], cabeza: [0, -0.6]};
      }
      return (
        <>
          <Ambiente mundo="barber" />
          <Camara c={c} />
          <hemisphereLight args={['#FFF3E2', '#20242c', 0.6]} />
          <directionalLight position={[2.5, 7, 6]} intensity={1.15} color="#FFF1DE" {...sombra} {...camaraSombra} />
          <Barberia frame={frame} looks={LOOKS_B} />
          {ESTACIONES.map((_, k) => (
            <Estacion key={k} k={k} frame={frame} tarjeta={k !== 0} gente={k !== 0} looks={LOOKS_B} barberos={BARBEROS} />
          ))}
          <Tarjeta pos={tPos} rot={tRot} />
          {brilloT > 0 && dB ? <Brillo pos={[tPos[0] + dB.x * 0.08, tPos[1], tPos[2] + dB.z * 0.08]} tam={0.55} color="#FFC46B" fuerza={0.7 * brilloT} /> : null}
          <Persona look={LOOKS_B[0]} pos={cliPos} giro={cliGiro} pose={cliente} escala={cliEsc} />
          <Persona look={BARBEROS[0]} pos={[S0[0] + 0.087, 0, S0[2] - 0.6]} giro={-0.14} pose={barbero} escala={1.18} />
        </>
      );
    }
    if (p.mundo === 'calleR' || p.mundo === 'calleB') {
      return (
        <>
          <Ambiente mundo={p.mundo} />
          <Camara c={c} />
          <hemisphereLight args={['#7C8CD0', '#1a1a22', 0.85]} />
          <directionalLight position={[-4, 9, 7]} intensity={0.95} color="#B9C8FF" {...sombra} shadow-camera-left={-6} shadow-camera-right={6} shadow-camera-top={8} shadow-camera-bottom={-3} shadow-camera-near={1} shadow-camera-far={30} />
          <Calle frame={frame} tema={p.mundo === 'calleB' ? TEMA_BARBERIA : undefined} />
          {calle(frame).map((a, k) => (
            <Persona key={k} look={a.look} pos={a.pos} giro={a.giro} pose={a.pose} escala={GENTE} />
          ))}
        </>
      );
    }
    // la tarjeta sola sobre negro y dorado: el arranque (derecha y grande desde el cuadro 0) y la cuenta de 7 a 25
    const gira = p.id === 'A0' ? Math.sin(frame * 0.09) * 0.16 : p.id === 'L' ? 0.25 - u * 0.2 : -0.25 + u * 0.2 + (frame < T.veinticinco + 8 && frame >= T.veinticinco ? (1 - sale(tramo(frame, T.veinticinco, T.veinticinco + 8))) * Math.PI * 2 : 0);
    return (
      <>
        <Ambiente mundo="fin" />
        <Camara c={c} />
        <hemisphereLight args={['#FFFFFF', '#5a4630', 1.5]} />
        <directionalLight position={[3.5, 3.5, 2.2]} intensity={1.1} color="#FFF1DC" />
        <directionalLight position={[-3.5, 1.5, 1.5]} intensity={0.5} color="#FFC46B" />
        <Brillo pos={[0, 0, -0.25]} tam={1.0} color="#DDA850" fuerza={0.55} />
        <Tarjeta pos={[0, Math.sin(frame * 0.07) * 0.004, 0]} rot={[-0.04, gira, 0]} mate />
      </>
    );
  };

  const Escena: React.FC = () => {
    const {width, height} = useVideoConfig();
    const [listo, setListo] = useState(false);
    const [espera] = useState(() => delayRender('sa3: texturas'));
    useEffect(() => {
      prepararB().then(() => {
        setListo(true);
        continueRender(espera);
      });
    }, [espera]);
    if (!listo) return null;
    return (
      <ThreeCanvas width={width} height={height} shadows="soft" camera={{fov: 30, near: 0.05, far: 120, position: [0, 2, 6]}} gl={{antialias: true}}>
        <Mundo3D />
      </ThreeCanvas>
    );
  };

  // ---------- lo 2D ----------
  const letra = (tam: number, color: string): React.CSSProperties => ({fontFamily: FUENTE, fontWeight: 800, fontSize: tam, lineHeight: 1.02, textTransform: 'uppercase', color, WebkitTextStroke: `${Math.round(tam * 0.13)}px ${COLOR.negro}`, paintOrder: 'stroke fill', textShadow: '0 8px 24px rgba(0,0,0,0.6)'});
  // el precio colgado de la tarjeta: lo que cuesta hacerla (gris) y a cuánto se vende (dorado, con la flecha que sube)
  const Precio: React.FC<{desde: number; hasta: number; arriba: string; valor: string; oro?: boolean; golpe: number}> = ({desde, hasta, arriba, valor, oro, golpe}) => {
    const frame = useCurrentFrame();
    if (frame < desde || frame >= hasta) return null;
    const e = sp(frame, desde + 2, 12, 220);
    const g = sp(frame, golpe - 2, 9, 260);
    return (
      <div style={{position: 'absolute', top: 1150, left: 0, right: 0, textAlign: 'center'}}>
        <div style={{...letra(62, '#FFFFFF'), opacity: e, translate: `0px ${(1 - e) * 24}px`}}>{arriba}</div>
        <div style={{...letra(oro ? 176 : 138, oro ? COLOR.dorado : '#C9CDD3'), opacity: frame < golpe - 2 ? 0 : 1, scale: 1.3 - g * 0.3, marginTop: 6}}>{valor}</div>
      </div>
    );
  };
  const ORDEN = [0, 1, 2, 3, 4, 5, 6];
  const GOLPES_F = ORDEN.map((k) => T.el + 2 + k * 2);
  const GOLPES_G = ORDEN.map((k) => T.la + 2 + k * 2);
  const WEB = ['01-inicio', '05-pasos', 'p02', 'p04', 'p07'].map((n) => `guia/web/${n}.jpg`);
  const CAMBIOS = [V.dice(5, 'fabricarlas'), V.dice(5, 'venderlas'), V.dice(5, 'paso'), V.dice(5, 'cero')];
  const PALABRAS = V.subtitulos([0, 3, 6, 7, 8]).filter((w) => w.startMs >= (T.porque / 30) * 1000 - 40);
  const CLAVES = ['cualquier', 'negocio', 'restaurante', 'barbería', 'reseñas', 'Google', 'celular', 'segundos', 'dueños', 'quieren', 'Argentina', '700', 'nadie', 'fabricarlas', 'venderlas', 'cero'];
  const SONIDOS: [number, string, number][] = [
    [0, 'whoosh', 0.1],
    [T.negocio, 'shutter-modern', 0.08],
    [T.venderia, 'whip', 0.12],
    [T.esto, 'fahhh', 0.045],
    [T.porque0, 'punch', 0.09],
    [T.porque, 'whoosh', 0.13],
    [T.el, 'woosh-grave', 0.13],
    ...GOLPES_F.map((g): [number, string, number] => [g, 'pop', 0.06]),
    [T.la, 'whip', 0.11],
    ...GOLPES_G.map((g): [number, string, number] => [g, 'pop', 0.06]),
    [T.y, 'whoosh', 0.12],
    [T.resenas, 'ding', 0.09],
    [T.cliente, 'woosh-grave', 0.13],
    [tap, 'pop', 0.14],
    [T.deja, 'shutter-modern', 0.08],
    [T.deja + 18, 'ding', 0.1],
    [T.por, 'whoosh', 0.12],
    [T.por + 14, 'ding', 0.09],
    [T.hacer, 'woosh-grave', 0.13],
    [T.siete, 'tun', 0.1],
    [T.y3, 'whip', 0.11],
    [T.veinticinco, 'cha-ching', 0.13],
    [T.yo, 'whoosh', 0.13],
    [T.argentina, 'shutter-modern', 0.08],
    [T.setecientos + 4, 'cha-ching', 0.11],
    [T.y4, 'woosh-grave', 0.14],
    [T.nadie, 'ding', 0.08],
    [T.guia, 'whoosh', 0.14],
    ...CAMBIOS.map((c2): [number, string, number] => [c2, 'tic', 0.08]),
    [T.cierre, 'woosh-grave', 0.15],
    [V.dice(6, '27'), 'punch', 0.08],
    [V.dice(6, '10'), 'pop', 0.1],
    [V.dice(7, 'vendés'), 'whip', 0.12],
    [V.dice(7, '200') + 6, 'cha-ching', 0.12],
    [toca, version === 'reel' ? 'pop' : 'whoosh', 0.12],
  ];

  const Componente: React.FC = () => {
    cargarFuente();
    const frame = useCurrentFrame();
    const p = plano(frame);
    return (
      <AbsoluteFill style={{backgroundColor: '#0E0E0C'}}>
        <Escena />
        {p.mundo === 'fin' ? <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 34% at 50% ${p.id === 'A0' ? 50 : 38}%, rgba(221,168,80,.20), transparent 70%)`}} /> : null}
        {/* las tomas reales: el escritorio, la reseña que se abre, la plata y el mostrador */}
        <Toma src="crudos/45-escritorio.mp4" desde={T.negocio} hasta={T.venderia} inicio={0.6} />
        <Toma src="crudos/47-nfc.mp4" desde={T.deja} hasta={T.por} inicio={2.3} />
        <Toma src="crudos/10-plata.mp4" desde={T.yo} hasta={T.argentina} inicio={0.2} />
        <Toma src="crudos/47-mostrador.mp4" desde={T.argentina} hasta={T.y4} inicio={0.2} />
        {frame < T.y4 ? <Velo fuerza={p.mundo ? 1 : 0.7} /> : null}

        {/* el gancho */}
        <Titulo desde={0} hasta={T.negocio} renglones={[['Si tuviera que', 84, false, 0], ['empezar', 150, true, V.dice(0, 'empezar') - 2]]} />
        <Titulo desde={T.negocio} hasta={T.venderia} renglones={[['un negocio', 96, false, T.negocio], ['de cero', 170, true, T.cero - 4]]} />
        <Titulo desde={T.venderia} hasta={T.porque0} renglones={[['vendería', 96, false, T.venderia], ['esto', 170, true, T.esto - 2]]} />
        <Titulo desde={T.porque0} hasta={T.porque} renglones={[['¿Por qué?', 176, true, T.porque0]]} top={640} />

        {/* la necesita cualquier negocio */}
        <Pin desde={T.porque + 8} hasta={T.el} p={proy(frame, [0, 2.45, 0.6])} />
        <Pin desde={T.porque + 20} hasta={T.el} p={proy(frame, [3.35, 2.1, 0.5])} />
        {p.id === 'F' ? ORDEN.map((k, n) => <Marcador key={k} desde={GOLPES_F[n]} hasta={T.la} p={proy(frame, centroMesa(k))} tam={k < 2 ? 150 : k < 4 ? 124 : 100} />) : null}
        {p.id === 'G' ? ORDEN.map((k, n) => <Marcador key={k} desde={GOLPES_G[n]} hasta={T.y} p={proy(frame, tarjetaDe(k))} tam={k < 2 ? 150 : k < 4 ? 124 : 100} />) : null}
        <FichaResenas desde={T.y + 3} hasta={T.cliente} nombre="Barbería" icono="💈" buenas={BUENAS} golpe={T.y + 8} />

        {/* el cliente apoya el celu */}
        <Anillos desde={tap} hasta={T.deja} p={proy(frame, CB)} tam={300} cada={9} />
        <Globo desde={tap + 2} hasta={T.deja} p={proy(frame, [-1.3, 1.6, 2.2])} tam={40}>
          <Estrellas llenas={Math.max(0, Math.min(5, Math.floor((frame - tap - 2) / 2)))} tam={64} />
        </Globo>
        {/* por eso los dueños la quieren */}
        <Pin desde={T.por + 12} hasta={T.hacer} p={proy(frame, [0, 2.45, 0.6])} />

        {/* la cuenta: menos de 7, se vende a 25 o 30 */}
        <Precio desde={T.hacer} hasta={T.y3} arriba="Hacerla te cuesta" valor="− de USD 7" golpe={T.siete} />
        <Precio desde={T.y3} hasta={T.yo} arriba="En tu país se vende a" valor="USD 25 a 30" oro golpe={T.veinticinco} />
        {frame >= T.veinticinco && frame < T.yo ? <Confeti desde={T.veinticinco} x={540} y={1250} /> : null}

        {/* mi primer mes y tu país */}
        <Cuenta desde={T.argentina + 2} hasta={T.y4} llega={T.setecientos + 4} valor={700} abajo="dólares en mi primer mes" />
        <EscenaCiudad
          desde={T.y4}
          hasta={T.guia + 2}
          claves={[
            {f: T.y4, p: [30, 72, 62], t: [0, 0, 0], fov: 40},
            {f: T.guia, p: [12, 60, 64], t: [0, 0, -2], fov: 40, e: Easing.out(Easing.quad)},
          ]}
        >
          <PuntosNegocios desde={V.dice(4, 'tu') - 4} tienen={T.nadie} />
        </EscenaCiudad>
        <GuiaWeb desde={T.guia} hasta={T.cierre + 2} pantallas={WEB} cambios={CAMBIOS} rotulo="Guía paso a paso" />
        <CierreGuia
          desde={T.cierre}
          precio={V.dice(6, '27')}
          regalo={V.dice(6, '10')}
          vendes={V.dice(7, 'vendés')}
          llega={V.dice(7, '200') + 6}
          toca={toca}
          comenta={version === 'reel' ? {clave: V.dice(8, 'GUÍA'), sigue: V.dice(8, 'paso')} : undefined}
        />

        <Subtitulos
          palabras={PALABRAS}
          doradas={CLAVES}
          y={1420}
          alturas={[
            {desde: s(T.porque), hasta: s(T.el), y: 1560},
            {desde: s(T.y), hasta: s(T.cliente), y: 1560},
            {desde: s(T.deja), hasta: s(T.por), y: 560},
            {desde: s(T.por), hasta: s(T.hacer), y: 1560},
            {desde: s(T.guia), hasta: s(T.cierre), y: 1490},
          ]}
        />
        <Voz src={`sa3/${version}/colo/voz.wav`} inicio={V.inicio} />
        <Sonidos lista={SONIDOS} />
      </AbsoluteFill>
    );
  };
  return {Componente, duracion: V.duracion / 30};
};

const reel = crear(datosReel as Datos, 'reel');
const anuncio = crear(datosAnuncio as Datos, 'anuncio');
export const SA3Reel = reel.Componente;
export const DURACION_SA3_REEL = reel.duracion;
export const SA3Anuncio = anuncio.Componente;
export const DURACION_SA3_ANUNCIO = anuncio.duracion;
