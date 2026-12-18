// Lo que comparten los 5 videos de la guía del 11/11/2026 ("gh": la historia de Pedro y lo que mejor anduvo, cada uno
// en versión reel de prueba de Instagram y anuncio de la campaña de la guía). Pedro: "contar un poco la historia, muy
// resumida, empecé a hacer esto… no las puedo enviar al exterior… hice una guía". Piezas nuevas de acá:
//   Rec (el "● REC" del Día 1 sobre la cámara rápida) · TomaTramos (una toma con la velocidad atada a la voz, sin
//   cámara lenta) · Gris (la toma pierde el color) · Sello (una palabra que cae como un sello) · Cuenta (+80) ·
//   Punto (el número de cada consejo) · Destino (adónde lleva el QR) · FeedTikTok (el celu con un video) ·
//   Rotulo (el rubro abajo de cada foto) · CierreGuia (10 QR, USD 27 cuando lo dice, y el reel o el botón).
import React from 'react';
import {AbsoluteFill, Easing, Freeze, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLOR, FUENTE} from '../../coloz/marca';
import {Telefono} from '../r2/celular';
import {CELESTE, ComentaGlobo, entre, FPS, letra, ROJO, sp, VERDE} from '../rev/comun';
import {Texto} from '../ganuncios/escenas';

const FONDO = '#0b0f1a';
export const ORO = COLOR.dorado;

// ---------- "● REC  DÍA 1": la cámara del primer día (la toma es del 26/9/2026) ----------
export const Rec: React.FC<{desde: number; hasta: number; texto?: string; fecha?: string}> = ({desde, hasta, texto = 'DÍA 1', fecha = '26/09/2026'}) => {
  const f = useCurrentFrame();
  if (f < desde || f >= hasta) return null;
  const e = entre(f, desde, desde + 5);
  const titila = Math.floor((f - desde) / 15) % 2 === 0;
  return (
    <div style={{position: 'absolute', left: 90, top: 1240, opacity: e, fontFamily: FUENTE, display: 'flex', flexDirection: 'column', gap: 6, textShadow: '0 3px 10px rgba(0,0,0,.7)'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
        <span style={{width: 26, height: 26, borderRadius: 13, background: ROJO, opacity: titila ? 1 : 0.15, boxShadow: `0 0 18px ${ROJO}`}} />
        <span style={{fontSize: 46, fontWeight: 800, color: '#fff', letterSpacing: 2}}>REC</span>
        <span style={{fontSize: 46, fontWeight: 800, color: ORO, letterSpacing: 2, marginLeft: 10}}>{texto}</span>
      </div>
      <span style={{fontSize: 30, fontWeight: 600, color: '#fff', opacity: 0.85, letterSpacing: 3, fontVariantNumeric: 'tabular-nums'}}>{fecha}</span>
    </div>
  );
};

// ---------- una toma cuya velocidad la manda la voz: anclas = [segundo de la toma, frame del video] ----------
// Entre dos anclas corre a la velocidad que haga falta. Si un tramo tuviera que ir más lento que la toma (min), va a
// esa velocidad y se queda quieto en su último cuadro hasta el ancla siguiente (nunca cámara lenta).
export const TomaTramos: React.FC<{src: string; anclas: [number, number][]; min?: number; filtro?: string}> = ({src, anclas, min = 1, filtro}) => (
  <>
    {anclas.slice(0, -1).map(([a, fa], k) => {
      const [b, fb] = anclas[k + 1];
      const dur = fb - fa;
      if (dur <= 0) return null;
      const quiere = ((b - a) * FPS) / dur;
      const rate = Math.max(min, quiere);
      const corre = Math.min(dur, Math.round(((b - a) * FPS) / rate));
      const estilo: React.CSSProperties = {width: '100%', height: '100%', objectFit: 'cover', filter: filtro};
      return (
        <React.Fragment key={k}>
          <Sequence from={fa} durationInFrames={corre}>
            <OffthreadVideo src={staticFile(src)} muted startFrom={Math.round(a * FPS)} playbackRate={rate} style={estilo} />
          </Sequence>
          {corre < dur && (
            <Sequence from={fa + corre} durationInFrames={dur - corre}>
              <Freeze frame={0}>
                <OffthreadVideo src={staticFile(src)} muted startFrom={Math.max(0, Math.round(b * FPS) - 1)} style={estilo} />
              </Freeze>
            </Sequence>
          )}
        </React.Fragment>
      );
    })}
  </>
);

// ---------- la toma pierde el color ("Pero tengo un problema") ----------
export const Gris: React.FC<{desde: number; hasta: number; children: React.ReactNode}> = ({desde, hasta, children}) => {
  const f = useCurrentFrame();
  const g = entre(f, desde, desde + 4);
  const tiembla = f >= desde && f < desde + 10 ? Math.sin((f - desde) * 2.2) * 10 * (1 - (f - desde) / 10) : 0;
  return <AbsoluteFill style={{filter: f >= desde && f < hasta ? `grayscale(${g}) brightness(${1 - g * 0.25})` : undefined, translate: `${tiembla}px 0px`}}>{children}</AbsoluteFill>;
};

// ---------- una palabra que cae como un sello, torcida, con borde ----------
export const Sello: React.FC<{en: number; hasta: number; texto: string; color?: string; top?: number; tam?: number; rot?: number; chico?: string}> = ({en, hasta, texto, color = ROJO, top = 760, tam = 132, rot = -7, chico}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < en - 1 || f >= hasta) return null;
  const e = sp(f, en - 1, fps, 11, 260);
  const sale = entre(f, hasta - 5, hasta);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: Math.min(1, e * 2) * (1 - sale)}}>
      {chico && <div style={{...letra(56), marginBottom: 14, opacity: e}}>{chico}</div>}
      <div
        style={{
          ...letra(tam), color: '#fff', WebkitTextStroke: 'none', textShadow: 'none',
          background: color, padding: '6px 38px 14px', borderRadius: 22, rotate: `${rot}deg`, scale: 2.1 - e * 1.1,
          boxShadow: `0 0 0 8px ${COLOR.negro}, 0 0 60px ${color}aa, 0 24px 50px rgba(0,0,0,.6)`,
        }}
      >
        {texto}
      </div>
    </div>
  );
};

