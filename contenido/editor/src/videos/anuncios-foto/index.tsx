// Anuncios en foto para Instagram (25/10/2026, idea de Pedro de un video de "anuncios que no parecen anuncios"):
// 1 · una búsqueda de Google con Coloz como respuesta, 2 · la respuesta a un comentario (la objeción del precio) y
// 3 · pantalla dividida, sin Coloz y con Coloz. 1080 × 1350 (4:5, el feed). Uno por cuadro:
// `npx remotion render src/index.ts anuncios-foto ../material/anuncios-foto --sequence --image-format=png`.
// Fotos reales en public/crudos/anuncios (recortes del bodegón, American Cotton y la toma del toque, #45).
// Textos sin dos puntos (voz de Pedro). El título y la descripción del resultado son los reales de coloznfc.com.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {COLOR, FUENTE, cargarFuente} from '../../coloz/marca';

const foto = (f: string) => staticFile(`crudos/anuncios/${f}`);
const ARIAL = 'Arial, Helvetica, sans-serif';

// La "G" de Google (el ícono del buscador de la app).
const G: React.FC<{tam: number}> = ({tam}) => (
  <svg width={tam} height={tam} viewBox="0 0 48 48">
    <path fill="#4285F4" d="M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.08-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17z" />
    <path fill="#34A853" d="M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46z" />
    <path fill="#FBBC05" d="M11.69 28.18C11.25 26.86 11 25.45 11 24s.25-2.86.69-4.18v-5.7H4.34C2.85 17.09 2 20.45 2 24c0 3.55.85 6.91 2.34 9.88l7.35-5.7z" />
    <path fill="#EA4335" d="M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2 15.4 2 7.96 6.93 4.34 14.12l7.35 5.7c1.73-5.2 6.58-9.07 12.31-9.07z" />
  </svg>
);

// El logo CZ de Coloz en un círculo negro (el favicon del resultado y el avatar de la respuesta).
const Avatar: React.FC<{tam: number}> = ({tam}) => (
  <div style={{width: tam, height: tam, borderRadius: '50%', background: COLOR.negro, display: 'flex', alignItems: 'center', justifyContent: 'center',
    border: '1px solid rgba(0,0,0,.08)', flexShrink: 0}}>
    <span style={{fontFamily: FUENTE, fontWeight: 800, fontSize: tam * 0.4, color: COLOR.dorado, letterSpacing: -tam * 0.02}}>CZ</span>
  </div>
);

