// La ficha de una heladería en Google Maps, con datos inventados. Los botones, los renglones "Heladería" y
// "Abierto" y la fila de "Cómo llegar" son recortes de la captura de Pedro (crudo-07.mjs → ficha); el nombre,
// las estrellas y las reseñas se escriben acá. Las medidas son las de la captura (1179 px de ancho) y la ficha
// entera se achica al ancho que se pida.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {COLOR, FUENTE} from '../../coloz/marca';
import {coma} from './util';

const ESTRELLA = 'M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z';
export const AMARILLO = '#F5BE4C';

export const Estrellas: React.FC<{valor: number; tam: number; paso?: number}> = ({valor, tam, paso = tam * 1.1}) => {
  const ancho = paso * 4 + tam;
  const entera = Math.floor(valor);
  const lleno = Math.min(ancho, entera * paso + (valor - entera) * tam);
  return (
    <div style={{position: 'relative', width: ancho, height: tam, flexShrink: 0}}>
      {['#5F6367', AMARILLO].map((color, capa) => (
        <div key={capa} style={{position: 'absolute', left: 0, top: 0, height: tam, width: capa ? lleno : ancho, overflow: 'hidden'}}>
          {[0, 1, 2, 3, 4].map((i) => (
            <svg key={i} width={tam} height={tam} viewBox="1.5 1.5 21 21" style={{position: 'absolute', left: i * paso, top: 0}}>
              <path d={ESTRELLA} fill={color} />
            </svg>
          ))}
        </div>
      ))}
    </div>
  );
};

export const ALTO_ENTERA = 518; // hasta abajo de "Cómo llegar"
export const ALTO_COMPACTA = 348; // hasta "Abierto"

export const Ficha: React.FC<{
  x: number;
  y: number;
  ancho?: number;
  alto: number; // en px de la captura
  nombre: string;
  numero: number; // "la primera", "la segunda"
  puntaje: number | null; // null: todavía no se mostró
  resenas: number | null;
  enfasis?: number; // 0 a 1: el número de reseñas, más grande y de color
  color?: string;
  giro?: number;
  opacidad?: number;
  escala?: number;
}> = ({x, y, ancho = 970, alto, nombre, numero, puntaje, resenas, enfasis = 0, color = COLOR.rojo, giro = 0, opacidad = 1, escala = 1}) => {
  const s = ancho / 1179;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: ancho,
        height: alto * s,
        opacity: opacidad,
        transform: `rotate(${giro}deg) scale(${escala})`,
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 1179,
          height: alto,
          transform: `scale(${s})`,
          transformOrigin: '0 0',
          background: '#131313',
          borderRadius: 56,
          overflow: 'hidden',
          boxShadow: '0 36px 90px rgba(0,0,0,0.65), 0 0 0 2px rgba(255,255,255,0.07)',
          fontFamily: FUENTE,
        }}
      >
        <div style={{position: 'absolute', left: 530, top: 25, width: 120, height: 9, borderRadius: 5, background: '#5E5E5E'}} />
        <div style={{position: 'absolute', left: 116, top: 12, fontSize: 30, fontWeight: 750, letterSpacing: '0.2em', color: COLOR.dorado}}>EJEMPLO</div>
        <div style={{position: 'absolute', left: 61, top: 60, fontSize: 67, lineHeight: '84px', fontWeight: 500, letterSpacing: '-0.012em', color: '#E3E3E3', whiteSpace: 'nowrap'}}>{nombre}</div>
        <Img src={staticFile('crudos/07-ficha-botones.png')} style={{position: 'absolute', left: 728, top: 52, width: 398, height: 108}} />
        <div style={{position: 'absolute', left: 63, top: 160, height: 48, display: 'flex', alignItems: 'center', fontSize: 43, color: '#ABABAB', whiteSpace: 'nowrap'}}>
          <div style={{width: 75}}>{puntaje === null ? '' : coma(puntaje)}</div>
          <Estrellas valor={puntaje ?? 0} tam={37} paso={41.5} />
          <div
            style={{
              marginLeft: 15,
              transformOrigin: '0 50%',
              transform: `scale(${1 + 0.62 * enfasis})`,
              color: enfasis > 0.02 ? color : '#ABABAB',
              fontWeight: enfasis > 0.02 ? 750 : 400,
            }}
          >
            ({resenas === null ? '?' : resenas.toLocaleString('es-AR')})
          </div>
        </div>
        <Img src={staticFile('crudos/07-ficha-renglones.png')} style={{position: 'absolute', left: 55, top: 218, width: 555, height: 120}} />
        <Img src={staticFile('crudos/07-ficha-acciones.png')} style={{position: 'absolute', left: 0, top: 364, width: 1179, height: 134}} />
      </div>
      <div
        style={{
          position: 'absolute',
          left: -20,
          top: -28,
          width: 86,
          height: 86,
          borderRadius: 43,
          background: COLOR.dorado,
          color: COLOR.negro,
          fontFamily: FUENTE,
          fontWeight: 800,
          fontSize: 54,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 24px rgba(0,0,0,0.55)',
        }}
      >
        {numero}
      </div>
    </div>
  );
};

// Una opinión, como las tarjetas de reseñas de Maps. Inventada.
export const Burbuja: React.FC<{
  x: number;
  y: number;
  ancho?: number;
  p: number; // 0 a 1: la entrada
  opacidad?: number;
  giro?: number;
  inicial: string;
  color: string;
  autor: string;
  estrellas: number;
  texto: string;
}> = ({x, y, ancho = 780, p, opacidad = 1, giro = 0, inicial, color, autor, estrellas, texto}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: ancho,
      boxSizing: 'border-box',
      display: 'flex',
      alignItems: 'center',
      gap: 22,
      padding: '20px 26px',
      background: '#1F1F1F',
      border: '2px solid #343434',
      borderRadius: 30,
      boxShadow: '0 18px 44px rgba(0,0,0,0.55)',
      fontFamily: FUENTE,
      opacity: Math.min(1, p * 2.5) * opacidad,
      transform: `translateY(${(1 - p) * 60}px) scale(${0.72 + 0.28 * p}) rotate(${giro}deg)`,
    }}
  >
    <div style={{width: 68, height: 68, borderRadius: 34, background: color, color: '#FFFFFF', fontWeight: 700, fontSize: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{inicial}</div>
    <div>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, fontSize: 28, fontWeight: 600, color: '#B8B8B8'}}>
        {autor}
        <Estrellas valor={estrellas} tam={28} />
      </div>
      <div style={{marginTop: 6, fontSize: 38, lineHeight: 1.15, fontWeight: 600, color: '#FFFFFF', whiteSpace: 'nowrap'}}>{texto}</div>
    </div>
  </div>
);
