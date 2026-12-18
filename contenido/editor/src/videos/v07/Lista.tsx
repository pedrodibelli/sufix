// El buscador y la lista de resultados, con el aspecto de Google Maps y heladerías inventadas.
import React from 'react';
import {COLOR, FUENTE} from '../../coloz/marca';
import {Estrellas} from './Ficha';
import {coma} from './util';

export const Buscador: React.FC<{y: number; texto: string; cursor: boolean}> = ({y, texto, cursor}) => (
  <div
    style={{
      position: 'absolute',
      left: 55,
      top: y,
      width: 970,
      height: 104,
      boxSizing: 'border-box',
      borderRadius: 52,
      background: '#1F1F20',
      border: '2px solid #3C3C3F',
      boxShadow: '0 14px 40px rgba(0,0,0,0.6)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 38px',
      gap: 24,
      fontFamily: FUENTE,
      fontSize: 47,
      fontWeight: 500,
      color: '#E3E3E3',
    }}
  >
    <svg width={44} height={44} viewBox="0 0 24 24" fill="none" stroke="#9AA0A6" strokeWidth={2.4} strokeLinecap="round">
      <circle cx={10.5} cy={10.5} r={6.5} />
      <path d="M15.5 15.5L21 21" />
    </svg>
    <div style={{flex: 1, display: 'flex', alignItems: 'center'}}>
      {texto}
      <div style={{width: 4, height: 54, marginLeft: 4, background: '#8AB4F8', opacity: cursor ? 1 : 0}} />
    </div>
    <svg width={40} height={40} viewBox="0 0 24 24" fill="none" stroke="#C4C7C5" strokeWidth={2.2} strokeLinecap="round">
      <path d="M5 5l14 14M19 5L5 19" />
    </svg>
  </div>
);

// [nombre, puntaje, reseñas], de más a menos reseñas. Las ocho primeras quedan arriba de la del mejor helado;
// las demás son las que se le siguen poniendo arriba.
const OTRAS: [string, number, number][] = [
  ['Brisamar', 4.3, 600],
  ['Frioletto', 4.4, 512],
  ['Cremolina', 4.2, 431],
  ['Nevadito', 4.5, 390],
  ['Gelatuco', 4.1, 344],
  ['Dulcenube', 4.6, 287],
  ['Polarcito', 4.0, 203],
  ['Glacito', 4.4, 158],
  ['Vainillón', 4.2, 131],
  ['Cremucho', 4.5, 97],
  ['Heladix', 4.1, 76],
  ['Nievecita', 4.3, 58],
  ['Bochita', 4.0, 41],
  ['Friolín', 4.4, 35],
  ['Cucuruchón', 4.2, 29],
  ['Paletón', 4.1, 26],
];
const MONTE: [string, number, number] = ['Monteluna', 4.9, 23];
const FILA = 154;

const Fila: React.FC<{
  puesto: number;
  datos: [string, number, number];
  y: number;
  tipo?: 'primera' | 'monte';
  resaltado?: number;
  rojo?: number;
  salto?: number; // 0 a 1: el número de puesto recién cambió
}> = ({puesto, datos: [nombre, puntaje, resenas], y, tipo, resaltado = 0, rojo = 0, salto = 0}) => {
  const monte = tipo === 'monte';
  return (
    <div style={{position: 'absolute', left: 0, top: y, width: 970, height: FILA, boxSizing: 'border-box', borderBottom: '2px solid #262626'}}>
      {tipo === 'primera' ? (
        <div style={{position: 'absolute', inset: '7px 132px 7px 2px', borderRadius: 28, border: `4px solid ${COLOR.verde}`, background: 'rgba(74,222,128,0.10)', opacity: resaltado, transform: `scale(${0.96 + 0.04 * resaltado})`}} />
      ) : null}
      {monte ? (
        <div style={{position: 'absolute', inset: '7px 132px 7px 2px', borderRadius: 28, border: `4px solid ${COLOR.rojo}`, background: `rgba(240,86,74,${0.08 + 0.2 * rojo})`, boxShadow: `0 0 ${50 * rojo}px ${12 * rojo}px rgba(240,86,74,0.55)`}} />
      ) : null}
      <div
        style={{
          position: 'absolute',
          left: 22,
          top: 43,
          width: 68,
          height: 68,
          borderRadius: 34,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 750,
          fontSize: puesto > 9 ? 31 : 35,
          background: monte ? COLOR.rojo : tipo === 'primera' && resaltado > 0.5 ? COLOR.verde : '#2C2C2E',
          color: monte ? '#FFFFFF' : tipo === 'primera' && resaltado > 0.5 ? COLOR.negro : '#E3E3E3',
          transform: `scale(${1 + 0.45 * salto})`,
        }}
      >
        {puesto}
      </div>
      <div style={{position: 'absolute', left: 114, top: 14, fontSize: 45, lineHeight: '56px', fontWeight: 600, color: '#E3E3E3', whiteSpace: 'nowrap'}}>{nombre}</div>
      <div style={{position: 'absolute', left: 114, top: 72, height: 38, display: 'flex', alignItems: 'center', gap: 12, fontSize: 31, color: '#ABABAB', whiteSpace: 'nowrap'}}>
        {coma(puntaje)}
        <Estrellas valor={puntaje} tam={28} />
        <span style={monte ? {color: COLOR.rojo, fontWeight: 750} : tipo === 'primera' && resaltado > 0.5 ? {color: COLOR.verde, fontWeight: 750} : undefined}>({resenas})</span>
      </div>
      <div style={{position: 'absolute', left: 114, top: 110, fontSize: 27, color: '#9AA0A6', whiteSpace: 'nowrap'}}>
        Heladería · <span style={{color: '#87D292'}}>Abierto</span>
      </div>
    </div>
  );
};

