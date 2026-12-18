// #63 · "+71 en 22 días" (25/10/2026). Corto SIN VOZ (11,5 s), para ponerle una música en tendencia desde TikTok y
// que se mire entero y se repita. El caso real del bodegón (La Casa del Pueblo, dio permiso para mostrar sus números):
// 553 reseñas el 2/10 y 624 el 24/10, desde que puso el exhibidor y la placa. Se dice como tiempo ("desde que la
// puso"), no como causa: son todas las reseñas del negocio, no solo las de la placa.
//   0 a 2,2 s   La barra con el exhibidor: "Este bodegón tenía 553 reseñas".
//   2,2 a 4     La mesa con la placa: "Puso esto en la barra y en las mesas".
//   4 a 8       El contador 553 → 624 y los días 1 → 22.
//   8 a 10,2    "+71 en 22 días".
//   10,2 a 11,5 coloznfc.com.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {FPS, FichaLocal, frena, pulso, rampa, resorte, suave} from '../../coloz/escena';
import {GuiaTikTok} from '../../coloz/GuiaTikTok';
import {COLOR, FUENTE, cargarFuente} from '../../coloz/marca';
import {Sonidos} from '../../coloz/Sonidos';
import type {Sonido} from '../../coloz/tipos';

cargarFuente();

export const DURACION_63 = 11.5;
const LETRA: React.CSSProperties = {fontFamily: FUENTE, fontWeight: 800, letterSpacing: '-0.01em', whiteSpace: 'nowrap'};
const contorno = (px: number): React.CSSProperties => ({WebkitTextStroke: `${px}px ${COLOR.negro}`, paintOrder: 'stroke fill', textShadow: '0 10px 26px rgba(0,0,0,0.6)'});
const ORO = COLOR.dorado;

const A = 2.2; // la mesa
const B = 4.0; // el contador
const C = 8.0; // +71
const D = 10.2; // la web

const Foto: React.FC<{src: string; t: number; desde: number; hasta: number; foco: [number, number]}> = ({src, t, desde, hasta, foco}) => {
  if (t < desde - 0.01 || t >= hasta) return null;
  const e = rampa(t, desde, desde + 0.22, frena);
  const z = 1.06 + 0.1 * rampa(t, desde, hasta, (x) => x);
  return (
    <AbsoluteFill style={{transform: `translateX(${desde > 0 ? 700 * (1 - e) : 0}px)`}}>
      <Img src={staticFile(src)} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, objectFit: 'cover', transform: `scale(${z})`, transformOrigin: `${foco[0]}px ${foco[1]}px`}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0) 38%, rgba(0,0,0,0) 70%, rgba(0,0,0,0.5) 100%)'}} />
    </AbsoluteFill>
  );
};

const Texto: React.FC<{t: number; en: number; sale: number; y: number; children: React.ReactNode; tam?: number}> = ({t, en, sale, y, children, tam = 92}) => {
  const p = resorte(t, en, 12, 230);
  const f = rampa(t, sale - 0.12, sale);
  if (p <= 0 || f >= 1) return null;
  return (
    <div style={{position: 'absolute', left: 490, top: y, transform: `translate(-50%, -50%) scale(${0.7 + 0.3 * p})`, opacity: Math.min(1, p * 2) * (1 - f), ...LETRA, ...contorno(14), fontSize: tam, color: '#FFFFFF', textAlign: 'center', lineHeight: 1.06}}>
      {children}
    </div>
  );
};

