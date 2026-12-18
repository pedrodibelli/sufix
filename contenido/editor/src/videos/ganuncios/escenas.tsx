// Escenas de los anuncios de la guía para otros países (G1 a G4, 4/11/2026). Pedro: "que se sientan atraídos por el
// producto y por la oportunidad, y ofrecerles la guía"; nada de NFC Tools ni de pegar chips. Todos los tiempos que
// reciben son frames del video (salen de la voz de Antonio, crudo-narrado.mjs). Usa las piezas del R2 (la ciudad, el
// pin, el celular) y de rev/comun (textos, placa 3D), sin tocarlas.
import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {AbsoluteFill, Easing, Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useLoader, useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {COLOR, FUENTE} from '../../coloz/marca';
import {Ciudad, EDIFICIOS, FRENTE, GEO_ESTRELLA, GEO_PLACA, Locales, Persona, Pin, Plaza} from '../r2';
import {GRIS, LINEA, PAPEL, Telefono, TINTA} from '../r2/celular';
import {CELESTE, ComentaGlobo, entre, letra, PLACAS, Placa3D, ROJO, sp, suave, VERDE} from '../rev/comun';
import tierra from '../../../public/guia/tierra.json';

const rebota = Easing.bezier(0.34, 1.56, 0.64, 1);
const FONDO = '#0b0f1a';

// ---------- Textos de pantalla ----------
export const Texto: React.FC<{tam: number; clave?: boolean; color?: string; children: React.ReactNode; style?: React.CSSProperties}> = ({tam, clave, color = CELESTE, children, style}) => (
  <div style={{...letra(tam, clave, color), ...style}}>{children}</div>
);

// el título del arranque: está desde el cuadro 0 (es la portada) y se va con la primera frase
export const Titulo: React.FC<{hasta: number; renglones: [string, number, boolean?, string?][]; top?: number}> = ({hasta, renglones, top = 330}) => {
  const f = useCurrentFrame();
  if (f >= hasta) return null;
  const sale = entre(f, hasta - 6, hasta);
  return (
    <div style={{position: 'absolute', top, left: 70, right: 70, textAlign: 'center', opacity: 1 - sale, translate: `0px ${-sale * 30}px`}}>
      {renglones.map(([t, tam, clave, color], k) => (
        <Texto key={k} tam={tam} clave={clave} color={color} style={{scale: k === 1 ? 1 + Math.sin(f * 0.18) * 0.012 : 1}}>
          {t}
        </Texto>
      ))}
    </div>
  );
};

// ---------- Fotos de clientes: cortes rápidos a pantalla completa ----------
export const FotoPlena: React.FC<{src: string; desde: number; hasta: number; pos?: string}> = ({src, desde, hasta, pos = '50% 50%'}) => {
  const f = useCurrentFrame();
  if (f < desde || f >= hasta) return null;
  return (
    <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#000'}}>
      <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, scale: interpolate(f, [desde, hasta], [1.08, 1.0])}} />
    </AbsoluteFill>
  );
};

// la grilla de clientes: entran de a una, torcidas, y se acomodan (2 filas, adentro de x 190 a 890)
export const GrillaClientes: React.FC<{desde: number; hasta: number; fotos: string[]}> = ({desde, hasta, fotos}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < desde || f >= hasta) return null;
  const W = 220, H = 300;
  const pos = fotos.length === 5 ? [[190, 400], [430, 400], [670, 400], [310, 730], [550, 730]] : [[190, 400], [430, 400], [670, 400], [190, 730], [430, 730], [670, 730]];
  return (
    <AbsoluteFill style={{backgroundColor: FONDO}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 40% at 50% 38%, ${CELESTE}24, transparent 70%)`}} />
      {fotos.map((c, k) => {
        const e = sp(f, desde + k * 3, fps, 13, 150);
        return (
          <Img
            key={c}
            src={staticFile(c)}
            style={{
              position: 'absolute', left: pos[k][0], top: pos[k][1], width: W, height: H, objectFit: 'cover', borderRadius: 22,
              boxShadow: '0 20px 50px rgba(0,0,0,.6)', border: '3px solid rgba(255,255,255,.9)', opacity: Math.min(1, e), scale: 0.55 + e * 0.45,
              rotate: `${(k % 2 ? 1 : -1) * (2 + 7 * (1 - e))}deg`, translate: `0px ${(1 - e) * 120}px`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- Los comentarios "QR" (la grabación de pantalla de Pedro, 3/11) ----------
// zoom (GH2, 12/11/2026): en el gancho el celular entero se ve chico y los comentarios no se leen; con 1,6 llena la
// pantalla y se acerca un poco más mientras dura.
export const Comentarios: React.FC<{desde: number; hasta: number; zoom?: number}> = ({desde, hasta, zoom = 1}) => {
  const f = useCurrentFrame();
  if (f >= hasta) return null;
  const late = 1 + Math.sin(f * 0.25) * 0.03;
  const acerca = zoom === 1 ? 1 : zoom * interpolate(f, [desde, hasta], [1, 1.06], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      {/* la misma grabación, gigante y desenfocada, atrás del celular */}
      <Sequence from={desde} layout="none">
        <OffthreadVideo src={staticFile('guia/comentarios.mp4')} muted style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(26px) brightness(0.35)', scale: 1.2}} />
      </Sequence>
      {/* entra antes del cuadro 0: la portada ya lo muestra entero */}
      <AbsoluteFill style={{scale: acerca, transformOrigin: '50% 42%'}}>
        <Telefono desde={desde - 16} hasta={hasta} color={CELESTE} fondo={0} papel="#000" blanca>
          <Sequence from={desde} layout="none">
            <OffthreadVideo src={staticFile('guia/comentarios.mp4')} muted style={{position: 'absolute', left: 0, top: 58, width: 532, height: 1084}} />
          </Sequence>
        </Telefono>
      </AbsoluteFill>
      {/* el contador: desde el cuadro 0 dice +700 (es la portada) */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1130, textAlign: 'center', scale: late}}>
        <span style={{display: 'inline-block', fontFamily: FUENTE, fontWeight: 900, fontSize: 92, letterSpacing: -2, color: '#0b1a33', background: CELESTE, padding: '6px 40px 10px', borderRadius: 70, boxShadow: `0 20px 60px rgba(0,0,0,.6), 0 0 50px ${CELESTE}66`}}>
          +700 «QR»
        </span>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Las hojas de la guía: se pasan como un libro ----------
// Pedro, 4/11/2026: "estás regalando la información". De cada hoja se lee solo el título (hasta qué parte de la hoja,
// medido en cada una); el resto va desenfocado, con un candado. La tapa (0) va entera.
const NITIDO: Record<number, number> = {0: 1, 11: 0.15, 2: 0.15, 5: 0.165, 7: 0.13, 8: 0.165, 9: 0.1, 10: 0.165, 14: 0.155, 20: 0.165, 39: 0.37};
const HojaCensurada: React.FC<{p: number; W: number; H: number}> = ({p, W, H}) => {
  const src = staticFile(`guia/hojas/${String(p).padStart(2, '0')}.png`);
  const n = NITIDO[p] ?? 0.2;
  if (n >= 1) return <Img src={src} style={{width: W, height: H}} />;
  return (
    <div style={{position: 'relative', width: W, height: H, overflow: 'hidden', background: '#fff'}}>
      <Img src={src} style={{position: 'absolute', inset: 0, width: W, height: H, filter: 'blur(7px)', scale: 1.03}} />
      <AbsoluteFill style={{background: 'rgba(255,255,255,.18)'}} />
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H * n + 14, overflow: 'hidden', WebkitMaskImage: 'linear-gradient(#000 calc(100% - 12px), transparent)'}}>
        <Img src={src} style={{width: W, height: H}} />
      </div>
      <div style={{position: 'absolute', left: W / 2 - 46, top: H * (n + (1 - n) / 2) - 46, width: 92, height: 92, borderRadius: 46, background: 'rgba(11,15,26,.88)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 30px rgba(0,0,0,.35)'}}>
        <svg width={44} height={50} viewBox="0 0 44 50">
          <rect x={4} y={22} width={36} height={26} rx={6} fill={CELESTE} />
          <path d="M12 22 V15 A10 10 0 0 1 32 15 V22" stroke={CELESTE} strokeWidth={6} fill="none" />
        </svg>
      </div>
    </div>
  );
};

// vueltas: el frame en que se va cada hoja (la última queda). Son las hojas reales del PDF (public/guia/hojas).
export const Hojas: React.FC<{desde: number; hasta: number; paginas: number[]; vueltas: number[]; rotulo?: string}> = ({desde, hasta, paginas, vueltas, rotulo = 'Guía paso a paso'}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < desde - 2 || f >= hasta) return null;
  const W = 600, H = 849, X = 240, Y = 320;
  const entra = sp(f, desde, fps, 14, 140);
  return (
    <AbsoluteFill style={{backgroundColor: FONDO}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 55% 38% at 50% 40%, ${CELESTE}30, transparent 70%)`}} />
      <div style={{position: 'absolute', inset: 0, perspective: 2600, scale: (0.9 + entra * 0.1) * interpolate(f, [desde, hasta], [1, 1.04]), opacity: Math.min(1, entra * 1.4)}}>
        {/* la sombra del libro */}
        <div style={{position: 'absolute', left: X + 20, top: Y + 40, width: W - 40, height: H - 40, borderRadius: 16, boxShadow: '0 50px 120px rgba(0,0,0,.75)'}} />
        {/* las hojas de más abajo, para que se vea el grosor */}
        {[3, 2, 1].map((k) => (
          <div key={k} style={{position: 'absolute', left: X + k * 5, top: Y + k * 4, width: W, height: H, borderRadius: 10, background: '#e9e6de', border: '1px solid #cfcac0'}} />
        ))}
        {paginas.map((p, k) => {
          const v = vueltas[k];
          const gira = v === undefined ? 0 : entre(f, v, v + 11, Easing.inOut(Easing.cubic));
          if (gira >= 0.999) return null;
          return (
            <div
              key={p}
              style={{
                position: 'absolute', left: X, top: Y, width: W, height: H, borderRadius: 10, overflow: 'hidden', zIndex: paginas.length - k,
                transformOrigin: 'left center', transform: `rotateY(${-gira * 175}deg)`, backfaceVisibility: 'hidden',
                boxShadow: `0 ${4 + gira * 30}px ${20 + gira * 40}px rgba(0,0,0,${0.25 + gira * 0.3})`,
              }}
            >
              <HojaCensurada p={p} W={W} H={H} />
              <div style={{position: 'absolute', inset: 0, background: `linear-gradient(90deg, rgba(0,0,0,${gira * 0.45}), rgba(0,0,0,0))`}} />
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: Y + H + 46, textAlign: 'center', opacity: entre(f, desde + 6, desde + 14)}}>
        <span style={{display: 'inline-block', fontFamily: FUENTE, fontWeight: 900, fontSize: 40, letterSpacing: 1, textTransform: 'uppercase', color: '#0b1a33', background: CELESTE, padding: '10px 28px', borderRadius: 40}}>{rotulo}</span>
      </div>
    </AbsoluteFill>
  );
};

