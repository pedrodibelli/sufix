// Piezas para los videos con animación (desde el #09), para no rehacerlas en cada uno: el fondo, el título del
// arranque, la ficha de un local con el aspecto de Google Maps, el reloj de las adivinanzas y un par de ayudas.
// Los datos de cualquier local son SIEMPRE inventados y la ficha dice "EJEMPLO" (Pedro, 12/10/2026).
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {AMARILLO, Burbuja, Estrellas} from '../videos/v07/Ficha';
import {coma, frena, pulso, rampa, resorte} from '../videos/v07/util';
import {COLOR, FUENTE, LETRAS} from './marca';

export {AMARILLO, Burbuja, Estrellas};
export * from '../videos/v07/util';

// El fondo de las animaciones: el negro de la marca con una luz arriba y una grilla apenas visible que se mueve.
export const Fondo: React.FC<{t: number; tono?: 'azul' | 'dorado' | 'rojo'}> = ({t, tono = 'azul'}) => {
  const luz = tono === 'dorado' ? 'rgba(221,168,80,0.20)' : tono === 'rojo' ? 'rgba(240,86,74,0.18)' : 'rgba(64,110,190,0.30)';
  const corre = (t * 14) % 96;
  return (
    <AbsoluteFill style={{background: '#0B0F18'}}>
      <AbsoluteFill
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.045) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.045) 2px, transparent 2px)',
          backgroundSize: '96px 96px',
          backgroundPosition: `${corre}px ${corre}px`,
        }}
      />
      <AbsoluteFill style={{background: `radial-gradient(90% 46% at 50% 4%, ${luz}, rgba(0,0,0,0) 70%)`}} />
      <AbsoluteFill style={{background: 'radial-gradient(120% 80% at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)'}} />
    </AbsoluteFill>
  );
};

const CONTORNO: React.CSSProperties = {
  fontFamily: FUENTE,
  fontWeight: 800,
  letterSpacing: '-0.01em',
  whiteSpace: 'nowrap',
  WebkitTextStroke: `15px ${COLOR.negro}`,
  paintOrder: 'stroke fill',
  textShadow: '0 10px 26px rgba(0,0,0,0.6)',
};

// El título del arranque: está desde el cuadro 0 (es la portada y lo que se ve al pasar el video). Dos o tres
// renglones; el dorado, más grande. `late`: el segundo en que da un latido (cuando la voz hace la pregunta).
export const TituloGancho: React.FC<{
  t: number;
  // en: el segundo en que entra ese renglón (sin `en`, está desde el cuadro 0). letra: otra letra para ese renglón
  // (#51: 'League Gothic', alta y angosta, para que un renglón largo no se pase de los bordes de TikTok).
  renglones: {texto: string; tam: number; dorado?: boolean; en?: number; letra?: string}[];
  sale: number; // el segundo en que se va
  late?: number;
  y?: number;
}> = ({t, renglones, sale, late, y = 318}) => {
  const entra = rampa(t, 0, 0.3, frena);
  const latido = late === undefined ? 0 : Math.sin(Math.PI * rampa(t, late, late + 0.55, (x) => x));
  const fuera = rampa(t, sale - 0.05, sale + 0.2);
  return (
    <AbsoluteFill style={{alignItems: 'center', opacity: 1 - fuera}}>
      <div style={{position: 'absolute', top: y - fuera * 50, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${(1.1 - 0.1 * entra) * (1 + 0.08 * latido)})`}}>
        {renglones.map((r, k) => {
          const p = r.en === undefined ? 1 : resorte(t, r.en, 12, 220);
          return (
            <div key={k} style={{...CONTORNO, ...(r.letra ? {fontFamily: r.letra, fontWeight: 400, letterSpacing: '0.01em'} : {}), fontSize: r.tam, lineHeight: r.letra ? 0.92 : r.dorado ? 0.98 : 1.05, color: r.dorado ? COLOR.dorado : '#FFFFFF', opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * 24}px) scale(${0.7 + 0.3 * p})`}}>
              {r.texto}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// Un cartel suelto con la letra de los subtítulos (una etiqueta, un número grande).
export const Rotulo: React.FC<{
  x?: number; // centro; 540 por defecto
  y: number; // borde de arriba
  tam: number;
  color?: string;
  p?: number; // 0 a 1: la entrada
  opacidad?: number;
  giro?: number;
  borde?: number;
  children: React.ReactNode;
}> = ({x = 540, y, tam, color = '#FFFFFF', p = 1, opacidad = 1, giro = 0, borde = 13, children}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      ...CONTORNO,
      WebkitTextStroke: `${borde}px ${COLOR.negro}`,
      fontSize: tam,
      lineHeight: 1,
      color,
      opacity: Math.min(1, p * 2.5) * opacidad,
      transform: `translateX(-50%) scale(${0.7 + 0.3 * p}) rotate(${giro}deg)`,
    }}
  >
    {children}
  </div>
);

