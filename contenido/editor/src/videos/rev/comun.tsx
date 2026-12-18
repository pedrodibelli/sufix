// Lo que comparten los anuncios de revendedores R1, R3 y R4 (3/11/2026): la voz de Antonio leída de corrido (un solo
// audio, crudo-narrado.mjs), los textos de siempre, las tomas, la placa en 3D y el cierre. El video se acomoda a la voz:
// cada escena arranca y termina con la palabra que la nombra.
import React, {useMemo} from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useLoader} from '@react-three/fiber';
import * as THREE from 'three';
import {COLOR, FUENTE} from '../../coloz/marca';
import type {Palabra} from '../../coloz/Subtitulos';
import {GEO_PLACA} from '../r2';

export const FPS = 30;
export const CELESTE = '#8AB4F8';
export const VERDE = '#4ADE80';
export const ROJO = '#F0564A';

// ---------- La voz ----------
export type Datos = {total: number; tempo?: number; notas: {desde: number; hasta: number; palabras: [string, number][]; dichas?: [string, number, number][]}[]};
const sinTilde = (t: string) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');

// inicio: el frame donde arranca el audio. Todo lo demás sale de acá.
export const armarVoz = (datos: Datos, inicio = 6) => {
  const f = (s: number) => Math.round(inicio + s * FPS);
  const nota = (n: number) => f(datos.notas[n].desde);
  const fin = (n: number) => f(datos.notas[n].hasta);
  // el frame donde dice una palabra (k: cuál, si la dice más de una vez en la frase)
  const dice = (n: number, palabra: string, k = 0) => {
    const w = datos.notas[n].palabras.filter(([t]) => sinTilde(t) === sinTilde(palabra))[k];
    if (!w) throw new Error(`La nota ${n} no dice "${palabra}"`);
    return f(w[1]);
  };
  // los subtítulos: todas las frases menos las que se excluyen (el cierre va escrito en grande)
  const subtitulos = (sin: number[] = []): Palabra[] =>
    datos.notas.flatMap((nt, n) =>
      sin.includes(n)
        ? []
        : nt.palabras.map(([text, t], k) => {
            const sig = k + 1 < nt.palabras.length ? nt.palabras[k + 1][1] : nt.hasta;
            return {text, startMs: Math.round((inicio / FPS + t) * 1000), endMs: Math.round((inicio / FPS + sig) * 1000), junto: text === 'QR' || text === 'NFC'};
          }),
    );
  return {f, nota, fin, dice, subtitulos, duracion: f(datos.total) + 26, inicio};
};

export const s = (f: number) => f / FPS;
export const sp = (frame: number, desde: number, fps: number, damping = 12, stiffness = 170) => spring({frame: frame - desde, fps, config: {damping, stiffness}});
export const entre = (f: number, a: number, b: number, easing?: (x: number) => number) =>
  interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
export const suave = Easing.bezier(0.16, 1, 0.3, 1);

// ---------- Textos grandes: mayúsculas, borde negro, la clave en celeste ----------
export const letra = (tam: number, clave = false, color = CELESTE): React.CSSProperties => ({
  fontFamily: FUENTE, fontWeight: 800, fontSize: tam, lineHeight: 1.04, letterSpacing: '-0.01em', textTransform: 'uppercase',
  color: clave ? color : '#FFFFFF', WebkitTextStroke: `${Math.round(tam * 0.14)}px ${COLOR.negro}`, paintOrder: 'stroke fill',
  textShadow: '0 8px 22px rgba(0,0,0,0.55)',
});
export const Renglon: React.FC<{tam?: number; clave?: boolean; children: React.ReactNode}> = ({tam = 84, clave, children}) => <div style={letra(tam, clave)}>{children}</div>;

