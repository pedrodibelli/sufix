// Carrusel para el anuncio de Instagram (25/10/2026): 5 placas cuadradas, una por cuadro.
// Se sacan con `npx remotion render src/index.ts carrusel ../material/carrusel --sequence --image-format=png`.
// Las fotos están en public/crudos/carrusel (el bodegón recortado de web/assets/clientes/originales/bodegon-mesa-1).
// Sin dos puntos en los textos (van con la voz de Pedro). La 5 dice el precio de lanzamiento: sirve hasta el 30/11 (era el 31/10; corrido una sola vez).
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {COLOR, FUENTE, LETRAS, cargarFuente} from '../../coloz/marca';

const foto = (f: string) => staticFile(`crudos/carrusel/${f}`);
const ITALICA: React.CSSProperties = {fontFamily: LETRAS.cursiva, fontStyle: 'italic', fontWeight: 400, color: COLOR.dorado};
// El render de la tienda tiene el resplandor dorado: se le borran los bordes para que se funda con el negro.
const FUNDIDO = 'radial-gradient(ellipse 50% 50% at 50% 50%, #000 58%, transparent 100%)';

const Web: React.FC = () => (
  <div style={{position: 'absolute', top: 54, right: 60, fontSize: 24, fontWeight: 600, color: COLOR.gris, letterSpacing: 0.5}}>coloznfc.com</div>
);

const Etiqueta: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{display: 'inline-block', border: `2px solid ${COLOR.dorado}`, color: COLOR.dorado, borderRadius: 999, padding: '10px 22px',
    fontSize: 24, fontWeight: 800, letterSpacing: 3}}>{children}</div>
);

// 1. El caso real del bodegón (el dueño dio permiso para mostrar sus números; 624 lo contó Pedro el 24/10).
const Caso: React.FC = () => (
  <AbsoluteFill>
    <Img src={foto('bodegon.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(14,14,12,.88) 0%, rgba(14,14,12,0) 30%, rgba(14,14,12,0) 42%, rgba(14,14,12,.9) 68%, #0E0E0C 100%)'}} />
    <div style={{position: 'absolute', top: 54, left: 60}}>
      <Etiqueta>CASO REAL</Etiqueta>
      <div style={{marginTop: 18, fontSize: 32, fontWeight: 700, color: COLOR.texto}}>La Casa del Pueblo Bodegón</div>
      <div style={{fontSize: 24, fontWeight: 600, color: COLOR.texto, opacity: 0.8, marginTop: 4, textShadow: '0 2px 10px rgba(0,0,0,.9)'}}>Ingeniero Maschwitz</div>
    </div>
    <div style={{position: 'absolute', left: 60, right: 60, bottom: 64}}>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 26, fontWeight: 800, lineHeight: 1}}>
        <span style={{fontSize: 120, color: COLOR.texto, opacity: 0.55}}>553</span>
        <span style={{fontSize: 96, color: COLOR.dorado}}>→</span>
        <span style={{fontSize: 190, color: COLOR.dorado, letterSpacing: -4}}>624</span>
      </div>
      <div style={{fontSize: 50, fontWeight: 700, color: COLOR.texto, marginTop: 18}}>
        reseñas en Google en <span style={{...ITALICA, fontSize: 62}}>22 días</span>
      </div>
      <div style={{fontSize: 27, fontWeight: 500, color: COLOR.gris, marginTop: 12}}>Del 2 al 24 de octubre, desde que puso su placa Coloz.</div>
    </div>
  </AbsoluteFill>
);

// 2. Cómo funciona.
const Funciona: React.FC = () => (
  <AbsoluteFill>
    <Img src={foto('placa-negro.jpg')} style={{position: 'absolute', width: 820, height: 820, left: 130, top: 215, WebkitMaskImage: FUNDIDO, maskImage: FUNDIDO}} />
    <Web />
    <div style={{position: 'absolute', top: 120, left: 60, right: 60, textAlign: 'center'}}>
      <div style={{fontSize: 66, fontWeight: 800, color: COLOR.texto, lineHeight: 1.05, letterSpacing: -1}}>
        Tu cliente apoya el celu
      </div>
      <div style={{...ITALICA, fontSize: 76, lineHeight: 1.1}}>y te deja la reseña</div>
    </div>
    <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, paddingTop: 90, paddingBottom: 56, textAlign: 'center', fontSize: 30, fontWeight: 600, color: COLOR.texto, background: 'linear-gradient(180deg, transparent, #0E0E0C 55%)'}}>
      Con NFC y QR. Anda con cualquier celular.
    </div>
  </AbsoluteFill>
);