// ---------- El cierre: la guía, los 10 QR de regalo, USD 27 y la flecha al botón ----------
const DIEZ = [PLACAS.bn, PLACAS.negro, PLACAS.instagram, PLACAS.bn, PLACAS.whatsapp, PLACAS.negro, PLACAS.bn, PLACAS.instagram, PLACAS.negro, PLACAS.whatsapp];
// comenta (los reels, 4/11/2026): en lugar de "Tocá el botón", "Comentá GUÍA y te paso el link"; toca = "Comentá"
export const Cierre10: React.FC<{desde: number; regalo: number; toca: number; comenta?: {clave: number; sigue: number}}> = ({desde, regalo, toca, comenta}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < desde) return null;
  const fondo = entre(f, desde, desde + 8);
  const titulo = sp(f, desde, fps, 14, 170);
  const precio = sp(f, regalo + 16, fps, 9, 200);
  const boton = sp(f, toca, fps, 12, 170);
  const rebote = Math.abs(Math.sin((f - toca) * 0.16)) * 26;
  const T = 136, G = 16, X0 = 540 - (5 * T + 4 * G) / 2;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{backgroundColor: FONDO, opacity: fondo}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 30% at 50% 36%, ${CELESTE}2e, transparent 70%)`, opacity: fondo}} />
      <div style={{position: 'absolute', top: 330, left: 60, right: 60, textAlign: 'center', opacity: titulo, translate: `0px ${(1 - titulo) * 40}px`}}>
        <Texto tam={70}>La guía +</Texto>
        <Texto tam={96} clave>10 QR de regalo</Texto>
      </div>
      {DIEZ.map((src, k) => {
        const e = sp(f, regalo - 2 + k * 2, fps, 11, 170);
        const fila = Math.floor(k / 5), col = k % 5;
        return (
          <Img
            key={k}
            src={staticFile(src)}
            style={{
              position: 'absolute', left: X0 + col * (T + G), top: 580 + fila * (T + G), width: T, height: T, borderRadius: 12,
              boxShadow: '0 14px 30px rgba(0,0,0,.6)', opacity: f < regalo - 2 + k * 2 ? 0 : Math.min(1, e * 1.3),
              translate: `0px ${(1 - e) * -260}px`, rotate: `${(1 - e) * (k % 2 ? 24 : -24)}deg`,
            }}
          />
        );
      })}
      <div style={{position: 'absolute', top: 905, left: 0, right: 0, textAlign: 'center', opacity: f < regalo + 16 ? 0 : 1, scale: 0.6 + precio * 0.4}}>
        <Texto tam={150}>USD <span style={{color: CELESTE}}>27</span></Texto>
      </div>
      {comenta ? <ComentaGlobo comenta={toca} clave={comenta.clave} sigue={comenta.sigue} palabra="GUÍA" abajo="y te paso el link" top={1150} /> : null}
      <div style={{position: 'absolute', top: 1150, left: 0, right: 0, textAlign: 'center', opacity: comenta || f < toca ? 0 : boton, translate: `0px ${(1 - boton) * 30}px`}}>
        <Texto tam={70}>Tocá el botón</Texto>
        <Texto tam={70} clave>de acá abajo</Texto>
      </div>
      <svg width={120} height={150} viewBox="0 0 120 150" style={{position: 'absolute', left: 480, top: 1360 + rebote, opacity: comenta || f < toca ? 0 : boton}}>
        <path d="M60 10 V120 M18 82 L60 128 L102 82" stroke={COLOR.negro} strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M60 10 V120 M18 82 L60 128 L102 82" stroke={CELESTE} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </AbsoluteFill>
  );
};

// ---------- Google Maps: el que tiene más reseñas sube al primer puesto (va adentro de <Telefono>) ----------
const Estrellas: React.FC<{nota: number; tam?: number; pulso?: number}> = ({nota, tam = 22, pulso = 0}) => (
  <span style={{display: 'inline-flex', gap: 2, verticalAlign: 'middle', scale: 1 + pulso * 0.25}}>
    {[0, 1, 2, 3, 4].map((k) => {
      const lleno = Math.max(0, Math.min(1, nota - k));
      return (
        <svg key={k} width={tam} height={tam} viewBox="0 0 24 24">
          <defs>
            <linearGradient id={`e${k}-${Math.round(nota * 10)}`}>
              <stop offset={lleno} stopColor="#fbbc04" />
              <stop offset={lleno} stopColor="#dadce0" />
            </linearGradient>
          </defs>
          <path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z" fill={`url(#e${k}-${Math.round(nota * 10)})`} />
        </svg>
      );
    })}
  </span>
);

