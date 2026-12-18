// Los celulares de "Dos restaurantes" (4/11/2026): la búsqueda en Google (como la de la referencia) y la reseña que
// se abre al apoyar el celu en la placa. Datos de ejemplo (Resto 1 y Resto 2 no existen).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {FUENTE} from '../../coloz/marca';
import {Estrellas, GEO, ORO, Plato, TINTA, sp, tramo} from './capas';

const G = {azul: '#1A73E8', gris: '#5F6368', linea: '#DADCE0', verde: '#188038', rojo: '#D93025'};
export const CEL = {ancho: 640, alto: 1320, top: 452};

// ---------- El teléfono: marco plateado, la isla y la barra de arriba; sube desde abajo y vuelve a bajar ----------
export const Telefono: React.FC<{desde: number; hasta: number; children: React.ReactNode}> = ({desde, hasta, children}) => {
  const frame = useCurrentFrame();
  if (frame < desde - 1 || frame > hasta + 14) return null;
  const e = sp(frame, desde, 15, 120);
  const s = tramo(frame, hasta, hasta + 12);
  const y = (1 - e) * 1500 + s * s * 1500;
  return (
    <div style={{position: 'absolute', left: 540 - CEL.ancho / 2, top: CEL.top, width: CEL.ancho, height: CEL.alto, transform: `translateY(${y}px) rotate(${(1 - e) * 4}deg)`,
                 borderRadius: 96, background: 'linear-gradient(135deg, #F2F3F5, #C9CCD1 40%, #EEF0F2 60%, #B8BCC2)', padding: 9, boxShadow: '0 40px 80px rgba(0,0,0,.28), 0 10px 24px rgba(0,0,0,.18)'}}>
      <div style={{width: '100%', height: '100%', borderRadius: 88, background: '#0B0B0D', padding: 13}}>
        <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 76, background: '#FFFFFF', overflow: 'hidden'}}>
          {children}
          <div style={{position: 'absolute', top: 18, left: '50%', marginLeft: -88, width: 176, height: 50, borderRadius: 30, background: '#0B0B0D'}} />
          <div style={{position: 'absolute', top: 26, left: 52, fontFamily: FUENTE, fontWeight: 700, fontSize: 28, color: '#111'}}>21:12</div>
          <div style={{position: 'absolute', top: 30, right: 46, display: 'flex', gap: 8, alignItems: 'center'}}>
            <div style={{display: 'flex', gap: 3, alignItems: 'flex-end'}}>
              {[8, 12, 16, 20].map((h) => <div key={h} style={{width: 5, height: h, borderRadius: 2, background: '#111'}} />)}
            </div>
            <div style={{width: 40, height: 20, borderRadius: 6, border: '2.5px solid #111', padding: 2}}>
              <div style={{width: '75%', height: '100%', borderRadius: 2, background: '#111'}} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const LogoGoogle: React.FC<{tam?: number}> = ({tam = 64}) => (
  <div style={{fontFamily: GEO, fontWeight: 600, fontSize: tam, letterSpacing: '-0.02em', textAlign: 'center'}}>
    {[['G', '#4285F4'], ['o', '#EA4335'], ['o', '#FBBC05'], ['g', '#4285F4'], ['l', '#34A853'], ['e', '#EA4335']].map(([l, c], k) => (
      <span key={k} style={{color: c}}>{l}</span>
    ))}
  </div>
);