export const ALTO_FICHA = 348; // en px de la captura (1179 de ancho): hasta el renglón de "Abierto"

// La ficha de un local en Google Maps, con datos inventados. Igual a la del #07 (los botones son recortes de la
// captura de Pedro), pero el rubro y el horario se escriben, así sirve para cualquier negocio.
export const FichaLocal: React.FC<{
  x: number;
  y: number;
  ancho?: number;
  nombre: string;
  rubro: string;
  numero?: number; // el círculo dorado: "el 1", "el 2" (sin número, no va)
  sello?: string; // "EJEMPLO" por defecto; "CASO REAL" solo si los datos son de un cliente de verdad
  detalle?: string; // un solo renglón en lugar del rubro y el horario
  puntaje: number;
  resenas: number;
  enfasisPuntaje?: number; // 0 a 1: el puntaje, más grande y de color
  enfasisResenas?: number; // 0 a 1: la cantidad de reseñas, más grande y de color
  colorPuntaje?: string;
  colorResenas?: string;
  giro?: number;
  opacidad?: number;
  escala?: number;
}> = ({x, y, ancho = 970, nombre, rubro, numero, sello = 'EJEMPLO', detalle, puntaje, resenas, enfasisPuntaje = 0, enfasisResenas = 0, colorPuntaje = COLOR.rojo, colorResenas = COLOR.dorado, giro = 0, opacidad = 1, escala = 1}) => {
  const s = ancho / 1179;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: ancho, height: ALTO_FICHA * s, opacity: opacidad, transform: `rotate(${giro}deg) scale(${escala})`}}>
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 1179,
          height: ALTO_FICHA,
          transform: `scale(${s})`,
          transformOrigin: '0 0',
          background: '#131313',
          borderRadius: 56,
          boxShadow: '0 36px 90px rgba(0,0,0,0.65), 0 0 0 2px rgba(255,255,255,0.07)',
          fontFamily: FUENTE,
        }}
      >
        <div style={{position: 'absolute', left: 530, top: 25, width: 120, height: 9, borderRadius: 5, background: '#5E5E5E'}} />
        <div style={{position: 'absolute', left: 116, top: 12, fontSize: 30, fontWeight: 750, letterSpacing: '0.2em', color: COLOR.dorado}}>{sello}</div>
        <div style={{position: 'absolute', left: 61, top: 60, fontSize: 67, lineHeight: '84px', fontWeight: 500, letterSpacing: '-0.012em', color: '#E3E3E3', whiteSpace: 'nowrap'}}>{nombre}</div>
        <Img src={staticFile('crudos/07-ficha-botones.png')} style={{position: 'absolute', left: 728, top: 52, width: 398, height: 108}} />
        <div style={{position: 'absolute', left: 63, top: 160, height: 48, display: 'flex', alignItems: 'center', fontSize: 43, color: '#ABABAB', whiteSpace: 'nowrap'}}>
          <div
            style={{
              width: 75,
              transformOrigin: '0 50%',
              transform: `scale(${1 + 0.9 * enfasisPuntaje})`,
              color: enfasisPuntaje > 0.02 ? colorPuntaje : '#ABABAB',
              fontWeight: enfasisPuntaje > 0.02 ? 800 : 400,
              zIndex: 2,
            }}
          >
            {coma(puntaje)}
          </div>
          <div style={{marginLeft: 92 * enfasisPuntaje}}>
            <Estrellas valor={puntaje} tam={37} paso={41.5} />
          </div>
          <div
            style={{
              marginLeft: 15,
              transformOrigin: '0 50%',
              transform: `scale(${1 + 0.62 * enfasisResenas})`,
              color: enfasisResenas > 0.02 ? colorResenas : '#ABABAB',
              fontWeight: enfasisResenas > 0.02 ? 750 : 400,
            }}
          >
            ({resenas.toLocaleString('es-AR')})
          </div>
        </div>
        <div style={{position: 'absolute', left: 63, top: 224, fontSize: 43, lineHeight: '52px', color: '#ABABAB', whiteSpace: 'nowrap'}}>{detalle ?? rubro}</div>
        {detalle ? null : (
          <div style={{position: 'absolute', left: 63, top: 278, fontSize: 43, lineHeight: '52px', color: '#ABABAB', whiteSpace: 'nowrap'}}>
            <span style={{color: '#81C995'}}>Abierto</span> · Cierra a las 23:00
          </div>
        )}
      </div>
      <div
        style={{
          position: 'absolute',
          left: -20,
          top: -28,
          width: 86,
          height: 86,
          borderRadius: 43,
          display: numero === undefined ? 'none' : 'flex',
          background: COLOR.dorado,
          color: COLOR.negro,
          fontFamily: FUENTE,
          fontWeight: 800,
          fontSize: 54,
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

// Los tics de un reloj de tres segundos que arranca en `inicio`: cada vez más seguidos.
export const ticsReloj = (inicio: number) => [0, 0.5, 1, 1.5, 2, 2.25, 2.5, 2.75].map((d) => inicio + d);

// El reloj de las adivinanzas (idea de Pedro en el #07): tres segundos sin voz para que el que mira elija. De
// aguja y sin números; da una vuelta, lo recorrido queda pintado y el último segundo va en rojo. Termina con la
// chicharra en `chicharra`. Va donde irían los subtítulos, que en ese rato no hay.
export const RelojAdivina: React.FC<{t: number; chicharra: number; pregunta?: React.ReactNode; y?: number}> = ({t, chicharra, pregunta, y = 1238}) => {
  const inicio = chicharra - 3;
  const entra = resorte(t, inicio - 0.04, 12, 240);
  const sale = rampa(t, chicharra + 0.2, chicharra + 0.3);
  const avance = Math.min(1, Math.max(0, (t - inicio) / 3));
  const apura = chicharra - t <= 1;
  const tic = Math.max(...ticsReloj(inicio).map((tk) => pulso(t, tk, 0.16)));
  const cero = pulso(t, chicharra, 0.5);
  const color = apura ? COLOR.rojo : COLOR.dorado;
  const R = 100;
  const giro = avance * 360;
  const punta = [125 + R * Math.sin((giro * Math.PI) / 180), 125 - R * Math.cos((giro * Math.PI) / 180)];
  return (
    <AbsoluteFill style={{alignItems: 'center', opacity: Math.min(1, entra * 2) * (1 - sale)}}>
      {pregunta ? (
        <div style={{position: 'absolute', top: y, ...CONTORNO, WebkitTextStroke: `12px ${COLOR.negro}`, fontSize: 78, lineHeight: 1, color: '#FFFFFF', transform: `scale(${0.6 + 0.4 * entra})`}}>{pregunta}</div>
      ) : null}
      <div
        style={{
          position: 'absolute',
          top: y + 98,
          width: 250,
          height: 250,
          transform: `translateX(${Math.sin((t - chicharra) * 70) * 18 * cero}px) scale(${(0.4 + 0.6 * entra) * (1 + 0.07 * tic + 0.2 * cero)})`,
        }}
      >
        <svg width={250} height={250} viewBox="0 0 250 250" style={{position: 'absolute', filter: 'drop-shadow(0 14px 30px rgba(0,0,0,0.6))'}}>
          <circle cx={125} cy={125} r={119} fill="rgba(14,14,12,0.95)" stroke={color} strokeWidth={7} />
          {avance >= 0.999 ? (
            <circle cx={125} cy={125} r={R} fill={color} fillOpacity={0.42} />
          ) : avance > 0.002 ? (
            <path d={`M125 125 L125 ${125 - R} A${R} ${R} 0 ${giro > 180 ? 1 : 0} 1 ${punta[0]} ${punta[1]} Z`} fill={color} fillOpacity={0.3} />
          ) : null}
          {Array.from({length: 12}, (_, k) => (
            <line key={k} x1={125} y1={k % 3 ? 21 : 17} x2={125} y2={k % 3 ? 33 : 39} stroke="#FFFFFF" strokeOpacity={k % 3 ? 0.45 : 0.9} strokeWidth={k % 3 ? 4 : 6} strokeLinecap="round" transform={`rotate(${k * 30} 125 125)`} />
          ))}
          <line x1={125} y1={141} x2={125} y2={40} stroke={apura ? COLOR.rojo : '#FFFFFF'} strokeWidth={11} strokeLinecap="round" transform={`rotate(${giro} 125 125)`} />
          <circle cx={125} cy={125} r={15} fill={color} />
          <circle cx={125} cy={125} r={5} fill={COLOR.negro} />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// Una estrella suelta (para grillas y filas).
const TRAZO_ESTRELLA = 'M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z';
export const Estrella: React.FC<{x: number; y: number; tam: number; color?: string; opacidad?: number; escala?: number}> = ({x, y, tam, color = AMARILLO, opacidad = 1, escala = 1}) => (
  <svg width={tam} height={tam} viewBox="1.5 1.5 21 21" style={{position: 'absolute', left: x, top: y, opacity: opacidad, transform: `scale(${escala})`}}>
    <path d={TRAZO_ESTRELLA} fill={color} />
  </svg>
);

// Una palabra en la letra manuscrita de la marca (para una aclaración chica, torcida).
export const Mano: React.FC<{x: number; y: number; tam: number; color?: string; giro?: number; opacidad?: number; children: React.ReactNode}> = ({x, y, tam, color = '#FFFFFF', giro = -4, opacidad = 1, children}) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: LETRAS.mano, fontSize: tam, lineHeight: 1, color, opacity: opacidad, transform: `rotate(${giro}deg)`, whiteSpace: 'nowrap', textShadow: '0 4px 14px rgba(0,0,0,0.7)'}}>{children}</div>
);

// Una etiqueta con tilde verde o cruz roja (las ventajas y los problemas de una lista). `p`: 0 a 1, la entrada.
export const Etiqueta: React.FC<{
  x?: number; // borde izquierdo; si no se pasa, va centrada
  y: number;
  texto: React.ReactNode;
  marca: 'si' | 'no' | 'nada';
  p: number;
  tam?: number;
  opacidad?: number;
  giro?: number;
}> = ({x, y, texto, marca, p, tam = 54, opacidad = 1, giro = 0}) => {
  const color = marca === 'si' ? COLOR.verde : marca === 'no' ? COLOR.rojo : COLOR.dorado;
  return (
    <div style={{position: 'absolute', left: x ?? 0, right: x === undefined ? 0 : undefined, top: y, display: 'flex', justifyContent: x === undefined ? 'center' : 'flex-start', opacity: Math.min(1, p * 2.5) * opacidad}}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: tam * 0.36,
          padding: `${tam * 0.3}px ${tam * 0.56}px ${tam * 0.3}px ${tam * 0.36}px`,
          background: 'rgba(14,14,12,0.94)',
          border: `4px solid ${color}`,
          borderRadius: tam * 0.56,
          boxShadow: '0 16px 40px rgba(0,0,0,0.55)',
          fontFamily: FUENTE,
          fontWeight: 800,
          fontSize: tam,
          lineHeight: 1.05,
          letterSpacing: '-0.01em',
          color: '#FFFFFF',
          whiteSpace: 'nowrap',
          transform: `translateY(${(1 - p) * 46}px) scale(${0.7 + 0.3 * p}) rotate(${giro}deg)`,
        }}
      >
        {marca === 'nada' ? null : (
          <svg width={tam * 0.92} height={tam * 0.92} viewBox="0 0 24 24" style={{flexShrink: 0}}>
            <circle cx={12} cy={12} r={12} fill={color} />
            {marca === 'si' ? (
              <path d="M6.2 12.6l3.7 3.7 7.9-8.1" fill="none" stroke={COLOR.negro} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
            ) : (
              <path d="M7.4 7.4l9.2 9.2M16.6 7.4l-9.2 9.2" fill="none" stroke={COLOR.negro} strokeWidth={3.2} strokeLinecap="round" />
            )}
          </svg>
        )}
        <span>{texto}</span>
      </div>
    </div>
  );
};

