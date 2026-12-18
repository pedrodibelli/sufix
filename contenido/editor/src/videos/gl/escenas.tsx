// Lo que comparten GL1 y GL2 (12/11/2026): los anuncios que cuentan la landing de la guía (q.coloznfc.com/fabricar) en
// video, hablado y con todo lo que muestra (Pedro: "que aparezcan cosas, fotos, imágenes, pum, pum, pum… dinámico,
// visual, atractivo", y la plata recién al final). Las imágenes son las de la landing, copiadas a public/gl/ (libros de
// las 3 guías, renders, pantallas del panel con "datos de ejemplo", los diseños del menú en español latino).
//   Fondo · Grabacion (el panel o la guía de hoy grabados, en un celular, con toques, cámara rápida y zoom) · Insignia (la
//   pastilla de arriba) · Estampa (una palabra que cae como un sello, con su color) · TresGuias (los 3 libros caen,
//   "3 EN 1", y cada uno con su render grande cuando se nombra) · Cruces ("✕ Sin máquinas"…) · SeisRegalos (el abanico
//   de los 6) · DiezQR · TodoJunto (la lista con lo que vale cada cosa,
//   el total tachado y USD 27) · Camino (los 6 pasos de la landing) · UnaTarjeta (la guía ≈ una tarjeta) · Boton.
import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLOR, FUENTE} from '../../coloz/marca';
import {CELESTE, entre, letra, ROJO, sp, VERDE} from '../rev/comun';
import {Texto} from '../ganuncios/escenas';
import grabActivar from '../../../public/gl/grab/activar.json';
import grabDisenos from '../../../public/gl/grab/disenos.json';
import grabFicha from '../../../public/gl/grab/ficha.json';
import grabGuia from '../../../public/gl/grab/guia.json';
import grabInicio from '../../../public/gl/grab/inicio.json';
import grabMensaje from '../../../public/gl/grab/mensaje.json';

const FONDO = '#0b0f1a';
export const ORO = COLOR.dorado;
const NEGRO = COLOR.negro;
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// ---------- el fondo de las escenas armadas: azul noche con una luz del color que se pida ----------
export const Fondo: React.FC<{color?: string; y?: number}> = ({color = ORO, y = 45}) => (
  <>
    <AbsoluteFill style={{backgroundColor: FONDO}} />
    <AbsoluteFill style={{background: `radial-gradient(ellipse 66% 38% at 50% ${y}%, ${color}30, transparent 70%)`}} />
  </>
);

