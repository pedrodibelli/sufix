// Las historias destacadas del perfil (13/11/2026): las portadas iguales de las tres (Clientes, Cómo funciona y
// Preguntas: un ícono dorado de línea sobre el negro de la marca; Instagram muestra el círculo del medio) y la historia
// nueva de Preguntas, "¿Anda con cualquier celular?". 1080 × 1920; cuadros 0 a 2, las portadas; 3, la historia.
// Sacar: npx remotion still src/index-reels.ts feed-destacadas "../Videos/Por subir/Instagram/Feed/Destacadas/<n>.jpg" --frame=<k> --jpeg-quality=95
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {FUENTE, cargarFuente} from '../../coloz/marca';
import {Bloque} from './opciones';

cargarFuente();

const NEGRO = '#0E0E0C';
const ORO = '#DDA850';
const linea = {fill: 'none', stroke: ORO, strokeWidth: 9, strokeLinecap: 'round', strokeLinejoin: 'round'} as const;

// los íconos, dibujados en una caja de 200 × 200
const Local: React.FC = () => (
  <g {...linea}>
    <path d="M30 78 L42 34 H158 L170 78" />
    <path d="M30 78 Q30 98 52 98 Q74 98 74 78 Q74 98 100 98 Q126 98 126 78 Q126 98 148 98 Q170 98 170 78 Z" />
    <path d="M42 98 V170 H158 V98" />
    <path d="M84 170 V128 H116 V170" />
  </g>
);
const Toque: React.FC = () => (
  <g {...linea}>
    <rect x="62" y="30" width="76" height="140" rx="16" />
    <path d="M90 46 H110" />
    <path d="M152 76 Q166 100 152 124" />
    <path d="M166 62 Q188 100 166 138" />
  </g>
);
const Pregunta: React.FC = () => (
  <g {...linea}>
    <path d="M40 40 H160 Q172 40 172 52 V128 Q172 140 160 140 H92 L60 166 V140 H40 Q28 140 28 128 V52 Q28 40 40 40 Z" />
    <path d="M84 74 Q84 58 100 58 Q116 58 116 74 Q116 86 100 92 V104" />
    <circle cx="100" cy="122" r="2" />
  </g>
);

const Portada: React.FC<{icono: React.ReactNode}> = ({icono}) => (
  <AbsoluteFill style={{backgroundColor: NEGRO}}>
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, rgba(221,168,80,0.20) 0%, rgba(221,168,80,0) 32%)'}} />
    <svg viewBox="0 0 200 200" style={{position: 'absolute', left: 540 - 230, top: 960 - 230, width: 460, height: 460}}>
      {icono}
    </svg>
  </AbsoluteFill>
);

// "¿Anda con cualquier celular?": la foto del escaneo arriba y el texto abajo, lejos de las barras de la historia
const Historia: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: NEGRO, fontFamily: FUENTE}}>
    <Img src={staticFile('feed/portadas/47-qr.jpg')} style={{position: 'absolute', left: -108, top: -420, width: 1296, height: 2304}} />
    <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(14,14,12,0) 0px, rgba(14,14,12,0) 900px, ${NEGRO} 1140px)`}} />
    <Bloque
      etiqueta="Preguntas"
      titulo="¿Anda con cualquier celular?"
      bajada="Sí. Los iPhone y casi todos los Android la leen con solo apoyarlo, sin bajar ninguna app. Y si alguno no la lee, escanea el QR y llega al mismo lugar."
      top={1110}
      grande
      tamBajada={44}
    />
  </AbsoluteFill>
);

const CUADROS = [<Portada key="c" icono={<Local />} />, <Portada key="f" icono={<Toque />} />, <Portada key="p" icono={<Pregunta />} />, <Historia key="h" />];
export const CUADROS_DESTACADAS = CUADROS.length;
export const FeedDestacadas: React.FC = () => CUADROS[Math.min(useCurrentFrame(), CUADROS.length - 1)];
