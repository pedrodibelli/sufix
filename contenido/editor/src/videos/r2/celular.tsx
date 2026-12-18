// El celular del R2 (3/11/2026): activar un cartel y ver cuántas reseñas sumó cada local. Hecho nuevo para este video
// (Pedro: "creá algo nuevo", no las pantallas del #43). Un iPhone entero, con sus proporciones, flotando sobre la ciudad
// oscurecida; nada gris alrededor y la barra de abajo adentro de la pantalla. Los locales son los tres de la cuadra del
// video, con DATOS DE EJEMPLO a la vista (las pantallas con números siempre lo dicen).
import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {COLOR, FUENTE} from '../../coloz/marca';

// el celular: 560 x 1150 (proporción de un iPhone), centrado en x 540
export const CEL = {ancho: 560, alto: 1150, x: 260, y: 290, radio: 86, marco: 14};
export const SUBS_CELULAR = 1590; // los subtítulos van debajo del celular

export const suave = Easing.bezier(0.16, 1, 0.3, 1);
export const tramo = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: suave});

export const TINTA = '#16171a';
export const GRIS = '#6b6e76';
export const LINEA = '#e6e3dc';
export const PAPEL = '#f7f5f0';

type Props = {desde: number; panel: number; hasta: number; cuantas: number; cada: number; color: string};