// El encabezado de un punto de una lista: el número en un círculo dorado y el nombre, con la letra de los subtítulos.
export const Encabezado: React.FC<{numero: number; texto: string; p: number; y?: number; dorado?: boolean; tam?: number}> = ({numero, texto, p, y = 330, dorado = false, tam = 84}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 26, opacity: Math.min(1, p * 2.5), transform: `translateY(${(1 - p) * -40}px) scale(${0.8 + 0.2 * p})`}}>
    <div style={{width: tam * 1.3, height: tam * 1.3, borderRadius: tam, background: COLOR.dorado, color: COLOR.negro, fontFamily: FUENTE, fontWeight: 800, fontSize: tam * 0.9, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 28px rgba(0,0,0,0.55)', flexShrink: 0}}>{numero}</div>
    <div style={{...CONTORNO, fontSize: tam, lineHeight: 1, color: dorado ? COLOR.dorado : '#FFFFFF'}}>{texto}</div>
  </div>
);

// El panel del revendedor, dibujado (no es una captura: se muestra QUÉ hace, no cómo es por dentro). Los números
// son de ejemplo y lo dice. `p`: 0 a 1, cuánto crecieron las barras.
export const PanelCelu: React.FC<{x: number; y: number; ancho?: number; p: number; filas?: [string, number][]; resaltada?: number}> = ({
  x,
  y,
  ancho = 640,
  p,
  filas = [
    ['Café La Esquina', 41],
    ['Barbería Norte', 36],
    ['Heladería Sol', 29],
  ],
  resaltada = -1,
}) => {
  const s = ancho / 640;
  const barras = [5, 8, 6, 11, 9, 14, 12, 16, 13, 19, 17, 22];
  const total = filas.reduce((n, f) => n + f[1], 0);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 640, height: 1140, transform: `scale(${s})`, transformOrigin: '0 0', background: '#0B0B0A', border: '10px solid #2B2A27', borderRadius: 76, boxShadow: '0 40px 100px rgba(0,0,0,0.7)', fontFamily: FUENTE, color: '#F2F0EA', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 230, top: 22, width: 180, height: 34, borderRadius: 20, background: '#000000'}} />
      <div style={{position: 'absolute', left: 44, top: 92, fontSize: 26, fontWeight: 750, letterSpacing: '0.2em', color: COLOR.dorado}}>DATOS DE EJEMPLO</div>
      <div style={{position: 'absolute', left: 44, top: 138, fontSize: 52, fontWeight: 650, letterSpacing: '-0.03em'}}>Tus carteles</div>
      <div style={{position: 'absolute', left: 44, top: 222, fontSize: 132, lineHeight: 1, fontWeight: 650, letterSpacing: '-0.04em', color: COLOR.dorado}}>{Math.round(total * p)}</div>
      <div style={{position: 'absolute', left: 44, top: 362, fontSize: 32, color: '#A9A69C'}}>usos en los últimos 30 días</div>
      <div style={{position: 'absolute', left: 44, right: 44, top: 430, height: 250, display: 'flex', alignItems: 'flex-end', gap: 12, borderBottom: '2px solid #2C2B27'}}>
        {barras.map((h, k) => (
          <div key={k} style={{flex: 1, height: `${(h / 22) * 100 * Math.min(1, Math.max(0, p * 1.6 - k * 0.05))}%`, background: k === barras.length - 1 ? COLOR.dorado : '#5A543F', borderRadius: '8px 8px 0 0'}} />
        ))}
      </div>
      {filas.map(([nombre, usos], k) => (
        <div key={nombre} style={{position: 'absolute', left: 34, right: 34, top: 722 + k * 128, height: 108, borderRadius: 26, background: k === resaltada ? 'rgba(221,168,80,0.16)' : '#161614', border: `2px solid ${k === resaltada ? COLOR.dorado : '#2C2B27'}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 30px'}}>
          <div style={{fontSize: 38, fontWeight: 600}}>{nombre}</div>
          <div style={{fontSize: 44, fontWeight: 700, color: COLOR.dorado}}>{Math.round(usos * p)}</div>
        </div>
      ))}
    </div>
  );
};
