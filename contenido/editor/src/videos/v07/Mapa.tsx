// El mapa del #07: dibujado, con los colores de Google Maps en modo oscuro (medidos en la captura de Pedro).
// No sale de la captura: al borrarle los nombres y puntajes reales quedaba manchado. Acá no hay ningún dato
// de un local de verdad: las calles son una grilla inventada y los pines llevan puntajes inventados.
import React, {useMemo} from 'react';
import {AbsoluteFill} from 'remotion';
import {FUENTE} from '../../coloz/marca';

export type Camara = {cx: number; cy: number; z: number}; // qué punto del mapa queda en el centro, y el zoom

const C = {
  fondo: '#162640',
  calle: '#3C556F',
  borde: '#0A121E',
  avenida: '#566C84',
  verde: '#388838',
  naranja: '#F2A33A',
  plaza: '#0D4B55',
  plazaLinea: '#1B6A73',
  pastilla: '#586070',
  pin: '#E8605A',
};

// Dos familias de calles casi perpendiculares, torcidas como en la captura.
const rad = (g: number) => (g * Math.PI) / 180;
const U1 = [Math.cos(rad(55)), Math.sin(rad(55))];
const N1 = [-U1[1], U1[0]];
const U2 = [Math.cos(rad(-32)), Math.sin(rad(-32))];
const N2 = [-U2[1], U2[0]];
const azar = (k: number, s: number) => {
  const v = Math.sin(k * 12.9898 + s * 78.233) * 43758.5453;
  return v - Math.floor(v) - 0.5;
};
const A = (k: number) => k * 96 + azar(k, 1) * 16; // las cuadras no miden todas lo mismo
const B = (m: number) => m * 84 + azar(m, 2) * 13;
const DET = N1[0] * N2[1] - N1[1] * N2[0];

// La esquina de la calle k con la calle m.
export const cruce = (k: number, m: number): [number, number] => {
  const a = A(k);
  const b = B(m);
  return [(a * N2[1] - N1[1] * b) / DET, (N1[0] * b - a * N2[0]) / DET];
};
// Un punto adentro de la manzana (k, m): fk y fm van de 0 a 1.
export const enManzana = (k: number, m: number, fk: number, fm: number): [number, number] => {
  const p00 = cruce(k, m);
  const p10 = cruce(k + 1, m);
  const p01 = cruce(k, m + 1);
  const p11 = cruce(k + 1, m + 1);
  const arriba = [p00[0] + (p10[0] - p00[0]) * fk, p00[1] + (p10[1] - p00[1]) * fk];
  const abajo = [p01[0] + (p11[0] - p01[0]) * fk, p01[1] + (p11[1] - p01[1]) * fk];
  return [arriba[0] + (abajo[0] - arriba[0]) * fm, arriba[1] + (abajo[1] - arriba[1]) * fm];
};
// La manzana que queda más cerca de un punto del mapa, y un lugar sobre su vereda.
export const vereda = (x: number, y: number): [number, number] => {
  const k = Math.floor((x * N1[0] + y * N1[1]) / 96);
  const m = Math.floor((x * N2[0] + y * N2[1]) / 84);
  return enManzana(k, m, 0.5, 0.16);
};

const K = Array.from({length: 61}, (_, i) => i - 30);
const AVENIDAS_1 = [-5, 4]; // con el borde verde de las avenidas grandes
const AVENIDA_2 = 7; // una transversal más ancha
const PLAZAS: [number, number, number, number][] = [
  // [k, m, cuántas manzanas de ancho, de alto]
  [-3, -5, 1, 1],
  [2, 5, 1, 1],
  [-8, 3, 1, 1],
  [6, -9, 2, 3],
  [1, -11, 1, 1],
  [-2, 11, 1, 1],
];

const recta = (n: number[], u: number[], d: number) => {
  const x = n[0] * d;
  const y = n[1] * d;
  return {x1: x - u[0] * 4000, y1: y - u[1] * 4000, x2: x + u[0] * 4000, y2: y + u[1] * 4000};
};

