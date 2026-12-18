// "Así buscás un plomero vos, así lo busco yo" (19/11/2026). El primer video de Sufix, hecho entero por Claude:
// voz de Chatterbox (la 610 del banco de Google, crudo-chatterbox.mjs), la web de hoy grabada en vivo
// (captura-panel/sufix.mjs busco) con fotos y nombres de los técnicos borrosos, y el grupo del edificio dibujado.
// Fórmula del video de los chips de Coloz: lo comparado en cuadro desde el primer segundo.
//   Gancho (VOS arriba, YO abajo) → el grupo del edificio → la web (oficio, zona, estrellas, WhatsApp) → el chat → cierre
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {cargarFuente, FUENTE} from '../../coloz/marca';
import {Subtitulos} from '../../coloz/Subtitulos';
import {armarVoz, Celu, entre, Fondo, Sonidos, sp, VERDE_CLARO, Voz, type Datos} from '../comun';
import {SUFIX, TITULOS} from '../marca';
import datosJson from '../../../public/vos-yo/hombre6/datos.json';
import grab from '../../../public/vos-yo/grab/busco.json';

const datos = datosJson as unknown as Datos;
export const v = armarVoz(datos, 6);
export const DURACION = v.total + 30;
const toques = grab.marcas.filter((m) => m.tipo === 'toque').map((m): [number, number, number] => [m.t, m.x ?? 0, m.y ?? 0]);

// ---------- el grupo del edificio, dibujado (genérico: no es la app de nadie) ----------
type Msj = {en: number; yo?: boolean; nombre?: string; texto?: string; hora: string; contacto?: boolean; h: number};
const VERDE_WA = '#D9FDD3';
const Burbuja: React.FC<{m: Msj; f: number; fps: number; tam: number}> = ({m, f, fps, tam}) => {
  const e = sp(f, m.en, fps, 13, 210);
  const caja: React.CSSProperties = {
    alignSelf: m.yo ? 'flex-end' : 'flex-start', maxWidth: '82%', background: m.yo ? VERDE_WA : '#fff', borderRadius: tam * 0.5,
    padding: `${tam * 0.32}px ${tam * 0.45}px ${tam * 0.26}px`, boxShadow: '0 2px 3px rgba(0,0,0,.13)', fontFamily: FUENTE,
    opacity: Math.min(1, e * 1.4), transform: `translateY(${(1 - e) * 26}px) scale(${0.92 + e * 0.08})`, transformOrigin: m.yo ? '100% 100%' : '0 100%',
  };
  return (
    <div style={caja}>
      {m.nombre && <div style={{fontWeight: 700, fontSize: tam * 0.72, color: '#C0582B', marginBottom: tam * 0.08}}>{m.nombre}</div>}
      {m.contacto ? (
        <div style={{display: 'flex', alignItems: 'center', gap: tam * 0.4, padding: `${tam * 0.15}px ${tam * 0.1}px`}}>
          <div style={{width: tam * 1.7, height: tam * 1.7, borderRadius: '50%', background: '#CFD8DC', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{width: tam * 0.62, height: tam * 0.62, borderRadius: '50%', background: '#fff', marginTop: -tam * 0.3}} />
          </div>
          <div>
            <div style={{fontWeight: 700, fontSize: tam, color: '#111'}}>Cuñado de Marta</div>
            <div style={{fontSize: tam * 0.8, color: '#667781', letterSpacing: 1}}>+54 9 11 •••• ••••</div>
          </div>
        </div>
      ) : (
        <span style={{fontSize: tam, color: '#111', lineHeight: 1.25}}>{m.texto}</span>
      )}
      <div style={{textAlign: 'right', fontSize: tam * 0.55, color: '#667781', marginTop: tam * 0.06}}>
        {m.hora}
        {m.yo && <span style={{marginLeft: tam * 0.2, color: '#8696A0'}}>✓</span>}
      </div>
    </div>
  );
};
const Chat: React.FC<{mensajes: Msj[]; top: number; ancho: number; alto: number; tam: number; desde?: number}> = ({mensajes, top, ancho, alto, tam, desde = -999}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const vis = mensajes.filter((m) => f >= m.en - 1);
  // cuando no entran, el chat sube como en el celu
  const usado = vis.reduce((n, m) => n + m.h + tam * 0.35, 0);
  const libre = alto - tam * 2.6;
  const ult = vis.at(-1);
  const sube = Math.max(0, usado - libre) - (ult ? (1 - entre(f, ult.en, ult.en + 6)) * Math.min(ult.h, Math.max(0, usado - libre)) : 0);
  const e = sp(f, desde, fps, 14, 160);
  return (
    <div style={{position: 'absolute', left: 540 - ancho / 2, top, width: ancho, height: alto, borderRadius: tam * 0.9, overflow: 'hidden', background: '#EFE7DD', boxShadow: '0 40px 100px rgba(0,0,0,.45)', transform: `translateY(${(1 - e) * 120}px)`, opacity: Math.min(1, e * 1.5)}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: tam * 2.4, background: '#F0F2F5', display: 'flex', alignItems: 'center', gap: tam * 0.4, padding: `0 ${tam * 0.6}px`, zIndex: 2, borderBottom: '1px solid #ddd'}}>
        <div style={{width: tam * 1.5, height: tam * 1.5, borderRadius: '50%', background: '#B7C9A8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FUENTE, fontWeight: 800, fontSize: tam * 0.6, color: '#fff'}}>VE</div>
        <div style={{fontFamily: FUENTE}}>
          <div style={{fontWeight: 700, fontSize: tam * 0.85, color: '#111'}}>Vecinos del edificio</div>
          <div style={{fontSize: tam * 0.55, color: '#667781'}}>Marta, Rubén, Claudia y 23 más</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: tam * 0.5, right: tam * 0.5, top: tam * 2.4 + tam * 0.5, display: 'flex', flexDirection: 'column', gap: tam * 0.35, transform: `translateY(${-sube}px)`}}>
        {vis.map((m, i) => <Burbuja key={i} m={m} f={f} fps={fps} tam={tam} />)}
      </div>
    </div>
  );
};

