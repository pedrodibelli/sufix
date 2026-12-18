import React, {useMemo} from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLOR, FUENTE, normalizar} from './marca';
import {anchoLibre} from './zonas';

// junto: se muestra en el mismo cartel que la palabra anterior ("TARJETAS NFC").
export type Palabra = {text: string; startMs: number; endMs: number; junto?: boolean};
type Pagina = {palabras: Palabra[]; desdeMs: number; hastaMs: number};

const MIN_MS = 130; // menos que esto es un parpadeo: se une a la siguiente
const PAUSA_MS = 250; // en una pausa más larga, el cartel se va

// Comas, puntos y dos puntos no se muestran; los signos de pregunta y exclamación sí.
const limpiar = (s: string) => s.replace(/[.,:;]+$/, '');

// Una palabra por cartel, en pantalla solo mientras se dice (pedido de Pedro: "pam, pam, pam").
const armarPaginas = (palabras: Palabra[]): Pagina[] => {
  const paginas: Pagina[] = [];
  palabras.forEach((w) => {
    const ant = paginas[paginas.length - 1];
    if (ant && (w.junto || w.startMs - ant.desdeMs < MIN_MS)) {
      ant.palabras.push(w);
      ant.hastaMs = w.endMs;
    } else paginas.push({palabras: [w], desdeMs: w.startMs, hastaMs: w.endMs});
  });
  paginas.forEach((pg, k) => {
    const sig = paginas[k + 1];
    const pegada = sig && sig.desdeMs - pg.hastaMs < PAUSA_MS;
    pg.hastaMs = pegada ? sig.desdeMs : pg.hastaMs + 80;
  });
  return paginas;
};

export const Subtitulos: React.FC<{
  palabras: Palabra[];
  doradas: string[];
  y?: number;
  alturas?: {desde: number; hasta: number; y: number}[];
  escala?: number; // 1 = el tamaño de siempre; 0.8 cuando van arriba, cerca de las pestañas de TikTok
  color?: string; // el de la palabra clave: dorado, salvo que el video pida otro (el R2 va en celeste)
}> = ({palabras, doradas, y = 1420, alturas = [], escala = 1, color = COLOR.dorado}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ms = (frame / fps) * 1000;
  const paginas = useMemo(() => armarPaginas(palabras), [palabras]);
  const oro = useMemo(() => new Set(doradas.map(normalizar)), [doradas]);
  const pagina = paginas.find((p) => ms >= p.desdeMs && ms < p.hastaMs);
  if (!pagina) return null;

  const seg = pagina.desdeMs / 1000;
  const altura = alturas.find((a) => seg >= a.desde && seg < a.hasta)?.y ?? y;
  const clave = pagina.palabras.some((w) => oro.has(normalizar(w.text)));
  const desde = Math.round((pagina.desdeMs / 1000) * fps);
  // Entrada seca (3-4 cuadros). La palabra clave con un rebote chico.
  const p = spring({
    frame: frame - desde,
    fps,
    config: clave ? {damping: 11, stiffness: 520} : {damping: 22, stiffness: 600},
  });
  const letras = pagina.palabras.reduce((n, w) => n + limpiar(w.text).length + 1, -1);
  // Al lado de los botones de TikTok el cartel es más angosto: una frase larga no se mete debajo del corazón.
  const base = Math.min(clave ? 118 : 104, anchoLibre(altura - 60, altura + 60) / (letras * 0.66)) * escala;

  return (
    <AbsoluteFill style={{alignItems: 'center'}}>
      <div
        style={{
          position: 'absolute',
          top: altura,
          width: 1000,
          textAlign: 'center',
          fontFamily: FUENTE,
          fontWeight: 800,
          fontSize: base,
          lineHeight: 1,
          letterSpacing: '-0.01em',
          textTransform: 'uppercase',
          whiteSpace: 'nowrap',
          transform: `translateY(-50%) scale(${0.75 + 0.25 * p})`,
        }}
      >
        {pagina.palabras.map((w, k) => (
          <span
            key={k}
            style={{
              margin: '0 0.12em',
              color: oro.has(normalizar(w.text)) ? color : '#FFFFFF',
              WebkitTextStroke: `${13 * escala}px ${COLOR.negro}`,
              paintOrder: 'stroke fill',
              textShadow: '0 8px 22px rgba(0,0,0,0.55)',
            }}
          >
            {limpiar(w.text)}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};
