// #53 · "Hay dos tipos de QR" (24/10/2026). Idea de Pedro: el QR clásico contra el dinámico, y que sus carteles son
// dinámicos. Pedro: "todo editado por vos, animaciones, motion graphics, efectos" y "no reuses nada, es un video
// completamente nuevo, quiero ver tu imaginación". Todas las piezas de acá son de este video.
// La idea: un solo mundo hecho con los cuadraditos (módulos) de un QR, y la cámara que viaja de uno al otro sin cortes.
//   1. Los dos QR caen con el título.
//   2. El clásico: se escribe el link, las letras se meten adentro y el QR se arma; un candado lo cierra (para siempre).
//      Cambia el link: el QR se pone rojo, se rompe en pedazos y una impresora saca uno nuevo.
//   3. Latigazo al dinámico: se da vuelta (al revés), se imprime vacío de link, y recién después se enchufa a un
//      selector que salta entre destinos (Google Maps, Instagram, WhatsApp, una web) cuantas veces quieras.
//   4. "Miren esto": el QR animado viaja y cae justo sobre el QR del render de su placa (empalme sin corte).
//   5. La toma del cambio de link (Pedro, grabada el 28/10): escanea el QR → Kansas, cambia el link en el panel a
//      Lucciano's, escanea → Lucciano's, apoya el celu → Lucciano's. Muda: la cuentan sus notas 8 a 11 y
//      crudo-53-toma.mjs le ajusta la cámara rápida a cada palabra, sin cortes. Arriba, el recorrido
//      QR → sistema → destino, que pasa de Kansas a Lucciano's y suma el chip.
//   6. "Un sistema que armé yo": el selector crece y se vuelve el CZ, con circuitos.
//   7. "Cuántas veces alguien lo usó": placas alrededor, cada uso viaja al centro y suma (EJEMPLO).
//   7b. "Mostrarle al cliente con números… más reseñas… más clientes" (sumado el 30/10): el mensaje al cliente con los
//      usos, la tilde dorada, las reseñas que suben y los clientes que entran (EJEMPLO).
//   8. "Comentá QR": la palabra QR se arma con los módulos.
// Voz: las 16 notas que grabó de una el 30/10 (crudo-53-voz.mjs → node voz.mjs 53 ../material/53/v2/voz-armada.wav →
// node crudo-53-toma.mjs). Los tiempos salen de las palabras (`dice`) y, en la toma, de lo que pasa en ella
// (`enToma`, con el segundo de la grabación original).
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import subs from '../../../public/subs/53.json';
import TOMA from './toma.json';
import {Estrella, FPS, frena, mezcla, pulso, rampa, resorte, suave} from '../../coloz/escena';
import {GuiaTikTok} from '../../coloz/GuiaTikTok';
import {lector} from '../../coloz/guion';
import {COLOR, FUENTE, cargarFuente} from '../../coloz/marca';
import {Sonidos} from '../../coloz/Sonidos';
import {Subtitulos, type Palabra} from '../../coloz/Subtitulos';
import type {Sonido} from '../../coloz/tipos';

cargarFuente();

const PALABRAS = subs as Palabra[];
const {dice, termina} = lector(PALABRAS, '53');

const T = {
  dos: dice('dos'),
  qr1: dice('qr', 1),
  el: dice('el', 1) - 0.06, // "El clásico…": la cámara va al de la izquierda
  clasico: dice('clásico'),
  generas: dice('generás'),
  link1: dice('link', 1),
  siempre: dice('siempre'),
  cambias: dice('cambiás'),
  link2: dice('link', 2),
  tenes: dice('tenés'),
  imprimirlo: dice('imprimirlo'),
  din: dice('y', 2) - 0.06, // "Y el QR dinámico…": latigazo al de la derecha
  dinamico: dice('dinámico', 1),
  reves: dice('revés'),
  imprimis: dice('imprimís'),
  link3: dice('link', 3),
  despues: dice('después'),
  podes: dice('podés', 1),
  quieras: dice('quieras'),
  miren: dice('miren') - 0.05, // el empalme con el render
  dinamico2: dice('dinámico', 2),
  toma: TOMA.en, // "Lo escaneo…": arranca la toma de Pedro
  kansas: dice('kansas'),
  lucciano: dice("lucciano's", 1), // "le cambio el link a Lucciano's"
  panel: termina('panel'), // "desde mi panel": guarda
  nfc: dice('chip'), // "el chip también cambió"
  todo: dice('todo') - 0.06, // "Todo esto es gracias a un sistema que armé yo"
  sistema: dice('sistema'),
  yo: dice('yo'),
  ademas: dice('además') - 0.06,
  ver: dice('ver'),
  uso: dice('usaron'), // "cuántas veces lo usaron" (regrabado el 30/10)
  esto2: dice('esto', 3) - 0.06, // "Esto es extremadamente útil…" (la 1 es "Miren esto" y la 2 "Todo esto")
  mostrarle: dice('mostrarle'),
  numeros: dice('números'),
  funcionan: dice('funcionan'),
  resenas: dice('reseñas'),
  consecuente: dice('consecuentemente'),
  clientes: dice('clientes'),
  si: dice('si', 3) - 0.06, // "Si querés usarlo para tus propios carteles…"
  comenta: dice('comentá'),
  qrFin: dice('qr', 4),
  cuento: dice('cuento'),
  fin: termina('cómo'),
};
export const DURACION_53 = Math.round((T.fin + 1.6) * FPS) / FPS;
// El segundo del video en que pasa algo de la toma, dicho con el segundo de la grabación original ("Video qrs.MOV").
const enToma = (s: number) => {
  const r = TOMA.tramos.find((x) => s >= x.desde && s <= x.hasta) ?? TOMA.tramos[TOMA.tramos.length - 1];
  return T.toma + r.sale + ((Math.min(s, r.hasta) - r.desde) / (r.hasta - r.desde)) * r.dura;
};
// Lo que pasa en la toma (segundos de la grabación, mirados cuadro a cuadro).
const EN = {
  qr1: enToma(17.4), // toca el link que le muestra la cámara
  kansas: enToma(20.4), // aparece la reseña de Kansas
  monitor: enToma(21.6), // la cámara va al monitor
  edita: enToma(27.6), // borra el link del cartel
  vuelve: enToma(38.7), // la cámara vuelve a la placa
  qr2: enToma(44.2), // toca el link
  lucciano1: enToma(46.7), // aparece Lucciano's (QR)
  toque: enToma(49.6), // apoya el celu en el chip
  lucciano2: enToma(53.5), // aparece Lucciano's (NFC)
  fin: T.toma + TOMA.dura,
};

