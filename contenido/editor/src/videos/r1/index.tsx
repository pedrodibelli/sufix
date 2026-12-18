// R1 "Así te llega", anuncio para revendedores. 4/11/2026, rehecho: Pedro pidió una voz más activa (Antonio era lenta,
// de suspenso) y más tomas reales. Voz de Agustín leída de corrido (crudo-narrado.mjs r1 agustin).
//   la caja con la tarjeta CZ y las placas en la mano (IMG_4581, 4476) · el armado y la prueba de cada chip (28/10)
//   el paquete y la caja que se cierra · la dietética · el celu escanea el QR, busca el local y lo activa
//   el toque y el QR de verdad (#47) · el panel · el bodegón con sus números reales (553 → 640, "+87 en un mes")
//   Google Maps lleno de locales (grabación de pantalla del 24/10): "venderle al de al lado" · cierre
// Render: npx remotion render r1 out/r1.mp4 --gl=angle
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {cargarFuente, FUENTE} from '../../coloz/marca';
import {Subtitulos} from '../../coloz/Subtitulos';
import {Activar, MisLocales, SUBS_CELULAR, Telefono} from '../r2/celular';
import {PantallaCamara} from '../rev/pantallas';
import {armarVoz, CELESTE, Cierre, Corte, entre, Foto, PLACAS, s, Sonidos, sp, suave, Toma, Velo, Voz, type Datos} from '../rev/comun';
import datos from '../../../public/r1/agustin/datos.json';

const V = armarVoz(datos as Datos, 6);
export const DURACION_R1 = V.duracion / 30;

const T = {
  placas: V.dice(0, 'cuando') - 2,
  armo: V.nota(1) - 2,
  prueba: V.dice(1, 'y'),
  prueba2: V.dice(1, 'una'),
  caja: V.nota(2) - 2,
  tarjeta: V.dice(2, 'así'),
  cierra: V.dice(2, 'ni'),
  local: V.nota(3) - 2,
  camara: Math.min(V.nota(3) + 66, V.dice(3, 'escaneás') - 4),
  detecta: V.dice(3, 'QR') + 4,
  abre: V.dice(3, 'con') + 4,
  activar: V.dice(3, 'buscás') - 6,
  elige: V.dice(3, 'local') + 6,
  toca: V.dice(3, 'activás') + 2,
  nfc: V.nota(4) - 3,
  qr: V.dice(4, 'o'),
  panel: V.nota(5) - 4,
  bodegon: V.nota(6) - 2,
  mesas: V.dice(6, 'en'),
  ficha: V.dice(6, 'le'),
  ochenta: V.dice(6, '87'),
  mes: V.dice(6, 'mes'),
  mapa: V.dice(7, 'venderle') - 2,
  cierre: V.nota(8) - 6,
};

// ---------- 2. El celu: escanea el QR, busca el local y lo activa ----------
const CeluActivar: React.FC = () => {
  const frame = useCurrentFrame();
  const pasa = entre(frame, T.activar - 2, T.activar + 8, suave);
  return (
    <Telefono desde={T.camara} hasta={T.nfc} color={CELESTE} fondo={0} papel="#000">
      {pasa < 1 && (
        <div style={{position: 'absolute', inset: 0, translate: `${-pasa * 100}% 0px`}}>
          <PantallaCamara desde={T.camara} detecta={T.detecta} abre={T.abre} />
        </div>
      )}
      {pasa > 0 && (
        <div style={{position: 'absolute', inset: 0, translate: `${(1 - pasa) * 100}% 0px`}}>
          <Activar desde={T.activar} color={CELESTE} escribe={[6, 16]} elige={T.elige - T.activar} toca={T.toca - T.activar} />
        </div>
      )}
    </Telefono>
  );
};

// ---------- 3. El bodegón: sus números de Google, reales ----------
const Ficha: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < T.ficha - 2 || frame >= T.mapa) return null;
  const entra = sp(frame, T.ficha, fps, 14, 160);
  const sube = entre(frame, T.ochenta - 10, T.ochenta + 14, suave);
  const total = Math.round(553 + 87 * sube);
  const puntaje = sube > 0.6 ? '4,6' : '4,5';
  const mas = sp(frame, T.ochenta, fps, 9, 200);
  const mes = sp(frame, T.mes - 2, fps, 13, 180);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{overflow: 'hidden'}}>
        <Img src={staticFile('crudos/11-mesa-cerca.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(16px) brightness(.45)', scale: 1.1}} />
      </AbsoluteFill>
      <div
        style={{
          position: 'absolute', left: 70, right: 70, top: 520, padding: '48px 50px', borderRadius: 40, background: '#fff', fontFamily: FUENTE, color: '#202124',
          boxShadow: '0 40px 90px rgba(0,0,0,.55)', opacity: entra, translate: `0px ${(1 - entra) * 80}px`, scale: 0.94 + entra * 0.06,
        }}
      >
        <div style={{fontSize: 58, fontWeight: 800, letterSpacing: -1.4, lineHeight: 1.06}}>La Casa del Pueblo Bodegón</div>
        <div style={{fontSize: 34, color: '#5f6368', marginTop: 10}}>Restaurante · Ing. Maschwitz</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 26}}>
          <span style={{fontSize: 84, fontWeight: 800}}>{puntaje}</span>
          <span style={{fontSize: 54, color: '#fbbc04', letterSpacing: 2}}>★★★★★</span>
          <span style={{fontSize: 50, color: '#5f6368', fontWeight: 600}}>({total})</span>
        </div>
        <div style={{display: 'flex', gap: 14, marginTop: 30}}>
          <div style={{padding: '14px 26px', borderRadius: 30, background: CELESTE, color: '#0b1a33', fontSize: 70, fontWeight: 900, scale: mas, opacity: Math.min(1, mas * 1.5)}}>+87 reseñas</div>
        </div>
        <div style={{marginTop: 26, fontSize: 38, fontWeight: 700, color: '#5f6368', opacity: mes, translate: `0px ${(1 - mes) * 20}px`}}>
          553 el 2/10 → {total} el 30/10
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- El video ----------
const CLAVES = [
  'llega', 'revender', 'armo', 'escritorio', 'pruebo', 'chip', 'programadas', 'nada', 'NFC', 'vendés', 'negocio', 'QR', 'celular', 'local',
  'activás', 'cliente', 'celu', 'directo', 'reseña', 'panel', 'reseñas', 'sumó', 'bodegón', 'mesas', '87', 'mes', 'número', 'lado', 'fácil',
];
const PALABRAS = V.subtitulos([8]);

