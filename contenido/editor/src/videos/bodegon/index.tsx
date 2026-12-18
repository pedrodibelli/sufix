// "El bodegón" (7/11/2026, de las ideas de Claude): el caso real de La Casa del Pueblo Bodegón (Ing. Maschwitz; el
// dueño dio permiso para mostrar sus números). Fotos reales de la instalación (web/assets/clientes/originales), sin
// retocar, y encima la ficha de Google con los números de verdad: 553 reseñas y 4,5 el 2/10, 640 y 4,6 el 30/10 (+87).
// El contador pasa por las mediciones reales del medio (608 el 19/10, 609 el 20/10, 616 el 23/10, 624 el 24/10). No
// promete nada: muestra lo que pasó y el seguimiento a 30, 60 y 90 días (a este le falta medir los 60 y los 90).
// La voz: MODELO=eleven_v4 TEMPO=1.2 PAUSA=0.38 node crudo-narrado.mjs bodegon colo
// Render: npx remotion render src/index-reels.ts bodegon "../Videos/Por subir/Ideas de Claude/El bodegón, caso real.mp4"
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame} from 'remotion';
import datosVoz from '../../../public/bodegon/colo/datos.json';
import {FUENTE, cargarFuente} from '../../coloz/marca';
import {Comenta, Confeti, Estrellas, GEO, Logo, Niebla, TINTA, Titulares, sp, tramo, type Grupo} from '../dosresto/capas';

cargarFuente();

const INICIO = 4;
const f = (s: number) => Math.round(INICIO + s * 30);
type Nota = {desde: number; hasta: number; palabras: [string, number][]; dichas: [string, number, number][]};
type Datos = {total: number; notas: Nota[]};
const datos = datosVoz as unknown as Datos;
const N = datos.notas;
const TODAS = N.flatMap((n) => n.dichas);
const w = (palabra: string, k = 0) => {
  const x = TODAS.filter(([p]) => p === palabra)[k];
  if (!x) throw new Error(`El guion no dice "${palabra}" (${k})`);
  return f(x[1]);
};
const nota = (n: number) => f(N[n].desde);
const T = {
  ochenta: w('ochenta'), mes: w('mes'),
  se: nota(1), casa: w('casa'),
  el2: nota(2), octubre: w('octubre'), placas: w('placas'),
  ese: nota(3), quinientas: w('quinientas'), google: w('google'),
  el30: nota(4), treinta: w('treinta'), medir: w('medir'),
  seiscientas: w('seiscientas'),
  ochenta2: w('ochenta', 1), nuevas: w('nuevas'),
  casi: nota(7), desaparecen: w('desaparecen'),
  yo: nota(8), t30: w('treinta', 1), t60: w('sesenta'), t90: w('noventa'),
  muestro: w('muestro'), numeros: w('numeros'),
  asi: nota(10), sirve: w('sirve'),
  si: nota(11), comenta: w('comenta'), y11: f(N[11].dichas.filter(([p]) => p === 'y')[0][1]),
};
const FIN_VOZ = f(datos.total);
const COLA = 54;
export const DURACION_BODEGON = (FIN_VOZ + COLA) / 30;

// las mediciones reales (día de octubre, reseñas)
const MEDIDAS: [number, number][] = [[2, 553], [19, 608], [20, 609], [23, 616], [24, 624], [30, 640]];
const resenasDel = (dia: number) => {
  for (let i = 1; i < MEDIDAS.length; i++) {
    const [d1, r1] = MEDIDAS[i];
    const [d0, r0] = MEDIDAS[i - 1];
    if (dia <= d1) return Math.round(r0 + ((r1 - r0) * (dia - d0)) / (d1 - d0));
  }
  return 640;
};

// ---------- Una foto real, quieta o acercándose despacio (sin retocar) ----------
const Foto: React.FC<{src: string; desde: number; hasta: number; zoom?: [number, number]; foco?: [number, number]; borra?: number}> = ({src, desde, hasta, zoom = [1, 1.08], foco = [0.5, 0.5], borra = 0}) => {
  const fr = useCurrentFrame();
  if (fr < desde - 1 || fr > hasta + 8) return null;
  const t = tramo(fr, desde, hasta + 8);
  const z = zoom[0] + (zoom[1] - zoom[0]) * t;
  const entra = tramo(fr, desde - 1, desde + 5);
  return (
    <AbsoluteFill style={{opacity: entra, filter: borra ? `blur(${borra}px) brightness(.9)` : undefined}}>
      <Img src={staticFile(`bodegon/${src}.jpg`)} style={{width: 1080, height: 1920, transform: `scale(${z})`, transformOrigin: `${foco[0] * 100}% ${foco[1] * 100}%`}} />
    </AbsoluteFill>
  );
};

