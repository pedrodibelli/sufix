// Lo 2D propio de "Dos heladerías 3D" (lo demás se comparte con ../dosresto/capas.tsx): las fichas de Google de cada
// heladería (datos inventados, dicen "EJEMPLO"), el reloj de la adivinanza, los pines del ranking, el cucurucho
// dibujado, la placa grande que gira ("es esto") y los destellos.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {FUENTE} from '../../coloz/marca';
import {Estrellas, GEO, ORO, TINTA, sp, tramo} from '../dosresto/capas';

export const VERDE = '#188038';
export const ROJO = '#D93025';

// ---------- La ficha de Google de cada una: los datos a la vista desde que aparece y quietos ----------
// (Pedro, 12/10/2026: con signos de pregunta nadie puede pensar cuál vende más). Lo único que se anima es el número
// de reseñas cuando la voz lo dice: rojo el que pierde, verde el que gana.
export const FichaHelado: React.FC<{numero: number; nombre: string; nota: number; resenas: number; color: string; enfasis: number; ancho?: number; extra?: React.ReactNode; categoria?: string}> = ({numero, nombre, nota, resenas, color, enfasis, ancho = 440, extra, categoria = 'Heladería'}) => {
  const pulso = enfasis > 0 && enfasis < 1 ? Math.sin(enfasis * Math.PI) : 0;
  return (
    <div style={{width: ancho, background: '#FFFFFF', borderRadius: 26, padding: '16px 22px 16px', boxShadow: '0 16px 40px rgba(0,0,0,.22)', fontFamily: FUENTE, position: 'relative', border: enfasis > 0.5 ? `4px solid ${color}` : '4px solid transparent'}}>
      <div style={{position: 'absolute', top: 14, right: 18, fontSize: 15, fontWeight: 700, letterSpacing: '.1em', color: '#9AA0A6'}}>EJEMPLO</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
        <div style={{width: 46, height: 46, borderRadius: 46, background: TINTA, color: '#fff', fontFamily: GEO, fontWeight: 700, fontSize: 27, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{numero}</div>
        <div style={{fontFamily: GEO, fontWeight: 700, fontSize: 34, color: TINTA, letterSpacing: '-0.01em'}}>{nombre}</div>
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: 9, marginTop: 10, fontSize: 27, color: '#5F6368'}}>
        <span style={{fontWeight: 700, color: '#1F1F1F'}}>{nota.toFixed(1).replace('.', ',')}</span>
        <Estrellas llenas={nota} tam={27} />
        <span
          style={{
            display: 'inline-block', fontWeight: 800, fontSize: 30, padding: '2px 12px', borderRadius: 10,
            color: enfasis > 0.3 ? '#FFFFFF' : '#5F6368', background: enfasis > 0.3 ? color : 'transparent',
            transform: `scale(${1 + 0.35 * pulso + 0.06 * Math.min(1, enfasis)})`, transformOrigin: 'left center',
          }}
        >
          ({resenas.toLocaleString('es-AR')})
        </span>
      </div>
      <div style={{fontSize: 21, color: '#5F6368', marginTop: 6}}>
        {categoria} · <span style={{color: VERDE, fontWeight: 600}}>Abierto</span>
        {extra}
      </div>
    </div>
  );
};