// ---------------------------------------------------------------------------------------------------------------
// Los QR: una grilla de 25 × 25 con los tres "ojos", la marca chica y el resto al azar (siempre el mismo, con
// semilla). No llevan a ningún lado: son dibujos.
const azar = (semilla: number) => {
  let a = semilla >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let x = Math.imul(a ^ (a >>> 15), 1 | a);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
};
const N = 25;
type Modulo = {c: number; r: number; fijo: boolean; a: number; b: number; d: number};
const armarQR = (semilla: number): Modulo[] => {
  const rnd = azar(semilla);
  const m: boolean[][] = Array.from({length: N}, () => Array(N).fill(false));
  const fijo: boolean[][] = Array.from({length: N}, () => Array(N).fill(false));
  const ojo = (c0: number, r0: number) => {
    for (let r = -1; r <= 7; r++)
      for (let c = -1; c <= 7; c++) {
        const cc = c0 + c;
        const rr = r0 + r;
        if (cc < 0 || rr < 0 || cc >= N || rr >= N) continue;
        fijo[rr][cc] = true;
        const dentro = r >= 0 && r <= 6 && c >= 0 && c <= 6;
        m[rr][cc] = dentro && (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
      }
  };
  ojo(0, 0);
  ojo(N - 7, 0);
  ojo(0, N - 7);
  for (let r = -2; r <= 2; r++)
    for (let c = -2; c <= 2; c++) {
      fijo[18 + r][18 + c] = true;
      m[18 + r][18 + c] = Math.max(Math.abs(r), Math.abs(c)) !== 1;
    }
  for (let k = 8; k < N - 8; k++) {
    if (!fijo[6][k]) [fijo[6][k], m[6][k]] = [true, k % 2 === 0];
    if (!fijo[k][6]) [fijo[k][6], m[k][6]] = [true, k % 2 === 0];
  }
  const lista: Modulo[] = [];
  for (let r = 0; r < N; r++)
    for (let c = 0; c < N; c++) {
      if (!fijo[r][c]) m[r][c] = rnd() < 0.48;
      if (m[r][c]) lista.push({c, r, fijo: fijo[r][c], a: rnd(), b: rnd(), d: rnd()});
    }
  return lista;
};
const QR_A = armarQR(53); // el clásico
const QR_B = armarQR(1953); // el clásico reimpreso
const QR_D = armarQR(2026); // el dinámico

const mezclaColor = (a: string, b: string, p: number) => {
  const h = (s: string) => [1, 3, 5].map((k) => parseInt(s.slice(k, k + 2), 16));
  const [x, y] = [h(a), h(b)];
  return `rgb(${x.map((v, k) => Math.round(v + (y[k] - v) * p)).join(',')})`;
};

// Un QR impreso. `aparece` da de 0 a 1 por módulo (cómo se arma); `rompe`, los segundos desde que estalla.
const QR: React.FC<{
  mods: Modulo[];
  x: number;
  y: number;
  tam: number;
  estilo: 'clasico' | 'dinamico';
  aparece?: (m: Modulo) => number;
  rompe?: number;
  rojo?: number;
  giroY?: number;
  opacidad?: number;
  brillo?: number;
}> = ({mods, x, y, tam, estilo, aparece, rompe, rojo = 0, giroY = 0, opacidad = 1, brillo = 0}) => {
  const U = N + 4; // con el margen blanco
  const fondo = estilo === 'clasico' ? '#FFFFFF' : '#0B0B0A';
  const tinta = mezclaColor(estilo === 'clasico' ? '#111111' : '#F2F0EA', '#FF2A1F', rojo);
  const d = rompe ?? -1;
  const fondoFuera = d >= 0 ? rampa(d, 0, 0.12) : 0;
  return (
    <div style={{position: 'absolute', left: x - tam / 2, top: y - tam / 2, width: tam, height: tam, perspective: 1600, opacity: opacidad}}>
      <div style={{position: 'absolute', inset: 0, transform: `rotateY(${giroY}deg)`, transformStyle: 'preserve-3d'}}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: tam * 0.07,
            background: rojo > 0 && estilo === 'clasico' ? mezclaColor('#FFFFFF', '#FFE3E0', rojo) : fondo,
            border: estilo === 'dinamico' ? `${Math.max(3, tam * 0.012)}px solid ${COLOR.dorado}` : 'none',
            boxShadow:
              estilo === 'dinamico'
                ? `0 0 ${30 + 60 * brillo}px rgba(221,168,80,${0.35 + 0.5 * brillo}), 0 30px 70px rgba(0,0,0,0.6)`
                : `0 30px 70px rgba(0,0,0,0.55)${rojo > 0 ? `, 0 0 ${60 * rojo}px rgba(255,42,31,${0.8 * rojo})` : ''}`,
            opacity: 1 - fondoFuera,
            transform: `scale(${1 + 0.15 * fondoFuera})`,
          }}
        />
        <svg width={tam} height={tam} viewBox={`0 0 ${U} ${U}`} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {mods.map((m, k) => {
            let p = aparece ? aparece(m) : 1;
            if (p <= 0.001) return null;
            p = Math.min(1, p);
            const cx = m.c + 2.5;
            const cy = m.r + 2.5;
            let dx = 0;
            let dy = 0;
            let giro = 0;
            let o = 1;
            if (d >= 0) {
              const vx = (m.c - 12) * 1.6 + (m.a - 0.5) * 30;
              const vy = (m.r - 12) * 1.1 - 18 - m.b * 22;
              dx = vx * d;
              dy = vy * d + 0.5 * 95 * d * d;
              giro = (m.d - 0.5) * 900 * d;
              o = 1 - rampa(d, 0.5, 1.1);
            }
            const s = 0.4 + 0.62 * p;
            return (
              <rect
                key={k}
                x={cx - s / 2}
                y={cy - s / 2}
                width={s}
                height={s}
                rx={0.08}
                fill={tinta}
                opacity={o * Math.min(1, p * 1.6)}
                transform={d >= 0 ? `translate(${dx} ${dy}) rotate(${giro} ${cx} ${cy})` : undefined}
              />
            );
          })}
        </svg>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// El fondo de todo el video: negro, una luz dorada y cuadraditos de QR que suben despacio, a distintas distancias.
const POLVO = (() => {
  const rnd = azar(7);
  return Array.from({length: 38}, () => ({x: rnd() * 1080, y: rnd() * 2100, tam: 10 + rnd() * 46, vel: 14 + rnd() * 50, o: 0.03 + rnd() * 0.08, oro: rnd() < 0.3, g: rnd() * 40 - 20}));
})();
const Lienzo: React.FC<{t: number; luz: [number, number]; fuerza?: number}> = ({t, luz, fuerza = 1}) => (
  <AbsoluteFill style={{background: '#0A0A09'}}>
    <AbsoluteFill style={{background: `radial-gradient(60% 38% at ${luz[0]}px ${luz[1]}px, rgba(221,168,80,${0.26 * fuerza}), rgba(221,168,80,0) 72%)`}} />
    {POLVO.map((p, k) => {
      const y = ((p.y - t * p.vel) % 2100 + 2100) % 2100 - 90;
      return <div key={k} style={{position: 'absolute', left: p.x, top: y, width: p.tam, height: p.tam, borderRadius: p.tam * 0.12, background: p.oro ? COLOR.dorado : '#FFFFFF', opacity: p.o, transform: `rotate(${p.g + t * 6}deg)`}} />;
    })}
    <AbsoluteFill style={{background: 'radial-gradient(120% 85% at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.7) 100%)'}} />
  </AbsoluteFill>
);

const LETRA: React.CSSProperties = {fontFamily: FUENTE, fontWeight: 900, whiteSpace: 'nowrap', letterSpacing: '-0.02em', lineHeight: 1};
const contorno = (px: number): React.CSSProperties => ({WebkitTextStroke: `${px}px ${COLOR.negro}`, paintOrder: 'stroke fill'});

// Un rótulo que cae de golpe: grande, se asienta y deja una barra dorada abajo que crece.
const Nombre: React.FC<{t: number; en: number; texto: string; y: number; x?: number; tam: number; color?: string; barra?: boolean; sale?: number}> = ({t, en, texto, y, x = 470, tam, color = '#FFFFFF', barra = true, sale = 999}) => {
  if (t < en) return null;
  const p = resorte(t, en, 11, 260);
  const fuera = rampa(t, sale, sale + 0.2);
  const linea = rampa(t, en + 0.12, en + 0.45, frena);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, ${-60 * fuera}px) scale(${1.5 - 0.5 * Math.min(1.06, p)})`, opacity: Math.min(1, p * 2.5) * (1 - fuera), display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{...LETRA, ...contorno(12), fontSize: tam, color, letterSpacing: '0.04em', textShadow: '0 12px 40px rgba(0,0,0,0.7)'}}>{texto}</div>
      {barra ? <div style={{marginTop: 10, height: 10, width: `${86 * linea}%`, borderRadius: 5, background: COLOR.dorado, boxShadow: '0 0 24px rgba(221,168,80,0.8)'}} /> : null}
    </div>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// 1. El título y los dos QR que caen.
const Arranque: React.FC<{t: number}> = ({t}) => {
  const fuera = rampa(t, T.el - 0.02, T.el + 0.22);
  const renglones: {texto: React.ReactNode; tam: number; en: number; y: number}[] = [
    {texto: '¿SABÍAN QUE HAY', tam: 76, en: 0, y: 330},
    {
      texto: (
        <>
          <span style={{color: COLOR.dorado, fontSize: 250, verticalAlign: '-0.06em'}}>2</span> TIPOS
        </>
      ),
      tam: 150,
      en: T.dos - 0.08,
      y: 420,
    },
    {texto: 'DE QR?', tam: 150, en: T.qr1 - 0.1, y: 690},
  ];
  return (
    <AbsoluteFill style={{opacity: 1 - fuera, transform: `translateY(${-80 * fuera}px)`}}>
      {renglones.map((r, k) => {
        const p = r.en <= 0 ? rampa(t, 0, 0.22, frena) : resorte(t, r.en, 11, 240);
        if (p <= 0) return null;
        return (
          <div key={k} style={{position: 'absolute', left: 470, top: r.y, ...LETRA, ...contorno(14), fontSize: r.tam, color: '#FFFFFF', opacity: Math.min(1, p * 2.2), transform: `translateX(-50%) scale(${1.35 - 0.35 * Math.min(1.05, p)})`, filter: `blur(${(1 - Math.min(1, p)) * 10}px)`}}>
            {r.texto}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// 2. El clásico.
const LINK_VIEJO = 'milocal.com/carta';
const LINK_NUEVO = 'milocal.com/promo';
// Lo que avanza cada letra en Inter Tight 600 a 42 px (en em), para que el link se vea escrito normal y cada letra
// sepa desde dónde sale volando.
const AVANCE: Record<string, number> = {m: 0.86, i: 0.25, l: 0.25, o: 0.6, c: 0.54, a: 0.56, '.': 0.27, '/': 0.36, r: 0.38, t: 0.37, p: 0.6};
const posLetras = (texto: string) => {
  const xs: number[] = [];
  let x = 0;
  for (const ch of texto) {
    xs.push(x);
    x += (AVANCE[ch] ?? 0.56) * 42;
  }
  xs.push(x);
  return xs;
};

// La barra del link: se escribe letra por letra, con el cursor.
const Barra: React.FC<{t: number; texto: string; letras: number; y: number; x?: number; opacidad?: number; cursor?: boolean; vuelan?: number; rojo?: number}> = ({t, texto, letras, y, x = 470, opacidad = 1, cursor = true, vuelan, rojo = 0}) => {
  const ancho = 640;
  const izq = x - ancho / 2;
  const txt0 = izq + 104; // donde arranca el texto
  const xs = posLetras(texto);
  return (
    <>
      <div style={{position: 'absolute', left: izq, top: y - 48, width: ancho, height: 96, borderRadius: 48, background: '#1B1A17', border: `2px solid ${rojo > 0 ? mezclaColor('#3A3833', '#FF2A1F', rojo) : '#3A3833'}`, boxShadow: '0 20px 50px rgba(0,0,0,0.55)', opacity: opacidad}}>
        <svg width={52} height={52} viewBox="0 0 24 24" style={{position: 'absolute', left: 30, top: 22}}>
          <path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1" stroke={COLOR.dorado} strokeWidth={2.4} fill="none" strokeLinecap="round" />
        </svg>
      </div>
      {texto
        .slice(0, letras)
        .split('')
        .map((ch, k) => {
          let lx = txt0 + xs[k];
          let ly = y - 26;
          let s = 1;
          let o = opacidad;
          let color = '#F2F0EA';
          if (vuelan !== undefined && t >= vuelan) {
            // las letras se van volando adentro del QR, de a una
            const q = rampa(t, vuelan + k * 0.014, vuelan + 0.34 + k * 0.014, suave);
            const destX = 470 + ((k * 37) % 9 - 4) * 26;
            const destY = 1080 + ((k * 53) % 7 - 3) * 30;
            lx = mezcla(lx, destX, q);
            ly = mezcla(ly, destY, q) - Math.sin(Math.PI * q) * 160;
            s = 1 - 0.6 * q;
            o = (1 - rampa(q, 0.8, 1)) * 1;
            color = mezclaColor('#F2F0EA', '#DDA850', q);
          }
          return (
            <span key={k} style={{position: 'absolute', left: lx, top: ly, fontFamily: FUENTE, fontWeight: 600, fontSize: 42, lineHeight: '52px', color, opacity: o, transform: `scale(${s})`, textShadow: vuelan !== undefined && t >= vuelan ? '0 0 16px rgba(221,168,80,0.9)' : 'none'}}>
              {ch}
            </span>
          );
        })}
      {cursor && opacidad > 0.5 && Math.floor(t * 2.6) % 2 === 0 ? <div style={{position: 'absolute', left: txt0 + xs[Math.min(letras, xs.length - 1)] + 3, top: y - 24, width: 4, height: 48, background: COLOR.dorado}} /> : null}
    </>
  );
};

// El candado dorado (se cierra en "para siempre"; en rojo cuando el link ya no es el del QR).
const Candado: React.FC<{x: number; y: number; tam: number; cierre: number; rojo?: number; opacidad?: number; giro?: number}> = ({x, y, tam, cierre, rojo = 0, opacidad = 1, giro = 0}) => {
  const color = mezclaColor('#DDA850', '#FF2A1F', rojo);
  return (
    <svg width={tam} height={tam * 1.25} viewBox="0 0 100 125" style={{position: 'absolute', left: x - tam / 2, top: y - tam * 0.62, opacity: opacidad, overflow: 'visible', transform: `rotate(${giro}deg)`, filter: `drop-shadow(0 12px 24px rgba(0,0,0,0.6)) drop-shadow(0 0 18px ${rojo > 0.3 ? 'rgba(255,42,31,0.7)' : 'rgba(221,168,80,0.55)'})`}}>
      <path d="M28 58 V36 a22 22 0 0 1 44 0 V58" stroke={color} strokeWidth={12} fill="none" strokeLinecap="round" transform={`translate(0 ${-(1 - cierre) * 16})`} />
      <rect x={12} y={54} width={76} height={62} rx={12} fill={color} />
      <circle cx={50} cy={80} r={8} fill="#0E0E0C" />
      <rect x={46} y={82} width={8} height={18} rx={3} fill="#0E0E0C" />
    </svg>
  );
};

// La impresora que saca el QR de nuevo.
const Impresora: React.FC<{t: number; en: number}> = ({t, en}) => {
  if (t < en) return null;
  const p = resorte(t, en, 12, 200);
  const y = mezcla(-260, 300, Math.min(1.04, p));
  const luz = Math.floor((t - en) * 6) % 2 === 0;
  return (
    <div style={{position: 'absolute', left: 470 - 300, top: y, width: 600, height: 170}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 28, background: 'linear-gradient(#2B2A26, #161513)', border: '2px solid #44423C', boxShadow: '0 30px 70px rgba(0,0,0,0.7)'}} />
      <div style={{position: 'absolute', left: 40, right: 40, bottom: 26, height: 14, borderRadius: 7, background: '#050505'}} />
      <div style={{position: 'absolute', right: 40, top: 32, width: 18, height: 18, borderRadius: 9, background: luz ? COLOR.verde : '#1E3A28', boxShadow: luz ? '0 0 16px #4ADE80' : 'none'}} />
      <div style={{position: 'absolute', left: 40, top: 30, ...LETRA, fontSize: 34, fontWeight: 800, color: '#8E8C84', letterSpacing: '0.12em'}}>IMPRIMIENDO…</div>
    </div>
  );
};

const Clasico: React.FC<{t: number}> = ({t}) => {
  // la cámara: de la vista de los dos al clásico solo
  const lleva = rampa(t, T.el, T.el + 0.55, frena);
  const qx = mezcla(265, 470, lleva);
  const qy = mezcla(1170, 1080, lleva);
  const tam = mezcla(330, 470, lleva);
  const caida = resorte(t, 0, 12, 170);
  const yCaida = mezcla(-400, qy, Math.min(1.03, caida));
  // los módulos: en el arranque, enteros; en "El clásico" se borran (menos los ojos) y se arman cuando entran las letras
  const arma = T.link1 + 0.22;
  const aparece = (m: Modulo) => {
    if (m.fijo) return 1;
    if (t < arma) return 1 - rampa(t, T.el + 0.1, T.el + 0.4);
    return rampa(t, arma + (m.r / N) * 0.32 + m.a * 0.16, arma + 0.1 + (m.r / N) * 0.32 + m.a * 0.16);
  };
  const rotura = T.tenes + 0.04;
  const rojo = rampa(t, T.link2 - 0.02, T.link2 + 0.18);
  const letras1 = Math.round(LINK_VIEJO.length * rampa(t, T.generas - 0.05, T.link1 - 0.1, (x) => x));
  // el link nuevo: se borra "carta" y se escribe "promo"
  const borra = rampa(t, T.cambias - 0.05, T.cambias + 0.2, (x) => x);
  const escribe = rampa(t, T.cambias + 0.22, T.link2 - 0.05, (x) => x);
  const base = 'milocal.com/'.length;
  const texto2 = escribe > 0 ? LINK_NUEVO : LINK_VIEJO;
  const letras2 = escribe > 0 ? base + Math.round(5 * escribe) : LINK_VIEJO.length - Math.round(5 * borra);
  const barra2 = rampa(t, T.cambias - 0.25, T.cambias - 0.05) * (1 - rampa(t, rotura, rotura + 0.2));
  // el candado: cae en "para siempre" y se cierra
  const cae = resorte(t, T.siempre - 0.42, 12, 210);
  const cierre = rampa(t, T.siempre - 0.04, T.siempre + 0.06, frena);
  const dRot = t - rotura;
  const reimpresa = T.imprimirlo - 0.05;
  const sale = rampa(t, reimpresa, reimpresa + 0.6, frena);
  return (
    <AbsoluteFill>
      <Nombre t={t} en={T.clasico - 0.12} texto="CLÁSICO" y={320} tam={108} sale={rotura} />
      {t >= T.generas - 0.2 && t < T.link1 + 0.9 ? <Barra t={t} texto={LINK_VIEJO} letras={letras1} y={590} opacidad={rampa(t, T.generas - 0.2, T.generas) * (1 - rampa(t, T.link1 + 0.3, T.link1 + 0.5))} vuelan={T.link1} cursor={t < T.link1} /> : null}
      {barra2 > 0 ? <Barra t={t} texto={texto2} letras={letras2} y={590} opacidad={barra2} rojo={rojo} /> : null}
      {/* el link nuevo y el QR viejo ya no coinciden: una línea roja cortada con una cruz */}
      {rojo > 0 && t < rotura ? (
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
          <line x1={470} y1={640} x2={470} y2={840} stroke="#FF2A1F" strokeWidth={8} strokeDasharray="18 14" strokeDashoffset={-t * 80} opacity={rojo} />
          <g transform={`translate(470 740) scale(${0.5 + 0.5 * Math.min(1, resorte(t, T.link2, 10, 260))})`} opacity={rojo}>
            <circle r={44} fill="#FF2A1F" />
            <path d="M-17 -17 L17 17 M17 -17 L-17 17" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" />
          </g>
        </svg>
      ) : null}
      {dRot < 1.2 ? <QR mods={QR_A} x={qx + (rojo > 0 && dRot < 0 ? Math.sin(t * 70) * 8 * rojo : 0)} y={t < 0.6 ? yCaida : qy} tam={tam} estilo="clasico" aparece={aparece} rompe={dRot >= 0 ? dRot : undefined} rojo={rojo} /> : null}
      {cae > 0 && dRot < 1.2 ? (
        <Candado
          x={470 + (dRot > 0 ? dRot * 260 : 0)}
          y={mezcla(300, 1110, Math.min(1.04, cae)) + (dRot > 0 ? 0.5 * 2600 * dRot * dRot - 500 * dRot : 0)}
          tam={150}
          cierre={cierre}
          rojo={rojo}
          giro={dRot > 0 ? dRot * 260 : rojo * Math.sin(t * 60) * 6}
          opacidad={1 - rampa(dRot, 0.6, 1)}
        />
      ) : null}
      {/* la impresora y el QR nuevo, que baja por la ranura mientras se imprime */}
      <Impresora t={t} en={T.imprimirlo - 0.38} />
      {sale > 0 ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 440, bottom: 0, overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, top: -440, width: 1080, height: 1920}}>
            <QR mods={QR_B} x={470} y={mezcla(440 - 250, 1100, sale)} tam={470} estilo="clasico" />
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// 3. El dinámico: se imprime sin link y el link va después, en un selector que salta entre destinos.
type Destino = 'maps' | 'instagram' | 'whatsapp' | 'web' | 'pregunta';
const NOMBRES: Record<Destino, string> = {maps: 'Google Maps', instagram: 'Instagram', whatsapp: 'WhatsApp', web: 'Tu web', pregunta: ''};
const IconoDestino: React.FC<{d: Destino; tam: number}> = ({d, tam}) => {
  if (d === 'maps')
    return (
      <svg width={tam} height={tam} viewBox="0 0 48 48">
        <path d="M24 4c-8 0-14 6-14 14 0 10 14 26 14 26s14-16 14-26c0-8-6-14-14-14z" fill="#EA4335" />
        <circle cx={24} cy={18} r={5.5} fill="#7A1A12" />
      </svg>
    );
  if (d === 'instagram')
    return (
      <svg width={tam} height={tam} viewBox="0 0 48 48">
        <defs>
          <linearGradient id="ig53" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#F9A13A" />
            <stop offset="0.5" stopColor="#E1306C" />
            <stop offset="1" stopColor="#833AB4" />
          </linearGradient>
        </defs>
        <rect x={4} y={4} width={40} height={40} rx={12} fill="url(#ig53)" />
        <rect x={13} y={13} width={22} height={22} rx={7} stroke="#FFFFFF" strokeWidth={3.4} fill="none" />
        <circle cx={24} cy={24} r={5.2} stroke="#FFFFFF" strokeWidth={3.4} fill="none" />
        <circle cx={31.5} cy={16.5} r={1.8} fill="#FFFFFF" />
      </svg>
    );
  if (d === 'whatsapp')
    return (
      <svg width={tam} height={tam} viewBox="0 0 48 48">
        <path d="M24 5a19 19 0 0 0-16.4 28.6L5 43l9.7-2.5A19 19 0 1 0 24 5z" fill="#25D366" />
        <path d="M17.5 15.5c.6-1 1.7-1 2.2 0l1.6 3.4c.3.7 0 1.4-.5 1.9l-1 1c1.3 2.7 3.4 4.8 6.1 6.1l1-1c.5-.5 1.3-.7 1.9-.4l3.4 1.6c1 .5 1 1.6 0 2.2-1.6 1.2-3.6 1.6-5.6.8-4.7-1.8-8.4-5.5-10.2-10.2-.7-2-.3-4 .9-5.6z" fill="#FFFFFF" />
      </svg>
    );
  if (d === 'web')
    return (
      <svg width={tam} height={tam} viewBox="0 0 48 48">
        <circle cx={24} cy={24} r={19} fill="#2F6FDE" />
        <path d="M5 24h38M24 5c-6 6-6 32 0 38M24 5c6 6 6 32 0 38M9 14h30M9 34h30" stroke="#FFFFFF" strokeWidth={2.6} fill="none" />
      </svg>
    );
  return <div style={{width: tam, height: tam, display: 'grid', placeItems: 'center', ...LETRA, fontSize: tam * 0.8, color: COLOR.dorado}}>?</div>;
};

// El selector (el "sistema"): un cuadrado dorado con las dos flechas que se cruzan; en "armé yo" se vuelve el CZ.
const Selector: React.FC<{x: number; y: number; tam: number; flash?: number; cz?: number; vacio?: number; opacidad?: number}> = ({x, y, tam, flash = 0, cz = 0, vacio = 0, opacidad = 1}) => (
  <div
    style={{
      position: 'absolute',
      left: x - tam / 2,
      top: y - tam / 2,
      width: tam,
      height: tam,
      borderRadius: tam * 0.26,
      background: `radial-gradient(circle at 50% 35%, #2A2416, #0E0E0C)`,
      border: `${Math.max(3, tam * 0.03)}px solid ${COLOR.dorado}`,
      boxShadow: `0 0 ${tam * (0.25 + 0.5 * flash)}px rgba(221,168,80,${0.45 + 0.5 * flash}), 0 20px 50px rgba(0,0,0,0.6)`,
      opacity: opacidad,
      display: 'grid',
      placeItems: 'center',
    }}
  >
    <svg width={tam * 0.56} height={tam * 0.56} viewBox="0 0 24 24" style={{position: 'absolute', opacity: (1 - cz) * (1 - vacio), transform: `rotate(${flash * 180}deg)`}}>
      <path d="M4 8h13l-3-3M20 16H7l3 3" stroke={COLOR.dorado} strokeWidth={2.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <div style={{position: 'absolute', ...LETRA, fontSize: tam * 0.46, color: COLOR.dorado, letterSpacing: '-0.04em', opacity: cz * (1 - vacio), transform: `scale(${0.6 + 0.4 * cz})`, textShadow: '0 0 30px rgba(221,168,80,0.6)'}}>CZ</div>
  </div>
);