// ---------- el contador grande: "+80" y abajo qué es ----------
export const Cuenta: React.FC<{desde: number; hasta: number; llega: number; valor: number; abajo: string; color?: string; top?: number}> = ({desde, hasta, llega, valor, abajo, color = ORO, top = 520}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < desde || f >= hasta) return null;
  const e = sp(f, desde, fps, 13, 170);
  const n = Math.round(valor * Math.pow(entre(f, desde, llega), 0.6));
  const golpe = sp(f, llega, fps, 8, 260);
  return (
    <>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 70% 28% at 50% ${((top + 160) / 1920) * 100}%, rgba(5,7,12,.8), rgba(5,7,12,0) 75%)`}} />
      <div style={{position: 'absolute', top, left: 0, right: 0, textAlign: 'center', opacity: Math.min(1, e), translate: `0px ${(1 - e) * 30}px`}}>
        <div style={{...letra(230, true, color), lineHeight: 1, scale: f >= llega ? 0.92 + golpe * 0.08 : 1}}>+{n}</div>
        <Texto tam={64}>{abajo}</Texto>
      </div>
    </>
  );
};

// ---------- el número de cada consejo ("3 cosas que aprendí") ----------
export const Punto: React.FC<{en: number; hasta: number; n: number; titulo: string; top?: number}> = ({en, hasta, n, titulo, top = 330}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < en - 2 || f >= hasta) return null;
  const e = sp(f, en - 2, fps, 10, 220);
  const t = sp(f, en + 4, fps, 13, 170);
  const sale = entre(f, hasta - 5, hasta);
  return (
    <div style={{position: 'absolute', top, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 28, opacity: 1 - sale}}>
      <div style={{width: 150, height: 150, borderRadius: 75, background: ORO, display: 'flex', alignItems: 'center', justifyContent: 'center', scale: e, rotate: `${(1 - e) * -90}deg`, boxShadow: `0 0 0 8px ${COLOR.negro}, 0 0 50px ${ORO}88`}}>
        <span style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 110, color: COLOR.negro, lineHeight: 1}}>{n}</span>
      </div>
      <div style={{...letra(84), opacity: Math.min(1, t * 1.4), translate: `${(1 - t) * 60}px 0px`, maxWidth: 640}}>{titulo}</div>
    </div>
  );
};

// ---------- adónde lleva el QR (o el chip): una pastilla arriba que cambia cuando cambia el destino ----------
export const Destino: React.FC<{desde: number; hasta: number; pasos: {en: number; que: string; a: string}[]; top?: number}> = ({desde, hasta, pasos, top = 330}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < desde || f >= hasta) return null;
  const actual = [...pasos].reverse().find((p) => f >= p.en) ?? pasos[0];
  const cambio = sp(f, actual.en, fps, 10, 220);
  const e = sp(f, desde, fps, 13, 170);
  return (
    <div style={{position: 'absolute', top, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: Math.min(1, e), translate: `0px ${(1 - e) * -40}px`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, background: 'rgba(10,12,18,.9)', border: `3px solid ${ORO}`, borderRadius: 60, padding: '14px 34px', boxShadow: '0 20px 50px rgba(0,0,0,.55)', fontFamily: FUENTE}}>
        <span style={{fontSize: 48, fontWeight: 800, color: '#fff'}}>{actual.que}</span>
        <svg width={56} height={30} viewBox="0 0 56 30"><path d="M4 15 H46 M34 4 L48 15 L34 26" stroke={ORO} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <span style={{fontSize: 48, fontWeight: 800, color: ORO, display: 'inline-block', scale: 0.7 + cambio * 0.3, opacity: Math.min(1, cambio * 1.5)}}>{actual.a}</span>
      </div>
    </div>
  );
};

// ---------- el celu con un video que pasa, como en el feed ----------
const Icono: React.FC<{d: string; n: string; top: number}> = ({d, n, top}) => (
  <div style={{position: 'absolute', right: 14, top, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, color: '#fff', fontFamily: FUENTE, fontWeight: 700, fontSize: 20, textShadow: '0 2px 6px rgba(0,0,0,.6)'}}>
    <svg width={58} height={58} viewBox="0 0 24 24" fill="#fff" style={{filter: 'drop-shadow(0 2px 4px rgba(0,0,0,.5))'}}><path d={d} /></svg>
    {n}
  </div>
);
const CORAZON = 'M12 21s-7.5-4.6-9.6-9.3C.9 8.2 3 4.5 6.6 4.5c2.1 0 3.6 1.2 5.4 3.1 1.8-1.9 3.3-3.1 5.4-3.1 3.6 0 5.7 3.7 4.2 7.2C19.5 16.4 12 21 12 21z';
const GLOBO = 'M12 3C6.5 3 2 6.8 2 11.5c0 2.6 1.4 4.9 3.6 6.5L5 21.5l4.1-2.2c.9.2 1.9.3 2.9.3 5.5 0 10-3.8 10-8.5S17.5 3 12 3z';
const FLECHA = 'M14 4l8 8-8 8v-5C8 15 4.5 17 2 21c.8-6 4-11 12-12V4z';
export const FeedTikTok: React.FC<{desde: number; hasta: number; src: string; inicio?: number; tapa?: number}> = ({desde, hasta, src, inicio = 0, tapa = 0}) => {
  const f = useCurrentFrame();
  if (f >= hasta) return null;
  const late = 1 + Math.sin(f * 0.3) * 0.06;
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <Sequence from={desde} layout="none">
        <OffthreadVideo src={staticFile(src)} muted startFrom={Math.round(inicio * FPS)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: `blur(26px) brightness(${0.4 - tapa * 0.2})`, scale: 1.2}} />
      </Sequence>
      <Telefono desde={desde - 16} hasta={hasta} color={CELESTE} fondo={0} papel="#000" blanca>
        <Sequence from={desde} layout="none">
          <OffthreadVideo src={staticFile(src)} muted startFrom={Math.round(inicio * FPS)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
        </Sequence>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(rgba(0,0,0,.35), rgba(0,0,0,0) 18%, rgba(0,0,0,0) 70%, rgba(0,0,0,.55))'}} />
        <div style={{position: 'absolute', top: 74, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 28, fontFamily: FUENTE, fontWeight: 700, fontSize: 26, color: '#fff'}}>
          <span style={{opacity: 0.6}}>Siguiendo</span>
          <span style={{borderBottom: '3px solid #fff', paddingBottom: 4}}>Para ti</span>
        </div>
        <div style={{scale: late, transformOrigin: '90% 52%'}}>
          <Icono d={CORAZON} n="48,2 K" top={560} />
        </div>
        <Icono d={GLOBO} n="1.209" top={680} />
        <Icono d={FLECHA} n="3.411" top={800} />
        <div style={{position: 'absolute', left: 24, bottom: 70, right: 110, fontFamily: FUENTE, color: '#fff', textShadow: '0 2px 6px rgba(0,0,0,.6)'}}>
          <div style={{fontSize: 26, fontWeight: 800}}>Tarjetas NFC para reseñas</div>
          <div style={{fontSize: 22, opacity: 0.85, marginTop: 4}}>Apoyás el celu y listo ⭐⭐⭐⭐⭐</div>
        </div>
      </Telefono>
    </AbsoluteFill>
  );
};

// ---------- "las diseñé yo": los cuatro diseños reales caen en una grilla de 2 x 2 ----------
export const Disenos: React.FC<{desde: number; hasta: number}> = ({desde, hasta}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < desde || f >= hasta) return null;
  const fondo = entre(f, desde, desde + 5);
  const L = 330, G = 30, X0 = 540 - L - G / 2, Y0 = 560;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{backgroundColor: FONDO, opacity: fondo}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse 55% 30% at 50% 45%, ${ORO}26, transparent 70%)`, opacity: fondo}} />
      {[DISENOS.negro, DISENOS.bn, DISENOS.instagram, DISENOS.whatsapp].map((src, k) => {
        const en = desde + 2 + k * 4;
        const e = sp(f, en, fps, 11, 180);
        return (
          <Img
            key={src}
            src={staticFile(src)}
            style={{
              position: 'absolute', left: X0 + (k % 2) * (L + G), top: Y0 + Math.floor(k / 2) * (L + G), width: L, height: L, borderRadius: 22,
              boxShadow: '0 24px 50px rgba(0,0,0,.65)', opacity: f < en ? 0 : Math.min(1, e * 1.4),
              translate: `0px ${(1 - e) * -200}px`, rotate: `${(1 - e) * (k % 2 ? 18 : -18)}deg`, scale: 0.8 + e * 0.2,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- el rubro abajo de cada foto de cliente ----------
export const Rotulo: React.FC<{en: number; hasta: number; texto: string; top?: number}> = ({en, hasta, texto, top = 1250}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < en || f >= hasta) return null;
  const e = sp(f, en, fps, 11, 220);
  return (
    <div style={{position: 'absolute', top, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{...letra(70), color: COLOR.negro, WebkitTextStroke: 'none', textShadow: 'none', background: ORO, padding: '8px 34px 12px', borderRadius: 18, scale: 0.6 + e * 0.4, opacity: Math.min(1, e * 2), boxShadow: '0 18px 40px rgba(0,0,0,.5)'}}>{texto}</div>
    </div>
  );
};

// ---------- el cierre: la guía + 10 QR de regalo, USD 27 cuando lo dice, y "Comentá GUÍA" (reel) o el botón (anuncio) ----------
// los diseños de hoy, los que recibe el que compra la guía (español latino, con el QR de ejemplo a coloznfc.com y
// 'Powered by COLOZ NFC'; los de PLACAS son los viejos, sin QR y con 'NFC Solutions')
export const DISENOS = Object.fromEntries(['bn', 'negro', 'instagram', 'whatsapp', 'azul', 'bordo', 'dorado', 'verde'].map((k) => [k, `gh/disenos/${k}.jpg`])) as Record<string, string>;
const DIEZ = ['bn', 'negro', 'instagram', 'dorado', 'whatsapp', 'azul', 'bn', 'bordo', 'negro', 'verde'].map((k) => DISENOS[k]);
// Pedro (11/11/2026): el final del G6d "Depende de vos" ("y encima trae 10 QR de regalo, si los vendés son otros 200
// dólares") en los cinco, "más intuitivo que les conviene". Arriba la guía y USD 27, abajo los 10 QR que caen, cada uno
// con su "+20" y el "+USD 200" que cuenta, y al final "Comentá GUÍA" (reel) o el botón (anuncio).
export const CierreGuia: React.FC<{desde: number; precio: number; regalo: number; vendes: number; llega: number; toca: number; comenta?: {clave: number; sigue: number}}> = ({desde, precio, regalo, vendes, llega, toca, comenta}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < desde) return null;
  const fondo = entre(f, desde, desde + 8);
  const titulo = sp(f, desde, fps, 14, 170);
  const p = sp(f, precio - 3, fps, 9, 200);
  const r = sp(f, regalo - 4, fps, 12, 180);
  const total = sp(f, vendes, fps, 12, 180);
  const n = Math.round(200 * entre(f, vendes, llega, Easing.out(Easing.cubic)));
  const golpe = sp(f, llega, fps, 8, 260);
  const boton = sp(f, toca, fps, 12, 170);
  const rebote = Math.abs(Math.sin((f - toca) * 0.16)) * 26;
  const T = 136, G = 16, X0 = 540 - (5 * T + 4 * G) / 2, Y0 = 650;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{backgroundColor: FONDO, opacity: fondo}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 30% at 50% 36%, ${CELESTE}2e, transparent 70%)`, opacity: fondo}} />
      <div style={{position: 'absolute', top: 320, left: 60, right: 60, textAlign: 'center', opacity: titulo, translate: `0px ${(1 - titulo) * 40}px`}}>
        <Texto tam={64}>La guía</Texto>
        <div style={{opacity: f < precio - 3 ? 0 : 1, scale: 0.6 + p * 0.4}}>
          <Texto tam={132}>USD <span style={{color: CELESTE}}>27</span></Texto>
        </div>
      </div>
      <div style={{position: 'absolute', top: 565, left: 0, right: 0, textAlign: 'center', opacity: f < regalo - 4 ? 0 : Math.min(1, r * 1.3), translate: `0px ${(1 - r) * 24}px`}}>
        <Texto tam={56} clave>+ 10 QR de regalo</Texto>
      </div>
      {DIEZ.map((src, k) => {
        const e = sp(f, regalo - 2 + k * 2, fps, 11, 170);
        const b = sp(f, vendes + k * 2, fps, 10, 220);
        const fila = Math.floor(k / 5), col = k % 5;
        const x = X0 + col * (T + G), y = Y0 + fila * (T + G);
        return (
          <React.Fragment key={k}>
            <Img
              src={staticFile(src)}
              style={{
                position: 'absolute', left: x, top: y, width: T, height: T, borderRadius: 12,
                boxShadow: '0 14px 30px rgba(0,0,0,.6)', opacity: f < regalo - 2 + k * 2 ? 0 : Math.min(1, e * 1.3),
                translate: `0px ${(1 - e) * -260}px`, rotate: `${(1 - e) * (k % 2 ? 24 : -24)}deg`,
              }}
            />
            <div style={{position: 'absolute', left: x + T - 62, top: y - 18, padding: '4px 12px', borderRadius: 20, background: VERDE, color: '#06210f', fontFamily: FUENTE, fontWeight: 900, fontSize: 28, opacity: f < vendes + k * 2 ? 0 : Math.min(1, b), scale: 0.5 + b * 0.5, boxShadow: '0 6px 16px rgba(0,0,0,.5)'}}>
              +20
            </div>
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', top: 975, left: 0, right: 0, textAlign: 'center', opacity: f < vendes ? 0 : Math.min(1, total), translate: `0px ${(1 - total) * 30}px`}}>
        <Texto tam={50}>Si los vendés</Texto>
        <div style={{...letra(130, true, VERDE), lineHeight: 1, textShadow: `0 0 34px ${VERDE}66`, scale: f >= llega ? 0.94 + golpe * 0.06 : 1}}>+USD {n}</div>
      </div>
      {comenta ? <ComentaGlobo comenta={toca} clave={comenta.clave} sigue={comenta.sigue} palabra="GUÍA" abajo="y te paso el link" top={1225} /> : null}
      <div style={{position: 'absolute', top: 1225, left: 0, right: 0, textAlign: 'center', opacity: comenta || f < toca ? 0 : boton, translate: `0px ${(1 - boton) * 30}px`}}>
        <Texto tam={66}>Tocá el botón</Texto>
        <Texto tam={66} clave>de acá abajo</Texto>
      </div>
      <svg width={120} height={150} viewBox="0 0 120 150" style={{position: 'absolute', left: 480, top: 1390 + rebote, opacity: comenta || f < toca ? 0 : boton}}>
        <path d="M60 10 V120 M18 82 L60 128 L102 82" stroke={COLOR.negro} strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M60 10 V120 M18 82 L60 128 L102 82" stroke={CELESTE} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </AbsoluteFill>
  );
};

// la versión de cada video: el reel termina en "Comentá GUÍA y te paso el link", el anuncio en "Tocá el botón de acá abajo"
export type Version = 'reel' | 'anuncio';
export {VERDE, ROJO};
