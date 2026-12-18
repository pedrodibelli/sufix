// Lo 2D nuevo del Día 5 (19/11/2026): qué pasó cuando prendió la campaña. Pedro pidió que sea "súper visual": nunca
// muchos segundos la misma toma, la cámara que se acerca y se aleja, y cambio de escena en cada frase. Cada escena va
// adentro de un `Plano` (entra de costado o con zoom, la cámara 2D se mueve sola y se va). Con las reglas de movimiento
// del 17/11 (../../coloz/movimiento.ts).
import React from 'react';
import {Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {CURVA, entrada} from '../../coloz/movimiento';
import {FUENTE, LETRAS} from '../../coloz/marca';

const NEGRO = '#0E0E0C';
const ORO = '#DDA850';
const VERDE = '#4ADE80';
const ROJO = '#E5483B';
const CREMA = '#F6F1E4';
const FPS = 30;
const lim = (x: number) => Math.max(0, Math.min(1, x));
const emoji = '"Segoe UI Emoji", sans-serif';

// ---------- el plano: una escena 2D con su propia cámara ----------
export type ClavePlano = {f: number; z?: number; x?: number; y?: number; r?: number};
type Lado = 'izq' | 'der' | 'abajo' | 'zoom' | 'lejos';
const desplaza = (lado: Lado, k: number) => {
  // k = 1 afuera, 0 en su lugar
  if (lado === 'izq') return {tx: -760 * k, ty: 0, s: 1, r: -4 * k};
  if (lado === 'der') return {tx: 760 * k, ty: 0, s: 1, r: 4 * k};
  if (lado === 'abajo') return {tx: 0, ty: 900 * k, s: 1, r: 0};
  if (lado === 'zoom') return {tx: 0, ty: 0, s: 1 + 0.6 * k, r: 0};
  return {tx: 0, ty: 0, s: 1 - 0.35 * k, r: 0};
};
export const Plano: React.FC<{desde: number; hasta: number; claves?: ClavePlano[]; entra?: Lado; sale?: Lado; dur?: number; children: React.ReactNode}> = ({desde, hasta, claves = [], entra = 'zoom', sale = 'lejos', dur = 9, children}) => {
  const frame = useCurrentFrame();
  if (frame < desde || frame >= hasta) return null;
  // la cámara: va de clave en clave (llega en f, sale 14 cuadros antes) y entre claves deriva un poco
  let c = {z: 1, x: 0, y: 0, r: 0};
  const lista = [{f: desde, z: 1, x: 0, y: 0, r: 0}, ...claves.map((k) => ({z: 1, x: 0, y: 0, r: 0, ...k}))];
  for (let i = 1; i < lista.length; i++) {
    const a = {...c};
    const b = lista[i];
    const d = Math.max(1, Math.min(14, b.f - lista[i - 1].f));
    if (frame >= b.f - d) {
      const u = CURVA.mover(lim((frame - (b.f - d)) / d));
      c = {z: a.z + (b.z - a.z) * u, x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u, r: a.r + (b.r - a.r) * u};
    }
  }
  const deriva = 1 + 0.035 * lim((frame - desde) / Math.max(1, hasta - desde));
  const kIn = 1 - CURVA.entrada(lim((frame - desde) / dur));
  const kOut = CURVA.salida(lim((frame - (hasta - 7)) / 7));
  const di = desplaza(entra, kIn);
  const dO = desplaza(sale, kOut);
  const blur = (kIn + kOut) * 14;
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        transformOrigin: '540px 900px',
        transform: `translate(${di.tx + dO.tx - c.x * c.z}px, ${di.ty + dO.ty - c.y * c.z}px) scale(${c.z * deriva * di.s * dO.s}) rotate(${c.r + di.r + dO.r}deg)`,
        opacity: lim(1 - Math.max(kIn, kOut) * 1.4),
        filter: blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : undefined,
      }}
    >
      {children}
    </div>
  );
};