// Una tarjeta de destino; cuando cambia, el destino viejo sube y el nuevo entra de abajo (como un rodillo).
const Rodillo: React.FC<{t: number; x: number; y: number; ancho: number; alto: number; cambios: [number, Destino][]; opacidad?: number; tamIcono?: number; letra?: number}> = ({t, x, y, ancho, alto, cambios, opacidad = 1, tamIcono = 64, letra = 40}) => {
  let k = -1;
  for (let i = 0; i < cambios.length; i++) if (t >= cambios[i][0]) k = i;
  const actual = k >= 0 ? cambios[k][1] : null;
  const previo = k >= 1 ? cambios[k - 1][1] : null;
  const desde = k >= 0 ? cambios[k][0] : 0;
  const dura = k >= 1 ? Math.min(0.14, (cambios[k][0] - cambios[k - 1][0]) * 0.8) : 0.18;
  const q = rampa(t, desde, desde + dura, frena);
  const fila = (d: Destino, dy: number, o: number) => (
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, transform: `translateY(${dy}px)`, opacity: o}}>
      <IconoDestino d={d} tam={tamIcono} />
      {NOMBRES[d] ? <span style={{...LETRA, fontWeight: 800, fontSize: NOMBRES[d].length > 9 ? letra * 0.86 : letra, color: '#F2F0EA', letterSpacing: '-0.01em'}}>{NOMBRES[d]}</span> : null}
    </div>
  );
  return (
    <div style={{position: 'absolute', left: x - ancho / 2, top: y - alto / 2, width: ancho, height: alto, borderRadius: alto * 0.28, background: '#171613', border: '2px solid #4A463C', boxShadow: '0 22px 50px rgba(0,0,0,0.6)', overflow: 'hidden', opacity: opacidad}}>
      {previo && q < 1 ? fila(previo, -alto * q, 1 - q) : null}
      {actual ? fila(actual, alto * (1 - q), q) : null}
    </div>
  );
};

