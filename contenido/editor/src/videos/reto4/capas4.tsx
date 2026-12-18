// Lo 2D nuevo del Día 4 (18/11/2026): el mapa de Argentina, el celular con la web de hoy, la computadora de Pedro (la
// tienda con las visitas en 0 y el Administrador de anuncios) y los dos anuncios que salen de ella. Con las reglas de movimiento del 17/11 (../../coloz/movimiento.ts): nada aparece de la nada,
// entra con CURVA.entrada, se mueve con CURVA.mover, se va más rápido de lo que entró y una sola cosa grande a la vez.
import React from 'react';
import {Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {CURVA, entrada, salida} from '../../coloz/movimiento';
import {FUENTE} from '../../coloz/marca';

const NEGRO = '#0E0E0C';
const ORO = '#DDA850';
const VERDE = '#4ADE80';
const FPS = 30;
const lim = (x: number) => Math.max(0, Math.min(1, x));

// entra en `desde`, se va en `hasta` (en cuadros): el estilo de la caja que lo envuelve
const aparece = (frame: number, desde: number, hasta: number, dur = 0.45, sube = 40) => {
  const e = entrada((frame - desde) / FPS, dur, {sube, blur: 7});
  const quedan = (hasta - frame) / FPS;
  if (quedan < 0.32) {
    const s = salida(quedan, 0.32, {baja: 20});
    return {opacity: (e.opacity as number) * (s.opacity as number), transform: `${e.transform} ${s.transform}`, filter: e.filter};
  }
  return e;
};

// ---------- el mapa ----------
// Argentina dibujada a mano, con el contorno negro de la serie (lat, lon). Sin datos de afuera: alcanza para reconocerla.
const CONTINENTE: [number, number][] = [
  [-22.1, -65.6], [-22.0, -64.3], [-22.4, -63.0], [-22.0, -62.8], [-23.5, -61.0], [-24.6, -59.4], [-25.3, -57.7], [-26.9, -58.3],
  [-27.3, -58.6], [-27.5, -56.3], [-27.3, -55.6], [-26.6, -54.7], [-25.6, -54.6], [-25.9, -53.8], [-26.3, -53.65], [-27.15, -53.8],
  [-27.9, -55.2], [-29.3, -56.7], [-30.2, -57.6], [-31.3, -58.0], [-32.5, -58.2], [-33.4, -58.4], [-34.0, -58.4], [-34.6, -58.37],
  [-35.0, -57.4], [-35.5, -57.2], [-36.3, -56.7], [-37.1, -56.9], [-38.0, -57.55], [-38.5, -58.6], [-38.9, -60.5], [-39.0, -61.8],
  [-38.8, -62.3], [-39.4, -62.0], [-40.2, -62.3], [-40.8, -62.9], [-41.1, -63.8], [-40.85, -65.1], [-41.8, -65.0], [-42.2, -64.4],
  [-42.55, -63.6], [-42.9, -64.3], [-43.3, -65.0], [-44.1, -65.2], [-45.0, -65.8], [-45.86, -67.5], [-46.5, -67.4], [-47.1, -66.0],
  [-47.75, -65.85], [-48.5, -67.0], [-49.3, -67.7], [-50.0, -68.4], [-50.4, -69.0], [-51.6, -69.1], [-52.35, -68.4], [-52.2, -69.6],
  [-52.0, -71.9], [-51.0, -72.4], [-50.0, -73.5], [-49.0, -73.3], [-48.0, -72.4], [-47.0, -71.9], [-46.0, -71.7], [-45.0, -71.4],
  [-44.0, -71.8], [-43.0, -71.7], [-42.0, -71.8], [-41.0, -71.9], [-40.0, -71.6], [-39.0, -71.3], [-38.0, -71.0], [-37.0, -71.1],
  [-36.0, -70.4], [-35.0, -70.2], [-34.0, -69.9], [-33.0, -70.0], [-32.0, -70.3], [-31.0, -70.0], [-30.0, -69.9], [-29.0, -69.7],
  [-28.0, -69.0], [-27.0, -68.6], [-26.0, -68.4], [-25.0, -68.4], [-24.0, -67.3], [-23.0, -67.1], [-22.5, -66.8],
];
const FUEGO: [number, number][] = [[-52.65, -68.6], [-52.6, -68.3], [-53.3, -68.1], [-53.9, -67.3], [-54.3, -66.6], [-54.65, -65.2], [-54.9, -65.5], [-54.85, -66.7], [-54.9, -68.6]];
const SOLEDAD: [number, number][] = [[-51.3, -58.9], [-51.4, -57.7], [-51.9, -57.9], [-52.2, -58.8], [-51.9, -59.3]];
const GRAN_MALVINA: [number, number][] = [[-51.3, -59.9], [-51.4, -59.4], [-52.0, -59.6], [-52.3, -60.4], [-51.8, -61.1]];

// la caja del mapa (px del video) y la proyección (equirectangular, con el coseno de la latitud del medio)
export const MAPA = {x: 540, y: 935, alto: 1180};
const LAT0 = -21.6;
const LAT1 = -55.3;
const LON0 = -74.2;
const LON1 = -53.3;
const K = MAPA.alto / (LAT0 - LAT1);
const COS = Math.cos((38 * Math.PI) / 180);
const ANCHO = (LON1 - LON0) * K * COS;
// de lat, lon a px adentro del svg
const xy = (la: number, lo: number): [number, number] => [(lo - LON0) * K * COS, (LAT0 - la) * K];
const camino = (ps: [number, number][]) => 'M' + ps.map(([la, lo]) => xy(la, lo).map((v) => v.toFixed(1)).join(',')).join('L') + 'Z';
const adentro = (la: number, lo: number, ps: [number, number][]) => {
  let si = false;
  for (let i = 0, j = ps.length - 1; i < ps.length; j = i++) {
    const [ai, oi] = ps[i];
    const [aj, oj] = ps[j];
    if (oi > lo !== oj > lo && la < ((aj - ai) * (lo - oi)) / (oj - oi) + ai) si = !si;
  }
  return si;
};
// de lat, lon a px del video (para pegarle cosas encima)
export const enMapa = (la: number, lo: number): [number, number] => {
  const [x, y] = xy(la, lo);
  return [MAPA.x - ANCHO / 2 + x, MAPA.y - MAPA.alto / 2 + y];
};

export const CASA_LL: [number, number] = [-34.49, -58.62]; // Don Torcuato
// los negocios del país: una grilla con ruido adentro del contorno, más apretada cerca de las ciudades
const CIUDADES: [number, number, number][] = [
  [-34.6, -58.4, 3.2], [-31.4, -64.2, 1.6], [-32.95, -60.65, 1.5], [-32.9, -68.85, 1.3], [-26.8, -65.2, 1.1], [-24.8, -65.4, 0.9],
  [-38.0, -57.55, 1.0], [-38.95, -68.06, 0.9], [-27.4, -55.9, 0.8], [-31.6, -60.7, 0.9], [-41.1, -71.3, 0.7], [-45.86, -67.5, 0.6],
  [-27.5, -58.9, 0.8], [-31.5, -68.5, 0.8], [-38.7, -62.3, 0.7], [-54.8, -68.3, 0.5], [-51.6, -69.2, 0.4], [-42.8, -65.0, 0.5],
];
let semilla = 7;
const azar = () => {
  semilla = (semilla * 16807) % 2147483647;
  return (semilla - 1) / 2147483646;
};
export const PUNTOS: {x: number; y: number; d: number; estrella: boolean}[] = (() => {
  const r: {x: number; y: number; d: number; estrella: boolean}[] = [];
  for (let la = LAT0 - 0.3; la > LAT1; la -= 0.42) {
    for (let lo = LON0; lo < LON1; lo += 0.42) {
      const a = la + (azar() - 0.5) * 0.36;
      const o = lo + (azar() - 0.5) * 0.36;
      if (!adentro(a, o, CONTINENTE) && !adentro(a, o, FUEGO)) continue;
      const cerca = Math.max(...CIUDADES.map(([ca, co, w]) => w * Math.exp(-((a - ca) ** 2 + (o - co) ** 2) / 3.2)));
      if (azar() > 0.16 + Math.min(0.84, cerca)) continue;
      const [x, y] = xy(a, o);
      const [bx, by] = xy(CASA_LL[0], CASA_LL[1]);
      r.push({x, y, d: Math.hypot(x - bx, y - by), estrella: false});
    }
  }
  r.sort((p, q) => p.d - q.d);
  // algunas reseñas: una de cada ~14, repartidas
  r.forEach((p, i) => (p.estrella = i % 14 === 5));
  return r;
})();

export const PROVINCIAS: [number, number][] = [
  [-31.42, -64.18], [-24.78, -65.41], [-32.89, -68.84], [-38.95, -68.06], [-26.82, -65.22], [-27.37, -55.9], [-41.13, -71.3],
  [-45.86, -67.48], [-54.8, -68.3], [-32.95, -60.65], [-38.0, -57.55], [-29.41, -66.86],
];
export const DESTINO: [number, number] = [-32.89, -68.84]; // Mendoza

type MapaProps = {
  desde: number;
  hasta: number;
  barrio: number; // el aro de "mi barrio"
  miles: number; // empiezan a prenderse los negocios
  resenas: number; // las estrellas
  pines?: number; // los pines de las provincias (0 = no)
  envio?: number; // sale la caja
  llega?: number; // llega la caja
  conPuntos?: boolean;
};
export const Mapa: React.FC<MapaProps> = ({desde, hasta, barrio, miles, resenas, pines = 0, envio = 0, llega = 0, conPuntos = true}) => {
  const frame = useCurrentFrame();
  if (frame < desde - 2 || frame >= hasta) return null;
  const [bx, by] = xy(CASA_LL[0], CASA_LL[1]);
  const t = (f: number) => (frame - f) / FPS;
  // el aro del barrio: chico, late
  const aro = lim(t(barrio) / 0.3);
  const late = 1 + Math.sin(frame * 0.35) * 0.08;
  // los negocios, del barrio para afuera, en 1,1 s
  const dMax = PUNTOS[PUNTOS.length - 1]?.d ?? 1;
  // la ruta de la caja: una curva de Buenos Aires al destino
  const [dx, dy] = xy(DESTINO[0], DESTINO[1]);
  const [ox, oy] = xy(-34.6, -58.4);
  const cx = (ox + dx) / 2 + 40;
  const cy = Math.min(oy, dy) - 160;
  const u = envio ? CURVA.mover(lim(t(envio) / Math.max(0.1, (llega - envio) / FPS))) : 0;
  const bez = (k: number): [number, number] => [(1 - k) ** 2 * ox + 2 * (1 - k) * k * cx + k ** 2 * dx, (1 - k) ** 2 * oy + 2 * (1 - k) * k * cy + k ** 2 * dy];
  const [kx, ky] = bez(u);
  return (
    <div style={{position: 'absolute', left: MAPA.x - ANCHO / 2 - 60, top: MAPA.y - MAPA.alto / 2 - 50, width: ANCHO + 120, height: MAPA.alto + 100, ...aparece(frame, desde, hasta, 0.5, 50)}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 40, background: '#F6F1E4', border: `9px solid ${NEGRO}`, boxShadow: `0 14px 0 ${NEGRO}, 0 40px 90px rgba(0,0,0,.5)`, rotate: '-1.5deg'}} />
      <svg width={ANCHO} height={MAPA.alto} style={{position: 'absolute', left: 60, top: 50, overflow: 'visible'}}>
        {[CONTINENTE, FUEGO, SOLEDAD, GRAN_MALVINA].map((ps, i) => (
          <path key={i} d={camino(ps)} fill="#E9DCC0" stroke={NEGRO} strokeWidth={7} strokeLinejoin="round" />
        ))}
        {/* los negocios del país */}
        {conPuntos
          ? PUNTOS.map((p, i) => {
              const k = lim((t(miles) - (p.d / dMax) * 1.1) / 0.2);
              if (k <= 0) return null;
              const est = p.estrella ? lim((t(resenas) - (i % 6) * 0.05) / 0.25) : 0;
              if (est > 0) {
                return (
                  <text key={i} x={p.x} y={p.y + 9} textAnchor="middle" fontSize={22 + 8 * CURVA.entrada(est)} fill="#F4B400" stroke={NEGRO} strokeWidth={3} paintOrder="stroke" style={{fontFamily: FUENTE}}>
                    ★
                  </text>
                );
              }
              return <circle key={i} cx={p.x} cy={p.y} r={5.2 * CURVA.entrada(k)} fill={i % 3 ? '#B07E25' : ORO} opacity={0.95} />;
            })
          : null}
        {/* la ruta y la caja */}
        {envio && frame >= envio
          ? Array.from({length: Math.floor(u * 26)}, (_, k) => {
              const [px, py] = bez(k / 26);
              return <circle key={k} cx={px} cy={py} r={6} fill={NEGRO} />;
            })
          : null}
        {/* mi barrio */}
        {frame >= barrio ? (
          <g transform={`translate(${bx},${by})`}>
            <circle r={34 * CURVA.entrada(aro) * late} fill="rgba(240,86,74,0.18)" stroke="#F0564A" strokeWidth={6} />
            <circle r={9} fill="#F0564A" stroke={NEGRO} strokeWidth={4} opacity={aro} />
          </g>
        ) : null}
        {/* los pines de las provincias */}
        {pines
          ? PROVINCIAS.map(([la, lo], i) => {
              const k = lim((t(pines) - i * 0.07) / 0.28);
              if (k <= 0) return null;
              const [px, py] = xy(la, lo);
              const e = CURVA.entrada(k);
              return (
                <g key={i} transform={`translate(${px},${py - (1 - e) * 40}) scale(${0.95 + 0.05 * e})`} opacity={e}>
                  <path d="M0,0 C-14,-20 -20,-30 -20,-42 A20,20 0 1 1 20,-42 C20,-30 14,-20 0,0Z" fill="#F0564A" stroke={NEGRO} strokeWidth={4} />
                  <circle cy={-42} r={7} fill="#FFFFFF" />
                </g>
              );
            })
          : null}
        {/* la caja que viaja */}
        {envio && frame >= envio ? (
          <text x={kx} y={ky + 20} textAnchor="middle" fontSize={64} style={{fontFamily: '"Segoe UI Emoji", sans-serif'}}>
            📦
          </text>
        ) : null}
        {llega && frame >= llega ? (
          <g transform={`translate(${dx},${dy - 70})`} opacity={CURVA.entrada(lim(t(llega) / 0.3))}>
            <circle r={44 * (0.95 + 0.05 * CURVA.entrada(lim(t(llega) / 0.3)))} fill={VERDE} stroke={NEGRO} strokeWidth={6} />
            <text y={17} textAnchor="middle" fontSize={50} fontWeight={900} fill={NEGRO} style={{fontFamily: FUENTE}}>
              ✓
            </text>
          </g>
        ) : null}
      </svg>
    </div>
  );
};

