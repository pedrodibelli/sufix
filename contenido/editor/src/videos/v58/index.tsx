// #58 · "¿Por qué siempre te aparece la misma?" (25/10/2026). Curiosidad para cualquiera que busca dónde comer, y
// para el dueño: cómo ordena Google Maps los locales. La ayuda oficial de Perfil de Empresa de Google dice que mira
// relevancia, distancia y prominencia, y que más reseñas y mejores puntajes pueden mejorar el posicionamiento local.
//   1. La búsqueda "pizzería" y la lista, con la primera marcada (título).
//   2. Las tres cosas, en tres tarjetas.
//   3. Uno: que tenga que ver con lo que buscaste.
//   4. Dos: qué tan cerca estás (el mapita).
//   5. Tres: qué tan conocido es (las reseñas que suben).
//   6. La frase de Google, palabra por palabra.
//   7. Las dos que no podés cambiar, con candado.
//   8. La que sí: se abre el candado.
//   9. Riko's y la mesa del bodegón (fotos reales).
//  10. "Guardalo si tenés un local", con el ícono de guardar.
// Voz: genérica hasta que Pedro grabe la suya (`node voz.mjs 58`).
import React from 'react';
import {AbsoluteFill, Audio, Img, staticFile, useCurrentFrame} from 'remotion';
import subs from '../../../public/subs/58.json';
import {Estrellas, FPS, Fondo, TituloGancho, frena, pulso, rampa, resorte, suave} from '../../coloz/escena';
import {GuiaTikTok} from '../../coloz/GuiaTikTok';
import {lector} from '../../coloz/guion';
import {COLOR, FUENTE, cargarFuente} from '../../coloz/marca';
import {Sonidos} from '../../coloz/Sonidos';
import {Subtitulos, type Palabra} from '../../coloz/Subtitulos';
import type {Sonido} from '../../coloz/tipos';

cargarFuente();

const PALABRAS = subs as Palabra[];
const {dice, termina} = lector(PALABRAS, '58');

const T = {
  pizzeria: dice('pizzería'),
  misma: dice('misma'),
  no: dice('no', 1),
  tres1: dice('tres', 1),
  uno: dice('uno'),
  buscaste: dice('buscaste'),
  dos: dice('dos'),
  cerca: dice('cerca'),
  tres2: dice('tres', 2) - 0.08, // "Y tres…"
  conocido: dice('conocido'),
  resenas1: dice('reseñas', 1),
  google3: dice('google', 3) - 0.06, // "Google lo escribe así"
  mas: dice('más'),
  posicion: dice('posición'),
  lo3: dice('lo', 3) - 0.06, // "Lo que buscan…"
  cambiar1: dice('cambiar', 1),
  tampoco: dice('tampoco'),
  si: dice('sí'),
  cuantas: dice('cuántas'),
  yo: dice('yo') - 0.06,
  cliente: dice('cliente') - 0.08,
  guardalo: dice('guardalo'),
  fin: termina('local', 2),
};
export const DURACION_58 = Math.round((T.fin + 1.4) * FPS) / FPS;

const LETRA: React.CSSProperties = {fontFamily: FUENTE, fontWeight: 800, letterSpacing: '-0.01em', whiteSpace: 'nowrap'};
const contorno = (px: number): React.CSSProperties => ({WebkitTextStroke: `${px}px ${COLOR.negro}`, paintOrder: 'stroke fill', textShadow: '0 10px 26px rgba(0,0,0,0.6)'});
const ORO = COLOR.dorado;
const AZUL = '#8AB4F8';

