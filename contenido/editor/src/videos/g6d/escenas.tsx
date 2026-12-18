// Escenas del G6d "Depende de vos" (10/11/2026): la escalera de lo que se gana (1, 2 y 3 por día) y el cierre con los
// 10 QR de regalo que, vendidos, son otros USD 200.
import React from 'react';
import {AbsoluteFill, Easing, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {CELESTE, ComentaGlobo, entre, letra, PLACAS, sp, VERDE} from '../rev/comun';
import {Texto} from '../ganuncios/escenas';

const FONDO = '#0b0f1a';
const miles = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

// ---------- la escalera: cada fila aparece cuando la dice, el número cuenta y la barra crece ----------
export type Escalon = {en: number; desde: number; llega: number; por: string; valor: number};
export const Escalera: React.FC<{desde: number; hasta: number; filas: Escalon[]}> = ({desde, hasta, filas}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < desde || f >= hasta) return null;
  const e = sp(f, desde, fps, 14, 160);
  const max = Math.max(...filas.map((r) => r.valor));
  const ultima = filas.filter((r) => f >= r.en - 3).length - 1;
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 260, borderRadius: 40, background: 'rgba(8,12,22,.86)', border: `3px solid ${CELESTE}55`, boxShadow: '0 30px 80px rgba(0,0,0,.55)', padding: '34px 44px 40px', opacity: Math.min(1, e), translate: `0px ${(1 - e) * -60}px`}}>
      <div style={{...letra(40, true), textAlign: 'center', marginBottom: 10}}>Lo que ganás al mes</div>
      {filas.map((r, k) => {
        if (f < r.en - 3) return null;
        const a = sp(f, r.en - 3, fps, 11, 210);
        const p = entre(f, r.desde, r.llega, Easing.out(Easing.cubic));
        const golpe = sp(f, r.llega, fps, 8, 260);
        const activa = k === ultima;
        return (
          <div key={k} style={{padding: '18px 0 10px', borderTop: k ? '2px solid rgba(255,255,255,.08)' : 'none', opacity: Math.min(1, a) * (activa ? 1 : 0.62), translate: `${(1 - a) * 80}px 0px`}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 20}}>
              <span style={{...letra(48), WebkitTextStroke: '0px', whiteSpace: 'nowrap'}}>{r.por}</span>
              <span style={{...letra(activa ? 100 : 78, true, VERDE), WebkitTextStroke: '0px', whiteSpace: 'nowrap', textShadow: `0 0 30px ${VERDE}66`, scale: f >= r.llega ? 0.95 + golpe * 0.05 : 1}}>
                USD {miles(Math.round(r.valor * p))}
              </span>
            </div>
            <div style={{height: 20, borderRadius: 10, background: 'rgba(255,255,255,.07)', marginTop: 10, overflow: 'hidden'}}>
              <div style={{height: '100%', width: `${(r.valor / max) * p * 100}%`, borderRadius: 10, background: `linear-gradient(90deg, ${VERDE}99, ${VERDE})`, boxShadow: `0 0 20px ${VERDE}88`}} />
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- el cierre: la guía + 10 QR que caen, cada uno "+20" y el total "+USD 200"; después "Comentá GUÍA" ----------
const DIEZ = [PLACAS.bn, PLACAS.negro, PLACAS.instagram, PLACAS.bn, PLACAS.whatsapp, PLACAS.negro, PLACAS.bn, PLACAS.instagram, PLACAS.negro, PLACAS.whatsapp];
export const CierreRegalo: React.FC<{desde: number; regalo: number; vendes: number; llega: number; comenta: number; clave: number; sigue: number}> = ({desde, regalo, vendes, llega, comenta, clave, sigue}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < desde) return null;
  const fondo = entre(f, desde, desde + 8);
  const titulo = sp(f, desde, fps, 14, 170);
  const total = sp(f, vendes, fps, 12, 180);
  const n = Math.round(200 * entre(f, vendes, llega, Easing.out(Easing.cubic)));
  const golpe = sp(f, llega, fps, 8, 260);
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
        const b = sp(f, vendes + k * 2, fps, 10, 220);
        const fila = Math.floor(k / 5), col = k % 5;
        const x = X0 + col * (T + G), y = 580 + fila * (T + G);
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
            <div style={{position: 'absolute', left: x + T - 62, top: y - 18, padding: '4px 12px', borderRadius: 20, background: VERDE, color: '#06210f', fontFamily: letra(10).fontFamily, fontWeight: 900, fontSize: 28, opacity: f < vendes + k * 2 ? 0 : Math.min(1, b), scale: 0.5 + b * 0.5, boxShadow: '0 6px 16px rgba(0,0,0,.5)'}}>
              +20
            </div>
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', top: 905, left: 0, right: 0, textAlign: 'center', opacity: f < vendes ? 0 : Math.min(1, total), translate: `0px ${(1 - total) * 30}px`}}>
        <Texto tam={58}>Vendidos</Texto>
        <div style={{...letra(150, true, VERDE), lineHeight: 1, textShadow: `0 0 34px ${VERDE}66`, scale: f >= llega ? 0.94 + golpe * 0.06 : 1}}>+USD {n}</div>
      </div>
      <ComentaGlobo comenta={comenta} clave={clave} sigue={sigue} palabra="GUÍA" abajo="y te paso el link" top={1210} />
    </AbsoluteFill>
  );
};
