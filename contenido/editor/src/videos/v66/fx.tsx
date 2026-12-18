// Motion graphics del #66 (Pedro, 1/11/2026: "donde no haya video, motion graphics, animaciones espectaculares, muy
// llamativas, efectos… no solo textos que van apareciendo de manera lenta"). Todo con la marca: negro, dorado, verde.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Estrella, mezcla, rampa, resorte} from '../../coloz/escena';
import {COLOR, FUENTE} from '../../coloz/marca';

const cl = (x: number) => Math.max(0, Math.min(1, x));
// Un número "al azar" que siempre da lo mismo para el mismo k (las partículas no cambian entre cuadros).
const azar = (k: number) => {
  const s = Math.sin(k * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

// Temblor de cámara: desplazamiento que se apaga en `dura` segundos.
export const temblor = (t: number, en: number, fuerza = 18, dura = 0.35) => {
  if (t < en || t > en + dura) return {x: 0, y: 0};
  const f = (1 - (t - en) / dura) ** 2 * fuerza;
  return {x: Math.sin(t * 95) * f, y: Math.cos(t * 83) * f * 0.7};
};

// Destello blanco de corte.
export const Flash: React.FC<{t: number; en: number; dura?: number; fuerza?: number}> = ({t, en, dura = 0.16, fuerza = 0.75}) => {
  if (t < en || t > en + dura) return null;
  return <AbsoluteFill style={{background: '#FFFFFF', opacity: fuerza * (1 - (t - en) / dura) ** 1.5, pointerEvents: 'none'}} />;
};

// Ráfaga: estrellas y chispas que salen disparadas desde un punto.
export const Rafaga: React.FC<{t: number; en: number; x: number; y: number; n?: number; color?: string; alcance?: number; semilla?: number}> = ({
  t, en, x, y, n = 22, color = COLOR.dorado, alcance = 520, semilla = 1,
}) => {
  const p = (t - en) / 0.9;
  if (p < 0 || p > 1) return null;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {Array.from({length: n}, (_, k) => {
        const ang = (k / n) * Math.PI * 2 + azar(k + semilla) * 0.5;
        const lejos = alcance * (0.55 + 0.45 * azar(k * 3 + semilla)) * (1 - (1 - p) ** 3);
        const tam = 26 + 34 * azar(k * 7 + semilla);
        const cae = 260 * p * p;
        return (
          <Estrella
            key={k}
            x={x + Math.cos(ang) * lejos - tam / 2}
            y={y + Math.sin(ang) * lejos + cae - tam / 2}
            tam={tam}
            color={k % 3 === 0 ? '#FFFFFF' : color}
            opacidad={1 - p ** 2}
            escala={1 + 0.4 * Math.sin(p * 9 + k)}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// Anillos que se expanden una y otra vez desde un punto (para señalar algo).
export const Anillos: React.FC<{t: number; desde: number; hasta: number; x: number; y: number; color?: string; tam?: number}> = ({
  t, desde, hasta, x, y, color = COLOR.dorado, tam = 420,
}) => {
  if (t < desde || t > hasta) return null;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {[0, 0.33, 0.66].map((d, k) => {
        const p = ((t - desde) / 0.9 + d) % 1;
        const r = tam * (0.25 + 0.75 * p);
        return (
          <div key={k} style={{position: 'absolute', left: x - r / 2, top: y - r / 2, width: r, height: r, borderRadius: '50%', border: `${8 * (1 - p) + 2}px solid ${color}`, opacity: (1 - p) * 0.9}} />
        );
      })}
    </AbsoluteFill>
  );
};

// Foco: oscurece todo menos un círculo (el exhibidor).
export const Foco: React.FC<{t: number; desde: number; hasta: number; x: number; y: number; r?: number}> = ({t, desde, hasta, x, y, r = 260}) => {
  if (t < desde || t > hasta) return null;
  const o = cl((t - desde) / 0.25) * (1 - cl((t - hasta + 0.15) / 0.15));
  return (
    <AbsoluteFill
      style={{pointerEvents: 'none', opacity: o, background: `radial-gradient(circle at ${x}px ${y}px, rgba(0,0,0,0) ${r}px, rgba(0,0,0,0.72) ${r + 140}px)`}}
    />
  );
};

// Sello: cae grande, rebota y queda torcido, con borde.
export const Sello: React.FC<{t: number; en: number; texto: string; y: number; tam?: number; color?: string; fondo?: string; giro?: number; x?: number}> = ({
  t, en, texto, y, tam = 92, color = COLOR.negro, fondo = COLOR.dorado, giro = -6, x = 540,
}) => {
  if (t < en) return null;
  const p = resorte(t, en, 9, 300);
  const s = mezcla(2.4, 1, p);
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(-50%, 0) rotate(${giro}deg) scale(${s})`,
        opacity: cl(p * 3),
        padding: `${tam * 0.18}px ${tam * 0.42}px`,
        background: fondo,
        color,
        fontFamily: FUENTE,
        fontWeight: 900,
        fontSize: tam,
        lineHeight: 1,
        letterSpacing: '0.02em',
        borderRadius: tam * 0.22,
        border: `6px solid ${color === COLOR.negro ? '#FFFFFF' : color}`,
        boxShadow: '0 18px 50px rgba(0,0,0,0.55)',
        whiteSpace: 'nowrap',
      }}
    >
      {texto}
    </div>
  );
};

// La carrera: ANTES se arrastra 6 meses para juntar 87 reseñas; CON COLOZ las junta en 1 mes.
export const Carrera: React.FC<{t: number; desde: number; seis: number; uno: number}> = ({t, desde, seis, uno}) => {
  const entra = resorte(t, desde, 12, 220);
  const lento = rampa(t, desde + 0.2, uno + 0.4);
  const rapido = rampa(t, uno - 0.25, uno + 0.1);
  const fila = (etiqueta: string, p: number, color: string, tiempo: string, oro: boolean, y: number, en: number) => {
    const e = resorte(t, en, 12, 220);
    return (
      <div style={{position: 'absolute', left: 90, right: 90, top: y, opacity: cl(e * 2), transform: `translateX(${(1 - e) * -200}px)`}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontFamily: FUENTE, color: '#FFFFFF', marginBottom: 16}}>
          <span style={{fontSize: 52, fontWeight: 800, letterSpacing: '0.04em', color: oro ? COLOR.dorado : 'rgba(255,255,255,0.8)'}}>{etiqueta}</span>
          <span style={{fontSize: 64, fontWeight: 900, color: oro ? COLOR.dorado : '#FFFFFF'}}>{tiempo}</span>
        </div>
        <div style={{height: 70, borderRadius: 35, background: 'rgba(255,255,255,0.12)', overflow: 'hidden', border: '3px solid rgba(255,255,255,0.18)'}}>
          <div style={{width: `${p * 100}%`, height: '100%', borderRadius: 35, background: color, boxShadow: oro ? `0 0 40px ${COLOR.dorado}` : 'none'}} />
        </div>
        <div style={{marginTop: 12, fontFamily: FUENTE, fontSize: 40, fontWeight: 700, color: 'rgba(255,255,255,0.75)', textAlign: 'right'}}>{Math.round(87 * p)} reseñas</div>
      </div>
    );
  };
  return (
    <AbsoluteFill style={{opacity: cl(entra * 2)}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', fontFamily: FUENTE, fontSize: 60, fontWeight: 800, color: '#FFFFFF'}}>
        Para juntar <span style={{color: COLOR.verde}}>87 reseñas</span>
      </div>
      {fila('ANTES', lento * 0.97, 'rgba(255,255,255,0.55)', '6 meses', false, 560, seis - 0.35)}
      {fila('CON COLOZ', rapido, COLOR.dorado, '1 mes', true, 900, uno - 0.4)}
    </AbsoluteFill>
  );
};

// Lo que dice la moza, como burbuja de chat que se escribe.
export const Charla: React.FC<{t: number; desde: number; hasta: number; texto: string; y?: number}> = ({t, desde, hasta, texto, y = 300}) => {
  if (t < desde || t > hasta) return null;
  const e = resorte(t, desde, 11, 240);
  const escribe = cl((t - desde - 0.55) / 1.6);
  const puntos = t < desde + 0.55;
  const sale = 1 - cl((t - hasta + 0.2) / 0.2);
  return (
    <div style={{position: 'absolute', left: 80, right: 120, top: y, opacity: cl(e * 2) * sale, transform: `scale(${0.7 + 0.3 * e})`, transformOrigin: 'left bottom'}}>
      <div style={{fontFamily: FUENTE, fontSize: 34, fontWeight: 700, color: COLOR.dorado, marginBottom: 10, letterSpacing: '0.06em'}}>LA MOZA</div>
      <div
        style={{
          display: 'inline-block',
          background: '#FFFFFF',
          color: COLOR.negro,
          fontFamily: FUENTE,
          fontWeight: 700,
          fontSize: 58,
          lineHeight: 1.18,
          padding: '28px 38px',
          borderRadius: '44px 44px 44px 10px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
          minWidth: 200,
        }}
      >
        {puntos ? (
          <span style={{letterSpacing: 10}}>{'•••'.slice(0, 1 + (Math.floor(t * 6) % 3))}</span>
        ) : (
          texto.slice(0, Math.ceil(texto.length * escribe))
        )}
      </div>
    </div>
  );
};

// Los pasos para dejar una reseña buscando en Google: caen uno tras otro, rápido, y se tachan.
export const Pasos: React.FC<{t: number; desde: number; hasta: number}> = ({t, desde, hasta}) => {
  if (t < desde || t > hasta) return null;
  const pasos = ['Abrir Google', 'Buscarte', 'Encontrar tu local', 'Bajar hasta reseñas', 'Elegir estrellas', 'Escribir'];
  const cada = Math.min(0.32, (hasta - desde - 0.6) / pasos.length);
  const tacha = rampa(t, desde + cada * pasos.length + 0.05, desde + cada * pasos.length + 0.35);
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <AbsoluteFill style={{background: 'rgba(14,14,12,0.55)'}} />
      {pasos.map((p, k) => {
        const e = resorte(t, desde + k * cada, 11, 260);
        if (t < desde + k * cada) return null;
        return (
          <div
            key={k}
            style={{
              position: 'absolute',
              left: k % 2 === 0 ? 90 : 230,
              top: 330 + k * 150,
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              padding: '20px 34px',
              borderRadius: 60,
              background: 'rgba(255,255,255,0.95)',
              fontFamily: FUENTE,
              fontWeight: 800,
              fontSize: 50,
              color: COLOR.negro,
              opacity: cl(e * 2),
              transform: `translateX(${(1 - e) * (k % 2 === 0 ? -400 : 400)}px) rotate(${(k % 2 === 0 ? -2 : 2) * e}deg)`,
              boxShadow: '0 12px 40px rgba(0,0,0,0.4)',
            }}
          >
            <span style={{width: 62, height: 62, borderRadius: 31, background: COLOR.rojo, color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 38}}>{k + 1}</span>
            {p}
          </div>
        );
      })}
      {tacha > 0 ? (
        <div style={{position: 'absolute', left: 60, top: 300, width: `${tacha * 960}px`, height: 18, background: COLOR.rojo, borderRadius: 9, transformOrigin: 'left center', transform: 'rotate(52deg)', boxShadow: '0 0 30px rgba(240,86,74,0.7)'}} />
      ) : null}
    </AbsoluteFill>
  );
};

// Cronómetro de 5 segundos que se llena mientras el cliente prueba.
export const Reloj: React.FC<{t: number; desde: number; hasta: number; x?: number; y?: number}> = ({t, desde, hasta, x = 540, y = 330}) => {
  if (t < desde || t > hasta + 0.6) return null;
  const p = cl((t - desde) / (hasta - desde));
  const listo = t >= hasta;
  const e = resorte(t, desde, 12, 240);
  const late = listo ? resorte(t, hasta, 8, 300) : 0;
  const r = 110;
  const c = 2 * Math.PI * r;
  return (
    <div style={{position: 'absolute', left: x - 140, top: y, width: 280, height: 280, opacity: cl(e * 2) * (1 - cl((t - hasta - 0.4) / 0.2)), transform: `scale(${(0.7 + 0.3 * e) * (1 + 0.12 * Math.sin(late * Math.PI))})`}}>
      <svg width={280} height={280} viewBox="0 0 280 280">
        <circle cx={140} cy={140} r={r + 18} fill="rgba(14,14,12,0.85)" />
        <circle cx={140} cy={140} r={r} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth={16} />
        <circle cx={140} cy={140} r={r} fill="none" stroke={listo ? COLOR.verde : COLOR.dorado} strokeWidth={16} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - p)} transform="rotate(-90 140 140)" />
      </svg>
      <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: FUENTE, color: '#FFFFFF'}}>
        <div style={{fontSize: 110, fontWeight: 900, lineHeight: 1, color: listo ? COLOR.verde : '#FFFFFF'}}>{listo ? '5' : Math.min(5, Math.floor(p * 5) + 1)}</div>
        <div style={{fontSize: 30, fontWeight: 700, letterSpacing: '0.12em', color: 'rgba(255,255,255,0.75)'}}>SEG</div>
      </div>
    </div>
  );
};