// 3. El seguimiento de 30, 60 y 90 días (el diferencial).
const Seguimiento: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse 70% 55% at 50% 62%, rgba(221,168,80,.16), transparent 70%), ${COLOR.negro}`}}>
    <Web />
    <div style={{position: 'absolute', top: 150, left: 70, right: 70}}>
      <Etiqueta>EL SEGUIMIENTO</Etiqueta>
      <div style={{...ITALICA, fontSize: 112, lineHeight: 1, marginTop: 34}}>Y no desaparezco.</div>
      <div style={{fontSize: 46, fontWeight: 700, color: COLOR.texto, lineHeight: 1.2, marginTop: 30}}>
        Te mando cuántas reseñas sumó<br />tu negocio a los
      </div>
    </div>
    <div style={{position: 'absolute', top: 590, left: 70, right: 70, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
      <div style={{position: 'absolute', left: 90, right: 90, top: '50%', height: 3, background: `linear-gradient(90deg, ${COLOR.dorado}, rgba(221,168,80,.35))`}} />
      {[30, 60, 90].map((d) => (
        <div key={d} style={{position: 'relative', width: 210, height: 210, borderRadius: '50%', background: COLOR.negro, border: `3px solid ${COLOR.dorado}`,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{fontSize: 92, fontWeight: 800, color: COLOR.dorado, lineHeight: 1}}>{d}</div>
          <div style={{fontSize: 28, fontWeight: 600, color: COLOR.texto, marginTop: 4}}>días</div>
        </div>
      ))}
    </div>
    <div style={{position: 'absolute', bottom: 70, left: 70, right: 70, fontSize: 36, fontWeight: 700, color: COLOR.texto}}>
      <span style={{color: COLOR.verde}}>Gratis</span>, incluido en tu compra.
    </div>
  </AbsoluteFill>
);

// 4. Los clientes (las mismas 5 fotos de la tienda, con su permiso).
const CLIENTES: [string, number][] = [
  ['american-cotton.webp', -13], ['rikos.webp', -6.5], ['la-casa-del-pueblo.webp', 0], ['farmacia-de-almeida.webp', 6.5], ['microscalp.webp', 13],
];
const Clientes: React.FC = () => (
  <AbsoluteFill>
    <Web />
    <div style={{position: 'absolute', top: 118, left: 60, right: 60, textAlign: 'center'}}>
      <div style={{fontSize: 64, fontWeight: 800, color: COLOR.texto, lineHeight: 1.05, letterSpacing: -1}}>Negocios que ya la tienen</div>
      <div style={{...ITALICA, fontSize: 80, lineHeight: 1.1}}>en su mostrador</div>
    </div>
    {CLIENTES.map(([f, giro], i) => {
      const medio = i === 2;
      return (
        <div key={f} style={{position: 'absolute', width: 270, height: 420, left: 540 - 135 + (i - 2) * 156, top: 410 + Math.abs(i - 2) * 26,
          transform: `rotate(${giro}deg)`, zIndex: medio ? 5 : 5 - Math.abs(i - 2), borderRadius: 18, overflow: 'hidden',
          border: `3px solid ${medio ? COLOR.dorado : 'rgba(242,240,234,.85)'}`, boxShadow: '0 24px 50px rgba(0,0,0,.6)'}}>
          <Img src={foto(f)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        </div>
      );
    })}
    <div style={{position: 'absolute', bottom: 58, left: 50, right: 50, textAlign: 'center', fontSize: 25, fontWeight: 600, color: COLOR.gris, lineHeight: 1.45}}>
      American Cotton · Riko's · La Casa del Pueblo Bodegón<br />Farmacia de Almeida · Microscalp
    </div>
  </AbsoluteFill>
);

// 5. La oferta: el precio de lanzamiento termina el 30/11 (después la placa vale $40.000).
const Oferta: React.FC = () => (
  <AbsoluteFill>
    <Img src={foto('pack1-negro-negro.jpg')} style={{position: 'absolute', width: 640, height: 640, left: 525, top: 90, WebkitMaskImage: FUNDIDO, maskImage: FUNDIDO}} />
    <div style={{position: 'absolute', top: 96, left: 66, width: 520}}>
      <Etiqueta>HASTA EL 30/11</Etiqueta>
      <div style={{fontSize: 34, fontWeight: 700, color: COLOR.texto, marginTop: 30}}>Precio de lanzamiento</div>
      <div style={{fontSize: 128, fontWeight: 800, color: COLOR.dorado, lineHeight: 1, letterSpacing: -3, marginTop: 8}}>$29.000</div>
      <div style={{fontSize: 40, fontWeight: 700, color: COLOR.texto, marginTop: 6}}>la placa</div>
      <div style={{fontSize: 27, fontWeight: 500, color: COLOR.gris, marginTop: 18}}>Desde el 1/12 pasa a $40.000.</div>
    </div>
    <div style={{position: 'absolute', left: 66, right: 66, top: 700, display: 'flex', gap: 18}}>
      {[['Pack Inicial', 'exhibidor + placa $59.000'], ['Envío gratis', 'desde 2 unidades']].map(([a, b]) => (
        <div key={a} style={{flex: 1, border: '2px solid rgba(242,240,234,.18)', borderRadius: 18, padding: '20px 24px', background: 'rgba(14,14,12,.7)'}}>
          <div style={{fontSize: 32, fontWeight: 800, color: COLOR.texto}}>{a}</div>
          <div style={{fontSize: 26, fontWeight: 500, color: COLOR.gris, marginTop: 4}}>{b}</div>
        </div>
      ))}
    </div>
    <div style={{position: 'absolute', left: 66, right: 66, bottom: 66, height: 110, borderRadius: 18, background: COLOR.dorado,
      display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 42, fontWeight: 800, color: COLOR.negro}}>
      Comprala en coloznfc.com
    </div>
  </AbsoluteFill>
);

export const PLACAS_CARRUSEL = [Caso, Funciona, Seguimiento, Clientes, Oferta];

export const Carrusel: React.FC = () => {
  cargarFuente();
  const Placa = PLACAS_CARRUSEL[useCurrentFrame()];
  return (
    <AbsoluteFill style={{background: COLOR.negro, fontFamily: FUENTE, color: COLOR.texto}}>
      {Placa ? <Placa /> : null}
    </AbsoluteFill>
  );
};