// 1. La búsqueda y la lista de resultados (datos inventados, dice EJEMPLO).
const RESULTADOS = [
  {nombre: 'Pizzería Don Tano', puntaje: 4.6, resenas: 1240},
  {nombre: 'La Napolitana', puntaje: 4.4, resenas: 530},
  {nombre: 'Pizza Bella', puntaje: 4.8, resenas: 41},
];
const Busqueda: React.FC<{t: number}> = ({t}) => {
  const sale = rampa(t, T.tres1 - 0.45, T.tres1 - 0.15, suave);
  if (sale >= 1) return null;
  const texto = 'pizzería';
  const escribe = texto.length;
  const corona = resorte(t, T.misma - 0.1, 10, 230);
  return (
    <AbsoluteFill style={{opacity: 1 - sale, transform: `translateY(${sale * -200}px) scale(${1 - sale * 0.2})`}}>
      <div style={{position: 'absolute', left: 70, top: 640, width: 840, height: 110, borderRadius: 55, background: '#2A2D33', display: 'flex', alignItems: 'center', gap: 22, padding: '0 36px', boxShadow: '0 20px 40px rgba(0,0,0,0.5)', fontFamily: FUENTE, fontSize: 50, color: '#EDEDED'}}>
        <svg width={46} height={46} viewBox="0 0 24 24"><circle cx={10} cy={10} r={7} fill="none" stroke="#BDBDBD" strokeWidth={2.6} /><line x1={15} y1={15} x2={21} y2={21} stroke="#BDBDBD" strokeWidth={2.6} strokeLinecap="round" /></svg>
        <span>{texto.slice(0, escribe)}</span>
        <span style={{width: 4, height: 52, background: Math.floor(t * 2.5) % 2 ? AZUL : 'transparent', marginLeft: -16}} />
      </div>
      {RESULTADOS.map((r, k) => {
        const p = 1;
        const flota = Math.sin(t * 2.2 + k * 0.9) * 6;
        const primero = k === 0;
        return (
          <div key={k} style={{position: 'absolute', left: 70, top: 800 + k * 200, width: 840, height: 175, borderRadius: 32, background: '#161616', border: primero && corona > 0 ? `5px solid ${ORO}` : '2px solid rgba(255,255,255,0.07)', boxShadow: primero && corona > 0 ? `0 0 ${50 * corona}px rgba(221,168,80,0.4)` : '0 16px 34px rgba(0,0,0,0.5)', padding: '26px 34px', fontFamily: FUENTE, transform: `translateY(${flota}px) scale(${primero ? 1 + 0.04 * corona : 1})`, opacity: p}}>
            <div style={{fontSize: 26, fontWeight: 750, letterSpacing: '0.2em', color: ORO}}>EJEMPLO</div>
            <div style={{fontSize: 52, fontWeight: 600, color: '#E3E3E3', marginTop: 4}}>{r.nombre}</div>
            <div style={{display: 'flex', alignItems: 'center', gap: 14, fontSize: 38, color: '#ABABAB', marginTop: 4}}>
              <span>{r.puntaje.toFixed(1).replace('.', ',')}</span>
              <Estrellas valor={r.puntaje} tam={32} paso={36} />
              <span>({r.resenas.toLocaleString('es-AR')})</span>
            </div>
            {primero && corona > 0 ? <div style={{position: 'absolute', right: 34, top: 40, transform: `scale(${corona})`, width: 96, height: 96, borderRadius: 48, background: ORO, color: COLOR.negro, ...LETRA, fontSize: 50, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>1°</div> : null}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// 2 a 8. Las tres cosas.
const COSAS = [
  {n: 1, icono: '🎯', texto: 'LO QUE BUSCASTE'},
  {n: 2, icono: '📍', texto: 'LA DISTANCIA'},
  {n: 3, icono: '⭐', texto: 'QUÉ TAN CONOCIDO ES'},
];
const Tarjetas: React.FC<{t: number}> = ({t}) => {
  const vive = t >= T.tres1 - 0.35 && t < T.yo + 0.2;
  if (!vive) return null;
  // se van para la frase de Google y vuelven
  const fueraCita = rampa(t, T.google3 - 0.1, T.google3 + 0.2, suave) * (1 - rampa(t, T.lo3 - 0.15, T.lo3 + 0.15, suave));
  const salida = rampa(t, T.yo - 0.1, T.yo + 0.2, suave);
  const foco = t < T.uno ? 0 : t < T.dos ? 1 : t < T.tres2 ? 2 : t < T.google3 ? 3 : t < T.si ? -1 : 3;
  const candado = [rampa(t, T.cambiar1 - 0.15, T.cambiar1 + 0.1), rampa(t, T.tampoco - 0.15, T.tampoco + 0.1)];
  const abre = rampa(t, T.si - 0.1, T.si + 0.25);
  const cuenta = Math.round(40 + 1200 * rampa(t, T.conocido, T.resenas1 + 0.4, frena) + 600 * rampa(t, T.cuantas - 0.2, T.yo, frena));
  return (
    <AbsoluteFill style={{opacity: (1 - fueraCita) * (1 - salida), transform: `translateX(${-1100 * salida}px) scale(${1 - 0.15 * fueraCita})`}}>
      {COSAS.map((c, k) => {
        const p = resorte(t, T.tres1 - 0.25 + k * 0.14, 13, 190);
        const activa = foco === k + 1;
        const apagada = (foco > 0 && foco !== k + 1) || (k < 2 && candado[k] > 0.5);
        const y = 520 + k * 300;
        const brillo = k === 2 ? abre : 0;
        return (
          <div key={k} style={{position: 'absolute', left: 70, top: y, width: 840, height: 260, borderRadius: 40, background: '#151515', border: `5px solid ${activa || brillo > 0.5 ? ORO : 'rgba(255,255,255,0.08)'}`, boxShadow: activa || brillo > 0.5 ? '0 0 60px rgba(221,168,80,0.35)' : '0 18px 40px rgba(0,0,0,0.5)', transform: `translateX(${(1 - p) * 1000}px) scale(${activa ? 1.04 : 1})`, opacity: apagada ? 0.4 : 1, display: 'flex', alignItems: 'center', gap: 30, padding: '0 40px', overflow: 'hidden'}}>
            <div style={{width: 120, height: 120, borderRadius: 60, background: (k < 2 && candado[k] > 0.5) ? '#3A3A36' : ORO, color: COLOR.negro, ...LETRA, fontSize: (k < 2 && candado[k] > 0.5) || (k === 2 && abre > 0.5) ? 66 : 72, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transform: `scale(${1 + 0.25 * pulso(t, k === 0 ? T.cambiar1 : k === 1 ? T.tampoco : T.si, 0.4)})`}}>{k < 2 && candado[k] > 0.5 ? '🔒' : k === 2 && abre > 0.5 ? '🔓' : c.n}</div>
            <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
              <div style={{...LETRA, fontSize: 48, color: '#FFFFFF'}}>
                {c.icono} {c.texto}
              </div>
              {/* el detalle de cada una */}
              {k === 0 ? (
                <div style={{display: 'flex', gap: 14, opacity: rampa(t, T.buscaste - 0.3, T.buscaste)}}>
                  <span style={{background: 'rgba(74,222,128,0.18)', color: COLOR.verde, borderRadius: 20, padding: '6px 18px', fontFamily: FUENTE, fontWeight: 700, fontSize: 38}}>Pizzería ✓</span>
                  <span style={{background: 'rgba(240,86,74,0.18)', color: COLOR.rojo, borderRadius: 20, padding: '6px 18px', fontFamily: FUENTE, fontWeight: 700, fontSize: 38}}>Heladería ✗</span>
                </div>
              ) : null}
              {k === 2 ? (
                <div style={{display: 'flex', alignItems: 'center', gap: 14, fontFamily: FUENTE, fontWeight: 800, fontSize: 44, color: ORO, opacity: rampa(t, T.conocido - 0.2, T.conocido + 0.1)}}>
                  <Estrellas valor={4.6} tam={36} paso={40} />
                  <span style={{fontVariantNumeric: 'tabular-nums'}}>{cuenta.toLocaleString('es-AR')} reseñas</span>
                </div>
              ) : null}
            </div>
            {/* el mapita de la distancia */}
            {k === 1 ? (
              <svg width={220} height={220} viewBox="-110 -110 220 220" style={{position: 'absolute', right: 30, top: 20, opacity: rampa(t, T.dos - 0.1, T.dos + 0.2)}}>
                <rect x={-110} y={-110} width={220} height={220} rx={30} fill="#1C2633" />
                <line x1={-110} y1={-30} x2={110} y2={10} stroke="#3A4A5E" strokeWidth={14} />
                <line x1={20} y1={-110} x2={-10} y2={110} stroke="#3A4A5E" strokeWidth={14} />
                <circle r={30 + 50 * ((t * 0.8) % 1)} fill="none" stroke={AZUL} strokeWidth={4} opacity={1 - ((t * 0.8) % 1)} />
                <circle r={14} fill="#1A73E8" stroke="#fff" strokeWidth={4} />
                {[[-60, -60], [55, -45], [-40, 60], [70, 70]].map(([x, y], j) => (
                  <path key={j} d={`M ${x} ${y} m -10 -14 a 10 10 0 1 1 20 0 c 0 8 -10 18 -10 18 s -10 -10 -10 -18 z`} fill={j < 2 ? COLOR.rojo : '#777'} />
                ))}
              </svg>
            ) : null}
            {/* los candados */}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// 6. La frase de Google, palabra por palabra.
const FRASE = ['Más', 'reseñas', 'y', 'mejores', 'puntajes', 'pueden', 'mejorar', 'tu', 'posición.'];
const Cita: React.FC<{t: number}> = ({t}) => {
  const p = rampa(t, T.google3 - 0.05, T.google3 + 0.3, frena);
  const sale = rampa(t, T.lo3 - 0.15, T.lo3 + 0.15);
  if (p <= 0 || sale >= 1) return null;
  const tiempos = FRASE.map((w, k) => {
    const encontrada = PALABRAS.find((x) => x.text.replace(/[.,]/g, '') === w.replace(/[.,]/g, '') && x.startMs / 1000 >= T.mas - 0.05);
    return encontrada ? encontrada.startMs / 1000 : T.mas + k * 0.25;
  });
  return (
    <AbsoluteFill style={{opacity: p * (1 - sale)}}>
      <div style={{position: 'absolute', left: 80, top: 640, width: 820, borderRadius: 40, background: '#F5F1E8', padding: '50px 56px 40px', boxShadow: '0 30px 70px rgba(0,0,0,0.6)', transform: `translateY(${(1 - p) * 120}px) rotate(${-1.5 * (1 - p)}deg)`}}>
        <div style={{position: 'absolute', left: 30, top: -70, fontFamily: 'Instrument Serif', fontSize: 240, color: ORO, lineHeight: 1}}>“</div>
        <div style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 74, lineHeight: 1.12, color: COLOR.negro, display: 'flex', flexWrap: 'wrap', gap: '0 18px'}}>
          {FRASE.map((w, k) => {
            const on = t >= tiempos[k] - 0.05;
            const clave = w.startsWith('reseñas') || w.startsWith('posición');
            return (
              <span key={k} style={{color: on ? (clave ? '#B07A1E' : COLOR.negro) : 'rgba(14,14,12,0.15)', transform: `translateY(${on ? 0 : 10}px)`, display: 'inline-block'}}>
                {w}
              </span>
            );
          })}
        </div>
        <div style={{marginTop: 26, fontFamily: FUENTE, fontWeight: 600, fontSize: 32, color: '#6B685E'}}>Ayuda de Perfil de Empresa de Google</div>
      </div>
    </AbsoluteFill>
  );
};

// 9. Las fotos reales.
const Fotos: React.FC<{t: number}> = ({t}) => {
  if (t < T.yo - 0.05 || t >= T.guardalo) return null;
  const segunda = t >= T.cliente;
  const desde = segunda ? T.cliente : T.yo;
  const hasta = segunda ? T.guardalo : T.cliente;
  const entra = rampa(t, desde - 0.05, desde + 0.25, frena);
  return (
    <AbsoluteFill style={{transform: `translateX(${900 * (1 - entra)}px)`}}>
      <Img src={staticFile(segunda ? 'crudos/11-mesas.jpg' : 'crudos/52-cli-rikos.jpg')} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, objectFit: 'cover', transform: `scale(${1.04 + 0.07 * rampa(t, desde, hasta, (x) => x)})`}} />
    </AbsoluteFill>
  );
};

// 10. "Guardalo si tenés un local".
const Cierre: React.FC<{t: number}> = ({t}) => {
  if (t < T.guardalo - 0.1) return null;
  const entra = rampa(t, T.guardalo - 0.1, T.guardalo + 0.2, frena);
  const icono = resorte(t, T.guardalo - 0.05, 9, 240);
  const llena = rampa(t, T.guardalo + 0.25, T.guardalo + 0.45);
  const b = resorte(t, T.guardalo + 0.3, 11, 220);
  return (
    <AbsoluteFill style={{transform: `translateX(${1000 * (1 - entra)}px)`}}>
      <Fondo t={t} tono="dorado" />
      <div style={{position: 'absolute', left: 490, top: 760, transform: `translate(-50%, -50%) scale(${icono * (1 + 0.15 * pulso(t, T.guardalo + 0.45, 0.4))})`}}>
        <svg width={260} height={300} viewBox="0 0 26 30" style={{filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.6))'}}>
          <path d="M 3 2 H 23 V 28 L 13 21 L 3 28 Z" fill={llena > 0.5 ? '#FACE15' : '#FFFFFF'} stroke={COLOR.negro} strokeWidth={1.2} strokeLinejoin="round" />
        </svg>
      </div>
      <div style={{position: 'absolute', left: 490, top: 1040, transform: `translate(-50%, -50%) scale(${0.7 + 0.3 * icono})`, ...LETRA, ...contorno(14), fontSize: 120, color: '#FFFFFF'}}>GUARDALO</div>
      {b > 0 ? <div style={{position: 'absolute', left: 490, top: 1170, transform: `translate(-50%, -50%) scale(${0.7 + 0.3 * b})`, opacity: Math.min(1, b * 2), ...LETRA, ...contorno(12), fontSize: 66, color: ORO}}>si tenés un local</div> : null}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------------------------------------------
const teclas = (): Sonido[] => [];
const SONIDOS: Sonido[] = [
  {en: 0.02, sfx: 'whoosh', vol: 0.28},
  ...teclas(),
  {en: T.misma - 0.08, sfx: 'ding', vol: 0.3}, // el primero
  {en: T.no + 0.1, sfx: 'whip', vol: 0.28}, // las tres cosas
  {en: T.tres1 - 0.25, sfx: 'mouse-click', vol: 0.36},
  {en: T.tres1 - 0.11, sfx: 'mouse-click', vol: 0.36},
  {en: T.tres1 + 0.03, sfx: 'mouse-click', vol: 0.36},
  {en: T.uno - 0.05, sfx: 'zoom', vol: 0.22},
  {en: T.buscaste - 0.3, sfx: 'ding', vol: 0.24},
  {en: T.dos - 0.05, sfx: 'zoom', vol: 0.22},
  {en: T.tres2 - 0.05, sfx: 'zoom', vol: 0.22},
  {en: T.resenas1 - 0.1, sfx: 'cha-ching', vol: 0.26},
  {en: T.google3 - 0.05, sfx: 'page-turn', vol: 0.4}, // la frase
  {en: T.posicion - 0.05, sfx: 'punch', vol: 0.34},
  {en: T.lo3 - 0.1, sfx: 'whoosh', vol: 0.24},
  {en: T.cambiar1 - 0.12, sfx: 'mouse-click', vol: 0.45}, // candado
  {en: T.tampoco - 0.12, sfx: 'mouse-click', vol: 0.45},
  {en: T.si - 0.08, sfx: 'switch', vol: 0.4}, // se abre
  {en: T.si + 0.05, sfx: 'ding', vol: 0.3},
  {en: T.yo - 0.05, sfx: 'whip', vol: 0.3}, // las fotos
  {en: T.cliente, sfx: 'chasquido', vol: 0.3},
  {en: T.guardalo - 0.08, sfx: 'whoosh', vol: 0.26},
  {en: T.guardalo + 0.42, sfx: 'mouse-click', vol: 0.45},
];

// Sin subtítulo: el título, la frase de Google (está escrita) y el cierre.
const SUBS = PALABRAS.filter((w) => {
  const s = w.startMs / 1000;
  return s >= T.no - 0.05 && !(s >= T.mas - 0.05 && s < T.lo3 - 0.05) && s < T.guardalo - 0.05;
});

const temblor = (t: number) => {
  const golpes: [number, number][] = [
    [T.posicion, 10],
    [T.si, 10],
  ];
  let x = 0;
  for (const [en, f] of golpes) {
    const d = t - en;
    if (d >= 0 && d < 0.35) x += Math.sin(d * 90) * f * (1 - d / 0.35);
  }
  return x;
};

export const V58: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const sacude = temblor(t);
  return (
    <AbsoluteFill style={{backgroundColor: COLOR.negro}}>
      <AbsoluteFill style={{transform: `translate(${sacude}px, ${sacude * 0.5}px)`}}>
        {t < T.yo + 0.3 ? <Fondo t={t} tono={t >= T.google3 && t < T.lo3 ? 'dorado' : 'azul'} /> : null}
        <Busqueda t={t} />
        <Tarjetas t={t} />
        <Cita t={t} />
        <Fotos t={t} />
        <Cierre t={t} />
        {t < T.no + 0.3 ? (
          <TituloGancho
            t={t}
            renglones={[
              {texto: '¿POR QUÉ SIEMPRE', tam: 92},
              {texto: 'TE APARECE LA MISMA?', tam: 74, dorado: true},
            ]}
            sale={T.no}
            late={T.misma}
          />
        ) : null}
      </AbsoluteFill>
      <Subtitulos
        palabras={SUBS}
        doradas={['casualidad.', 'tres', 'buscaste.', 'cerca', 'conocido', 'reseñas.', 'cambiar.', 'tampoco.', 'cuántas', 'placas', 'momento.']}
        alturas={[
          {desde: 0, hasta: T.yo, y: 1570},
          {desde: T.yo, hasta: 999, y: 330},
        ]}
      />
      <Audio src={staticFile('crudos/58-voz.wav')} />
      <Sonidos sonidos={SONIDOS} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};
