// HECHO POR hacer-reels.mjs: el R5 para reel ("Comentá ..." en lugar del botón). No editar a mano: se cambia
// src/videos/r5 y se vuelve a correr "node hacer-reels.mjs r5".
// R5 "La cuenta", anuncio para revendedores (4/11/2026). Pedro: "los guiones tienen que ser llamativos para los que quieran
// revender y sacar una platita extra; decí hasta $20.000 de margen; explicá todo lo que hago yo para que ellos solo se
// enfoquen en vender; se programa desde el panel en 2 segundos; el link del anuncio es /revender". Voz de Juan Carlos en
// Eleven v4 (crudo-narrado.mjs r5 juancarlos, TEMPO=1.1). Casi todo son tomas reales de Pedro:
//   la plata en la mano · el escritorio cubierto de placas, con la ganancia que sube · las placas en fila · el toque y el QR
//   Google Maps lleno de locales · el bodegón (553 → 640) · el escritorio con el monitor y la lista de lo que hace Pedro
//   (diseño, imprenta, chip, prueba) · la caja · el celu: programarla en 2 segundos y el panel · la guía · el envío
//   la placa puesta en un mostrador · la pila de placas que crece hasta 100 · cierre con coloznfc.com/revender
// Render: npx remotion render r5 out/r5.mp4 --gl=angle
import React, {useMemo} from 'react';
import {AbsoluteFill, Easing, Img, interpolate, random, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {cargarFuente, COLOR, FUENTE} from '../../coloz/marca';
import {Subtitulos} from '../../coloz/Subtitulos';
import {Activar, MisLocales, SUBS_CELULAR, Telefono} from '../r2/celular';
import {armarVoz, CELESTE, Corte, entre, Foto, letra, PLACAS, Placa3D, Renglon, s, Sonidos, sp, suave, Toma, Velo, VERDE, Voz, type Datos} from '../rev/comun';
import {CierreComenta} from '../rev/kit';
import datos from '../../../public/r5/juancarlos-reel/datos.json';

const V = armarVoz(datos as Datos, 6);
export const DURACION_R5_REEL = V.duracion / 30;

const T = {
  mesa: V.nota(1) - 3,
  hasta: V.dice(1, 'hasta'),
  pesos: V.dice(1, 'pesos'),
  fila: V.nota(2) - 3,
  nfc: V.dice(2, 'El') - 2,
  qr: V.dice(2, 'o'),
  mapa: V.nota(3) - 3,
  bodegon: V.nota(4) - 3,
  ficha: V.dice(4, 'sumó') - 2,
  ochenta: V.dice(4, '87'),
  mes: V.dice(4, 'mes'),
  escritorio: V.nota(5) - 3,
  encargo: V.dice(5, 'encargo'),
  diseno: V.dice(6, 'diseño') - 4,
  imprimir: V.dice(6, 'las', 1) - 2,
  chip: V.dice(6, 'les') - 2,
  prueba: V.dice(6, 'y') - 2,
  tick: [V.dice(6, 'diseño'), V.dice(6, 'imprimir'), V.dice(6, 'chip'), V.dice(6, 'pruebo')],
  listas: V.nota(7) - 3,
  celu: V.dice(7, 'las') - 4,
  ahi: V.dice(7, 'y') - 2,
  guia: V.nota(8) - 3,
  envio: V.dice(8, 'y') - 2,
  local: V.nota(9) - 3,
  pila: V.nota(10) - 3,
  veinte: V.dice(10, '20.000'),
  porPlaca: V.dice(10, 'por', 1),
  cierre: V.nota(11) - 4,
  url: V.dice(11, 'comentá'),
  precios: V.dice(11, 'precios'),
  valen: V.dice(11, 'paso'),
};

const pesos = (n: number) => '$' + Math.round(n).toLocaleString('es-AR');

// ---------- La ganancia que sube arriba del escritorio ----------
const Ganancia: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < T.hasta - 4 || frame >= T.fila) return null;
  const entra = sp(frame, T.hasta - 4, fps, 12, 200);
  const n = 20000 * entre(frame, T.hasta, T.pesos, Easing.out(Easing.cubic));
  const golpe = sp(frame, T.pesos, fps, 8, 300);
  return (
    <div style={{position: 'absolute', top: 250, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: entra, scale: 0.8 + entra * 0.2}}>
      <div style={{...letra(54), marginBottom: 6}}>Hasta</div>
      <div style={{...letra(190), color: VERDE, lineHeight: 1, scale: frame >= T.pesos ? 1 + (1 - golpe) * 0.2 : 1}}>{pesos(n)}</div>
      <div style={{...letra(54), marginTop: 10}}>por placa</div>
    </div>
  );
};