const Barra: React.FC<{oscuro?: boolean}> = ({oscuro}) => {
  const c = oscuro ? '#FFFFFF' : '#000000';
  return (
    <div style={{height: 120, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 70px 0', fontFamily: ARIAL, color: c}}>
      <span style={{fontSize: 44, fontWeight: 700, letterSpacing: -0.5}}>9:41</span>
      <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
        <svg width="52" height="32" viewBox="0 0 26 16">{[0, 1, 2, 3].map((i) => <rect key={i} x={i * 7} y={12 - i * 4} width="5" height={4 + i * 4} rx="1.2" fill={c} />)}</svg>
        <svg width="46" height="34" viewBox="0 0 23 17"><path d="M11.5 3C7.6 3 4.1 4.5 1.5 7l1.7 1.8C5.4 6.7 8.3 5.5 11.5 5.5s6.1 1.2 8.3 3.3L21.5 7C18.9 4.5 15.4 3 11.5 3zm0 5c-2.4 0-4.6.9-6.2 2.5l1.8 1.8c1.1-1.1 2.7-1.8 4.4-1.8s3.3.7 4.4 1.8l1.8-1.8C16.1 8.9 13.9 8 11.5 8zm0 5c-.9 0-1.7.4-2.3 1l2.3 2.3 2.3-2.3c-.6-.6-1.4-1-2.3-1z" fill={c} /></svg>
        <div style={{width: 64, height: 32, border: `3px solid ${c}`, borderRadius: 10, padding: 3, opacity: 0.95, position: 'relative'}}>
          <div style={{width: '78%', height: '100%', background: c, borderRadius: 5}} />
        </div>
      </div>
    </div>
  );
};

// 1. La búsqueda de Google: la pregunta del dueño y Coloz como fragmento destacado.
const Busqueda: React.FC<{vertical?: boolean}> = ({vertical}) => (
  <AbsoluteFill style={{background: '#FFFFFF', fontFamily: ARIAL, color: '#202124'}}>
    {/* En la vertical, aire arriba: en historias esa franja la tapan el nombre y la barrita. */}
    {vertical ? <div style={{height: 190, flexShrink: 0}} /> : null}
    <Barra />
    {/* El buscador */}
    <div style={{margin: '18px 40px 0', height: 132, borderRadius: 66, background: '#FFFFFF', boxShadow: '0 2px 10px rgba(32,33,36,.18)',
      display: 'flex', alignItems: 'center', padding: '0 34px', gap: 28}}>
      <G tam={54} />
      <span style={{flex: 1, fontSize: 38, color: '#202124', whiteSpace: 'nowrap'}}>cómo conseguir más clientes para mi local</span>
      <svg width="40" height="40" viewBox="0 0 24 24"><path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" fill="#70757a" /></svg>
    </div>
    {/* Las pestañas */}
    <div style={{display: 'flex', gap: 54, padding: '44px 64px 0', fontSize: 38, color: '#5f6368', borderBottom: '2px solid #ebebeb'}}>
      {['Todo', 'Imágenes', 'Videos', 'Maps', 'Noticias', 'Shopping'].map((t, i) => (
        <div key={t} style={{paddingBottom: 26, color: i === 0 ? '#202124' : '#5f6368', fontWeight: i === 0 ? 700 : 400,
          borderBottom: i === 0 ? '6px solid #202124' : '6px solid transparent'}}>{t}</div>
      ))}
    </div>
    {/* El fragmento destacado */}
    <div style={{margin: '40px 40px 0', borderRadius: 40, border: '2px solid #dadce0', overflow: 'hidden', background: '#FFFFFF', flexShrink: 0}}>
      <Img src={foto('placas-google.jpg')} style={{width: '100%', height: vertical ? 470 : 400, objectFit: 'cover', display: 'block'}} />
      <div style={{padding: '36px 44px 40px'}}>
        <div style={{fontSize: 41, lineHeight: 1.42, color: '#202124'}}>
          La forma más simple es <b>tener más reseñas en Google</b>. Los locales con más reseñas aparecen primero en Maps.
          Con una <b>placa NFC</b> tu cliente apoya el celular y deja la reseña en segundos.
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 34}}>
          <Avatar tam={62} />
          <div>
            <div style={{fontSize: 36, color: '#202124'}}>Coloz NFC</div>
            <div style={{fontSize: 31, color: '#4d5156'}}>https://coloznfc.com</div>
          </div>
        </div>
        <div style={{fontSize: 46, color: '#1a0dab', marginTop: 18, lineHeight: 1.25}}>Tarjeta NFC para reseñas de Google | Placa y exhibidor Coloz</div>
      </div>
    </div>
    {vertical ? (
      <div style={{flexShrink: 0}}>
        <div style={{margin: '48px 64px 0', fontSize: 44, fontWeight: 700, color: '#202124'}}>Más preguntas</div>
        {['¿Por qué mi competencia aparece primero?', '¿Cómo hago para que me dejen reseñas?'].map((q) => (
          <div key={q} style={{margin: '0 64px', padding: '30px 0', borderTop: '2px solid #ebebeb', display: 'flex', justifyContent: 'space-between', fontSize: 39, color: '#202124'}}>
            <span>{q}</span>
            <svg width="40" height="40" viewBox="0 0 24 24"><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z" fill="#5f6368" /></svg>
          </div>
        ))}
      </div>
    ) : null}
  </AbsoluteFill>
);

