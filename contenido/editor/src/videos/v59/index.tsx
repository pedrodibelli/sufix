// #59 · "Google borró 170 millones de reseñas" (25/10/2026). Curiosidad con un número enorme: Google bloqueó o
// borró más de 170 millones de reseñas que violaban sus reglas en 2023 (su informe de 2024). Dar algo a cambio de una
// reseña está prohibido por Google (también es una regla del negocio: nunca proponerlo). El producto aparece como la
// forma limpia: pedírsela al que se fue contento y hacérselo fácil. Cierre: "comentá si te pidieron una reseña a
// cambio de algo" (a casi todos les pasó: llena los comentarios).
//   1. El contador que sube a 170.000.000 y las reseñas que caen a la trituradora (título).
//   2. Truchas: compradas, inventadas, a cambio de algo.
//   3. Ojo: el postre o el descuento por cinco estrellas también es trampa.
//   4. Google te las puede borrar todas (la papelera).
//   5. ¿Cómo conseguís más sin trampa?
//   6. Los clientes contentos, cada uno con su estrella; fácil.
//   7. La toma real del escaneo: nada a cambio, en el momento.
//   8. "COMENTÁ".
// Voz: genérica hasta que Pedro grabe la suya (`node voz.mjs 59`).
import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import subs from '../../../public/subs/59.json';
import {Estrellas, Etiqueta, FPS, Fondo, frena, pulso, rampa, resorte, suave} from '../../coloz/escena';
import {GuiaTikTok} from '../../coloz/GuiaTikTok';
import {lector} from '../../coloz/guion';
import {COLOR, FUENTE, cargarFuente} from '../../coloz/marca';
import {Sonidos} from '../../coloz/Sonidos';
import {Subtitulos, type Palabra} from '../../coloz/Subtitulos';
import type {Sonido} from '../../coloz/tipos';

cargarFuente();

const PALABRAS = subs as Palabra[];
const {dice, termina} = lector(PALABRAS, '59');

const T = {
  numero: dice('170'),
  ano: dice('año'),
  sabes: dice('¿sabés'),
  porque: dice('porque'),
  truchas: dice('truchas'),
  compradas: dice('compradas'),
  inventadas: dice('inventadas'),
  cambio1: dice('cambio', 1),
  ojo: dice('y', 1) - 0.06,
  postre: dice('postre'),
  descuento: dice('descuento'),
  cinco: dice('cinco'),
  trampa1: dice('trampa', 1),
  google2: dice('google', 2) - 0.06,
  borrar: dice('borrar'),
  todas: dice('todas'),
  entonces: dice('entonces') - 0.06,
  trampa2: dice('trampa', 2),
  pidiendo: dice('pidiéndoselas') - 0.06,
  contentos: dice('contentos'),
  facil: dice('fácil'),
  para: dice('para', 2) - 0.06, // "Para eso hice esto" (la 1 es "para que te deje")
  apoyan: dice('apoyan'),
  nada: dice('nada'),
  momento: dice('momento'),
  comenta: dice('comentá'),
  fin: termina('algo', 2),
};
export const DURACION_59 = Math.round((T.fin + 1.4) * FPS) / FPS;

const LETRA: React.CSSProperties = {fontFamily: FUENTE, fontWeight: 800, letterSpacing: '-0.01em', whiteSpace: 'nowrap'};
const contorno = (px: number): React.CSSProperties => ({WebkitTextStroke: `${px}px ${COLOR.negro}`, paintOrder: 'stroke fill', textShadow: '0 10px 26px rgba(0,0,0,0.6)'});
const ORO = COLOR.dorado;
const ROJO = COLOR.rojo;

