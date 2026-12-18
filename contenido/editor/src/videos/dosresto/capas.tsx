// Lo que va encima de la ciudad en "Dos restaurantes" (4/11/2026), como en la referencia: los textos negros de arriba
// (palabra por palabra, la clave con resaltador), los carteles de los locales, los globitos, las tarjetas y el cierre.
import React from 'react';
import {AbsoluteFill, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {LETRAS, FUENTE} from '../../coloz/marca';
import type {V3} from './camara';

export const ORO = '#E9B44C';
export const TINTA = '#141414';
export const GEO = LETRAS.geo;
const FPS = 30;

export const sp = (frame: number, desde: number, damping = 13, stiffness = 190) => spring({frame: frame - desde, fps: FPS, config: {damping, stiffness}});
export const tramo = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

// ---------- Los textos de arriba ----------
type Datos = {notas: {desde: number; hasta: number; palabras: [string, number][]}[]};
export type Grupo = {nota: number; clave?: string[]; hasta?: number};

const medir = (() => {
  let c: CanvasRenderingContext2D | null = null;
  return (texto: string, tam: number) => {
    if (!c) c = document.createElement('canvas').getContext('2d');
    c!.font = `700 ${tam}px ${GEO}`;
    return c!.measureText(texto).width;
  };
})();

// parte la frase en uno o dos renglones parejos (mejor después de un punto o un signo)
const renglones = (palabras: string[]): string[][] => {
  const total = palabras.join(' ').length;
  if (total <= 17) return [palabras];
  let mejor = 1, nota = Infinity;
  for (let k = 1; k < palabras.length; k++) {
    const a = palabras.slice(0, k).join(' ').length, b = palabras.slice(k).join(' ').length;
    const corte = /[.?,]$/.test(palabras[k - 1]) ? -3 : 0;
    const n = Math.max(a, b) + corte;
    if (n < nota) {
      nota = n;
      mejor = k;
    }
  }
  return [palabras.slice(0, mejor), palabras.slice(mejor)];
};

// Las portadas del feed (feed/portadas.tsx) sacan un cuadro del video sin los titulares de arriba.
export const SinTitulares = React.createContext(false);
export const Titulares: React.FC<{datos: Datos; grupos: Grupo[]; f: (s: number) => number; top?: number}> = ({datos, grupos, f, top = 168}) => {
  const frame = useCurrentFrame();
  if (React.useContext(SinTitulares)) return null;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {grupos.map((g, gi) => {
        const nota = datos.notas[g.nota];
        const ini = f(nota.palabras[0][1]) - 2;
        const sig = grupos[gi + 1];
        const fin = g.hasta ?? (sig ? f(datos.notas[sig.nota].palabras[0][1]) - 3 : 99999);
        if (frame < ini || frame > fin + 6) return null;
        const sale = tramo(frame, fin, fin + 6);
        const palabras = nota.palabras.map(([p]) => p);
        const lineas = renglones(palabras);
        const ancho = Math.max(...lineas.map((l) => medir(l.join(' '), 100)));
        const tam = Math.min(86, (930 / ancho) * 100);
        let k = 0;
        return (
          <div key={gi} style={{position: 'absolute', top, left: 0, right: 0, textAlign: 'center', fontFamily: GEO, fontWeight: 700, fontSize: tam, lineHeight: 1.13, letterSpacing: '-0.02em', color: TINTA, opacity: 1 - sale, filter: `blur(${sale * 12}px)`}}>
            {lineas.map((l, li) => (
              <div key={li}>
                {l.map((p, pi) => {
                  const t = f(nota.palabras[k++][1]);
                  const e = tramo(frame, t - 1, t + 5);
                  const clave = g.clave?.includes(p.replace(/[.,?¿]/g, ''));
                  const marca = clave ? tramo(frame, t + 3, t + 10) : 0;
                  return (
                    <span key={pi} style={{position: 'relative', display: 'inline-block', marginRight: pi < l.length - 1 ? '0.24em' : 0, opacity: e, filter: `blur(${(1 - e) * 10}px)`, transform: `translateY(${(1 - e) * 10}px)`}}>
                      {clave && (
                        <span style={{position: 'absolute', left: '-0.12em', right: '-0.12em', top: '0.1em', bottom: '0.02em', background: '#F4E3AE', borderRadius: '0.16em', transform: `scaleX(${marca})`, transformOrigin: 'left center', zIndex: -1}} />
                      )}
                      <span style={{position: 'relative'}}>{p}</span>
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- Algo pegado a un punto de la ciudad ----------
export type Proy = (f: number, p: V3) => [number, number];
export const EnLaCiudad: React.FC<{proy: Proy; punto: V3; dx?: number; dy?: number; children: React.ReactNode; z?: number}> = ({proy, punto, dx = 0, dy = 0, children, z = 1}) => {
  const frame = useCurrentFrame();
  const [x, y] = proy(frame, punto);
  return <div style={{position: 'absolute', left: x + dx, top: y + dy, transform: 'translate(-50%, -100%)', zIndex: z}}>{children}</div>;
};

// el cartel "Resto 1" / "Resto 2": gris oscuro, o dorado cuando es el que gana
export const Etiqueta: React.FC<{texto: string; desde: number; hasta?: number; oro?: number; apaga?: number; tam?: number; extra?: React.ReactNode}> = ({texto, desde, hasta = 99999, oro = 99999, apaga = 99999, tam = 34, extra}) => {
  const frame = useCurrentFrame();
  if (frame < desde - 1 || frame > hasta + 8) return null;
  const e = sp(frame, desde) * (1 - tramo(frame, hasta, hasta + 8));
  const o = tramo(frame, oro, oro + 6);
  const a = tramo(frame, apaga, apaga + 8);
  const fondo = o > 0 ? `rgba(233,180,76,${0.6 + o * 0.4})` : `rgba(70,72,78,${0.82 - a * 0.35})`;
  return (
    <div style={{opacity: e, transform: `scale(${0.6 + e * 0.4 + o * 0.08 * Math.sin(Math.min(1, (frame - oro) / 8) * Math.PI)})`, transformOrigin: '50% 100%', background: o > 0.5 ? ORO : fondo, color: o > 0.5 ? '#2A2116' : `rgba(255,255,255,${1 - a * 0.35})`,
                 fontFamily: GEO, fontWeight: 600, fontSize: tam, padding: '6px 22px 7px', borderRadius: 999, whiteSpace: 'nowrap', boxShadow: '0 6px 18px rgba(0,0,0,.18)', display: 'flex', alignItems: 'center', gap: 10}}>
      {texto}
      {extra}
    </div>
  );
};

// ---------- La comida: un plato dibujado (como los íconos de la referencia) ----------
export const Plato: React.FC<{tipo?: 'pasta' | 'pizza' | 'carne' | 'ensalada' | 'postre'; tam?: number}> = ({tipo = 'pasta', tam = 70}) => (
  <svg width={tam} height={tam} viewBox="0 0 100 100">
    <circle cx="50" cy="52" r="44" fill="#E9E4DA" />
    <circle cx="50" cy="50" r="44" fill="#FFFFFF" />
    <circle cx="50" cy="50" r="33" fill="#F6F3EE" />
    {tipo === 'pasta' && (
      <>
        <circle cx="50" cy="50" r="24" fill="#F2C766" />
        {[0, 1, 2, 3, 4].map((k) => (
          <path key={k} d={`M${30 + k * 3} ${40 + k * 4} q 10 -8 20 0 t 20 0`} stroke="#E0A93A" strokeWidth="3" fill="none" />
        ))}
        <circle cx="50" cy="47" r="12" fill="#D2412F" />
        <circle cx="46" cy="44" r="3" fill="#E86A55" />
        <circle cx="55" cy="40" r="3.5" fill="#4E8F3A" />
      </>
    )}
    {tipo === 'pizza' && (
      <>
        <circle cx="50" cy="50" r="27" fill="#E2A54B" />
        <circle cx="50" cy="50" r="23" fill="#D9472F" />
        {[[42, 42], [58, 45], [48, 58], [60, 59], [38, 55]].map(([x, y], k) => (
          <circle key={k} cx={x} cy={y} r="4.5" fill="#F6E7C1" />
        ))}
      </>
    )}
    {tipo === 'carne' && (
      <>
        <ellipse cx="44" cy="50" rx="18" ry="13" fill="#8A4A2C" />
        <ellipse cx="44" cy="48" rx="13" ry="8" fill="#A35F3A" />
        {[0, 1, 2, 3, 4, 5].map((k) => (
          <rect key={k} x={60 + (k % 3) * 4} y={36 + k * 4} width="14" height="4" rx="2" fill="#F2C14E" transform={`rotate(${-20 + k * 9} 66 50)`} />
        ))}
      </>
    )}
    {tipo === 'ensalada' && (
      <>
        <circle cx="50" cy="50" r="24" fill="#7DB65A" />
        <circle cx="42" cy="45" r="6" fill="#D9472F" />
        <circle cx="58" cy="55" r="5" fill="#D9472F" />
        <circle cx="56" cy="42" r="4" fill="#F2E6B0" />
      </>
    )}
    {tipo === 'postre' && (
      <>
        <path d="M30 62 L50 30 L70 62 Z" fill="#F3E3C4" />
        <path d="M30 62 L50 30 L54 36 L36 62 Z" fill="#E9CFA3" />
        <circle cx="50" cy="33" r="5" fill="#C9302C" />
      </>
    )}
  </svg>
);

export const IconoPlato: React.FC<{desde: number; hasta: number; tipo?: 'pasta' | 'pizza'}> = ({desde, hasta, tipo}) => {
  const frame = useCurrentFrame();
  if (frame < desde - 1 || frame > hasta + 8) return null;
  const e = sp(frame, desde, 11, 200) * (1 - tramo(frame, hasta, hasta + 8));
  return (
    <div style={{opacity: Math.min(1, e * 1.4), transform: `scale(${0.4 + e * 0.6}) translateY(${(1 - e) * 20}px)`, transformOrigin: '50% 100%', background: '#FFFFFF', borderRadius: 26, padding: 9, boxShadow: '0 10px 26px rgba(0,0,0,.2)'}}>
      <Plato tipo={tipo} tam={76} />
    </div>
  );
};

export const Chip: React.FC<{desde: number; hasta: number; children: React.ReactNode; color?: string; fondo?: string; tam?: number}> = ({desde, hasta, children, color = TINTA, fondo = '#FFFFFF', tam = 28}) => {
  const frame = useCurrentFrame();
  if (frame < desde - 1 || frame > hasta + 8) return null;
  const e = sp(frame, desde, 12, 210) * (1 - tramo(frame, hasta, hasta + 8));
  return (
    <div style={{opacity: Math.min(1, e * 1.4), transform: `scale(${0.5 + e * 0.5})`, transformOrigin: '50% 100%', background: fondo, color, fontFamily: GEO, fontWeight: 700, fontSize: tam, padding: '5px 16px 6px', borderRadius: 12, whiteSpace: 'nowrap', boxShadow: '0 8px 20px rgba(0,0,0,.18)'}}>
      {children}
    </div>
  );
};

// ---------- Globitos (lo que dice alguien, una reseña) ----------
export const Globo: React.FC<{desde: number; hasta: number; children: React.ReactNode; arriba?: React.ReactNode; cola?: number; ancho?: number; tam?: number}> = ({desde, hasta, children, arriba, cola = 46, ancho, tam = 27}) => {
  const frame = useCurrentFrame();
  if (frame < desde - 1 || frame > hasta + 8) return null;
  const e = sp(frame, desde, 12, 220) * (1 - tramo(frame, hasta, hasta + 8));
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: Math.min(1, e * 1.5), transform: `scale(${0.55 + e * 0.45})`, transformOrigin: '50% 100%'}}>
      <div style={{background: '#FFFFFF', borderRadius: 16, padding: '9px 16px 10px', boxShadow: '0 10px 26px rgba(0,0,0,.18)', fontFamily: FUENTE, fontWeight: 600, fontSize: tam, color: '#202124', whiteSpace: ancho ? 'normal' : 'nowrap', width: ancho, lineHeight: 1.25}}>
        {arriba && <div style={{fontSize: tam * 0.8, marginBottom: 3}}>{arriba}</div>}
        {children}
      </div>
      {cola > 0 && <div style={{width: 2, height: cola * e, background: 'rgba(60,64,67,.55)'}} />}
      {cola > 0 && <div style={{width: 9, height: 9, borderRadius: 9, background: '#FFFFFF', boxShadow: '0 0 0 2px rgba(60,64,67,.55)'}} />}
    </div>
  );
};

export const Estrellas: React.FC<{n?: number; llenas?: number; tam?: number; gris?: string}> = ({n = 5, llenas = 5, tam = 24, gris = '#DADCE0'}) => (
  <span style={{display: 'inline-flex', gap: tam * 0.08}}>
    {Array.from({length: n}).map((_, k) => (
      <svg key={k} width={tam} height={tam} viewBox="0 0 24 24">
        <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z" fill={k < Math.floor(llenas) ? '#FBBC04' : k < llenas ? 'url(#media)' : gris} />
        <defs>
          <linearGradient id="media">
            <stop offset="50%" stopColor="#FBBC04" />
            <stop offset="50%" stopColor={gris} />
          </linearGradient>
        </defs>
      </svg>
    ))}
  </span>
);

// la pastilla dorada sobre algo de la ciudad ("✦ Tarjeta NFC"), como el "✦ IA de Resto 2" de la referencia
export const PastillaOro: React.FC<{desde: number; hasta: number; children: React.ReactNode; tam?: number}> = ({desde, hasta, children, tam = 30}) => {
  const frame = useCurrentFrame();
  if (frame < desde - 1 || frame > hasta + 8) return null;
  const e = sp(frame, desde, 11, 200) * (1 - tramo(frame, hasta, hasta + 8));
  const brillo = 0.5 + 0.5 * Math.sin((frame - desde) / 6);
  return (
    <div style={{opacity: Math.min(1, e * 1.4), transform: `scale(${0.5 + e * 0.5})`, transformOrigin: '50% 100%', background: ORO, color: '#2A2116', fontFamily: GEO, fontWeight: 700, fontSize: tam, padding: '6px 18px 7px', borderRadius: 999, whiteSpace: 'nowrap', boxShadow: `0 0 ${18 + brillo * 16}px rgba(233,180,76,${0.45 + brillo * 0.25}), 0 6px 16px rgba(0,0,0,.18)`}}>
      ✦ {children}
    </div>
  );
};

// ---------- La línea punteada por la vereda: "misma cuadra" ----------
export const LineaCuadra: React.FC<{proy: Proy; desde: V3; hasta: V3; aparece: number; fin: number}> = ({proy, desde, hasta, aparece, fin}) => {
  const frame = useCurrentFrame();
  if (frame < aparece - 1 || frame > fin + 8) return null;
  const n = 24;
  const pts = Array.from({length: n + 1}).map((_, k) => proy(frame, [desde[0] + ((hasta[0] - desde[0]) * k) / n, desde[1], desde[2] + ((hasta[2] - desde[2]) * k) / n] as V3));
  const d = pts.map(([x, y], k) => `${k ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  const largo = pts.reduce((s, p, k) => (k ? s + Math.hypot(p[0] - pts[k - 1][0], p[1] - pts[k - 1][1]) : 0), 0);
  const e = tramo(frame, aparece, aparece + 14);
  const o = 1 - tramo(frame, fin, fin + 8);
  const pa = pts[0], pb = pts[n];
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: o}}>
      <defs>
        <mask id="dibuja">
          <path d={d} stroke="#fff" strokeWidth="20" fill="none" strokeDasharray={`${largo * e} ${largo}`} />
        </mask>
      </defs>
      <path d={d} stroke="#FFFFFF" strokeWidth="15" strokeDasharray="20 14" strokeLinecap="round" fill="none" mask="url(#dibuja)" opacity={0.9} />
      <path d={d} stroke="#F5B21F" strokeWidth="9" strokeDasharray="20 14" strokeLinecap="round" fill="none" mask="url(#dibuja)" />
      {[pa, pb].map(([x, y], k) => (
        <circle key={k} cx={x} cy={y} r={14 * (k === 0 ? Math.min(1, e * 4) : tramo(frame, aparece + 12, aparece + 16))} fill="#FFFFFF" stroke="#F2B935" strokeWidth="5" />
      ))}
    </svg>
  );
};

// ---------- El velo blanco de arriba (donde van los textos) ----------
export const Niebla: React.FC<{alto?: number}> = ({alto = 1}) => (
  <AbsoluteFill style={{pointerEvents: 'none', background: `linear-gradient(#F4F3EF 0%, rgba(244,243,239,.97) ${15 * alto}%, rgba(244,243,239,.6) ${22 * alto}%, rgba(244,243,239,0) ${31 * alto}%)`}} />
);

// ---------- El logo de Coloz: el monograma CZ dorado y "Coloz NFC" ----------
export const Logo: React.FC<{desde: number; nfc: number; hasta?: number; top?: number; escala?: number}> = ({desde, nfc, hasta = 99999, top = 120, escala = 1}) => {
  const frame = useCurrentFrame();
  if (frame < desde - 1 || frame > hasta + 8) return null;
  const sale = tramo(frame, hasta, hasta + 7);
  const eIcono = sp(frame, desde - 2, 12, 160);
  const letras = 'Coloz';
  const n = Math.min(letras.length, Math.max(0, Math.floor((frame - desde) / 1.6)));
  const eN = sp(frame, nfc, 12, 200);
  return (
    <div style={{position: 'absolute', top, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: 1 - sale, filter: `blur(${sale * 12}px)`, transform: `scale(${escala})`, transformOrigin: '50% 0%'}}>
      <div style={{width: 330, height: 142, background: `linear-gradient(135deg, #F3CC72, ${ORO} 45%, #B9832A)`, WebkitMaskImage: `url(${staticFile('dosresto/logo-cz.svg')})`, WebkitMaskSize: 'contain', WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center',
                   opacity: eIcono, transform: `translateY(${(1 - eIcono) * -24}px) scale(${0.7 + eIcono * 0.3})`}} />
      <div style={{fontFamily: GEO, fontWeight: 800, fontSize: 104, letterSpacing: '-0.03em', lineHeight: 1.05, marginTop: 6, display: 'flex'}}>
        <span style={{color: TINTA}}>
          {letras.slice(0, n)}
          <span style={{color: 'transparent'}}>{letras.slice(n)}</span>
        </span>
        <span style={{color: ORO, marginLeft: '0.22em', opacity: Math.min(1, eN * 1.3), display: 'inline-block', transform: `translateY(${(1 - eN) * 18}px)`}}>NFC</span>
      </div>
    </div>
  );
};

// ---------- El cierre: "Comentá NFC" en la píldora dorada y "y te paso los precios." ----------
export const Comenta: React.FC<{desde: number; sigue: number; top?: number; pildora?: string; bajada?: string}> = ({desde, sigue, top = 430, pildora = 'Comentá NFC', bajada = 'y te paso los precios.'}) => {
  const frame = useCurrentFrame();
  if (frame < desde - 2) return null;
  const e = sp(frame, desde, 10, 190);
  const e2 = sp(frame, sigue, 12, 200);
  return (
    <div style={{position: 'absolute', top, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18}}>
      <div style={{background: `linear-gradient(180deg, #F1C463, ${ORO})`, color: '#2A2116', fontFamily: GEO, fontWeight: 800, fontSize: pildora.length > 14 ? 52 : 62, padding: '12px 46px 14px', whiteSpace: 'nowrap', borderRadius: 999, opacity: Math.min(1, e * 1.4), transform: `scale(${0.4 + e * 0.6})`,
                   boxShadow: '0 14px 34px rgba(185,131,42,.45)'}}>
        {pildora}
      </div>
      <div style={{background: 'rgba(255,255,255,.94)', color: TINTA, fontFamily: GEO, fontWeight: 600, fontSize: 36, padding: '7px 26px 9px', borderRadius: 999, opacity: Math.min(1, e2 * 1.4), transform: `translateY(${(1 - e2) * 16}px)`, boxShadow: '0 8px 22px rgba(0,0,0,.14)'}}>
        {bajada}
      </div>
    </div>
  );
};

// papelitos dorados que caen (el festejo del final)
export const Confeti: React.FC<{desde: number; x?: number; y?: number}> = ({desde, x = 540, y = 470}) => {
  const frame = useCurrentFrame();
  const t = (frame - desde) / FPS;
  if (t < 0 || t > 3) return null;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {Array.from({length: 46}).map((_, k) => {
        const a = (k * 137.5 * Math.PI) / 180;
        const v = 380 + ((k * 53) % 260);
        const px = x + Math.cos(a) * v * t * 0.9;
        const py = y + Math.sin(a) * v * t * 0.55 + 520 * t * t;
        const rot = k * 40 + t * 520 * (k % 2 ? 1 : -1);
        const o = 1 - tramo(t * FPS, 50, 85);
        return <div key={k} style={{position: 'absolute', left: px, top: py, width: 9 + (k % 3) * 3, height: 15 + (k % 4) * 3, background: k % 4 === 0 ? '#FFF3D0' : k % 3 === 0 ? '#C99232' : ORO, borderRadius: 2, transform: `rotate(${rot}deg)`, opacity: o}} />;
      })}
    </AbsoluteFill>
  );
};