// ---------- La ficha de Google del bodegón, con sus números de verdad ----------
const Ficha: React.FC<{resenas: number; nota: number; desde: number; hasta: number; top: number; escala?: number; marca?: number}> = ({resenas, nota, desde, hasta, top, escala = 1, marca = 0}) => {
  const fr = useCurrentFrame();
  if (fr < desde - 1 || fr > hasta + 8) return null;
  const e = sp(fr, desde, 13, 170) * (1 - tramo(fr, hasta, hasta + 8));
  const llenas = Math.round(nota * 2) / 2;
  return (
    <div style={{position: 'absolute', left: 540, top, transform: `translate(-50%, 0) scale(${escala * (0.7 + 0.3 * e)})`, transformOrigin: '50% 0', opacity: Math.min(1, e * 1.5)}}>
      <div style={{width: 760, background: '#FFFFFF', borderRadius: 34, padding: '28px 34px', boxShadow: '0 24px 60px rgba(0,0,0,.28)', fontFamily: FUENTE}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <div style={{fontFamily: GEO, fontWeight: 700, fontSize: 30}}>
            <span style={{color: '#4285F4'}}>G</span><span style={{color: '#EA4335'}}>o</span><span style={{color: '#FBBC05'}}>o</span><span style={{color: '#4285F4'}}>g</span><span style={{color: '#34A853'}}>l</span><span style={{color: '#EA4335'}}>e</span>
          </div>
          <div style={{fontSize: 24, color: '#5F6368', fontWeight: 600}}>Maps</div>
        </div>
        <div style={{fontFamily: GEO, fontWeight: 700, fontSize: 46, color: '#202124', marginTop: 12, lineHeight: 1.1}}>La Casa del Pueblo Bodegón</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 14}}>
          <span style={{fontSize: 44, fontWeight: 700, color: '#202124'}}>{nota.toFixed(1).replace('.', ',')}</span>
          <Estrellas tam={40} llenas={llenas} />
          <span style={{fontSize: 44, fontWeight: 700, color: marca > 0 ? '#1E8E3E' : '#5F6368', transform: `scale(${1 + 0.18 * marca})`, display: 'inline-block', transformOrigin: '0 50%'}}>({resenas})</span>
        </div>
        <div style={{fontSize: 26, color: '#5F6368', marginTop: 8}}>Restaurante · Ing. Maschwitz</div>
      </div>
    </div>
  );
};

const Pildora: React.FC<{desde: number; hasta: number; top: number; children: React.ReactNode; fondo?: string; color?: string; tam?: number}> = ({desde, hasta, top, children, fondo = '#FFFFFF', color = TINTA, tam = 40}) => {
  const fr = useCurrentFrame();
  if (fr < desde - 1 || fr > hasta + 8) return null;
  const e = sp(fr, desde, 11, 200) * (1 - tramo(fr, hasta, hasta + 8));
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center', opacity: Math.min(1, e * 1.5), transform: `scale(${0.5 + 0.5 * e})`}}>
      <div style={{background: fondo, color, fontFamily: GEO, fontWeight: 700, fontSize: tam, padding: '14px 32px', borderRadius: 999, boxShadow: '0 14px 34px rgba(0,0,0,.25)', whiteSpace: 'nowrap'}}>{children}</div>
    </div>
  );
};

// el número grande que golpea (+87 / 640)
const Grande: React.FC<{desde: number; hasta: number; top: number; texto: string; color: string; bajada?: string}> = ({desde, hasta, top, texto, color, bajada}) => {
  const fr = useCurrentFrame();
  if (fr < desde - 1 || fr > hasta + 8) return null;
  const e = sp(fr, desde, 9, 230) * (1 - tramo(fr, hasta, hasta + 8));
  const golpe = fr < desde + 10 ? Math.sin((fr - desde) * 2.4) * 14 * (1 - (fr - desde) / 10) : 0;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top, textAlign: 'center', opacity: Math.min(1, e * 1.4), transform: `translateX(${golpe}px) scale(${0.4 + 0.6 * e})`}}>
      <div style={{fontFamily: GEO, fontWeight: 800, fontSize: 300, lineHeight: 1, color, textShadow: '0 16px 50px rgba(0,0,0,.35)', letterSpacing: '-0.04em'}}>{texto}</div>
      {bajada && <div style={{display: 'inline-block', marginTop: 10, background: '#FFFFFF', color: TINTA, fontFamily: GEO, fontWeight: 700, fontSize: 44, padding: '10px 30px', borderRadius: 999, boxShadow: '0 12px 30px rgba(0,0,0,.2)'}}>{bajada}</div>}
    </div>
  );
};

