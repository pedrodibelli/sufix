// #65 · "Lo que le mando a cada cliente a los 30 días" (25/10/2026). Corto SIN VOZ (11 s), para ponerle una música en
// tendencia. Muestra el diferencial (el seguimiento gratis a los 30, 60 y 90 días): un chat de WhatsApp en el que le
// llega al dueño el reporte con cuántas reseñas sumó. Los números del chat son de EJEMPLO y lo dice.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FPS, Fondo, frena, pulso, rampa, resorte} from '../../coloz/escena';
import {GuiaTikTok} from '../../coloz/GuiaTikTok';
import {COLOR, FUENTE, cargarFuente} from '../../coloz/marca';
import {Sonidos} from '../../coloz/Sonidos';
import type {Sonido} from '../../coloz/tipos';

cargarFuente();

export const DURACION_65 = 10.3;
const LETRA: React.CSSProperties = {fontFamily: FUENTE, fontWeight: 800, letterSpacing: '-0.01em', whiteSpace: 'nowrap'};
const contorno = (px: number): React.CSSProperties => ({WebkitTextStroke: `${px}px ${COLOR.negro}`, paintOrder: 'stroke fill', textShadow: '0 10px 26px rgba(0,0,0,0.6)'});
const ORO = COLOR.dorado;
const VERDE = COLOR.verde;

// Los mensajes: [segundo en que llega, quién, texto]
const MENSAJES: [number, 'yo' | 'el', React.ReactNode][] = [
  [0.25, 'yo', 'Hola Juan! 👋 Pasaron 30 días desde que pusiste la placa'],
  [1.7, 'yo', <>Tu local pasó de <b>212</b> a <b style={{color: '#0B6B3A'}}>268 reseñas</b> en Google 📈</>],
  [3.2, 'yo', <>Y el puntaje subió de <b>4,4</b> a <b style={{color: '#0B6B3A'}}>4,5 ⭐</b></>],
  [4.9, 'el', 'Nooo, buenísimo 🙌'],
  [5.9, 'el', '¿Me hacés una para cada mesa?'],
];
const CIERRE = 7.5;

