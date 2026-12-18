// Las piezas del R5 "La cuenta" (4/11/2026, Pedro: "usalo de referencia") con los tiempos como parámetros, para los
// demás anuncios de revendedores. El R5 quedó cerrado con sus propias copias: este archivo no lo toca.
// Todos los tiempos son frames del video.
import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {COLOR, FUENTE} from '../../coloz/marca';
import {Activar, MisLocales, Telefono} from '../r2/celular';
import {CELESTE, ComentaGlobo, entre, letra, PLACAS, Placa3D, Renglon, sp, suave, VERDE} from './comun';

export const pesos = (n: number) => '$' + Math.round(n).toLocaleString('es-AR');

// la ganancia en verde que sube hasta $20.000 (de "hasta" a "pesos")
export const GananciaVerde: React.FC<{desde: number; sube: [number, number]; hasta: number; abajo?: string; top?: number}> = ({desde, sube, hasta, abajo = 'por placa', top = 250}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < desde || frame >= hasta) return null;
  const entra = sp(frame, desde, fps, 12, 200);
  const n = 20000 * entre(frame, sube[0], sube[1], Easing.out(Easing.cubic));
  const golpe = sp(frame, sube[1], fps, 8, 300);
  return (
    <div style={{position: 'absolute', top, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: entra, scale: 0.8 + entra * 0.2}}>
      <div style={{...letra(54), marginBottom: 6}}>Hasta</div>
      <div style={{...letra(190), color: VERDE, lineHeight: 1, scale: frame >= sube[1] ? 1 + (1 - golpe) * 0.2 : 1}}>{pesos(n)}</div>
      <div style={{...letra(54), marginTop: 10}}>{abajo}</div>
    </div>
  );
};

// la ficha de Google del bodegón, con sus números reales (permiso del dueño): 553 → 640
export const FichaBodegon: React.FC<{desde: number; ochenta: number; mes: number; hasta: number}> = ({desde, ochenta, mes, hasta}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < desde - 2 || frame >= hasta) return null;
  const entra = sp(frame, desde, fps, 14, 160);
  const sube = entre(frame, ochenta - 8, ochenta + 12, suave);
  const total = Math.round(553 + 87 * sube);
  const mas = sp(frame, ochenta + 2, fps, 9, 200);
  const enMes = sp(frame, mes - 2, fps, 13, 180);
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
        <div style={{marginTop: 26, fontSize: 38, fontWeight: 700, color: '#5f6368', opacity: enMes, translate: `0px ${(1 - enMes) * 20}px`}}>en un mes · 2/10 → 30/10</div>
      </div>
    </AbsoluteFill>
  );
};