// ---------- el celular (la misma cáscara que la Muestra del Día 3) ----------
// sale: [x, y, escala] de dónde sale (la ranura de la compu); si no, aparece como todo
export const Celu: React.FC<{desde: number; hasta: number; x: number; y: number; w?: number; h?: number; giro?: number; sale?: [number, number, number]; children: React.ReactNode}> = ({desde, hasta, x, y, w = 480, h = 860, giro = 3, sale, children}) => {
  const frame = useCurrentFrame();
  if (frame < desde || frame >= hasta) return null;
  const u = sale ? CURVA.entrada(lim((frame - desde) / FPS / 0.5)) : 1;
  const estilo = (() => {
    if (!sale) return aparece(frame, desde, hasta, 0.45, 50);
    const quedan = (hasta - frame) / FPS;
    const so = quedan < 0.32 ? salida(quedan, 0.32, {baja: 20}) : null;
    const e = sale[2] + (1 - sale[2]) * u;
    return {opacity: Math.min(1, u * 4) * (so ? (so.opacity as number) : 1), transform: `translate(${(sale[0] - x) * (1 - u)}px, ${(sale[1] - y) * (1 - u)}px) scale(${e}) ${so ? so.transform : ''}`};
  })();
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, ...estilo}}>
      <div style={{position: 'absolute', inset: 0, rotate: `${giro * u}deg`, borderRadius: 54, background: '#000', border: `13px solid ${NEGRO}`, boxShadow: '0 0 0 7px #F2F0EA, 0 30px 80px rgba(0,0,0,.55)', boxSizing: 'border-box', overflow: 'hidden'}}>
        {children}
        <div style={{position: 'absolute', left: (w - 26) / 2 - 44, top: 10, width: 88, height: 20, borderRadius: 10, background: '#000'}} />
      </div>
    </div>
  );
};