// ---------- El bodegón: sus números de Google, reales ----------
const Ficha: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < T.ficha - 2 || frame >= T.escritorio) return null;
  const entra = sp(frame, T.ficha, fps, 14, 160);
  const sube = entre(frame, T.ochenta - 8, T.ochenta + 12, suave);
  const total = Math.round(553 + 87 * sube);
  const mas = sp(frame, T.ochenta + 2, fps, 9, 200);
  const mes = sp(frame, T.mes - 2, fps, 13, 180);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{overflow: 'hidden'}}>
        <Img src={staticFile('crudos/11-mesa-cerca.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(16px) brightness(.45)', scale: 1.1}} />
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 70, right: 70, top: 500, padding: '48px 50px', borderRadius: 40, background: '#fff', fontFamily: FUENTE, color: '#202124', boxShadow: '0 40px 90px rgba(0,0,0,.55)', opacity: entra, translate: `0px ${(1 - entra) * 80}px`}}>
        <div style={{fontSize: 58, fontWeight: 800, letterSpacing: -1.4, lineHeight: 1.06}}>La Casa del Pueblo Bodegón</div>
        <div style={{fontSize: 34, color: '#5f6368', marginTop: 10}}>Restaurante · Ing. Maschwitz</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 26}}>
          <span style={{fontSize: 84, fontWeight: 800}}>{sube > 0.6 ? '4,6' : '4,5'}</span>
          <span style={{fontSize: 54, color: '#fbbc04', letterSpacing: 2}}>★★★★★</span>
          <span style={{fontSize: 50, color: '#5f6368', fontWeight: 600}}>({total})</span>
        </div>
        <div style={{marginTop: 30, display: 'inline-block', padding: '14px 26px', borderRadius: 30, background: CELESTE, color: '#0b1a33', fontSize: 70, fontWeight: 900, scale: mas, opacity: Math.min(1, mas * 1.5)}}>+87 reseñas</div>
        <div style={{marginTop: 26, fontSize: 38, fontWeight: 700, color: '#5f6368', opacity: mes, translate: `0px ${(1 - mes) * 20}px`}}>en un mes · 2/10 → 30/10</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- "Yo me encargo de todo": la lista que se tilda sobre las tomas ----------
const TAREAS = ['Diseño', 'Imprenta', 'Chip', 'Prueba'];
const Tareas: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < T.encargo || frame >= T.listas + 6) return null;
  const sale = entre(frame, T.listas, T.listas + 6);
  return (
    <div style={{position: 'absolute', top: 210, left: 40, right: 40, display: 'flex', justifyContent: 'center', gap: 16, opacity: 1 - sale}}>
      {TAREAS.map((t, k) => {
        const entra = sp(frame, T.encargo + k * 3, fps, 13, 200);
        const hecho = frame >= T.tick[k];
        const golpe = sp(frame, T.tick[k], fps, 9, 320);
        return (
          <div
            key={t}
            style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '16px 22px', borderRadius: 40, fontFamily: FUENTE, fontWeight: 800, fontSize: 36,
              textTransform: 'uppercase', color: '#fff', background: hecho ? 'rgba(20,60,40,.92)' : 'rgba(11,15,26,.85)',
              boxShadow: hecho ? `0 0 0 4px ${VERDE}` : '0 0 0 2px rgba(255,255,255,.25)', opacity: Math.min(1, entra), translate: `0px ${(1 - entra) * -30}px`,
              scale: hecho ? 1 + (1 - golpe) * 0.15 : 1,
            }}
          >
            <span style={{width: 38, height: 38, borderRadius: 19, background: hecho ? VERDE : 'transparent', border: hecho ? 'none' : '3px solid rgba(255,255,255,.5)', color: COLOR.negro, fontSize: 28, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              {hecho ? '✓' : ''}
            </span>
            {t}
          </div>
        );
      })}
    </div>
  );
};

