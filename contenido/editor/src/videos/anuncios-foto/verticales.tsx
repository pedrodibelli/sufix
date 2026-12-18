// Anuncios en foto, versión vertical (25/10/2026): copiados de las dos referencias que bajó Pedro a iCloud
// (IMG_4511, la búsqueda de Google con la foto del producto en uso y el globo "Buscando esto encontré…";
// IMG_4512, el comentario chiquito arriba y la respuesta en letra blanca, sin caja). 1080 × 1920.
// `npx remotion render src/index.ts anuncios-verticales ../material/anuncios-foto --sequence --image-format=png`.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {COLOR, FUENTE, LETRAS, cargarFuente} from '../../coloz/marca';

const foto = (f: string) => staticFile(`crudos/anuncios/${f}`);
const ARIAL = 'Arial, Helvetica, sans-serif';
const LOGO_G = "'Century Gothic', 'Segoe UI', sans-serif";

const Barra: React.FC = () => (
  <div style={{height: 96, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 40px 0', fontFamily: ARIAL, color: '#000'}}>
    <span style={{fontSize: 40, fontWeight: 700}}>9:24</span>
    <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
      <svg width="46" height="28" viewBox="0 0 26 16">{[0, 1, 2, 3].map((i) => <rect key={i} x={i * 7} y={12 - i * 4} width="5" height={4 + i * 4} rx="1.2" fill="#000" />)}</svg>
      <svg width="40" height="30" viewBox="0 0 23 17"><path d="M11.5 3C7.6 3 4.1 4.5 1.5 7l1.7 1.8C5.4 6.7 8.3 5.5 11.5 5.5s6.1 1.2 8.3 3.3L21.5 7C18.9 4.5 15.4 3 11.5 3zm0 5c-2.4 0-4.6.9-6.2 2.5l1.8 1.8c1.1-1.1 2.7-1.8 4.4-1.8s3.3.7 4.4 1.8l1.8-1.8C16.1 8.9 13.9 8 11.5 8zm0 5c-.9 0-1.7.4-2.3 1l2.3 2.3 2.3-2.3c-.6-.6-1.4-1-2.3-1z" fill="#000" /></svg>
      <span style={{fontSize: 34, fontWeight: 700}}>87%</span>
      <div style={{width: 58, height: 28, border: '3px solid #000', borderRadius: 9, padding: 3}}>
        <div style={{width: '85%', height: '100%', background: '#000', borderRadius: 4}} />
      </div>
    </div>
  </div>
);

// El logo de Google, con una letra geométrica parecida a la suya.
const LogoGoogle: React.FC = () => (
  <div style={{fontFamily: LOGO_G, fontSize: 84, letterSpacing: -2, lineHeight: 1}}>
    {[['G', '#4285F4'], ['o', '#EA4335'], ['o', '#FBBC05'], ['g', '#4285F4'], ['l', '#34A853'], ['e', '#EA4335']].map(([l, c], i) => (
      <span key={i} style={{color: c}}>{l}</span>
    ))}
  </div>
);

// 1 · La búsqueda de Google, como IMG_4511.
const BusquedaVertical: React.FC = () => (
  <AbsoluteFill style={{background: '#FFFFFF', fontFamily: ARIAL, color: '#202124'}}>
    <Barra />
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 40px 0'}}>
      <svg width="48" height="48" viewBox="0 0 24 24"><path d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z" fill="#5f6368" /></svg>
      <LogoGoogle />
      <div style={{width: 84, height: 84, borderRadius: '50%', background: '#1f5f4a', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40}}>M</div>
    </div>
    <div style={{margin: '30px 14px 0', height: 120, borderRadius: 60, border: '1px solid #dfe1e5', boxShadow: '0 2px 8px rgba(32,33,36,.14)',
      display: 'flex', alignItems: 'center', padding: '0 34px', gap: 30}}>
      <svg width="50" height="50" viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14" fill="#5f6368" /></svg>
      <span style={{flex: 1, fontSize: 43, color: '#202124', whiteSpace: 'nowrap'}}>¿Cómo consigo más clientes para mi local?</span>
      <svg width="46" height="46" viewBox="0 0 24 24"><path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" fill="#5f6368" /></svg>
    </div>
    <div style={{display: 'flex', gap: 60, padding: '46px 22px 0', fontSize: 37, color: '#70757a', borderBottom: '2px solid #ebebeb'}}>
      {['Todo', 'Videos', 'Imágenes', 'Noticias', 'Shopping', 'Libros'].map((t, i) => (
        <div key={t} style={{paddingBottom: 26, color: i === 0 ? '#202124' : '#70757a', fontWeight: i === 0 ? 700 : 400,
          borderBottom: i === 0 ? '6px solid #1a73e8' : '6px solid transparent'}}>{t}</div>
      ))}
    </div>
    {/* El resultado */}
    <div style={{padding: '34px 22px 30px'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
        <div style={{width: 80, height: 80, borderRadius: '50%', background: '#f1f3f4', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{width: 52, height: 52, borderRadius: '50%', background: COLOR.negro, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <span style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 21, color: COLOR.dorado}}>CZ</span>
          </div>
        </div>
        <div style={{flex: 1}}>
          <div style={{fontSize: 35, color: '#202124'}}>coloznfc.com</div>
          <div style={{fontSize: 30, color: '#4d5156', marginTop: 4}}>https://www.coloznfc.com</div>
        </div>
        <svg width="40" height="40" viewBox="0 0 24 24"><circle cx="12" cy="5" r="2" fill="#5f6368" /><circle cx="12" cy="12" r="2" fill="#5f6368" /><circle cx="12" cy="19" r="2" fill="#5f6368" /></svg>
      </div>
      <div style={{fontSize: 45, color: '#1a0dab', marginTop: 26, letterSpacing: -0.4, whiteSpace: 'nowrap'}}>Las reseñas de Google pueden ser el problema</div>
      <div style={{fontSize: 35, color: '#4d5156', marginTop: 12}}>Qué revisar antes de gastar en publicidad.</div>
    </div>
    {/* La foto del producto en uso, hasta abajo */}
    <div style={{position: 'absolute', left: 0, right: 0, top: 760, bottom: 0, overflow: 'hidden'}}>
      <Img src={foto('mesa-2-google.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 40%'}} />
      <div style={{position: 'absolute', right: 70, top: 150, background: '#FFFFFF', borderRadius: 18, padding: '26px 30px', fontSize: 43, lineHeight: 1.32,
        color: '#111', boxShadow: '0 6px 22px rgba(0,0,0,.18)', maxWidth: 620}}>
        Buscando esto encontré las placas Coloz <span style={{fontFamily: "'Segoe UI Emoji', 'Apple Color Emoji', sans-serif"}}>👀</span>
      </div>
      {/* La anotación a mano: la frase abajo y la flecha que sube hasta la placa */}
      <svg width="200" height="260" viewBox="0 0 200 260" style={{position: 'absolute', left: 520, top: 690}}>
        <path d="M150 245 C 175 170, 140 90, 70 32" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
        <path d="M66 70 L68 30 L106 40" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div style={{position: 'absolute', left: 120, right: 60, top: 960, fontFamily: LETRAS.mano, fontSize: 54, color: '#FFFFFF', transform: 'rotate(-3deg)',
        textShadow: '0 3px 14px rgba(0,0,0,.7)', textAlign: 'right'}}>
        Apoyan el celu acá y te dejan la reseña
      </div>
    </div>
  </AbsoluteFill>
);

// 2 · El comentario, como IMG_4512.
const ComentarioVertical: React.FC<{arriba?: number}> = ({arriba = 200}) => (
  <AbsoluteFill style={{fontFamily: ARIAL}}>
    <Img src={foto('toque-vertical.png')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,.5) 0%, rgba(0,0,0,.3) 30%, rgba(0,0,0,0) 44%)'}} />
    <div style={{position: 'absolute', left: 70, top: arriba, width: 720, background: '#FFFFFF', borderRadius: 30, padding: '26px 32px', display: 'flex', gap: 24,
      boxShadow: '0 8px 26px rgba(0,0,0,.18)'}}>
      <div style={{width: 80, height: 80, borderRadius: '50%', background: '#DBDBDB', flexShrink: 0, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', overflow: 'hidden'}}>
        <svg width="66" height="66" viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="4.6" fill="#FFFFFF" /><path d="M2.5 23c.6-5.2 4.6-8.4 9.5-8.4s8.9 3.2 9.5 8.4z" fill="#FFFFFF" /></svg>
      </div>
      <div>
        <div style={{fontSize: 30, color: '#8e8e8e'}}>tomas.m</div>
        <div style={{fontSize: 40, color: '#111', lineHeight: 1.3, marginTop: 4}}>¿Y cómo consigo más reseñas con eso? <span style={{fontFamily: "'Segoe UI Emoji', sans-serif"}}>🤔</span></div>
      </div>
    </div>
    <div style={{position: 'absolute', left: 74, right: 60, top: arriba + 270, fontSize: 45, lineHeight: 1.3, color: '#FFFFFF', fontWeight: 500,
      textShadow: '0 2px 14px rgba(0,0,0,.6)'}}>
      Casi nadie la deja por fiaca de buscarte.<br />Con esto apoyan el celu y se abre sola.
    </div>
  </AbsoluteFill>
);

export const ANUNCIOS_VERTICALES = [BusquedaVertical, ComentarioVertical];

export const AnunciosVerticales: React.FC = () => {
  cargarFuente();
  const Anuncio = ANUNCIOS_VERTICALES[useCurrentFrame()];
  return <AbsoluteFill style={{background: '#FFFFFF'}}>{Anuncio ? <Anuncio /> : null}</AbsoluteFill>;
};

// El mismo comentario para el feed (1080 × 1350): la foto se recorta al medio y el globo sube.
export const ComentarioFeed: React.FC = () => {
  cargarFuente();
  return <ComentarioVertical arriba={80} />;
};

// 3 · Sin y con Coloz para historias y reels (1080 × 1920): la misma mesa, cada mitad de 957. Los textos van en la
// parte de arriba de cada mitad, lejos de lo que tapan historias (arriba el nombre, abajo el botón).
const MITAD_V = 957;
const PastillaV: React.FC<{color: string; fondo: string; children: React.ReactNode}> = ({color, fondo, children}) => (
  <div style={{display: 'inline-block', background: fondo, color, borderRadius: 999, padding: '16px 32px', fontSize: 34, fontWeight: 800, letterSpacing: 2.5}}>{children}</div>
);
const GrandeV: React.FC<{color?: string; children: React.ReactNode}> = ({color = COLOR.texto, children}) => (
  <div style={{fontSize: 76, fontWeight: 800, color, lineHeight: 1.04, letterSpacing: -1.2}}>{children}</div>
);
const MitadV: React.FC<{img: string; top: number; sin?: boolean; textoArriba: number; children: React.ReactNode}> = ({img, top, sin, textoArriba, children}) => (
  <div style={{position: 'absolute', left: 0, top, width: 1080, height: MITAD_V, overflow: 'hidden'}}>
    <Img src={foto(img)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: sin ? 'grayscale(1) brightness(.72) contrast(1.08)' : 'saturate(1.05)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(14,14,12,.9) 0%, rgba(14,14,12,.55) 40%, rgba(14,14,12,0) 64%)'}} />
    <div style={{position: 'absolute', left: 60, top: textoArriba, width: 780}}>{children}</div>
  </div>
);
export const SinConVertical: React.FC = () => {
  cargarFuente();
  return (
    <AbsoluteFill style={{fontFamily: FUENTE, background: COLOR.negro}}>
      <MitadV img="mesa-sin-cartel-alta.jpg" top={0} sin textoArriba={330}>
        <PastillaV color="#FFFFFF" fondo={COLOR.rojo}>SIN COLOZ</PastillaV>
        <div style={{marginTop: 38}}><GrandeV>Se fueron contentos.</GrandeV></div>
        <div style={{marginTop: 12}}><GrandeV color={COLOR.rojo}>0 reseñas.</GrandeV></div>
      </MitadV>
      <MitadV img="mesa-con-cartel-alta.jpg" top={MITAD_V + 6} textoArriba={80}>
        <PastillaV color={COLOR.negro} fondo={COLOR.dorado}>CON COLOZ</PastillaV>
        <div style={{marginTop: 38}}><GrandeV>Apoyaron el celu.</GrandeV></div>
        <div style={{marginTop: 12}}><GrandeV color={COLOR.dorado}>Dejaron la reseña.</GrandeV></div>
        <div style={{marginTop: 34, fontSize: 32, fontWeight: 700, color: COLOR.texto, display: 'flex', gap: 12, alignItems: 'center', whiteSpace: 'nowrap'}}>
          <span>Más reseñas</span><span style={{color: COLOR.dorado}}>→</span><span>más arriba en Google</span><span style={{color: COLOR.dorado}}>→</span><span>más clientes</span>
        </div>
      </MitadV>
      <div style={{position: 'absolute', left: 0, top: MITAD_V, width: 1080, height: 6, background: COLOR.dorado}} />
    </AbsoluteFill>
  );
};
