// #61 · "¿Es peligroso apoyar el celu?" (25/10/2026). La duda que tienen muchos al ver una placa: un chip como el
// NTAG215 (el de las placas) tiene 504 bytes de memoria, unos 500 caracteres; no puede instalar nada ni leer el
// celular, solo pasa un link (como un QR); en el iPhone aparece un aviso y uno decide; el riesgo es a dónde lleva el
// link; los de Coloz se graban y se protegen con contraseña. Cierre: "comentá si alguna vez te dio miedo".
//   1. El celu que se acerca a una tarjeta con alerta (título).
//   2. El chip y su memoria: 500 lugarcitos que se llenan con un link; un mensaje de WhatsApp es más largo.
//   3. No instala nada ni ve tus fotos: solo un link, como un QR.
//   4. El aviso del iPhone y el dedo que decide.
//   5. El riesgo: a dónde te lleva el link.
//   6. Su placa con contraseña: nadie la puede cambiar.
//   7. La toma real del toque y la reseña.
//   8. "COMENTÁ".
// Voz: genérica hasta que Pedro grabe la suya (`node voz.mjs 61`).
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import subs from '../../../public/subs/61.json';
import {FPS, Fondo, TituloGancho, frena, pulso, rampa, resorte, suave} from '../../coloz/escena';
import {GuiaTikTok} from '../../coloz/GuiaTikTok';
import {lector} from '../../coloz/guion';
import {COLOR, FUENTE, cargarFuente} from '../../coloz/marca';
import {Sonidos} from '../../coloz/Sonidos';
import {Subtitulos, type Palabra} from '../../coloz/Subtitulos';
import type {Sonido} from '../../coloz/tipos';

cargarFuente();

const PALABRAS = subs as Palabra[];
const {dice, termina} = lector(PALABRAS, '61');

const T = {
  peligroso: dice('peligroso'),
  lo1: dice('lo', 1) - 0.06,
  chip: dice('chip'),
  memoria: dice('memoria'),
  quinientos: dice('500'),
  menos: dice('menos'),
  whatsapp: dice('whatsapp'),
  no1: dice('no', 1) - 0.06,
  instalarte: dice('instalarte'),
  fotos: dice('fotos'),
  link1: dice('link', 1),
  qr1: dice('qr', 1),
  en: dice('en', 2) - 0.06, // "En el iPhone…" (la 1 es "en una tarjeta")
  aviso: dice('aviso'),
  decidis: dice('decidís'),
  abris: dice('abrís'),
  riesgo: dice('riesgo') - 0.12,
  donde: dice('dónde'),
  link2: dice('link', 2),
  por: dice('por') - 0.06,
  contrasena: dice('contraseña'),
  nadie: dice('nadie'),
  llevan: dice('llevan') - 0.14,
  comenta: dice('comentá'),
  fin: termina('celu', 2),
};
export const DURACION_61 = Math.round((T.fin + 1.4) * FPS) / FPS;

const LETRA: React.CSSProperties = {fontFamily: FUENTE, fontWeight: 800, letterSpacing: '-0.01em', whiteSpace: 'nowrap'};
const contorno = (px: number): React.CSSProperties => ({WebkitTextStroke: `${px}px ${COLOR.negro}`, paintOrder: 'stroke fill', textShadow: '0 10px 26px rgba(0,0,0,0.6)'});
const ORO = COLOR.dorado;
const ROJO = COLOR.rojo;
const VERDE = COLOR.verde;
const AZUL = '#8AB4F8';

// Un celular dibujado (de frente), con lo que se le ponga en la pantalla.
const Celu: React.FC<{x: number; y: number; ancho: number; giro?: number; children?: React.ReactNode}> = ({x, y, ancho, giro = 0, children}) => {
  const alto = ancho * 2.05;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: ancho, height: alto, transform: `translate(-50%, -50%) rotate(${giro}deg)`, borderRadius: ancho * 0.16, background: '#0D0E11', border: `${ancho * 0.03}px solid #3A3F4A`, boxShadow: '0 40px 80px rgba(0,0,0,0.7)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: '50%', top: ancho * 0.05, width: ancho * 0.3, height: ancho * 0.08, borderRadius: ancho * 0.05, background: '#000', transform: 'translateX(-50%)', zIndex: 3}} />
      {children}
    </div>
  );
};