// ---------- un rótulo grande (VOS / YO / GRATIS) ----------
const Rotulo: React.FC<{texto: string; top: number; left?: number; tam: number; color?: string; en?: number; rot?: number; fondo?: string}> = ({texto, top, left, tam, color = '#fff', en = -99, rot = 0, fondo}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const e = en < 0 ? 1 : sp(f, en, fps, 10, 220);
  if (f < en - 1) return null;
  return (
    <div style={{position: 'absolute', top, left: left ?? 0, right: left === undefined ? 0 : undefined, display: 'flex', justifyContent: left === undefined ? 'center' : 'flex-start'}}>
      <div style={{fontFamily: TITULOS, fontWeight: 800, fontSize: tam, lineHeight: 1, letterSpacing: '-0.02em', color, padding: fondo ? `${tam * 0.12}px ${tam * 0.3}px ${tam * 0.06}px` : 0, background: fondo, borderRadius: tam * 0.2,
                   WebkitTextStroke: fondo ? undefined : `${Math.round(tam * 0.12)}px #0E0E0C`, paintOrder: 'stroke fill', textShadow: fondo ? undefined : '0 8px 22px rgba(0,0,0,.5)',
                   transform: `scale(${0.6 + 0.4 * e}) rotate(${rot}deg)`, opacity: Math.min(1, e * 1.6)}}>
        {texto}
      </div>
    </div>
  );
};

// ---------- 1. el gancho: arriba VOS (el grupo), abajo YO (Sufix de verdad). Todo en cuadro desde el cuadro 0 ----------
const Gancho: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const yo = v.nota(1);
  const pYo = sp(f, yo, fps, 11, 200);
  const apagaVos = entre(f, yo, yo + 6) * 0.55;
  const pVos = sp(f, 0, fps, 11, 200);
  const chatGancho: Msj[] = [
    {en: -99, yo: true, texto: '¿Alguien tiene un plomero?', hora: '10:02', h: 120},
    {en: -99, nombre: 'Marta 3°B', texto: 'Mi cuñado hace de todo', hora: '10:31', h: 150},
  ];
  // el recorte de la web: los filtros y la primera tarjeta (px de la página: y 55 a 455)
  const cw = 700, ch = Math.round((400 * cw) / 390);
  return (
    <AbsoluteFill>
      <Fondo y={62} />
      {/* VOS: la frase escrita arriba (el gancho se entiende sin sonido) y el grupo */}
      <Rotulo texto="ASÍ BUSCÁS UN PLOMERO VOS" top={322} tam={56} />
      <div style={{position: 'absolute', inset: 0, transform: `scale(${1 + 0.02 * (1 - pYo) * pVos})`, transformOrigin: '540px 600px', filter: `brightness(${1 - apagaVos})`}}>
        <Chat mensajes={chatGancho} top={405} ancho={860} alto={400} tam={40} />
      </div>
      {/* YO: la web de verdad */}
      <Rotulo texto="Y ASÍ LO BUSCO YO" top={858} tam={56} color={f >= yo ? VERDE_CLARO : '#fff'} />
      <div style={{position: 'absolute', left: 540 - cw / 2, top: 940, width: cw, height: ch, borderRadius: 34, overflow: 'hidden', boxShadow: `0 0 0 ${6 * pYo}px ${VERDE_CLARO}, 0 40px 100px rgba(0,0,0,.5)`, transform: `scale(${1 + 0.03 * pYo})`}}>
        <Img src={staticFile('vos-yo/grab/tarjeta.png')} style={{position: 'absolute', left: 0, top: -Math.round((55 * cw) / 390), width: cw, height: Math.round((798 * cw) / 390)}} />
      </div>
    </AbsoluteFill>
  );
};

