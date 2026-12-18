// Pantallas nuevas del celular para R1, R3 y R4 (van adentro de <Telefono> de r2/celular). Todos los tiempos son
// frames del video. Las que muestran números inventados llevan DATOS DE EJEMPLO; la del bodegón son sus números reales
// (el dueño dio permiso): 553 reseñas el 2/10 y 640 el 30/10.
import React from 'react';
import {Easing, Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {COLOR} from '../../coloz/marca';
import {Encabezado, GRIS, LINEA, PAPEL, TINTA, tramo} from '../r2/celular';
import {CELESTE, VERDE} from './comun';

const rebota = Easing.bezier(0.34, 1.56, 0.64, 1);
const toque = (f: number, en: number) => interpolate(f, [en - 2, en, en + 3], [0, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

// el dedo que toca: un círculo que se achica
const Dedo: React.FC<{x: number; y: number; en: number}> = ({x, y, en}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [en - 6, en - 1, en + 2, en + 8], [0, 0.9, 0.9, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  if (o <= 0) return null;
  const r = interpolate(f, [en - 6, en, en + 8], [70, 44, 80], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <div style={{position: 'absolute', left: x - r / 2, top: y - r / 2, width: r, height: r, borderRadius: r, background: 'rgba(40,40,48,.28)', border: '3px solid rgba(255,255,255,.85)', opacity: o, zIndex: 20}} />;
};

// ---------- La cámara del celu leyendo el QR de la placa ----------
// La placa en la mesa (el diseño real), la cámara se acerca y en "detecta" aparece el recuadro y el link.
export const PantallaCamara: React.FC<{desde: number; detecta: number; abre: number}> = ({desde, detecta, abre}) => {
  const f = useCurrentFrame();
  const acerca = tramo(f, desde, detecta + 4);
  const mano = (k: number) => Math.sin((f + k) * 0.13) * 4 + Math.sin((f + k) * 0.051) * 6;
  const ve = tramo(f, detecta, detecta + 6);
  const pill = interpolate(f, [detecta + 3, detecta + 10], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: rebota});
  // la placa: 420 px; el QR va de 0,586 a 0,828 de ancho y de 0,625 a 0,869 de alto
  const L = 420;
  const qr = {x: 0.586 * L, y: 0.625 * L, w: 0.242 * L, h: 0.244 * L};
  const marco = interpolate(ve, [0, 1], [1.5, 1]);
  return (
    <div style={{position: 'absolute', inset: 0, background: '#000', overflow: 'hidden'}}>
      {/* lo que ve la cámara: la mesa y la placa */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 120, bottom: 230, overflow: 'hidden', background: 'radial-gradient(ellipse at 50% 45%, #5b5650, #2c2926 75%)'}}>
        <div
          style={{
            position: 'absolute', left: (532 - L) / 2, top: 190, width: L, height: L,
            transform: `translate(${mano(0)}px, ${mano(40)}px) perspective(900px) rotateX(16deg) rotateZ(-5deg) scale(${1 + acerca * 0.55})`,
            transformOrigin: `${(qr.x + qr.w / 2) / L * 100}% ${(qr.y + qr.h / 2) / L * 100}%`,
          }}
        >
          <Img src={staticFile('r2/placa-negro.jpg')} style={{width: L, height: L, borderRadius: 16, boxShadow: '0 30px 60px rgba(0,0,0,.6)'}} />
          {/* el recuadro amarillo de la cámara sobre el QR */}
          {ve > 0 && (
            <div style={{position: 'absolute', left: qr.x - 10, top: qr.y - 10, width: qr.w + 20, height: qr.h + 20, scale: marco, opacity: ve}}>
              {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([a, b], k) => (
                <div
                  key={k}
                  style={{
                    position: 'absolute', width: 30, height: 30, left: a ? undefined : 0, right: a ? 0 : undefined, top: b ? undefined : 0, bottom: b ? 0 : undefined,
                    borderColor: '#ffd60a', borderStyle: 'solid', borderWidth: `${b ? 0 : 6}px ${a ? 6 : 0}px ${b ? 6 : 0}px ${a ? 0 : 6}px`,
                    borderRadius: `${!a && !b ? 12 : 0}px ${a && !b ? 12 : 0}px ${a && b ? 12 : 0}px ${!a && b ? 12 : 0}px`,
                  }}
                />
              ))}
            </div>
          )}
        </div>
        {/* el link que ofrece la cámara */}
        <div
          style={{
            position: 'absolute', left: '50%', top: 640, translate: '-50% 0px', scale: pill * (1 - toque(f, abre) * 0.06),
            display: 'flex', alignItems: 'center', gap: 12, padding: '14px 26px', borderRadius: 30, background: '#ffd60a', color: '#111', fontWeight: 700, fontSize: 25, whiteSpace: 'nowrap',
          }}
        >
          <span style={{width: 28, height: 28, borderRadius: 14, background: '#1a73e8', display: 'inline-block', border: '3px solid #fff'}} />
          q.coloznfc.com
        </div>
      </div>
      {/* la barra de la cámara */}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 230, background: '#000', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22, paddingTop: 22}}>
        <div style={{display: 'flex', gap: 34, fontSize: 19, fontWeight: 700, letterSpacing: 1.5, color: '#8e8e93'}}>
          <span>VIDEO</span>
          <span style={{color: '#ffd60a'}}>FOTO</span>
          <span>RETRATO</span>
        </div>
        <div style={{width: 92, height: 92, borderRadius: 46, border: '6px solid #fff', boxSizing: 'border-box', padding: 5}}>
          <div style={{width: '100%', height: '100%', borderRadius: 40, background: '#fff'}} />
        </div>
      </div>
      <Dedo x={266} y={140 + 640 + 28} en={abre} />
    </div>
  );
};