// La cáscara del iPhone, para cualquier pantalla (la usan también R1, R3 y R4). fondo: cuánto se oscurece lo de atrás.
export const Telefono: React.FC<{desde: number; hasta: number; color: string; fondo?: number; papel?: string; blanca?: boolean; children: React.ReactNode}> = ({desde, hasta, color, fondo = 0.66, papel = PAPEL, blanca, children}) => {
  const frame = useCurrentFrame();
  if (frame < desde - 2 || frame >= hasta) return null;
  return (
    <AbsoluteFill>
      {/* lo de atrás sigue, más oscuro */}
      <AbsoluteFill style={{backgroundColor: '#05070c', opacity: interpolate(frame, [desde - 2, desde + 8], [0, fondo], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse 46% 36% at 50% 52%, ${color}33, transparent 70%)`, opacity: tramo(frame, desde, desde + 14)}} />
      <div
        style={{
          position: 'absolute', left: CEL.x, top: CEL.y, width: CEL.ancho, height: CEL.alto, borderRadius: CEL.radio,
          background: 'linear-gradient(145deg, #2a2b2f, #0c0c0e 40%, #1b1c1f)',
          boxShadow: '0 0 0 2px rgba(255,255,255,.14), 0 50px 120px rgba(0,0,0,.65), inset 0 0 0 1px rgba(255,255,255,.06)',
          translate: interpolate(frame, [desde, desde + 16], ['0px 260px', '0px 0px'], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: suave}),
          opacity: interpolate(frame, [desde - 2, desde + 6, hasta - 6, hasta], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          scale: interpolate(frame, [hasta - 8, hasta], [1, 0.92], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: suave}),
        }}
      >
        {/* botones del costado */}
        <div style={{position: 'absolute', left: -5, top: 230, width: 5, height: 80, borderRadius: 3, background: '#1c1d20'}} />
        <div style={{position: 'absolute', left: -5, top: 330, width: 5, height: 80, borderRadius: 3, background: '#1c1d20'}} />
        <div style={{position: 'absolute', right: -5, top: 280, width: 5, height: 120, borderRadius: 3, background: '#1c1d20'}} />
        <div
          style={{
            position: 'absolute', left: CEL.marco, top: CEL.marco, right: CEL.marco, bottom: CEL.marco,
            borderRadius: CEL.radio - CEL.marco, overflow: 'hidden', background: papel, fontFamily: FUENTE, color: TINTA,
          }}
        >
          {children}
          <BarraEstado blanca={blanca} />
          {/* la isla y la barrita de abajo, siempre adentro de la pantalla */}
          <div style={{position: 'absolute', top: 18, left: '50%', width: 150, height: 42, marginLeft: -75, borderRadius: 21, background: '#000', zIndex: 6}} />
          <div style={{position: 'absolute', bottom: 12, left: '50%', width: 170, height: 6, marginLeft: -85, borderRadius: 3, background: blanca ? '#fff' : TINTA, opacity: 0.85, zIndex: 6}} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Celular: React.FC<Props> = (p) => (
  <Telefono desde={p.desde} hasta={p.hasta} color={p.color}>
    <Pantallas {...p} />
  </Telefono>
);

export const BarraEstado: React.FC<{blanca?: boolean}> = ({blanca}) => (
  <div style={{position: 'absolute', top: 26, left: 44, right: 40, height: 30, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 700, fontSize: 26, color: blanca ? '#fff' : TINTA, zIndex: 5}}>
    <span>9:41</span>
    <span style={{display: 'flex', gap: 8, alignItems: 'center'}}>
      <span style={{display: 'flex', gap: 3, alignItems: 'flex-end'}}>
        {[8, 12, 16, 20].map((h) => (
          <span key={h} style={{width: 5, height: h, borderRadius: 2, background: 'currentColor'}} />
        ))}
      </span>
      <span style={{width: 40, height: 20, borderRadius: 6, border: '2px solid currentColor', padding: 2, boxSizing: 'border-box'}}>
        <span style={{display: 'block', width: '78%', height: '100%', borderRadius: 3, background: 'currentColor'}} />
      </span>
    </span>
  </div>
);

export const Encabezado: React.FC<{ejemplo?: boolean}> = ({ejemplo = true}) => (
  <div style={{position: 'absolute', top: 84, left: 34, right: 34, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
      <div style={{width: 52, height: 52, borderRadius: 14, background: COLOR.negro, color: COLOR.dorado, fontWeight: 800, fontSize: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', letterSpacing: -1}}>CZ</div>
      <span style={{fontWeight: 800, fontSize: 28, letterSpacing: -0.5}}>Coloz NFC</span>
    </div>
    {ejemplo && <span style={{fontSize: 16, fontWeight: 800, letterSpacing: 1, padding: '7px 12px', borderRadius: 20, background: '#ece9e1', color: GRIS}}>DATOS DE EJEMPLO</span>}
  </div>
);

const Pantallas: React.FC<Props> = (p) => {
  const frame = useCurrentFrame();
  // de una pantalla a la otra: la primera se va a la izquierda y entra la segunda
  const pasa = tramo(frame, p.panel - 2, p.panel + 8);
  return (
    <>
      {pasa < 1 && (
        <div style={{position: 'absolute', inset: 0, translate: `${-pasa * 100}% 0px`}}>
          <Activar desde={p.desde} color={p.color} />
        </div>
      )}
      {pasa > 0 && (
        <div style={{position: 'absolute', inset: 0, translate: `${(1 - pasa) * 100}% 0px`}}>
          <MisLocales {...p} />
        </div>
      )}
    </>
  );
};

// ---------- 1. Activar un cartel ----------
const NEGOCIO = 'Café La Esquina';

export const Activar: React.FC<{desde: number; color: string; escribe?: [number, number]; elige?: number; toca?: number}> = ({desde, color, escribe = [3, 13], elige = 19, toca = 24}) => {
  const f = useCurrentFrame() - desde;
  const letras = Math.floor(interpolate(f, escribe, [0, NEGOCIO.length], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const lista = tramo(f, escribe[1], escribe[1] + 3) * (1 - tramo(f, elige, elige + 3));
  const elegido = f >= elige;
  const toqueLista = interpolate(f, [elige - 3, elige - 1, elige + 1], [0, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const toqueBoton = interpolate(f, [toca - 2, toca, toca + 2], [0, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const listo = tramo(f, toca + 1, toca + 8);
  return (
    <div style={{position: 'absolute', inset: 0, background: PAPEL}}>
      <Encabezado />
      <div style={{position: 'absolute', top: 170, left: 34, right: 34}}>
        <div style={{fontWeight: 800, fontSize: 46, letterSpacing: -1.2}}>Activar cartel</div>
        {/* el cartel escaneado */}
        <div style={{marginTop: 22, display: 'flex', alignItems: 'center', gap: 18, padding: 18, borderRadius: 22, background: '#fff', border: `1px solid ${LINEA}`}}>
          <Img src={staticFile('r2/placa-negro.jpg')} style={{width: 92, height: 92, borderRadius: 8}} />
          <div>
            <div style={{fontWeight: 700, fontSize: 26}}>Cartel A7K2</div>
            <div style={{marginTop: 8, display: 'inline-block', fontSize: 18, fontWeight: 800, padding: '5px 12px', borderRadius: 14, background: listo > 0.5 ? '#dcf5e4' : '#fdebd7', color: listo > 0.5 ? '#1c7a43' : '#b36a12'}}>
              {listo > 0.5 ? 'Activo' : 'Sin activar'}
            </div>
          </div>
        </div>
        {/* el buscador */}
        <div style={{marginTop: 34, fontSize: 22, fontWeight: 700, color: GRIS}}>¿De qué negocio es?</div>
        <div style={{marginTop: 10, height: 74, borderRadius: 18, background: '#fff', border: `2px solid ${letras > 0 && !elegido ? color : LINEA}`, display: 'flex', alignItems: 'center', gap: 14, padding: '0 20px'}}>
          <span style={{width: 22, height: 22, borderRadius: 11, border: `3px solid ${GRIS}`, boxSizing: 'border-box'}} />
          <span style={{fontSize: 28, fontWeight: 600}}>
            {NEGOCIO.slice(0, letras)}
            {!elegido && letras < NEGOCIO.length && <span style={{color, opacity: Math.floor(f / 6) % 2 ? 0 : 1}}>|</span>}
          </span>
          {elegido && <span style={{marginLeft: 'auto', color: '#1c7a43', fontWeight: 900, fontSize: 30}}>✓</span>}
        </div>
        {/* los resultados de Google */}
        <div style={{marginTop: 10, borderRadius: 18, background: '#fff', border: `1px solid ${LINEA}`, overflow: 'hidden', opacity: lista, translate: `0px ${(1 - lista) * -10}px`, boxShadow: '0 16px 40px rgba(0,0,0,.12)'}}>
          {[
            [NEGOCIO, '4,6'],
            ['Café La Estación', '4,3'],
          ].map(([n, r], k) => (
            <div key={n} style={{padding: '18px 22px', borderTop: k ? `1px solid ${LINEA}` : 'none', background: k === 0 && toqueLista > 0 ? `${color}${Math.round(toqueLista * 60 + 20).toString(16)}` : 'transparent'}}>
              <div style={{fontWeight: 700, fontSize: 26}}>{n}</div>
              <div style={{fontSize: 20, color: GRIS, marginTop: 4}}>
                <span style={{color: '#fbbc04'}}>★</span> {r} · en Google Maps
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* el botón */}
      <div style={{position: 'absolute', left: 34, right: 34, bottom: 70, height: 88, borderRadius: 24, background: elegido ? color : '#d9dde5', color: elegido ? COLOR.negro : '#8a8f99', fontWeight: 800, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', scale: 1 - toqueBoton * 0.05}}>
        Activar cartel
      </div>
      {/* listo */}
      {listo > 0 && (
        <div style={{position: 'absolute', inset: 0, background: `rgba(247,245,240,${listo * 0.97})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22}}>
          <div style={{width: 170, height: 170, borderRadius: 85, background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 100, fontWeight: 900, color: COLOR.negro, scale: interpolate(f, [toca + 1, toca + 8], [0.4, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.34, 1.56, 0.64, 1)})}}>✓</div>
          <div style={{fontWeight: 800, fontSize: 48, letterSpacing: -1, opacity: listo}}>¡Activado!</div>
          <div style={{fontSize: 24, color: GRIS, textAlign: 'center', opacity: listo}}>
            El NFC y el QR ya llevan a<br />
            <b style={{color: TINTA}}>{NEGOCIO}</b>
          </div>
          <div style={{display: 'flex', gap: 14, opacity: listo}}>
            {['NFC ✓', 'QR ✓'].map((c) => (
              <span key={c} style={{fontSize: 24, fontWeight: 800, padding: '10px 20px', borderRadius: 20, background: '#dcf5e4', color: '#1c7a43'}}>{c}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ---------- 2. Mis locales: cuántas reseñas sumó cada uno ----------
// Los tres de la cuadra del video. Ejemplo: no son clientes de verdad.
const LOCALES: {nombre: string; antes: number; suma: number; barras: number[]}[] = [
  {nombre: 'Café La Esquina', antes: 120, suma: 14, barras: [1, 2, 1, 3, 2, 3, 2]},
  {nombre: 'Peluquería Centro', antes: 86, suma: 18, barras: [2, 3, 2, 3, 3, 2, 3]},
  {nombre: 'Farmacia del Parque', antes: 54, suma: 9, barras: [1, 1, 2, 1, 2, 1, 1]},
];

export const MisLocales: React.FC<{panel: number; cuantas: number; cada: number; color: string}> = ({panel, cuantas, cada, color}) => {
  const frame = useCurrentFrame();
  const total = LOCALES.reduce((a, l) => a + l.suma, 0);
  const cuenta = tramo(frame, cuantas, cuantas + 20);
  return (
    <div style={{position: 'absolute', inset: 0, background: PAPEL}}>
      <Encabezado />
      <div style={{position: 'absolute', top: 170, left: 34, right: 34}}>
        <div style={{fontWeight: 800, fontSize: 46, letterSpacing: -1.2}}>Mis locales</div>
        <div style={{fontSize: 22, color: GRIS, marginTop: 4}}>3 carteles activos · último mes</div>
        {/* el total */}
        <div style={{marginTop: 22, padding: '22px 26px', borderRadius: 24, background: TINTA, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', opacity: tramo(frame, panel + 4, panel + 12)}}>
          <div style={{fontSize: 22, fontWeight: 700, lineHeight: 1.25}}>
            Reseñas sumadas
            <br />
            <span style={{color: '#9aa0aa', fontWeight: 500}}>en tus 3 locales</span>
          </div>
          <div style={{fontSize: 72, fontWeight: 900, color, letterSpacing: -2}}>+{Math.round(total * cuenta)}</div>
        </div>
        {/* un local por tarjeta */}
        {LOCALES.map((l, k) => {
          const entra = tramo(frame, panel + 8 + k * 4, panel + 18 + k * 4);
          const suma = Math.round(l.suma * tramo(frame, cuantas + k * 4, cuantas + 22 + k * 4));
          const marca = k === 0 ? tramo(frame, cuantas, cuantas + 8) : 0;
          const late = interpolate(frame, [cada + k * 9, cada + k * 9 + 5, cada + k * 9 + 12], [0, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          return (
            <div
              key={l.nombre}
              style={{
                marginTop: 16, padding: '20px 22px', borderRadius: 22, background: '#fff', border: `1px solid ${LINEA}`,
                boxShadow: `0 0 0 ${Math.max(marca, late) * 4}px ${color}, 0 10px 26px rgba(0,0,0,.06)`,
                opacity: entra, translate: `0px ${(1 - entra) * 30}px`, scale: 1 + late * 0.03,
                display: 'flex', alignItems: 'center', gap: 18,
              }}
            >
              <div style={{flex: 1}}>
                <div style={{fontWeight: 800, fontSize: 27, letterSpacing: -0.4}}>{l.nombre}</div>
                <div style={{fontSize: 20, color: GRIS, marginTop: 5}}>
                  <span style={{color: '#fbbc04'}}>★</span> {l.antes} → <b style={{color: TINTA}}>{l.antes + suma}</b> reseñas
                </div>
              </div>
              {/* las reseñas de cada semana, creciendo */}
              <div style={{display: 'flex', alignItems: 'flex-end', gap: 5, height: 52}}>
                {l.barras.map((b, j) => (
                  <div key={j} style={{width: 9, borderRadius: 3, background: color, height: 10 + b * 13 * tramo(frame, cuantas + j * 2 + k * 3, cuantas + 12 + j * 2 + k * 3)}} />
                ))}
              </div>
              <div style={{minWidth: 76, textAlign: 'right', fontSize: 38, fontWeight: 900, color: '#1c7a43'}}>+{suma}</div>
            </div>
          );
        })}
      </div>
      {/* la barra de abajo, adentro de la pantalla */}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 104, background: '#fff', borderTop: `1px solid ${LINEA}`, display: 'flex', justifyContent: 'space-around', alignItems: 'flex-start', paddingTop: 16}}>
        {['Inicio', 'Carteles', 'Cuenta'].map((n, k) => (
          <div key={n} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, color: k === 0 ? TINTA : '#a3a6ad', fontSize: 18, fontWeight: 700}}>
            <span style={{width: 30, height: 30, borderRadius: k === 1 ? 6 : 15, border: `3px solid ${k === 0 ? TINTA : '#a3a6ad'}`, boxSizing: 'border-box'}} />
            {n}
          </div>
        ))}
      </div>
    </div>
  );
};