const LOCALES_MAPS = [
  {nombre: 'La Esquina', nota: 4.4, n: 128, tipo: 'Restaurante · 350 m'},
  {nombre: 'Don Pepe', nota: 4.3, n: 96, tipo: 'Restaurante · 500 m'},
  {nombre: 'El Patio', nota: 4.5, n: 74, tipo: 'Restaurante · 700 m'},
  {nombre: 'Tu negocio', nota: 4.6, n: 21, tipo: 'Restaurante · 400 m', tuyo: true},
  {nombre: 'Sabores', nota: 4.1, n: 35, tipo: 'Restaurante · 900 m'},
];
export const PantallaMaps: React.FC<{desde: number; estrellas: number; sube: number; clientes: number; busqueda?: string}> = ({desde, estrellas, sube, clientes, busqueda = 'restaurantes cerca de mí'}) => {
  const f = useCurrentFrame();
  const escribe = Math.round(busqueda.length * entre(f, desde + 2, desde + 12));
  const pulso = interpolate(f, [estrellas - 2, estrellas + 4, estrellas + 14], [0, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const u = entre(f, sube, sube + 26, Easing.inOut(Easing.cubic));
  const n = Math.round(21 + (164 - 21) * entre(f, sube - 6, sube + 22));
  const lugar = (k: number) => (k === 3 ? 3 - 3 * u : k < 3 ? k + u : k);
  const ALTO = 150, Y0 = 250;
  return (
    <div style={{position: 'absolute', inset: 0, background: PAPEL}}>
      {/* la barra de búsqueda */}
      <div style={{position: 'absolute', top: 84, left: 26, right: 26, height: 70, borderRadius: 35, background: '#fff', boxShadow: '0 4px 14px rgba(0,0,0,.12)', display: 'flex', alignItems: 'center', gap: 14, padding: '0 24px', fontSize: 25, color: TINTA}}>
        <svg width={28} height={28} viewBox="0 0 24 24"><circle cx={10} cy={10} r={6.5} stroke={GRIS} strokeWidth={2.4} fill="none" /><path d="M15 15l5 5" stroke={GRIS} strokeWidth={2.4} strokeLinecap="round" /></svg>
        <span>{busqueda.slice(0, escribe)}<span style={{opacity: f < desde + 18 && Math.floor(f / 8) % 2 ? 1 : 0}}>|</span></span>
      </div>
      <div style={{position: 'absolute', top: 178, left: 30, fontSize: 15, fontWeight: 800, letterSpacing: 1, padding: '6px 12px', borderRadius: 20, background: '#ece9e1', color: GRIS}}>DATOS DE EJEMPLO</div>
      {LOCALES_MAPS.map((l, k) => {
        const aparece = entre(f, desde + 6 + k * 3, desde + 13 + k * 3);
        const y = Y0 + lugar(k) * ALTO;
        const tuyo = !!l.tuyo;
        const brillo = tuyo ? entre(f, sube - 4, sube + 6) : 0;
        return (
          <div
            key={l.nombre}
            style={{
              position: 'absolute', left: 18, right: 18, top: y, height: ALTO - 12, borderRadius: 22, padding: '18px 22px', boxSizing: 'border-box',
              background: '#fff', border: `${tuyo ? 3 : 1}px solid ${tuyo ? CELESTE : LINEA}`, opacity: aparece, translate: `${(1 - aparece) * 40}px 0px`,
              boxShadow: tuyo ? `0 10px 30px ${CELESTE}${Math.round(40 + brillo * 80).toString(16)}` : 'none', zIndex: tuyo ? 3 : 1,
              scale: tuyo ? 1 + Math.sin(Math.PI * u) * 0.05 : 1,
            }}
          >
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
              <span style={{fontWeight: 800, fontSize: 30, letterSpacing: -0.5, color: tuyo ? '#1a56c4' : TINTA}}>{l.nombre}</span>
              <span style={{fontSize: 20, fontWeight: 800, color: GRIS}}>#{Math.round(lugar(k)) + 1}</span>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: 8, marginTop: 8, fontSize: 22, color: GRIS}}>
              <b style={{color: TINTA}}>{l.nota.toFixed(1).replace('.', ',')}</b>
              <Estrellas nota={l.nota} pulso={pulso} />
              <span style={{fontWeight: tuyo ? 900 : 400, color: tuyo && u > 0 ? '#1a56c4' : GRIS}}>({tuyo ? n : l.n})</span>
            </div>
            <div style={{fontSize: 19, color: GRIS, marginTop: 6}}>{l.tipo}</div>
          </div>
        );
      })}
      {/* los clientes: muñequitos que entran al primero */}
      {[0, 1, 2, 3, 4, 5].map((k) => {
        const t = entre(f, clientes + k * 3, clientes + k * 3 + 14, Easing.out(Easing.cubic));
        if (t <= 0) return null;
        return (
          <svg key={k} width={34} height={44} viewBox="0 0 34 44" style={{position: 'absolute', left: 300 + k * 34, top: interpolate(t, [0, 1], [1100, Y0 + 92]), opacity: interpolate(t, [0, 0.2, 1], [0, 1, 1]), zIndex: 5}}>
            <circle cx={17} cy={10} r={8} fill={VERDE} />
            <path d="M3 42 C3 26 31 26 31 42 Z" fill={VERDE} />
          </svg>
        );
      })}
    </div>
  );
};

// ---------- Los pasos para dejar una reseña, que se aplastan en uno ----------
export const Pasos: React.FC<{desde: number; hasta: number; pasos: [string, number][]; aplasta: number}> = ({desde, hasta, pasos, aplasta}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < desde || f >= hasta) return null;
  const junta = entre(f, aplasta, aplasta + 9, Easing.in(Easing.cubic));
  const uno = sp(f, aplasta + 8, fps, 10, 180);
  const H = 140, G = 26, Y0 = 400;
  const centro = Y0 + ((pasos.length - 1) * (H + G)) / 2;
  return (
    <AbsoluteFill style={{backgroundColor: FONDO}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 40% at 50% 38%, ${ROJO}1a, transparent 70%)`, opacity: 1 - junta}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 40% at 50% 38%, ${CELESTE}30, transparent 70%)`, opacity: junta}} />
      {pasos.map(([texto, en], k) => {
        const e = sp(f, en - 3, fps, 13, 190);
        if (f < en - 3) return null;
        const y = Y0 + k * (H + G);
        return (
          <div
            key={k}
            style={{
              position: 'absolute', left: 190, width: 700, top: y + (centro - y) * junta, height: H, borderRadius: 26, boxSizing: 'border-box',
              background: '#161c2c', border: '2px solid #2b3550', display: 'flex', alignItems: 'center', gap: 26, padding: '0 30px',
              opacity: Math.min(1, e) * (1 - junta), scale: (0.8 + e * 0.2) * (1 - junta * 0.4), translate: `0px ${(1 - e) * 60}px`,
            }}
          >
            <div style={{width: 76, height: 76, borderRadius: 38, background: '#2b3550', color: '#fff', fontFamily: FUENTE, fontWeight: 900, fontSize: 42, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{k + 1}</div>
            <div style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 48, color: '#fff', textTransform: 'uppercase', letterSpacing: -0.5}}>{texto}</div>
          </div>
        );
      })}
      {f >= aplasta + 8 && (
        <div
          style={{
            position: 'absolute', left: 90, width: 900, top: centro - 110, height: 320, borderRadius: 40, boxSizing: 'border-box',
            background: CELESTE, display: 'flex', alignItems: 'center', gap: 30, padding: '0 34px', scale: 0.5 + uno * 0.5, opacity: Math.min(1, uno * 1.5),
            boxShadow: `0 30px 80px rgba(0,0,0,.6), 0 0 80px ${CELESTE}77`,
          }}
        >
          <Img src={staticFile(PLACAS.negro)} style={{width: 240, height: 240, borderRadius: 22, boxShadow: '0 10px 24px rgba(0,0,0,.4)'}} />
          <div style={{fontFamily: FUENTE, fontWeight: 900, color: '#0b1a33', textTransform: 'uppercase', lineHeight: 1.02}}>
            <div style={{fontSize: 48, opacity: 0.75}}>Un solo paso</div>
            <div style={{fontSize: 74, letterSpacing: -1.5}}>Acercás el celu</div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Lo que cuesta hacerla y a cuánto se vende ----------
const IconoChip: React.FC = () => (
  <svg width={150} height={150} viewBox="0 0 150 150">
    <circle cx={75} cy={75} r={70} fill="#f4f2ec" />
    {[0, 1, 2, 3, 4, 5].map((k) => (
      <circle key={k} cx={75} cy={75} r={60 - k * 8} fill="none" stroke="#c47a2c" strokeWidth={3} />
    ))}
    <rect x={64} y={64} width={22} height={22} fill="#1b1b1f" />
  </svg>
);
const IconoCinta: React.FC = () => (
  <svg width={150} height={150} viewBox="0 0 150 150">
    <circle cx={75} cy={75} r={62} fill="#d9d4c7" />
    <circle cx={75} cy={75} r={30} fill={FONDO} />
    <circle cx={75} cy={75} r={30} fill="none" stroke="#b9b3a3" strokeWidth={6} />
    <path d="M128 98 L146 104 L140 122 L120 112 Z" fill="#d9d4c7" />
  </svg>
);
export const Costo: React.FC<{desde: number; hasta: number; cuesta: number; siete: number; vende: number; precio: number}> = ({desde, hasta, cuesta, siete, vende, precio}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < desde || f >= hasta) return null;
  const items: [React.ReactNode, string][] = [
    [<IconoChip key="c" />, 'Chip'],
    [<Img key="p" src={staticFile(PLACAS.bn)} style={{width: 150, height: 150, borderRadius: 14}} />, 'Placa'],
    [<IconoCinta key="t" />, 'Cinta'],
  ];
  const total = sp(f, siete - 4, fps, 10, 200);
  const venta = sp(f, precio - 4, fps, 9, 200);
  const flecha = entre(f, vende - 2, vende + 10, suave);
  return (
    <AbsoluteFill style={{backgroundColor: FONDO}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 34% at 50% 36%, ${CELESTE}26, transparent 70%)`}} />
      <div style={{position: 'absolute', top: 360, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 14}}>
        {items.map(([icono, nombre], k) => {
          const e = sp(f, Math.min(cuesta, desde + 4) + k * 5, fps, 12, 180);
          return (
            <React.Fragment key={nombre}>
              {k > 0 && <span style={{...letra(70), opacity: Math.min(1, e)}}>+</span>}
              <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, opacity: Math.min(1, e), scale: 0.6 + e * 0.4, translate: `0px ${(1 - e) * -80}px`}}>
                <div style={{width: 215, height: 215, borderRadius: 32, background: '#161c2c', border: '2px solid #2b3550', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{icono}</div>
                <span style={letra(42)}>{nombre}</span>
              </div>
            </React.Fragment>
          );
        })}
      </div>
      <div style={{position: 'absolute', top: 690, left: 0, right: 0, textAlign: 'center', opacity: f < siete - 4 ? 0 : 1, scale: 0.6 + total * 0.4}}>
        <Texto tam={64}>Hacerla cuesta</Texto>
        <Texto tam={104}>menos de <span style={{color: CELESTE}}>USD 7</span></Texto>
      </div>
      {/* la flecha que sube */}
      <svg width={90} height={110} viewBox="0 0 90 110" style={{position: 'absolute', left: 495, top: 930, opacity: flecha, translate: `0px ${(1 - flecha) * 30}px`}}>
        <path d="M45 100 V14 M12 44 L45 10 L78 44" stroke={COLOR.negro} strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M45 100 V14 M12 44 L45 10 L78 44" stroke={VERDE} strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div style={{position: 'absolute', top: 1060, left: 0, right: 0, textAlign: 'center', opacity: f < precio - 4 ? 0 : 1, scale: 0.6 + venta * 0.4}}>
        <Texto tam={64}>Se vende a</Texto>
        <Texto tam={124} clave color={VERDE}>USD 25 a 30</Texto>
      </div>
    </AbsoluteFill>
  );
};

// ---------- La placa por dentro: el chip y la placa impresa ----------
const texChip = () => {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const g = c.getContext('2d')!;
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
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};
const PlacaYChip: React.FC<{desde: number; separa: number; junta: number}> = ({desde, separa, junta}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const chip = useMemo(texChip, []);
  const L = 2.3;
  const prof = (3 / 110) * L;
  const entra = sp(f, desde, fps, 14, 120);
  const abre = entre(f, separa - 4, separa + 12, suave) * (1 - entre(f, junta, junta + 12, suave));
  const gira = interpolate(f, [desde, junta + 20], [0.5, -0.35]);
  return (
    <group rotation={[-0.18, gira + abre * 0.35, 0]} scale={entra}>
      <group position={[-abre * 0.9, abre * 0.35, abre * 0.5]}>
        <Placa3D lado={L} textura={PLACAS.negro} />
      </group>
      <mesh position={[abre * 1.25, -abre * 0.45, -prof / 2 - 0.02 - abre * 1.1]} rotation={[0, Math.PI, 0]}>
        <circleGeometry args={[0.62, 64]} />
        <meshStandardMaterial map={chip} roughness={0.5} side={THREE.DoubleSide} emissive={CELESTE} emissiveIntensity={abre * 0.25} />
      </mesh>
    </group>
  );
};
export const Capas: React.FC<{desde: number; hasta: number; chip: number; placa: number; junta: number}> = ({desde, hasta, chip, placa, junta}) => {
  const f = useCurrentFrame();
  const {width, fps} = useVideoConfig();
  if (f < desde - 2 || f >= hasta) return null;
  const rotulos: [string, number, number, number][] = [
    ['Chip NFC', chip, 1200, 1],
    ['Placa impresa', placa, 330, -1],
  ];
  const sale = entre(f, junta, junta + 8);
  return (
    <AbsoluteFill style={{backgroundColor: FONDO}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 55% 36% at 50% 45%, ${CELESTE}28, transparent 70%)`}} />
      <AbsoluteFill style={{top: 440, height: 760}}>
        <ThreeCanvas width={width} height={760} camera={{fov: 34, position: [0, 0.1, 5.6]}}>
          <ambientLight intensity={0.8} />
          <directionalLight position={[3, 4, 5]} intensity={1.7} color="#fff4e6" />
          <directionalLight position={[-4, -1, -3]} intensity={0.9} color={CELESTE} />
          <PlacaYChip desde={desde} separa={chip} junta={junta} />
        </ThreeCanvas>
      </AbsoluteFill>
      {rotulos.map(([t, en, y]) => {
        const e = sp(f, en, fps, 13, 180);
        if (f < en) return null;
        return (
          <div key={t} style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', opacity: Math.min(1, e) * (1 - sale), translate: `0px ${(1 - e) * 24}px`}}>
            <Texto tam={64} clave>{t}</Texto>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- El globo: los países donde ya se venden (con los continentes de Natural Earth) ----------
const RADIO = 2.2;
const D = Math.PI / 180;
const punto = (lat: number, lon: number, r = RADIO) => new THREE.Vector3(Math.cos(lat * D) * Math.sin(lon * D), Math.sin(lat * D), Math.cos(lat * D) * Math.cos(lon * D)).multiplyScalar(r);
export const PAISES = {
  us: {lat: 39, lon: -98, nombre: 'EE. UU.'},
  mx: {lat: 22, lon: -102, nombre: 'MÉXICO'},
  co: {lat: 4.6, lon: -74, nombre: 'COLOMBIA'},
  pe: {lat: -9.5, lon: -75, nombre: 'PERÚ'},
  cl: {lat: -31, lon: -71, nombre: 'CHILE'},
  es: {lat: 40, lon: -3.7, nombre: 'ESPAÑA'},
  ec: {lat: -1.8, lon: -78.2, nombre: 'ECUADOR'},
  ar: {lat: -34.6, lon: -58.4, nombre: 'ARGENTINA'},
  // Chile más al norte (Antofagasta), para cuando va junto con Argentina y los carteles no se pisan (RM1, 17/11/2026)
  clNorte: {lat: -23.6, lon: -70.4, nombre: 'CHILE'},
};
type Pais = keyof typeof PAISES;
export type Foco = {f: number; lat: number; lon: number; zoom?: number};

const rotar = (focos: Foco[], f: number) => {
  let i = 0;
  while (i < focos.length - 2 && f > focos[i + 1].f) i++;
  const a = focos[i], b = focos[i + 1] ?? focos[i];
  const x = b === a ? 0 : Easing.inOut(Easing.cubic)(interpolate(f, [a.f, b.f], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  return {lat: a.lat + (b.lat - a.lat) * x, lon: a.lon + (b.lon - a.lon) * x, zoom: (a.zoom ?? 1) + ((b.zoom ?? 1) - (a.zoom ?? 1)) * x};
};

const lienzo = (texto: string, fondo: string, tinta: string) => {
  const c = document.createElement('canvas');
  c.width = 640;
  c.height = 150;
  const g = c.getContext('2d')!;
  g.font = `900 92px "Inter Tight", Arial, sans-serif`;
  const w = Math.min(620, g.measureText(texto).width + 70);
  g.fillStyle = fondo;
  g.beginPath();
  g.roundRect((640 - w) / 2, 10, w, 130, 65);
  g.fill();
  g.fillStyle = tinta;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(texto, 320, 80);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

const Tierra: React.FC = () => {
  const ref = useRef<THREE.InstancedMesh>(null);
  const puntos = tierra as [number, number][];
  useLayoutEffect(() => {
    const m = new THREE.Object3D();
    puntos.forEach(([lat, lon], k) => {
      m.position.copy(punto(lat, lon, RADIO + 0.005));
      m.updateMatrix();
      ref.current!.setMatrixAt(k, m.matrix);
    });
    ref.current!.instanceMatrix.needsUpdate = true;
  }, [puntos]);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, puntos.length]}>
      <sphereGeometry args={[0.019, 6, 6]} />
      <meshBasicMaterial color="#8fb0ea" toneMapped={false} />
    </instancedMesh>
  );
};

const PinGlobo: React.FC<{lat: number; lon: number; en: number; color?: string}> = ({lat, lon, en, color}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const n = punto(lat, lon, 1).normalize();
  const q = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), n), [lat, lon]);
  const qa = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), n), [lat, lon]);
  if (f < en) return null;
  const e = sp(f, en, fps, 9, 190);
  const onda = ((f - en) % 30) / 30;
  return (
    <>
      <group position={punto(lat, lon, RADIO).toArray()} quaternion={q} scale={0.3 * e}>
        {color ? (
          <group>
            <mesh position={[0, 0.62, 0]}>
              <sphereGeometry args={[0.42, 24, 24]} />
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.6} />
            </mesh>
            <mesh position={[0, 0.2, 0]} rotation={[Math.PI, 0, 0]}>
              <coneGeometry args={[0.3, 0.62, 24]} />
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.6} />
            </mesh>
          </group>
        ) : (
          <Pin escala={1} />
        )}
      </group>
      <mesh position={punto(lat, lon, RADIO + 0.01).toArray()} quaternion={qa} scale={0.05 + onda * 0.35}>
        <ringGeometry args={[0.8, 1, 48]} />
        <meshBasicMaterial color={color ?? CELESTE} transparent opacity={(1 - onda) * 0.9} toneMapped={false} side={THREE.DoubleSide} />
      </mesh>
    </>
  );
};