// el diseño de la placa armándose en la mesa de trabajo (dura lo que dice "Las diseño")
const Diseno: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < T.diseno || frame >= T.imprimir) return null;
  const L = 640;
  const partes = [0, 0.31, 0.62, 1];
  const largo = T.imprimir - T.diseno;
  return (
    <AbsoluteFill style={{backgroundColor: '#1d1e22'}}>
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(#2c2e34 2px, transparent 2px)', backgroundSize: '36px 36px'}} />
      <div style={{position: 'absolute', left: (1080 - L) / 2, top: 520, width: L, height: L, background: '#000', boxShadow: '0 30px 80px rgba(0,0,0,.6)'}}>
        {[0, 1, 2].map((k) => {
          const ve = entre(frame, T.diseno + (k * largo) / 3, T.diseno + (k * largo) / 3 + 4, suave);
          return (
            <div key={k} style={{position: 'absolute', left: 0, top: partes[k] * L, width: L, height: (partes[k + 1] - partes[k]) * L, overflow: 'hidden', opacity: ve}}>
              <Img src={staticFile(PLACAS.negro)} style={{position: 'absolute', left: 0, top: -partes[k] * L, width: L, height: L}} />
            </div>
          );
        })}
        <div style={{position: 'absolute', inset: -6, border: `3px solid ${CELESTE}`}} />
      </div>
    </AbsoluteFill>
  );
};

// ---------- El celu: programarla en 2 segundos y ver el panel ----------
const CeluPanel: React.FC = () => {
  const frame = useCurrentFrame();
  const pasa = entre(frame, T.ahi - 2, T.ahi + 8, suave);
  const toca = 34;
  return (
    <Telefono desde={T.celu} hasta={T.guia} color={CELESTE} fondo={0.88}>
      {pasa < 1 && (
        <div style={{position: 'absolute', inset: 0, translate: `${-pasa * 100}% 0px`}}>
          <Activar desde={T.celu} color={CELESTE} escribe={[4, 14]} elige={22} toca={toca} />
        </div>
      )}
      {pasa > 0 && (
        <div style={{position: 'absolute', inset: 0, translate: `${(1 - pasa) * 100}% 0px`}}>
          <MisLocales panel={T.ahi} cuantas={V.dice(7, 'cuántas')} cada={V.dice(7, 'cada')} color={CELESTE} />
        </div>
      )}
    </Telefono>
  );
};
// el cronómetro arriba del celu: de 0 a 2 segundos mientras se programa
const Crono: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < T.celu + 2 || frame >= T.ahi + 4) return null;
  const v = interpolate(frame, [T.celu + 4, T.celu + 40], [0, 2], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const listo = frame >= T.celu + 40;
  const entra = sp(frame, T.celu + 2, fps, 13, 200);
  return (
    <div style={{position: 'absolute', top: 120, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: entra * (1 - entre(frame, T.ahi - 2, T.ahi + 4))}}>
      <div style={{padding: '12px 30px', borderRadius: 40, background: listo ? 'rgba(20,60,40,.95)' : 'rgba(11,15,26,.92)', boxShadow: `0 0 0 4px ${listo ? VERDE : CELESTE}`, ...letra(64, listo), color: listo ? VERDE : '#fff'}}>
        {v.toFixed(1).replace('.', ',')} s {listo ? '✓' : ''}
      </div>
    </div>
  );
};