// 1. El celu que se acerca a la tarjeta, con alerta.
const Arranque: React.FC<{t: number}> = ({t}) => {
  const sale = rampa(t, T.lo1 - 0.1, T.lo1 + 0.2, suave);
  if (sale >= 1) return null;
  const acerca = rampa(t, 0, T.lo1, suave);
  const alerta = (Math.sin(t * 9) + 1) / 2;
  return (
    <AbsoluteFill style={{opacity: 1 - sale, transform: `scale(${1 + 0.3 * sale})`}}>
      {/* la tarjeta */}
      <div style={{position: 'absolute', left: 490, top: 1230, width: 420, height: 420, transform: 'translate(-50%, -50%)', borderRadius: 34, background: '#111', border: '3px solid #333', boxShadow: `0 0 ${40 + 40 * alerta}px rgba(240,86,74,${0.25 + 0.3 * alerta})`}}>
        <svg width={420} height={420} viewBox="-60 -60 120 120">
          <g stroke="#FFFFFF" strokeWidth={6} fill="none" strokeLinecap="round">
            <path d="M -20 -24 A 32 32 0 0 1 -20 24" opacity={0.6} />
            <path d="M -4 -36 A 48 48 0 0 1 -4 36" opacity={0.8} />
            <path d="M 12 -48 A 64 64 0 0 1 12 48" />
          </g>
        </svg>
      </div>
      {[0, 1, 2].map((k) => {
        const f = ((t * 0.9 + k / 3) % 1);
        return <div key={k} style={{position: 'absolute', left: 490, top: 1230, width: 420 + f * 500, height: 420 + f * 500, transform: 'translate(-50%, -50%)', borderRadius: 60, border: `6px solid ${ROJO}`, opacity: (1 - f) * 0.6}} />;
      })}
      <div style={{position: 'absolute', left: 760, top: 1000, transform: `translate(-50%, -50%) scale(${0.9 + 0.15 * alerta})`, fontSize: 150}}>⚠️</div>
      <Celu x={490 + 40 * (1 - acerca)} y={720 + 260 * acerca} ancho={300} giro={-8 + 8 * acerca}>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(160deg, #24304A, #0B0F18)'}} />
      </Celu>
    </AbsoluteFill>
  );
};

// 2. El chip y su memoria.
const LINK = 'https://q.coloznfc.com/r/';
const Memoria: React.FC<{t: number}> = ({t}) => {
  const p = rampa(t, T.lo1 - 0.05, T.lo1 + 0.25, frena);
  const sale = rampa(t, T.no1 - 0.1, T.no1 + 0.15);
  if (p <= 0 || sale >= 1) return null;
  const chip = resorte(t, T.lo1 + 0.12, 11, 200);
  const caja = rampa(t, T.memoria - 0.15, T.memoria + 0.15);
  const llena = Math.round(500 * rampa(t, T.quinientos - 0.2, T.quinientos + 0.7, suave));
  const wsp = resorte(t, T.whatsapp - 0.45, 11, 200);
  const cols = 25;
  return (
    <AbsoluteFill style={{opacity: p * (1 - sale)}}>
      {/* el chip */}
      <div style={{position: 'absolute', left: 490, top: 520, transform: `translate(-50%, -50%) scale(${chip})`, width: 150, height: 150, borderRadius: 18, background: 'linear-gradient(145deg, #E9EDF3, #9AA3B2)', border: `5px solid ${ORO}`, boxShadow: `0 0 40px rgba(221,168,80,0.4)`}}>
        {Array.from({length: 6}, (_, k) => (
          <div key={k} style={{position: 'absolute', left: k % 2 ? 'auto' : -22, right: k % 2 ? -22 : 'auto', top: 22 + Math.floor(k / 2) * 40, width: 22, height: 10, background: ORO}} />
        ))}
        <div style={{position: 'absolute', left: 45, top: 45, width: 60, height: 60, borderRadius: 8, background: '#3A3F4A'}} />
      </div>
      {/* la memoria: 500 lugarcitos */}
      {caja > 0 ? (
        <div style={{position: 'absolute', left: 490, top: 680, transform: `translate(-50%, 0) scale(${0.9 + 0.1 * caja})`, opacity: caja, padding: 18, borderRadius: 26, background: '#101114', border: `4px solid ${AZUL}`, display: 'grid', gridTemplateColumns: `repeat(${cols}, 28px)`, gap: 3}}>
          {Array.from({length: 500}, (_, k) => {
            const ocupado = k < llena;
            const letra = (LINK + 'A7k2Qp9'.repeat(80))[k];
            return (
              <div key={k} style={{width: 28, height: 28, borderRadius: 5, background: ocupado ? 'rgba(138,180,248,0.25)' : '#1E2129', color: ocupado ? '#DDE8FF' : 'transparent', fontFamily: 'monospace', fontSize: 18, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                {ocupado ? letra : ''}
              </div>
            );
          })}
        </div>
      ) : null}
      {llena > 0 ? <div style={{position: 'absolute', left: 860, top: 600, transform: 'translate(-50%, 0)', ...LETRA, ...contorno(10), fontSize: 72, color: AZUL, fontVariantNumeric: 'tabular-nums'}}>{llena}</div> : null}
      {/* el mensaje de WhatsApp, más largo */}
      {wsp > 0 ? (
        <div style={{position: 'absolute', left: 100, top: 980, transform: `translateY(${(1 - wsp) * 300}px) rotate(-2deg)`, opacity: Math.min(1, wsp * 2), width: 800, padding: '26px 30px', borderRadius: '30px 30px 30px 6px', background: '#1F5C4B', boxShadow: '0 24px 50px rgba(0,0,0,0.6)', fontFamily: FUENTE, fontSize: 36, lineHeight: 1.3, color: '#E9F5EF'}}>
          Che, te cuento cómo me fue hoy. Arranqué temprano, pasé por tres locales, en el primero el dueño no estaba, en el segundo me dijeron que vuelva el lunes y en el tercero me compraron dos. Después fui a almorzar y a la tarde seguí con otros dos más, uno en la esquina y otro enfrente de la plaza, y mañana vuelvo para la otra cuadra…
          <div style={{textAlign: 'right', fontSize: 26, opacity: 0.7, marginTop: 8}}>18:42 ✓✓</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// 3. No instala nada ni ve tus fotos: solo un link.
const SoloLink: React.FC<{t: number}> = ({t}) => {
  const p = rampa(t, T.no1 - 0.05, T.no1 + 0.25, frena);
  const sale = rampa(t, T.en - 0.1, T.en + 0.15);
  if (p <= 0 || sale >= 1) return null;
  const iconos: [string, string, number][] = [
    ['⬇️', 'Instalar', T.instalarte],
    ['🖼️', 'Fotos', T.fotos - 0.1],
    ['👤', 'Contactos', T.fotos + 0.15],
  ];
  const link = resorte(t, T.link1 - 0.2, 11, 220);
  const igual = resorte(t, T.qr1 - 0.15, 11, 220);
  return (
    <AbsoluteFill style={{opacity: p * (1 - sale)}}>
      {iconos.map(([ic, etq, en], k) => {
        const e = resorte(t, T.no1 + k * 0.1, 12, 200);
        const tacha = rampa(t, en, en + 0.2);
        const x = 210 + k * 280;
        return (
          <div key={k} style={{position: 'absolute', left: x, top: 640, transform: `translate(-50%, -50%) scale(${e})`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12}}>
            <div style={{position: 'relative', width: 200, height: 200, borderRadius: 46, background: '#1B1D22', border: '3px solid #2E323B', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 110}}>
              {ic}
              <svg width={200} height={200} style={{position: 'absolute', left: 0, top: 0}}>
                <path d="M 30 30 L 170 170" stroke={ROJO} strokeWidth={16} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - tacha} />
              </svg>
            </div>
            <div style={{...LETRA, ...contorno(8), fontSize: 42, color: tacha > 0.5 ? ROJO : '#FFFFFF'}}>{etq}</div>
          </div>
        );
      })}
      {link > 0 ? (
        <div style={{position: 'absolute', left: 490, top: 1000, transform: `translate(-50%, -50%) scale(${link})`, display: 'flex', alignItems: 'center', gap: 26}}>
          <div style={{background: '#F5F1E8', color: '#1A57C9', borderRadius: 40, padding: '18px 34px', fontFamily: FUENTE, fontWeight: 700, fontSize: 50, boxShadow: '0 16px 34px rgba(0,0,0,0.5)'}}>🔗 un link</div>
          {igual > 0 ? (
            <>
              <div style={{...LETRA, ...contorno(12), fontSize: 110, color: ORO, transform: `scale(${igual})`}}>=</div>
              <div style={{transform: `scale(${igual})`, width: 150, height: 150, borderRadius: 18, background: '#F5F1E8', padding: 14, boxSizing: 'border-box', display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 3}}>
                {Array.from({length: 49}, (_, k) => {
                  const r = Math.floor(k / 7);
                  const c = k % 7;
                  const ojo = (r < 3 && c < 3) || (r < 3 && c > 3) || (r > 3 && c < 3);
                  const on = ojo ? !(r % 6 === 1 && c % 6 === 1) : (k * 37) % 5 < 2;
                  return <div key={k} style={{background: on ? COLOR.negro : 'transparent', borderRadius: 2}} />;
                })}
              </div>
            </>
          ) : null}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// 4. El aviso del iPhone.
const Aviso: React.FC<{t: number}> = ({t}) => {
  const p = rampa(t, T.en - 0.05, T.en + 0.3, frena);
  const sale = rampa(t, T.riesgo - 0.1, T.riesgo + 0.15);
  if (p <= 0 || sale >= 1) return null;
  const baja = resorte(t, T.aviso - 0.35, 13, 190);
  const dedo = rampa(t, T.decidis - 0.2, T.abris - 0.05, suave);
  const toca = t >= T.abris - 0.05;
  return (
    <AbsoluteFill style={{opacity: p * (1 - sale)}}>
      <Celu x={490} y={960} ancho={470} giro={0}>
        <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(120% 80% at 30% 20%, #3B4E7A, #121826 70%)'}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: FUENTE, fontWeight: 300, fontSize: 130, color: '#F2F2F2', letterSpacing: '-0.03em'}}>18:42</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center', fontFamily: FUENTE, fontWeight: 600, fontSize: 30, color: '#DADADA'}}>sábado 25 de octubre</div>
        {/* el aviso */}
        <div style={{position: 'absolute', left: 22, right: 22, top: 330 - (1 - baja) * 260, opacity: Math.min(1, baja * 2), borderRadius: 34, background: toca ? 'rgba(235,235,240,0.98)' : 'rgba(245,245,247,0.92)', padding: '22px 24px', boxShadow: '0 16px 40px rgba(0,0,0,0.45)', transform: `scale(${toca ? 0.97 : 1})`, fontFamily: FUENTE}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <div style={{width: 54, height: 54, borderRadius: 14, background: '#1A73E8', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 30}}>📶</div>
            <div style={{fontWeight: 700, fontSize: 30, color: '#111'}}>Etiqueta NFC</div>
            <div style={{marginLeft: 'auto', fontSize: 24, color: '#777'}}>ahora</div>
          </div>
          <div style={{marginTop: 10, fontSize: 30, color: '#222', lineHeight: 1.25}}>Tocá para abrir el link</div>
        </div>
      </Celu>
      {/* el dedo */}
      <div style={{position: 'absolute', left: 560 - 40 * dedo, top: 1500 - 1060 * dedo, transform: `translate(-50%, -50%) rotate(-20deg) scale(${toca ? 0.92 : 1})`, fontSize: 170, opacity: rampa(t, T.decidis - 0.3, T.decidis - 0.1)}}>👆</div>
      {toca ? <div style={{position: 'absolute', left: 490, top: 1560, transform: `translate(-50%, 0) scale(${resorte(t, T.abris - 0.05, 11, 240)})`, background: VERDE, color: COLOR.negro, borderRadius: 24, padding: '10px 30px', ...LETRA, fontSize: 60}}>VOS DECIDÍS</div> : null}
    </AbsoluteFill>
  );
};

// 5. El riesgo: a dónde te lleva el link.
const Riesgo: React.FC<{t: number}> = ({t}) => {
  const p = rampa(t, T.riesgo - 0.05, T.riesgo + 0.25, frena);
  const sale = rampa(t, T.por - 0.1, T.por + 0.15);
  if (p <= 0 || sale >= 1) return null;
  const viaja = rampa(t, T.donde - 0.3, T.link2 + 0.2, suave);
  const pregunta = resorte(t, T.donde - 0.1, 10, 230);
  return (
    <AbsoluteFill style={{opacity: p * (1 - sale), transform: 'scale(1.22)', transformOrigin: '490px 960px'}}>
      <div style={{position: 'absolute', left: 270, top: 620, transform: 'translate(-50%, -50%)', display: 'flex', gap: 24}}>
        <div style={{width: 150, height: 150, borderRadius: 30, background: '#1B1D22', border: '3px solid #2E323B', display: 'flex', alignItems: 'center', justifyContent: 'center', ...LETRA, fontSize: 52, color: '#FFFFFF'}}>NFC</div>
        <div style={{width: 150, height: 150, borderRadius: 30, background: '#1B1D22', border: '3px solid #2E323B', display: 'flex', alignItems: 'center', justifyContent: 'center', ...LETRA, fontSize: 60, color: '#FFFFFF'}}>QR</div>
      </div>
      <div style={{position: 'absolute', left: 270, top: 720, ...LETRA, ...contorno(8), fontSize: 40, color: '#CFCBC0', transform: 'translateX(-50%)'}}>lo mismo</div>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <path d="M 290 800 C 330 1050, 560 1050, 640 1180" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth={8} strokeDasharray="20 16" />
      </svg>
      <div style={{position: 'absolute', left: 290 + 350 * viaja, top: 800 + 380 * viaja - Math.sin(Math.PI * viaja) * 120, transform: 'translate(-50%, -50%)', background: '#F5F1E8', color: '#1A57C9', borderRadius: 30, padding: '10px 24px', fontFamily: FUENTE, fontWeight: 700, fontSize: 40, boxShadow: '0 12px 26px rgba(0,0,0,0.5)'}}>🔗 link</div>
      <div style={{position: 'absolute', left: 690, top: 1300, transform: `translate(-50%, -50%) scale(${pregunta})`, width: 300, height: 300, borderRadius: 150, background: '#1B1D22', border: `6px solid ${ORO}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 180}}>🌐</div>
      {pregunta > 0 ? <div style={{position: 'absolute', left: 850, top: 1120, transform: `translate(-50%, -50%) scale(${pregunta})`, ...LETRA, ...contorno(14), fontSize: 180, color: ORO}}>?</div> : null}
    </AbsoluteFill>
  );
};

// 6. Su placa, con contraseña.
const Protegida: React.FC<{t: number}> = ({t}) => {
  const p = rampa(t, T.por - 0.05, T.por + 0.3, frena);
  if (p <= 0 || t >= T.llevan + 0.1) return null;
  const graba = rampa(t, T.por + 0.4, T.contrasena - 0.2);
  const candado = resorte(t, T.contrasena - 0.1, 10, 240);
  const intento = rampa(t, T.nadie - 0.4, T.nadie + 0.1, suave);
  const rebota = t >= T.nadie + 0.1 ? Math.sin((t - T.nadie - 0.1) * 40) * 18 * Math.max(0, 1 - (t - T.nadie - 0.1) * 3) : 0;
  return (
    <AbsoluteFill style={{transform: `translateX(${1000 * (1 - p)}px)`}}>
      <AbsoluteFill style={{backgroundColor: '#0B0B0A'}} />
      <Img src={staticFile('crudos/53-placa.jpg')} style={{position: 'absolute', left: 0, top: 420, width: 1080, height: 1080}} />
      {/* el chip que se graba */}
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <circle cx={414} cy={1107} r={86} fill="none" stroke={ORO} strokeWidth={8} pathLength={1} strokeDasharray={`${graba} 1`} transform="rotate(-90 414 1107)" style={{filter: `drop-shadow(0 0 12px ${ORO})`}} />
      </svg>
      {candado > 0 ? (
        <div style={{position: 'absolute', left: 414, top: 1107, transform: `translate(-50%, -50%) scale(${candado})`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
          <div style={{fontSize: 130}}>🔒</div>
          <div style={{background: COLOR.negro, border: `3px solid ${ORO}`, borderRadius: 16, padding: '4px 18px', ...LETRA, fontSize: 44, color: ORO, letterSpacing: '0.2em'}}>••••••</div>
        </div>
      ) : null}
      {/* otro celu que intenta cambiarla */}
      {intento > 0 ? (
        <>
          <Celu x={900 - 120 * intento + rebota} y={1500 - 230 * intento} ancho={210} giro={-18}>
            <div style={{position: 'absolute', inset: 0, background: '#1B1D22', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FUENTE, fontWeight: 700, fontSize: 26, color: '#BDBDBD', textAlign: 'center', padding: 16}}>Escribir etiqueta…</div>
          </Celu>
          {t >= T.nadie + 0.1 ? <div style={{position: 'absolute', left: 490, top: 330, transform: `translate(-50%, 0) scale(${resorte(t, T.nadie + 0.1, 10, 240)})`, background: ROJO, color: '#fff', borderRadius: 24, padding: '10px 30px', ...LETRA, fontSize: 60}}>✗ PROTEGIDA</div> : null}
        </>
      ) : null}
    </AbsoluteFill>
  );
};

// 7. La toma real.
const Toma: React.FC<{t: number}> = ({t}) => {
  if (t < T.llevan || t >= T.comenta) return null;
  const entra = rampa(t, T.llevan, T.llevan + 0.3, frena);
  return (
    <AbsoluteFill style={{transform: `scale(${1.1 - 0.1 * entra})`, filter: entra < 1 ? `blur(${(1 - entra) * 10}px)` : undefined}}>
      <Sequence from={Math.round(T.llevan * FPS)} layout="none">
        <OffthreadVideo src={staticFile('crudos/47-nfc.mp4')} startFrom={Math.round(1.2 * FPS)} muted style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, objectFit: 'cover'}} />
      </Sequence>
    </AbsoluteFill>
  );
};

// 8. El cierre.
const Cierre: React.FC<{t: number}> = ({t}) => {
  if (t < T.comenta - 0.1) return null;
  const entra = rampa(t, T.comenta - 0.1, T.comenta + 0.2, frena);
  const a = resorte(t, T.comenta - 0.05, 10, 230);
  const b = resorte(t, T.comenta + 0.4, 11, 220);
  return (
    <AbsoluteFill style={{transform: `translateX(${1000 * (1 - entra)}px)`}}>
      <Fondo t={t} tono="dorado" />
      <div style={{position: 'absolute', left: 490, top: 740, transform: `translate(-50%, -50%) scale(${a}) rotate(${Math.sin(t * 4) * 4}deg)`, fontSize: 220}}>💬</div>
      <div style={{position: 'absolute', left: 490, top: 990, transform: `translate(-50%, -50%) scale(${0.7 + 0.3 * a})`, ...LETRA, ...contorno(14), fontSize: 124, color: '#FFFFFF'}}>COMENTÁ</div>
      {b > 0 ? (
        <div style={{position: 'absolute', left: 490, top: 1150, transform: `translate(-50%, -50%) scale(${0.7 + 0.3 * b})`, opacity: Math.min(1, b * 2), ...LETRA, ...contorno(11), fontSize: 58, color: ORO, textAlign: 'center', lineHeight: 1.15}}>
          si alguna vez te dio
          <br />miedo apoyar el celu
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------------------------------------------
const SONIDOS: Sonido[] = [
  {en: 0.02, sfx: 'shocking', vol: 0.2},
  {en: T.peligroso - 0.05, sfx: 'tun', vol: 0.3},
  {en: T.lo1, sfx: 'whoosh', vol: 0.26}, // el chip
  {en: T.chip - 0.1, sfx: 'ding', vol: 0.24},
  {en: T.memoria - 0.1, sfx: 'zoom', vol: 0.22},
  ...Array.from({length: 10}, (_, k): Sonido => ({en: T.quinientos - 0.2 + k * 0.09, sfx: 'tic', vol: 0.14})),
  {en: T.whatsapp - 0.45, sfx: 'whoosh', vol: 0.24},
  {en: T.no1, sfx: 'whip', vol: 0.26}, // los íconos
  {en: T.instalarte, sfx: 'record-scratch', vol: 0.2},
  {en: T.fotos - 0.1, sfx: 'mouse-click', vol: 0.36},
  {en: T.fotos + 0.15, sfx: 'mouse-click', vol: 0.36},
  {en: T.link1 - 0.2, sfx: 'ding', vol: 0.26},
  {en: T.qr1 - 0.15, sfx: 'punch', vol: 0.3},
  {en: T.en, sfx: 'whoosh', vol: 0.24}, // el iPhone
  {en: T.aviso - 0.35, sfx: 'ding', vol: 0.3},
  {en: T.abris - 0.05, sfx: 'mouse-click', vol: 0.45},
  {en: T.riesgo, sfx: 'whoosh', vol: 0.24},
  {en: T.donde - 0.1, sfx: 'zoom', vol: 0.24},
  {en: T.por, sfx: 'whip', vol: 0.3}, // su placa
  {en: T.contrasena - 0.1, sfx: 'switch', vol: 0.42},
  {en: T.nadie + 0.1, sfx: 'price-is-right-fail', vol: 0.22},
  {en: T.llevan, sfx: 'chasquido', vol: 0.3},
  {en: T.comenta - 0.1, sfx: 'whoosh', vol: 0.26},
];

// Sin subtítulo: el título y el cierre.
const SUBS = PALABRAS.filter((w) => {
  const s = w.startMs / 1000;
  return s >= T.lo1 - 0.05 && s < T.comenta - 0.05;
});

export const V61: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const golpe = pulso(t, T.nadie + 0.1, 0.35);
  const sacude = Math.sin(t * 90) * 10 * golpe;
  return (
    <AbsoluteFill style={{backgroundColor: COLOR.negro}}>
      <AbsoluteFill style={{transform: `translate(${sacude}px, 0)`}}>
        {t < T.llevan + 0.3 ? <Fondo t={t} tono={t < T.lo1 ? 'rojo' : 'azul'} /> : null}
        <Arranque t={t} />
        <Memoria t={t} />
        <SoloLink t={t} />
        <Aviso t={t} />
        <Riesgo t={t} />
        <Protegida t={t} />
        <Toma t={t} />
        <Cierre t={t} />
        {t < T.lo1 + 0.3 ? (
          <TituloGancho
            t={t}
            renglones={[
              {texto: '¿ES PELIGROSO', tam: 110},
              {texto: 'APOYAR EL CELU?', tam: 96, dorado: true},
            ]}
            sale={T.lo1}
            late={T.peligroso}
          />
        ) : null}
      </AbsoluteFill>
      <Subtitulos
        palabras={SUBS}
        doradas={['chip', 'memoria.', '500', 'WhatsApp.', 'nada,', 'fotos.', 'link,', 'QR.', 'aviso,', 'decidís', 'riesgo', 'link.', 'contraseña.', 'nadie', 'reseña']}
        alturas={[
          {desde: 0, hasta: T.en, y: 1600},
          {desde: T.en, hasta: T.riesgo, y: 400},
          {desde: T.riesgo, hasta: T.llevan, y: 1640},
          {desde: T.llevan, hasta: 999, y: 330},
        ]}
      />
      <Audio src={staticFile('crudos/61-voz.wav')} />
      <Sonidos sonidos={SONIDOS} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};