export const V65: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const titulo = resorte(t, 0, 12, 200);
  const sale = rampa(t, CIERRE - 0.1, CIERRE + 0.2);
  const c = resorte(t, CIERRE, 11, 220);
  const escribiendo = t < 0.25 || (t > 4.3 && t < 4.9);
  return (
    <AbsoluteFill style={{backgroundColor: COLOR.negro}}>
      <Fondo t={t} tono={t < CIERRE ? 'azul' : 'dorado'} />
      <AbsoluteFill style={{opacity: 1 - sale}}>
        <div style={{position: 'absolute', left: 490, top: 380, transform: `translate(-50%, -50%) scale(${0.85 + 0.15 * titulo})`, ...LETRA, ...contorno(14), fontSize: 70, color: '#FFFFFF', textAlign: 'center', lineHeight: 1.08}}>
          LO QUE LE MANDO
          <br />A CADA CLIENTE
          <br />
          <span style={{color: ORO, fontSize: 92}}>A LOS 30 DÍAS</span>
        </div>
        {/* el celular con el chat */}
        <div style={{position: 'absolute', left: 490, top: 1130, transform: 'translate(-50%, -50%)', width: 680, height: 1040, borderRadius: 70, background: '#0D0E11', border: '10px solid #3A3F4A', overflow: 'hidden', boxShadow: '0 40px 80px rgba(0,0,0,0.7)'}}>
          {/* la barra del chat */}
          <div style={{position: 'absolute', zIndex: 2, left: 0, right: 0, top: 0, height: 140, background: '#1F2C34', display: 'flex', alignItems: 'flex-end', gap: 18, padding: '0 28px 20px', fontFamily: FUENTE}}>
            <div style={{width: 70, height: 70, borderRadius: 35, background: ORO, color: COLOR.negro, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 30}}>CZ</div>
            <div>
              <div style={{color: '#E9EDEF', fontWeight: 700, fontSize: 34}}>Coloz NFC</div>
              <div style={{color: '#8696A0', fontSize: 24}}>{escribiendo ? 'escribiendo…' : 'en línea'}</div>
            </div>
            <div style={{marginLeft: 'auto', color: ORO, fontWeight: 750, fontSize: 22, letterSpacing: '0.2em'}}>EJEMPLO</div>
          </div>
          {/* el fondo del chat */}
          <div style={{position: 'absolute', left: 0, right: 0, top: 140, bottom: 0, background: '#0B141A', padding: '26px 22px', display: 'flex', flexDirection: 'column', gap: 16, fontFamily: FUENTE, transform: `translateY(${-(110 * rampa(t, 4.9, 5.2, frena) + 150 * rampa(t, 5.9, 6.2, frena))}px)`}}>
            {MENSAJES.map(([en, quien, texto], k) => {
              const p = resorte(t, en, 13, 240);
              if (p <= 0) return null;
              const mio = quien === 'yo';
              return (
                <div key={k} style={{alignSelf: mio ? 'flex-start' : 'flex-end', maxWidth: '82%', padding: '16px 22px 10px', borderRadius: mio ? '6px 26px 26px 26px' : '26px 6px 26px 26px', background: mio ? '#F5F1E8' : '#005C4B', color: mio ? COLOR.negro : '#E9EDEF', fontSize: 40, lineHeight: 1.3, transform: `translateY(${(1 - p) * 40}px) scale(${0.85 + 0.15 * p})`, transformOrigin: mio ? '0 0' : '100% 0', opacity: Math.min(1, p * 2), boxShadow: '0 6px 14px rgba(0,0,0,0.35)'}}>
                  {texto}
                  <div style={{textAlign: 'right', fontSize: 20, opacity: 0.6, marginTop: 4}}>18:{String(30 + k).padStart(2, '0')} {mio ? '' : '✓✓'}</div>
                </div>
              );
            })}
            {t > 1.7 && t < 4.7 ? (
              <div style={{alignSelf: 'center', marginTop: 8, ...LETRA, fontSize: 90, color: VERDE, transform: `scale(${resorte(t, 1.8, 10, 240) * (1 + 0.08 * pulso(t, 1.9, 0.5))})`, textShadow: '0 0 30px rgba(74,222,128,0.5)'}}>+56</div>
            ) : null}
          </div>
        </div>
      </AbsoluteFill>
      {t >= CIERRE ? (
        <AbsoluteFill>
          <div style={{position: 'absolute', left: 490, top: 720, transform: `translate(-50%, -50%) scale(${0.6 + 0.4 * c})`, opacity: Math.min(1, c * 2), ...LETRA, ...contorno(14), fontSize: 84, color: '#FFFFFF', textAlign: 'center', lineHeight: 1.1}}>
            SEGUIMIENTO <span style={{color: VERDE}}>GRATIS</span>
            <br />a los 30, 60 y 90 días
          </div>
          <div style={{position: 'absolute', left: 490, top: 1060, transform: `translate(-50%, -50%) scale(${resorte(t, CIERRE + 0.5, 11, 220)})`, background: COLOR.negro, border: `6px solid ${ORO}`, borderRadius: 60, padding: '22px 46px', ...LETRA, fontSize: 86, color: ORO, boxShadow: '0 20px 50px rgba(0,0,0,0.6)'}}>coloznfc.com</div>
        </AbsoluteFill>
      ) : null}
      <Sonidos sonidos={SONIDOS} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};

const SONIDOS: Sonido[] = [
  ...MENSAJES.map(([en]): Sonido => ({en, sfx: 'ding', vol: 0.22})),
  {en: 1.8, sfx: 'cha-ching', vol: 0.24},
  {en: CIERRE, sfx: 'whoosh', vol: 0.22},
  {en: CIERRE + 0.5, sfx: 'punch', vol: 0.28},
];