// ---------- La guía: tres hojas que se abren en abanico ----------
const Guia: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < T.guia || frame >= T.envio + 2) return null;
  const hojas = ['rev/guia-4.jpg', 'rev/guia-2.jpg', 'rev/guia-0.jpg'];
  return (
    <AbsoluteFill style={{backgroundColor: '#0b0f1a'}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 50% 36% at 50% 45%, ${CELESTE}2a, transparent 70%)`}} />
      {hojas.map((h, k) => {
        const e = sp(frame, T.guia + 2 + k * 3, fps, 13, 150);
        const giro = (k - 2) * 9 * e;
        return (
          <Img
            key={h}
            src={staticFile(h)}
            style={{
              position: 'absolute', left: 540 - 270 + (k - 2) * 70 * e, top: 300 + (2 - k) * 20, width: 540, borderRadius: 18,
              boxShadow: '0 30px 70px rgba(0,0,0,.6)', rotate: `${giro}deg`, opacity: Math.min(1, e * 1.4), scale: 0.85 + e * 0.15,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- La pila de placas que crece hasta 100, y la ganancia por placa ----------
const N_PILA = 100;
const caePlaca = (k: number) => Math.round(T.pila + 4 + (T.veinte - T.pila - 6) * Math.pow(k / (N_PILA - 1), 0.55));
const TEXTURAS = [PLACAS.negro, PLACAS.bn, PLACAS.negro, PLACAS.instagram, PLACAS.bn, PLACAS.whatsapp];

// la cámara se aleja a medida que sube la pila: siempre entera, abajo, con lugar arriba para el texto
const ALTO = 0.032;
const altoPila = (frame: number) => {
  let h = 0;
  for (let k = 0; k < N_PILA; k++) h += ALTO * entre(frame, caePlaca(k) - 8, caePlaca(k));
  return h;
};
const CamaraPila: React.FC = () => {
  const frame = useCurrentFrame();
  const camera = useThree((st) => st.camera) as THREE.PerspectiveCamera;
  const h = altoPila(frame);
  const a = 0.5 + entre(frame, T.pila, T.cierre) * 0.6;
  const d = 6.2 + h * 1.6;
  camera.position.set(Math.sin(a) * d, 2.6 + h * 1.1, Math.cos(a) * d);
  camera.lookAt(0, h * 0.75 + 1.1, 0);
  return null;
};
const Pila: React.FC = () => {
  const frame = useCurrentFrame();
  const alto = ALTO;
  return (
    <>
      {Array.from({length: N_PILA}, (_, k) => {
        const f = caePlaca(k);
        if (frame < f - 8) return null;
        const u = Easing.in(Easing.quad)(entre(frame, f - 8, f));
        const y = k * alto + (1 - u) * 5;
        return (
          <group key={k} position={[(random('px' + k) - 0.5) * 0.12, y, (random('pz' + k) - 0.5) * 0.12]} rotation={[-Math.PI / 2, 0, (random('pr' + k) - 0.5) * 0.3 + (1 - u) * 1.2]}>
            <Placa3D lado={1.8} textura={TEXTURAS[k % TEXTURAS.length]} />
          </group>
        );
      })}
    </>
  );
};
const EscenaPila: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height, fps} = useVideoConfig();
  if (frame < T.pila - 2 || frame >= T.cierre + 16) return null;
  const n = Math.min(N_PILA, Array.from({length: N_PILA}, (_, k) => caePlaca(k)).filter((f) => f <= frame).length);
  const plata = sp(frame, T.veinte - 2, fps, 9, 220);
  const porPlaca = sp(frame, T.porPlaca, fps, 13, 200);
  return (
    <AbsoluteFill style={{backgroundColor: '#0b0f1a'}}>
      <ThreeCanvas width={width} height={height} camera={{fov: 40, position: [3, 3.6, 5.6]}}>
        <color attach="background" args={['#0b0f1a']} />
        <ambientLight intensity={0.8} />
        <directionalLight position={[3, 6, 4]} intensity={1.6} color="#fff4e6" />
        <directionalLight position={[-4, 2, -3]} intensity={0.7} color={CELESTE} />
        <CamaraPila />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, 0]}>
          <circleGeometry args={[3, 64]} />
          <meshStandardMaterial color="#141823" roughness={1} />
        </mesh>
        <Pila />
      </ThreeCanvas>
      <AbsoluteFill style={{background: 'linear-gradient(rgba(11,15,26,.96) 0%, rgba(11,15,26,.85) 30%, rgba(11,15,26,0) 46%)'}} />
      <div style={{position: 'absolute', top: 200, left: 0, right: 0, textAlign: 'center'}}>
        <div style={{...letra(120), lineHeight: 1}}>{n} placas</div>
        <div style={{...letra(150), color: VERDE, lineHeight: 1.05, marginTop: 20, opacity: Math.min(1, plata * 1.3), scale: 0.6 + plata * 0.4}}>hasta {pesos(20000)}</div>
        <div style={{...letra(70), marginTop: 6, opacity: porPlaca, translate: `0px ${(1 - porPlaca) * 20}px`}}>de ganancia por placa</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- El cierre: el botón, coloznfc.com/revender, precios mayoristas hasta el 30/11 ----------
const PlacaGira: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const e = sp(frame, T.cierre + 4, fps, 13, 120);
  return (
    <group position={[0, Math.sin(frame * 0.06) * 0.05, 0]} rotation={[-0.08, Math.sin((frame - T.cierre) * 0.045) * 0.45, 0]} scale={e}>
      <Placa3D lado={2.1} textura={PLACAS.negro} />
    </group>
  );
};
const Cierre: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width} = useVideoConfig();
  if (frame < T.cierre) return null;
  const fondo = interpolate(frame, [T.cierre, T.cierre + 12], [0, 0.92], {extrapolateRight: 'clamp'});
  const boton = sp(frame, T.cierre + 6, fps, 12, 170);
  const url = sp(frame, T.url, fps, 12, 170);
  const precios = sp(frame, T.precios - 2, fps, 12, 170);
  const valen = sp(frame, T.valen, fps, 10, 220);
  const rebote = Math.abs(Math.sin((frame - T.cierre) * 0.16)) * 26;
  return (
    <>
      <AbsoluteFill style={{backgroundColor: `rgba(7,9,14,${fondo})`}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse 50% 30% at 50% 50%, ${CELESTE}2a, transparent 70%)`, opacity: fondo}} />
      <div style={{position: 'absolute', top: 230, left: 40, right: 40, textAlign: 'center', opacity: url, translate: `0px ${(1 - url) * -30}px`}}>
        <div style={{display: 'inline-block', padding: '18px 34px', borderRadius: 30, background: 'rgba(11,15,26,.95)', boxShadow: `0 0 0 4px ${CELESTE}`, ...letra(62), textTransform: 'none', letterSpacing: '-0.02em'}}>
          coloznfc.com<span style={{color: CELESTE}}>/revender</span>
        </div>
      </div>
      <div style={{position: 'absolute', top: 400, left: 40, right: 40, textAlign: 'center', opacity: precios, scale: 0.9 + precios * 0.1}}>
        <Renglon tam={74}>Precios</Renglon>
        <Renglon tam={104} clave>mayoristas</Renglon>
      </div>
      <AbsoluteFill style={{top: 660, height: 600}}>
        <ThreeCanvas width={width} height={600} camera={{fov: 30, position: [0, 0, 6.2]}}>
          <ambientLight intensity={0.9} />
          <directionalLight position={[2, 3, 4]} intensity={1.6} />
          <directionalLight position={[-3, 1, 2]} intensity={0.6} color="#cfe0ff" />
          <PlacaGira />
        </ThreeCanvas>
      </AbsoluteFill>
      {/* hasta cuándo valen */}
      <div style={{position: 'absolute', top: 1180, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: Math.min(1, valen * 1.3), scale: 0.6 + valen * 0.4, rotate: '-3deg'}}>
        <div style={{padding: '14px 30px', borderRadius: 18, background: COLOR.dorado, ...letra(52), color: COLOR.negro, WebkitTextStroke: '0px', textShadow: 'none'}}>Hasta el 30/11</div>
      </div>
      <div style={{position: 'absolute', top: 1320, left: 0, right: 0, textAlign: 'center', opacity: boton, translate: `0px ${(1 - boton) * 30}px`}}>
        <Renglon tam={72}>Tocá el botón</Renglon>
      </div>
      <svg width={120} height={150} viewBox="0 0 120 150" style={{position: 'absolute', left: 480, top: 1430 + rebote, opacity: boton}}>
        <path d="M60 10 V120 M18 82 L60 128 L102 82" stroke={COLOR.negro} strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M60 10 V120 M18 82 L60 128 L102 82" stroke={CELESTE} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </>
  );
};