// el cartel con el nombre del país: afuera del globo que gira, siempre de frente
const Cartel: React.FC<{p: THREE.Vector3; en: number; texto: string; color?: string; tinta?: string}> = ({p, en, texto, color = '#ffffff', tinta = '#0b1a33'}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tex = useMemo(() => lienzo(texto, color, tinta), [texto, color, tinta]);
  if (f < en || p.z < 0.4) return null;
  const e = sp(f, en + 3, fps, 11, 190);
  return (
    <mesh position={[p.x, p.y + 0.4, p.z + 0.6]} scale={0.78 * e} renderOrder={10}>
      <planeGeometry args={[1.6, 0.375]} />
      <meshBasicMaterial map={tex} transparent depthTest={false} toneMapped={false} />
    </mesh>
  );
};

const Arco: React.FC<{de: Pais; a: Pais; desde: number; hasta: number}> = ({de, a, desde, hasta}) => {
  const f = useCurrentFrame();
  const u = entre(f, desde, hasta, Easing.inOut(Easing.cubic));
  const A = punto(PAISES[de].lat, PAISES[de].lon, 1), B = punto(PAISES[a].lat, PAISES[a].lon, 1);
  const curva = useMemo(() => new THREE.CatmullRomCurve3(Array.from({length: 40}, (_, k) => {
    const t = k / 39;
    return A.clone().lerp(B, t).normalize().multiplyScalar(RADIO * (1 + 0.35 * Math.sin(Math.PI * t)));
  })), [de, a]);
  const tubo = useMemo(() => new THREE.TubeGeometry(curva, 120, 0.022, 8, false), [curva]);
  tubo.setDrawRange(0, Math.floor(u * 120) * 8 * 6);
  if (f < desde) return null;
  const caja = curva.getPoint(Math.min(0.999, u));
  return (
    <>
      <mesh geometry={tubo}>
        <meshBasicMaterial color={ROJO} toneMapped={false} />
      </mesh>
      <mesh position={caja.toArray()} rotation={[f * 0.05, f * 0.07, 0]}>
        <boxGeometry args={[0.32, 0.24, 0.26]} />
        <meshStandardMaterial color="#c99a60" roughness={0.9} />
      </mesh>
    </>
  );
};