export const Lista: React.FC<{
  top: number; // borde de arriba de la hoja, en pantalla
  s: number; // cuántas filas se corrió la lista
  resaltado: number; // 0 a 1: la primera, marcada
  toque: number; // 0 a 1: el dedo toca la primera
  puesto: number; // en qué puesto está la del mejor helado
  salto: number;
  rojo: number;
  flecha: number; // 0 a 1: la flecha de "más abajo"
  rebote: number; // px que baja la flecha
  aviso: number; // 0 a 1: el renglón de lo que dice Google
}> = ({top, s, resaltado, toque, puesto, salto, rojo, flecha, rebote, aviso}) => {
  const fija = s >= 6; // desde acá la del mejor helado queda en la tercera fila y las de arriba siguen pasando
  const desde = Math.max(0, Math.floor(s) - 1);
  const filas: number[] = [];
  for (let k = desde; k <= Math.floor(s) + 3; k++) filas.push(k);
  return (
    <div style={{position: 'absolute', left: 0, top, width: 1080, height: 1920 - top + 80, background: '#131313', borderRadius: '46px 46px 0 0', boxShadow: '0 -24px 70px rgba(0,0,0,0.6)', fontFamily: FUENTE}}>
      <div style={{position: 'absolute', left: 480, top: 20, width: 120, height: 9, borderRadius: 5, background: '#5E5E5E'}} />
      <div style={{position: 'absolute', left: 78, top: 42, display: 'flex', alignItems: 'baseline', gap: 22, whiteSpace: 'nowrap'}}>
        <span style={{fontSize: 42, fontWeight: 650, color: '#E3E3E3'}}>Resultados</span>
        <span style={{fontSize: 29, fontWeight: 750, letterSpacing: '0.2em', color: COLOR.dorado}}>EJEMPLO</span>
      </div>
      <div style={{position: 'absolute', left: 78, top: 98, fontSize: 29, color: '#B4B8BC', whiteSpace: 'nowrap', opacity: aviso}}>
        Google: las reseñas y el puntaje influyen en el orden
      </div>
      <div style={{position: 'absolute', left: 55, top: 140, width: 970, height: FILA * (fija ? 2 : 3), overflow: 'hidden'}}>
        {filas.map((k) => {
          const esMonte = !fija && k === 8;
          if (k > 8 && !fija) return null;
          return (
            <Fila
              key={k}
              puesto={k + 1}
              datos={esMonte ? MONTE : OTRAS[k % OTRAS.length]}
              y={(k - s) * FILA}
              tipo={esMonte ? 'monte' : k === 0 ? 'primera' : undefined}
              resaltado={resaltado}
              rojo={rojo}
            />
          );
        })}
        {toque > 0 && toque < 1 ? (
          <div
            style={{
              position: 'absolute',
              left: 420 - 170,
              top: FILA / 2 - 170,
              width: 340,
              height: 340,
              borderRadius: 170,
              background: 'rgba(255,255,255,0.5)',
              transform: `scale(${0.15 + toque * 0.85})`,
              opacity: (1 - toque) ** 1.5,
            }}
          />
        ) : null}
      </div>
      {fija ? (
        <div style={{position: 'absolute', left: 55, top: 140 + FILA * 2, width: 970, height: FILA}}>
          <Fila puesto={puesto} datos={MONTE} y={0} tipo="monte" rojo={rojo} salto={salto} />
          {flecha > 0 ? (
            <svg width={110} height={130} viewBox="0 0 110 130" style={{position: 'absolute', left: 620, top: 6 + rebote, opacity: flecha, transform: `scale(${0.5 + 0.5 * flecha})`}}>
              <path d="M55 8v92M16 66l39 44 39-44" fill="none" stroke={COLOR.rojo} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : null}
        </div>
      ) : null}
    </div>
  );
};