// Un cable que se dibuja de A a B (con curva) y un punto que viaja por él.
const Cable: React.FC<{d: string; largo: number; dibujo: number; viaje?: number; color?: string; ancho?: number}> = ({d, largo, dibujo, viaje, color = COLOR.dorado, ancho = 7}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
    <path d={d} stroke={color} strokeOpacity={0.35} strokeWidth={ancho + 8} fill="none" strokeLinecap="round" strokeDasharray={largo} strokeDashoffset={largo * (1 - dibujo)} />
    <path d={d} stroke={color} strokeWidth={ancho} fill="none" strokeLinecap="round" strokeDasharray={largo} strokeDashoffset={largo * (1 - dibujo)} />
    {viaje !== undefined && viaje > 0 && viaje < 1 ? (
      <path d={d} stroke="#FFF6DF" strokeWidth={ancho + 6} fill="none" strokeLinecap="round" strokeDasharray={`28 ${largo}`} strokeDashoffset={-largo * viaje + 14} style={{filter: 'drop-shadow(0 0 12px #FFE7B0)'}} />
    ) : null}
  </svg>
);

// Los cambios del rodillo en "Podés cambiarlo la cantidad de veces que quieras": cada vez más rápido.
const CAMBIOS_D: [number, Destino][] = (() => {
  const lista: [number, Destino][] = [[T.link3 + 0.12, 'pregunta'], [T.despues - 0.04, 'maps']];
  const orden: Destino[] = ['instagram', 'whatsapp', 'web', 'maps', 'instagram', 'whatsapp', 'web', 'instagram', 'whatsapp', 'web', 'maps', 'instagram', 'whatsapp', 'maps'];
  let s = T.podes + 0.05;
  let paso = 0.3;
  for (const d of orden) {
    if (s > T.quieras + 0.05) break;
    lista.push([s, d]);
    s += paso;
    paso = Math.max(0.075, paso * 0.8);
  }
  const ultimo = lista[lista.length - 1];
  if (ultimo[1] !== 'maps') lista.push([Math.min(s, T.quieras + 0.15), 'maps']);
  return lista;
})();
const CAMBIOS_CUENTA = CAMBIOS_D.filter(([s]) => s >= T.podes);

const NODO_D = {x: 470, y: 720, tam: 150};
const REEL_D = {x: 738, y: 720, ancho: 320, alto: 160};
const QR_POS_D = {x: 470, y: 1180, tam: 420};

