// Escenas de los anuncios G5, G6 y G7 de la guía (7/11/2026, Pedro: "creame anuncios ganadores… enfocados en la gente
// de otros países que tiene esa idea de negocio"). Todo con código, sin imágenes de IA; los números son los reales.
import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLOR, FUENTE} from '../../coloz/marca';
import {CELESTE, entre, letra, sp, VERDE} from '../rev/comun';

// ---------- G5: la biblioteca de anuncios de Meta, recreada (lo que se vio el 7/11/2026: una empresa de EE. UU. con
// 562 anuncios prendidos). Las tarjetas suben rápido y el contador corre hasta 562. ----------
const AZUL = '#1877F2';
// Pedro, 7/11/2026: "esos que scrolleás aparecen todos vacíos, poné fotos de mis placas". Clientes, renders y fotos
// reales, recortadas a la medida de la tarjeta (public/g5/fotos), alternadas para que no se repita el tipo.
const FOTOS = ['r-placa-bn', 'american-cotton', 'real-4010', 'rikos', 'r-placa-ig', 'farmacia-artiga', 'kirke', 'r-exhibidor-negro', 'sitrap', 'real-4019', 'farmacia-de-almeida', 'r-placa-wa', 'dulce-natural', 'r-pack1-bn-wa', 'microscalp', 'real-4016', 'love-and-home', 'r-placa-negro'];
const Tarjeta: React.FC<{k: number}> = ({k}) => {
  const fecha = ['2 oct', '18 sep', '5 nov', '27 oct', '11 sep', '3 nov', '21 oct', '30 sep'][k % 8];
  return (
    <div style={{width: 470, height: 560, background: '#fff', borderRadius: 22, boxShadow: '0 6px 18px rgba(0,0,0,.12)', padding: 24, display: 'flex', flexDirection: 'column', gap: 12, fontFamily: FUENTE}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
        <div style={{width: 16, height: 16, borderRadius: 8, background: '#31a24c'}} />
        <span style={{fontSize: 26, fontWeight: 700, color: '#1c1e21'}}>Activo</span>
      </div>
      <span style={{fontSize: 21, color: '#65676b'}}>Empezó a circular el {fecha} 2026</span>
      <div style={{height: 14, width: '70%', borderRadius: 7, background: '#e4e6eb'}} />
      <div style={{flex: 1, borderRadius: 16, overflow: 'hidden', background: '#ddd'}}>
        <Img src={staticFile(`g5/fotos/${FOTOS[k % FOTOS.length]}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </div>
      <div style={{height: 52, borderRadius: 12, background: '#e4e6eb', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 700, color: '#1c1e21'}}>Ver detalles del anuncio</div>
    </div>
  );
};

// zoom: [arranca, llega, suelta] la cámara se acerca al contador mientras corre y después se suelta
export const Biblioteca: React.FC<{desde: number; hasta: number; cuenta: [number, number]; zoom?: [number, number, number]; total?: number}> = ({desde, hasta, cuenta, zoom, total = 562}) => {
  const f = useCurrentFrame();
  if (f < desde || f >= hasta) return null;
  // las tarjetas suben: dos columnas, cada vez más rápido
  const sube = Math.pow(Math.max(0, f - desde), 1.35) * 9;
  const n = Math.round(total * entre(f, cuenta[0], cuenta[1], Easing.out(Easing.cubic)));
  const golpe = interpolate(f, [cuenta[1], cuenta[1] + 4, cuenta[1] + 12], [1, 1.12, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const z = zoom ? 1 + 0.65 * entre(f, zoom[0], zoom[1], Easing.inOut(Easing.cubic)) * (1 - entre(f, zoom[2], zoom[2] + 8, Easing.in(Easing.cubic))) : 1;
  return (
    <AbsoluteFill style={{backgroundColor: '#f0f2f5', overflow: 'hidden'}}>
     <AbsoluteFill style={{scale: z, transformOrigin: '60px 330px'}}>
      {/* cada fila que sale por arriba deja lugar a una nueva abajo, con las fotos que siguen (no se repiten) */}
      {[0, 1, 2, 3].map((d) => {
        const fila = Math.floor(sube / 600) + d;
        return (
          <div key={fila} style={{position: 'absolute', left: 50, top: 430 + fila * 600 - sube, display: 'flex', gap: 40}}>
            <Tarjeta k={fila * 2} />
            <Tarjeta k={fila * 2 + 1} />
          </div>
        );
      })}
      {/* la barra de arriba, fija */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 400, background: '#fff', boxShadow: '0 4px 16px rgba(0,0,0,.08)', fontFamily: FUENTE, padding: '150px 50px 0'}}>
        <div style={{fontSize: 40, fontWeight: 800, color: '#1c1e21'}}>Biblioteca de anuncios</div>
        <div style={{marginTop: 22, height: 74, borderRadius: 37, background: '#f0f2f5', display: 'flex', alignItems: 'center', padding: '0 30px', gap: 16}}>
          <svg width={34} height={34} viewBox="0 0 34 34"><circle cx={14} cy={14} r={10} stroke="#65676b" strokeWidth={4} fill="none" /><path d="M22 22 L31 31" stroke="#65676b" strokeWidth={4} strokeLinecap="round" /></svg>
          <span style={{fontSize: 30, color: '#1c1e21'}}>Tarjeta para reseñas de Google</span>
        </div>
        <div style={{marginTop: 24, display: 'flex', alignItems: 'center', gap: 14}}>
          <span style={{fontSize: 34, fontWeight: 800, color: AZUL, display: 'inline-block', scale: golpe}}>{n}</span>
          <span style={{fontSize: 30, color: '#1c1e21'}}>anuncios activos · Estados Unidos</span>
        </div>
      </div>
     </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(rgba(5,7,12,0) 45%, rgba(5,7,12,.35) 70%, rgba(5,7,12,.1))'}} />
    </AbsoluteFill>
  );
};

// ---------- G6: la cuenta, que se arma renglón por renglón arriba de las tomas reales ----------
export type Renglon = {en: number; izq: string; der: string; verde?: boolean; grande?: boolean};
export const Pizarra: React.FC<{desde: number; hasta: number; renglones: Renglon[]}> = ({desde, hasta, renglones}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < desde || f >= hasta) return null;
  const e = sp(f, desde, fps, 14, 160);
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 230, borderRadius: 40, background: 'rgba(8,12,22,.86)', border: `3px solid ${CELESTE}55`, boxShadow: '0 30px 80px rgba(0,0,0,.55)', padding: '34px 44px', opacity: Math.min(1, e), translate: `0px ${(1 - e) * -60}px`}}>
      <div style={{...letra(40, true), textAlign: 'center', marginBottom: 14}}>La cuenta</div>
      {renglones.map((r, k) => {
        if (f < r.en - 3) return null;
        const a = sp(f, r.en - 3, fps, 11, 210);
        return (
          <div key={k} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 20, padding: r.grande ? '18px 0 4px' : '10px 0', borderTop: r.grande ? `3px solid ${VERDE}88` : k ? '2px solid rgba(255,255,255,.08)' : 'none', opacity: Math.min(1, a), translate: `${(1 - a) * 80}px 0px`}}>
            <span style={{...letra(r.grande ? 50 : 40), WebkitTextStroke: '0px', whiteSpace: 'nowrap'}}>{r.izq}</span>
            <span style={{...letra(r.grande ? 104 : 60, true, r.verde ? VERDE : CELESTE), WebkitTextStroke: '0px', whiteSpace: 'nowrap', textShadow: r.verde ? `0 0 30px ${VERDE}66` : 'none'}}>{r.der}</span>
          </div>
        );
      })}
    </div>
  );
};

// ---------- G7: los avisos de cada venta de la guía (las compras reales de la semana del 3/11/2026) ----------
export const Avisos: React.FC<{desde: number; hasta: number; ventas: [string, number][]}> = ({desde, hasta, ventas}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < desde || f >= hasta) return null;
  return (
    <>
      <AbsoluteFill style={{background: 'rgba(5,7,12,.55)'}} />
      {ventas.map(([pais, en], k) => {
        if (f < en - 3) return null;
        const e = sp(f, en - 3, fps, 12, 200);
        return (
          <div key={pais} style={{position: 'absolute', left: 60, right: 60, top: 300 + k * 200, height: 170, borderRadius: 40, background: 'rgba(245,246,248,.97)', boxShadow: '0 20px 50px rgba(0,0,0,.45)', display: 'flex', alignItems: 'center', gap: 26, padding: '0 34px', fontFamily: FUENTE, opacity: Math.min(1, e), translate: `0px ${(1 - e) * -120}px`, scale: 0.9 + e * 0.1}}>
            <Img src={staticFile('crudos/logo-dorado.png')} style={{width: 96, height: 96, borderRadius: 24, background: COLOR.negro, objectFit: 'contain', padding: 10}} />
            <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 4}}>
              <div style={{display: 'flex', justifyContent: 'space-between'}}>
                <span style={{fontSize: 32, fontWeight: 800, color: '#111'}}>Nueva venta · USD 27</span>
                <span style={{fontSize: 26, color: '#8a8d93'}}>ahora</span>
              </div>
              <span style={{fontSize: 30, color: '#333'}}>
                Guía de tarjetas NFC · <b style={{color: '#1a56c4'}}>{pais}</b>
              </span>
            </div>
          </div>
        );
      })}
    </>
  );
};

// ---------- G7: "En Argentina ya la vendo en restaurantes, farmacias, veterinarias y tiendas de ropa" ----------
// Pedro, 7/11/2026: la grilla quieta aburría ("que aparezcan cosas, más dopamínico"). Primero caen fotos de clientes
// como polaroids y se estampa la bandera; después un golpe por rubro: la foto entra de costado, el nombre se estampa
// arriba, saltan las estrellas y se prende su ícono en la fila. Veterinarias va sin foto (no hay del cliente): huellas.
export type Rubro = {en: number; nombre: string; icono: 'cubiertos' | 'cruz' | 'huella' | 'remera'; foto?: string; pos?: string; inserto?: string};
const ARG = '#74ACDF';
const ORO = '#FBBC04';
const fijo = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const Icono: React.FC<{tipo: Rubro['icono']; color: string; tam: number}> = ({tipo, color, tam}) => (
  <svg width={tam} height={tam} viewBox="0 0 64 64">
    {tipo === 'cubiertos' && (
      <g fill="none" stroke={color} strokeWidth={5.5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 8 V22 Q14 29 20 29 Q26 29 26 22 V8 M20 8 V56" />
        <path d="M46 56 V8 Q54 14 54 30 Q54 36 46 36" />
      </g>
    )}
    {tipo === 'cruz' && <path d="M24 8 H40 V24 H56 V40 H40 V56 H24 V40 H8 V24 H24 Z" fill={color} />}
    {tipo === 'huella' && (
      <g fill={color}>
        <ellipse cx={32} cy={43} rx={12.5} ry={10.5} />
        <ellipse cx={14} cy={30} rx={5.5} ry={7} />
        <ellipse cx={25} cy={17} rx={5.5} ry={7} />
        <ellipse cx={39} cy={17} rx={5.5} ry={7} />
        <ellipse cx={50} cy={30} rx={5.5} ry={7} />
      </g>
    )}
    {tipo === 'remera' && <path d="M23 8 L7 17 L13 30 L19 27 V57 H45 V27 L51 30 L57 17 L41 8 Q32 16 23 8 Z" fill={color} />}
  </svg>
);

// la cámara tiembla un instante con cada golpe
const sacude = (f: number, golpes: number[], fuerza = 14) => {
  let x = 0, y = 0;
  for (const g of golpes) {
    const d = f - g;
    if (d >= 0 && d < 7) {
      const a = fuerza * (1 - d / 7);
      x += Math.sin(d * 2.7 + g) * a;
      y += Math.cos(d * 3.1 + g) * a;
    }
  }
  return `${x}px ${y}px`;
};

// dónde cae cada polaroid y desde dónde viene
const POLAROIDS: {x: number; y: number; r: number; de: [number, number]}[] = [
  {x: 310, y: 760, r: -11, de: [-1000, -300]},
  {x: 770, y: 720, r: 9, de: [1000, -400]},
  {x: 330, y: 1100, r: 7, de: [-1000, 500]},
  {x: 750, y: 1060, r: -8, de: [1000, 400]},
  {x: 540, y: 910, r: -3, de: [0, 1400]},
];
const Polaroid: React.FC<{src: string; ancho: number}> = ({src, ancho}) => (
  <div style={{width: ancho, padding: `${ancho * 0.026}px ${ancho * 0.026}px ${ancho * 0.09}px`, background: '#fff', borderRadius: 10, boxShadow: '0 24px 60px rgba(0,0,0,.6)'}}>
    <Img src={staticFile(src)} style={{display: 'block', width: '100%', aspectRatio: '640 / 520', objectFit: 'cover'}} />
  </div>
);

// veterinarias: huellas que cruzan la pantalla y la insignia en el centro
const Huellas: React.FC<{desde: number}> = ({desde}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const e = sp(f, desde + 2, fps, 11, 200);
  return (
    <AbsoluteFill style={{backgroundColor: '#0b0f1a', overflow: 'hidden'}}>
      <AbsoluteFill style={{background: `repeating-conic-gradient(from ${f * 1.5}deg at 50% 62%, ${CELESTE}1c 0deg 9deg, transparent 9deg 18deg)`}} />
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 62%, ${CELESTE}40, transparent 55%)`}} />
      {Array.from({length: 9}, (_, i) => {
        if (f < desde + i * 2) return null;
        const a = sp(f, desde + i * 2, fps, 12, 240);
        const t = i / 8;
        const x = 120 + t * 840 + (i % 2 ? 60 : -60);
        const y = 1820 - t * 1150;
        return (
          <div key={i} style={{position: 'absolute', left: x - 80, top: y - 80, opacity: Math.min(1, a) * 0.8, scale: a, rotate: '38deg'}}>
            <Icono tipo="huella" color="#fff" tam={160} />
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 540 - 190, top: 1190 - 190, width: 380, height: 380, borderRadius: 90, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 30px 80px rgba(0,0,0,.55), 0 0 90px ${CELESTE}77`, scale: Math.max(0, e), rotate: `${(1 - e) * -25}deg`}}>
        <Icono tipo="huella" color="#2E8B7A" tam={250} />
      </div>
    </AbsoluteFill>
  );
};

export const RubrosArgentina: React.FC<{desde: number; hasta: number; argentina: number; caen: number[]; fotos: string[]; rubros: Rubro[]}> = ({desde, hasta, argentina, caen, fotos, rubros}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < desde || f >= hasta) return null;
  const r0 = rubros[0].en;
  const golpes = [...caen.map((c) => c + 5), argentina, ...rubros.map((r) => r.en)];
  const actual = rubros.reduce((a, r, k) => (f >= r.en - 3 ? k : a), -1);
  return (
    <AbsoluteFill style={{backgroundColor: '#0b0f1a', overflow: 'hidden'}}>
      <AbsoluteFill style={{translate: sacude(f, golpes)}}>
        {/* 1: caen las fotos de los clientes, una arriba de la otra */}
        {f < r0 + 4 && (
          <AbsoluteFill style={{scale: 1 + 0.1 * entre(f, desde, r0)}}>
            <AbsoluteFill style={{background: `radial-gradient(ellipse 70% 45% at 50% 50%, ${CELESTE}30, transparent 70%)`}} />
            {fotos.map((src, k) => {
              if (f < caen[k]) return null;
              const p = POLAROIDS[k % POLAROIDS.length];
              const e = sp(f, caen[k], fps, 15, 230);
              return (
                <div key={src} style={{position: 'absolute', left: p.x - 274, top: p.y - 250, translate: `${p.de[0] * (1 - e)}px ${p.de[1] * (1 - e)}px`, rotate: `${p.r + (1 - e) * (p.r > 0 ? 40 : -40)}deg`, scale: 1 + (1 - e) * 0.5}}>
                  <Polaroid src={src} ancho={548} />
                </div>
              );
            })}
          </AbsoluteFill>
        )}
        {/* la bandera, estampada arriba, con su onda */}
        {f >= argentina - 2 && f < r0 + 2 && (() => {
          const e = sp(f, argentina - 2, fps, 11, 200);
          const sale = entre(f, r0 - 4, r0 + 2, Easing.in(Easing.cubic));
          const onda = entre(f, argentina, argentina + 14, Easing.out(Easing.cubic));
          return (
            <>
              <div style={{position: 'absolute', left: 540 - 450 * onda, top: 285 - 450 * onda, width: 900 * onda, height: 900 * onda, borderRadius: '50%', border: `6px solid ${ARG}`, opacity: (1 - onda) * 0.9}} />
              <div style={{position: 'absolute', left: 0, right: 0, top: 210, display: 'flex', justifyContent: 'center', opacity: (1 - sale) * entre(f, argentina - 2, argentina + 1), translate: `0px ${-sale * 220}px`}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 28, padding: '22px 46px 22px 30px', borderRadius: 999, background: 'rgba(8,12,22,.92)', border: `5px solid ${ARG}`, boxShadow: `0 20px 60px rgba(0,0,0,.6), 0 0 60px ${ARG}66`, scale: 1 + (1 - e) * 1.3, rotate: `${-4 - (1 - e) * 12}deg`}}>
                  <div style={{width: 120, height: 80, borderRadius: 12, overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: '0 4px 12px rgba(0,0,0,.4)'}}>
                    <div style={{flex: 1, background: ARG}} />
                    <div style={{flex: 1, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                      <div style={{width: 18, height: 18, borderRadius: 9, background: '#F6B40E'}} />
                    </div>
                    <div style={{flex: 1, background: ARG}} />
                  </div>
                  <span style={{...letra(88, true, ARG)}}>Argentina</span>
                </div>
              </div>
            </>
          );
        })()}

        {/* 2: un golpe por rubro; cada uno entra de costado, desenfocado, y tapa al anterior */}
        {rubros.map((r, k) => {
          const fin = k + 1 < rubros.length ? rubros[k + 1].en + 4 : hasta;
          if (f < r.en - 3 || f >= fin) return null;
          const e = entre(f, r.en - 3, r.en + 3, Easing.out(Easing.cubic));
          const lado = k % 2 ? -1 : 1;
          const blur = (1 - e) * 26;
          return (
            <AbsoluteFill key={r.nombre} style={{translate: `${lado * (1 - e) * 1080}px 0px`, filter: blur > 0.5 ? `blur(${blur}px)` : undefined}}>
              {r.foto ? (
                <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#000'}}>
                  <Img src={staticFile(r.foto)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: r.pos ?? '50% 50%', scale: interpolate(f, [r.en - 3, r.en + 5, fin], [1.3, 1.1, 1.0], fijo)}} />
                </AbsoluteFill>
              ) : (
                <Huellas desde={r.en - 3} />
              )}
              {r.inserto && f >= r.en + 6 && (() => {
                const a = sp(f, r.en + 6, fps, 13, 220);
                return (
                  <div style={{position: 'absolute', left: 50, top: 1180, translate: `${(1 - a) * -700}px ${(1 - a) * 300}px`, rotate: `${-6 - (1 - a) * 30}deg`}}>
                    <Polaroid src={r.inserto} ancho={430} />
                  </div>
                );
              })()}
              <AbsoluteFill style={{background: 'linear-gradient(rgba(5,7,12,.88), rgba(5,7,12,.5) 22%, rgba(5,7,12,0) 36%)'}} />
            </AbsoluteFill>
          );
        })}

        {/* arriba: la fila de íconos que se van prendiendo, el nombre estampado y las estrellas */}
        {actual >= 0 && (
          <>
            <div style={{position: 'absolute', left: 0, right: 0, top: 120, display: 'flex', justifyContent: 'center', gap: 34}}>
              {rubros.map((r, k) => {
                const entra = sp(f, r0 - 3 + k * 2, fps, 12, 220);
                const prendido = k <= actual;
                const pop = k === actual ? sp(f, r.en - 3, fps, 9, 260) : 1;
                return (
                  <div key={r.nombre} style={{width: 120, height: 120, borderRadius: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', background: prendido ? CELESTE : 'rgba(255,255,255,.08)', border: prendido ? 'none' : '4px solid rgba(255,255,255,.35)', boxSizing: 'border-box', boxShadow: prendido ? `0 0 40px ${CELESTE}aa` : 'none', scale: Math.max(0, entra) * (1 + (1 - pop) * -0.5 + (k === actual ? 0.12 : 0))}}>
                    <Icono tipo={r.icono} color={prendido ? '#0b1a33' : 'rgba(255,255,255,.45)'} tam={64} />
                  </div>
                );
              })}
            </div>
            {(() => {
              const r = rubros[actual];
              const e = sp(f, r.en - 3, fps, 11, 230);
              return (
                <div key={r.nombre} style={{position: 'absolute', left: 0, right: 0, top: 290, textAlign: 'center', opacity: entre(f, r.en - 3, r.en), scale: 1 + (1 - e) * 1.2, rotate: `${(actual % 2 ? 3 : -3) * Math.min(1, e)}deg`}}>
                  <span style={{...letra(r.nombre.length > 12 ? 84 : 104, true)}}>{r.nombre}</span>
                </div>
              );
            })()}
            <div style={{position: 'absolute', left: 0, right: 0, top: 440, display: 'flex', justifyContent: 'center', gap: 14}}>
              {[0, 1, 2, 3, 4].map((j) => {
                const r = rubros[actual];
                const a = f >= r.en + 1 + j * 2 ? sp(f, r.en + 1 + j * 2, fps, 9, 260) : 0;
                return (
                  <svg key={j} width={78} height={78} viewBox="0 0 24 24" style={{scale: a, rotate: `${(1 - Math.min(1, a)) * 90}deg`, filter: `drop-shadow(0 4px 10px rgba(0,0,0,.6)) drop-shadow(0 0 12px ${ORO}88)`}}>
                    <path d="M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z" fill={ORO} stroke="#0b0f1a" strokeWidth={1.2} strokeLinejoin="round" />
                  </svg>
                );
              })}
            </div>
          </>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