const Lupa: React.FC = () => (
  <svg width="30" height="30" viewBox="0 0 24 24">
    <circle cx="10" cy="10" r="6.5" stroke="#5F6368" strokeWidth="2.4" fill="none" />
    <path d="M15 15l5.5 5.5" stroke="#5F6368" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

const Foto: React.FC<{tipo: 'pasta' | 'pizza' | 'carne' | 'ensalada' | 'postre'; triste?: boolean}> = ({tipo, triste}) => (
  <div style={{width: 168, height: 128, borderRadius: 16, background: triste ? '#E3E3E3' : 'linear-gradient(135deg, #6B3E26, #3E2417)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    {triste ? (
      <svg width="54" height="54" viewBox="0 0 24 24">
        <rect x="3" y="5" width="18" height="14" rx="2" stroke="#B0B0B0" strokeWidth="1.6" fill="none" />
        <circle cx="9" cy="10" r="1.8" fill="#B0B0B0" />
        <path d="M4 17l5-5 4 4 3-3 4 4" stroke="#B0B0B0" strokeWidth="1.6" fill="none" />
      </svg>
    ) : (
      <Plato tipo={tipo} tam={104} />
    )}
  </div>
);

const Resaltar: React.FC<{en: number; children: React.ReactNode}> = ({en, children}) => {
  const frame = useCurrentFrame();
  const e = tramo(frame, en, en + 7);
  const pulso = Math.sin(Math.min(1, Math.max(0, (frame - en) / 10)) * Math.PI);
  return (
    <span style={{position: 'relative', display: 'inline-block', transform: `scale(${1 + pulso * 0.12})`}}>
      <span style={{position: 'absolute', left: -5, right: -5, top: 1, bottom: -1, borderRadius: 8, background: '#F7DE8E', transform: `scaleX(${e})`, transformOrigin: 'left center'}} />
      <span style={{position: 'relative'}}>{children}</span>
    </span>
  );
};

type Ficha = {nombre: string; nota: number; cuantas: string; cierra: string; fotos: ('pasta' | 'pizza' | 'carne' | 'ensalada' | 'postre')[]; triste?: boolean};
const FichaLocal: React.FC<{f: Ficha; resenas?: number; valor?: number; gris?: number}> = ({f, resenas = 99999, valor = 99999, gris = 0}) => (
  <div style={{padding: '18px 26px 20px', borderBottom: `1px solid ${G.linea}`, opacity: 1 - gris * 0.45}}>
    <div style={{fontFamily: FUENTE, fontWeight: 600, fontSize: 32, color: '#1F1F1F'}}>{f.nombre}</div>
    <div style={{display: 'flex', alignItems: 'center', gap: 8, fontFamily: FUENTE, fontSize: 23, color: G.gris, marginTop: 4}}>
      <span style={{color: '#1F1F1F', fontWeight: 600}}>
        <Resaltar en={valor}>{f.nota.toFixed(1).replace('.', ',')}</Resaltar>
      </span>
      <Estrellas llenas={f.nota} tam={22} />
      <Resaltar en={resenas}>({f.cuantas})</Resaltar>
      <span>· Restaurante · $$</span>
    </div>
    <div style={{fontFamily: FUENTE, fontSize: 22, marginTop: 4}}>
      <span style={{color: G.verde, fontWeight: 600}}>Abierto</span>
      <span style={{color: G.gris}}> · Cierra a las {f.cierra}</span>
    </div>
    <div style={{display: 'flex', gap: 10, marginTop: 14}}>
      {f.fotos.map((t, k) => <Foto key={k} tipo={t} triste={f.triste} />)}
    </div>
    <div style={{display: 'flex', gap: 10, marginTop: 14}}>
      {['Cómo llegar', 'Llamar', 'Reservar'].map((b) => (
        <div key={b} style={{fontFamily: FUENTE, fontWeight: 600, fontSize: 21, color: G.azul, border: `1.5px solid ${G.linea}`, borderRadius: 999, padding: '7px 16px'}}>{b}</div>
      ))}
    </div>
  </div>
);

// ---------- La búsqueda en Google: escribe, aparecen el mapa y la lista; el Resto 2 arriba de todo ----------
export const PantallaGoogle: React.FC<{escribe: [number, number]; resultados: number; ovalo: number; resenas: number; valor: number}> = ({escribe, resultados, ovalo, resenas, valor}) => {
  const frame = useCurrentFrame();
  const texto = 'restaurante cerca de mí';
  const n = Math.round(tramo(frame, escribe[0], escribe[1]) * texto.length);
  const cursor = frame < resultados && Math.floor(frame / 8) % 2 === 0;
  const eR = sp(frame, resultados, 16, 140);
  const lista = sp(frame, resultados + 6, 16, 140);
  // el óvalo dorado dibujado a mano alrededor del primero
  const dib = tramo(frame, ovalo, ovalo + 14);
  const sube = tramo(frame, resultados, resultados + 12);
  return (
    <div style={{position: 'absolute', inset: 0, background: '#FFFFFF'}}>
      <div style={{position: 'absolute', top: 92 - sube * 30, left: 0, right: 0, transform: `scale(${1 - sube * 0.25})`, transformOrigin: '50% 0%'}}>
        <LogoGoogle />
      </div>
      <div style={{position: 'absolute', top: 186 - sube * 66, left: 26, right: 26, height: 72, borderRadius: 999, border: `1.5px solid ${G.linea}`, boxShadow: '0 2px 8px rgba(32,33,36,.12)', display: 'flex', alignItems: 'center', gap: 14, padding: '0 22px', fontFamily: FUENTE, fontSize: 27, color: '#1F1F1F'}}>
        <Lupa />
        <span>
          {texto.slice(0, n)}
          <span style={{display: 'inline-block', width: 2.5, height: 30, marginLeft: 2, background: cursor ? G.azul : 'transparent', verticalAlign: 'middle'}} />
        </span>
      </div>
      <div style={{position: 'absolute', top: 278 - sube * 66, left: 34, display: 'flex', gap: 28, fontFamily: FUENTE, fontSize: 21, color: G.gris}}>
        {['Todo', 'Mapas', 'Imágenes', 'Noticias'].map((t, k) => (
          <div key={t} style={{color: k === 0 ? G.azul : G.gris, fontWeight: k === 0 ? 600 : 500, borderBottom: k === 0 ? `3px solid ${G.azul}` : 'none', paddingBottom: 6}}>{t}</div>
        ))}
      </div>
      {frame >= resultados - 1 && (
        <div style={{position: 'absolute', top: 262, left: 0, right: 0, opacity: Math.min(1, eR * 1.5)}}>
          {/* el mapa */}
          <div style={{position: 'relative', height: 232, margin: '0 0 6px', background: '#E8EEE5', overflow: 'hidden', transform: `translateY(${(1 - eR) * 30}px)`}}>
            <svg width="612" height="232" style={{position: 'absolute', inset: 0}}>
              <rect x="0" y="0" width="612" height="232" fill="#EEF1EA" />
              <rect x="300" y="40" width="190" height="120" rx="8" fill="#CFE6C1" />
              <path d="M0 120 L612 100" stroke="#FFFFFF" strokeWidth="18" />
              <path d="M180 0 L210 232" stroke="#FFFFFF" strokeWidth="14" />
              <path d="M450 0 L430 232" stroke="#FFFFFF" strokeWidth="12" />
              <path d="M0 40 L612 30" stroke="#FFFFFF" strokeWidth="8" />
              <path d="M520 160 Q560 200 612 190 L612 232 L470 232 Z" fill="#AECBFA" />
            </svg>
            {[[248, 104, true], [128, 112, false]].map(([x, y, rojo], k) => {
              const ep = sp(frame, resultados + 4 + k * 4, 10, 220);
              return (
                <svg key={k} width="46" height="60" viewBox="0 0 24 32" style={{position: 'absolute', left: (x as number) - 23, top: (y as number) - 58, transform: `scale(${ep})`, transformOrigin: '50% 100%'}}>
                  <path d="M12 0C5.4 0 0 5.4 0 12c0 9 12 20 12 20s12-11 12-20C24 5.4 18.6 0 12 0z" fill={rojo ? '#EA4335' : '#9AA0A6'} />
                  <circle cx="12" cy="12" r="4.6" fill="#FFFFFF" />
                </svg>
              );
            })}
            <div style={{position: 'absolute', right: 12, top: 10, fontFamily: FUENTE, fontSize: 16, fontWeight: 600, color: '#80868B', letterSpacing: '.08em'}}>EJEMPLO</div>
          </div>
          <div style={{position: 'relative', opacity: Math.min(1, lista * 1.4), transform: `translateY(${(1 - lista) * 40}px)`}}>
            <FichaLocal f={{nombre: 'Resto 2', nota: 4.8, cuantas: '1.248', cierra: '0:00', fotos: ['pasta', 'carne', 'pizza']}} resenas={resenas} valor={valor} />
            <FichaLocal f={{nombre: 'Resto 1', nota: 3.9, cuantas: '37', cierra: '23:30', fotos: ['pasta', 'pasta', 'pasta'], triste: true}} gris={tramo(frame, ovalo, ovalo + 10)} />
            {dib > 0 && (
              <svg width="612" height="420" style={{position: 'absolute', left: 0, top: -22, overflow: 'visible'}}>
                <path d="M300 12 C 470 4, 600 30, 598 190 C 596 360, 460 392, 300 390 C 120 388, 10 360, 12 200 C 14 50, 140 14, 330 18" stroke={ORO} strokeWidth="7" strokeLinecap="round" fill="none" pathLength={1} strokeDasharray={`${dib} 1`} />
              </svg>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// ---------- La reseña que se abre al apoyar el celu: cinco estrellas, un texto y "Publicar" ----------
export const PantallaResena: React.FC<{estrellas: number; escribe: [number, number]; publica: number; listo: number}> = ({estrellas, escribe, publica, listo}) => {
  const frame = useCurrentFrame();
  const texto = '¡Riquísimo todo! Volvemos seguro.';
  const n = Math.round(tramo(frame, escribe[0], escribe[1]) * texto.length);
  const toque = sp(frame, publica, 10, 300);
  const eL = sp(frame, listo, 13, 170);
  return (
    <div style={{position: 'absolute', inset: 0, background: '#FFFFFF', fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 96, left: 0, right: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{position: 'absolute', left: 34, fontSize: 40, color: G.gris}}>×</div>
        <div style={{fontWeight: 600, fontSize: 32, color: '#1F1F1F'}}>Resto 2</div>
      </div>
      <div style={{position: 'absolute', top: 186, left: 34, right: 34, display: 'flex', alignItems: 'center', gap: 16}}>
        <div style={{width: 64, height: 64, borderRadius: 64, background: '#7E57C2', color: '#fff', fontWeight: 700, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>M</div>
        <div>
          <div style={{fontWeight: 600, fontSize: 25, color: '#1F1F1F'}}>Martina</div>
          <div style={{fontSize: 20, color: G.gris}}>Publicación pública</div>
        </div>
      </div>
      <div style={{position: 'absolute', top: 300, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 14}}>
        {[0, 1, 2, 3, 4].map((k) => {
          const ek = sp(frame, estrellas + k * 3, 9, 260);
          const llena = frame >= estrellas + k * 3;
          return (
            <svg key={k} width="84" height="84" viewBox="0 0 24 24" style={{transform: `scale(${llena ? 0.85 + ek * 0.15 + Math.sin(Math.min(1, ek) * Math.PI) * 0.18 : 1})`}}>
              <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z" fill={llena ? '#FBBC04' : 'none'} stroke={llena ? '#FBBC04' : '#9AA0A6'} strokeWidth="1.2" />
            </svg>
          );
        })}
      </div>
      <div style={{position: 'absolute', top: 430, left: 34, right: 34, height: 230, borderRadius: 14, border: `1.5px solid ${G.linea}`, padding: '20px 22px', fontSize: 27, color: n ? '#1F1F1F' : '#80868B', lineHeight: 1.35}}>
        {n ? texto.slice(0, n) : 'Compartí detalles de tu experiencia'}
      </div>
      <div style={{position: 'absolute', top: 700, right: 34, background: G.azul, color: '#fff', fontWeight: 600, fontSize: 27, borderRadius: 999, padding: '14px 38px', transform: `scale(${frame >= publica ? 1 - Math.sin(Math.min(1, toque) * Math.PI) * 0.08 : 1})`}}>Publicar</div>
      {frame >= listo - 1 && (
        <div style={{position: 'absolute', inset: 0, background: `rgba(255,255,255,${Math.min(1, eL * 1.3)})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22}}>
          <div style={{width: 150, height: 150, borderRadius: 150, background: G.verde, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${eL})`}}>
            <svg width="86" height="86" viewBox="0 0 24 24">
              <path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${tramo(frame, listo + 3, listo + 11)} 1`} />
            </svg>
          </div>
          <div style={{fontWeight: 700, fontSize: 36, color: '#1F1F1F', opacity: eL}}>¡Reseña publicada!</div>
          <div style={{opacity: eL}}>
            <Estrellas tam={44} />
          </div>
        </div>
      )}
    </div>
  );
};

// ---------- La ficha del otro: sin reseñas nuevas ----------
export const FichaOtro: React.FC<{desde: number; hasta: number; cero: number}> = ({desde, hasta, cero}) => {
  const frame = useCurrentFrame();
  if (frame < desde - 1 || frame > hasta + 8) return null;
  const e = sp(frame, desde, 13, 180) * (1 - tramo(frame, hasta, hasta + 8));
  const c = sp(frame, cero, 10, 240);
  return (
    <div style={{width: 700, background: '#FFFFFF', borderRadius: 26, padding: '22px 26px', boxShadow: '0 18px 40px rgba(0,0,0,.2)', display: 'flex', gap: 22, alignItems: 'center', opacity: Math.min(1, e * 1.4), transform: `scale(${0.6 + e * 0.4})`, transformOrigin: '50% 100%'}}>
      <div style={{width: 120, height: 120, borderRadius: 18, background: '#ECECEC', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
        <svg width="60" height="60" viewBox="0 0 24 24">
          <rect x="3" y="5" width="18" height="14" rx="2" stroke="#B5B5B5" strokeWidth="1.6" fill="none" />
          <circle cx="9" cy="10" r="1.8" fill="#B5B5B5" />
          <path d="M4 17l5-5 4 4 3-3 4 4" stroke="#B5B5B5" strokeWidth="1.6" fill="none" />
        </svg>
      </div>
      <div style={{fontFamily: FUENTE}}>
        <div style={{fontWeight: 700, fontSize: 36, color: TINTA}}>Resto 1</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 8, fontSize: 24, color: G.gris, marginTop: 4}}>
          <span style={{fontWeight: 600, color: '#1F1F1F'}}>3,9</span>
          <Estrellas llenas={3.9} tam={22} />
          <span>(37) · Restaurante</span>
        </div>
        <div style={{marginTop: 12, display: 'inline-block', background: '#FCE8E6', color: G.rojo, fontWeight: 700, fontSize: 25, borderRadius: 10, padding: '5px 14px', transform: `scale(${0.6 + c * 0.4})`, opacity: Math.min(1, c * 1.5), transformOrigin: 'left center'}}>
          0 reseñas nuevas
        </div>
      </div>
    </div>
  );
};

export {GEO, ORO};