// ---------- El reloj de la adivinanza (idea de Pedro, 12/10/2026): tres segundos, sin números ----------
// Arranca arriba, da una vuelta a la derecha y cuando vuelve se terminó; lo recorrido queda pintado y el último
// segundo va en rojo. `desde` es cuando arranca y `cero` cuando suena la chicharra.
export const Reloj: React.FC<{desde: number; cero: number; tics: number[]; top?: number}> = ({desde, cero, tics, top = 1330}) => {
  const frame = useCurrentFrame();
  if (frame < desde - 2 || frame > cero + 12) return null;
  const entra = sp(frame, desde - 2, 12, 240);
  const sale = tramo(frame, cero + 5, cero + 10);
  const avance = Math.min(1, Math.max(0, (frame - desde) / (cero - desde)));
  const apura = cero - frame <= 30;
  const tic = Math.max(0, ...tics.map((tk) => (frame >= tk && frame < tk + 5 ? 1 - (frame - tk) / 5 : 0)));
  const choque = frame >= cero ? Math.max(0, 1 - (frame - cero) / 14) : 0;
  const color = apura ? '#E5483B' : ORO;
  const R = 100;
  const giro = avance * 360;
  const punta = [125 + R * Math.sin((giro * Math.PI) / 180), 125 - R * Math.cos((giro * Math.PI) / 180)];
  return (
    <AbsoluteFill style={{alignItems: 'center', opacity: Math.min(1, entra * 2) * (1 - sale), pointerEvents: 'none'}}>
      <div style={{position: 'absolute', top, width: 250, height: 250, transform: `translateX(${Math.sin((frame - cero) * 2.4) * 18 * choque}px) scale(${(0.4 + 0.6 * entra) * (1 + 0.07 * tic + 0.2 * choque)})`}}>
        <svg width={250} height={250} viewBox="0 0 250 250" style={{position: 'absolute', filter: 'drop-shadow(0 14px 30px rgba(0,0,0,0.35))'}}>
          <circle cx={125} cy={125} r={119} fill="rgba(20,20,20,0.94)" stroke={color} strokeWidth={7} />
          {avance >= 0.999 ? (
            <circle cx={125} cy={125} r={R} fill={color} fillOpacity={0.42} />
          ) : avance > 0.002 ? (
            <path d={`M125 125 L125 ${125 - R} A${R} ${R} 0 ${giro > 180 ? 1 : 0} 1 ${punta[0]} ${punta[1]} Z`} fill={color} fillOpacity={0.3} />
          ) : null}
          {Array.from({length: 12}, (_, k) => (
            <line key={k} x1={125} y1={k % 3 ? 21 : 17} x2={125} y2={k % 3 ? 33 : 39} stroke="#FFFFFF" strokeOpacity={k % 3 ? 0.45 : 0.9} strokeWidth={k % 3 ? 4 : 6} strokeLinecap="round" transform={`rotate(${k * 30} 125 125)`} />
          ))}
          <line x1={125} y1={141} x2={125} y2={40} stroke={apura ? '#E5483B' : '#FFFFFF'} strokeWidth={11} strokeLinecap="round" transform={`rotate(${giro} 125 125)`} />
          <circle cx={125} cy={125} r={15} fill={color} />
          <circle cx={125} cy={125} r={5} fill="#141414" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// "¿1 o 2?" con los números resaltados, arriba del reloj
export const UnoODos: React.FC<{desde: number; hasta: number; top?: number}> = ({desde, hasta, top = 1180}) => {
  const frame = useCurrentFrame();
  if (frame < desde - 1 || frame > hasta + 6) return null;
  const e = sp(frame, desde, 11, 220) * (1 - tramo(frame, hasta, hasta + 6));
  const num = (n: string, k: number) => {
    const late = Math.sin(Math.min(1, Math.max(0, (frame - desde - 6 - k * 4) / 8)) * Math.PI);
    return (
      <span style={{position: 'relative', display: 'inline-block', margin: '0 0.08em', transform: `scale(${1 + 0.15 * late})`}}>
        <span style={{position: 'absolute', left: '-0.14em', right: '-0.14em', top: '0.12em', bottom: '0.04em', background: '#F4E3AE', borderRadius: '0.16em', zIndex: -1}} />
        <span style={{position: 'relative'}}>{n}</span>
      </span>
    );
  };
  return (
    <div style={{position: 'absolute', top, left: 0, right: 0, textAlign: 'center', fontFamily: GEO, fontWeight: 800, fontSize: 92, color: TINTA, letterSpacing: '-0.02em', opacity: Math.min(1, e * 1.5), transform: `scale(${0.6 + e * 0.4})`, isolation: 'isolate'}}>
      <span style={{background: 'rgba(255,255,255,.9)', borderRadius: 30, padding: '4px 30px 10px', boxShadow: '0 10px 30px rgba(0,0,0,.15)'}}>
        ¿{num('1', 0)} o {num('2', 1)}?
      </span>
    </div>
  );
};

// ---------- Un pin de Google Maps con el puesto en la búsqueda ----------
export const PinPuesto: React.FC<{puesto: number; aparece: number; color?: string; tam?: number; nombre?: string; cae?: number; sale?: number}> = ({puesto, aparece, color = '#EA4335', tam = 1, nombre, cae = 0, sale = 99999}) => {
  const frame = useCurrentFrame();
  if (frame < aparece - 1 || frame > sale + 8) return null;
  const e = sp(frame, aparece, 10, 220) * (1 - tramo(frame, sale, sale + 8));
  const w = 70 * tam;
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `translateY(${cae}px) scale(${e})`, transformOrigin: '50% 100%', opacity: Math.min(1, e * 1.5)}}>
      {nombre && (
        <div style={{marginBottom: 4, background: '#FFFFFF', borderRadius: 999, padding: '3px 14px 4px', fontFamily: GEO, fontWeight: 700, fontSize: 24 * Math.max(0.85, tam * 0.8), color: TINTA, whiteSpace: 'nowrap', boxShadow: '0 6px 16px rgba(0,0,0,.18)'}}>{nombre}</div>
      )}
      <svg width={w} height={w * 1.32} viewBox="0 0 24 32" style={{filter: 'drop-shadow(0 6px 10px rgba(0,0,0,.25))'}}>
        <path d="M12 0C5.4 0 0 5.4 0 12c0 9 12 20 12 20s12-11 12-20C24 5.4 18.6 0 12 0z" fill={color} />
        <circle cx="12" cy="11.5" r="7.6" fill="#FFFFFF" />
        <text x="12" y="15" textAnchor="middle" fontFamily={GEO} fontWeight={800} fontSize={puesto > 9 ? 9 : 10.5} fill={TINTA}>
          {puesto}
        </text>
      </svg>
    </div>
  );
};

