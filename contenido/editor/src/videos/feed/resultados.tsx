// Carrusel "Resultados" para el feed de Instagram (13/11/2026; el plan del feed en contenido/feed-instagram.md). Cómo
// se mide y el caso real de La Casa del Pueblo Bodegón (el dueño dio permiso para mostrar sus números): 553 reseñas y
// 4,5 el 2/10/2026, el día que compró, y 640 y 4,6 el 30/10, "87 en un mes" (lo mismo que muestra la tienda). Las
// marcas de 60 y 90 días todavía no pasaron: van vacías, con su fecha. 1080 × 1440, el cuadro k es la lámina k, con el
// mismo texto de abajo que "Opciones" (Bloque).
// Sacar: for k in 0 1 2 3; do npx remotion still src/index-reels.ts feed-resultados "../Videos/Por subir/Instagram/Feed/Resultados/$((k+1)).jpg" --frame=$k --jpeg-quality=95; done
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {FichaLocal} from '../../coloz/escena';
import {COLOR, FUENTE, cargarFuente} from '../../coloz/marca';
import {Bloque} from './opciones';

cargarFuente();

const NEGRO = '#0E0E0C';
const FICHA = {sello: 'CASO REAL', nombre: 'La Casa del Pueblo', rubro: 'Bodegón · Ingeniero Maschwitz'};

// una foto del bodegón (1080 × 1920) corrida hacia arriba, y oscurecida si lleva algo encima
const Foto: React.FC<{archivo: string; top: number; oscura?: boolean}> = ({archivo, top, oscura}) => (
  <Img
    src={staticFile(`bodegon/${archivo}.jpg`)}
    style={{position: 'absolute', left: 0, top, width: 1080, height: 1920, filter: oscura ? 'brightness(0.36) saturate(0.9)' : undefined}}
  />
);
const Degrade: React.FC = () => <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(14,14,12,0) 0px, rgba(14,14,12,0) 820px, ${NEGRO} 1060px)`}} />;
const Verde: React.FC<{children: React.ReactNode}> = ({children}) => <span style={{color: COLOR.verde}}>{children}</span>;

// La línea del seguimiento: el día que compró, los 30 días (medidos) y los 60 y 90 (todavía no)
const MARCAS: {dias: string; resenas?: number; fecha: string; color?: string}[] = [
  {dias: 'Día 0', resenas: 553, fecha: '2 oct'},
  {dias: '30 días', resenas: 640, fecha: '30 oct', color: COLOR.verde},
  {dias: '60 días', fecha: '1 dic'},
  {dias: '90 días', fecha: '31 dic'},
];
const Linea: React.FC = () => {
  const xs = [150, 410, 670, 930];
  const Y = 560;
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <AbsoluteFill style={{background: 'radial-gradient(70% 45% at 50% 42%, rgba(221,168,80,0.16) 0%, rgba(221,168,80,0) 70%)'}} />
      <div style={{position: 'absolute', top: 250, left: 0, right: 0, textAlign: 'center', fontSize: 30, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#8E8C84'}}>
        La Casa del Pueblo
      </div>
      {/* el tramo medido, lleno; el que falta, punteado */}
      <div style={{position: 'absolute', left: xs[0], width: xs[1] - xs[0], top: Y - 3, height: 6, background: COLOR.dorado, borderRadius: 3}} />
      <div style={{position: 'absolute', left: xs[1], width: xs[3] - xs[1], top: Y - 2, height: 0, borderTop: '4px dashed rgba(221,168,80,0.45)'}} />
      {MARCAS.map((m, k) => {
        const hecho = m.resenas !== undefined;
        return (
          <React.Fragment key={k}>
            <div style={{position: 'absolute', left: xs[k] - 130, width: 260, top: Y - 120, textAlign: 'center', fontSize: 38, fontWeight: 800, color: hecho ? '#F2F0EA' : '#8E8C84'}}>{m.dias}</div>
            <div
              style={{
                position: 'absolute',
                left: xs[k] - 26,
                top: Y - 26,
                width: 52,
                height: 52,
                boxSizing: 'border-box',
                borderRadius: 26,
                background: hecho ? (m.color ?? COLOR.dorado) : NEGRO,
                border: `5px solid ${hecho ? (m.color ?? COLOR.dorado) : 'rgba(221,168,80,0.6)'}`,
                boxShadow: hecho ? `0 0 34px ${m.color ?? COLOR.dorado}88` : undefined,
              }}
            />
            <div style={{position: 'absolute', left: xs[k] - 130, width: 260, top: Y + 56, textAlign: 'center', fontSize: 64, fontWeight: 800, color: m.color ?? (hecho ? '#F2F0EA' : '#5A5852')}}>
              {hecho ? m.resenas : '—'}
            </div>
            <div style={{position: 'absolute', left: xs[k] - 130, width: 260, top: Y + 142, textAlign: 'center', fontSize: 30, fontWeight: 500, color: '#8E8C84'}}>{m.fecha}</div>
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};

type Lamina = {arriba: React.ReactNode; etiqueta: string; titulo: React.ReactNode; bajada: string; portada?: boolean};
const LAMINAS: Lamina[] = [
  {
    arriba: <Foto archivo="exhibidor" top={-470} />,
    etiqueta: 'Resultados · caso real',
    titulo: (
      <>
        <Verde>+87 reseñas</Verde>
        <br />
        en un mes
      </>
    ),
    bajada: 'La Casa del Pueblo, bodegón de Ingeniero Maschwitz',
    portada: true,
  },
  {
    arriba: (
      <>
        <Foto archivo="barra" top={-300} oscura />
        <FichaLocal x={55} y={380} {...FICHA} puntaje={4.5} resenas={553} />
      </>
    ),
    etiqueta: '01 · 2 de octubre',
    titulo: '553 reseñas y 4,5 estrellas',
    bajada: 'Así estaba en Google el día que puso las placas',
  },
  {
    arriba: (
      <>
        <Foto archivo="mesas" top={-420} oscura />
        <FichaLocal x={55} y={300} {...FICHA} puntaje={4.6} resenas={640} enfasisResenas={0.5} colorResenas={COLOR.verde} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center', fontFamily: FUENTE, fontSize: 150, fontWeight: 800, lineHeight: 1, color: COLOR.verde, textShadow: '0 10px 40px rgba(0,0,0,0.6)'}}>
          +87
        </div>
      </>
    ),
    etiqueta: '02 · 30 de octubre',
    titulo: '640 reseñas y 4,6 estrellas',
    bajada: '87 reseñas nuevas en un mes, y subió el puntaje',
  },
  {
    arriba: <Linea />,
    etiqueta: '03 · En cada local',
    titulo: 'A los 30, 60 y 90 días',
    bajada: 'Contamos las reseñas el día que instalás, volvemos a medir y te mandamos cuántas sumaste, sin costo',
  },
];
export const CUADROS_RESULTADOS = LAMINAS.length;

export const FeedResultados: React.FC = () => {
  const l = LAMINAS[Math.min(useCurrentFrame(), LAMINAS.length - 1)];
  return (
    <AbsoluteFill style={{backgroundColor: NEGRO, fontFamily: FUENTE}}>
      {l.arriba}
      <Degrade />
      <Bloque etiqueta={l.etiqueta} titulo={l.titulo} bajada={l.bajada} top={l.portada ? 1040 : 1070} grande={l.portada} />
    </AbsoluteFill>
  );
};