// ---------- 2. el grupo del edificio, entero ----------
const Grupo: React.FC = () => {
  const m: Msj[] = [
    {en: v.dice(2, 'preguntás'), yo: true, texto: '¿Alguien tiene un plomero? Es urgente', hora: '10:02', h: 150},
    {en: v.nota(3), nombre: 'Marta 3°B', texto: 'Mi cuñado hace de todo', hora: '10:31', h: 150},
    {en: v.dice(3, 'número'), nombre: 'Marta 3°B', contacto: true, hora: '10:31', h: 170},
    {en: v.nota(4), yo: true, texto: '¿Venís hoy?', hora: '11:15', h: 100},
    {en: v.dice(4, 'rezás'), yo: true, texto: '¿Hola?', hora: '16:40', h: 100},
    {en: v.dice(4, 'venga'), yo: true, texto: '???', hora: '21:07', h: 100},
  ];
  return (
    <AbsoluteFill>
      <Fondo y={40} />
      <Chat mensajes={m} top={330} ancho={760} alto={1150} tam={46} desde={v.nota(2) - 2} />
    </AbsoluteFill>
  );
};

// ---------- 4. el chat de WhatsApp con el mensaje que arma la web (lib/whatsapp.ts, desde la home) ----------
const WhatsApp: React.FC<{desde: number}> = ({desde}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const e = sp(f, desde, fps, 14, 170);
  const manda = sp(f, desde + 7, fps, 13, 210);
  const tam = 46;
  return (
    <AbsoluteFill>
      <Fondo y={40} />
      <div style={{position: 'absolute', left: 540 - 380, top: 360, width: 760, height: 900, borderRadius: 44, overflow: 'hidden', background: '#EFE7DD', boxShadow: '0 40px 100px rgba(0,0,0,.45)', transform: `translateY(${(1 - e) * 140}px)`, opacity: Math.min(1, e * 1.5)}}>
        <div style={{height: tam * 2.4, background: '#F0F2F5', display: 'flex', alignItems: 'center', gap: tam * 0.4, padding: `0 ${tam * 0.6}px`, borderBottom: '1px solid #ddd'}}>
          <div style={{width: tam * 1.5, height: tam * 1.5, borderRadius: '50%', background: 'linear-gradient(135deg,#9aa79a,#5d6b5f)', filter: 'blur(5px)'}} />
          <div style={{fontFamily: FUENTE}}>
            <div style={{fontWeight: 700, fontSize: tam * 0.85, color: '#111', filter: 'blur(9px)'}}>Plomero Palermo</div>
            <div style={{fontSize: tam * 0.55, color: '#667781'}}>en línea</div>
          </div>
        </div>
        <div style={{position: 'absolute', left: tam * 0.5, right: tam * 0.5, bottom: tam * 0.6, display: 'flex', flexDirection: 'column'}}>
          <div style={{alignSelf: 'flex-end', maxWidth: '86%', background: VERDE_WA, borderRadius: tam * 0.5, padding: `${tam * 0.32}px ${tam * 0.45}px ${tam * 0.26}px`, boxShadow: '0 2px 3px rgba(0,0,0,.13)', fontFamily: FUENTE,
                       opacity: Math.min(1, manda * 1.4), transform: `translateY(${(1 - manda) * 40}px) scale(${0.9 + 0.1 * manda})`, transformOrigin: '100% 100%'}}>
            <span style={{fontSize: tam, color: '#111', lineHeight: 1.25}}>¡Hola! Necesito tus servicios. ¿Estás disponible?</span>
            <div style={{textAlign: 'right', fontSize: tam * 0.55, color: '#667781', marginTop: tam * 0.06}}>9:41 <span style={{color: '#8696A0'}}>✓</span></div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 5. el cierre: el logo, GRATIS (cuando lo dice) y la dirección (cuando la dice) ----------
const Cierre: React.FC<{desde: number; gratis: number; direccion: number}> = ({desde, gratis, direccion}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const e = sp(f, desde, fps, 13, 170);
  const e2 = sp(f, direccion, fps, 12, 180);
  return (
    <AbsoluteFill style={{background: SUFIX.crema}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 70% 40% at 50% 42%, ${SUFIX.verde}26, transparent 72%)`}} />
      <div style={{position: 'absolute', top: 560, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 34, opacity: Math.min(1, e * 1.5), transform: `scale(${0.85 + 0.15 * e})`}}>
        <Img src={staticFile('vos-yo/logo.png')} style={{width: 190, height: 202}} />
        <span style={{fontFamily: TITULOS, fontWeight: 800, fontSize: 190, letterSpacing: '-0.04em', color: SUFIX.verdeOscuro}}>SuFix</span>
      </div>
      <Rotulo texto="GRATIS" top={850} tam={150} en={gratis} rot={-6} color="#fff" fondo={SUFIX.verde} />
      <div style={{position: 'absolute', top: 1110, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: f < direccion ? 0 : Math.min(1, e2 * 1.5), transform: `translateY(${(1 - e2) * 40}px)`}}>
        <span style={{fontFamily: TITULOS, fontWeight: 700, fontSize: 84, color: SUFIX.verdeOscuro, background: '#fff', border: `5px solid ${SUFIX.verde}`, padding: '14px 52px 10px', borderRadius: 999}}>sufix.com.ar</span>
      </div>
    </AbsoluteFill>
  );
};

export const VosYo: React.FC = () => {
  cargarFuente();
  const f = useCurrentFrame();
  const chat = v.nota(2);
  const web = v.nota(5);
  const wa = v.dice(8, 'directo');
  const cierre = v.nota(9);
  const gratis = v.dice(9, 'gratis');
  const direccion = v.dice(9, 'sufix.com.ar');
  // la web: home → oficio y zona en cámara rápida → baja a las estrellas → el toque en WhatsApp
  const tramos = [
    {hasta: v.nota(6), fin: 1.2},
    {hasta: v.nota(7), fin: 4.75},
    {hasta: v.nota(8), fin: 6.45},
    {hasta: wa, fin: 7.74},
  ];
  const zooms = [
    {en: v.nota(6) - 4, a: 1.45, x: 195, y: 470},
    {en: v.dice(7, 'estrellas') - 4, a: 2.1, x: 125, y: 322},
    {en: v.nota(8), a: 1.6, x: 195, y: 400},
  ];
  return (
    <AbsoluteFill style={{background: SUFIX.verdeOscuro}}>
      {f < chat && <Gancho />}
      {f >= chat && f < web && <Grupo />}
      {f >= web && f < wa && (
        <>
          <Fondo y={44} />
          <Celu desde={web} hasta={wa} src="vos-yo/grab/busco.mp4" toques={toques} inicio={0.3} tramos={tramos} zooms={zooms} top={300} ancho={520} />
        </>
      )}
      {f >= wa && f < cierre && <WhatsApp desde={wa} />}
      {f >= cierre && <Cierre desde={cierre} gratis={gratis} direccion={direccion} />}
      <Subtitulos
        palabras={v.subtitulos([0, 1, 9])}
        doradas={['grupo', 'cuñado', 'rezás', 'Sufix', 'plomería', 'estrellas', 'Google', 'WhatsApp']}
        color={VERDE_CLARO}
        alturas={[
          {desde: 0, hasta: (web - 6) / 30, y: 1600},
          {desde: (web - 6) / 30, hasta: 99, y: 1640},
        ]}
      />
      <Voz src="vos-yo/hombre6/voz.wav" inicio={6} />
      <Sonidos
        lista={[
          [1, 'whoosh', 0.35],
          [v.nota(1), 'ding', 0.4],
          [chat - 2, 'whip', 0.45],
          [v.dice(3, 'número'), 'pop', 0.5],
          [v.dice(4, 'venga') + 4, 'bruh', 0.45],
          [web - 3, 'record-scratch', 0.45],
          [v.nota(6) - 4, 'whoosh', 0.35],
          [v.dice(7, 'estrellas') - 4, 'ding', 0.4],
          [wa, 'whip', 0.4],
          [wa + 7, 'pop', 0.45],
          [cierre, 'whoosh', 0.3],
          [gratis, 'cha-ching', 0.45],
          [direccion, 'tun', 0.4],
        ]}
      />
    </AbsoluteFill>
  );
};