// ---------- El cucurucho dibujado (como los platos de "Dos restaurantes") ----------
export const Cono: React.FC<{bolas: [string, string]; tam?: number}> = ({bolas, tam = 80}) => (
  <svg width={tam} height={tam * 1.25} viewBox="0 0 80 100">
    <path d="M22 46 L40 96 L58 46 Z" fill="#D9A35B" />
    <path d="M26 52 L54 52 M30 62 L50 62 M33 72 L47 72 M30 48 L46 90 M50 48 L34 90" stroke="#B9823E" strokeWidth="2" />
    <rect x="19" y="42" width="42" height="8" rx="4" fill="#C78F45" />
    <circle cx="40" cy="34" r="17" fill={bolas[0]} />
    <circle cx="40" cy="17" r="13" fill={bolas[1]} />
    <circle cx="44" cy="4.5" r="4" fill="#D63A3A" />
    <circle cx="34" cy="28" r="4" fill="rgba(255,255,255,.35)" />
  </svg>
);
export const IconoCono: React.FC<{desde: number; hasta: number; bolas: [string, string]}> = ({desde, hasta, bolas}) => {
  const frame = useCurrentFrame();
  if (frame < desde - 1 || frame > hasta + 8) return null;
  const e = sp(frame, desde, 11, 200) * (1 - tramo(frame, hasta, hasta + 8));
  return (
    <div style={{opacity: Math.min(1, e * 1.4), transform: `scale(${0.4 + e * 0.6}) translateY(${(1 - e) * 20}px) rotate(${(1 - e) * -12}deg)`, transformOrigin: '50% 100%', background: '#FFFFFF', borderRadius: 26, padding: '8px 12px', boxShadow: '0 10px 26px rgba(0,0,0,.2)'}}>
      <Cono bolas={bolas} tam={64} />
    </div>
  );
};