// la tienda de hoy (captura-panel/tienda.mjs tira): arriba quieta, baja hasta la galería de clientes
const TIRA = {ancho: 780, alto: 6000, galeria: 2406 * 2 - 150};
export const WebHoy: React.FC<{w: number; baja: number; llega: number}> = ({w, baja, llega}) => {
  const frame = useCurrentFrame();
  const esc = (w - 26) / TIRA.ancho;
  const u = CURVA.mover(lim((frame - baja) / Math.max(1, llega - baja)));
  // un poco borroso mientras baja rápido
  const vel = Math.sin(Math.PI * lim((frame - baja) / Math.max(1, llega - baja)));
  return (
    <Img
      src={staticFile('reto4/web-tira.png')}
      style={{position: 'absolute', left: 0, top: -TIRA.galeria * esc * u, width: w - 26, height: TIRA.alto * esc, filter: vel > 0.2 ? `blur(${(vel * 2.2).toFixed(2)}px)` : undefined}}
    />
  );
};

// un anuncio de verdad, como se ve en el celu: la cuenta arriba con "Publicidad"
export const Anuncio: React.FC<{src: string; desde: number; resalta: number; w: number}> = ({src, desde, resalta, w}) => {
  const frame = useCurrentFrame();
  const r = CURVA.entrada(lim((frame - resalta) / FPS / 0.3));
  return (
    <>
      <Sequence from={desde} layout="none">
        <OffthreadVideo src={staticFile(src)} muted style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
      </Sequence>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 170, background: 'linear-gradient(rgba(0,0,0,.6), rgba(0,0,0,0))'}} />
      <div style={{position: 'absolute', left: 22, top: 50, display: 'flex', alignItems: 'center', gap: 12, fontFamily: FUENTE, color: '#FFFFFF'}}>
        <div style={{width: 46, height: 46, borderRadius: 23, background: NEGRO, border: `3px solid ${ORO}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 900, color: ORO}}>CZ</div>
        <div style={{lineHeight: 1.1}}>
          <div style={{fontSize: 24, fontWeight: 800}}>coloznfc</div>
          <div style={{fontSize: 20, fontWeight: 600, display: 'inline-block', padding: '2px 8px', marginLeft: -8, borderRadius: 8, background: `rgba(221,168,80,${0.95 * r})`, color: r > 0.5 ? NEGRO : '#FFFFFF'}}>Publicidad</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 74, background: '#1877F2', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', fontFamily: FUENTE, fontSize: 24, fontWeight: 800, color: '#FFFFFF', boxSizing: 'border-box', width: w - 26}}>
        <span>Comprar</span>
        <span>›</span>
      </div>
    </>
  );
};

// ---------- la computadora de Pedro (desde "pero la web sola no alcanza"; Pedro, 18/11: "debería mostrar la computadora con la web") ----------
// Sale del monitor de la casa y vuelve a entrar ahí. Arriba la barra del navegador con dos pestañas: la tienda (con las
// visitas en 0) y el Administrador de anuncios (la campaña nueva, el público, los dos videos y el botón para prenderla).
export const COMPU = {x: 540, top: 470, w: 1000, borde: 16};
export const SW = COMPU.w - COMPU.borde * 2;
const SH = Math.round((SW * 10) / 16);
const BARRA = 88;
const AZUL = '#1877F2';
const GRIS = '#65676B';
const TINTA = '#1C2B33';
const ROJO_C = '#D63A2F';
// de un punto de la pantalla (debajo de la barra) a px del video
export const enCompu = (x: number, y: number): [number, number] => [COMPU.x - COMPU.w / 2 + COMPU.borde + x, COMPU.top + COMPU.borde + BARRA + y];
const CENTRO: [number, number] = [COMPU.x, COMPU.top + COMPU.borde + SH / 2];
// la ventana de la campaña y sus partes (px de la pantalla)
const CARD = {x: 184, y: 22, w: 600, h: 474};
const FILA0 = 104;
const FILA = 46;
const RANURA = {w: 170, h: 302, y: 112};
const ranuraX = (k: number) => (CARD.w - 2 * RANURA.w - 30) / 2 + k * (RANURA.w + 30);
// dónde está cada ranura de video en el video (de ahí salen los celulares)
export const RANURAS: [number, number][] = [0, 1].map((k) => enCompu(CARD.x + ranuraX(k) + RANURA.w / 2, CARD.y + RANURA.y + RANURA.h / 2));
export const RANURA_ESC = RANURA.w / 420;
const OBJETIVOS = ['Reconocimiento', 'Tráfico', 'Interacción', 'Clientes potenciales', 'Promoción de la app', 'Ventas'];
const TOGGLE = {x: 22, w: 100, h: 54};

export type CompuT = {
  visitas: number; // aparece el cuadro de las visitas
  cero: number; // el 0 se pone rojo
  ads: number; // pestaña del Administrador de anuncios
  crear: number; // clic en "+ Crear"
  ventas: number; // clic en "Ventas"
  continuar: number;
  publico: number;
  gente: number; // la gente se va prendiendo hasta `ver`
  ver: number;
  anuncio: number; // el paso de los videos
  armar: number; // clic en la primera ranura
  video1: number;
  video2: number;
  campanas: number; // la lista con la campaña nueva, apagada
  prende: number;
  atenua: [number, number]; // mientras los celulares están adelante
};

const ventana = (frame: number, a: number, b: number, dur = 5) => lim((frame - a) / dur) * (1 - lim((frame - (b - dur)) / dur));
const clic = (frame: number, en: number) => (frame >= en - 2 && frame < en + 4 ? 0.86 : 1);

const Cursor: React.FC<{camino: {f: number; x: number; y: number}[]; clics: number[]; desde: number}> = ({camino, clics, desde}) => {
  const frame = useCurrentFrame();
  if (frame < desde) return null;
  // va de un punto al otro en los 12 cuadros antes de llegar
  let x = camino[0].x;
  let y = camino[0].y;
  for (let i = 1; i < camino.length; i++) {
    const b = camino[i];
    const a = camino[i - 1];
    const dur = Math.max(1, Math.min(12, b.f - a.f));
    if (frame >= b.f - dur) {
      const u = CURVA.mover(lim((frame - (b.f - dur)) / dur));
      x = a.x + (b.x - a.x) * u;
      y = a.y + (b.y - a.y) * u;
    }
  }
  const esc = Math.min(...clics.map((c) => clic(frame, c)));
  const anillo = clics.map((c) => (frame - c) / 10).find((v) => v >= 0 && v < 1);
  return (
    <>
      {anillo !== undefined ? <div style={{position: 'absolute', left: x - 34 * anillo, top: y - 34 * anillo, width: 68 * anillo, height: 68 * anillo, borderRadius: '50%', border: `4px solid ${AZUL}`, opacity: 1 - anillo, boxSizing: 'border-box'}} /> : null}
      <svg width={44} height={44} viewBox="0 0 36 36" style={{position: 'absolute', left: x - 3, top: y - 3, scale: String(esc), transformOrigin: '3px 3px', opacity: lim((frame - desde) / 5)}}>
        <path d="M3 3 L3 29 L10 22.5 L15 33 L19.5 31 L14.5 20.5 L24 20.5 Z" fill="#111" stroke="#FFF" strokeWidth={2.4} strokeLinejoin="round" />
      </svg>
    </>
  );
};

const Persona: React.FC<{prendida: number}> = ({prendida}) => {
  const color = prendida > 0.5 ? AZUL : '#BCC0C4';
  return (
    <svg width={52} height={60} viewBox="0 0 52 60" style={{scale: String(1 + 0.22 * Math.sin(Math.PI * prendida))}}>
      <circle cx={26} cy={17} r={12} fill={color} />
      <path d="M4 58 C4 40 14 33 26 33 C38 33 48 40 48 58 Z" fill={color} />
    </svg>
  );
};

const Pestana: React.FC<{x: number; activa: boolean; icono: React.ReactNode; children: React.ReactNode; aparece?: number}> = ({x, activa, icono, children, aparece = 1}) => (
  <div style={{position: 'absolute', left: x, top: 8, width: 330, height: 38, borderRadius: '10px 10px 0 0', background: activa ? '#FFFFFF' : 'transparent', display: 'flex', alignItems: 'center', gap: 10, padding: '0 14px', boxSizing: 'border-box', fontSize: 19, fontWeight: 600, color: activa ? TINTA : GRIS, opacity: aparece, transform: `translateY(${(1 - aparece) * 12}px)`}}>
    {icono}
    <span style={{whiteSpace: 'nowrap'}}>{children}</span>
  </div>
);

export const Compu: React.FC<{desde: number; hasta: number; origen: [number, number]; origenEsc: number; t: CompuT}> = ({desde, hasta, origen, origenEsc, t}) => {
  const frame = useCurrentFrame();
  if (frame < desde || frame >= hasta) return null;
  // el zoom (z alrededor de F, que queda en G; px del video): se acerca a lo que hay que leer
  const ID = {z: 1, F: [540, 800], G: [540, 800]};
  const Z = [
    {f: desde, ...ID},
    {f: t.cero + 3, z: 1.12, F: [850, 800], G: [790, 800]},
    {f: t.ads + 6, ...ID},
    {f: t.crear + 12, z: 1.3, F: [540, 833], G: [540, 850]},
    {f: t.anuncio + 4, ...ID},
    {f: t.campanas + 10, z: 1.2, F: [540, 794], G: [540, 820]},
  ];
  let zm = Z[0];
  for (let i = 1; i < Z.length; i++) {
    const a = Z[i - 1];
    const b = Z[i];
    const dur = Math.max(1, Math.min(12, b.f - a.f));
    if (frame >= b.f - dur) {
      const k = CURVA.mover(lim((frame - (b.f - dur)) / dur));
      const m = (x: number, y: number) => x + (y - x) * k;
      zm = {f: frame, z: m(a.z, b.z), F: [m(a.F[0], b.F[0]), m(a.F[1], b.F[1])], G: [m(a.G[0], b.G[0]), m(a.G[1], b.G[1])]};
    }
  }
  // sale del monitor de la casa (origen) y al final vuelve a entrar ahí (el origen, pasado a antes del zoom)
  const oL: [number, number] = [zm.F[0] + (origen[0] - zm.G[0]) / zm.z, zm.F[1] + (origen[1] - zm.G[1]) / zm.z];
  const uIn = CURVA.entrada(lim((frame - desde) / 15));
  const uOut = CURVA.salida(lim((frame - (hasta - 10)) / 10));
  const u = uIn * (1 - uOut);
  const esc = origenEsc / zm.z + (1 - origenEsc / zm.z) * u;
  const dx = (oL[0] - CENTRO[0]) * (1 - u);
  const dy = (oL[1] - CENTRO[1]) * (1 - u);
  const enAds = frame >= t.ads;
  const conCard = frame >= t.crear + 2 && frame < t.campanas + 6;
  const card = conCard ? ventana(frame, t.crear + 2, t.campanas + 6, 6) : 0;
  const paso = frame < t.publico ? 0 : frame < t.anuncio ? 1 : 2;
  const fundido = (en: number) => lim((frame - en) / 5);
  const elegido = frame >= t.ventas;
  const prendida = CURVA.mover(lim((frame - t.prende) / 7));
  const pulso = lim((frame - t.prende) / 15);
  const atenua = ventana(frame, t.atenua[0], t.atenua[1], 8);
  const baja = 80 * CURVA.mover(lim((frame - desde - 10) / Math.max(1, t.ads - desde - 10)));
  const cero = frame >= t.cero;
  const tiembla = cero ? Math.sin((frame - t.cero) * 2.3) * 9 * Math.max(0, 1 - (frame - t.cero) / 14) : 0;
  const golpe = cero ? 1 + 0.3 * Math.max(0, 1 - (frame - t.cero) / 7) : 1;
  const visitas = entrada((frame - t.visitas) / FPS, 0.35, {sube: 26, blur: 5});
  const camino = [
    {f: t.ads + 4, x: 560, y: 420},
    {f: t.crear, x: 886, y: 32},
    {f: t.ventas, x: CARD.x + 70, y: CARD.y + FILA0 + 5 * FILA + 23},
    {f: t.continuar, x: CARD.x + CARD.w - 100, y: CARD.y + CARD.h - 46},
    {f: t.publico + 14, x: 880, y: 470},
    {f: t.armar, x: CARD.x + ranuraX(0) + RANURA.w / 2, y: CARD.y + RANURA.y + RANURA.h / 2},
    {f: Math.max(t.armar + 14, t.campanas + 4), x: 520, y: 400},
    {f: t.prende - 2, x: TOGGLE.x + 22 + TOGGLE.w * 0.62, y: 168 + 25 + TOGGLE.h / 2 + 4},
  ];
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transformOrigin: '0 0', transform: `translate(${zm.G[0] - zm.z * zm.F[0]}px, ${zm.G[1] - zm.z * zm.F[1]}px) scale(${zm.z})`}}>
    <div
      style={{
        position: 'absolute',
        left: COMPU.x - COMPU.w / 2,
        top: COMPU.top,
        width: COMPU.w,
        height: SH + COMPU.borde * 2 + 120,
        transformOrigin: `${COMPU.w / 2}px ${COMPU.borde + SH / 2}px`,
        transform: `translate(${dx}px, ${dy}px) scale(${esc})`,
        opacity: lim(u * 3),
        filter: u < 0.98 ? `blur(${((1 - u) * 6).toFixed(2)}px)` : undefined,
        fontFamily: FUENTE,
      }}
    >
      {/* el pie */}
      <div style={{position: 'absolute', left: COMPU.w / 2 - 60, top: SH + COMPU.borde * 2 - 6, width: 120, height: 92, background: '#2A2A2E', border: `6px solid ${NEGRO}`, boxSizing: 'border-box'}} />
      <div style={{position: 'absolute', left: COMPU.w / 2 - 190, top: SH + COMPU.borde * 2 + 80, width: 380, height: 28, borderRadius: 14, background: '#2A2A2E', border: `6px solid ${NEGRO}`, boxShadow: '0 0 0 5px #F2F0EA', boxSizing: 'border-box'}} />
      {/* el monitor */}
      <div style={{position: 'absolute', left: 0, top: 0, width: COMPU.w, height: SH + COMPU.borde * 2, borderRadius: 26, background: NEGRO, boxShadow: '0 0 0 7px #F2F0EA, 0 30px 80px rgba(0,0,0,.55)'}}>
        <div style={{position: 'absolute', left: COMPU.borde, top: COMPU.borde, width: SW, height: SH, borderRadius: 10, overflow: 'hidden', background: '#FFFFFF'}}>
          {/* la barra del navegador */}
          <div style={{position: 'absolute', left: 0, top: 0, width: SW, height: 46, background: '#DFE3E8'}}>
            <Pestana x={10} activa={!enAds} icono={<div style={{width: 22, height: 22, borderRadius: 11, background: NEGRO, border: `2px solid ${ORO}`, color: ORO, fontSize: 9, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box'}}>CZ</div>}>
              Coloz NFC
            </Pestana>
            {enAds ? (
              <Pestana x={346} activa aparece={CURVA.entrada(lim((frame - t.ads) / 6))} icono={<div style={{width: 22, height: 22, borderRadius: 6, background: AZUL}} />}>
                Administrador de anuncios
              </Pestana>
            ) : null}
          </div>
          <div style={{position: 'absolute', left: 0, top: 46, width: SW, height: BARRA - 46, background: '#FFFFFF', borderBottom: '1px solid #DADCE0'}}>
            <div style={{position: 'absolute', left: 16, right: 16, top: 6, height: 30, borderRadius: 15, background: '#F1F3F4', fontSize: 18, color: '#3C4043', display: 'flex', alignItems: 'center', paddingLeft: 18}}>
              {enAds ? 'adsmanager.facebook.com' : 'coloznfc.com'}
            </div>
          </div>
          {/* lo de adentro */}
          <div style={{position: 'absolute', left: 0, top: BARRA, width: SW, height: SH - BARRA, overflow: 'hidden'}}>
            {/* la tienda, con las visitas en 0 */}
            {fundido(t.ads) < 1 ? (
              <div style={{position: 'absolute', inset: 0, opacity: 1 - fundido(t.ads)}}>
                <Img src={staticFile('reto4/web-compu.png')} style={{position: 'absolute', left: 0, top: -baja, width: SW, height: (SW * 1350) / 2160}} />
                {frame >= t.visitas ? (
                  <div style={{position: 'absolute', right: 34, top: 150, ...visitas}}>
                    <div style={{display: 'flex', alignItems: 'center', gap: 18, background: '#FFFFFF', border: `4px solid ${NEGRO}`, borderRadius: 22, padding: '16px 34px 16px 22px', boxShadow: '0 12px 34px rgba(0,0,0,.3)', translate: `${tiembla}px 0`}}>
                      <div style={{fontSize: 54, lineHeight: 1, fontFamily: '"Segoe UI Emoji", sans-serif'}}>👤</div>
                      <div>
                        <div style={{fontSize: 26, fontWeight: 700, color: GRIS}}>Visitas hoy</div>
                        <div style={{fontSize: 96, fontWeight: 900, lineHeight: 1, color: cero ? ROJO_C : NEGRO, scale: String(golpe), transformOrigin: 'left center'}}>0</div>
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
            ) : null}
            {/* el Administrador de anuncios */}
            {enAds ? (
              <div style={{position: 'absolute', inset: 0, background: '#F0F2F5', opacity: fundido(t.ads)}}>
                <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 64, background: '#FFFFFF', borderBottom: '1px solid #DADDE1'}}>
                  <div style={{position: 'absolute', left: 22, top: 17, fontSize: 25, fontWeight: 800, color: TINTA}}>Administrador de anuncios</div>
                  <div style={{position: 'absolute', right: 22, top: 12, width: 120, height: 40, borderRadius: 8, background: '#36A420', color: '#FFFFFF', fontSize: 21, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', scale: String(clic(frame, t.crear))}}>+ Crear</div>
                </div>
                <div style={{position: 'absolute', left: 22, top: 84, fontSize: 22, fontWeight: 800, color: TINTA}}>Campañas</div>
                <div style={{position: 'absolute', left: 22, right: 22, top: 124, height: 44, background: '#F5F6F7', border: '1px solid #DADDE1', borderBottom: 'none', fontSize: 18, fontWeight: 700, color: GRIS}}>
                  <span style={{position: 'absolute', left: 14, top: 11}}>Activada</span>
                  <span style={{position: 'absolute', left: 148, top: 11}}>Campaña</span>
                  <span style={{position: 'absolute', left: 520, top: 11}}>Entrega</span>
                </div>
                {frame < t.campanas ? (
                  <div style={{position: 'absolute', left: 22, right: 22, top: 168, height: 104, background: '#FFFFFF', border: '1px solid #DADDE1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, color: GRIS}}>Todavía no creaste ninguna campaña</div>
                ) : (
                  <div style={{position: 'absolute', left: 22, right: 22, top: 168, height: 104, background: '#FFFFFF', border: '1px solid #DADDE1', ...entrada((frame - t.campanas) / FPS, 0.3, {sube: 14, blur: 4})}}>
                    {frame >= t.prende ? <div style={{position: 'absolute', left: TOGGLE.x - 40 * pulso, top: 25 - 40 * pulso, width: TOGGLE.w + 80 * pulso, height: TOGGLE.h + 80 * pulso, borderRadius: 70, border: `6px solid ${AZUL}`, opacity: 1 - pulso, boxSizing: 'border-box'}} /> : null}
                    <div style={{position: 'absolute', left: TOGGLE.x, top: 25, width: TOGGLE.w, height: TOGGLE.h, borderRadius: TOGGLE.h / 2, background: prendida > 0.5 ? AZUL : '#BCC0C4', scale: String(clic(frame, t.prende))}}>
                      <div style={{position: 'absolute', top: 5, left: 5 + prendida * (TOGGLE.w - TOGGLE.h), width: TOGGLE.h - 10, height: TOGGLE.h - 10, borderRadius: '50%', background: '#FFFFFF', boxShadow: '0 2px 6px rgba(0,0,0,.3)'}} />
                    </div>
                    <div style={{position: 'absolute', left: 148, top: 16, fontSize: 32, fontWeight: 800, color: TINTA}}>Lanzamiento</div>
                    <div style={{position: 'absolute', left: 148, top: 60, fontSize: 20, fontWeight: 600, color: GRIS}}>Ventas</div>
                    <div style={{position: 'absolute', left: 520, top: 34, display: 'flex', alignItems: 'center', gap: 10, fontSize: 24, fontWeight: 700, color: prendida > 0.5 ? '#31A24C' : GRIS}}>
                      <div style={{width: 14, height: 14, borderRadius: 7, background: prendida > 0.5 ? '#31A24C' : '#BCC0C4'}} />
                      {prendida > 0.5 ? 'Activa' : 'Desactivada'}
                    </div>
                  </div>
                )}
                {/* la ventana de la campaña nueva */}
                {conCard ? <div style={{position: 'absolute', inset: 0, background: `rgba(0,0,0,${(0.35 * card).toFixed(3)})`}} /> : null}
                {conCard ? (
                  <div style={{position: 'absolute', left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h, borderRadius: 16, background: '#FFFFFF', boxShadow: '0 16px 50px rgba(0,0,0,.35)', opacity: card, transform: `translateY(${(1 - card) * 18}px) scale(${0.96 + 0.04 * card})`}}>
                    {paso === 0 ? (
                      <>
                        <div style={{position: 'absolute', left: 28, top: 24, fontSize: 31, fontWeight: 800, color: TINTA}}>Nueva campaña</div>
                        <div style={{position: 'absolute', left: 28, top: 66, fontSize: 22, color: GRIS}}>Elegí un objetivo</div>
                        {OBJETIVOS.map((o, i) => {
                          const si = elegido && i === 5;
                          return (
                            <div key={o} style={{position: 'absolute', left: 16, right: 16, top: FILA0 + i * FILA, height: FILA - 4, borderRadius: 10, background: si ? '#E7F0FD' : 'transparent', display: 'flex', alignItems: 'center', gap: 16, paddingLeft: 14}}>
                              <div style={{width: 24, height: 24, borderRadius: 12, border: `2px solid ${si ? AZUL : '#8A8D91'}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', background: si ? AZUL : '#FFFFFF'}}>
                                {si ? <div style={{width: 9, height: 9, borderRadius: 5, background: '#FFFFFF'}} /> : null}
                              </div>
                              <span style={{fontSize: 24, fontWeight: si ? 800 : 600, color: TINTA}}>{o}</span>
                            </div>
                          );
                        })}
                        <div style={{position: 'absolute', right: 24, bottom: 22, width: 170, height: 50, borderRadius: 10, background: AZUL, color: '#FFFFFF', fontSize: 22, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', scale: String(clic(frame, t.continuar))}}>Continuar</div>
                      </>
                    ) : paso === 1 ? (
                      <div style={{position: 'absolute', inset: 0, opacity: fundido(t.publico)}}>
                        <div style={{position: 'absolute', left: 28, top: 24, fontSize: 31, fontWeight: 800, color: TINTA}}>Público</div>
                        {[
                          ['📍 Ubicación', 'Argentina'],
                          ['Edad', '35 a 65+'],
                        ].map(([a, b], i) => (
                          <div key={a} style={{position: 'absolute', left: 28, top: 84 + i * 62, display: 'flex', alignItems: 'center', gap: 16}}>
                            <span style={{fontSize: 22, color: GRIS, width: 160, fontFamily: `${FUENTE}, "Segoe UI Emoji"`}}>{a}</span>
                            <span style={{fontSize: 24, fontWeight: 800, color: '#0A58CA', background: '#E7F0FD', borderRadius: 22, padding: '6px 18px'}}>{b}</span>
                          </div>
                        ))}
                        <div style={{position: 'absolute', left: 28, right: 28, top: 236, display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', rowGap: 14, justifyItems: 'center'}}>
                          {Array.from({length: 16}, (_, i) => (
                            <Persona key={i} prendida={lim((frame - (t.gente + ((t.ver - t.gente) * ((i * 7) % 16)) / 16)) / 6)} />
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div style={{position: 'absolute', inset: 0, opacity: fundido(t.anuncio)}}>
                        <div style={{position: 'absolute', left: 28, top: 24, fontSize: 31, fontWeight: 800, color: TINTA}}>Anuncio</div>
                        <div style={{position: 'absolute', left: 28, top: 66, fontSize: 22, color: GRIS}}>Videos</div>
                        {[t.video1, t.video2].map((v, k) => (
                          <div key={k} style={{position: 'absolute', left: ranuraX(k), top: RANURA.y, width: RANURA.w, height: RANURA.h, borderRadius: 14, overflow: 'hidden', border: frame >= v ? `3px solid ${AZUL}` : '3px dashed #BCC0C4', background: '#F7F8FA', boxSizing: 'border-box', scale: k === 0 ? String(clic(frame, t.armar)) : undefined}}>
                            {frame >= v ? (
                              <Sequence from={v} layout="none">
                                <OffthreadVideo src={staticFile(k ? 'reto4/addr.mp4' : 'reto4/ad67.mp4')} muted style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
                              </Sequence>
                            ) : (
                              <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 70, fontWeight: 300, color: '#8A8D91'}}>+</div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ) : null}
              </div>
            ) : null}
            <Cursor camino={camino} clics={[t.crear, t.ventas, t.continuar, t.armar, t.prende]} desde={t.ads + 4} />
          </div>
        </div>
        {/* mientras los celulares están adelante, la compu queda atrás */}
        {atenua > 0 ? <div style={{position: 'absolute', inset: -8, borderRadius: 30, background: `rgba(6,5,10,${(0.55 * atenua).toFixed(3)})`}} /> : null}
      </div>
    </div>
    </div>
  );
};

// las tarjetas de 0 a 1 en cuadros (lo usa el índice para los tiempos)
export const lim01 = lim;