// Una reseña chiquita (inventada).
const NOMBRES = ['Juan P.', 'Caro M.', 'Lucho R.', 'Meli S.', 'Tomi G.', 'Flor A.', 'Nico B.', 'Sofi L.', 'Agus T.', 'Vale C.'];
const COLORES = ['#00897B', '#F4511E', '#3949AB', '#8E24AA', '#6D4C41', '#D81B60', '#43A047', '#1E88E5', '#FB8C00', '#5E35B1'];
const Resena: React.FC<{k: number; ancho?: number; sello?: string; selloP?: number; estrellas?: number}> = ({k, ancho = 560, sello, selloP = 0, estrellas = 5}) => (
  <div style={{position: 'relative', width: ancho, padding: '20px 26px', borderRadius: 28, background: '#1B1B1B', boxShadow: '0 18px 40px rgba(0,0,0,0.55), 0 0 0 2px rgba(255,255,255,0.06)', fontFamily: FUENTE}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
      <div style={{width: 58, height: 58, borderRadius: 29, background: COLORES[k % 10], color: '#fff', fontWeight: 800, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{NOMBRES[k % 10][0]}</div>
      <div>
        <div style={{color: '#EDEDED', fontWeight: 700, fontSize: 34}}>{NOMBRES[k % 10]}</div>
        <Estrellas valor={estrellas} tam={28} paso={32} />
      </div>
    </div>
    <div style={{marginTop: 12, height: 14, width: '86%', borderRadius: 7, background: '#3A3A3A'}} />
    <div style={{marginTop: 10, height: 14, width: '62%', borderRadius: 7, background: '#3A3A3A'}} />
    {sello && selloP > 0 ? (
      <div style={{position: 'absolute', right: 24, top: 30, transform: `rotate(-14deg) scale(${2 - selloP})`, opacity: Math.min(1, selloP * 1.5), border: `6px solid ${ROJO}`, color: ROJO, borderRadius: 14, padding: '4px 16px', ...LETRA, fontSize: 40, background: 'rgba(14,14,12,0.6)'}}>{sello}</div>
    ) : null}
  </div>
);

// 1. El contador y la trituradora.
const Arranque: React.FC<{t: number}> = ({t}) => {
  const sale = rampa(t, T.porque - 0.1, T.porque + 0.2, suave);
  if (sale >= 1) return null;
  const cuenta = 150000000 + 20000000 * rampa(t, 0, T.numero + 0.9, frena);
  const pregunta = resorte(t, T.sabes - 0.1, 9, 230);
  return (
    <AbsoluteFill style={{opacity: 1 - sale, transform: `scale(${1 + 0.2 * sale})`}}>
      {/* las reseñas que caen */}
      {Array.from({length: 10}, (_, k) => {
        const nace = k * 0.32;
        const d = ((t - nace) % 3.2 + 3.2) % 3.2;
        if (t < nace) return null;
        const y = 600 + d * 330;
        const x = 140 + ((k * 173) % 560);
        const entra = y > 1380 ? Math.min(1, (y - 1380) / 120) : 0;
        return (
          <div key={k} style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${((k * 29) % 30) - 15}deg) scale(${0.55 * (1 - entra * 0.6)})`, opacity: 1 - entra}}>
            <Resena k={k} />
          </div>
        );
      })}
      {/* la trituradora */}
      <div style={{position: 'absolute', left: 120, top: 1400, width: 760, height: 150, borderRadius: 28, background: 'linear-gradient(180deg, #3A3F4A, #1E2129)', border: '4px solid #4A5060', boxShadow: '0 20px 40px rgba(0,0,0,0.6)'}}>
        <div style={{position: 'absolute', left: 40, right: 40, top: -10, height: 22, borderRadius: 11, background: '#0B0C10'}} />
        <div style={{position: 'absolute', left: 30, bottom: 26, width: 18, height: 18, borderRadius: 9, background: ROJO, boxShadow: `0 0 14px ${ROJO}`}} />
      </div>
      {Array.from({length: 18}, (_, k) => {
        const d = ((t * 1.4 + k / 18) % 1);
        return <div key={`t${k}`} style={{position: 'absolute', left: 170 + k * 38, top: 1550 + d * 160, width: 10, height: 50, borderRadius: 4, background: '#5A5A5A', opacity: 1 - d}} />;
      })}
      {/* el título con el número */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 318, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${1.08 - 0.08 * rampa(t, 0, 0.3, frena)})`}}>
        <div style={{...LETRA, ...contorno(15), fontSize: 110, color: '#FFFFFF', lineHeight: 1.02}}>GOOGLE BORRÓ</div>
        <div style={{...LETRA, ...contorno(16), fontSize: 132, color: ORO, lineHeight: 1, fontVariantNumeric: 'tabular-nums', transform: `scale(${1 + 0.08 * pulso(t, T.numero + 0.9, 0.5)})`}}>{Math.round(cuenta).toLocaleString('es-AR')}</div>
        <div style={{...LETRA, ...contorno(14), fontSize: 92, color: '#FFFFFF', lineHeight: 1.05}}>DE RESEÑAS</div>
      </div>
      {pregunta > 0 ? <div style={{position: 'absolute', left: 490, top: 960, transform: `translate(-50%, -50%) scale(${pregunta}) rotate(${(1 - pregunta) * 30}deg)`, ...LETRA, ...contorno(18), fontSize: 300, color: '#FFFFFF'}}>?</div> : null}
    </AbsoluteFill>
  );
};

// 2. Truchas.
const Truchas: React.FC<{t: number}> = ({t}) => {
  const p = rampa(t, T.porque - 0.05, T.porque + 0.25, frena);
  const sale = rampa(t, T.ojo - 0.1, T.ojo + 0.2, suave);
  if (p <= 0 || sale >= 1) return null;
  const sellos = [T.compradas - 0.05, T.inventadas - 0.05, T.cambio1 - 0.1];
  const textos = ['COMPRADA', 'INVENTADA', 'A CAMBIO'];
  const iconos = ['💵', '🤖', '🎁'];
  return (
    <AbsoluteFill style={{opacity: p * (1 - sale), transform: `translateX(${-1000 * sale}px)`}}>
      {[0, 1, 2].map((k) => {
        const e = resorte(t, T.porque + k * 0.1, 13, 200);
        const s = rampa(t, sellos[k], sellos[k] + 0.18, frena);
        const falsa = rampa(t, T.truchas - 0.05, T.truchas + 0.2);
        return (
          <div key={k} style={{position: 'absolute', left: 90, top: 560 + k * 280, transform: `translateX(${(1 - e) * 900}px) rotate(${k === 1 ? 1.5 : -1}deg)`, display: 'flex', alignItems: 'center', gap: 20}}>
            <div style={{opacity: 1 - 0.35 * falsa, filter: falsa > 0.5 ? 'grayscale(0.6)' : undefined}}>
              <Resena k={k + 3} ancho={600} sello={textos[k]} selloP={s} />
            </div>
            <div style={{fontSize: 110, transform: `scale(${s})`}}>{iconos[k]}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// 3. El postre o el descuento por cinco estrellas: trampa.
const Trampa: React.FC<{t: number}> = ({t}) => {
  const p = rampa(t, T.ojo - 0.05, T.ojo + 0.25, frena);
  const sale = rampa(t, T.google2 - 0.1, T.google2 + 0.15);
  if (p <= 0 || sale >= 1) return null;
  const ojo = resorte(t, T.ojo, 10, 230) * (1 - rampa(t, T.postre - 0.4, T.postre - 0.1));
  const postre = resorte(t, T.postre - 0.12, 11, 220);
  const desc = resorte(t, T.descuento - 0.12, 11, 220);
  const estrellas = resorte(t, T.cinco - 0.12, 11, 220);
  const flecha = rampa(t, T.cinco - 0.3, T.cinco + 0.1);
  const cruz = rampa(t, T.trampa1 - 0.12, T.trampa1 + 0.12);
  return (
    <AbsoluteFill style={{opacity: p * (1 - sale)}}>
      {ojo > 0 ? <div style={{position: 'absolute', left: 490, top: 900, transform: `translate(-50%, -50%) scale(${ojo})`, display: 'flex', alignItems: 'center', gap: 20}}><span style={{fontSize: 200}}>⚠️</span><span style={{...LETRA, ...contorno(16), fontSize: 170, color: '#FFD54F'}}>OJO</span></div> : null}
      {/* lo que se ofrece */}
      <div style={{position: 'absolute', left: 250, top: 860, transform: 'translate(-50%, -50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 40}}>
        <div style={{fontSize: 190, transform: `scale(${postre})`}}>🍰</div>
        <div style={{transform: `scale(${desc}) rotate(-6deg)`, background: '#F5F1E8', color: ROJO, borderRadius: 20, padding: '14px 30px', ...LETRA, fontSize: 80, border: `5px dashed ${ROJO}`}}>-10%</div>
      </div>
      {/* las flechas del cambio */}
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: flecha}}>
        <path d="M 420 780 C 500 700, 560 700, 620 780" fill="none" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" />
        <path d="M 600 750 L 624 784 L 588 790" fill="none" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 620 960 C 560 1040, 500 1040, 420 960" fill="none" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" />
        <path d="M 440 990 L 416 956 L 452 950" fill="none" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {/* las cinco estrellas */}
      <div style={{position: 'absolute', left: 740, top: 870, transform: `translate(-50%, -50%) scale(${estrellas})`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
        <Estrellas valor={5} tam={58} paso={64} />
        <div style={{...LETRA, ...contorno(10), fontSize: 54, color: '#FBBC04'}}>5 ESTRELLAS</div>
      </div>
      {cruz > 0 ? (
        <>
          <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
            <path d="M 150 620 L 850 1140" stroke={ROJO} strokeWidth={26} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - cruz} />
            <path d="M 850 620 L 150 1140" stroke={ROJO} strokeWidth={26} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - rampa(t, T.trampa1, T.trampa1 + 0.2)} />
          </svg>
          <div style={{position: 'absolute', left: 490, top: 1260, transform: `translate(-50%, -50%) rotate(-6deg) scale(${resorte(t, T.trampa1 - 0.05, 9, 240)})`, border: `8px solid ${ROJO}`, color: ROJO, borderRadius: 20, padding: '6px 34px', ...LETRA, fontSize: 110, background: 'rgba(14,14,12,0.85)'}}>TRAMPA</div>
        </>
      ) : null}
    </AbsoluteFill>
  );
};

// 4. La papelera.
const Papelera: React.FC<{t: number}> = ({t}) => {
  const p = rampa(t, T.google2 - 0.05, T.google2 + 0.2, frena);
  const sale = rampa(t, T.entonces - 0.1, T.entonces + 0.15);
  if (p <= 0 || sale >= 1) return null;
  const quedan = Math.round(128 * (1 - rampa(t, T.borrar - 0.1, T.todas + 0.4, suave)));
  return (
    <AbsoluteFill style={{opacity: p * (1 - sale)}}>
      {Array.from({length: 8}, (_, k) => {
        const parte = T.borrar - 0.2 + k * 0.1;
        const d = rampa(t, parte, parte + 0.45, (x) => x * x);
        if (d >= 1) return null;
        const x0 = 160 + (k % 4) * 220;
        const y0 = 560 + Math.floor(k / 4) * 170;
        return (
          <div key={k} style={{position: 'absolute', left: x0 + (490 - x0) * d, top: y0 + (1250 - y0) * d, transform: `translate(-50%, -50%) scale(${0.42 * (1 - d * 0.8)}) rotate(${d * 200}deg)`, opacity: 1 - d * 0.3}}>
            <Resena k={k} />
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 490, top: 1290, transform: `translate(-50%, -50%) scale(${1 + 0.1 * pulso(t, T.todas, 0.4)})`, fontSize: 260}}>🗑️</div>
      <div style={{position: 'absolute', left: 490, top: 960, transform: 'translate(-50%, -50%)', ...LETRA, ...contorno(14), fontSize: 110, color: quedan === 0 ? ROJO : '#FFFFFF', fontVariantNumeric: 'tabular-nums', opacity: rampa(t, T.borrar - 0.3, T.borrar)}}>{quedan} reseñas</div>
    </AbsoluteFill>
  );
};

// 5 y 6. ¿Cómo? Los clientes contentos.
const Contentos: React.FC<{t: number}> = ({t}) => {
  const p = rampa(t, T.entonces - 0.05, T.entonces + 0.25, frena);
  const sale = rampa(t, T.para - 0.1, T.para + 0.15);
  if (p <= 0 || sale >= 1) return null;
  const pregunta = resorte(t, T.entonces, 11, 220) * (1 - rampa(t, T.pidiendo - 0.2, T.pidiendo + 0.1));
  const caras = ['😋', '😊', '🥰', '😄', '🤩'];
  const suma = Math.round(47 * rampa(t, T.pidiendo + 0.2, T.facil, (x) => x));
  const facil = resorte(t, T.facil - 0.1, 10, 240);
  return (
    <AbsoluteFill style={{opacity: p * (1 - sale)}}>
      {pregunta > 0 ? (
        <div style={{position: 'absolute', left: 490, top: 920, transform: `translate(-50%, -50%) scale(${pregunta})`}}>
          <div style={{fontSize: 260, transform: `rotate(${Math.sin(t * 3) * 8}deg)`}}>🤔</div>
          {Array.from({length: 6}, (_, k) => {
            const a = t * 1.6 + (k / 6) * Math.PI * 2;
            return <div key={k} style={{position: 'absolute', left: 130 + Math.cos(a) * 240 - 30, top: 130 + Math.sin(a) * 160 - 30, fontSize: 60}}>⭐</div>;
          })}
        </div>
      ) : null}
      {t >= T.pidiendo - 0.1 ? (
        <>
          {caras.map((c, k) => {
            const e = resorte(t, T.pidiendo + k * 0.18, 12, 200);
            const vuela = rampa(t, T.pidiendo + 0.4 + k * 0.35, T.pidiendo + 1.0 + k * 0.35, suave);
            return (
              <div key={k} style={{position: 'absolute', left: 140 + k * 175, top: 1180, transform: `translate(-50%, -50%) scale(${e})`}}>
                <div style={{fontSize: 130}}>{c}</div>
                {vuela > 0 && vuela < 1 ? <div style={{position: 'absolute', left: 30 + (350 - k * 175) * vuela, top: -40 - 420 * vuela, fontSize: 70}}>⭐</div> : null}
              </div>
            );
          })}
          <div style={{position: 'absolute', left: 490, top: 680, transform: 'translate(-50%, -50%)', display: 'flex', alignItems: 'center', gap: 20}}>
            <Estrellas valor={5} tam={56} paso={62} />
            <span style={{...LETRA, ...contorno(12), fontSize: 100, color: COLOR.verde, fontVariantNumeric: 'tabular-nums'}}>+{suma}</span>
          </div>
          <div style={{position: 'absolute', left: 490, top: 790, transform: 'translate(-50%, 0)', ...LETRA, ...contorno(8), fontSize: 44, color: '#CFCBC0'}}>reseñas de verdad</div>
          {facil > 0 ? <div style={{position: 'absolute', left: 490, top: 940, transform: `translate(-50%, -50%) scale(${facil}) rotate(-4deg)`, background: COLOR.verde, color: COLOR.negro, borderRadius: 26, padding: '10px 34px', ...LETRA, fontSize: 86}}>1 TOQUE</div> : null}
        </>
      ) : null}
    </AbsoluteFill>
  );
};

// 7. La toma real del escaneo, con los dos tildes.
const Toma: React.FC<{t: number}> = ({t}) => {
  if (t < T.para || t >= T.comenta) return null;
  const entra = rampa(t, T.para, T.para + 0.3, frena);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `scale(${1.1 - 0.1 * entra})`, filter: entra < 1 ? `blur(${(1 - entra) * 10}px)` : undefined}}>
        <Sequence from={Math.round(T.para * FPS)} layout="none">
          <OffthreadVideo src={staticFile('crudos/45-resena.mp4')} startFrom={Math.round(1.0 * FPS)} muted style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, objectFit: 'cover'}} />
        </Sequence>
      </AbsoluteFill>
      <Etiqueta x={90} y={430} texto="NADA A CAMBIO" marca="si" p={resorte(t, T.nada - 0.08, 12, 230)} tam={56} />
      <Etiqueta x={90} y={550} texto="EN EL MOMENTO" marca="si" p={resorte(t, T.momento - 0.08, 12, 230)} tam={56} />
    </AbsoluteFill>
  );
};

// 8. El cierre.
const Cierre: React.FC<{t: number}> = ({t}) => {
  if (t < T.comenta - 0.1) return null;
  const entra = rampa(t, T.comenta - 0.1, T.comenta + 0.2, frena);
  const a = resorte(t, T.comenta - 0.05, 10, 230);
  const b = resorte(t, T.comenta + 0.35, 11, 220);
  return (
    <AbsoluteFill style={{transform: `translateX(${1000 * (1 - entra)}px)`}}>
      <Fondo t={t} tono="dorado" />
      <div style={{position: 'absolute', left: 490, top: 760, transform: `translate(-50%, -50%) scale(${a}) rotate(${Math.sin(t * 4) * 4}deg)`, fontSize: 230}}>💬</div>
      <div style={{position: 'absolute', left: 490, top: 1010, transform: `translate(-50%, -50%) scale(${0.7 + 0.3 * a})`, ...LETRA, ...contorno(14), fontSize: 124, color: '#FFFFFF'}}>COMENTÁ</div>
      {b > 0 ? (
        <div style={{position: 'absolute', left: 490, top: 1160, transform: `translate(-50%, -50%) scale(${0.7 + 0.3 * b})`, opacity: Math.min(1, b * 2), ...LETRA, ...contorno(11), fontSize: 56, color: ORO, textAlign: 'center', lineHeight: 1.15}}>
          si te pidieron una reseña
          <br />a cambio de algo
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------------------------------------------
const SONIDOS: Sonido[] = [
  {en: 0.02, sfx: 'woosh-grave', vol: 0.3}, // la trituradora
  {en: 0.1, sfx: 'zoom', vol: 0.24}, // el número sube
  {en: T.numero + 0.9, sfx: 'punch', vol: 0.4},
  {en: T.sabes - 0.1, sfx: 'vine-boom', vol: 0.26}, // ?
  {en: T.porque - 0.08, sfx: 'whoosh', vol: 0.26},
  {en: T.truchas - 0.04, sfx: 'record-scratch', vol: 0.24},
  {en: T.compradas - 0.04, sfx: 'punch', vol: 0.32},
  {en: T.inventadas - 0.04, sfx: 'punch', vol: 0.32},
  {en: T.cambio1 - 0.08, sfx: 'punch', vol: 0.32},
  {en: T.ojo, sfx: 'shocking', vol: 0.2},
  {en: T.postre - 0.1, sfx: 'chasquido', vol: 0.32},
  {en: T.descuento - 0.1, sfx: 'chasquido', vol: 0.32},
  {en: T.cinco - 0.1, sfx: 'ding', vol: 0.28},
  {en: T.trampa1 - 0.1, sfx: 'price-is-right-fail', vol: 0.26},
  {en: T.google2, sfx: 'whoosh', vol: 0.24},
  {en: T.borrar - 0.05, sfx: 'woosh-grave', vol: 0.3},
  {en: T.todas, sfx: 'tun', vol: 0.34},
  {en: T.entonces, sfx: 'zoom', vol: 0.22},
  {en: T.pidiendo + 0.4, sfx: 'ding', vol: 0.22},
  {en: T.pidiendo + 0.75, sfx: 'ding', vol: 0.22},
  {en: T.pidiendo + 1.1, sfx: 'ding', vol: 0.22},
  {en: T.pidiendo + 1.45, sfx: 'ding', vol: 0.22},
  {en: T.facil - 0.08, sfx: 'punch', vol: 0.34},
  {en: T.para, sfx: 'chasquido', vol: 0.3}, // la toma
  {en: T.nada - 0.08, sfx: 'mouse-click', vol: 0.42},
  {en: T.momento - 0.08, sfx: 'mouse-click', vol: 0.42},
  {en: T.comenta - 0.1, sfx: 'whoosh', vol: 0.26},
];

// Sin subtítulo: el título (con el número), los tildes y el cierre.
const SUBS = PALABRAS.filter((w) => {
  const s = w.startMs / 1000;
  return s >= T.sabes - 0.05 && !(s >= T.nada - 0.05 && s < T.comenta) && s < T.comenta - 0.05;
});

const temblor = (t: number) => {
  const golpes: [number, number][] = [
    [T.numero + 0.9, 12],
    [T.trampa1, 18],
    [T.todas, 12],
  ];
  let x = 0;
  for (const [en, f] of golpes) {
    const d = t - en;
    if (d >= 0 && d < 0.35) x += Math.sin(d * 90) * f * (1 - d / 0.35);
  }
  return x;
};

export const V59: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const sacude = temblor(t);
  return (
    <AbsoluteFill style={{backgroundColor: COLOR.negro}}>
      <AbsoluteFill style={{transform: `translate(${sacude}px, ${sacude * 0.5}px)`}}>
        {t < T.para + 0.3 ? <Fondo t={t} tono={t < T.porque || (t >= T.ojo && t < T.entonces) ? 'rojo' : 'azul'} /> : null}
        <Arranque t={t} />
        <Truchas t={t} />
        <Trampa t={t} />
        <Papelera t={t} />
        <Contentos t={t} />
        <Toma t={t} />
        <Cierre t={t} />
      </AbsoluteFill>
      <Subtitulos
        palabras={SUBS}
        doradas={['truchas.', 'compradas,', 'inventadas,', 'algo.', 'postre', 'descuento', 'trampa.', 'todas.', 'trampa?', 'contentos.', 'fácil.', 'reseña.']}
        alturas={[
          {desde: 0, hasta: T.para, y: 1560},
          {desde: T.para, hasta: 999, y: 330},
        ]}
      />
      <Audio src={staticFile('crudos/59-voz.wav')} />
      <Sonidos sonidos={SONIDOS} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};