// ---------- la compu de Pedro: la campaña que se prende y la web que se llena de visitas ----------
const COMPU = {x: 540, top: 470, w: 1000, borde: 16};
export const SW = COMPU.w - COMPU.borde * 2;
const SH = Math.round((SW * 10) / 16);
const BARRA = 88;
const AZUL = '#1877F2';
const GRIS = '#65676B';
const TINTA = '#1C2B33';
const CENTRO: [number, number] = [COMPU.x, COMPU.top + COMPU.borde + SH / 2];
const TOGGLE = {x: 22, y: 25, w: 100, h: 54};
export type Compu5T = {prende: number; prende2: number; web: number; llena: number; lleno: number; sale: number};
const clic = (frame: number, en: number) => (frame >= en - 2 && frame < en + 4 ? 0.86 : 1);
const Pest: React.FC<{x: number; activa: boolean; icono: React.ReactNode; children: React.ReactNode}> = ({x, activa, icono, children}) => (
  <div style={{position: 'absolute', left: x, top: 8, width: 330, height: 38, borderRadius: '10px 10px 0 0', background: activa ? '#FFFFFF' : 'transparent', display: 'flex', alignItems: 'center', gap: 10, padding: '0 14px', boxSizing: 'border-box', fontSize: 19, fontWeight: 600, color: activa ? TINTA : GRIS}}>
    {icono}
    <span style={{whiteSpace: 'nowrap'}}>{children}</span>
  </div>
);
export const Compu5: React.FC<{desde: number; hasta: number; origen: [number, number]; origenEsc: number; t: Compu5T; visitas: number}> = ({desde, hasta, origen, origenEsc, t, visitas}) => {
  const frame = useCurrentFrame();
  if (frame < desde || frame >= hasta) return null;
  // el zoom: primero a la campaña, después a las visitas
  const Z = [
    {f: desde, z: 1, F: [540, 800], G: [540, 820]},
    {f: t.prende - 4, z: 1.35, F: [330, 760], G: [540, 860]},
    {f: t.prende2 + 2, z: 1.04, F: [540, 790], G: [540, 860]},
    {f: t.web + 6, z: 1, F: [540, 800], G: [540, 860]},
    {f: t.llena + 8, z: 1.28, F: [800, 760], G: [600, 860]},
    {f: t.sale, z: 1.9, F: [800, 760], G: [600, 860]},
  ];
  let zm = Z[0];
  for (let i = 1; i < Z.length; i++) {
    const a = zm;
    const b = Z[i];
    const d = Math.max(1, Math.min(12, b.f - Z[i - 1].f));
    if (frame >= b.f - d) {
      const k = CURVA.mover(lim((frame - (b.f - d)) / d));
      const m = (x: number, y: number) => x + (y - x) * k;
      zm = {f: frame, z: m(a.z, b.z), F: [m(a.F[0], b.F[0]), m(a.F[1], b.F[1])], G: [m(a.G[0], b.G[0]), m(a.G[1], b.G[1])]};
    }
  }
  // sale del monitor de la casa
  const oL: [number, number] = [zm.F[0] + (origen[0] - zm.G[0]) / zm.z, zm.F[1] + (origen[1] - zm.G[1]) / zm.z];
  const u = CURVA.entrada(lim((frame - desde) / 14));
  const esc = origenEsc / zm.z + (1 - origenEsc / zm.z) * u;
  const dx = (oL[0] - CENTRO[0]) * (1 - u);
  const dy = (oL[1] - CENTRO[1]) * (1 - u);
  // al final se mete adentro de la pantalla (zoom que atraviesa) y se apaga
  const fuera = CURVA.salida(lim((frame - (hasta - 8)) / 8));
  const enWeb = frame >= t.web;
  const prendida = CURVA.mover(lim((frame - t.prende) / 7));
  const pulso = (en: number) => lim((frame - en) / 15);
  // las visitas: de 0 a `visitas`, arrancan despacio y se disparan
  const kv = lim((frame - t.llena) / Math.max(1, t.lleno - t.llena));
  const n = Math.round(visitas * kv ** 1.6);
  const late = frame >= t.llena ? 1 + 0.06 * Math.abs(Math.sin((frame - t.llena) * 0.9)) * (1 - lim((frame - t.lleno) / 6)) : 1;
  const cur = (() => {
    // el cursor va al botón y lo prende
    const a: [number, number] = [520, 420];
    const b: [number, number] = [TOGGLE.x + 22 + TOGGLE.w * 0.62, 168 + TOGGLE.y + TOGGLE.h / 2 + 4];
    const k = CURVA.mover(lim((frame - (t.prende - 12)) / 10));
    return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  })();
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transformOrigin: '0 0', transform: `translate(${zm.G[0] - zm.z * zm.F[0]}px, ${zm.G[1] - zm.z * zm.F[1]}px) scale(${zm.z})`, opacity: 1 - fuera, filter: fuera > 0.02 ? `blur(${(fuera * 16).toFixed(1)}px)` : undefined}}>
      <div style={{position: 'absolute', left: COMPU.x - COMPU.w / 2, top: COMPU.top, width: COMPU.w, height: SH + COMPU.borde * 2 + 120, transformOrigin: `${COMPU.w / 2}px ${COMPU.borde + SH / 2}px`, transform: `translate(${dx}px, ${dy}px) scale(${esc * (1 + fuera * 0.8)})`, opacity: lim(u * 3), filter: u < 0.98 ? `blur(${((1 - u) * 6).toFixed(2)}px)` : undefined, fontFamily: FUENTE}}>
        <div style={{position: 'absolute', left: COMPU.w / 2 - 60, top: SH + COMPU.borde * 2 - 6, width: 120, height: 92, background: '#2A2A2E', border: `6px solid ${NEGRO}`, boxSizing: 'border-box'}} />
        <div style={{position: 'absolute', left: COMPU.w / 2 - 190, top: SH + COMPU.borde * 2 + 80, width: 380, height: 28, borderRadius: 14, background: '#2A2A2E', border: `6px solid ${NEGRO}`, boxShadow: '0 0 0 5px #F2F0EA', boxSizing: 'border-box'}} />
        <div style={{position: 'absolute', left: 0, top: 0, width: COMPU.w, height: SH + COMPU.borde * 2, borderRadius: 26, background: NEGRO, boxShadow: '0 0 0 7px #F2F0EA, 0 30px 80px rgba(0,0,0,.55)'}}>
          <div style={{position: 'absolute', left: COMPU.borde, top: COMPU.borde, width: SW, height: SH, borderRadius: 10, overflow: 'hidden', background: '#FFFFFF'}}>
            <div style={{position: 'absolute', left: 0, top: 0, width: SW, height: 46, background: '#DFE3E8'}}>
              <Pest x={10} activa={enWeb} icono={<div style={{width: 22, height: 22, borderRadius: 11, background: NEGRO, border: `2px solid ${ORO}`, color: ORO, fontSize: 9, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box'}}>CZ</div>}>
                Coloz NFC
              </Pest>
              <Pest x={346} activa={!enWeb} icono={<div style={{width: 22, height: 22, borderRadius: 6, background: AZUL}} />}>
                Administrador de anuncios
              </Pest>
            </div>
            <div style={{position: 'absolute', left: 0, top: 46, width: SW, height: BARRA - 46, background: '#FFFFFF', borderBottom: '1px solid #DADCE0'}}>
              <div style={{position: 'absolute', left: 16, right: 16, top: 6, height: 30, borderRadius: 15, background: '#F1F3F4', fontSize: 18, color: '#3C4043', display: 'flex', alignItems: 'center', paddingLeft: 18}}>{enWeb ? 'coloznfc.com' : 'adsmanager.facebook.com'}</div>
            </div>
            <div style={{position: 'absolute', left: 0, top: BARRA, width: SW, height: SH - BARRA, overflow: 'hidden'}}>
              {!enWeb ? (
                <div style={{position: 'absolute', inset: 0, background: '#F0F2F5'}}>
                  <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 64, background: '#FFFFFF', borderBottom: '1px solid #DADDE1'}}>
                    <div style={{position: 'absolute', left: 22, top: 17, fontSize: 25, fontWeight: 800, color: TINTA}}>Administrador de anuncios</div>
                  </div>
                  <div style={{position: 'absolute', left: 22, top: 84, fontSize: 22, fontWeight: 800, color: TINTA}}>Campañas</div>
                  <div style={{position: 'absolute', left: 22, right: 22, top: 124, height: 44, background: '#F5F6F7', border: '1px solid #DADDE1', borderBottom: 'none', fontSize: 18, fontWeight: 700, color: GRIS}}>
                    <span style={{position: 'absolute', left: 14, top: 11}}>Activada</span>
                    <span style={{position: 'absolute', left: 148, top: 11}}>Campaña</span>
                    <span style={{position: 'absolute', left: 520, top: 11}}>Entrega</span>
                  </div>
                  <div style={{position: 'absolute', left: 22, right: 22, top: 168, height: 104, background: '#FFFFFF', border: '1px solid #DADDE1'}}>
                    {[t.prende, t.prende2].map((en, k) =>
                      frame >= en ? <div key={k} style={{position: 'absolute', left: TOGGLE.x - 40 * pulso(en), top: TOGGLE.y - 40 * pulso(en), width: TOGGLE.w + 80 * pulso(en), height: TOGGLE.h + 80 * pulso(en), borderRadius: 70, border: `6px solid ${AZUL}`, opacity: 1 - pulso(en), boxSizing: 'border-box'}} /> : null,
                    )}
                    <div style={{position: 'absolute', left: TOGGLE.x, top: TOGGLE.y, width: TOGGLE.w, height: TOGGLE.h, borderRadius: TOGGLE.h / 2, background: prendida > 0.5 ? AZUL : '#BCC0C4', scale: String(clic(frame, t.prende))}}>
                      <div style={{position: 'absolute', top: 5, left: 5 + prendida * (TOGGLE.w - TOGGLE.h), width: TOGGLE.h - 10, height: TOGGLE.h - 10, borderRadius: '50%', background: '#FFFFFF', boxShadow: '0 2px 6px rgba(0,0,0,.3)'}} />
                    </div>
                    <div style={{position: 'absolute', left: 148, top: 16, fontSize: 32, fontWeight: 800, color: TINTA}}>Lanzamiento</div>
                    <div style={{position: 'absolute', left: 148, top: 60, fontSize: 20, fontWeight: 600, color: GRIS}}>Ventas</div>
                    <div style={{position: 'absolute', left: 520, top: 34, display: 'flex', alignItems: 'center', gap: 10, fontSize: 24, fontWeight: 700, color: prendida > 0.5 ? '#31A24C' : GRIS}}>
                      <div style={{width: 14, height: 14, borderRadius: 7, background: prendida > 0.5 ? '#31A24C' : '#BCC0C4', boxShadow: prendida > 0.5 ? `0 0 0 ${6 * Math.abs(Math.sin(frame * 0.3))}px rgba(49,162,76,.25)` : undefined}} />
                      {prendida > 0.5 ? 'Activa' : 'Desactivada'}
                    </div>
                  </div>
                  {/* el cursor que la prende */}
                  <svg width={44} height={44} viewBox="0 0 36 36" style={{position: 'absolute', left: cur[0] - 3, top: cur[1] - 3, scale: String(clic(frame, t.prende)), transformOrigin: '3px 3px'}}>
                    <path d="M3 3 L3 29 L10 22.5 L15 33 L19.5 31 L14.5 20.5 L24 20.5 Z" fill="#111" stroke="#FFF" strokeWidth={2.4} strokeLinejoin="round" />
                  </svg>
                </div>
              ) : (
                <div style={{position: 'absolute', inset: 0, ...entrada((frame - t.web) / FPS, 0.3, {sube: 0, desde: 0.98, blur: 4})}}>
                  <Img src={staticFile('reto4/web-compu.png')} style={{position: 'absolute', left: 0, top: -60, width: SW, height: (SW * 1350) / 2160}} />
                  {/* la gente que entra: caritas que suben */}
                  {Array.from({length: 18}, (_, i) => {
                    const en = t.llena + ((t.lleno - t.llena) * ((i * 7) % 18)) / 18;
                    const k = (frame - en) / 26;
                    if (k < 0 || k > 1) return null;
                    const x = 60 + ((i * 137) % (SW - 420));
                    return (
                      <div key={i} style={{position: 'absolute', left: x, top: 470 - 260 * CURVA.entrada(k), fontSize: 44, opacity: k < 0.75 ? 1 : (1 - k) * 4, fontFamily: emoji}}>
                        👤
                      </div>
                    );
                  })}
                  <div style={{position: 'absolute', right: 34, top: 120, ...entrada((frame - t.web - 4) / FPS, 0.35, {sube: 26, blur: 5})}}>
                    <div style={{display: 'flex', alignItems: 'center', gap: 18, background: '#FFFFFF', border: `4px solid ${NEGRO}`, borderRadius: 22, padding: '16px 34px 16px 22px', boxShadow: '0 12px 34px rgba(0,0,0,.3)', scale: String(late), transformOrigin: 'right center'}}>
                      <div style={{fontSize: 54, lineHeight: 1, fontFamily: emoji}}>👤</div>
                      <div>
                        <div style={{fontSize: 26, fontWeight: 700, color: GRIS}}>Visitas</div>
                        <div style={{fontSize: 96, fontWeight: 900, lineHeight: 1, color: n > 0 ? '#1F9D55' : NEGRO, fontVariantNumeric: 'tabular-nums', minWidth: 200}}>{n.toLocaleString('es-AR')}</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------- el ticket: lo que pagaba de envío (y después, gratis) ----------
export const Ticket: React.FC<{marca: number; tacha?: number; gratis?: number}> = ({marca, tacha = 0, gratis = 0}) => {
  const frame = useCurrentFrame();
  const m = frame >= marca ? CURVA.entrada(lim((frame - marca) / 8)) : 0;
  const tiembla = frame >= marca && !gratis ? Math.sin((frame - marca) * 2.2) * 8 * Math.max(0, 1 - (frame - marca) / 14) : 0;
  const tc = tacha && frame >= tacha ? CURVA.entrada(lim((frame - tacha) / 7)) : 0;
  const g = gratis && frame >= gratis ? lim((frame - gratis) / 7) : 0;
  const sello = g > 0 ? 1.6 - 0.6 * CURVA.entrada(g) : 0;
  const fila = (izq: string, der: React.ReactNode, extra: React.CSSProperties = {}) => (
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 58, fontWeight: 800, color: NEGRO, padding: '18px 0', ...extra}}>
      <span style={{fontFamily: `${FUENTE}, ${emoji}`}}>{izq}</span>
      <span style={{fontVariantNumeric: 'tabular-nums'}}>{der}</span>
    </div>
  );
  return (
    <div style={{position: 'absolute', left: 170, top: 520, width: 740, padding: '42px 48px 46px', background: '#FFFFFF', border: `12px solid ${NEGRO}`, borderRadius: 46, boxShadow: `0 16px 0 ${NEGRO}, 0 50px 100px rgba(0,0,0,.45)`, boxSizing: 'border-box', fontFamily: FUENTE, rotate: '-1.5deg'}}>
      <div style={{fontSize: 40, fontWeight: 800, color: '#8E8C84', letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: 10}}>Tu pedido</div>
      {fila('🏷️ Placa NFC', '$29.000')}
      <div style={{position: 'relative', translate: `${tiembla}px 0`}}>
        {fila(
          '📦 Envío',
          <span style={{position: 'relative', color: tc > 0 ? '#9A968C' : m > 0 ? ROJO : NEGRO}}>
            $9.000
            <span style={{position: 'absolute', left: -8, right: -8, top: '52%', height: 10, background: ROJO, borderRadius: 5, transformOrigin: 'left', scale: `${tc} 1`}} />
          </span>,
        )}
        {m > 0 && !g ? <div style={{position: 'absolute', left: -30, right: -30, top: -8, bottom: -8, border: `9px solid ${ROJO}`, borderRadius: 60, opacity: m, scale: String(1.08 - 0.08 * m), rotate: '-1deg'}} /> : null}
        {g > 0 ? (
          <div style={{position: 'absolute', right: -24, top: 0, rotate: '-8deg', scale: String(sello), opacity: Math.min(1, g * 2), fontFamily: LETRAS.alta, fontSize: 104, lineHeight: 1, color: '#FFFFFF', background: '#22A35A', border: `10px solid ${NEGRO}`, borderRadius: 26, padding: '6px 30px', boxShadow: `0 10px 0 ${NEGRO}`}}>GRATIS</div>
        ) : null}
      </div>
      <div style={{height: 8, background: NEGRO, borderRadius: 4, margin: '12px 0 4px'}} />
      {fila('Total', <span style={{color: g > 0.5 ? '#22A35A' : NEGRO}}>{g > 0.5 ? '$29.000' : '$38.000'}</span>, {fontSize: 70, fontWeight: 900})}
    </div>
  );
};

// ---------- el celular dibujado de una web larga: el botón de comprar está al final ----------
export const CeluLargo: React.FC<{gente: number; baja: number; llega: number; busca: number}> = ({gente, baja, llega, busca}) => {
  const frame = useCurrentFrame();
  const W = 520;
  const H = 1040;
  const u = CURVA.mover(lim((frame - baja) / Math.max(1, llega - baja)));
  const LARGO = 2900;
  const scroll = (LARGO - (H - 26)) * u;
  const vel = Math.sin(Math.PI * lim((frame - baja) / Math.max(1, llega - baja)));
  const bloques = [
    {y: 90, h: 360, c: 'linear-gradient(135deg,#2A2416,#0E0E0C)'},
    {y: 480, h: 34, c: '#D9D4C7', w: 0.8},
    {y: 530, h: 34, c: '#D9D4C7', w: 0.6},
    {y: 600, h: 260, c: '#EFE9DA'},
    {y: 890, h: 34, c: '#D9D4C7', w: 0.9},
    {y: 940, h: 34, c: '#D9D4C7', w: 0.7},
    {y: 1010, h: 300, c: '#EFE9DA'},
    {y: 1340, h: 34, c: '#D9D4C7', w: 0.85},
    {y: 1400, h: 260, c: '#EFE9DA'},
    {y: 1690, h: 34, c: '#D9D4C7', w: 0.6},
    {y: 1750, h: 300, c: '#EFE9DA'},
    {y: 2080, h: 34, c: '#D9D4C7', w: 0.8},
    {y: 2140, h: 260, c: '#EFE9DA'},
    {y: 2430, h: 34, c: '#D9D4C7', w: 0.7},
  ];
  const busco = frame >= busca ? CURVA.entrada(lim((frame - busca) / 8)) : 0;
  return (
    <div style={{position: 'absolute', left: 540 - W / 2, top: 360, width: W, height: H}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 58, background: '#000', border: `13px solid ${NEGRO}`, boxShadow: '0 0 0 7px #F2F0EA, 0 30px 80px rgba(0,0,0,.55)', boxSizing: 'border-box', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: -scroll, width: W - 26, height: LARGO, background: '#FFFFFF', filter: vel > 0.25 ? `blur(${(vel * 2.5).toFixed(1)}px)` : undefined}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 72, borderBottom: '2px solid #EEE', display: 'flex', alignItems: 'center', paddingLeft: 26, gap: 12}}>
            <div style={{width: 40, height: 40, borderRadius: 20, background: NEGRO, border: `3px solid ${ORO}`, color: ORO, fontSize: 15, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FUENTE}}>CZ</div>
            <div style={{width: 160, height: 18, borderRadius: 9, background: '#D9D4C7'}} />
          </div>
          {bloques.map((b, i) => (
            <div key={i} style={{position: 'absolute', left: 28, top: b.y, width: (W - 26 - 56) * (b.w ?? 1), height: b.h, borderRadius: b.h > 50 ? 22 : 12, background: b.c}} />
          ))}
          <div style={{position: 'absolute', left: 28, right: 28, top: LARGO - 260, height: 110, borderRadius: 24, background: NEGRO, color: '#FFFFFF', fontFamily: FUENTE, fontWeight: 900, fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', letterSpacing: '0.04em', boxShadow: u > 0.95 ? `0 0 0 ${10 * Math.abs(Math.sin(frame * 0.3))}px rgba(229,72,59,.5)` : undefined}}>COMPRAR</div>
        </div>
        {/* la gente que mira y se va */}
        {Array.from({length: 5}, (_, i) => {
          const en = gente + i * 7;
          const k = (frame - en) / 34;
          if (k < 0 || k > 1) return null;
          const x0 = 70 + ((i * 97) % 300);
          const y0 = 220 + ((i * 173) % 520);
          const vaSe = lim((k - 0.55) / 0.45);
          const lado = i % 2 ? 1 : -1;
          return (
            <div key={i} style={{position: 'absolute', left: x0 + Math.sin(k * 9 + i) * 26 + lado * 360 * CURVA.salida(vaSe), top: y0 + k * 60, opacity: Math.min(1, k * 5) * (1 - vaSe), fontSize: 50, fontFamily: emoji}}>
              <div style={{width: 64, height: 64, borderRadius: 32, background: ['#8AB4F8', '#F0564A', '#4ADE80', ORO, '#C58AF8'][i], border: `5px solid ${NEGRO}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36}}>👤</div>
            </div>
          );
        })}
        <div style={{position: 'absolute', left: (W - 26) / 2 - 44, top: 10, width: 88, height: 20, borderRadius: 10, background: '#000'}} />
      </div>
      {/* "¿dónde compro?": la lupa que busca el botón */}
      {busco > 0 ? (
        <div style={{position: 'absolute', left: W / 2 - 80 + Math.sin(frame * 0.35) * 110, top: 330 + Math.cos(frame * 0.27) * 160, fontSize: 150, fontFamily: emoji, opacity: busco * (1 - lim((frame - llega + 6) / 6)), scale: String(0.95 + 0.05 * busco)}}>🔍</div>
      ) : null}
    </div>
  );
};

// ---------- la web de hoy en el celular: el botón siempre a la vista ----------
export const CeluHoy: React.FC<{marca: number}> = ({marca}) => {
  const frame = useCurrentFrame();
  const W = 520;
  const H = 1064;
  const m = frame >= marca ? CURVA.entrada(lim((frame - marca) / 8)) : 0;
  const late = Math.abs(Math.sin((frame - marca) * 0.28));
  return (
    <div style={{position: 'absolute', left: 540 - W / 2, top: 330, width: W, height: H}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 58, background: '#000', border: `13px solid ${NEGRO}`, boxShadow: '0 0 0 7px #F2F0EA, 0 30px 80px rgba(0,0,0,.55)', boxSizing: 'border-box', overflow: 'hidden'}}>
        <Img src={staticFile('reto5/web-celu.png')} style={{position: 'absolute', left: 0, top: 0, width: W - 26, height: H - 26, objectFit: 'cover', objectPosition: 'top'}} />
        <div style={{position: 'absolute', left: (W - 26) / 2 - 44, top: 10, width: 88, height: 20, borderRadius: 10, background: '#000'}} />
      </div>
      {/* la barra de abajo, marcada */}
      {m > 0 ? <div style={{position: 'absolute', left: -14, right: -14, bottom: -14, height: 128, borderRadius: 30, border: `9px solid ${VERDE}`, boxShadow: `0 0 ${20 + 20 * late}px rgba(74,222,128,.8)`, opacity: m, scale: String(1.06 - 0.06 * m)}} /> : null}
    </div>
  );
};

// ---------- los pedidos que llegan (lo que llegó por la web: rubros de verdad, sin nombres) ----------
const PEDIDOS = [
  {emoji: '🍕', rubro: 'Pizzería'},
  {emoji: '👗', rubro: 'Tienda de ropa'},
  {emoji: '🐾', rubro: 'Veterinaria'},
];
export const Pedidos: React.FC<{llegan: number[]}> = ({llegan}) => {
  const frame = useCurrentFrame();
  const W = 560;
  const H = 1100;
  return (
    <div style={{position: 'absolute', left: 540 - W / 2, top: 330, width: W, height: H}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 60, background: 'linear-gradient(160deg,#2B2440,#0E0E0C 70%)', border: `13px solid ${NEGRO}`, boxShadow: '0 0 0 7px #F2F0EA, 0 30px 80px rgba(0,0,0,.55)', boxSizing: 'border-box', overflow: 'hidden', fontFamily: FUENTE}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center', color: '#FFFFFF', fontSize: 150, fontWeight: 300, letterSpacing: '-0.02em'}}>20:41</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 285, textAlign: 'center', color: 'rgba(255,255,255,.8)', fontSize: 30, fontWeight: 600}}>jueves</div>
        {PEDIDOS.map((p, i) => {
          const en = llegan[i];
          if (frame < en) return null;
          const e = entrada((frame - en) / FPS, 0.35, {sube: -60, blur: 6});
          // las de antes bajan para hacerle lugar a la nueva
          const despues = llegan.filter((l, j) => j > i && frame >= l).length;
          return (
            <div key={i} style={{position: 'absolute', left: 22, right: 22, top: 370 + despues * 168, transition: 'none', ...e}}>
              <div style={{display: 'flex', gap: 18, alignItems: 'center', background: 'rgba(250,248,242,.96)', borderRadius: 30, padding: '20px 22px', boxShadow: '0 10px 30px rgba(0,0,0,.35)', translate: `0 ${despues * 0}px`}}>
                <div style={{width: 72, height: 72, borderRadius: 18, background: NEGRO, border: `3px solid ${ORO}`, color: ORO, fontSize: 26, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>CZ</div>
                <div style={{flex: 1, minWidth: 0}}>
                  <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 22, fontWeight: 700, color: '#6B675E'}}>
                    <span>COLOZ NFC</span>
                    <span>ahora</span>
                  </div>
                  <div style={{fontSize: 32, fontWeight: 900, color: NEGRO, fontFamily: `${FUENTE}, ${emoji}`}}>🛒 ¡Nuevo pedido!</div>
                  <div style={{fontSize: 27, fontWeight: 600, color: '#3A3833', fontFamily: `${FUENTE}, ${emoji}`}}>
                    {p.emoji} {p.rubro} · Placa NFC
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        <div style={{position: 'absolute', left: (W - 26) / 2 - 44, top: 10, width: 88, height: 20, borderRadius: 10, background: '#000'}} />
      </div>
    </div>
  );
};

// ---------- el ROAS ----------
export const Roas: React.FC<{titulo: number; numero: number; peso: number; vendi: number}> = ({titulo, numero, peso, vendi}) => {
  const frame = useCurrentFrame();
  const t1 = sp(frame, titulo, 10, 260);
  const kn = lim((frame - numero) / 14);
  const valor = (2.6 * CURVA.entrada(kn)).toFixed(1).replace('.', ',');
  const golpeN = frame >= numero ? 1 + 0.25 * Math.max(0, 1 - (frame - numero - 14) / 8) * (frame >= numero + 14 ? 1 : 0) : 0;
  const cols = frame >= peso ? CURVA.entrada(lim((frame - peso) / 9)) : 0;
  const crece = frame >= vendi ? CURVA.entrada(lim((frame - vendi) / 14)) : 0;
  const BASE = 150;
  const Columna: React.FC<{alto: number; color: string; rot: string; arriba: string; x: number}> = ({alto, color, rot, arriba, x}) => (
    <div style={{position: 'absolute', left: x, bottom: 1920 - 1560, width: 230, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: cols, translate: `0 ${(1 - cols) * 60}px`}}>
      <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 78, color: '#FFFFFF', WebkitTextStroke: `10px ${NEGRO}`, paintOrder: 'stroke fill', marginBottom: 14, fontVariantNumeric: 'tabular-nums'}}>{arriba}</div>
      <div style={{width: 190, height: alto, background: color, border: `10px solid ${NEGRO}`, borderRadius: '26px 26px 0 0', boxShadow: `0 10px 0 ${NEGRO}`}} />
      <div style={{marginTop: 22, fontFamily: FUENTE, fontWeight: 900, fontSize: 40, color: NEGRO, background: '#FFFFFF', border: `7px solid ${NEGRO}`, borderRadius: 20, padding: '6px 18px', textTransform: 'uppercase'}}>{rot}</div>
    </div>
  );
  const arriba = cols;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, transformOrigin: '540px 300px', transform: `translateY(${-30 * arriba}px) scale(${1 - 0.3 * arriba})`}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', fontFamily: LETRAS.alta, fontSize: 200, lineHeight: 0.9, color: ORO, WebkitTextStroke: `22px ${NEGRO}`, paintOrder: 'stroke fill', textShadow: `0 16px 0 ${NEGRO}`, scale: String(1.4 - 0.4 * t1), opacity: Math.min(1, t1 * 3), letterSpacing: '0.02em'}}>ROAS</div>
      {frame >= numero ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 520, textAlign: 'center', fontFamily: LETRAS.alta, fontSize: 380, lineHeight: 0.9, color: VERDE, WebkitTextStroke: `30px ${NEGRO}`, paintOrder: 'stroke fill', textShadow: `0 22px 0 ${NEGRO}`, fontVariantNumeric: 'tabular-nums', scale: String(golpeN || 1), transformOrigin: '540px 200px'}}>
          {valor}
        </div>
      ) : null}
      </div>
      {cols > 0 ? (
        <>
          <Columna x={200} alto={BASE} color="#F2C14E" rot="Anuncios" arriba="$1" />
          <Columna x={650} alto={BASE + BASE * 1.6 * crece} color={VERDE} rot="Ventas" arriba={crece > 0 ? `$${(1 + 1.6 * crece).toFixed(1).replace('.', ',')}` : '$1'} />
        </>
      ) : null}
    </>
  );
};
const sp = (frame: number, desde: number, damping = 12, stiffness = 220) => {
  // un resorte simple (como el de reto/capas, sin importar remotion acá)
  const t = Math.max(0, (frame - desde) / FPS);
  if (frame < desde) return 0;
  const w = Math.sqrt(stiffness);
  const z = damping / (2 * w);
  return 1 - Math.exp(-z * w * t) * Math.cos(w * Math.sqrt(Math.max(0.01, 1 - z * z)) * t);
};

// ---------- la plata que bajó: el monotributo ----------
export const Baja: React.FC<{antes: number; despues: number; baja: number; recibo: number; total?: number}> = ({antes, despues, baja, recibo, total = 3000}) => {
  const frame = useCurrentFrame();
  const k = CURVA.mover(lim((frame - baja) / 16));
  const valor = Math.round(antes + (despues - antes) * k);
  const rojo = frame >= baja && frame < baja + 30;
  const tiembla = frame >= baja ? Math.sin((frame - baja) * 2.3) * 10 * Math.max(0, 1 - (frame - baja) / 16) : 0;
  const r = frame >= recibo ? entrada((frame - recibo) / FPS, 0.4, {sube: 70, blur: 6}) : null;
  const sello = frame >= recibo + 10 ? 1.5 - 0.5 * CURVA.entrada(lim((frame - recibo - 10) / 7)) : 0;
  const ancho = (v: number) => Math.max(14, Math.round((Math.min(v, total) / total) * 784));
  return (
    <>
      <div style={{position: 'absolute', left: 110, top: 440, width: 860, background: '#FFFFFF', border: `10px solid ${NEGRO}`, borderRadius: 40, boxShadow: `0 12px 0 ${NEGRO}`, padding: '26px 34px 30px', boxSizing: 'border-box', translate: `${tiembla}px 0`}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontFamily: FUENTE, fontWeight: 900, color: NEGRO}}>
          <span style={{fontSize: 84, lineHeight: 1, color: rojo ? ROJO : NEGRO, fontVariantNumeric: 'tabular-nums'}}>USD {valor.toLocaleString('es-AR')}</span>
          <span style={{fontSize: 46, lineHeight: 1, color: '#6b675e'}}>de 3.000</span>
        </div>
        <div style={{position: 'relative', marginTop: 20, height: 46, borderRadius: 23, border: `8px solid ${NEGRO}`, background: '#EDE7D8', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: ancho(antes), height: '100%', background: ROJO, opacity: 1 - lim((frame - baja - 14) / 10)}} />
          <div style={{position: 'absolute', left: 0, top: 0, width: ancho(valor), height: '100%', background: ORO}} />
        </div>
      </div>
      {frame >= baja ? (
        <div style={{position: 'absolute', left: 620, top: 330, fontFamily: FUENTE, fontWeight: 900, fontSize: 92, color: ROJO, WebkitTextStroke: `9px ${NEGRO}`, paintOrder: 'stroke fill', opacity: 1 - lim((frame - baja - 26) / 8), translate: `0 ${-40 * CURVA.entrada(lim((frame - baja) / 12))}px`}}>
          −{antes - despues}
        </div>
      ) : null}
      {r ? (
        <div style={{position: 'absolute', left: 230, top: 760, width: 620, ...r}}>
          <div style={{position: 'relative', background: CREMA, border: `10px solid ${NEGRO}`, borderRadius: 18, boxShadow: `0 12px 0 ${NEGRO}`, padding: '34px 40px 40px', rotate: '2deg', fontFamily: FUENTE, color: NEGRO}}>
            <div style={{fontSize: 34, fontWeight: 800, color: '#8E8C84', letterSpacing: '0.06em'}}>COMPROBANTE DE PAGO</div>
            <div style={{fontSize: 74, fontWeight: 900, lineHeight: 1.05, marginTop: 10, fontFamily: `${FUENTE}, ${emoji}`}}>🧾 Monotributo</div>
            <div style={{fontSize: 64, fontWeight: 900, color: ROJO, marginTop: 8}}>− USD {antes - despues}</div>
            {sello > 0 ? (
              <div style={{position: 'absolute', right: -26, bottom: -30, rotate: '-14deg', scale: String(sello), opacity: Math.min(1, (sello - 0.95) * 0 + 1), fontFamily: LETRAS.alta, fontSize: 92, color: ROJO, border: `9px solid ${ROJO}`, borderRadius: 18, padding: '0 22px', background: 'rgba(255,255,255,.85)'}}>PAGADO</div>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
};

// ---------- el video que explotó (el de los dos QR del 31/10): mañana se cuenta ----------
export const Explota: React.FC<{desde: number; sube: number; boom: number}> = ({desde, sube, boom}) => {
  const frame = useCurrentFrame();
  const W = 540;
  const H = 960;
  const b = frame >= boom ? lim((frame - boom) / 10) : 0;
  const tiembla = frame >= boom ? Math.sin((frame - boom) * 2.6) * 16 * Math.max(0, 1 - (frame - boom) / 14) : 0;
  // las vistas suben cada vez más rápido; en "explotó" los números se vuelven borrosos (se cuenta mañana)
  const k = lim((frame - sube) / Math.max(1, boom - sube));
  const vistas = Math.round(12 + 98000 * k ** 3.2);
  return (
    <div style={{position: 'absolute', left: 540 - W / 2, top: 380, width: W, height: H, translate: `${tiembla}px 0`}}>
      {b > 0
        ? Array.from({length: 16}, (_, i) => {
            const a = (i / 16) * Math.PI * 2;
            const l = 300 + 420 * CURVA.entrada(b);
            return <div key={i} style={{position: 'absolute', left: W / 2, top: H / 2, width: l, height: 22, background: i % 2 ? ORO : '#FFFFFF', border: `5px solid ${NEGRO}`, borderRadius: 11, transformOrigin: '0 50%', rotate: `${(a * 180) / Math.PI}deg`, translate: '120px -11px', opacity: 1 - lim((frame - boom - 14) / 10)}} />;
          })
        : null}
      <div style={{position: 'absolute', inset: 0, borderRadius: 58, background: '#000', border: `13px solid ${NEGRO}`, boxShadow: '0 0 0 7px #F2F0EA, 0 30px 80px rgba(0,0,0,.55)', boxSizing: 'border-box', overflow: 'hidden'}}>
        <Sequence from={desde} layout="none">
          <OffthreadVideo src={staticFile('reto5/v53.mp4')} muted style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
        </Sequence>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 220, background: 'linear-gradient(rgba(0,0,0,0), rgba(0,0,0,.75))'}} />
        <div style={{position: 'absolute', left: 26, bottom: 34, display: 'flex', alignItems: 'center', gap: 14, fontFamily: FUENTE, color: '#FFFFFF'}}>
          <div style={{fontSize: 46, fontFamily: emoji}}>👁</div>
          <div style={{fontSize: 64, fontWeight: 900, fontVariantNumeric: 'tabular-nums', filter: b > 0 ? `blur(${(b * 14).toFixed(1)}px)` : k > 0.6 ? `blur(${((k - 0.6) * 6).toFixed(1)}px)` : undefined}}>{vistas.toLocaleString('es-AR')}</div>
        </div>
        {b > 0 ? <div style={{position: 'absolute', inset: 0, background: `rgba(255,255,255,${(0.85 * (1 - b)).toFixed(3)})`}} /> : null}
        <div style={{position: 'absolute', left: (W - 26) / 2 - 44, top: 10, width: 88, height: 20, borderRadius: 10, background: '#000'}} />
      </div>
      {b > 0 ? <div style={{position: 'absolute', left: W / 2 - 150, top: -170, fontSize: 300, fontFamily: emoji, scale: String(0.6 + 0.4 * CURVA.entrada(b)), rotate: `${-12 + 12 * b}deg`}}>💥</div> : null}
    </div>
  );
};