export const Globo: React.FC<{
  desde: number; hasta: number; focos: Foco[]; pines: [Pais, number][]; arco?: {de: Pais; a: Pais; desde: number; hasta: number};
  children?: React.ReactNode; extra?: React.ReactNode;
}> = ({desde, hasta, focos, pines, arco, children, extra}) => {
  const f = useCurrentFrame();
  const {width, height, fps} = useVideoConfig();
  if (f < desde - 2 || f >= hasta) return null;
  const {lat, lon, zoom} = rotar(focos, f);
  const entra = sp(f, desde, fps, 14, 110);
  const eu = new THREE.Euler(lat * D, -lon * D, 0, 'XYZ');
  return (
    <AbsoluteFill style={{backgroundColor: '#070a12'}}>
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 50%, ${CELESTE}26, transparent 52%)`}} />
      <ThreeCanvas width={width} height={height} camera={{fov: 40, position: [0, 0, 12.2]}}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[-4, 3, 6]} intensity={1.3} color="#cfe0ff" />
        <group scale={(0.85 + entra * 0.15) * zoom}>
          <group rotation={eu}>
            <mesh>
              <sphereGeometry args={[RADIO - 0.01, 64, 64]} />
              <meshStandardMaterial color="#0e1830" roughness={0.9} />
            </mesh>
            <Tierra />
            {pines.map(([p, en]) => (
              <PinGlobo key={p} lat={PAISES[p].lat} lon={PAISES[p].lon} en={en} color={p === 'ar' ? COLOR.dorado : undefined} />
            ))}
            {arco && <Arco {...arco} />}
            {extra}
          </group>
          {pines.map(([p, en]) => (
            <Cartel key={p} p={punto(PAISES[p].lat, PAISES[p].lon, RADIO).applyEuler(eu)} en={en} texto={PAISES[p].nombre} color={p === 'ar' ? COLOR.dorado : '#ffffff'} />
          ))}
        </group>
      </ThreeCanvas>
      {children}
    </AbsoluteFill>
  );
};

// muchos puntos que se prenden sobre la tierra de una zona (G5, 7/11/2026: "allá ya está en todos lados"); van como
// extra adentro del Globo. caja: [lat mín, lat máx, lon mín, lon máx]; salen de los puntos de tierra reales.
export const Enjambre: React.FC<{desde: number; hasta: number; caja: [number, number, number, number]; n: number; color?: string; tam?: number}> = ({desde, hasta, caja, n, color = CELESTE, tam = 0.05}) => {
  const f = useCurrentFrame();
  const lista = useMemo(() => {
    const [a, b, c, d] = caja;
    const dentro = (tierra as [number, number][]).filter(([la, lo]) => la >= a && la <= b && lo >= c && lo <= d);
    return dentro.map((p, k) => ({p, r: Math.abs((Math.sin(k * 12.9898 + p[0]) * 43758.5453) % 1)})).sort((x, y) => x.r - y.r).slice(0, n);
  }, [caja, n]);
  if (f < desde) return null;
  return (
    <>
      {lista.map(({p}, k) => {
        const en = desde + (hasta - desde) * Math.pow(k / Math.max(1, lista.length - 1), 0.8);
        const e = interpolate(f, [en, en + 5], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: rebota});
        if (e <= 0) return null;
        return (
          <mesh key={k} position={punto(p[0], p[1], RADIO + 0.03).toArray()} scale={e * (1 + Math.sin((f + k * 5) * 0.2) * 0.15)}>
            <sphereGeometry args={[tam, 10, 10]} />
            <meshBasicMaterial color={color} toneMapped={false} />
          </mesh>
        );
      })}
    </>
  );
};

// la comparación del envío: la tarjeta cuesta poco, el envío crece y se pone rojo
export const Envio: React.FC<{desde: number; caro: number; top?: number}> = ({desde, caro, top = 1180}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < desde) return null;
  const e = sp(f, desde, fps, 13, 170);
  const crece = entre(f, desde + 8, caro + 6, Easing.out(Easing.cubic));
  const rojo = entre(f, caro - 4, caro + 4);
  const tiembla = f >= caro && f < caro + 12 ? Math.sin((f - caro) * 2.4) * 8 : 0;
  const fila = (nombre: string, ancho: number, color: string, extra?: React.CSSProperties) => (
    <div style={{display: 'flex', alignItems: 'center', gap: 22, height: 96}}>
      <span style={{...letra(44), width: 270, textAlign: 'right'}}>{nombre}</span>
      <div style={{height: 70, width: ancho, borderRadius: 18, background: color, ...extra}} />
    </div>
  );
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top, opacity: Math.min(1, e), translate: `0px ${(1 - e) * 40}px`}}>
      {fila('La tarjeta', 90, '#e8e6e1')}
      {fila('El envío', 90 + crece * 420, rojo > 0.5 ? ROJO : '#e8e6e1', {translate: `${tiembla}px 0px`, boxShadow: rojo > 0.5 ? `0 0 40px ${ROJO}88` : 'none'})}
    </div>
  );
};

// ---------- La ciudad del R2, con cámara propia ----------
type V3 = [number, number, number];
export type Pose = {f: number; p: V3; t: V3; fov: number; e?: (x: number) => number};
const pose = (claves: Pose[], f: number) => {
  let i = 0;
  while (i < claves.length - 2 && f > claves[i + 1].f) i++;
  const a = claves[i], b = claves[i + 1] ?? claves[i];
  const x = b === a ? 0 : (b.e ?? ((v: number) => v))(interpolate(f, [a.f, b.f], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const mez = (u: number[], v: number[]) => u.map((n, k) => n + (v[k] - n) * x) as V3;
  return {p: mez(a.p, b.p), t: mez(a.t, b.t), fov: a.fov + (b.fov - a.fov) * x};
};
const CamaraCiudad: React.FC<{claves: Pose[]}> = ({claves}) => {
  const f = useCurrentFrame();
  const camera = useThree((st) => st.camera) as THREE.PerspectiveCamera;
  const {p, t, fov} = pose(claves, f);
  camera.position.set(...p);
  camera.fov = fov;
  camera.updateProjectionMatrix();
  camera.lookAt(...t);
  return null;
};

export const EscenaCiudad: React.FC<{desde: number; hasta: number; claves: Pose[]; children?: React.ReactNode; encima?: React.ReactNode}> = ({desde, hasta, claves, children, encima}) => {
  const f = useCurrentFrame();
  const {width, height} = useVideoConfig();
  if (f < desde - 2 || f >= hasta) return null;
  return (
    <AbsoluteFill>
      <ThreeCanvas width={width} height={height} camera={{fov: 40, near: 0.3, far: 500}}>
        <color attach="background" args={['#0d1322']} />
        <fog attach="fog" args={['#0d1322', 90, 210]} />
        <hemisphereLight args={['#6273a6', '#1a1410', 0.85]} />
        <directionalLight position={[-30, 38, 26]} color="#ffb27a" intensity={1.35} />
        <CamaraCiudad claves={claves} />
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[400, 400]} />
          <meshStandardMaterial color="#12141b" roughness={1} />
        </mesh>
        <Ciudad />
        <Plaza />
        <Locales />
        {children}
      </ThreeCanvas>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 50%, rgba(0,0,0,.5) 100%)'}} />
      {encima}
    </AbsoluteFill>
  );
};

// cinco estrellas arriba de la cabeza, de frente a la cámara: aparecen y después se apagan y caen
const ORO = new THREE.Color(COLOR.dorado);
const GRISE = new THREE.Color('#55555b');
const EstrellasCabeza: React.FC<{escala: number; apagadas: number}> = ({escala, apagadas}) => {
  const f = useCurrentFrame();
  const camera = useThree((st) => st.camera);
  const gris = Math.min(1, apagadas / 0.3);
  const cae = Math.max(0, (apagadas - 0.25) / 0.75);
  return (
    <group position={[0, 1.62, 0]} quaternion={camera.quaternion.clone()} scale={1.5 * escala}>
      {[-2, -1, 0, 1, 2].map((i) => {
        const propia = Math.min(1, Math.max(0, cae * 1.6 - (i + 2) * 0.12));
        return (
          <mesh key={i} geometry={GEO_ESTRELLA} position={[i * 0.22 + i * propia * 0.08, Math.sin(f * 0.25 + i) * 0.02 * (1 - gris) - propia * propia * 1.1, 0]} rotation={[0, 0, propia * (i % 2 ? 2.4 : -2.0)]} scale={1 - propia * 0.35}>
            <meshBasicMaterial color={ORO.clone().lerp(GRISE, gris)} toneMapped={false} transparent opacity={1 - propia * 0.9} />
          </mesh>
        );
      })}
    </group>
  );
};

// la gente que sale del café contenta (con sus estrellas) y se va sin dejar la reseña
const SALEN = [
  {dx: 0.93, dz: 0.36, k: 1, d: 0},
  {dx: -0.9, dz: 0.43, k: 4, d: 9},
  {dx: 0.5, dz: 0.86, k: 6, d: 18},
];
export const GenteSale: React.FC<{sale: number; apaga: number}> = ({sale, apaga}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <>
      {SALEN.map((g, k) => {
        const t = f - (sale + g.d);
        if (t < 0) return null;
        const v = 0.03;
        return (
          <group key={k}>
            <Persona x={0.85 + g.dx * t * v} z={FRENTE + 0.25 + g.dz * t * v} rumbo={Math.atan2(g.dx, g.dz)} paso={t * 0.34} k={g.k} />
            <group position={[0.85 + g.dx * t * v, 0.18, FRENTE + 0.25 + g.dz * t * v]}>
              <EstrellasCabeza escala={sp(f, sale + g.d + 6, fps, 12, 160)} apagadas={entre(f, apaga + k * 5, apaga + k * 5 + 34)} />
            </group>
          </group>
        );
      })}
    </>
  );
};

// pines que caen sobre los edificios (los negocios que la podrían tener), de a uno y cada vez más rápido
const PINES = (() => {
  const lista = EDIFICIOS.filter((e) => Math.abs(e.x) <= 31 && e.z >= -34 && e.z <= 26 && !(Math.abs(e.x) < 6 && Math.abs(e.z) < 6));
  return lista.map((e, k) => ({...e, r: Math.sin(k * 12.9898) * 43758.5453 % 1})).sort((a, b) => a.r - b.r).slice(0, 46);
})();
export const PinesCiudad: React.FC<{desde: number; hasta: number}> = ({desde, hasta}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <>
      {PINES.map((p, k) => {
        const en = Math.round(desde + (hasta - desde) * Math.pow(k / (PINES.length - 1), 0.7));
        if (f < en) return null;
        const e = sp(f, en, fps, 8, 180);
        return (
          <group key={k} position={[p.x, p.h + 0.3 + Math.sin((f + k * 7) * 0.1) * 0.15, p.z]}>
            <Pin escala={2.6 * e} />
          </group>
        );
      })}
    </>
  );
};

// los negocios del barrio: puntos grises en cada frente y muy pocos con su placa (celestes)
const NEGOCIOS = Array.from({length: 700}, (_, k) => {
  const r = (n: number) => Math.abs((Math.sin(k * 91.3 + n * 17.7) * 43758.5453) % 1);
  const i = Math.floor(r(1) * 9) - 4, j = Math.floor(r(2) * 9) - 4;
  const lado = Math.floor(r(3) * 4);
  const u = (r(4) - 0.5) * 9;
  const b = 4.85;
  const [dx, dz] = lado === 0 ? [u, b] : lado === 1 ? [u, -b] : lado === 2 ? [b, u] : [-b, u];
  return {x: i * 14 + dx, z: j * 14 + dz, d: r(5) * 22};
});
export const PuntosNegocios: React.FC<{desde: number; tienen: number}> = ({desde, tienen}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ref = useRef<THREE.InstancedMesh>(null);
  const t = f - desde;
  useLayoutEffect(() => {
    if (!ref.current) return;
    const m = new THREE.Object3D();
    NEGOCIOS.forEach((l, k) => {
      const u = Math.max(0, Math.min(1, (t - l.d) / 6));
      m.position.set(l.x, 0.6, l.z);
      m.scale.setScalar(u === 0 ? 0.0001 : Easing.out(Easing.back(2))(u));
      m.updateMatrix();
      ref.current!.setMatrixAt(k, m.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  }, [t]);
  // el que sale primero: un solo pin y su zona, que se marca alrededor
  const e = sp(f, tienen, fps, 9, 170);
  const zona = sp(f, tienen + 6, fps, 14, 90);
  const late = 1 + Math.sin((f - tienen) * 0.15) * 0.03;
  return (
    <>
      <instancedMesh ref={ref} args={[undefined, undefined, NEGOCIOS.length]}>
        <sphereGeometry args={[0.55, 10, 10]} />
        <meshBasicMaterial color="#8d93a3" toneMapped={false} />
      </instancedMesh>
      {f >= tienen && (
        <group position={[2, 0.3, -6]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} scale={zona * late} renderOrder={5}>
            <circleGeometry args={[12, 64]} />
            <meshBasicMaterial color={CELESTE} transparent opacity={0.22} toneMapped={false} depthWrite={false} depthTest={false} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} scale={zona * late} renderOrder={5}>
            <ringGeometry args={[11.3, 12, 64]} />
            <meshBasicMaterial color={CELESTE} transparent opacity={0.95} toneMapped={false} depthWrite={false} depthTest={false} />
          </mesh>
          <group position={[0, 10, 0]}>
            <Pin escala={6 * e} />
          </group>
        </group>
      )}
    </>
  );
};

// ---------- Íconos de rubros (2D): restaurante, peluquería, gimnasio, veterinaria ----------
const RUBROS: Record<string, React.ReactNode> = {
  restaurantes: <path d="M30 14 V46 M24 14 V26 Q24 32 30 32 Q36 32 36 26 V14 M50 14 Q42 18 42 32 H50 V66 M30 46 V66" stroke="#0b1a33" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />,
  peluquerias: (
    <g stroke="#0b1a33" strokeWidth={5} fill="none" strokeLinecap="round">
      <circle cx={26} cy={56} r={8} /><circle cx={54} cy={56} r={8} /><path d="M31 50 L56 14 M49 50 L24 14" />
    </g>
  ),
  gimnasios: <path d="M14 40 H66 M20 28 V52 M26 24 V56 M54 24 V56 M60 28 V52" stroke="#0b1a33" strokeWidth={6} fill="none" strokeLinecap="round" />,
  veterinarias: (
    <g fill="#0b1a33">
      <ellipse cx={40} cy={52} rx={13} ry={11} /><circle cx={24} cy={36} r={6} /><circle cx={34} cy={26} r={6} /><circle cx={46} cy={26} r={6} /><circle cx={56} cy={36} r={6} />
    </g>
  ),
};
export const Rubros: React.FC<{lista: [keyof typeof RUBROS, number][]; hasta: number}> = ({lista, hasta}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f >= hasta) return null;
  const pos = [[250, 430], [830, 520], [290, 760], [790, 820]];
  return (
    <>
      {lista.map(([r, en], k) => {
        if (f < en - 2) return null;
        const e = sp(f, en - 2, fps, 9, 200);
        return (
          <div key={r} style={{position: 'absolute', left: pos[k][0] - 75, top: pos[k][1] - 75, width: 150, height: 150, borderRadius: 75, background: CELESTE, boxShadow: `0 20px 50px rgba(0,0,0,.55), 0 0 40px ${CELESTE}88`, display: 'flex', alignItems: 'center', justifyContent: 'center', scale: e, translate: `0px ${Math.sin((f + k * 9) * 0.12) * 6}px`}}>
            <svg width={92} height={92} viewBox="0 0 80 80">{RUBROS[r]}</svg>
          </div>
        );
      })}
    </>
  );
};

// el globito "¡Después te dejo la reseña!" (2D, arriba del que sale)
export const Globito: React.FC<{desde: number; hasta: number; tacha: number}> = ({desde, hasta, tacha}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f >= hasta) return null;
  const e = desde <= 0 ? 1 : sp(f, desde, fps, 10, 190);
  const raya = entre(f, tacha, tacha + 10, Easing.out(Easing.cubic));
  return (
    <div style={{position: 'absolute', left: 140, right: 140, top: 360, scale: e, opacity: 1 - entre(f, hasta - 6, hasta)}}>
      <div style={{position: 'relative', background: '#fff', borderRadius: 44, padding: '34px 40px', boxShadow: '0 30px 70px rgba(0,0,0,.55)', textAlign: 'center'}}>
        <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 62, lineHeight: 1.05, color: '#0b1a33', letterSpacing: -1, textTransform: 'uppercase'}}>
          ¡Después te dejo la <span style={{color: '#1a56c4'}}>reseña</span>!
        </div>
        <div style={{position: 'absolute', left: 60, top: '52%', height: 12, borderRadius: 6, background: ROJO, width: `${raya * 82}%`, rotate: '-4deg'}} />
        <svg width={70} height={50} viewBox="0 0 70 50" style={{position: 'absolute', left: '50%', marginLeft: -35, bottom: -46}}>
          <path d="M0 0 H70 L30 50 Z" fill="#fff" />
        </svg>
      </div>
    </div>
  );
};

// ---------- El contador grande (G3: "en mi primer mes vendí más de 700 dólares"), arriba de las fotos ----------
export const Contador: React.FC<{desde: number; hasta: number; arranca: number; llega: number; valor: number; arriba: string; prefijo?: string}> = ({desde, hasta, arranca, llega, valor, arriba, prefijo = '+USD '}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < desde || f >= hasta) return null;
  const e = sp(f, desde, fps, 13, 170);
  const n = Math.round(valor * entre(f, arranca, llega, Easing.out(Easing.cubic)));
  const golpe = sp(f, llega, fps, 8, 260);
  return (
    <>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 30% at 50% 40%, rgba(5,7,12,.82), rgba(5,7,12,.35) 75%)'}} />
      <div style={{position: 'absolute', top: 520, left: 0, right: 0, textAlign: 'center', opacity: Math.min(1, e), translate: `0px ${(1 - e) * 30}px`}}>
        <Texto tam={62}>{arriba}</Texto>
        <div style={{...letra(190, true, VERDE), lineHeight: 1, marginTop: 10, scale: f >= llega ? 0.94 + golpe * 0.06 : 1}}>
          {prefijo}
          {n}
        </div>
      </div>
    </>
  );
};

// ---------- El precio de la guía (G3b y G3c): "por solo USD 27", o el ancla de USD 1.000 que se tacha ----------
export const Precio: React.FC<{desde: number; hasta: number; precio: number; ancla?: {texto: string; tacha: number}}> = ({desde, hasta, precio, ancla}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < desde || f >= hasta) return null;
  const tapa = sp(f, desde, fps, 13, 140);
  const sale = sp(f, precio, fps, 9, 200);
  const raya = ancla ? entre(f, ancla.tacha, ancla.tacha + 8, Easing.out(Easing.cubic)) : 0;
  const se = ancla ? entre(f, precio - 4, precio + 6) : 0;
  return (
    <AbsoluteFill style={{backgroundColor: FONDO}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 34% at 50% 34%, ${CELESTE}2a, transparent 70%)`}} />
      {/* la tapa de la guía, flotando de costado */}
      <div style={{position: 'absolute', left: 540 - 210, top: 320, width: 420, height: 420, perspective: 1600}}>
        <Img
          src={staticFile('guia/tapa.jpg')}
          style={{width: 420, height: 420, borderRadius: 26, boxShadow: '0 40px 90px rgba(0,0,0,.65)', opacity: Math.min(1, tapa * 1.3), transform: `rotateY(${-16 + Math.sin(f * 0.05) * 5}deg) rotateX(4deg) translateY(${(1 - tapa) * 80 + Math.sin(f * 0.08) * 6}px)`}}
        />
      </div>
      {ancla && (
        <div style={{position: 'absolute', top: 820, left: 0, right: 0, textAlign: 'center', opacity: 1 - se, scale: 1 - se * 0.3, translate: `0px ${-se * 60}px`}}>
          <span style={{position: 'relative', display: 'inline-block'}}>
            <Texto tam={150}>{ancla.texto}</Texto>
            <span style={{position: 'absolute', left: -10, top: '50%', height: 18, borderRadius: 9, background: ROJO, width: `calc(${raya * 100}% + 20px)`, rotate: '-6deg', boxShadow: `0 0 20px ${ROJO}88`}} />
          </span>
        </div>
      )}
      {!ancla && (
        <div style={{position: 'absolute', top: 800, left: 0, right: 0, textAlign: 'center', opacity: tapa}}>
          <Texto tam={70}>Por solo</Texto>
        </div>
      )}
      <div style={{position: 'absolute', top: ancla ? 830 : 880, left: 0, right: 0, textAlign: 'center', opacity: f < precio ? 0 : Math.min(1, sale * 1.4), scale: 0.5 + sale * 0.5}}>
        <Texto tam={190} clave>USD 27</Texto>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Una sola tarjeta vendida paga la guía ----------
