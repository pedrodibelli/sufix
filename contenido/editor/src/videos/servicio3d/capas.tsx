// Lo 2D propio de "Dos plomeros 3D" (7/11/2026): la tarjeta grande que gira en "es esto" (la de 54 × 86 mm de
// ventas/disenos-sistema/moldes, "Acercá tu celular"), el toque del cliente (el celu que se acerca a la tarjeta en la
// mano del plomero y se abre la reseña) y el dibujito de la llave para la búsqueda de Google.
import React from 'react';
import {AbsoluteFill, Easing, Img, staticFile, useCurrentFrame} from 'remotion';
import {FUENTE} from '../../coloz/marca';
import {Estrellas, GEO, sp, tramo} from '../dosresto/capas';

const TARJETA = 'servicio3d/tarjeta.jpg';

// ---------- "Es esto": la tarjeta de verdad, grande, que entra girando ----------
export const TarjetaGrande: React.FC<{desde: number; hasta: number; top?: number; alto?: number}> = ({desde, hasta, top = 640, alto = 720}) => {
  const frame = useCurrentFrame();
  if (frame < desde - 1 || frame > hasta + 10) return null;
  const ancho = (alto * 54) / 86;
  const e = sp(frame, desde, 13, 110);
  const s = tramo(frame, hasta, hasta + 10);
  const flota = Math.sin((frame - desde) / 14) * 6;
  const ry = (1 - e) * -200 + Math.sin((frame - desde) / 22) * 10;
  const rx = 6 + Math.cos((frame - desde) / 26) * 4;
  const brillo = tramo(frame, desde + 6, desde + 22) * (1 - tramo(frame, desde + 22, desde + 40));
  return (
    <div style={{position: 'absolute', left: 540 - ancho / 2, top: top + flota, width: ancho, height: alto, perspective: 1800, opacity: 1 - s, transform: `scale(${(0.3 + 0.7 * e) * (1 - 0.5 * s)})`}}>
      <div style={{position: 'absolute', inset: -140, borderRadius: '50%', background: `radial-gradient(circle, rgba(233,180,76,${0.55 * e}) 0%, rgba(233,180,76,0) 62%)`}} />
      <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateY(${ry}deg) rotateX(${rx}deg)`}}>
        {[1, 2, 3, 4].map((k) => (
          <div key={k} style={{position: 'absolute', inset: 0, borderRadius: 30, background: '#E9E6DE', transform: `translateZ(${-k * 1.6}px)`}} />
        ))}
        <Img src={staticFile(TARJETA)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', borderRadius: 30, boxShadow: '0 40px 80px rgba(0,0,0,.35)'}} />
        <div style={{position: 'absolute', inset: 0, borderRadius: 30, overflow: 'hidden'}}>
          <div style={{position: 'absolute', top: -200, bottom: -200, width: 140, left: -300 + brillo * 1000, background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.35), rgba(255,255,255,0))', transform: 'rotate(18deg)'}} />
        </div>
      </div>
    </div>
  );
};

// ---------- El toque: la mano del plomero tiene la tarjeta desde arriba y el celu del cliente entra de punta al NFC ----------
// (Pedro, 7/11/2026: "que la manito tenga la tarjeta desde arriba y el celular se acerque de punta al NFC").
// desde: entra la mano con la tarjeta; toca: la punta del celu llega al símbolo (ondas y aviso de la reseña); hasta: se va
export const ToqueTarjeta: React.FC<{desde: number; toca: number; hasta: number; local: string}> = ({desde, toca, hasta, local}) => {
  const frame = useCurrentFrame();
  if (frame < desde - 1 || frame > hasta + 10) return null;
  const e = sp(frame, desde, 15, 140);
  const sale = tramo(frame, hasta, hasta + 10);
  // la tarjeta, colgando de la mano (que la agarra del medio del borde de arriba)
  const w = 430;
  const h = (w * 86) / 54;
  const ox = 545; // el punto donde la agarra
  const oy = 830;
  const giro = -3 + Math.sin((frame - desde) / 20) * 0.8;
  // la mano y la tarjeta entran desde arriba a la derecha, por donde viene el brazo
  const brazo = {x: 0.9, y: -0.43};
  const fuera = (1 - e) * 950 + sale * 300;
  const dx = brazo.x * fuera;
  const dy = brazo.y * fuera;
  // dónde queda el centro del símbolo NFC en la pantalla (en la tarjeta: 28,8 % del ancho y 73,7 % del alto)
  const rad = (giro * Math.PI) / 180;
  const rx = 0.288 * w - w / 2;
  const ry = 0.737 * h;
  const nfcX = ox + dx + rx * Math.cos(rad) - ry * Math.sin(rad);
  const nfcY = oy + dy + rx * Math.sin(rad) + ry * Math.cos(rad);
  // el celu: viene de abajo a la izquierda, de punta, por su propio eje, y frena con la punta sobre el círculo
  const arranca = Math.max(desde + 4, toca - 22); // entra rápido, sin arrastrarse
  const ang = 32 + 8 * (1 - tramo(frame, arranca, toca));
  const a = (ang * Math.PI) / 180;
  const eje = {x: -Math.sin(a), y: Math.cos(a)}; // hacia donde sigue el cuerpo del celu
  const avance = Easing.out(Easing.quad)(tramo(frame, arranca, toca));
  const rebote = frame >= toca ? Math.sin(Math.min(1, (frame - toca) / 8) * Math.PI) * 16 : 0;
  const lejos = (1 - avance) * 1000 + rebote + sale * 500;
  const radio = 0.136 * w;
  const px = nfcX + eje.x * radio * 0.5;
  const py = nfcY + eje.y * radio * 0.5;
  const AN = 290;
  const AL = 590;
  const ondas = frame >= toca ? (frame - toca) / 30 : -1;
  const aviso = frame >= toca + 6 ? sp(frame, toca + 6, 13, 200) : 0;
  const choque = frame >= toca ? Math.sin(Math.min(1, (frame - toca) / 7) * Math.PI) : 0;
  const piel = 'linear-gradient(160deg, #E8BC97, #C99474)';
  return (
    <AbsoluteFill style={{opacity: Math.min(1, e * 1.5) * (1 - sale), pointerEvents: 'none'}}>
      {/* el brazo (la manga de Ramos) que viene de arriba a la derecha y la palma, detrás de la tarjeta */}
      <div style={{position: 'absolute', left: ox + dx + 40, top: oy + dy - 150, width: 900, height: 170, borderRadius: 60, background: '#2F5D9F', transform: 'rotate(-25.5deg)', transformOrigin: '0 50%', boxShadow: '0 16px 30px rgba(0,0,0,.25)'}} />
      <div style={{position: 'absolute', left: ox + dx - 30, top: oy + dy - 175, width: 160, height: 120, borderRadius: 50, background: piel, transform: 'rotate(-25deg)'}} />
      <div style={{position: 'absolute', left: ox + dx - 120, top: oy + dy - 110, width: 240, height: 150, borderRadius: '70px 70px 40px 40px', background: piel, boxShadow: '0 10px 24px rgba(0,0,0,.22)'}} />
      {/* la tarjeta */}
      <div style={{position: 'absolute', left: ox + dx - w / 2, top: oy + dy, width: w, height: h, transform: `rotate(${giro}deg) translate(${-choque * 6}px, ${-choque * 8}px)`, transformOrigin: '50% 0'}}>
        <Img src={staticFile(TARJETA)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', borderRadius: 26, boxShadow: '0 34px 70px rgba(0,0,0,.38), 0 0 0 2px rgba(255,255,255,.08)'}} />
        {/* la sombra del celu sobre la tarjeta, que se achica y se marca cuando llega */}
        <div style={{position: 'absolute', left: rx + w / 2 - 70, top: ry - 10, width: 140, height: 140, borderRadius: '50%', background: 'rgba(0,0,0,.55)', filter: `blur(${10 + (1 - avance) * 30}px)`, opacity: avance * 0.8, transform: `translate(${eje.x * (20 + (1 - avance) * 60)}px, ${eje.y * (20 + (1 - avance) * 60)}px)`}} />
      </div>
      {/* el pulgar, delante de la tarjeta: la agarra de arriba */}
      <div style={{position: 'absolute', left: ox + dx - 42, top: oy + dy - 70, width: 78, height: 140, borderRadius: 40, background: piel, transform: 'rotate(-8deg)', boxShadow: '0 8px 16px rgba(0,0,0,.25)'}}>
        <div style={{position: 'absolute', left: 14, right: 14, bottom: 12, height: 40, borderRadius: 18, background: 'rgba(255,236,222,.7)'}} />
      </div>
      {/* el celu del cliente, de punta hacia el NFC */}
      <div style={{position: 'absolute', left: px - AN / 2, top: py, width: AN, height: AL, transformOrigin: '50% 0', transform: `rotate(${ang}deg) translateY(${lejos}px)`}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 50, background: '#0B0B0D', padding: 10, boxShadow: '-20px 40px 70px rgba(0,0,0,.4)'}}>
          <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 42, overflow: 'hidden', background: 'linear-gradient(170deg, #3A4A6B, #1C2436)'}}>
            <div style={{position: 'absolute', top: 12, left: '50%', marginLeft: -45, width: 90, height: 26, borderRadius: 14, background: '#000'}} />
            {/* el aviso que aparece al tocar */}
            <div style={{position: 'absolute', left: 14, right: 14, top: 60, borderRadius: 18, background: 'rgba(255,255,255,.95)', padding: '12px 14px', fontFamily: FUENTE, opacity: Math.min(1, aviso * 1.5), transform: `translateY(${(1 - aviso) * -40}px)`}}>
              <div style={{fontFamily: GEO, fontWeight: 700, fontSize: 18, color: '#1F1F1F'}}>Google</div>
              <div style={{fontSize: 16, color: '#3C4043', marginTop: 4}}>Calificá a {local}</div>
              <div style={{marginTop: 6}}>
                <Estrellas tam={20} gris="#DADCE0" llenas={0} />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* las ondas del NFC, desde el símbolo */}
      {ondas >= 0 &&
        [0, 1, 2].map((k) => {
          const t = ondas * 1.6 - k * 0.25;
          if (t < 0 || t > 1) return null;
          const d = radio * 2 + 220 * t;
          return <div key={k} style={{position: 'absolute', left: nfcX - d / 2, top: nfcY - d / 2, width: d, height: d, borderRadius: '50%', border: `6px solid rgba(233,180,76,${1 - t})`}} />;
        })}
    </AbsoluteFill>
  );
};

// ---------- El dibujito de cada plomero en la búsqueda de Google: una llave sobre el color de la camioneta ----------
export const LlaveIcono: React.FC<{bolas: [string, string]; tam?: number}> = ({bolas, tam = 62}) => (
  <svg width={tam} height={tam} viewBox="0 0 80 80">
    <rect x="6" y="6" width="68" height="68" rx="16" fill={bolas[1]} />
    <g transform="rotate(-40 40 40)">
      <rect x="35" y="30" width="10" height="38" rx="4" fill="#E9EEF2" />
      <rect x="34" y="50" width="12" height="18" rx="4" fill={bolas[0]} />
      <path d="M28 14 a14 14 0 1 0 24 0 v10 h-8 v-12 h-8 v12 h-8 z" fill="#E9EEF2" />
    </g>
  </svg>
);