// ---------- El final de los reels (4/11/2026): "COMENTÁ" y al lado el globo de un comentario donde se escribe la
// palabra; abajo lo que le mandás. En el reel no hay botón: ManyChat le contesta a cada comentario. ----------
export const ComentaGlobo: React.FC<{comenta: number; clave: number; sigue: number; palabra: string; abajo: string; top?: number}> = ({comenta, clave, sigue, palabra, abajo, top = 1290}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < comenta - 2) return null;
  const eC = sp(frame, comenta, fps, 12, 170);
  const eG = sp(frame, clave - 3, fps, 10, 200);
  const eS = sp(frame, sigue, fps, 12, 170);
  // la palabra se escribe letra por letra; las que faltan ocupan su lugar (nada se corre)
  const n = Math.max(0, Math.min(palabra.length, Math.floor((frame - clave + 3) / 1.5)));
  return (
    <>
      <div style={{position: 'absolute', top, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24}}>
        <div style={{...letra(66), opacity: eC, translate: `0px ${(1 - eC) * 30}px`}}>Comentá</div>
        <div style={{position: 'relative', opacity: frame < clave - 3 ? 0 : Math.min(1, eG * 1.6), scale: 0.55 + eG * 0.45, transformOrigin: '10% 100%',
                     background: '#FFFFFF', borderRadius: 28, padding: '10px 26px 12px', boxShadow: '0 12px 34px rgba(0,0,0,.5)'}}>
          <span style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 62, lineHeight: 1.04, letterSpacing: '0.01em', color: '#0E1018'}}>
            {palabra.slice(0, n)}
            <span style={{color: 'transparent'}}>{palabra.slice(n)}</span>
          </span>
          {/* la colita del globo */}
          <div style={{position: 'absolute', left: 22, bottom: -15, width: 0, height: 0, borderRight: '18px solid transparent', borderTop: '18px solid #FFFFFF'}} />
        </div>
      </div>
      <div style={{position: 'absolute', top: top + 130, left: 0, right: 0, textAlign: 'center', opacity: frame < sigue ? 0 : eS, translate: `0px ${(1 - eS) * 30}px`}}>
        <div style={letra(42, true)}>{abajo}</div>
      </div>
    </>
  );
};

// ---------- Tomas y fotos ----------
// Las tomas van como se grabaron: a su velocidad, sin zoom. desde/hasta en frames del video; inicio en segundos de la toma.
export const Toma: React.FC<{src: string; desde: number; hasta: number; inicio?: number}> = ({src, desde, hasta, inicio = 0}) => (
  <Sequence from={desde} durationInFrames={hasta - desde}>
    <OffthreadVideo src={staticFile(src)} muted startFrom={Math.round(inicio * FPS)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
  </Sequence>
);
// una foto con un acercamiento muy leve (no se nota como zoom, le da vida)
export const Foto: React.FC<{src: string; desde: number; hasta: number; pos?: string}> = ({src, desde, hasta, pos = '50% 50%'}) => {
  const frame = useCurrentFrame();
  if (frame < desde || frame >= hasta) return null;
  return (
    <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#000'}}>
      <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, scale: interpolate(frame, [desde, hasta], [1.0, 1.05])}} />
    </AbsoluteFill>
  );
};
// un destello entre escenas
export const Corte: React.FC<{en: number}> = ({en}) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [en - 3, en, en + 6], [0, 0.8, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  if (o <= 0) return null;
  return <AbsoluteFill style={{backgroundColor: `rgba(220,232,255,${o})`}} />;
};
// el oscurecido de arriba y abajo, para que se lean los subtítulos sobre las tomas
export const Velo: React.FC = () => (
  <>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0) 45%, rgba(0,0,0,.45) 100%)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(rgba(5,7,12,0) 62%, rgba(5,7,12,.45) 80%, rgba(5,7,12,0))'}} />
  </>
);

// ---------- Sonidos: bajitos, la voz manda ----------
export const Sonidos: React.FC<{lista: [number, string, number][]}> = ({lista}) => (
  <>
    {lista.map(([f, sfx, vol], k) => (
      <Sequence key={k} from={Math.max(0, f)}>
        <Audio src={staticFile(`sfx/${sfx}.wav`)} volume={vol} />
      </Sequence>
    ))}
  </>
);
export const Voz: React.FC<{src: string; inicio: number}> = ({src, inicio}) => (
  <Sequence from={inicio}>
    <Audio src={staticFile(src)} volume={1} />
  </Sequence>
);