const Dinamico: React.FC<{t: number}> = ({t}) => {
  const imprime = rampa(t, T.imprimis - 0.18, T.imprimis + 0.42, (x) => x);
  const aparece = (m: Modulo) => rampa(imprime, m.r / N - 0.04, m.r / N + 0.06);
  const giro = 360 * rampa(t, T.reves - 0.18, T.reves + 0.42, suave);
  const golpe = pulso(t, T.imprimis + 0.42, 0.4);
  const cable1 = rampa(t, T.link3 - 0.3, T.link3 + 0.02, frena);
  const nodo = resorte(t, T.link3 - 0.05, 11, 240);
  const cable2 = rampa(t, T.link3 + 0.02, T.link3 + 0.22, frena);
  const flash = Math.max(0, ...CAMBIOS_D.map(([s]) => pulso(t, s, 0.25)));
  const viaje = rampa(t, T.despues - 0.35, T.despues + 0.1, (x) => x);
  // el QR no se mueve ni cambia en ningún momento: lo único que cambia es a dónde lleva
  const n = CAMBIOS_CUENTA.filter(([s]) => t >= s).length;
  // en "Miren esto" todo se va menos el QR, que viaja al de la placa
  const vaPlaca = rampa(t, T.miren, T.miren + 0.32, frena);
  const resto = 1 - rampa(t, T.miren - 0.02, T.miren + 0.12);
  return (
    <AbsoluteFill>
      <div style={{opacity: resto}}>
        <Nombre t={t} en={T.dinamico - 0.14} texto="DINÁMICO" y={320} tam={108} color={COLOR.dorado} barra={false} />
        {cable1 > 0 ? <Cable d={`M${QR_POS_D.x} ${QR_POS_D.y - QR_POS_D.tam / 2} L${NODO_D.x} ${NODO_D.y + NODO_D.tam / 2}`} largo={200} dibujo={cable1} viaje={rampa(viaje, 0, 0.5)} /> : null}
        {cable2 > 0 ? <Cable d={`M${NODO_D.x + NODO_D.tam / 2} ${NODO_D.y} L${REEL_D.x - REEL_D.ancho / 2} ${REEL_D.y}`} largo={120} dibujo={cable2} viaje={rampa(viaje, 0.5, 1)} /> : null}
        {/* en cada cambio, un pulso corre por los dos cables */}
        {CAMBIOS_CUENTA.map(([s], k) =>
          t >= s - 0.05 && t < s + 0.25 ? <Cable key={k} d={`M${QR_POS_D.x} ${QR_POS_D.y - QR_POS_D.tam / 2} L${NODO_D.x} ${NODO_D.y + NODO_D.tam / 2}`} largo={200} dibujo={1} viaje={rampa(t, s - 0.05, s + 0.2)} /> : null,
        )}
        {nodo > 0 ? <Selector x={NODO_D.x} y={NODO_D.y} tam={NODO_D.tam * Math.min(1.08, nodo)} flash={flash} /> : null}
        {cable2 > 0.6 ? <Rodillo t={t} x={REEL_D.x} y={REEL_D.y} ancho={REEL_D.ancho} alto={REEL_D.alto} cambios={CAMBIOS_D} opacidad={rampa(cable2, 0.6, 1)} tamIcono={66} letra={38} /> : null}
        {n > 0 ? (
          <div style={{position: 'absolute', left: REEL_D.x, top: REEL_D.y + 104, transform: `translateX(-50%) scale(${1 + 0.18 * flash})`, ...LETRA, ...contorno(9), fontSize: 58, color: COLOR.dorado}}>
            ×{n}
          </div>
        ) : null}
      </div>
      <QR
        mods={QR_D}
        x={mezcla(QR_POS_D.x, PLACA_QR.x, vaPlaca)}
        y={mezcla(QR_POS_D.y, PLACA_QR.y, vaPlaca)}
        tam={mezcla(QR_POS_D.tam, PLACA_QR.tam, vaPlaca)}
        estilo="dinamico"
        aparece={aparece}
        giroY={giro}
        brillo={golpe + 0.6 * flash}
        opacidad={1 - rampa(t, T.miren + 0.34, T.miren + 0.46)}
      />
      {/* la línea dorada que imprime, de arriba a abajo */}
      {imprime > 0 && imprime < 1 ? <div style={{position: 'absolute', left: QR_POS_D.x - QR_POS_D.tam / 2 - 20, top: QR_POS_D.y - QR_POS_D.tam / 2 + QR_POS_D.tam * imprime, width: QR_POS_D.tam + 40, height: 8, borderRadius: 4, background: '#FFE7B0', boxShadow: '0 0 30px 8px rgba(221,168,80,0.9)'}} /> : null}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// 4. El render de su placa negra (2000 × 2000). Su QR está en x 1100-1350 / y 1125-1380 del archivo.
// v2 (Pedro, 24/10: "alejalo un poco porque sobresale de los bordes"): el render a 1600 (0,8), corrido 306 a la
// izquierda y 160 abajo. v3 ("un poquito más lejos"): a 1400 (0,7), corrido 209 a la izquierda y 259 abajo: la placa
// entera queda entre x 114 y 826 (lejos de los botones) y el QR en (648, 1135), de 175.
// Arriba y abajo, el mismo render agrandado y desenfocado, para que no queden franjas.
const PLACA_IMG = {x: -209, y: 259, tam: 1400};
const PLACA_QR = {x: 648, y: 1135, tam: 175};
const Placa: React.FC<{t: number}> = ({t}) => {
  const entra = rampa(t, T.miren + 0.22, T.miren + 0.4);
  // se aleja despacio, con el QR quieto en su lugar
  const z = mezcla(1.03, 1, rampa(t, T.miren + 0.4, T.toma, (x) => x));
  const marco = resorte(t, T.dinamico2 - 0.15, 11, 230);
  const pul = pulso(t, T.dinamico2 + 0.1, 0.6);
  const esquinas = (s: number) => {
    const L = 54;
    const g = PLACA_QR.tam / 2 + 26 + 30 * (1 - Math.min(1, marco));
    return [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ].map(([sx, sy], k) => (
      <path key={k} d={`M${PLACA_QR.x + sx * g} ${PLACA_QR.y + sy * g - sy * L} V${PLACA_QR.y + sy * g} H${PLACA_QR.x + sx * g - sx * L}`} stroke={COLOR.dorado} strokeWidth={s} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    ));
  };
  return (
    <AbsoluteFill style={{opacity: entra}}>
      <Img src={staticFile('crudos/53-placa.jpg')} style={{position: 'absolute', left: -660, top: -280, width: 2400, height: 2400, filter: 'blur(40px) brightness(0.75)'}} />
      <AbsoluteFill style={{transform: `scale(${z})`, transformOrigin: `${PLACA_QR.x}px ${PLACA_QR.y}px`}}>
        <Img
          src={staticFile('crudos/53-placa.jpg')}
          style={{
            position: 'absolute',
            left: PLACA_IMG.x,
            top: PLACA_IMG.y,
            width: PLACA_IMG.tam,
            height: PLACA_IMG.tam,
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 0, #000 14%, #000 86%, transparent 100%)',
            maskImage: 'linear-gradient(to bottom, transparent 0, #000 14%, #000 86%, transparent 100%)',
          }}
        />
        {marco > 0 ? (
          <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: Math.min(1, marco * 2), filter: `drop-shadow(0 0 ${14 + 30 * pul}px rgba(221,168,80,0.95))`}}>
            {esquinas(12)}
          </svg>
        ) : null}
      </AbsoluteFill>
      {/* el destello del empalme */}
      <AbsoluteFill style={{background: '#FFF4DC', opacity: 0.55 * pulso(t, T.miren + 0.3, 0.3), mixBlendMode: 'screen'}} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// 5. La toma del cambio de link (Pedro, 28/10): a pantalla completa, sin sonido (su voz va en 53-voz.wav, en su lugar).
const Toma: React.FC = () => (
  <Sequence from={Math.round(T.toma * FPS)} durationInFrames={Math.round(TOMA.dura * FPS)}>
    <OffthreadVideo src={staticFile('crudos/53-toma.mp4')} muted style={{width: '100%', height: '100%'}} />
  </Sequence>
);

// El recorrido de arriba: [QR] → [selector] → [destino]; en "NFC" se suma el chip.
const Recorrido: React.FC<{t: number}> = ({t}) => {
  const entra = resorte(t, T.toma + 0.08, 12, 220);
  const sale = rampa(t, T.todo, T.todo + 0.2);
  const y = 400;
  const nodoX = 470;
  // el destino: "?" → Kansas → gira mientras cambia el link en el panel → Lucciano's
  const spin: [number, string, boolean][] = [];
  spin.push([T.toma + 0.1, '?', false]);
  spin.push([EN.kansas, 'Kansas', true]);
  let s = EN.edita;
  const giro = ['Instagram', 'WhatsApp', 'Tu web', 'Kansas', 'Instagram', 'WhatsApp', 'Tu web', 'Kansas', 'Instagram', 'WhatsApp', 'Tu web', 'Kansas', 'Instagram', 'WhatsApp'];
  let paso = 0.1;
  for (const g of giro) {
    if (s > T.lucciano - 0.12) break;
    spin.push([s, g, false]);
    s += paso;
    paso = Math.min(0.3, paso * 1.12);
  }
  spin.push([T.lucciano, "Lucciano's", true]);
  let k = 0;
  for (let i = 0; i < spin.length; i++) if (t >= spin[i][0]) k = i;
  const [en, nombre, pin] = spin[k];
  const q = rampa(t, en, en + 0.1, frena);
  const golpe = pulso(t, EN.kansas, 0.4) + pulso(t, T.lucciano, 0.4) + 0.7 * pulso(t, T.panel - 0.1, 0.4) + pulso(t, EN.lucciano1, 0.5) + pulso(t, EN.lucciano2, 0.5);
  const nfc = resorte(t, T.nfc - 0.12, 11, 240);
  const viajeQR = Math.max(rampa(t, EN.qr1, EN.kansas), rampa(t, EN.qr2, EN.lucciano1));
  const viajeNFC = rampa(t, EN.toque, EN.lucciano2);
  if (entra <= 0 || sale >= 1) return null;
  return (
    <AbsoluteFill style={{opacity: Math.min(1, entra * 2) * (1 - sale), transform: `translateY(${(1 - Math.min(1, entra)) * -60}px)`}}>
      <div style={{position: 'absolute', left: 70, top: y - 95, width: 810, height: 190, borderRadius: 40, background: 'rgba(10,10,9,0.82)', border: '2px solid rgba(221,168,80,0.4)', boxShadow: '0 20px 60px rgba(0,0,0,0.6)'}} />
      <Cable d={`M${215} ${y} L${nodoX - 50} ${y}`} largo={210} dibujo={1} viaje={viajeQR} ancho={6} />
      <Cable d={`M${nodoX + 50} ${y} L${600} ${y}`} largo={90} dibujo={1} viaje={Math.max(rampa(viajeQR, 0.6, 1), rampa(viajeNFC, 0.6, 1))} ancho={6} />
      {nfc > 0 ? <Cable d={`M${215} ${y + 52} C${330} ${y + 52} ${360} ${y} ${nodoX - 50} ${y}`} largo={280} dibujo={rampa(t, T.nfc - 0.05, T.nfc + 0.2)} viaje={viajeNFC} ancho={6} /> : null}
      {/* el QR chico */}
      <div style={{position: 'absolute', left: 140, top: y - 52 - 30 * Math.min(1, nfc), width: 104, height: 104, transform: `scale(${1 - 0.3 * Math.min(1, nfc)})`, transformOrigin: 'center'}}>
        <QR mods={QR_D} x={52} y={52} tam={104} estilo="dinamico" />
      </div>
      {nfc > 0 ? (
        <div style={{position: 'absolute', left: 154, top: y + 14, width: 76, height: 76, borderRadius: 38, border: `5px solid ${COLOR.dorado}`, display: 'grid', placeItems: 'center', background: '#0E0E0C', transform: `scale(${Math.min(1.1, nfc)})`}}>
          <svg width={46} height={46} viewBox="0 0 24 24">
            <path d="M8 7c2 3 2 7 0 10M12 5c3 4 3 10 0 14M16 3c4 5 4 13 0 18" stroke={COLOR.dorado} strokeWidth={2.2} fill="none" strokeLinecap="round" />
          </svg>
        </div>
      ) : null}
      <Selector x={nodoX} y={y} tam={100} flash={golpe * 0.6} />
      {/* el destino */}
      <div style={{position: 'absolute', left: 600, top: y - 52, width: 270, height: 104, borderRadius: 26, background: '#171613', border: `3px solid ${pin ? COLOR.dorado : '#4A463C'}`, overflow: 'hidden', transform: `scale(${1 + 0.12 * golpe})`, boxShadow: golpe > 0 ? `0 0 ${50 * golpe}px rgba(221,168,80,0.9)` : 'none'}}>
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, transform: `translateY(${(1 - q) * 70}px)`, opacity: q}}>
          {pin ? <IconoDestino d="maps" tam={44} /> : null}
          <span style={{...LETRA, fontWeight: 800, fontSize: nombre.length > 10 ? 27 : nombre.length > 8 ? 32 : 36, color: '#F2F0EA'}}>{nombre}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// 6 y 7. El sistema: el selector crece y se vuelve el CZ, con circuitos; después, placas alrededor que suman usos.
const PLACAS_RED = (() => {
  const rnd = azar(99);
  return [-150, -100, -45, 0, 45, 100, 150].map((ang, k) => {
    const a = ((ang - 90) * Math.PI) / 180;
    return {x: 470 + Math.cos(a) * 300 * (k % 2 ? 1 : 0.92), y: 960 + Math.sin(a) * 400, giro: rnd() * 16 - 8, mods: armarQR(500 + k)};
  });
})();
// los usos del ejemplo: cada uno sale de una placa y viaja al centro
const USOS = (() => {
  const rnd = azar(5);
  const lista: {en: number; placa: number}[] = [];
  let s = T.ademas + 0.5;
  let paso = 0.3;
  while (s < T.uso) {
    lista.push({en: s, placa: Math.floor(rnd() * PLACAS_RED.length)});
    s += paso;
    paso = Math.max(0.07, paso * 0.86);
  }
  return lista;
})();
const CIRCUITOS = (() => {
  const rnd = azar(31);
  return Array.from({length: 12}, (_, k) => {
    const a = (k / 12) * Math.PI * 2 + 0.2;
    const r1 = 170;
    const r2 = 330 + rnd() * 120;
    const x1 = 470 + Math.cos(a) * r1;
    const y1 = 920 + Math.sin(a) * r1;
    const x2 = 470 + Math.cos(a) * r2;
    const y2 = 920 + Math.sin(a) * r2 * 1.25;
    return {d: `M${x1} ${y1} L${x2} ${y1} L${x2} ${y2}`, largo: Math.abs(x2 - x1) + Math.abs(y2 - y1), x2, y2};
  });
})();

const Sistema: React.FC<{t: number}> = ({t}) => {
  // del recorrido (selector de 100 en y 390) al centro, grande
  const crece = rampa(t, T.todo, T.todo + 0.45, frena);
  const achica = rampa(t, T.ademas, T.ademas + 0.4, frena);
  const sale = rampa(t, T.comenta - 0.15, T.comenta + 0.1);
  const tam = mezcla(mezcla(100, 320, crece), 260, achica);
  const y = mezcla(mezcla(400, 920, crece), 960, achica);
  const cz = rampa(t, T.sistema - 0.05, T.sistema + 0.3);
  const onda = t - T.yo;
  const circuitos = rampa(t, T.sistema, T.yo, (x) => x) * (1 - achica);
  // las placas: aparecen en "Además", se juntan abajo en "Si querés usarlo para tus propios carteles"
  const junta = rampa(t, T.si, T.si + 0.6, frena);
  // en "Esto es extremadamente útil…" se va (viene el mensaje al cliente) y en "Si querés…" vuelven solo las placas
  const fuera = rampa(t, T.esto2 - 0.05, T.esto2 + 0.3);
  const vuelve = rampa(t, T.si - 0.05, T.si + 0.3);
  const golpeUso = Math.max(0, ...USOS.map((u) => pulso(t, u.en + 0.3, 0.18)));
  const cuenta = Math.round(1284 * rampa(t, T.ademas + 0.75, T.uso + 0.15, (x) => x ** 1.5));
  return (
    <AbsoluteFill style={{opacity: 1 - sale}}>
      <AbsoluteFill style={{opacity: 1 - fuera}}>
      {CIRCUITOS.map((c, k) => (
        <React.Fragment key={k}>
          <Cable d={c.d} largo={c.largo} dibujo={rampa(circuitos, k * 0.04, k * 0.04 + 0.5)} viaje={rampa(t, T.sistema + 0.2 + k * 0.05, T.sistema + 0.9 + k * 0.05)} ancho={5} />
          <div style={{position: 'absolute', left: c.x2 - 11, top: c.y2 - 11, width: 22, height: 22, borderRadius: 11, background: COLOR.dorado, opacity: rampa(circuitos, k * 0.04 + 0.45, k * 0.04 + 0.55), boxShadow: '0 0 16px rgba(221,168,80,0.9)'}} />
        </React.Fragment>
      ))}
      </AbsoluteFill>
      {onda > 0 && onda < 0.7 ? <div style={{position: 'absolute', left: 470 - 600 * onda - 160, top: y - 600 * onda - 160, width: 320 + 1200 * onda, height: 320 + 1200 * onda, borderRadius: '50%', border: `${10 * (1 - onda)}px solid rgba(221,168,80,${0.9 * (1 - onda / 0.7)})`}} /> : null}
      {/* las placas y sus líneas al centro */}
      {PLACAS_RED.map((p, k) => {
        const e = resorte(t, T.ademas + 0.1 + k * 0.07, 11, 230);
        if (e <= 0) return null;
        const px = mezcla(p.x, 150 + k * 100, junta);
        const py = mezcla(p.y, 1300, junta);
        const uso = Math.max(0, ...USOS.filter((u) => u.placa === k).map((u) => pulso(t, u.en, 0.35)));
        const ve = Math.max(1 - fuera, vuelve);
        if (ve <= 0) return null;
        return (
          <React.Fragment key={k}>
            <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: 1 - fuera}}>
              <line x1={px} y1={py} x2={470} y2={y} stroke={COLOR.dorado} strokeOpacity={0.35 * Math.min(1, e)} strokeWidth={4} />
            </svg>
            <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, opacity: ve, transform: `scale(${Math.min(1.05, e)})`, transformOrigin: `${px}px ${py}px`}}>
              <QR mods={p.mods} x={px} y={py} tam={112} estilo="dinamico" brillo={uso} giroY={0} />
              {uso > 0.05 ? (
                <div style={{position: 'absolute', left: px - 80 * (1 - uso) - 56, top: py - 80 * (1 - uso) - 56, width: 112 + 160 * (1 - uso), height: 112 + 160 * (1 - uso), borderRadius: 30, border: `4px solid rgba(255,231,176,${uso})`}} />
              ) : null}
            </div>
          </React.Fragment>
        );
      })}
      {/* cada uso viaja de su placa al centro */}
      {USOS.map((u, k) => {
        const q = rampa(t, u.en, u.en + 0.3, (x) => x);
        if (q <= 0 || q >= 1 || junta > 0 || fuera > 0) return null;
        const p = PLACAS_RED[u.placa];
        return <div key={k} style={{position: 'absolute', left: mezcla(p.x, 470, q) - 10, top: mezcla(p.y, y, q) - 10, width: 20, height: 20, borderRadius: 10, background: '#FFF6DF', boxShadow: '0 0 20px 6px rgba(221,168,80,0.9)'}} />;
      })}
      <AbsoluteFill style={{opacity: 1 - fuera}}>
      <Selector x={470} y={y} tam={tam} cz={cz} vacio={achica} flash={pulso(t, T.yo, 0.6) + golpeUso * 0.5} />
      {achica > 0 ? (
        <div style={{position: 'absolute', left: 470, top: y - 64, transform: `translateX(-50%) scale(${1 + 0.1 * golpeUso})`, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: achica}}>
          <div style={{...LETRA, fontSize: 84, color: COLOR.dorado, fontVariantNumeric: 'tabular-nums'}}>{cuenta.toLocaleString('es-AR')}</div>
          <div style={{fontFamily: FUENTE, fontWeight: 700, fontSize: 32, color: '#F2F0EA', marginTop: 6, letterSpacing: '0.08em'}}>USOS</div>
        </div>
      ) : null}
      {achica > 0 ? <div style={{position: 'absolute', left: 470, top: y + 150, transform: 'translateX(-50%)', padding: '6px 16px', borderRadius: 999, background: 'rgba(14,14,12,0.85)', border: '2px solid #4A463C', fontFamily: FUENTE, fontWeight: 700, fontSize: 24, letterSpacing: '0.14em', color: '#8E8C84', opacity: achica * (1 - junta)}}>EJEMPLO</div> : null}
      {t >= T.yo - 0.05 && achica < 1 ? (
        <div style={{position: 'absolute', left: 470, top: y + tam / 2 + 34, transform: `translateX(-50%) scale(${0.7 + 0.3 * Math.min(1, resorte(t, T.yo - 0.05, 10, 240))})`, ...LETRA, fontSize: 64, letterSpacing: '0.3em', color: '#F2F0EA', opacity: 1 - achica}}>
          COLOZ
        </div>
      ) : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// 7b. "Esto es extremadamente útil para mostrarle al cliente con números que los carteles funcionan, que van a
// conseguir más reseñas y, consecuentemente, más clientes" (notas 14 y 15, sumadas por Pedro el 30/10). El chat con el
// cliente: le llega el mensaje con los usos del mes (el número se pone dorado en "números"), la tilde dorada en
// "funcionan"; abajo las reseñas que se suman, y los clientes que entran. Todo EJEMPLO, como el contador de antes.
const USOS_MES = 1284;
const RESENAS_MAS = 48;
const CLIENTES = 7;
// las reseñas chicas que vuelan a la tarjeta, una por tic
const VUELOS = Array.from({length: 6}, (_, k) => T.resenas - 0.1 + k * ((T.clientes - T.resenas) / 6));
const TRAZO_ESTRELLA = 'M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z';
const Persona: React.FC<{x: number; y: number; tam: number; e: number}> = ({x, y, tam, e}) => (
  <svg width={tam} height={tam} viewBox="0 0 24 24" style={{position: 'absolute', left: x - tam / 2, top: y - tam / 2, opacity: Math.min(1, e * 2), transform: `translateY(${(1 - Math.min(1, e)) * 40}px) scale(${Math.min(1.1, e)})`, filter: 'drop-shadow(0 0 12px rgba(221,168,80,0.7))'}}>
    <circle cx={12} cy={7} r={4.2} fill={COLOR.dorado} />
    <path d="M3.5 22c0-5 3.8-8.6 8.5-8.6s8.5 3.6 8.5 8.6z" fill={COLOR.dorado} />
  </svg>
);
const Cliente: React.FC<{t: number}> = ({t}) => {
  if (t < T.esto2 - 0.05 || t > T.si + 0.4) return null;
  const entra = resorte(t, T.esto2 + 0.05, 13, 200);
  const sale = rampa(t, T.si - 0.05, T.si + 0.3);
  const burbuja = resorte(t, T.mostrarle + 0.05, 12, 230);
  const numero = pulso(t, T.numeros, 0.7);
  const tilde = resorte(t, T.funcionan - 0.05, 10, 260);
  const leido = t >= T.funcionan - 0.05;
  const res = resorte(t, T.resenas - 0.25, 13, 210);
  const cuenta = Math.round(RESENAS_MAS * rampa(t, T.resenas - 0.1, T.clientes - 0.1, (x) => x));
  const golpeRes = pulso(t, T.clientes - 0.1, 0.4);
  const sube = rampa(t, T.resenas - 0.3, T.resenas + 0.2, frena) * 60; // el chat sube para hacerle lugar a lo de abajo
  const x0 = 100;
  const ancho = 740;
  const yChat = 470 - sube;
  const yRes = 880 - sube;
  const yGente = 1130 - sube;
  return (
    <AbsoluteFill style={{opacity: Math.min(1, entra * 2) * (1 - sale), transform: `translateY(${(1 - Math.min(1, entra)) * 160}px)`}}>
      {/* el chat */}
      <div style={{position: 'absolute', left: x0, top: yChat, width: ancho, height: 360, borderRadius: 40, background: '#0B141A', border: '2px solid rgba(221,168,80,0.35)', boxShadow: '0 30px 80px rgba(0,0,0,0.7)'}}>
        <div style={{height: 104, borderRadius: '38px 38px 0 0', background: '#202C33', display: 'flex', alignItems: 'center', gap: 20, padding: '0 28px'}}>
          <div style={{fontFamily: FUENTE, fontWeight: 600, fontSize: 44, color: '#AEBAC1', marginRight: 2}}>‹</div>
          <div style={{width: 66, height: 66, borderRadius: 33, background: '#2A3942', display: 'grid', placeItems: 'center', fontSize: 34}}>🏪</div>
          <div>
            <div style={{fontFamily: FUENTE, fontWeight: 700, fontSize: 32, color: '#E9EDEF'}}>Tu cliente</div>
            <div style={{fontFamily: FUENTE, fontWeight: 500, fontSize: 22, color: '#8696A0', marginTop: 2}}>en línea</div>
          </div>
          <div style={{marginLeft: 'auto', padding: '5px 14px', borderRadius: 999, border: '2px solid #4A463C', fontFamily: FUENTE, fontWeight: 700, fontSize: 22, letterSpacing: '0.14em', color: '#8E8C84'}}>EJEMPLO</div>
        </div>
        {burbuja > 0 ? (
          <div style={{position: 'absolute', right: 30, top: 136, maxWidth: 560, padding: '22px 26px 16px', borderRadius: '26px 6px 26px 26px', background: '#005C4B', transform: `scale(${Math.min(1.04, burbuja)})`, transformOrigin: '100% 0%', opacity: Math.min(1, burbuja * 2)}}>
            <div style={{fontFamily: FUENTE, fontWeight: 600, fontSize: 36, lineHeight: 1.25, color: '#E9EDEF'}}>
              Este mes tu cartel se usó{' '}
              <span style={{fontWeight: 900, color: t >= T.numeros - 0.05 ? COLOR.dorado : '#E9EDEF', display: 'inline-block', transform: `scale(${1 + 0.25 * numero})`, textShadow: numero > 0 ? `0 0 ${24 * numero}px rgba(221,168,80,0.9)` : 'none'}}>{USOS_MES.toLocaleString('es-AR')}</span> veces 📈
            </div>
            <div style={{display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 6, marginTop: 6, fontFamily: FUENTE, fontWeight: 500, fontSize: 22, color: '#8696A0'}}>
              21:40 <span style={{color: leido ? '#53BDEB' : '#8696A0', fontWeight: 800, letterSpacing: '-0.25em'}}>✓✓</span>
            </div>
            {tilde > 0 ? (
              <div style={{position: 'absolute', left: -42, bottom: -42, width: 92, height: 92, borderRadius: 46, background: COLOR.dorado, display: 'grid', placeItems: 'center', transform: `scale(${Math.min(1.15, tilde)}) rotate(${(1 - Math.min(1, tilde)) * -40}deg)`, boxShadow: `0 0 ${20 + 40 * pulso(t, T.funcionan, 0.6)}px rgba(221,168,80,0.95)`}}>
                <svg width={54} height={54} viewBox="0 0 24 24">
                  <path d="M5 12.5l4.5 4.5L19 7.5" stroke={COLOR.negro} strokeWidth={3.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
      {/* las reseñas */}
      {res > 0 ? (
        <div style={{position: 'absolute', left: x0, top: yRes, width: ancho, height: 190, borderRadius: 34, background: '#171613', border: `3px solid ${COLOR.dorado}`, display: 'flex', alignItems: 'center', gap: 34, padding: '0 40px', opacity: Math.min(1, res * 2), transform: `scale(${Math.min(1.04, res) + 0.05 * golpeRes})`, boxShadow: `0 0 ${30 + 40 * golpeRes}px rgba(221,168,80,${0.35 + 0.4 * golpeRes})`}}>
          <div style={{...LETRA, fontSize: 104, color: COLOR.dorado, fontVariantNumeric: 'tabular-nums', minWidth: 230}}>+{cuenta}</div>
          <div>
            <div style={{position: 'relative', width: 250, height: 48}}>
              {[0, 1, 2, 3, 4].map((k) => (
                <Estrella key={k} x={k * 50} y={0} tam={46} color={COLOR.dorado} escala={Math.min(1, resorte(t, T.resenas - 0.2 + k * 0.06, 11, 260))} />
              ))}
            </div>
            <div style={{fontFamily: FUENTE, fontWeight: 700, fontSize: 34, color: '#F2F0EA', marginTop: 10}}>reseñas nuevas</div>
          </div>
        </div>
      ) : null}
      {VUELOS.map((en, k) => {
        const q = rampa(t, en, en + 0.32, (x) => x);
        if (q <= 0 || q >= 1) return null;
        const desdeY = yRes - 140 + (k % 3) * 50;
        return (
          <div key={k} style={{position: 'absolute', left: mezcla(960, 340, q), top: mezcla(desdeY, yRes + 68, q), width: 150, height: 54, borderRadius: 14, background: '#F2F0EA', opacity: q < 0.8 ? 1 : (1 - q) * 5, transform: `rotate(${(1 - q) * 14}deg) scale(${1 - 0.3 * q})`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2, boxShadow: '0 10px 30px rgba(0,0,0,0.5)'}}>
            {[0, 1, 2, 3, 4].map((j) => (
              <svg key={j} width={24} height={24} viewBox="1.5 1.5 21 21">
                <path d={TRAZO_ESTRELLA} fill="#F4B400" />
              </svg>
            ))}
          </div>
        );
      })}
      {/* los clientes */}
      {Array.from({length: CLIENTES}, (_, k) => {
        const e = resorte(t, T.clientes - 0.12 + k * 0.07, 11, 250);
        if (e <= 0) return null;
        return <Persona key={k} x={x0 + 70 + k * ((ancho - 140) / (CLIENTES - 1))} y={yGente + 70} tam={96} e={e} />;
      })}
    </AbsoluteFill>
  );
};


// ---------------------------------------------------------------------------------------------------------------
// 8. "Comentá QR": la palabra QR armada con módulos, que salen del centro y caen en su lugar.
const LETRAS_QR = ['.###.', '#...#', '#...#', '#...#', '#.#.#', '#..#.', '.##.#'];
const LETRAS_R = ['####.', '#...#', '#...#', '####.', '#.#..', '#..#.', '#...#'];
const MODS_FIN = (() => {
  const rnd = azar(77);
  const lista: {x: number; y: number; a: number; b: number}[] = [];
  const paso = 50;
  const ancho = 5 * paso * 2 + 60;
  const x0 = 470 - ancho / 2;
  const y0 = 650;
  [LETRAS_QR, LETRAS_R].forEach((letra, j) =>
    letra.forEach((fila, r) =>
      fila.split('').forEach((ch, c) => {
        if (ch === '#') lista.push({x: x0 + j * (5 * paso + 60) + c * paso, y: y0 + r * paso, a: rnd(), b: rnd()});
      }),
    ),
  );
  return lista;
})();
const Cierre: React.FC<{t: number}> = ({t}) => {
  if (t < T.comenta - 0.15) return null;
  const golpe = pulso(t, T.qrFin, 0.5);
  const p1 = resorte(t, T.comenta - 0.08, 11, 250);
  const p3 = resorte(t, T.cuento - 0.1, 12, 230);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 470, top: 440, transform: `translateX(-50%) scale(${1.4 - 0.4 * Math.min(1.05, p1)})`, opacity: Math.min(1, p1 * 2.5), ...LETRA, ...contorno(14), fontSize: 120, color: '#FFFFFF'}}>COMENTÁ</div>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${1 + 0.06 * golpe})`, transformOrigin: '470px 820px'}}>
        {MODS_FIN.map((m, k) => {
          const q = rampa(t, T.comenta - 0.1 + m.a * 0.35, T.comenta + 0.25 + m.a * 0.35, frena);
          const sx = 470 + (m.b - 0.5) * 700;
          const sy = 960 + (m.a - 0.5) * 500;
          const x = mezcla(sx, m.x, q);
          const y = mezcla(sy, m.y, q) - Math.sin(Math.PI * q) * 120;
          const brilla = Math.sin(t * 5 + k) * 0.5 + 0.5;
          return <div key={k} style={{position: 'absolute', left: x, top: y, width: 44, height: 44, borderRadius: 7, background: COLOR.dorado, opacity: Math.min(1, q * 3), transform: `rotate(${(1 - q) * 180 * (m.b - 0.5)}deg)`, boxShadow: `0 0 ${10 + 20 * golpe + 8 * brilla}px rgba(221,168,80,${0.5 + 0.4 * golpe})`}} />;
        })}
      </div>
      {p3 > 0 ? <div style={{position: 'absolute', left: 470, top: 1060, transform: `translateX(-50%) scale(${0.7 + 0.3 * Math.min(1, p3)})`, opacity: Math.min(1, p3 * 2), ...LETRA, ...contorno(10), fontWeight: 800, fontSize: 60, color: '#F2F0EA'}}>y te cuento cómo</div> : null}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------------------------------------------
const tics = (desde: number, hasta: number, lista: number[], vol = 0.22): Sonido[] => lista.filter((s) => s >= desde && s <= hasta).map((s) => ({en: s, sfx: 'tic', vol}));
const SONIDOS: Sonido[] = [
  {en: 0.02, sfx: 'whoosh', vol: 0.3}, // caen los dos QR
  {en: 0.24, sfx: 'tun', vol: 0.34},
  {en: T.dos - 0.04, sfx: 'punch', vol: 0.32}, // el 2
  {en: T.el, sfx: 'zoom', vol: 0.3}, // la cámara va al clásico
  {en: T.link1 + 0.02, sfx: 'whoosh', vol: 0.28}, // las letras se meten en el QR
  {en: T.link1 + 0.62, sfx: 'ding', vol: 0.26}, // QR armado
  {en: T.siempre - 0.06, sfx: 'tun', vol: 0.36}, // el candado cae
  {en: T.siempre + 0.02, sfx: 'mouse-click', vol: 0.5}, // y se cierra
  {en: T.link2 - 0.02, sfx: 'record-scratch', vol: 0.32}, // el link ya no es el del QR
  {en: T.tenes + 0.04, sfx: 'bone-crack', vol: 0.45}, // se rompe
  {en: T.imprimirlo - 0.38, sfx: 'woosh-grave', vol: 0.3}, // la impresora
  {en: T.imprimirlo, sfx: 'page-turn', vol: 0.45},
  {en: T.din, sfx: 'whip', vol: 0.32}, // latigazo al dinámico
  {en: T.dinamico - 0.14, sfx: 'tun', vol: 0.32},
  {en: T.reves - 0.18, sfx: 'zoom', vol: 0.28}, // se da vuelta
  {en: T.imprimis - 0.18, sfx: 'shutter-modern', vol: 0.32}, // se imprime
  {en: T.link3 - 0.05, sfx: 'whoosh', vol: 0.28}, // aparece el selector
  {en: T.despues - 0.04, sfx: 'ding', vol: 0.3},
  ...tics(T.podes, T.quieras + 0.2, CAMBIOS_CUENTA.map(([s]) => s)),
  {en: T.miren, sfx: 'fahhh', vol: 0.32}, // el empalme con su placa
  {en: T.dinamico2 - 0.12, sfx: 'mouse-click', vol: 0.4}, // las esquinas sobre el QR
  {en: T.toma, sfx: 'chasquido', vol: 0.34}, // entra la toma
  {en: EN.kansas, sfx: 'ding', vol: 0.28}, // Kansas
  {en: EN.monitor, sfx: 'whoosh', vol: 0.24}, // la cámara va al panel
  {en: T.lucciano, sfx: 'tun', vol: 0.32}, // el destino frena en Lucciano's
  {en: T.panel - 0.1, sfx: 'mouse-click', vol: 0.4}, // guarda
  {en: EN.vuelve, sfx: 'whip', vol: 0.22}, // la cámara vuelve a la placa
  {en: EN.lucciano1, sfx: 'ding', vol: 0.3},
  {en: T.nfc - 0.12, sfx: 'whoosh', vol: 0.22}, // se suma el chip
  {en: EN.lucciano2, sfx: 'ding', vol: 0.28},
  {en: T.todo, sfx: 'woosh-grave', vol: 0.32}, // el selector crece
  {en: T.yo - 0.02, sfx: 'vine-boom', vol: 0.28}, // "armé yo"
  {en: T.ademas, sfx: 'transicion', vol: 0.26},
  ...tics(T.ademas, T.uso, USOS.map((u) => u.en + 0.3).filter((_, k) => k % 2 === 0), 0.18),
  {en: T.esto2, sfx: 'whoosh', vol: 0.26}, // llega el chat con el cliente
  {en: T.mostrarle + 0.05, sfx: 'mouse-click', vol: 0.35}, // sale el mensaje
  {en: T.funcionan - 0.05, sfx: 'tun', vol: 0.32}, // la tilde dorada
  ...tics(T.resenas - 0.2, T.clientes, VUELOS.map((en) => en + 0.32), 0.18), // cada reseña que llega
  {en: T.clientes - 0.1, sfx: 'cha-ching', vol: 0.3}, // entran los clientes
  {en: T.si, sfx: 'whoosh', vol: 0.26},
  {en: T.comenta - 0.1, sfx: 'zoom', vol: 0.28},
  {en: T.qrFin, sfx: 'punch', vol: 0.42},
];

// Sin subtítulo lo que ya está escrito en grande: el título del arranque y el cierre.
const SUBS = PALABRAS.filter((w) => {
  const s = w.startMs / 1000;
  return s >= T.el && s < T.comenta - 0.05;
});

// El temblor de la pantalla en los golpes.
const temblor = (t: number) => {
  const golpes: [number, number][] = [
    [T.tenes + 0.04, 24],
    [T.yo, 14],
    [T.qrFin, 12],
  ];
  let x = 0;
  for (const [en, f] of golpes) {
    const d = t - en;
    if (d >= 0 && d < 0.35) x += Math.sin(d * 90) * f * (1 - d / 0.35);
  }
  return x;
};

export const V53: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  // el latigazo del clásico al dinámico: todo el mundo se corre a la izquierda
  const latigazo = rampa(t, T.din - 0.02, T.din + 0.3, suave);
  const desenfoque = Math.sin(Math.PI * latigazo) * 18;
  const sacude = temblor(t);
  const enHueco = t >= T.toma && t < Math.max(T.todo, EN.fin);
  const enPlaca = t >= T.miren + 0.2 && t < T.toma;
  return (
    <AbsoluteFill style={{backgroundColor: COLOR.negro}}>
      <AbsoluteFill style={{transform: `translate(${sacude}px, ${sacude * 0.5}px)`}}>
        {!enHueco && !enPlaca ? <Lienzo t={t} luz={[470, t < T.todo ? 1050 : 920]} fuerza={t >= T.todo ? 1.2 : 1} /> : null}
        {t < T.din + 0.32 ? (
          <AbsoluteFill style={{transform: `translateX(${-1150 * latigazo}px)`, filter: desenfoque > 0.5 ? `blur(${desenfoque}px)` : undefined}}>
            {t < T.el + 0.3 ? <Arranque t={t} /> : null}
            {/* en el arranque, el dinámico también está: cae a la derecha y se va en "El clásico" */}
            {t < T.el + 0.6 ? <QR mods={QR_D} x={mezcla(680, 1400, rampa(t, T.el, T.el + 0.45, suave))} y={mezcla(-400, 1170, Math.min(1.03, resorte(t, 0.1, 12, 170)))} tam={330} estilo="dinamico" /> : null}
            <Clasico t={t} />
          </AbsoluteFill>
        ) : null}
        {t >= T.din - 0.02 && t < T.toma ? (
          <AbsoluteFill style={{transform: `translateX(${1150 * (1 - latigazo)}px)`, filter: desenfoque > 0.5 ? `blur(${desenfoque}px)` : undefined}}>
            {t >= T.miren ? <Placa t={t} /> : null}
            <Dinamico t={t} />
          </AbsoluteFill>
        ) : null}
        <Toma />
        {t >= T.toma && t < T.todo + 0.25 ? <Recorrido t={t} /> : null}
        {t >= T.todo ? <Sistema t={t} /> : null}
        <Cliente t={t} />
        <Cierre t={t} />
      </AbsoluteFill>
      <Subtitulos
        palabras={SUBS}
        doradas={['clásico', 'siempre', 'imprimirlo', 'dinámico', 'revés', 'después', 'quieras', 'carteles', 'Kansas', "Lucciano's", 'chip', 'sistema', 'veces', 'propios']}
        alturas={[
          {desde: T.el, hasta: T.din, y: 1520},
          {desde: T.din, hasta: T.miren, y: 1560},
          {desde: T.miren, hasta: T.toma, y: 1600},
          {desde: T.toma, hasta: T.todo, y: 1560},
          {desde: T.todo, hasta: T.ademas, y: 1440},
          {desde: T.ademas, hasta: 999, y: 1500},
        ]}
      />
      <Audio src={staticFile('crudos/53-voz.wav')} />
      <Sonidos sonidos={SONIDOS} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};