// ---------- una grabación de verdad del panel o de la guía en un celular (13/11/2026) ----------
// Pedro: "cada vez que mostrás una pantalla de mi sistema, es viejo… dejá de reutilizar cosas que estén mal". Las
// grabaciones salen del panel y la guía de hoy corriendo en la compu con datos de ejemplo (captura-panel/): 390 × 798 a
// 3x, con un .json que trae cada toque {t, x, y}. Acá van en un celular con su barra de estado, el dedo en cada toque,
// cámara rápida donde sobra (nunca un corte adentro de una toma) y zoom a lo que se nombra.
//   inicio: el segundo de la grabación con el que entra · tramos: hasta qué segundo de la grabación llega en cada frame
//   (la velocidad sale sola) · zooms: {en, a, x, y} con x, y en px de la página · centro: a qué altura del cuadro lleva el
//   punto del zoom · ancho: el de la pantalla
type Tramo = {hasta: number; fin: number};
type Zoom = {en: number; a: number; x: number; y: number};
const WEB = {ancho: 390, alto: 798, estado: 47};
export const Grabacion: React.FC<{
  desde: number; hasta: number; src: string; inicio: number; tramos: Tramo[]; zooms?: Zoom[]; entra?: 'der' | 'izq' | 'abajo';
  top?: number; ancho?: number; oscuro?: boolean; ejemplo?: boolean; fondo?: string; centro?: number;
}> = ({desde, hasta, src, inicio, tramos, zooms = [], entra = 'abajo', top = 330, ancho = 500, oscuro = false, ejemplo = true, fondo = CELESTE, centro = 900}) => {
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
  // los tramos con su velocidad: cada uno sigue donde terminó el anterior
  const partes = tramos.map((t, i) => {
    const d = i === 0 ? desde : tramos[i - 1].hasta;
    const r0 = i === 0 ? inicio : tramos[i - 1].fin;
    return {d, h: t.hasta, r0, r1: t.fin, vel: (t.fin - r0) / ((t.hasta - d) / fps)};
  });
  const aFrame = (t: number) => {
    const p = partes.find((x) => t <= x.r1);
    return p ? p.d + ((t - p.r0) / p.vel) * fps : null;
  };
  const toques = (datosToques[src] ?? []).map(([t, x, y]) => ({f: aFrame(t + 0.14), x, y})).filter((t) => t.f !== null && t.f >= desde && t.f < hasta) as {f: number; x: number; y: number}[];
  // la entrada desde un costado o desde abajo
  const e = sp(f, desde - 2, fps, 14, 150);
  const lado = entra === 'der' ? 1 : entra === 'izq' ? -1 : 0;
  const dx = lado * (1 - e) * 760;
  const dy = lado === 0 ? (1 - e) * 700 : 0;
  // el zoom: cada uno se acerca en 12 frames al punto pedido; el punto va hacia el centro de la pantalla
  let s = 1, fx = 540, fy = top + H / 2;
  for (const z of zooms) {
    const zx = L + marco + z.x * k;
    const zy = top + marco + estado + z.y * k;
    const m = interpolate(f, [z.en, z.en + 12], [0, 1], {...fijo, easing: Easing.inOut(Easing.cubic)});
    s = s + (z.a - s) * m;
    fx = fx + (zx - fx) * m;
    fy = fy + (zy - fy) * m;
  }
  const lleva = Math.min(1, Math.max(0, (s - 1) / 0.5));
  const gx = fx + (540 - fx) * lleva;
  const gy = fy + (centro - fy) * lleva;
  const tx = s * (L - fx) + gx - L;
  const ty = s * (top - fy) + gy - top;
  const tinta = oscuro ? '#f2f0ea' : '#111';
  return (
    <AbsoluteFill>
      <Fondo color={fondo} y={42} />
      <div
        style={{
          position: 'absolute', left: L, top, width: W, height: H, borderRadius: 82,
          background: 'linear-gradient(145deg, #2a2b2f, #0c0c0e 40%, #1b1c1f)',
          boxShadow: '0 0 0 2px rgba(255,255,255,.14), 0 60px 140px rgba(0,0,0,.7)',
          transformOrigin: '0 0', transform: `translate(${tx + dx}px, ${ty + dy}px) scale(${s}) rotate(${lado * (1 - e) * 14}deg)`,
        }}
      >
        <div style={{position: 'absolute', inset: marco, borderRadius: 82 - marco, overflow: 'hidden', background: oscuro ? '#0e0e0c' : '#f5f4f0'}}>
          {/* la barra de estado */}
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: estado, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: `6px ${Math.round(30 * k)}px 0`, fontFamily: FUENTE, fontWeight: 700, fontSize: Math.round(16 * k), color: tinta}}>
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
            {ejemplo && (
              <div style={{position: 'absolute', top: 18 * k, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
                <span style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 10.5 * k, letterSpacing: 1.4, color: '#3a2a08', background: ORO, padding: `${3 * k}px ${9 * k}px`, borderRadius: 20}}>DATOS DE EJEMPLO</span>
              </div>
            )}
            {/* el dedo */}
            {toques.map((t, i) => {
              const v = (f - t.f) / 12;
              if (v < -0.25 || v > 1) return null;
              const o = v < 0 ? 1 + v * 4 : 1 - v;
              return (
                <div key={i} style={{position: 'absolute', left: t.x * k, top: t.y * k, width: 0, height: 0}}>
                  <div style={{position: 'absolute', left: -32 * k, top: -32 * k, width: 64 * k, height: 64 * k, borderRadius: '50%', background: oscuro ? 'rgba(255,255,255,.5)' : 'rgba(40,40,40,.28)', border: `${3 * k}px solid ${oscuro ? 'rgba(255,255,255,.85)' : 'rgba(255,255,255,.95)'}`, opacity: o, scale: v < 0 ? 0.8 : 0.8 + v * 0.5, boxShadow: '0 4px 18px rgba(0,0,0,.35)'}} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
// los toques de cada grabación, de su .json (t en segundos, x e y en px de la página)
type GrabJson = {marcas: {tipo: string; t: number; x?: number; y?: number}[]};
const datosToques: Record<string, [number, number, number][]> = Object.fromEntries(
  ([['activar', grabActivar], ['disenos', grabDisenos], ['ficha', grabFicha], ['guia', grabGuia], ['inicio', grabInicio], ['mensaje', grabMensaje]] as [string, GrabJson][]).map(([n, j]) => [
    `gl/grab/${n}.mp4`,
    j.marcas.filter((m) => m.tipo === 'toque').map((m): [number, number, number] => [m.t, m.x ?? 0, m.y ?? 0]),
  ]),
);

// ---------- la pastilla de arriba ("🎁 REGALO 2", "PASO A PASO") ----------
export const Insignia: React.FC<{desde: number; hasta: number; texto: string; top?: number; color?: string}> = ({desde, hasta, texto, top = 250, color = ORO}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < desde - 1 || f >= hasta) return null;
  const e = sp(f, desde - 1, fps, 11, 220);
  return (
    <div style={{position: 'absolute', top, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: Math.min(1, e * 1.5), translate: `0px ${(1 - e) * -40}px`}}>
      <span style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 46, letterSpacing: 2, textTransform: 'uppercase', color: NEGRO, background: color, padding: '10px 34px 12px', borderRadius: 40, boxShadow: '0 16px 40px rgba(0,0,0,.5)'}}>
        {texto}
      </span>
    </div>
  );
};

// ---------- una palabra que cae como un sello, torcida, del color que se pida ----------
// left: sin left (o null) va centrada; con left, arranca ahí
export const Estampa: React.FC<{en: number; hasta: number; texto: string; chico?: string; top?: number; tam?: number; fondo?: string; tinta?: string; rot?: number; left?: number | null}> = ({
  en, hasta, texto, chico, top = 760, tam = 120, fondo = ORO, tinta = NEGRO, rot = -7, left,
}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < en - 1 || f >= hasta) return null;
  const e = sp(f, en - 1, fps, 11, 260);
  const sale = entre(f, hasta - 5, hasta);
  return (
    <div style={{position: 'absolute', top, left: left ?? 0, right: left == null ? 0 : undefined, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: Math.min(1, e * 2) * (1 - sale)}}>
      {chico && <div style={{...letra(54), color: '#fff', marginBottom: 12, opacity: e}}>{chico}</div>}
      <div
        style={{
          ...letra(tam), color: tinta, WebkitTextStroke: 'none', textShadow: 'none', background: fondo, padding: '6px 36px 12px', borderRadius: 22,
          rotate: `${rot}deg`, scale: 2.1 - e * 1.1, boxShadow: `0 0 0 8px ${NEGRO}, 0 0 60px ${fondo}99, 0 24px 50px rgba(0,0,0,.6)`, whiteSpace: 'nowrap',
        }}
      >
        {texto}
      </div>
    </div>
  );
};