export const V63: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const cuenta = Math.round(553 + 71 * rampa(t, B + 0.3, C - 0.3, suave));
  const dia = Math.round(1 + 21 * rampa(t, B + 0.3, C - 0.3, suave));
  const golpe = pulso(t, C, 0.4);
  const sacude = Math.sin(t * 90) * 14 * golpe;
  const mas = resorte(t, C, 9, 250);
  const web = resorte(t, D, 11, 220);
  return (
    <AbsoluteFill style={{backgroundColor: COLOR.negro}}>
      <AbsoluteFill style={{transform: `translate(${sacude}px, ${sacude * 0.4}px)`}}>
        <Foto src="crudos/11-barra.jpg" t={t} desde={0} hasta={A} foco={[583, 1215]} />
        <Foto src="crudos/11-mesa-cerca.jpg" t={t} desde={A} hasta={B} foco={[551, 1052]} />
        <Foto src="crudos/11-mesas-b.jpg" t={t} desde={B} hasta={C} foco={[567, 1078]} />
        {t >= C ? (
          <AbsoluteFill style={{background: 'radial-gradient(80% 50% at 50% 45%, #2A2010, #0B0B0A 70%)'}} />
        ) : null}

        {/* 1. 553 */}
        <Texto t={t} en={0} sale={A} y={420} tam={78}>
          ESTE BODEGÓN TENÍA
        </Texto>
        {t < A ? (
          <div style={{position: 'absolute', left: 490, top: 600, transform: `translate(-50%, -50%) scale(${1 + 0.05 * Math.sin(t * 5)})`, ...LETRA, ...contorno(18), fontSize: 260, color: ORO}}>553</div>
        ) : null}
        <Texto t={t} en={0.15} sale={A} y={770} tam={70}>
          reseñas en Google
        </Texto>

        {/* 2. la placa */}
        <Texto t={t} en={A} sale={B} y={430}>
          PUSO ESTO
          <br />
          <span style={{color: ORO}}>EN LAS MESAS 👇</span>
        </Texto>

        {/* 3. el contador */}
        {t >= B && t < C ? (
          <>
            <div style={{position: 'absolute', left: 490, top: 470, transform: 'translate(-50%, -50%)', ...LETRA, ...contorno(16), fontSize: 64, color: '#FFFFFF'}}>
              DÍA <span style={{color: ORO, fontVariantNumeric: 'tabular-nums'}}>{dia}</span>
            </div>
            <div style={{position: 'absolute', left: 490, top: 640, transform: `translate(-50%, -50%) scale(${resorte(t, B, 11, 220)})`, ...LETRA, ...contorno(18), fontSize: 250, color: '#FFFFFF', fontVariantNumeric: 'tabular-nums'}}>{cuenta}</div>
            <FichaLocal x={100} y={1380} ancho={800} sello="CASO REAL" nombre="La Casa del Pueblo" rubro="Bodegón · Ingeniero Maschwitz" puntaje={t > B + 2 ? 4.6 : 4.5} resenas={cuenta} enfasisResenas={0.6} colorResenas={ORO} />
          </>
        ) : null}

        {/* 4. +71 */}
        {t >= C && t < D + 0.15 ? (
          <AbsoluteFill style={{opacity: 1 - rampa(t, D - 0.05, D + 0.15)}}>
            <div style={{position: 'absolute', left: 490, top: 760, transform: `translate(-50%, -50%) scale(${0.4 + 0.6 * mas}) rotate(${-4 * (1 - mas)}deg)`, ...LETRA, ...contorno(22), fontSize: 380, color: ORO}}>+71</div>
            <div style={{position: 'absolute', left: 490, top: 1010, transform: `translate(-50%, -50%) scale(${resorte(t, C + 0.25, 11, 230)})`, ...LETRA, ...contorno(16), fontSize: 120, color: '#FFFFFF'}}>EN 22 DÍAS</div>
            <div style={{position: 'absolute', left: 490, top: 1130, transform: `translate(-50%, -50%) scale(${resorte(t, C + 0.5, 11, 230)})`, ...LETRA, ...contorno(10), fontSize: 56, color: '#CFCBC0'}}>desde que puso la placa</div>
          </AbsoluteFill>
        ) : null}

        {/* 5. la web */}
        {t >= D - 0.1 ? <Img src={staticFile('crudos/53-placa.jpg')} style={{position: 'absolute', left: 0, top: 380, width: 1080, height: 1080, opacity: rampa(t, D - 0.1, D + 0.2), transform: `scale(${1.04 - 0.04 * rampa(t, D, DURACION_63, (x) => x)})`}} /> : null}
        {t >= D ? (
          <div style={{position: 'absolute', left: 490, top: 1560, transform: `translate(-50%, -50%) scale(${0.6 + 0.4 * web})`, opacity: Math.min(1, web * 2), display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>
            <div style={{background: COLOR.negro, border: `6px solid ${ORO}`, borderRadius: 60, padding: '24px 50px', ...LETRA, fontSize: 96, color: ORO, boxShadow: '0 20px 50px rgba(0,0,0,0.6)'}}>coloznfc.com</div>
          </div>
        ) : null}
      </AbsoluteFill>
      <Sonidos sonidos={SONIDOS} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};

const SONIDOS: Sonido[] = [
  {en: A, sfx: 'whip', vol: 0.22},
  {en: B, sfx: 'whip', vol: 0.22},
  ...Array.from({length: 14}, (_, k): Sonido => ({en: B + 0.3 + k * 0.26, sfx: 'tic', vol: 0.12})),
  {en: C, sfx: 'punch', vol: 0.32},
  {en: D, sfx: 'whoosh', vol: 0.2},
];
