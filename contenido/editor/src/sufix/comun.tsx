// Lo que comparten los videos de Sufix (19/11/2026). Copia chica de lo que sirve de src/videos/rev/comun.tsx y de
// Grabacion (src/videos/gl/escenas.tsx): esos archivos importan datos de Coloz que no están en esta compu.
//   armarVoz (la voz de crudo-chatterbox.mjs → frames) · Sonidos · Voz · Fondo · Celu (la web de Sufix grabada de verdad,
//   en un celular, con el dedo en cada toque, cámara rápida por tramos y zoom a lo que se nombra)
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {FUENTE} from '../coloz/marca';
import type {Palabra} from '../coloz/Subtitulos';
import {SUFIX} from './marca';

export const FPS = 30;
// la palabra clave de los subtítulos: el verde de la marca aclarado para que se lea sobre video (a confirmar con Pedro)
export const VERDE_CLARO = '#A6DB7C';
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// ---------- La voz ----------
export type Datos = {total: number; tempo?: number; notas: {desde: number; hasta: number; palabras: [string, number][]}[]};
const sinTilde = (t: string) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');
// inicio: el frame donde arranca el audio. Todo lo demás sale de acá.
export const armarVoz = (datos: Datos, inicio = 6) => {
  const f = (s: number) => Math.round(inicio + s * FPS);
  const nota = (n: number) => f(datos.notas[n].desde);
  const fin = (n: number) => f(datos.notas[n].hasta);
  const dice = (n: number, palabra: string, k = 0) => {
    const w = datos.notas[n].palabras.filter(([t]) => sinTilde(t) === sinTilde(palabra))[k];
    if (!w) throw new Error(`La nota ${n} no dice "${palabra}"`);
    return f(w[1]);
  };
  const subtitulos = (sin: number[] = []): Palabra[] =>
    datos.notas.flatMap((nt, n) =>
      sin.includes(n)
        ? []
        : nt.palabras.map(([text, t], k) => {
            const sig = k + 1 < nt.palabras.length ? nt.palabras[k + 1][1] : nt.hasta;
            return {text, startMs: Math.round((inicio / FPS + t) * 1000), endMs: Math.round((inicio / FPS + sig) * 1000)};
          }),
    );
  return {f, nota, fin, dice, subtitulos, total: f(datos.total)};
};

export const sp = (frame: number, desde: number, fps: number, damping = 12, stiffness = 170) => spring({frame: frame - desde, fps, config: {damping, stiffness}});
export const entre = (f: number, a: number, b: number, easing?: (x: number) => number) => interpolate(f, [a, b], [0, 1], {...fijo, easing});

export const Sonidos: React.FC<{lista: [number, string, number][]}> = ({lista}) => (
  <>
    {lista.map(([f, sfx, vol], k) => (
      <Sequence key={k} from={Math.max(0, f)}>
        <Audio src={staticFile(`sfx/${sfx}.wav`)} volume={vol} />
      </Sequence>
    ))}
  </>
);
export const Voz: React.FC<{src: string; inicio: number}> = ({src, inicio}) => (
  <Sequence from={inicio}>
    <Audio src={staticFile(src)} volume={1} />
  </Sequence>
);

// ---------- El fondo: verde oscuro de la web con una luz verde ----------
export const Fondo: React.FC<{y?: number}> = ({y = 45}) => (
  <>
    <AbsoluteFill style={{backgroundColor: SUFIX.verdeOscuro}} />
    <AbsoluteFill style={{background: `radial-gradient(ellipse 70% 40% at 50% ${y}%, ${SUFIX.verde}66, transparent 72%)`}} />
  </>
);