// ---------- El video ----------
const CLAVES = [
  'plata', 'extra', 'placas', '20.000', 'ganancia', 'reseñas', 'Google', 'celu', 'QR', 'momento', 'negocio', 'primero', 'bodegón', '87', 'mes',
  'todo', 'diseño', 'imprimir', 'chip', 'pruebo', 'listas', 'panel', 'dos', 'segundos', 'local', 'guía', 'gratis', 'vender', 'cantidad', 'placa',
];
const PALABRAS = V.subtitulos([11]);

const SONIDOS: [number, string, number][] = [
  [T.mesa, 'whoosh', 0.15],
  [T.pesos, 'cha-ching', 0.13],
  [T.fila, 'whoosh', 0.14],
  [T.mapa, 'whoosh', 0.14],
  [T.bodegon, 'whoosh', 0.14],
  [T.ochenta + 2, 'ding', 0.11],
  [T.escritorio, 'whoosh', 0.14],
  ...T.tick.map((f): [number, string, number] => [f, 'tic', 0.14]),
  [T.listas, 'whoosh', 0.14],
  [T.celu + 22, 'mouse-click', 0.14],
  [T.celu + 34, 'mouse-click', 0.14],
  [T.celu + 40, 'ding', 0.12],
  [T.guia, 'page-turn', 0.14],
  [T.envio, 'whoosh', 0.14],
  [T.local, 'whoosh', 0.14],
  [T.pila, 'woosh-grave', 0.15],
  [T.veinte, 'cha-ching', 0.13],
  [T.cierre, 'whoosh', 0.18],
  [V.dice(11, 'revendo') - 3, 'tic', 0.12],
];

