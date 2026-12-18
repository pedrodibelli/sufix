// #64 · "6 pasos contra 1 toque" (25/10/2026). Corto SIN VOZ (12 s), para ponerle una música en tendencia desde TikTok.
// La comparación de la web ("Sin Coloz · 6 pasos / Con Coloz · 1 toque") animada con dos celulares lado a lado: el de
// la izquierda tiene que pasar por los 6 pasos para dejar una reseña; el de la derecha apoya el celu y ya está, y se
// queda esperando. Sin tiempos inventados: solo los pasos.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Estrellas, FPS, Fondo, frena, pulso, rampa, resorte} from '../../coloz/escena';
import {GuiaTikTok} from '../../coloz/GuiaTikTok';
import {COLOR, FUENTE, cargarFuente} from '../../coloz/marca';
import {Sonidos} from '../../coloz/Sonidos';
import type {Sonido} from '../../coloz/tipos';

cargarFuente();

export const DURACION_64 = 12;
const LETRA: React.CSSProperties = {fontFamily: FUENTE, fontWeight: 800, letterSpacing: '-0.01em', whiteSpace: 'nowrap'};
const contorno = (px: number): React.CSSProperties => ({WebkitTextStroke: `${px}px ${COLOR.negro}`, paintOrder: 'stroke fill', textShadow: '0 10px 26px rgba(0,0,0,0.6)'});
const ORO = COLOR.dorado;
const VERDE = COLOR.verde;
const ROJO = COLOR.rojo;

const INICIO = 0.9; // arrancan los dos
const PASO = 1.3; // cuánto dura cada paso del de la izquierda
const FIN_IZQ = INICIO + 6 * PASO; // 8,7
const CIERRE = 9.6;
const PASOS = ['Abrir Google Maps', 'Buscar el local', 'Elegir el correcto', 'Bajar hasta reseñas', 'Tocar «Escribir»', 'Elegir estrellas'];

const W = 380;
const H = 790;