// ---------- La web de Sufix grabada de verdad, en un celular ----------
// La graba captura-panel/sufix.mjs (390 × 798 a 3x + un .json con cada toque). tramos: hasta qué segundo de la grabación
// llega en cada frame (la velocidad sale sola, nunca más lenta que la real) · zooms: {en, a, x, y} con x, y en px de la
// página · centro: a qué altura del cuadro lleva el punto del zoom
type Tramo = {hasta: number; fin: number};
type Zoom = {en: number; a: number; x: number; y: number};
const WEB = {ancho: 390, alto: 798, estado: 47};
export const Celu: React.FC<{
  desde: number; hasta: number; src: string; toques: [number, number, number][]; inicio: number; tramos: Tramo[]; zooms?: Zoom[];
  top?: number; ancho?: number; centro?: number; entra?: boolean;
}> = ({desde, hasta, src, toques, inicio, tramos, zooms = [], top = 300, ancho = 520, centro = 900, entra = true}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < desde - 2 || f >= hasta) return null;
  const k = ancho / WEB.ancho;
  const marco = 14;
  const estado = Math.round(WEB.estado * k);
  const altoWeb = Math.round(WEB.alto * k);
  const W = ancho + 2 * marco;
  const H = estado + altoWeb + 2 * marco;
  const L = 540 - W / 2;
  const partes = tramos.map((t, i) => {
    const d = i === 0 ? desde : tramos[i - 1].hasta;
    const r0 = i === 0 ? inicio : tramos[i - 1].fin;
    return {d, h: t.hasta, r0, r1: t.fin, vel: (t.fin - r0) / ((t.hasta - d) / fps)};
  });
  const aFrame = (t: number) => {
    const p = partes.find((x) => t <= x.r1 && t >= x.r0);
    return p ? p.d + ((t - p.r0) / p.vel) * fps : null;
  };
  const dedos = toques.map(([t, x, y]) => ({f: aFrame(t + 0.14), x, y})).filter((t) => t.f !== null && t.f >= desde && t.f < hasta) as {f: number; x: number; y: number}[];
  const e = entra ? sp(f, desde - 2, fps, 14, 150) : 1;
  const dy = (1 - e) * 700;
  let s = 1, fx = 540, fy = top + H / 2;
  for (const z of zooms) {
    const zx = L + marco + z.x * k;
    const zy = top + marco + estado + z.y * k;
    const m = interpolate(f, [z.en, z.en + 10], [0, 1], {...fijo, easing: Easing.inOut(Easing.cubic)});
    s = s + (z.a - s) * m;
    fx = fx + (zx - fx) * m;
    fy = fy + (zy - fy) * m;
  }
  const lleva = Math.min(1, Math.max(0, (s - 1) / 0.5));
  const gx = fx + (540 - fx) * lleva;
  const gy = fy + (centro - fy) * lleva;
  const tx = s * (L - fx) + gx - L;
  const ty = s * (top - fy) + gy - top;
  const tinta = '#111';
  return (
    <AbsoluteFill>
      <div
        style={{
          position: 'absolute', left: L, top, width: W, height: H, borderRadius: 84,
          background: 'linear-gradient(145deg, #2a2b2f, #0c0c0e 40%, #1b1c1f)',
          boxShadow: '0 0 0 2px rgba(255,255,255,.14), 0 60px 140px rgba(0,0,0,.6)',
          transformOrigin: '0 0', transform: `translate(${tx}px, ${ty + dy}px) scale(${s})`,
        }}
      >
        <div style={{position: 'absolute', inset: marco, borderRadius: 84 - marco, overflow: 'hidden', background: SUFIX.crema}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: estado, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: `6px ${Math.round(30 * k)}px 0`, fontFamily: FUENTE, fontWeight: 700, fontSize: Math.round(16 * k), color: tinta, background: '#fff'}}>
            <span>9:41</span>
            <span style={{display: 'flex', gap: Math.round(6 * k), alignItems: 'center'}}>
              <span style={{display: 'flex', alignItems: 'flex-end', gap: 2}}>
                {[5, 8, 11, 14].map((h) => <span key={h} style={{width: 3.4 * k, height: h * k, borderRadius: 1, background: tinta}} />)}
              </span>
              <span style={{width: 25 * k, height: 12 * k, borderRadius: 4 * k, border: `${1.4 * k}px solid ${tinta}`, padding: 1.5 * k, display: 'flex'}}>
                <span style={{flex: 1, borderRadius: 2 * k, background: tinta}} />
              </span>
            </span>
          </div>
          <div style={{position: 'absolute', top: 9, left: '50%', width: 112, height: 32, marginLeft: -56, borderRadius: 16, background: '#000'}} />
          <div style={{position: 'absolute', left: 0, top: estado, width: ancho, height: altoWeb, overflow: 'hidden'}}>
            {partes.map((p, i) => (
              <Sequence key={i} from={p.d} durationInFrames={Math.max(1, p.h - p.d)} layout="none">
                <OffthreadVideo src={staticFile(src)} muted startFrom={Math.round(p.r0 * fps)} playbackRate={p.vel} style={{position: 'absolute', left: 0, top: 0, width: ancho, height: altoWeb}} />
              </Sequence>
            ))}
            {dedos.map((t, i) => {
              const v = (f - t.f) / 10;
              if (v < -0.25 || v > 1) return null;
              const o = v < 0 ? 1 + v * 4 : 1 - v;
              return (
                <div key={i} style={{position: 'absolute', left: t.x * k, top: t.y * k, width: 0, height: 0}}>
                  <div style={{position: 'absolute', left: -32 * k, top: -32 * k, width: 64 * k, height: 64 * k, borderRadius: '50%', background: 'rgba(40,40,40,.28)', border: `${3 * k}px solid rgba(255,255,255,.95)`, opacity: o, scale: v < 0 ? 0.8 : 0.8 + v * 0.5, boxShadow: '0 4px 18px rgba(0,0,0,.35)'}} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