// ---------- "Es esto": la placa de verdad, grande, que entra girando (QR de ejemplo: lleva a coloznfc.com) ----------
export const PlacaGrande: React.FC<{desde: number; hasta: number; top?: number; lado?: number}> = ({desde, hasta, top = 640, lado = 560}) => {
  const frame = useCurrentFrame();
  if (frame < desde - 1 || frame > hasta + 10) return null;
  const e = sp(frame, desde, 13, 110);
  const s = tramo(frame, hasta, hasta + 10);
  const flota = Math.sin((frame - desde) / 14) * 6;
  const ry = (1 - e) * -200 + Math.sin((frame - desde) / 22) * 9;
  const rx = 8 + Math.cos((frame - desde) / 26) * 4;
  const brillo = tramo(frame, desde + 6, desde + 22) * (1 - tramo(frame, desde + 22, desde + 40));
  return (
    <div style={{position: 'absolute', left: 540 - lado / 2, top: top + flota, width: lado, height: lado, perspective: 1800, opacity: 1 - s, transform: `scale(${(0.3 + 0.7 * e) * (1 - 0.5 * s)})`}}>
      {/* el halo dorado de atrás */}
      <div style={{position: 'absolute', inset: -120, borderRadius: '50%', background: `radial-gradient(circle, rgba(233,180,76,${0.55 * e}) 0%, rgba(233,180,76,0) 62%)`}} />
      <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateY(${ry}deg) rotateX(${rx}deg)`}}>
        {/* el canto blanco del PVC */}
        {[1, 2, 3, 4, 5, 6].map((k) => (
          <div key={k} style={{position: 'absolute', inset: 0, borderRadius: 26, background: '#E9E6DE', transform: `translateZ(${-k * 2.2}px)`}} />
        ))}
        <Img src={staticFile('helad3d/placa-grande.jpg')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', borderRadius: 26, boxShadow: '0 40px 80px rgba(0,0,0,.35)'}} />
        {/* el reflejo que pasa */}
        <div style={{position: 'absolute', inset: 0, borderRadius: 26, overflow: 'hidden'}}>
          <div style={{position: 'absolute', top: -200, bottom: -200, width: 140, left: -300 + brillo * 1100, background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.35), rgba(255,255,255,0))', transform: 'rotate(18deg)'}} />
        </div>
      </div>
    </div>
  );
};

// ---------- Destellos: un golpe de color que se apaga solo ----------
export const Destello: React.FC<{en: number; color: string; fuerza?: number; dura?: number}> = ({en, color, fuerza = 0.5, dura = 10}) => {
  const frame = useCurrentFrame();
  if (frame < en || frame > en + dura) return null;
  return <AbsoluteFill style={{background: color, opacity: fuerza * (1 - (frame - en) / dura), pointerEvents: 'none'}} />;
};

// la flecha roja que baja ("más abajo en Google")
export const FlechaAbajo: React.FC<{desde: number; hasta: number}> = ({desde, hasta}) => {
  const frame = useCurrentFrame();
  if (frame < desde - 1 || frame > hasta + 8) return null;
  const e = sp(frame, desde, 10, 200) * (1 - tramo(frame, hasta, hasta + 8));
  const rebota = Math.abs(Math.sin((frame - desde) / 5)) * 18;
  return (
    <svg width={120} height={170} viewBox="0 0 60 85" style={{transform: `translateY(${rebota}px) scale(${e})`, transformOrigin: '50% 0%', filter: 'drop-shadow(0 8px 14px rgba(0,0,0,.25))'}}>
      <path d="M20 0 H40 V50 H58 L30 84 L2 50 H20 Z" fill={ROJO} stroke="#FFFFFF" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
};

// ---------- "Más abajo en Google" (Pedro, 7/11/2026): la búsqueda achicada, arriba de la escena ----------
// Mientras el turista camina a Brisamar: Brisamar fija en el puesto 1 y Monteluna en rojo, que baja un puesto cada vez
// que se le mete otra heladería arriba (`tics`). Cuando llega abajo de todo se queda ahí y la lista corre para arriba.
type FilaDato = [string, number, number]; // nombre, nota, reseñas
const NUEVAS: FilaDato[] = [['Frutilandia', 4.2, 88], ['Heladitos', 4.0, 81], ['Vainillé', 4.4, 74], ['Gelato Sur', 4.1, 66], ['Copacabana', 4.3, 59]];
// lo que cambia de un rubro a otro: la búsqueda, la primera, las dos de antes, la que baja, la de después y las que se le meten arriba
export type Ranking = {busqueda: string; uno: FilaDato; antes: [FilaDato, FilaDato]; local: FilaDato; despues: FilaDato; nuevas: FilaDato[]};
const HELADERIAS: Ranking = {busqueda: 'heladería', uno: ['Brisamar', 4.3, 600], antes: [['Polarcito', 4.0, 177], ['Copito', 4.3, 139]], local: ['Monteluna', 4.9, 23], despues: ['Glaciar', 4.2, 52], nuevas: NUEVAS};
const H = 74; // alto de una fila
const FilaRanking: React.FC<{puesto: number; nombre: string; nota: number; cuantas: number; tono?: 'verde' | 'rojo'; y: number; alto?: number; entra?: number; sacude?: number; flecha?: number; rebote?: number}> = ({puesto, nombre, nota, cuantas, tono, y, alto = 1, entra = 1, sacude = 0, flecha = 0, rebote = 0}) => {
  const color = tono === 'verde' ? VERDE : tono === 'rojo' ? ROJO : null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: y, height: H * alto, overflow: 'hidden'}}>
      <div
        style={{
          position: 'absolute', left: 14, right: 14, top: 5, height: H - 10, borderRadius: 16, display: 'flex', alignItems: 'center', gap: 14, padding: '0 16px',
          background: color ? `${color}14` : '#FFFFFF', border: color ? `3px solid ${color}` : '3px solid transparent',
          opacity: entra, transform: `translateX(${(1 - entra) * 90 + sacude}px)`, fontFamily: FUENTE,
        }}
      >
        <div style={{width: 38, height: 38, borderRadius: 38, flexShrink: 0, background: color ?? '#E8EAED', color: color ? '#FFFFFF' : '#3C4043', fontFamily: GEO, fontWeight: 800, fontSize: puesto > 9 ? 19 : 21, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{puesto}</div>
        {flecha > 0 && (
          <svg width={30 * flecha} height={44} viewBox="0 0 60 85" style={{flexShrink: 0, transform: `translateY(${rebote}px)`}}>
            <path d="M20 0 H40 V50 H58 L30 84 L2 50 H20 Z" fill={ROJO} />
          </svg>
        )}
        <div style={{flex: 1, fontWeight: 700, fontSize: 29, color: '#1F1F1F', whiteSpace: 'nowrap'}}>{nombre}</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 6, fontSize: 24, color: '#5F6368', whiteSpace: 'nowrap'}}>
          <span style={{fontWeight: 700, color: '#1F1F1F'}}>{nota.toFixed(1).replace('.', ',')}</span>
          <Estrellas n={1} llenas={1} tam={22} />
          <span style={{fontWeight: color ? 800 : 500, color: color ?? '#5F6368'}}>({cuantas})</span>
        </div>
      </div>
    </div>
  );
};
export const RankingGoogle: React.FC<{desde: number; hasta: number; tics: number[]; abajo: number; top?: number; r?: Ranking}> = ({desde, hasta, tics, abajo, top = 520, r = HELADERIAS}) => {
  const frame = useCurrentFrame();
  if (frame < desde - 1 || frame > hasta + 8) return null;
  const e = sp(frame, desde, 13, 180) * (1 - tramo(frame, hasta, hasta + 8));
  const ins = tics.map((tk) => tramo(frame, tk, tk + 7));
  const n = ins.filter((v) => v > 0.5).length;
  const suma = ins.reduce((a, v) => a + v, 0);
  const slotM = 2 + suma; // dónde está Monteluna en la lista de abajo
  const corre = Math.max(0, slotM - 3); // cuando llega a la última fila, corre la lista
  const sacudida = Math.max(0, ...tics.map((tk) => (frame >= tk + 4 && frame < tk + 14 ? Math.sin((frame - tk) * 2.5) * 9 * (1 - (frame - tk - 4) / 10) : 0)));
  const flecha = frame >= abajo - 2 ? sp(frame, abajo - 2, 10, 200) : 0;
  const y = (slot: number) => (slot - corre) * H;
  let acumulado = 2;
  return (
    <div style={{position: 'absolute', left: 180, width: 720, top, opacity: Math.min(1, e * 1.5), transform: `translateY(${(1 - e) * -40}px) scale(${0.85 + 0.15 * e})`, transformOrigin: '50% 0%'}}>
      <div style={{background: '#FFFFFF', borderRadius: 30, boxShadow: '0 22px 50px rgba(0,0,0,.25)', overflow: 'hidden', paddingBottom: 12}}>
        {/* la búsqueda */}
        <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '16px 20px 10px'}}>
          <div style={{fontFamily: GEO, fontWeight: 700, fontSize: 36}}>
            <span style={{color: '#4285F4'}}>G</span>
          </div>
          <div style={{flex: 1, height: 52, borderRadius: 999, background: '#F1F3F4', display: 'flex', alignItems: 'center', padding: '0 20px', fontFamily: FUENTE, fontSize: 26, color: '#1F1F1F', gap: 10}}>
            <svg width="24" height="24" viewBox="0 0 24 24">
              <circle cx="10" cy="10" r="6.5" stroke="#5F6368" strokeWidth="2.4" fill="none" />
              <path d="M15 15l5.5 5.5" stroke="#5F6368" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
            {r.busqueda}
          </div>
          <div style={{fontFamily: FUENTE, fontSize: 15, fontWeight: 700, letterSpacing: '.1em', color: '#9AA0A6'}}>EJEMPLO</div>
        </div>
        <div style={{position: 'relative', height: H}}>
          <FilaRanking puesto={1} nombre={r.uno[0]} nota={r.uno[1]} cuantas={r.uno[2]} tono="verde" y={0} />
        </div>
        <div style={{textAlign: 'center', fontFamily: GEO, fontWeight: 800, fontSize: 30, color: '#BDC1C6', lineHeight: '30px', height: 30}}>···</div>
        {/* la parte de abajo de la lista: acá entran las que se le ponen arriba a Monteluna */}
        <div style={{position: 'relative', height: H * 4, overflow: 'hidden'}}>
          <FilaRanking puesto={7} nombre={r.antes[0][0]} nota={r.antes[0][1]} cuantas={r.antes[0][2]} y={y(0)} />
          <FilaRanking puesto={8} nombre={r.antes[1][0]} nota={r.antes[1][1]} cuantas={r.antes[1][2]} y={y(1)} />
          {r.nuevas.slice(0, tics.length).map(([nombre, nota, cuantas], k) => {
            const slot = acumulado;
            acumulado += ins[k];
            if (ins[k] <= 0) return null;
            return <FilaRanking key={nombre} puesto={9 + k} nombre={nombre} nota={nota} cuantas={cuantas} y={y(slot)} alto={ins[k]} entra={ins[k]} />;
          })}
          <FilaRanking puesto={9 + n} nombre={r.local[0]} nota={r.local[1]} cuantas={r.local[2]} tono="rojo" y={y(slotM)} sacude={sacudida} flecha={flecha} rebote={Math.abs(Math.sin((frame - abajo) / 4)) * 8} />
          <FilaRanking puesto={10 + n} nombre={r.despues[0]} nota={r.despues[1]} cuantas={r.despues[2]} y={y(slotM + 1)} />
        </div>
      </div>
    </div>
  );
};