// La pantalla de cada paso, simplificada.
const Pantalla: React.FC<{paso: number; t: number}> = ({paso, t}) => {
  const base: React.CSSProperties = {position: 'absolute', inset: 0, fontFamily: FUENTE};
  if (paso === 0) {
    return (
      <div style={{...base, background: 'linear-gradient(160deg, #2B3A5E, #121826)', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 18, padding: '90px 26px', alignContent: 'start'}}>
        {Array.from({length: 16}, (_, k) => (
          <div key={k} style={{aspectRatio: '1', borderRadius: 16, background: k === 6 ? '#1A73E8' : `hsl(${(k * 47) % 360} 40% 40%)`, boxShadow: k === 6 ? `0 0 0 ${4 + 3 * Math.sin(t * 12)}px #fff` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30}}>{k === 6 ? '📍' : ''}</div>
        ))}
      </div>
    );
  }
  const mapa: React.CSSProperties = {...base, background: '#1C2633', backgroundImage: 'linear-gradient(rgba(255,255,255,0.06) 3px, transparent 3px), linear-gradient(90deg, rgba(255,255,255,0.06) 3px, transparent 3px)', backgroundSize: '70px 70px'};
  const barra = (texto: string) => (
    <div style={{position: 'absolute', left: 18, right: 18, top: 70, height: 64, borderRadius: 32, background: '#2A2D33', display: 'flex', alignItems: 'center', padding: '0 20px', fontSize: 26, color: '#EDEDED'}}>🔍 {texto}</div>
  );
  if (paso === 1) {
    const texto = 'la casa del pu'.slice(0, Math.floor(((t * 9) % 14) + 1));
    return <div style={mapa}>{barra(texto)}</div>;
  }
  if (paso === 2) {
    return (
      <div style={mapa}>
        {barra('la casa del pueblo')}
        {[0, 1, 2, 3].map((k) => (
          <div key={k} style={{position: 'absolute', left: 18, right: 18, top: 160 + k * 110, height: 96, borderRadius: 18, background: k === 1 ? '#2E3B52' : '#20242C', border: k === 1 ? '3px solid #8AB4F8' : undefined, padding: '14px 18px', color: '#DDD', fontSize: 24}}>
            Resultado {k + 1}
            <div style={{height: 10, width: '70%', marginTop: 10, borderRadius: 5, background: '#3A3F4A'}} />
          </div>
        ))}
      </div>
    );
  }
  if (paso === 3) {
    const baja = (t * 260) % 400;
    return (
      <div style={{...base, background: '#141414', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 60 - baja}}>
          {Array.from({length: 10}, (_, k) => (
            <div key={k} style={{margin: '16px 18px', height: 90, borderRadius: 16, background: k === 6 ? '#2E3B52' : '#20242C', color: '#BBB', fontSize: 24, padding: '14px 18px'}}>{k === 6 ? 'Reseñas ↓' : ''}</div>
          ))}
        </div>
      </div>
    );
  }
  if (paso === 4) {
    return (
      <div style={{...base, background: '#141414'}}>
        <div style={{position: 'absolute', left: 18, right: 18, top: 120, color: '#EEE', fontSize: 32, fontWeight: 700}}>Reseñas</div>
        <div style={{position: 'absolute', left: 50, right: 50, top: 220, height: 70, borderRadius: 35, background: '#8AB4F8', color: '#0B1220', fontSize: 26, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.05 * Math.sin(t * 14)})`}}>✏️ Escribir reseña</div>
      </div>
    );
  }
  return (
    <div style={{...base, background: '#141414', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 200, gap: 20}}>
      <div style={{color: '#EEE', fontSize: 28, fontWeight: 700}}>Calificá tu visita</div>
      <Estrellas valor={Math.min(5, Math.floor(((t - (INICIO + 5 * PASO)) / PASO) * 6))} tam={48} paso={56} />
    </div>
  );
};

// La reseña abierta (lo que le aparece al que apoya el celu).
const Abierta: React.FC<{t: number; desde: number}> = ({t, desde}) => {
  const e = rampa(t, desde, desde + 0.3, frena);
  return (
    <div style={{position: 'absolute', inset: 0, background: '#141414', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 180, gap: 22, opacity: e, fontFamily: FUENTE}}>
      <div style={{color: '#EEE', fontSize: 28, fontWeight: 700}}>Calificá tu visita</div>
      <div style={{transform: `scale(${1 + 0.06 * Math.sin(t * 5)})`}}>
        <Estrellas valor={5} tam={50} paso={58} />
      </div>
      <div style={{width: '80%', height: 160, borderRadius: 18, background: '#20242C', marginTop: 10}} />
      <div style={{width: '60%', height: 60, borderRadius: 30, background: '#8AB4F8', marginTop: 10}} />
    </div>
  );
};

const Celu: React.FC<{x: number; y: number; children: React.ReactNode; brillo?: string}> = ({x, y, children, brillo}) => (
  <div style={{position: 'absolute', left: x, top: y, width: W, height: H, transform: 'translate(-50%, -50%)', borderRadius: 60, background: '#0D0E11', border: `10px solid ${brillo ?? '#3A3F4A'}`, boxShadow: brillo ? `0 0 50px ${brillo}` : '0 30px 60px rgba(0,0,0,0.6)', overflow: 'hidden'}}>
    {children}
    <div style={{position: 'absolute', left: '50%', top: 16, width: 110, height: 30, borderRadius: 15, background: '#000', transform: 'translateX(-50%)'}} />
  </div>
);

export const V64: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const paso = Math.min(5, Math.max(0, Math.floor((t - INICIO) / PASO)));
  const pasoP = t < INICIO ? 0 : Math.min(6, Math.floor((t - INICIO) / PASO) + 1);
  const toque = INICIO + 0.4;
  const listo = t >= toque + 0.3;
  const salida = rampa(t, CIERRE - 0.1, CIERRE + 0.2);
  const final = resorte(t, CIERRE, 11, 220);
  const golpe = pulso(t, toque + 0.3, 0.35) + pulso(t, FIN_IZQ, 0.35);
  const sacude = Math.sin(t * 90) * 10 * golpe;
  return (
    <AbsoluteFill style={{backgroundColor: COLOR.negro}}>
      <Fondo t={t} tono={t < CIERRE ? 'azul' : 'dorado'} />
      <AbsoluteFill style={{transform: `translate(${sacude}px, 0)`, opacity: 1 - salida}}>
        {/* título */}
        <div style={{position: 'absolute', left: 490, top: 360, transform: 'translate(-50%, -50%)', ...LETRA, ...contorno(14), fontSize: 92, color: '#FFFFFF'}}>DEJAR UNA RESEÑA</div>
        <div style={{position: 'absolute', left: 260, top: 500, transform: 'translate(-50%, -50%)', ...LETRA, ...contorno(12), fontSize: 64, color: ROJO}}>SIN PLACA</div>
        <div style={{position: 'absolute', left: 690, top: 500, transform: 'translate(-50%, -50%)', ...LETRA, ...contorno(12), fontSize: 64, color: VERDE}}>CON PLACA</div>

        {/* el de la izquierda: los 6 pasos */}
        <Celu x={260} y={1000} brillo={t >= FIN_IZQ ? ORO : undefined}>
          {t < INICIO ? <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(160deg, #2B3A5E, #121826)'}} /> : <Pantalla paso={paso} t={t} />}
        </Celu>
        <div style={{position: 'absolute', left: 260, top: 1440, transform: 'translate(-50%, 0)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
          <div style={{...LETRA, ...contorno(12), fontSize: 70, color: '#FFFFFF', fontVariantNumeric: 'tabular-nums', transform: `scale(${1 + 0.15 * pulso(t, INICIO + (pasoP - 1) * PASO, 0.3)})`}}>{pasoP === 0 ? '6 PASOS' : `PASO ${pasoP}/6`}</div>
          {t >= INICIO ? <div style={{...LETRA, ...contorno(8), fontSize: 34, color: '#CFCBC0'}}>{PASOS[paso]}</div> : null}
        </div>

        {/* el de la derecha: un toque */}
        <Celu x={690} y={1000} brillo={listo ? VERDE : undefined}>
          {!listo ? <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(160deg, #2B3A5E, #121826)'}} /> : <Abierta t={t} desde={toque + 0.3} />}
        </Celu>
        {/* la placa que se acerca y el toque */}
        {t < toque + 0.6 ? (
          <Img src={staticFile('crudos/53-placa.jpg')} style={{position: 'absolute', left: 690 - 170, top: 1000 - 170 + 420 * (1 - rampa(t, 0.2, toque, frena)), width: 340, height: 340, borderRadius: 30, opacity: 1 - rampa(t, toque + 0.3, toque + 0.6), objectFit: 'cover', boxShadow: '0 20px 40px rgba(0,0,0,0.6)'}} />
        ) : null}
        <div style={{position: 'absolute', left: 690, top: 1440, transform: 'translate(-50%, 0)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
          <div style={{...LETRA, ...contorno(12), fontSize: 70, color: listo ? VERDE : '#FFFFFF', transform: `scale(${listo ? 1 + 0.2 * pulso(t, toque + 0.3, 0.4) : 1})`}}>{listo ? '✓ LISTO' : '1 TOQUE'}</div>
          {listo && t > FIN_IZQ - 4 ? <div style={{fontSize: 60, transform: `rotate(${Math.sin(t * 6) * 10}deg)`}}>😎</div> : null}
        </div>
      </AbsoluteFill>

      {/* cierre */}
      {t >= CIERRE ? (
        <AbsoluteFill>
          <div style={{position: 'absolute', left: 490, top: 760, transform: `translate(-50%, -50%) scale(${0.6 + 0.4 * final})`, opacity: Math.min(1, final * 2), display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
            <div style={{...LETRA, ...contorno(16), fontSize: 150, color: ROJO}}>6 PASOS</div>
            <div style={{...LETRA, ...contorno(12), fontSize: 80, color: '#FFFFFF'}}>contra</div>
            <div style={{...LETRA, ...contorno(16), fontSize: 150, color: VERDE}}>1 TOQUE</div>
          </div>
          <div style={{position: 'absolute', left: 490, top: 1280, transform: `translate(-50%, -50%) scale(${resorte(t, CIERRE + 0.5, 11, 220)})`, background: COLOR.negro, border: `6px solid ${ORO}`, borderRadius: 60, padding: '22px 46px', ...LETRA, fontSize: 86, color: ORO, boxShadow: '0 20px 50px rgba(0,0,0,0.6)'}}>coloznfc.com</div>
        </AbsoluteFill>
      ) : null}
      <Sonidos sonidos={SONIDOS} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};

const SONIDOS: Sonido[] = [
  {en: 0.2, sfx: 'whoosh', vol: 0.2},
  {en: INICIO + 0.4, sfx: 'chasquido', vol: 0.3},
  {en: INICIO + 0.7, sfx: 'ding', vol: 0.28},
  ...Array.from({length: 6}, (_, k): Sonido => ({en: INICIO + k * PASO, sfx: 'mouse-click', vol: 0.26})),
  {en: FIN_IZQ, sfx: 'tun', vol: 0.3},
  {en: CIERRE, sfx: 'whoosh', vol: 0.24},
  {en: CIERRE + 0.05, sfx: 'punch', vol: 0.3},
];