// el calendario de octubre: pasan los días y las reseñas (por las mediciones de verdad)
const Calendario: React.FC<{desde: number; llega: number; hasta: number}> = ({desde, llega, hasta}) => {
  const fr = useCurrentFrame();
  if (fr < desde - 1 || fr > hasta + 8) return null;
  const e = sp(fr, desde, 13, 170) * (1 - tramo(fr, hasta, hasta + 8));
  const t = tramo(fr, desde + 4, llega);
  const dia = Math.round(2 + 28 * t);
  return (
    <div style={{position: 'absolute', left: 540, top: 560, transform: `translate(-50%, 0) scale(${0.7 + 0.3 * e})`, transformOrigin: '50% 0', opacity: Math.min(1, e * 1.5)}}>
      <div style={{width: 300, borderRadius: 34, overflow: 'hidden', background: '#FFFFFF', boxShadow: '0 24px 60px rgba(0,0,0,.28)', textAlign: 'center'}}>
        <div style={{background: '#E5483B', color: '#FFFFFF', fontFamily: GEO, fontWeight: 700, fontSize: 40, padding: '12px 0'}}>octubre</div>
        <div style={{fontFamily: GEO, fontWeight: 800, fontSize: 150, color: TINTA, lineHeight: 1.15, padding: '4px 0 16px'}}>{dia}</div>
      </div>
    </div>
  );
};