export const Mapa: React.FC<{
  cam: Camara;
  cuadra?: number; // 0 a 1: cuánto se dibujó el contorno dorado de la cuadra de las dos heladerías
  cuadraOpacidad?: number;
}> = ({cam, cuadra = 0, cuadraOpacidad = 1}) => {
  const fijo = useMemo(() => {
    const calles = [...K.map((k) => recta(N1, U1, A(k))), ...K.map((m) => recta(N2, U2, B(m)))];
    const plazas = PLAZAS.map(([k, m, w, h]) => [cruce(k, m), cruce(k + w, m), cruce(k + w, m + h), cruce(k, m + h)].map((p) => p.join(',')).join(' '));
    return (
      <>
        {plazas.map((p, i) => (
          <polygon key={i} points={p} fill={C.plaza} stroke={C.plazaLinea} strokeWidth={2} />
        ))}
        {calles.map((l, i) => (
          <line key={`b${i}`} {...l} stroke={C.borde} strokeWidth={8.4} />
        ))}
        {calles.map((l, i) => (
          <line key={`c${i}`} {...l} stroke={C.calle} strokeWidth={5.6} />
        ))}
        <line {...recta(N2, U2, B(AVENIDA_2))} stroke={C.borde} strokeWidth={15} />
        <line {...recta(N2, U2, B(AVENIDA_2))} stroke={C.calle} strokeWidth={12} />
        {AVENIDAS_1.map((k) => {
          const l = recta(N1, U1, A(k));
          return (
            <g key={k}>
              <line {...l} stroke={C.borde} strokeWidth={25} />
              <line {...l} stroke={C.verde} strokeWidth={22} />
              <line {...l} stroke={C.avenida} strokeWidth={13} />
              {/* Unos tramos con tránsito, como en la captura. */}
              {[-3, 2, 6].map((m) => {
                const [x, y] = cruce(k, m);
                const lado = k < 0 ? 8.7 : -8.7;
                return (
                  <line
                    key={m}
                    x1={x + N1[0] * lado}
                    y1={y + N1[1] * lado}
                    x2={x + N1[0] * lado + U1[0] * 34}
                    y2={y + N1[1] * lado + U1[1] * 34}
                    stroke={C.naranja}
                    strokeWidth={4.6}
                  />
                );
              })}
            </g>
          );
        })}
      </>
    );
  }, []);

  const manzana = [cruce(0, 0), cruce(1, 0), cruce(1, 1), cruce(0, 1)];
  const largo = manzana.reduce((s, p, i) => s + Math.hypot(manzana[(i + 1) % 4][0] - p[0], manzana[(i + 1) % 4][1] - p[1]), 0);

  return (
    <AbsoluteFill style={{backgroundColor: C.fondo}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute'}}>
        <g transform={`translate(540 960) scale(${cam.z}) translate(${-cam.cx} ${-cam.cy})`}>
          {fijo}
          {cuadra > 0 ? (
            <polygon
              points={manzana.map((p) => p.join(',')).join(' ')}
              fill="rgba(221,168,80,0.14)"
              fillOpacity={cuadra * cuadraOpacidad}
              stroke="#DDA850"
              strokeWidth={3.2}
              strokeLinejoin="round"
              strokeDasharray={largo}
              strokeDashoffset={largo * (1 - cuadra)}
              opacity={cuadraOpacidad}
            />
          ) : null}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// De un punto del mapa a su lugar en la pantalla.
export const aPantalla = (cam: Camara, [x, y]: [number, number]): [number, number] => [540 + (x - cam.cx) * cam.z, 960 + (y - cam.cy) * cam.z];

const Helado: React.FC<{color: string}> = ({color}) => (
  <svg width={30} height={30} viewBox="0 0 24 24">
    <path d="M5 10.4a7 7 0 0 1 14 0z" fill={color} />
    <path d="M6.6 12h10.8L12 22z" fill={color} />
  </svg>
);

export type PinDatos = {
  en: [number, number]; // lugar en el mapa
  puntaje: string;
  cae: number; // segundo en que cae
  nuestro?: boolean; // una de las dos heladerías del ejemplo: va destacada, como la elegida en Maps
  nombre?: string;
  frase?: string[]; // la opinión que Maps muestra debajo del nombre
  arriba?: boolean; // el nombre va arriba del pin (cuando abajo tiene otro pin pegado)
};

// Los pines van sobre el mapa pero no se agrandan con él, igual que en Google Maps.
export const Pines: React.FC<{cam: Camara; pines: PinDatos[]; t: number; p: (cae: number) => number; opacidad?: number}> = ({cam, pines, t, p, opacidad = 1}) => {
  const escala = 0.98 + 0.52 * Math.min(1, Math.max(0, (cam.z - 1) / 2.1));
  return (
    // isolation: los pines se ordenan entre ellos (zIndex) sin pasar por encima de las fichas ni de la lista.
    <AbsoluteFill style={{opacity: opacidad, isolation: 'isolate'}}>
      {pines.map((pin, k) => {
        if (t < pin.cae) return null;
        const [x, y] = aPantalla(cam, pin.en);
        if (x < -200 || x > 1280 || y < -100 || y > 2100) return null;
        const q = p(pin.cae);
        const fondo = pin.nuestro ? '#FCE8E6' : C.pastilla;
        return (
          <div key={k} style={{position: 'absolute', left: x, top: y, zIndex: pin.nuestro ? 2 : 1}}>
            <div
              style={{
                position: 'absolute',
                left: -32,
                top: -78,
                transformOrigin: '32px 78px',
                transform: `translateY(${(1 - q) * -46}px) scale(${escala * (0.2 + 0.8 * q)})`,
                opacity: Math.min(1, q * 3),
              }}
            >
              <div
                style={{
                  height: 64,
                  borderRadius: 32,
                  background: fondo,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '0 20px 0 6px',
                  boxShadow: '0 4px 14px rgba(0,0,0,0.45)',
                  fontFamily: FUENTE,
                  fontWeight: 650,
                  fontSize: 33,
                  color: pin.nuestro ? '#C5221F' : '#FFFFFF',
                  whiteSpace: 'nowrap',
                }}
              >
                <div style={{width: 52, height: 52, borderRadius: 26, background: pin.nuestro ? '#EA4335' : C.pin, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <Helado color={pin.nuestro ? '#FFFFFF' : '#1B1B1B'} />
                </div>
                {pin.puntaje}
              </div>
              <div style={{position: 'absolute', left: 21, top: 60, width: 0, height: 0, borderLeft: '11px solid transparent', borderRight: '11px solid transparent', borderTop: `17px solid ${fondo}`}} />
            </div>
            {pin.nombre ? (
              <div
                style={{
                  position: 'absolute',
                  left: -220,
                  ...(pin.arriba ? {bottom: 78 * escala + 10} : {top: 10}),
                  width: 440,
                  textAlign: 'center',
                  fontFamily: FUENTE,
                  color: '#FFFFFF',
                  WebkitTextStroke: '7px #0E1A2E',
                  paintOrder: 'stroke fill',
                  opacity: Math.max(0, q * 2 - 1),
                  transform: `scale(${escala})`,
                  transformOrigin: pin.arriba ? '50% 100%' : '50% 0',
                }}
              >
                <div style={{fontWeight: 700, fontSize: 36, lineHeight: 1.15}}>{pin.nombre}</div>
                {(pin.frase ?? []).map((f, i) => (
                  <div key={i} style={{fontWeight: 450, fontSize: 28, lineHeight: 1.2}}>
                    {f}
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// El punto azul de "estás acá": el que llega y no es del barrio.
export const Punto: React.FC<{cam: Camara; en: [number, number]; t: number; opacidad: number}> = ({cam, en, t, opacidad}) => {
  const [x, y] = aPantalla(cam, en);
  const late = (t * 1.1) % 1;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: opacidad}}>
      <div
        style={{
          position: 'absolute',
          left: -70,
          top: -70,
          width: 140,
          height: 140,
          borderRadius: 70,
          background: 'rgba(66,133,244,0.35)',
          transform: `scale(${0.35 + late * 0.85})`,
          opacity: 1 - late,
        }}
      />
      <div style={{position: 'absolute', left: -21, top: -21, width: 42, height: 42, borderRadius: 21, background: '#4285F4', border: '6px solid #FFFFFF', boxSizing: 'border-box', boxShadow: '0 3px 12px rgba(0,0,0,0.5)'}} />
    </div>
  );
};