// ---------- La placa: el diseño real de la imprenta ----------
export const PLACAS = {negro: 'r2/placa-negro.jpg', bn: 'r2/placa-bn.jpg', instagram: 'rev/placa-instagram.jpg', whatsapp: 'rev/placa-whatsapp.jpg'};
export const Placa3D: React.FC<{lado: number; textura?: string; opacidad?: number}> = ({lado, textura = PLACAS.negro, opacidad = 1}) => {
  const tex = useLoader(THREE.TextureLoader, staticFile(textura));
  const mats = useMemo(() => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return [
      new THREE.MeshStandardMaterial({map: tex, roughness: 0.3, transparent: true}),
      new THREE.MeshStandardMaterial({color: '#f4f2ec', roughness: 0.6, transparent: true}),
    ];
  }, [tex]);
  mats.forEach((m) => {
    m.opacity = opacidad;
    m.depthWrite = opacidad > 0.95;
  });
  return <mesh geometry={GEO_PLACA} material={mats} scale={lado} castShadow />;
};

// ---------- El cierre: "Tengo precios mayoristas. Tocá el botón de acá abajo y te cuento todo." ----------
const PlacaGira: React.FC<{desde: number; textura: string}> = ({desde, textura}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const e = sp(frame, desde + 4, fps, 13, 120);
  return (
    <group position={[0, Math.sin(frame * 0.06) * 0.05, 0]} rotation={[-0.08, Math.sin((frame - desde) * 0.045) * 0.45, 0]} scale={e}>
      <Placa3D lado={2.2} textura={textura} />
    </group>
  );
};

export const Cierre: React.FC<{desde: number; precios: number; toca: number; textura?: string}> = ({desde, precios, toca, textura = PLACAS.negro}) => {
  const frame = useCurrentFrame();
  const {fps, width} = useVideoConfig();
  if (frame < desde) return null;
  const fondo = interpolate(frame, [desde, desde + 12], [0, 0.9], {extrapolateRight: 'clamp'});
  const titulo = sp(frame, precios - 4, fps, 14, 170);
  const boton = sp(frame, toca, fps, 12, 170);
  const rebote = Math.abs(Math.sin((frame - toca) * 0.16)) * 26;
  return (
    <>
      <AbsoluteFill style={{backgroundColor: `rgba(7,9,14,${fondo})`}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse 50% 32% at 50% 47%, ${CELESTE}2a, transparent 70%)`, opacity: fondo}} />
      <AbsoluteFill style={{top: 600, height: 640}}>
        <ThreeCanvas width={width} height={640} camera={{fov: 30, position: [0, 0, 6.2]}}>
          <ambientLight intensity={0.9} />
          <directionalLight position={[2, 3, 4]} intensity={1.6} />
          <directionalLight position={[-3, 1, 2]} intensity={0.6} color="#cfe0ff" />
          <PlacaGira desde={desde} textura={textura} />
        </ThreeCanvas>
      </AbsoluteFill>
      <div style={{position: 'absolute', top: 330, left: 60, right: 60, textAlign: 'center', opacity: titulo, translate: `0px ${(1 - titulo) * 40}px`, scale: 0.92 + titulo * 0.08}}>
        <Renglon tam={74}>Tengo precios</Renglon>
        <Renglon tam={104} clave>mayoristas</Renglon>
      </div>
      <div style={{position: 'absolute', top: 1290, left: 0, right: 0, textAlign: 'center', opacity: boton, translate: `0px ${(1 - boton) * 30}px`}}>
        <Renglon tam={72}>Tocá el botón</Renglon>
        <Renglon tam={72} clave>de acá abajo</Renglon>
      </div>
      {/* la flecha que apunta al botón del anuncio */}
      <svg width={120} height={150} viewBox="0 0 120 150" style={{position: 'absolute', left: 480, top: 1480 + rebote, opacity: boton}}>
        <path d="M60 10 V120 M18 82 L60 128 L102 82" stroke={COLOR.negro} strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M60 10 V120 M18 82 L60 128 L102 82" stroke={CELESTE} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </>
  );
};