// 30, 60 y 90 días: el de 30 ya está medido (+87); los otros dos, todavía no
const Seguimiento: React.FC = () => {
  const fr = useCurrentFrame();
  if (fr < T.yo - 1 || fr > T.si + 8) return null;
  const sale = tramo(fr, T.si, T.si + 8);
  const pasos: [number, string, string | null][] = [[T.t30, '30 días', '+87 ✓'], [T.t60, '60 días', null], [T.t90, '90 días', null]];
  const linea = tramo(fr, T.yo, T.t90 + 6);
  return (
    <AbsoluteFill style={{opacity: 1 - sale}}>
      <div style={{position: 'absolute', left: 200, width: 680 * linea, top: 1003, height: 10, borderRadius: 5, background: '#DDA850'}} />
      {pasos.map(([en, texto, dato], k) => {
        const e = sp(fr, en - 2, 11, 200);
        return (
          <div key={k} style={{position: 'absolute', left: 200 + k * 340, top: 1008, transform: `translate(-50%, -50%) scale(${0.4 + 0.6 * e})`, opacity: Math.min(1, e * 1.5), textAlign: 'center'}}>
            <div style={{width: 150, height: 150, borderRadius: '50%', background: dato ? '#1E8E3E' : '#FFFFFF', border: `8px solid ${dato ? '#1E8E3E' : '#DDA850'}`, boxShadow: '0 16px 36px rgba(0,0,0,.22)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: GEO, fontWeight: 800, fontSize: dato ? 46 : 54, color: dato ? '#FFFFFF' : '#DDA850'}}>
              {dato ?? '•••'}
            </div>
            <div style={{marginTop: 18, fontFamily: GEO, fontWeight: 700, fontSize: 42, color: TINTA, background: '#FFFFFF', borderRadius: 999, padding: '6px 22px', whiteSpace: 'nowrap', boxShadow: '0 8px 20px rgba(0,0,0,.12)'}}>{texto}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// el reporte que le llega al dueño
const Reporte: React.FC = () => {
  const fr = useCurrentFrame();
  if (fr < T.muestro - 6 || fr > T.si + 8) return null;
  const e = sp(fr, T.muestro - 6, 13, 160) * (1 - tramo(fr, T.si, T.si + 8));
  const visto = fr >= T.sirve - 4 ? sp(fr, T.sirve - 4, 10, 220) : 0;
  return (
    <div style={{position: 'absolute', left: 540, top: 1180, transform: `translate(-50%, 0) translateY(${(1 - e) * 200}px)`, opacity: Math.min(1, e * 1.5)}}>
      <div style={{position: 'relative', width: 640, background: '#FFFFFF', borderRadius: 30, padding: '26px 32px', boxShadow: '0 24px 60px rgba(0,0,0,.25)', fontFamily: FUENTE}}>
        <div style={{fontSize: 24, color: '#8E8C84', fontWeight: 700, letterSpacing: '.06em'}}>REPORTE · 30 DÍAS</div>
        <div style={{fontFamily: GEO, fontSize: 36, fontWeight: 700, color: '#202124', marginTop: 6}}>La Casa del Pueblo Bodegón</div>
        <div style={{display: 'flex', gap: 22, marginTop: 14, fontSize: 32, color: '#3C4043', fontWeight: 600}}>
          <span>553 → <b style={{color: '#1E8E3E'}}>640</b></span>
          <span>4,5 → <b style={{color: '#1E8E3E'}}>4,6 ★</b></span>
        </div>
        <div style={{marginTop: 10, fontFamily: GEO, fontSize: 40, fontWeight: 800, color: '#1E8E3E'}}>+87 reseñas</div>
        {visto > 0 && <div style={{position: 'absolute', right: -26, top: -26, width: 90, height: 90, borderRadius: '50%', background: '#1E8E3E', color: '#FFFFFF', fontSize: 56, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${visto})`, boxShadow: '0 10px 24px rgba(0,0,0,.25)'}}>✓</div>}
      </div>
    </div>
  );
};

// "casi todos venden la placa y desaparecen": el vendedor que se esfuma
const Desaparece: React.FC = () => {
  const fr = useCurrentFrame();
  if (fr < T.casi - 2 || fr > T.yo + 6) return null;
  const e = sp(fr, T.casi - 2, 12, 180) * (1 - tramo(fr, T.yo - 4, T.yo + 6));
  const se = tramo(fr, T.desaparecen - 2, T.desaparecen + 14);
  return (
    <div style={{position: 'absolute', left: 540, top: 820, transform: `translate(-50%, 0) scale(${0.6 + 0.4 * e})`, opacity: Math.min(1, e * 1.5), textAlign: 'center'}}>
      <div style={{fontSize: 300, lineHeight: 1, opacity: 1 - se, filter: `blur(${se * 18}px)`, transform: `translateY(${-se * 60}px) scale(${1 - se * 0.3})`}}>🧍</div>
      <div style={{marginTop: 10, display: 'inline-block', background: '#FFFFFF', color: TINTA, fontFamily: GEO, fontWeight: 700, fontSize: 44, padding: '10px 30px', borderRadius: 999, boxShadow: '0 12px 30px rgba(0,0,0,.2)'}}>
        {se > 0.5 ? '¿Y los resultados?' : 'Te vende la placa…'}
      </div>
    </div>
  );
};

const CLAVES: string[][] = [['87'], ['Casa', 'Pueblo'], ['placas'], ['553'], ['medir'], ['640.'], ['87', 'nuevas'], ['desaparecen.'], ['30,', '60', '90'], ['números.'], ['sirve.']];
const GRUPOS: Grupo[] = CLAVES.map((clave, k): Grupo => (k === CLAVES.length - 1 ? {nota: k, clave, hasta: T.si - 3} : {nota: k, clave}));

const Sonidos: React.FC = () => {
  const lista: [number, string, number][] = [
    [0, 'woosh-grave', 0.3], [T.ochenta, 'vine-boom', 0.4], [T.se - 4, 'whoosh', 0.28], [T.casa, 'pop', 0.25],
    [T.el2 - 4, 'whoosh', 0.28], [T.octubre, 'page-turn', 0.35], [T.placas - 4, 'whip', 0.28], [T.placas + 2, 'ding', 0.25],
    [T.ese - 4, 'whoosh', 0.3], [T.quinientas, 'pop', 0.3], [T.el30 - 2, 'whoosh', 0.28], [T.seiscientas, 'tun', 0.5], [T.seiscientas + 2, 'cha-ching', 0.35],
    [T.ochenta2, 'vine-boom', 0.35], [T.nuevas, 'yippee', 0.2],
    [T.casi - 4, 'whoosh', 0.25], [T.desaparecen, 'record-scratch', 0.3],
    [T.t30, 'ding', 0.3], [T.t60, 'pop', 0.25], [T.t90, 'pop', 0.25], [T.muestro - 4, 'whoosh', 0.25], [T.sirve - 4, 'ding', 0.3],
    [T.comenta, 'ding', 0.32],
  ];
  // el calendario: un tic por cada día que pasa
  for (let k = 0; k < 28; k += 2) lista.push([T.el30 + 4 + Math.round(((T.medir - T.el30 - 4) * k) / 28), 'tic', 0.18]);
  return (
    <>
      {lista.map(([en, s, v], k) => (
        <Sequence key={k} from={en} durationInFrames={90} layout="none">
          <Audio src={staticFile(`sfx/${s}.wav`)} volume={v} />
        </Sequence>
      ))}
    </>
  );
};

export const Bodegon: React.FC = () => {
  const fr = useCurrentFrame();
  // las reseñas que muestra la ficha mientras pasa el calendario
  const dia = 2 + 28 * tramo(fr, T.el30 + 4, T.medir);
  const cuenta = fr < T.el30 ? 553 : resenasDel(dia);
  const final = fr >= T.seiscientas - 2;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #FFFDF8 0%, #F1ECE1 60%, #E2DBCD 100%)'}}>
      {/* las fotos de verdad: la barra, las mesas, la placa y el exhibidor; atrás de los números, otra mesa desenfocada */}
      <Foto src="barra" desde={0} hasta={T.se - 2} zoom={[1.0, 1.14]} foco={[0.52, 0.66]} />
      <Foto src="mesas" desde={T.se - 2} hasta={T.el2 - 2} zoom={[1.04, 1.12]} foco={[0.3, 0.6]} />
      <Foto src="placa" desde={T.el2 - 2} hasta={T.placas - 3} zoom={[1.0, 1.2]} foco={[0.5, 0.6]} />
      <Foto src="exhibidor" desde={T.placas - 3} hasta={T.ese - 2} zoom={[1.0, 1.1]} foco={[0.6, 0.55]} />
      <Foto src="mesa2" desde={T.ese - 2} hasta={T.comenta - 6} zoom={[1.06, 1.3]} borra={14} />
      <Niebla alto={1.3} />

      {/* el gancho: +87 */}
      <Grande desde={T.ochenta} hasta={T.se - 4} top={760} texto="+87" color="#4ADE80" bajada="reseñas en un mes" />
      {/* "se llama La Casa del Pueblo" */}
      <Ficha resenas={553} nota={4.5} desde={T.casa - 4} hasta={T.el2 - 4} top={1180} escala={0.95} />
      {/* "el 2 de octubre le instalé las placas" */}
      <Pildora desde={T.octubre - 2} hasta={T.ese - 4} top={1300}>📅 2 de octubre</Pildora>
      {/* "ese día tenía 553", el calendario, "640" */}
      <Ficha resenas={final ? 640 : cuenta} nota={final ? 4.6 : 4.5} desde={T.ese} hasta={T.ochenta2 - 4} top={1120} marca={final ? sp(fr, T.seiscientas - 2, 9, 220) : fr >= T.quinientas - 2 && fr < T.el30 ? 0.6 : 0} />
      <Calendario desde={T.el30 - 2} llega={T.medir} hasta={T.ochenta2 - 4} />
      {/* "87 reseñas nuevas en menos de un mes" */}
      <Grande desde={T.ochenta2 - 2} hasta={T.casi - 4} top={720} texto="+87" color="#4ADE80" bajada="en menos de un mes" />
      <Confeti desde={T.ochenta2} y={760} />

      <Desaparece />
      <Seguimiento />
      <Reporte />

      <Titulares datos={{notas: N}} grupos={GRUPOS} f={f} top={300} />
      <Logo desde={T.comenta - 4} nfc={T.comenta + 4} top={520} escala={0.9} />
      <Comenta desde={T.comenta + 6} sigue={T.y11} top={820} pildora="Comentá NFC" bajada="y te cuento cómo." />
      <Confeti desde={T.comenta + 7} y={860} />

      <Sequence from={INICIO} layout="none">
        <Audio src={staticFile('bodegon/colo/voz.wav')} />
      </Sequence>
      <Sonidos />
    </AbsoluteFill>
  );
};