// 2. La respuesta a un comentario (v2, Pedro: "la pregunta sea ¿y cómo consigo más reseñas con eso?"), sobre el
// exhibidor en la barra del bodegón.
const Comentario: React.FC = () => (
  <AbsoluteFill style={{fontFamily: ARIAL}}>
    <Img src={foto('bodegon-comentario.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,.45) 0%, rgba(0,0,0,0) 26%, rgba(0,0,0,0) 46%, rgba(0,0,0,.6) 64%, rgba(0,0,0,.88) 100%)'}} />
    <div style={{position: 'absolute', top: 70, left: 44, right: 44}}>
      {/* El comentario */}
      <div style={{background: '#FFFFFF', borderRadius: 38, padding: '30px 36px', display: 'flex', gap: 24, boxShadow: '0 16px 40px rgba(0,0,0,.35)'}}>
        <div style={{width: 76, height: 76, borderRadius: '50%', background: '#DBDBDB', flexShrink: 0, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', overflow: 'hidden'}}>
          <svg width="62" height="62" viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="4.6" fill="#FFFFFF" /><path d="M2.5 23c.6-5.2 4.6-8.4 9.5-8.4s8.9 3.2 9.5 8.4z" fill="#FFFFFF" /></svg>
        </div>
        <div style={{flex: 1}}>
          <div style={{fontSize: 30, fontWeight: 700, color: '#000'}}>tomas.m</div>
          <div style={{fontSize: 44, color: '#000', lineHeight: 1.3, marginTop: 6}}>¿Y cómo consigo más reseñas con eso?</div>
        </div>
      </div>
    </div>
    <div style={{position: 'absolute', left: 64, right: 64, bottom: 76, fontFamily: FUENTE, color: '#FFFFFF', textShadow: '0 4px 24px rgba(0,0,0,.55)'}}>
      <div style={{fontSize: 50, fontWeight: 700, lineHeight: 1.2, letterSpacing: -0.5}}>
        El cliente casi nunca te deja la reseña porque le da fiaca buscarte. Con esto apoya el celu y la deja en segundos.
      </div>
      <div style={{fontSize: 50, fontWeight: 800, lineHeight: 1.2, letterSpacing: -0.5, color: COLOR.dorado, marginTop: 22}}>
        Más reseñas, más arriba en Google,<br />más clientes.
      </div>
      <div style={{fontSize: 30, fontWeight: 600, color: 'rgba(255,255,255,.8)', marginTop: 26}}>coloznfc.com · desde $29.000</div>
    </div>
  </AbsoluteFill>
);

// 3. Pantalla dividida: la mesa que se fue sin dejar reseña y el toque con la reseña abierta.
const Pastilla: React.FC<{color: string; fondo: string; children: React.ReactNode}> = ({color, fondo, children}) => (
  <div style={{display: 'inline-block', background: fondo, color, borderRadius: 999, padding: '14px 28px', fontSize: 30, fontWeight: 800, letterSpacing: 2.5}}>{children}</div>
);
// v2 (Pedro, 25/10/2026): la misma mesa del bodegón arriba sin el cartel (sacado de la foto) y abajo con el cartel, y
// los resultados de cada lado. Abajo, la cadena de lo que trae.
const MITAD = 600;
const Mitad: React.FC<{img: string; top: number; sin?: boolean; children: React.ReactNode}> = ({img, top, sin, children}) => (
  <div style={{position: 'absolute', left: 0, top, width: 1080, height: MITAD, overflow: 'hidden'}}>
    <Img src={foto(img)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: sin ? 'grayscale(1) brightness(.72) contrast(1.08)' : 'saturate(1.05)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(14,14,12,.88) 0%, rgba(14,14,12,.55) 38%, rgba(14,14,12,0) 62%)'}} />
    <div style={{position: 'absolute', left: 56, top: 0, bottom: 0, width: 560, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>{children}</div>
  </div>
);
const Grande: React.FC<{color?: string; children: React.ReactNode}> = ({color = COLOR.texto, children}) => (
  <div style={{fontSize: 66, fontWeight: 800, color, lineHeight: 1.04, letterSpacing: -1}}>{children}</div>
);
const Dividida: React.FC = () => (
  <AbsoluteFill style={{fontFamily: FUENTE, background: COLOR.negro}}>
    <Mitad img="mesa-sin-cartel.jpg" top={0} sin>
      <div><Pastilla color="#FFFFFF" fondo={COLOR.rojo}>SIN COLOZ</Pastilla></div>
      <div style={{marginTop: 34}}><Grande>Se fueron contentos.</Grande></div>
      <div style={{marginTop: 10}}><Grande color={COLOR.rojo}>0 reseñas.</Grande></div>
    </Mitad>
    <Mitad img="mesa-con-cartel.jpg" top={MITAD + 6}>
      <div><Pastilla color={COLOR.negro} fondo={COLOR.dorado}>CON COLOZ</Pastilla></div>
      <div style={{marginTop: 34}}><Grande>Apoyaron el celu.</Grande></div>
      <div style={{marginTop: 10}}><Grande color={COLOR.dorado}>Dejaron la reseña.</Grande></div>
    </Mitad>
    <div style={{position: 'absolute', left: 0, top: MITAD, width: 1080, height: 6, background: COLOR.dorado}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: MITAD * 2 + 6, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
      gap: 18, fontSize: 33, fontWeight: 700, color: COLOR.texto}}>
      {['Más reseñas', 'más arriba en Google', 'más clientes'].map((t, i) => (
        <React.Fragment key={t}>
          {i > 0 ? <span style={{color: COLOR.dorado, fontSize: 36}}>→</span> : null}
          <span>{t}</span>
        </React.Fragment>
      ))}
    </div>
  </AbsoluteFill>
);

export const ANUNCIOS_FOTO = [Busqueda, Comentario, Dividida];

export const AnunciosFoto: React.FC = () => {
  cargarFuente();
  const Anuncio = ANUNCIOS_FOTO[useCurrentFrame()];
  return <AbsoluteFill style={{background: COLOR.negro}}>{Anuncio ? <Anuncio /> : null}</AbsoluteFill>;
};

// La búsqueda de Google para historias y reels (1080 × 1920), el mismo diseño con aire arriba y más preguntas abajo.
export const BusquedaAlta: React.FC = () => {
  cargarFuente();
  return <Busqueda vertical />;
};