const SONIDOS: [number, string, number][] = [
  [T.placas, 'whoosh', 0.14],
  [T.armo, 'whoosh', 0.16],
  [T.caja, 'whoosh', 0.16],
  [T.local, 'whoosh', 0.16],
  [T.detecta, 'tic', 0.14],
  [T.abre, 'mouse-click', 0.15],
  [T.elige, 'mouse-click', 0.15],
  [T.toca, 'mouse-click', 0.15],
  [T.toca + 3, 'ding', 0.12],
  [T.nfc, 'whoosh', 0.16],
  [T.panel, 'whoosh', 0.16],
  [T.bodegon, 'whoosh', 0.16],
  [T.ochenta, 'cha-ching', 0.12],
  [T.mapa, 'whoosh', 0.16],
  [T.cierre, 'whoosh', 0.18],
];

export const R1: React.FC = () => {
  cargarFuente();
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: '#0b0f1a'}}>
      {/* las tomas reales: la caja con la tarjeta, las placas en la mano y el armado del 28/10 */}
      <Toma src="rev/r1-hook.mp4" desde={0} hasta={T.placas} />
      <Toma src="rev/r1-placas.mp4" desde={T.placas} hasta={T.armo} inicio={0.4} />
      <Toma src="rev/r1-armo.mp4" desde={T.armo} hasta={T.prueba} />
      <Toma src="rev/r1-prueba.mp4" desde={T.prueba} hasta={T.prueba2} />
      <Toma src="rev/r1-prueba2.mp4" desde={T.prueba2} hasta={T.caja} />
      <Toma src="rev/r1-caja.mp4" desde={T.caja} hasta={T.tarjeta} />
      <Toma src="rev/r1-tarjeta.mp4" desde={T.tarjeta} hasta={T.cierra} />
      <Toma src="rev/r1-cierra.mp4" desde={T.cierra} hasta={T.local} />
      <Toma src="rev/r1-local.mp4" desde={T.local} hasta={T.camara + 8} />
      {frame < T.camara && <Velo />}
      <CeluActivar />
      {/* el toque y el QR de verdad */}
      <Toma src="crudos/47-nfc.mp4" desde={T.nfc} hasta={T.qr} />
      <Toma src="crudos/47-qr.mp4" desde={T.qr} hasta={T.panel + 8} />
      {frame >= T.nfc && frame < T.panel && <Velo />}
      <Telefono desde={T.panel} hasta={T.bodegon} color={CELESTE} fondo={0.85}>
        <MisLocales panel={T.panel + 2} cuantas={V.dice(5, 'cuántas')} cada={V.dice(5, 'cada')} color={CELESTE} />
      </Telefono>
      <Foto src="crudos/11-barra.jpg" desde={T.bodegon} hasta={T.mesas} />
      <Foto src="crudos/11-mesas.jpg" desde={T.mesas} hasta={T.ficha + 2} />
      {frame >= T.bodegon && frame < T.ficha && <Velo />}
      <Ficha />
      {/* Google Maps: todos los locales de alrededor (grabación de pantalla real) */}
      <Toma src="rev/maps.mp4" desde={T.mapa} hasta={T.cierre + 12} inicio={16.6} />
      {frame >= T.mapa && <Velo />}

      <Corte en={T.armo} />
      <Corte en={T.caja} />
      <Corte en={T.nfc} />
      <Corte en={T.bodegon} />
      <Corte en={T.mapa} />
      <Cierre desde={T.cierre} precios={V.dice(8, 'precios')} toca={V.dice(8, 'tocá')} textura={PLACAS.negro} />

      <Subtitulos
        palabras={PALABRAS}
        doradas={CLAVES}
        color={CELESTE}
        y={1420}
        alturas={[
          {desde: s(T.camara), hasta: s(T.nfc), y: SUBS_CELULAR},
          {desde: s(T.panel), hasta: s(T.bodegon), y: SUBS_CELULAR},
          {desde: s(T.ficha), hasta: s(T.mapa), y: 1460},
        ]}
      />
      <Voz src="r1/agustin/voz.wav" inicio={V.inicio} />
      <Sonidos lista={SONIDOS} />
    </AbsoluteFill>
  );
};