// la lista que se tilda arriba, sobre las tomas ("yo me encargo de...")
export const Tareas: React.FC<{items: string[]; ticks: number[]; desde: number; hasta: number}> = ({items, ticks, desde, hasta}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < desde || frame >= hasta + 6) return null;
  const sale = entre(frame, hasta, hasta + 6);
  return (
    <div style={{position: 'absolute', top: 210, left: 40, right: 40, display: 'flex', justifyContent: 'center', gap: 16, opacity: 1 - sale}}>
      {items.map((t, k) => {
        const entra = sp(frame, desde + k * 3, fps, 13, 200);
        const hecho = frame >= ticks[k];
        const golpe = sp(frame, ticks[k], fps, 9, 320);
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

// el diseño de la placa armándose en la mesa de trabajo
export const DisenoMesa: React.FC<{desde: number; hasta: number; extras?: boolean}> = ({desde, hasta, extras}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < desde || frame >= hasta) return null;
  const L = 640;
  const partes = [0, 0.31, 0.62, 1];
  const largo = Math.min(30, hasta - desde);
  return (
    <AbsoluteFill style={{backgroundColor: '#1d1e22'}}>
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(#2c2e34 2px, transparent 2px)', backgroundSize: '36px 36px'}} />
      <div style={{position: 'absolute', left: (1080 - L) / 2, top: 440, width: L, height: L, background: '#000', boxShadow: '0 30px 80px rgba(0,0,0,.6)'}}>
        {[0, 1, 2].map((k) => {
          const ve = entre(frame, desde + (k * largo) / 3, desde + (k * largo) / 3 + 4, suave);
          return (
            <div key={k} style={{position: 'absolute', left: 0, top: partes[k] * L, width: L, height: (partes[k + 1] - partes[k]) * L, overflow: 'hidden', opacity: ve}}>
              <Img src={staticFile(PLACAS.negro)} style={{position: 'absolute', left: 0, top: -partes[k] * L, width: L, height: L}} />
            </div>
          );
        })}
        <div style={{position: 'absolute', inset: -6, border: `3px solid ${CELESTE}`}} />
      </div>
      {/* las otras versiones del mismo diseño */}
      {extras &&
        [PLACAS.bn, PLACAS.instagram, PLACAS.whatsapp].map((o, k) => {
          const e = sp(frame, desde + largo + k * 3, fps, 12, 180);
          return <Img key={o} src={staticFile(o)} style={{position: 'absolute', top: 1110, left: 540 - 300 + k * 210 - 95, width: 190, height: 190, borderRadius: 12, opacity: Math.min(1, e), scale: e, boxShadow: '0 16px 40px rgba(0,0,0,.5)'}} />;
        })}
    </AbsoluteFill>
  );
};

// el celu: activar el cartel (y después, si hay panel, Mis locales)
export const CeluActivar: React.FC<{desde: number; hasta: number; panel?: number; cuantas?: number; cada?: number}> = ({desde, hasta, panel, cuantas, cada}) => {
  const frame = useCurrentFrame();
  const pasa = panel ? entre(frame, panel - 2, panel + 8, suave) : 0;
  return (
    <Telefono desde={desde} hasta={hasta} color={CELESTE} fondo={0.88}>
      {pasa < 1 && (
        <div style={{position: 'absolute', inset: 0, translate: `${-pasa * 100}% 0px`}}>
          <Activar desde={desde} color={CELESTE} escribe={[4, 14]} elige={22} toca={34} />
        </div>
      )}
      {panel && pasa > 0 && (
        <div style={{position: 'absolute', inset: 0, translate: `${(1 - pasa) * 100}% 0px`}}>
          <MisLocales panel={panel} cuantas={cuantas ?? panel + 10} cada={cada ?? panel + 30} color={CELESTE} />
        </div>
      )}
    </Telefono>
  );
};

// el cronómetro: de 0 a 2 segundos (en "desde" arranca, en "listo" marca 2,0)
export const Crono: React.FC<{desde: number; listo: number; hasta: number; top?: number}> = ({desde, listo, hasta, top = 120}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < desde || frame >= hasta) return null;
  const v = interpolate(frame, [desde + 2, listo], [0, 2], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const ok = frame >= listo;
  const entra = sp(frame, desde, fps, 13, 200);
  return (
    <div style={{position: 'absolute', top, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: entra * (1 - entre(frame, hasta - 6, hasta))}}>
      <div style={{padding: '12px 30px', borderRadius: 40, background: ok ? 'rgba(20,60,40,.95)' : 'rgba(11,15,26,.92)', boxShadow: `0 0 0 4px ${ok ? VERDE : CELESTE}`, ...letra(64, ok), color: ok ? VERDE : '#fff'}}>
        {v.toFixed(1).replace('.', ',')} s {ok ? '✓' : ''}
      </div>
    </div>
  );
};

// la guía: tres hojas reales que se abren en abanico
export const GuiaHojas: React.FC<{desde: number; hasta: number}> = ({desde, hasta}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < desde || frame >= hasta) return null;
  const hojas = ['rev/guia-4.jpg', 'rev/guia-2.jpg', 'rev/guia-0.jpg'];
  return (
    <AbsoluteFill style={{backgroundColor: '#0b0f1a'}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 50% 36% at 50% 45%, ${CELESTE}2a, transparent 70%)`}} />
      {hojas.map((h, k) => {
        const e = sp(frame, desde + 2 + k * 3, fps, 13, 150);
        return (
          <Img
            key={h}
            src={staticFile(h)}
            style={{
              position: 'absolute', left: 540 - 270 + (k - 2) * 70 * e, top: 300 + (2 - k) * 20, width: 540, borderRadius: 18,
              boxShadow: '0 30px 70px rgba(0,0,0,.6)', rotate: `${(k - 2) * 9 * e}deg`, opacity: Math.min(1, e * 1.4), scale: 0.85 + e * 0.15,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// el cierre de los reels (4/11/2026): sin web, sin fecha y sin botón; "Comentá REVENDO y te paso los precios mayoristas"
export const CierreComenta: React.FC<{desde: number; comenta: number; clave: number; sigue: number; textura?: string}> = ({desde, comenta, clave, sigue, textura = PLACAS.negro}) => {
  const frame = useCurrentFrame();
  const {fps, width} = useVideoConfig();
  if (frame < desde) return null;
  const fondo = interpolate(frame, [desde, desde + 12], [0, 0.92], {extrapolateRight: 'clamp'});
  const ePrecios = sp(frame, desde + 4, fps, 12, 170);
  return (
    <>
      <AbsoluteFill style={{backgroundColor: `rgba(7,9,14,${fondo})`}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse 50% 30% at 50% 50%, ${CELESTE}2a, transparent 70%)`, opacity: fondo}} />
      <div style={{position: 'absolute', top: 330, left: 40, right: 40, textAlign: 'center', opacity: ePrecios, scale: 0.9 + ePrecios * 0.1}}>
        <Renglon tam={74}>Precios</Renglon>
        <Renglon tam={104} clave>mayoristas</Renglon>
      </div>
      <AbsoluteFill style={{top: 640, height: 620}}>
        <ThreeCanvas width={width} height={620} camera={{fov: 30, position: [0, 0, 6.2]}}>
          <ambientLight intensity={0.9} />
          <directionalLight position={[2, 3, 4]} intensity={1.6} />
          <directionalLight position={[-3, 1, 2]} intensity={0.6} color="#cfe0ff" />
          <PlacaGira desde={desde} textura={textura} />
        </ThreeCanvas>
      </AbsoluteFill>
      <ComentaGlobo comenta={comenta} clave={clave} sigue={sigue} palabra="REVENDO" abajo="y te paso los precios mayoristas" />
    </>
  );
};

// el cierre: precios mayoristas, coloznfc.com/revender, hasta el 30/11 y la flecha al botón
const PlacaGira: React.FC<{desde: number; textura: string}> = ({desde, textura}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const e = sp(frame, desde + 4, fps, 13, 120);
  return (
    <group position={[0, Math.sin(frame * 0.06) * 0.05, 0]} rotation={[-0.08, Math.sin((frame - desde) * 0.045) * 0.45, 0]} scale={e}>
      <Placa3D lado={2.1} textura={textura} />
    </group>
  );
};
export const CierreRevender: React.FC<{desde: number; precios: number; url: number; boton: number; valen: number; textura?: string}> = ({desde, precios, url, boton, valen, textura = PLACAS.negro}) => {
  const frame = useCurrentFrame();
  const {fps, width} = useVideoConfig();
  if (frame < desde) return null;
  const fondo = interpolate(frame, [desde, desde + 12], [0, 0.92], {extrapolateRight: 'clamp'});
  const eUrl = sp(frame, url, fps, 12, 170);
  const ePrecios = sp(frame, precios - 2, fps, 12, 170);
  const eBoton = sp(frame, boton, fps, 12, 170);
  const eValen = sp(frame, valen, fps, 10, 220);
  const rebote = Math.abs(Math.sin((frame - boton) * 0.16)) * 26;
  return (
    <>
      <AbsoluteFill style={{backgroundColor: `rgba(7,9,14,${fondo})`}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse 50% 30% at 50% 50%, ${CELESTE}2a, transparent 70%)`, opacity: fondo}} />
      <div style={{position: 'absolute', top: 230, left: 40, right: 40, textAlign: 'center', opacity: eUrl, translate: `0px ${(1 - eUrl) * -30}px`}}>
        <div style={{display: 'inline-block', padding: '18px 34px', borderRadius: 30, background: 'rgba(11,15,26,.95)', boxShadow: `0 0 0 4px ${CELESTE}`, ...letra(62), textTransform: 'none', letterSpacing: '-0.02em'}}>
          coloznfc.com<span style={{color: CELESTE}}>/revender</span>
        </div>
      </div>
      <div style={{position: 'absolute', top: 400, left: 40, right: 40, textAlign: 'center', opacity: ePrecios, scale: 0.9 + ePrecios * 0.1}}>
        <Renglon tam={74}>Precios</Renglon>
        <Renglon tam={104} clave>mayoristas</Renglon>
      </div>
      <AbsoluteFill style={{top: 660, height: 600}}>
        <ThreeCanvas width={width} height={600} camera={{fov: 30, position: [0, 0, 6.2]}}>
          <ambientLight intensity={0.9} />
          <directionalLight position={[2, 3, 4]} intensity={1.6} />
          <directionalLight position={[-3, 1, 2]} intensity={0.6} color="#cfe0ff" />
          <PlacaGira desde={desde} textura={textura} />
        </ThreeCanvas>
      </AbsoluteFill>
      <div style={{position: 'absolute', top: 1180, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: Math.min(1, eValen * 1.3), scale: 0.6 + eValen * 0.4, rotate: '-3deg'}}>
        <div style={{padding: '14px 30px', borderRadius: 18, background: COLOR.dorado, ...letra(52), color: COLOR.negro, WebkitTextStroke: '0px', textShadow: 'none'}}>Hasta el 30/11</div>
      </div>
      <div style={{position: 'absolute', top: 1320, left: 0, right: 0, textAlign: 'center', opacity: eBoton, translate: `0px ${(1 - eBoton) * 30}px`}}>
        <Renglon tam={72}>Tocá el botón</Renglon>
      </div>
      <svg width={120} height={150} viewBox="0 0 120 150" style={{position: 'absolute', left: 480, top: 1430 + rebote, opacity: eBoton}}>
        <path d="M60 10 V120 M18 82 L60 128 L102 82" stroke={COLOR.negro} strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M60 10 V120 M18 82 L60 128 L102 82" stroke={CELESTE} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </>
  );
};