// ---------- las 3 guías: caen los 3 libros, "3 EN 1", y cuando se nombra cada una, su render grande ----------
const LIBROS = ['stand', 'pvc', 'laser'];
export const TresGuias: React.FC<{desde: number; hasta: number; caen: number; tres: number; focos: number[]}> = ({desde, hasta, caen, tres, focos}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < desde || f >= hasta) return null;
  const sube = entre(f, focos[0] - 2, focos[0] + 10, Easing.inOut(Easing.cubic)); // los libros se van arriba, chicos
  const activo = focos.reduce((a, en, k) => (f >= en ? k : a), -1);
  return (
    <AbsoluteFill>
      <Fondo y={50} />
      {LIBROS.map((l, k) => {
        const e = sp(f, caen + k * 4, fps, 12, 170);
        const lado = interpolate(sube, [0, 1], [310, 190]);
        const x = 540 + (k - 1) * (lado + 26);
        const y = interpolate(sube, [0, 1], [560, 300]);
        const es = activo === k;
        const brillo = es ? sp(f, focos[k], fps, 10, 220) : 0;
        return (
          <Img
            key={l}
            src={staticFile(`gl/libros/${l}.webp`)}
            style={{
              position: 'absolute', left: x - lado / 2, top: y, width: lado, height: lado, borderRadius: 18, objectFit: 'cover',
              opacity: f < caen + k * 4 ? 0 : Math.min(1, e * 1.4) * (activo >= 0 && !es ? 0.45 : 1),
              translate: `0px ${(1 - e) * -700}px`, rotate: `${(1 - e) * (k - 1 || -1) * 22}deg`, scale: 1 + brillo * 0.12,
              boxShadow: es ? `0 0 0 6px ${ORO}, 0 0 50px ${ORO}aa` : '0 26px 60px rgba(0,0,0,.6)',
            }}
          />
        );
      })}
      <Estampa en={tres} hasta={focos[0]} texto="3 EN 1" top={960} tam={130} />
      {LIBROS.map((l, k) => {
        if (activo !== k) return null;
        const e = sp(f, focos[k] - 1, fps, 12, 190);
        return (
          <Img
            key={l}
            src={staticFile(`gl/libros/r-${l}-qr.webp`)}
            style={{
              position: 'absolute', left: 540 - 370, top: 560, width: 740, height: 740, borderRadius: 34, objectFit: 'cover',
              opacity: Math.min(1, e * 1.6), scale: 0.6 + e * 0.4, rotate: `${(1 - e) * (k % 2 ? 10 : -10)}deg`,
              boxShadow: '0 40px 100px rgba(0,0,0,.65)',
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- "✕ Sin máquinas", "✕ Sin local", "✕ Sin saber de tecnología", cada una cuando se dice ----------
export const Cruces: React.FC<{desde: number; hasta: number; items: [string, number][]; top?: number}> = ({desde, hasta, items, top = 1410}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < desde || f >= hasta) return null;
  return (
    <div style={{position: 'absolute', top, left: 120, right: 120, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 18}}>
      {items.map(([t, en]) => {
        const e = sp(f, en - 2, fps, 10, 230);
        return (
          <span
            key={t}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 14, padding: '12px 28px 14px 16px', borderRadius: 50, background: 'rgba(10,12,18,.92)',
              border: `3px solid ${ROJO}`, fontFamily: FUENTE, fontWeight: 800, fontSize: 46, color: '#fff', boxShadow: '0 16px 40px rgba(0,0,0,.55)',
              opacity: f < en - 2 ? 0 : Math.min(1, e * 1.5), scale: 0.5 + e * 0.5,
            }}
          >
            <span style={{width: 50, height: 50, borderRadius: 25, background: ROJO, display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>
              <svg width={26} height={26} viewBox="0 0 26 26"><path d="M5 5 L21 21 M21 5 L5 21" stroke="#fff" strokeWidth={5} strokeLinecap="round" /></svg>
            </span>
            {t}
          </span>
        );
      })}
    </div>
  );
};

// ---------- "Y además, 6 regalos": las 6 cartas en abanico y el sello ----------
const SEIS = ['gl/disenos/placa-google-negro.jpg', 'gl/pantallas/panel-inicio.webp', 'gl/pantallas/ficha-usos.webp', 'gl/pantallas/activar-formulario.webp', 'gl/disenos-100.webp', 'gl/pantallas/ficha-mensaje.webp'];
export const SeisRegalos: React.FC<{desde: number; hasta: number; seis: number}> = ({desde, hasta, seis}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < desde || f >= hasta) return null;
  return (
    <AbsoluteFill>
      <Fondo y={42} />
      {SEIS.map((src, k) => {
        const e = sp(f, desde + 1 + k * 2, fps, 12, 180);
        const d = k - 2.5;
        return (
          <div
            key={src}
            style={{
              position: 'absolute', left: 540 - 130 + d * 128, top: 470 + d * d * 16, width: 260, height: 360, borderRadius: 22, overflow: 'hidden',
              background: '#f5f4f0', boxShadow: '0 26px 60px rgba(0,0,0,.6)', transformOrigin: '50% 140%',
              opacity: f < desde + 1 + k * 2 ? 0 : Math.min(1, e * 1.5), rotate: `${d * 9 * e}deg`, translate: `0px ${(1 - e) * 500}px`,
            }}
          >
            <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 0%'}} />
          </div>
        );
      })}
      <Estampa en={seis} hasta={hasta + 6} texto="6 REGALOS" top={980} tam={124} fondo={VERDE} tinta="#06210f" />
    </AbsoluteFill>
  );
};

// ---------- el sello "GRATIS" de cada regalo ----------
// left null: centrado
export const Gratis: React.FC<{en: number; hasta: number; top?: number; left?: number | null}> = ({en, hasta, top = 1130, left = 560}) => (
  <Estampa en={en} hasta={hasta + 6} texto="GRATIS" top={top} left={left} tam={78} fondo={VERDE} tinta="#06210f" rot={-10} />
);

// ---------- regalo 1: los 10 QR de su sistema, que caen en una grilla de 5 x 2 ----------
const placa = (k: string) => `gl/disenos/placa-${['instagram', 'whatsapp'].includes(k) ? k : `google-${k}`}.jpg`;
const DIEZ = ['bn', 'negro', 'dorado', 'azul', 'instagram', 'bordo', 'verde', 'whatsapp', 'negro', 'bn'].map(placa);
export const DiezQR: React.FC<{desde: number; hasta: number}> = ({desde, hasta}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < desde || f >= hasta) return null;
  const T = 172, G = 18, X0 = 540 - (5 * T + 4 * G) / 2, Y0 = 470;
  return (
    <AbsoluteFill>
      <Fondo y={36} />
      {DIEZ.map((src, k) => {
        const en = desde + 1 + k * 2;
        const e = sp(f, en, fps, 11, 170);
        return (
          <Img
            key={k}
            src={staticFile(src)}
            style={{
              position: 'absolute', left: X0 + (k % 5) * (T + G), top: Y0 + Math.floor(k / 5) * (T + G), width: T, height: T,
              objectFit: 'cover', borderRadius: 12, boxShadow: '0 14px 30px rgba(0,0,0,.6)',
              opacity: f < en ? 0 : Math.min(1, e * 1.3), translate: `0px ${(1 - e) * -420}px`, rotate: `${(1 - e) * (k % 2 ? 24 : -24)}deg`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- el cierre de GL1: lo que vale cada cosa, el total tachado y USD 27 ----------
export type Fila = {t: string; v: number; precio?: boolean};
export const TodoJunto: React.FC<{desde: number; filas: Fila[]; total: number; tacha: number; precio: number; toca: number}> = ({desde, filas, total, tacha, precio, toca}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < desde) return null;
  const suma = filas.reduce((s, r) => s + r.v, 0);
  const tE = sp(f, total - 4, fps, 12, 180);
  const n = Math.round(suma * entre(f, total - 4, total + 8, Easing.out(Easing.cubic)));
  const raya = entre(f, tacha, tacha + 8, Easing.out(Easing.cubic));
  const p = sp(f, precio - 2, fps, 9, 200);
  const pp = sp(f, tacha, fps, 12, 180);
  return (
    <AbsoluteFill>
      <Fondo y={40} />
      <div style={{position: 'absolute', top: 290, left: 110, right: 110, borderRadius: 26, background: 'rgba(255,255,255,.04)', border: '2px solid rgba(255,255,255,.1)', overflow: 'hidden'}}>
        {filas.map((r, k) => {
          const en = desde + 1 + k * 3;
          const e = sp(f, en, fps, 12, 200);
          const r2 = r.precio ? 0 : entre(f, tacha + 2 + k * 2, tacha + 8 + k * 2);
          return (
            <div
              key={r.t}
              style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 30px', borderTop: k ? '2px solid rgba(255,255,255,.07)' : 'none',
                fontFamily: FUENTE, fontSize: 37, color: '#fff', opacity: f < en ? 0 : Math.min(1, e * 1.5), translate: `${(1 - e) * 120}px 0px`,
              }}
            >
              <span style={{fontWeight: r.precio ? 800 : 600}}>{r.t}</span>
              <span style={{display: 'flex', alignItems: 'center', gap: 14}}>
                <span style={{position: 'relative', fontWeight: 700, color: 'rgba(255,255,255,.75)'}}>
                  USD {r.v}
                  <span style={{position: 'absolute', left: -4, top: '52%', height: 4, borderRadius: 2, background: ROJO, width: `calc(${r2 * 100}% + 8px)`}} />
                </span>
                {!r.precio && <span style={{width: 108, fontWeight: 900, fontSize: 26, color: VERDE, opacity: r2, textAlign: 'right'}}>GRATIS</span>}
              </span>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', top: 860, left: 0, right: 0, textAlign: 'center', opacity: f < total - 4 ? 0 : Math.min(1, tE * 1.4), scale: (0.7 + tE * 0.3) * (1 - pp * 0.22), translate: `0px ${-pp * 18}px`}}>
        <Texto tam={46}>Todo junto vale</Texto>
        <span style={{position: 'relative', display: 'inline-block'}}>
          <Texto tam={120}>USD {n}</Texto>
          <span style={{position: 'absolute', left: -12, top: '48%', height: 16, borderRadius: 8, background: ROJO, width: `calc(${raya * 100}% + 24px)`, rotate: '-6deg', boxShadow: `0 0 20px ${ROJO}88`}} />
        </span>
      </div>
      <div style={{position: 'absolute', top: 1060, left: 0, right: 0, textAlign: 'center', opacity: f < tacha ? 0 : Math.min(1, pp * 1.4)}}>
        <Texto tam={46}>Te lo llevás por</Texto>
        <div style={{opacity: f < precio - 2 ? 0 : 1, scale: 0.5 + p * 0.5}}>
          <Texto tam={168} clave color={ORO}>USD 27</Texto>
        </div>
      </div>
      <Boton toca={toca} top={1330} />
    </AbsoluteFill>
  );
};

// ---------- "Tocá el botón de acá abajo" y la flecha que rebota ----------
export const Boton: React.FC<{toca: number; top?: number}> = ({toca, top = 1300}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < toca - 2) return null;
  const b = sp(f, toca - 2, fps, 12, 170);
  const rebote = Math.abs(Math.sin((f - toca) * 0.16)) * 26;
  return (
    <>
      <div style={{position: 'absolute', top, left: 0, right: 0, textAlign: 'center', opacity: b, translate: `0px ${(1 - b) * 30}px`}}>
        <Texto tam={62}>Tocá el botón</Texto>
        <Texto tam={62} clave color={ORO}>de acá abajo</Texto>
      </div>
      <svg width={120} height={150} viewBox="0 0 120 150" style={{position: 'absolute', left: 480, top: top + 150 + rebote, opacity: b}}>
        <path d="M60 10 V120 M18 82 L60 128 L102 82" stroke={NEGRO} strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M60 10 V120 M18 82 L60 128 L102 82" stroke={ORO} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </>
  );
};

// ---------- los 6 pasos de la landing ("Qué vas a lograr"), con la línea que se llena de dorado a verde ----------
export const Camino: React.FC<{desde: number; hasta: number; pasos: string[]; llena: [number, number]}> = ({desde, hasta, pasos, llena}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < desde || f >= hasta) return null;
  const P = 150, Y0 = 330, X = 230;
  const linea = entre(f, llena[0], llena[1], Easing.inOut(Easing.cubic));
  return (
    <AbsoluteFill>
      <Fondo y={44} />
      <div style={{position: 'absolute', left: X - 3, top: Y0 + 40, width: 6, height: (pasos.length - 1) * P, borderRadius: 3, background: 'rgba(255,255,255,.12)'}} />
      <div style={{position: 'absolute', left: X - 3, top: Y0 + 40, width: 6, height: (pasos.length - 1) * P * linea, borderRadius: 3, background: `linear-gradient(${ORO}, ${VERDE})`}} />
      {pasos.map((t, k) => {
        const en = desde + 1 + k * 4;
        const e = sp(f, en, fps, 11, 210);
        const fin = k === pasos.length - 1;
        return (
          <div key={t} style={{position: 'absolute', left: X - 40, top: Y0 + k * P, display: 'flex', alignItems: 'center', gap: 34, opacity: f < en ? 0 : Math.min(1, e * 1.5), translate: `${(1 - e) * 80}px 0px`}}>
            <span
              style={{
                width: 80, height: 80, borderRadius: 40, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: FUENTE, fontWeight: 900, fontSize: 44,
                background: fin ? VERDE : NEGRO, color: fin ? NEGRO : ORO, border: fin ? 'none' : `4px solid ${ORO}`, scale: 0.5 + e * 0.5,
                boxShadow: fin ? `0 0 40px ${VERDE}aa` : '0 10px 26px rgba(0,0,0,.5)',
              }}
            >
              {k + 1}
            </span>
            <span style={{...letra(54), color: fin ? VERDE : '#fff', whiteSpace: 'nowrap'}}>{t}</span>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- el precio de GL2: la guía cuesta lo mismo que una sola tarjeta ----------
export const UnaTarjeta: React.FC<{desde: number; hasta: number; guia: number; precio: number; igual: number; tarjeta: number}> = ({desde, hasta, guia, precio, igual, tarjeta}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < desde || f >= hasta) return null;
  const a = sp(f, guia - 2, fps, 12, 170);
  const p = sp(f, precio - 2, fps, 9, 220);
  const i = sp(f, igual - 2, fps, 10, 220);
  const b = sp(f, tarjeta - 6, fps, 12, 170);
  const caja = (src: string, e: number, x: number, nombre: string, valor: string, color: string, ve: number, fondo?: boolean) => (
    <div style={{position: 'absolute', left: x, top: 400, width: 380, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, whiteSpace: 'nowrap', opacity: Math.min(1, e * 1.4), scale: 0.7 + e * 0.3, translate: `0px ${(1 - e) * 80}px`}}>
      <Img src={staticFile(src)} style={{width: 330, height: 330, borderRadius: 26, objectFit: 'cover', boxShadow: '0 26px 60px rgba(0,0,0,.6)', background: fondo ? '#fff' : undefined}} />
      <span style={letra(54)}>{nombre}</span>
      <span style={{...letra(70, true, color), opacity: Math.min(1, ve * 1.4), scale: 0.6 + ve * 0.4}}>{valor}</span>
    </div>
  );
  return (
    <AbsoluteFill>
      <Fondo y={36} />
      {caja('gl/libros/pvc.webp', a, 60, 'La guía', 'USD 27', ORO, f < precio - 2 ? 0 : p)}
      {caja('gl/disenos/placa-google-bn.jpg', b, 640, '1 tarjeta', 'USD 25 a 30', VERDE, f < tarjeta - 6 ? 0 : b)}
      <div style={{position: 'absolute', left: 0, right: 0, top: 520, textAlign: 'center', opacity: f < igual - 2 ? 0 : Math.min(1, i * 1.5), scale: 0.4 + i * 0.6}}>
        <Texto tam={150} clave color={ORO}>≈</Texto>
      </div>
    </AbsoluteFill>
  );
};