// ---------- Íconos de los destinos ----------
export const IconoDestino: React.FC<{tipo: 'google' | 'instagram' | 'whatsapp'; tam?: number}> = ({tipo, tam = 64}) => {
  if (tipo === 'google')
    return (
      <div style={{width: tam, height: tam, borderRadius: tam / 2, background: '#fff', border: `1px solid ${LINEA}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <span style={{fontWeight: 900, fontSize: tam * 0.62, lineHeight: 1, background: 'conic-gradient(from -40deg, #ea4335 0 25%, #fbbc05 0 45%, #34a853 0 70%, #4285f4 0 100%)', WebkitBackgroundClip: 'text', color: 'transparent'}}>G</span>
      </div>
    );
  if (tipo === 'instagram')
    return (
      <div style={{width: tam, height: tam, borderRadius: tam * 0.28, background: 'radial-gradient(circle at 30% 107%, #fdf497 0%, #fd5949 45%, #d6249f 60%, #285AEB 90%)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{width: tam * 0.6, height: tam * 0.6, borderRadius: tam * 0.18, border: `${tam * 0.07}px solid #fff`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{width: tam * 0.26, height: tam * 0.26, borderRadius: tam, border: `${tam * 0.07}px solid #fff`, boxSizing: 'border-box'}} />
        </div>
      </div>
    );
  return (
    <div style={{width: tam, height: tam, borderRadius: tam / 2, background: '#25d366', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{width: tam * 0.56, height: tam * 0.56, borderRadius: tam, border: `${tam * 0.07}px solid #fff`, boxSizing: 'border-box'}} />
    </div>
  );
};

// ---------- Cambiar a dónde lleva el cartel (R3) ----------
const DESTINOS = [
  {tipo: 'google' as const, nombre: 'Reseñas en Google', det: 'Café La Esquina'},
  {tipo: 'instagram' as const, nombre: 'Instagram', det: '@cafelaesquina'},
  {tipo: 'whatsapp' as const, nombre: 'WhatsApp', det: '+54 9 11 ····'},
];
export const PantallaDestino: React.FC<{desde: number; cambia: number; elige: number; color: string}> = ({desde, cambia, elige, color}) => {
  const f = useCurrentFrame();
  const hoja = tramo(f, cambia + 2, cambia + 10) * (1 - tramo(f, elige + 4, elige + 11));
  const cambiado = f >= elige + 6;
  const actual = cambiado ? DESTINOS[1] : DESTINOS[0];
  const listo = tramo(f, elige + 8, elige + 16);
  return (
    <div style={{position: 'absolute', inset: 0, background: PAPEL}}>
      <Encabezado />
      <div style={{position: 'absolute', top: 170, left: 34, right: 34}}>
        <div style={{fontWeight: 800, fontSize: 46, letterSpacing: -1.2}}>Tu cartel</div>
        <div style={{marginTop: 18, display: 'flex', alignItems: 'center', gap: 18, padding: 18, borderRadius: 22, background: '#fff', border: `1px solid ${LINEA}`}}>
          <Img src={staticFile('r2/placa-negro.jpg')} style={{width: 92, height: 92, borderRadius: 8}} />
          <div>
            <div style={{fontWeight: 700, fontSize: 26}}>Café La Esquina</div>
            <div style={{marginTop: 8, display: 'inline-block', fontSize: 18, fontWeight: 800, padding: '5px 12px', borderRadius: 14, background: '#dcf5e4', color: '#1c7a43'}}>Activo · NFC y QR</div>
          </div>
        </div>
        <div style={{marginTop: 34, fontSize: 22, fontWeight: 700, color: GRIS}}>A dónde lleva</div>
        <div
          style={{
            marginTop: 10, display: 'flex', alignItems: 'center', gap: 18, padding: 20, borderRadius: 22, background: '#fff',
            border: `2px solid ${cambiado ? color : LINEA}`, boxShadow: cambiado ? `0 0 0 ${listo * 5}px ${color}55` : 'none',
          }}
        >
          <IconoDestino tipo={actual.tipo} />
          <div style={{flex: 1}}>
            <div style={{fontWeight: 800, fontSize: 28}}>{actual.nombre}</div>
            <div style={{fontSize: 21, color: GRIS, marginTop: 4}}>{actual.det}</div>
          </div>
        </div>
        <div style={{marginTop: 18, height: 80, borderRadius: 22, background: TINTA, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 28, scale: 1 - toque(f, cambia) * 0.05}}>
          Cambiar destino
        </div>
        {listo > 0 && (
          <div style={{marginTop: 26, padding: '18px 22px', borderRadius: 20, background: '#dcf5e4', color: '#1c7a43', fontWeight: 800, fontSize: 23, opacity: listo, translate: `0px ${(1 - listo) * 16}px`, lineHeight: 1.3}}>
            ✓ Guardado. El NFC y el QR ya llevan a Instagram
          </div>
        )}
      </div>
      {/* la hoja con los tres destinos */}
      {hoja > 0 && (
        <>
          <div style={{position: 'absolute', inset: 0, background: `rgba(0,0,0,${hoja * 0.35})`}} />
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 560, borderRadius: '34px 34px 0 0', background: '#fff', translate: `0px ${(1 - hoja) * 560}px`, padding: '26px 30px'}}>
            <div style={{width: 70, height: 6, borderRadius: 3, background: '#d5d2cb', margin: '0 auto 22px'}} />
            <div style={{fontWeight: 800, fontSize: 32, marginBottom: 14}}>¿A dónde lleva?</div>
            {DESTINOS.map((d, k) => (
              <div
                key={d.tipo}
                style={{
                  display: 'flex', alignItems: 'center', gap: 18, padding: '18px 14px', borderRadius: 18, marginTop: 6,
                  background: k === 1 && f >= elige - 2 ? `${color}44` : 'transparent',
                }}
              >
                <IconoDestino tipo={d.tipo} tam={58} />
                <div>
                  <div style={{fontWeight: 800, fontSize: 26}}>{d.nombre}</div>
                  <div style={{fontSize: 20, color: GRIS}}>{d.det}</div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
      <Dedo x={266} y={170 + 470} en={cambia} />
      <Dedo x={200} y={1122 - 560 + 26 + 28 + 54 + 6 + 100 + 50} en={elige} />
    </div>
  );
};

// ---------- Cada uso queda contado (R3) ----------
const EVENTOS = [
  ['NFC', 'iPhone'], ['QR', 'Android'], ['NFC', 'Android'], ['NFC', 'iPhone'], ['QR', 'iPhone'], ['NFC', 'Android'],
];
export const PantallaUsos: React.FC<{desde: number; contado: number; color: string}> = ({desde, contado, color}) => {
  const f = useCurrentFrame();
  // los usos entran de a uno, cada vez más seguido, hasta "contado"
  const llegadas = EVENTOS.map((_, k) => Math.round(desde + 12 + (contado - desde - 4) * Math.pow(k / (EVENTOS.length - 1), 0.8)));
  const n = llegadas.filter((t) => t <= f).length;
  const ultimo = n ? llegadas[n - 1] : 0;
  const golpe = n ? interpolate(f, [ultimo, ultimo + 3, ultimo + 9], [0, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 0;
  return (
    <div style={{position: 'absolute', inset: 0, background: PAPEL}}>
      <Encabezado />
      <div style={{position: 'absolute', top: 170, left: 34, right: 34}}>
        <div style={{fontWeight: 800, fontSize: 46, letterSpacing: -1.2}}>Usos del cartel</div>
        <div style={{fontSize: 22, color: GRIS, marginTop: 4}}>Café La Esquina · este mes</div>
        <div style={{marginTop: 22, padding: '24px 26px', borderRadius: 24, background: TINTA, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <div style={{fontSize: 24, fontWeight: 700, lineHeight: 1.3}}>
            Veces que
            <br />
            la usaron
          </div>
          <div style={{fontSize: 92, fontWeight: 900, color, letterSpacing: -3, scale: 1 + golpe * 0.12}}>{306 + n}</div>
        </div>
        <div style={{display: 'flex', gap: 12, marginTop: 14}}>
          {[
            ['Con NFC', 188 + EVENTOS.slice(0, n).filter((e) => e[0] === 'NFC').length],
            ['Con QR', 118 + EVENTOS.slice(0, n).filter((e) => e[0] === 'QR').length],
          ].map(([t, v]) => (
            <div key={t} style={{flex: 1, padding: '16px 20px', borderRadius: 20, background: '#fff', border: `1px solid ${LINEA}`}}>
              <div style={{fontSize: 20, color: GRIS, fontWeight: 700}}>{t}</div>
              <div style={{fontSize: 40, fontWeight: 900}}>{v}</div>
            </div>
          ))}
        </div>
        <div style={{marginTop: 26, fontSize: 22, fontWeight: 700, color: GRIS}}>Recién</div>
        <div style={{position: 'relative', height: 420, overflow: 'hidden'}}>
          {EVENTOS.slice(0, n)
            .map((e, k) => ({e, k}))
            .reverse()
            .map(({e, k}, pos) => {
              const entra = tramo(f, llegadas[k], llegadas[k] + 6);
              const y = (pos - 1 + entra) * 92;
              return (
                <div
                  key={k}
                  style={{
                    position: 'absolute', left: 0, right: 0, top: y, height: 80, borderRadius: 18, background: '#fff', border: `1px solid ${LINEA}`,
                    display: 'flex', alignItems: 'center', gap: 16, padding: '0 20px', opacity: pos === 0 ? entra : 1,
                    boxShadow: pos === 0 ? `0 0 0 ${3 * (1 - tramo(f, llegadas[k] + 6, llegadas[k] + 20))}px ${color}` : 'none',
                  }}
                >
                  <span style={{fontWeight: 900, fontSize: 20, padding: '6px 12px', borderRadius: 12, background: e[0] === 'NFC' ? `${color}55` : '#ece9e1'}}>{e[0]}</span>
                  <span style={{fontSize: 24, fontWeight: 700}}>{e[1]}</span>
                  <span style={{marginLeft: 'auto', fontSize: 20, color: GRIS}}>{pos === 0 ? 'ahora' : `hace ${pos * 3} min`}</span>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
};

// ---------- Las reseñas del bodegón (R3): sus números reales ----------
export const PantallaResenas: React.FC<{desde: number; antes: number; suma: number; color: string}> = ({desde, antes, suma, color}) => {
  const f = useCurrentFrame();
  const ve = tramo(f, antes - 2, antes + 8);
  const sube = tramo(f, suma, suma + 26);
  const total = Math.round(553 + 87 * sube);
  const W = 464, H = 250;
  // la línea va del 2/10 al 30/10 (solo las dos mediciones reales, unidas)
  const px = (u: number) => 20 + u * (W - 40);
  const py = (v: number) => H - 30 - v * (H - 70);
  return (
    <div style={{position: 'absolute', inset: 0, background: PAPEL}}>
      <Encabezado ejemplo={false} />
      <div style={{position: 'absolute', top: 170, left: 34, right: 34}}>
        <div style={{fontWeight: 800, fontSize: 44, letterSpacing: -1.2, lineHeight: 1.05}}>La Casa del Pueblo Bodegón</div>
        <div style={{fontSize: 22, color: GRIS, marginTop: 8}}>Reseñas en Google</div>
        <div style={{display: 'flex', gap: 12, marginTop: 22}}>
          <div style={{flex: 1, padding: '18px 20px', borderRadius: 22, background: '#fff', border: `1px solid ${LINEA}`, opacity: ve}}>
            <div style={{fontSize: 19, color: GRIS, fontWeight: 700}}>Al ponerla · 2/10</div>
            <div style={{fontSize: 52, fontWeight: 900, letterSpacing: -1}}>553</div>
          </div>
          <div style={{flex: 1, padding: '18px 20px', borderRadius: 22, background: TINTA, color: '#fff', opacity: tramo(f, suma - 4, suma + 4)}}>
            <div style={{fontSize: 19, color: '#9aa0aa', fontWeight: 700}}>Hoy · 30/10</div>
            <div style={{fontSize: 52, fontWeight: 900, letterSpacing: -1, color}}>{total}</div>
          </div>
        </div>
        <div style={{marginTop: 18, padding: 18, borderRadius: 22, background: '#fff', border: `1px solid ${LINEA}`, position: 'relative'}}>
          <svg width={W} height={H}>
            {[0, 1, 2, 3].map((k) => (
              <line key={k} x1={0} x2={W} y1={py(k / 3)} y2={py(k / 3)} stroke="#eeebe4" strokeWidth={2} />
            ))}
            <path d={`M${px(0)} ${py(0)} L${px(sube)} ${py(sube)}`} stroke={color} strokeWidth={8} strokeLinecap="round" fill="none" />
            <path d={`M${px(0)} ${py(0)} L${px(sube)} ${py(sube)} L${px(sube)} ${H - 30} L${px(0)} ${H - 30} Z`} fill={`${color}33`} />
            <circle cx={px(0)} cy={py(0)} r={11 * ve} fill={TINTA} />
            {sube > 0.98 && <circle cx={px(1)} cy={py(1)} r={13} fill={color} stroke={TINTA} strokeWidth={4} />}
            <text x={px(0)} y={H - 4} fontSize={19} fill={GRIS} fontWeight={700}>2/10</text>
            <text x={px(1) - 46} y={H - 4} fontSize={19} fill={GRIS} fontWeight={700}>30/10</text>
          </svg>
          <div
            style={{
              position: 'absolute', right: 26, top: 22, fontSize: 56, fontWeight: 900, color: '#1c7a43', letterSpacing: -1,
              opacity: tramo(f, suma + 18, suma + 24), scale: interpolate(f, [suma + 18, suma + 26], [0.5, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: rebota}),
            }}
          >
            +87
          </div>
        </div>
        <div style={{marginTop: 18, fontSize: 21, color: GRIS, textAlign: 'center'}}>Se mide sola, todas las semanas</div>
      </div>
    </div>
  );
};

// ---------- El feed de videos donde Pedro vio las placas (R4) ----------
// Un feed vertical genérico (sin marcas): pasa un video y frena en el de las placas, que es una toma real (09-demo).
export const PantallaFeed: React.FC<{desde: number; frena: number; like: number; inicio?: number}> = ({desde, frena, like, inicio = 2}) => {
  const f = useCurrentFrame();
  const pasa = interpolate(f, [frena - 8, frena], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.45, 0, 0.2, 1)});
  const corazon = interpolate(f, [like, like + 6, like + 22, like + 30], [0, 1.15, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const megusta = f >= like;
  // los íconos dibujados (los emoji no siempre salen al renderizar)
  const iconos: [string, string][] = [
    ['M24 42 C10 31 3 24 3 15 C3 8 8 4 14 4 C18 4 22 7 24 10 C26 7 30 4 34 4 C40 4 45 8 45 15 C45 24 38 31 24 42 Z', megusta ? '128,5 mil' : '128,4 mil'],
    ['M6 8 H42 V32 H22 L12 41 V32 H6 Z', '2.311'],
    ['M11 4 H37 V44 L24 34 L11 44 Z', '9.870'],
    ['M26 6 L45 22 L26 38 V29 C15 29 8 33 3 41 C5 28 12 18 26 16 Z', '4.102'],
  ];
  return (
    <div style={{position: 'absolute', inset: 0, background: '#000', overflow: 'hidden', color: '#fff'}}>
      {/* el video de antes: se va para arriba */}
      <div style={{position: 'absolute', inset: 0, translate: `0px ${-pasa * 100}%`, background: 'linear-gradient(160deg, #3a1f5d, #0f2a44 60%, #11151c)'}}>
        <div style={{position: 'absolute', left: 60, top: 420, width: 380, height: 220, borderRadius: 30, background: 'rgba(255,255,255,.08)'}} />
      </div>
      {/* el de las placas: entra desde abajo */}
      <div style={{position: 'absolute', inset: 0, translate: `0px ${(1 - pasa) * 100}%`}}>
        <Sequence from={frena - 8} layout="none">
          <OffthreadVideo src={staticFile('crudos/09-demo.mp4')} muted startFrom={Math.round(inicio * 30)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
        </Sequence>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(rgba(0,0,0,.35), rgba(0,0,0,0) 22%, rgba(0,0,0,0) 62%, rgba(0,0,0,.6))'}} />
        {/* el corazón grande del me gusta */}
        {corazon > 0 && (
          <svg width={220} height={210} viewBox="0 0 48 46" style={{position: 'absolute', left: 156, top: 380, scale: corazon, opacity: Math.min(1, corazon * 1.4)}}>
            <path d="M24 42 C10 31 3 24 3 15 C3 8 8 4 14 4 C18 4 22 7 24 10 C26 7 30 4 34 4 C40 4 45 8 45 15 C45 24 38 31 24 42 Z" fill="#fe2c55" />
          </svg>
        )}
      </div>
      {/* lo de arriba y los botones, quietos */}
      <div style={{position: 'absolute', top: 76, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 30, fontSize: 25, fontWeight: 700}}>
        <span style={{opacity: 0.6}}>Siguiendo</span>
        <span style={{borderBottom: '3px solid #fff', paddingBottom: 6}}>Para ti</span>
      </div>
      <div style={{position: 'absolute', right: 16, bottom: 210, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>
        {iconos.map(([i, n], k) => (
          <div key={k} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, textShadow: '0 2px 6px rgba(0,0,0,.6)'}}>
            <svg width={50} height={48} viewBox="0 0 48 46"><path d={i} fill={k === 0 && megusta ? '#fe2c55' : '#fff'} /></svg>
            <span style={{fontSize: 17, fontWeight: 700}}>{n}</span>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 24, right: 110, bottom: 110, textShadow: '0 2px 6px rgba(0,0,0,.7)', opacity: pasa}}>
        <div style={{fontWeight: 800, fontSize: 25}}>@resenas.nfc</div>
        <div style={{fontSize: 22, marginTop: 6, lineHeight: 1.3}}>Apoyás el celu y te abre la reseña del local</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 86, height: 4, background: 'rgba(255,255,255,.25)'}}>
        <div style={{width: `${interpolate(f, [frena, frena + 200], [0, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}%`, height: '100%', background: '#fff'}} />
      </div>
    </div>
  );
};