export const UnaPaga: React.FC<{desde: number; hasta: number; tarjeta: number; guia: number; pagada: number}> = ({desde, hasta, tarjeta, guia, pagada}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < desde || f >= hasta) return null;
  const a = sp(f, tarjeta, fps, 12, 170);
  const b = sp(f, guia, fps, 12, 170);
  const ok = sp(f, pagada, fps, 9, 220);
  const tarjetaUI = (img: React.ReactNode, nombre: string, precio: string, color: string, e: number, x: number) => (
    <div style={{position: 'absolute', left: x, top: 380, width: 380, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, whiteSpace: 'nowrap', opacity: Math.min(1, e), scale: 0.7 + e * 0.3, translate: `0px ${(1 - e) * 60}px`}}>
      {img}
      <span style={letra(54)}>{nombre}</span>
      <span style={letra(60, true, color)}>{precio}</span>
    </div>
  );
  return (
    <AbsoluteFill style={{backgroundColor: FONDO}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 34% at 50% 34%, ${VERDE}1f, transparent 70%)`}} />
      {tarjetaUI(<Img src={staticFile(PLACAS.bn)} style={{width: 310, height: 310, borderRadius: 26, boxShadow: '0 20px 50px rgba(0,0,0,.6)'}} />, '1 tarjeta', 'USD 25 a 30', VERDE, a, 70)}
      {tarjetaUI(
        <div style={{position: 'relative'}}>
          <Img src={staticFile('guia/tapa.jpg')} style={{width: 310, height: 310, borderRadius: 26, boxShadow: '0 20px 50px rgba(0,0,0,.6)'}} />
          {f >= pagada && (
            <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <div style={{width: 150, height: 150, borderRadius: 75, background: VERDE, display: 'flex', alignItems: 'center', justifyContent: 'center', scale: ok, boxShadow: `0 0 50px ${VERDE}99`}}>
                <svg width={90} height={90} viewBox="0 0 90 90"><path d="M18 47 L37 65 L72 26" stroke="#0b1a33" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
            </div>
          )}
        </div>,
        'La guía', 'USD 27', CELESTE, b, 630,
      )}
      {/* la flecha de la tarjeta a la guía */}
      <svg width={120} height={60} viewBox="0 0 120 60" style={{position: 'absolute', left: 480, top: 505, opacity: b}}>
        <path d="M8 30 H100 M78 10 L104 30 L78 50" stroke={COLOR.negro} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 30 H100 M78 10 L104 30 L78 50" stroke="#ffffff" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div style={{position: 'absolute', top: 1000, left: 0, right: 0, textAlign: 'center', opacity: f < pagada ? 0 : Math.min(1, ok), scale: 0.7 + ok * 0.3}}>
        <Texto tam={72}>Ya pagaste</Texto>
        <Texto tam={96} clave color={VERDE}>la guía</Texto>
      </div>
    </AbsoluteFill>
  );
};

export {GEO_PLACA, TINTA, LINEA, PAPEL, GRIS};