export const R5Reel: React.FC = () => {
  cargarFuente();
  const frame = useCurrentFrame();
  const real = frame < T.ficha || (frame >= T.escritorio && frame < T.celu && (frame < T.diseno || frame >= T.imprimir)) || (frame >= T.envio && frame < T.pila);
  return (
    <AbsoluteFill style={{backgroundColor: '#0b0f1a'}}>
      {/* las tomas reales */}
      <Toma src="crudos/10-plata.mp4" desde={0} hasta={T.mesa} />
      <Toma src="rev/r5-mesa.mp4" desde={T.mesa} hasta={T.fila} />
      <Toma src="rev/r5-fila.mp4" desde={T.fila} hasta={T.nfc} inicio={0.6} />
      <Toma src="crudos/47-nfc.mp4" desde={T.nfc} hasta={T.qr} inicio={0.3} />
      <Toma src="crudos/47-qr.mp4" desde={T.qr} hasta={T.mapa} />
      <Toma src="rev/maps.mp4" desde={T.mapa} hasta={T.bodegon} inicio={6.6} />
      <Foto src="crudos/11-barra.jpg" desde={T.bodegon} hasta={T.ficha + 2} />
      <Ficha />
      <Toma src="rev/r5-escritorio.mp4" desde={T.escritorio} hasta={T.diseno} />
      <Diseno />
      <Toma src="crudos/42n-mesa.mp4" desde={T.imprimir} hasta={T.chip} inicio={0.5} />
      <Toma src="crudos/42n-chips.mp4" desde={T.chip} hasta={T.prueba} inicio={1} />
      <Toma src="rev/r1-prueba.mp4" desde={T.prueba} hasta={T.listas} />
      <Toma src="rev/r1-hook.mp4" desde={T.listas} hasta={T.celu + 8} />
      {real && <Velo />}
      <Tareas />
      <Ganancia />
      <CeluPanel />
      <Crono />
      <Guia />
      <Toma src="rev/r5-envio.mp4" desde={T.envio} hasta={T.local} inicio={0.5} />
      <Toma src="rev/r5-local.mp4" desde={T.local} hasta={T.pila} />
      <EscenaPila />

      <Corte en={T.mesa} />
      <Corte en={T.mapa} />
      <Corte en={T.escritorio} />
      <Corte en={T.listas} />
      <Corte en={T.pila} />
      <CierreComenta desde={T.cierre} comenta={V.dice(11, 'comentá')} clave={V.dice(11, 'revendo')} sigue={V.dice(11, 'paso')} textura={PLACAS.negro} />

      <Subtitulos
        palabras={PALABRAS}
        doradas={CLAVES}
        color={CELESTE}
        y={1420}
        alturas={[
          {desde: s(T.ficha), hasta: s(T.escritorio), y: 1460},
          {desde: s(T.celu), hasta: s(T.guia), y: SUBS_CELULAR},
          {desde: s(T.guia), hasta: s(T.envio), y: 1560},
          {desde: s(T.pila), hasta: s(T.cierre), y: 1660},
        ]}
      />
      <Voz src="r5/juancarlos-reel/voz.wav" inicio={V.inicio} />
      <Sonidos lista={SONIDOS} />
    </AbsoluteFill>
  );
};
