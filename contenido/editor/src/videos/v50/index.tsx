// #50 · La comunidad, rehecha (21/10/2026). El #45 ("Si querés revender tarjetas NFC, escuchá esto") hizo unas 200
// vistas: arrancaba hablándole solo al revendedor y con un anuncio. Este arranca con una historia y un fracaso propio,
// como el Día 1 y el Día 2 (los que más anduvieron): "Me escribieron más de 200 para revender y no me compró ninguna"
// (más de 200 mensajes con el de "Mayorista, tanda con QR" y ninguna compra: Pedro, 19/10/2026), el porqué (el mínimo de
// 15) y la oferta. El precio no se dice. Voz genérica (es-AR-TomasNeural) hasta la de Pedro: node voz.mjs 50 <audio>.
// Las tomas y los dibujos son los del #45 (el panel con DATOS DE EJEMPLO, la tapa de la guía de verdad y el grupo de
// WhatsApp, que existe), cada uno una sola vez. Un solo meme: el "fail" en "ninguna".
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import subs from '../../../public/subs/50.json';
import {Camara} from '../../coloz/Camara';
import {FPS, Rotulo, TituloGancho, pulso, rampa, resorte} from '../../coloz/escena';
import {GuiaTikTok} from '../../coloz/GuiaTikTok';
import {PantallaSegura, SUBS_PANTALLA} from '../../coloz/PantallaSegura';
import {lector} from '../../coloz/guion';
import {COLOR, cargarFuente} from '../../coloz/marca';
import {PanelRevendedor, Toque, type GuionPanel} from '../../coloz/PanelRevendedor';
import {Sonidos} from '../../coloz/Sonidos';
import {Subtitulos, type Palabra} from '../../coloz/Subtitulos';
import {Textos} from '../../coloz/Textos';
import type {Sonido, Texto, Toma} from '../../coloz/tipos';

cargarFuente();

const PALABRAS = subs as Palabra[];
const {dice, termina, estimado} = lector(PALABRAS, '50');
const CON_VOZ = !estimado;

const T = {
  tarjetas: dice('tarjetas'),
  ninguna: dice('ninguna.'),
  creo: dice('creo') - 0.1, // "Y creo que el problema era yo": la torre
  quince: dice('15'),
  nadie: dice('nadie') - 0.11, // "Y nadie pone esa plata…": el paquete que se abre
  asi: dice('así') - 0.05, // "hasta el 31 de octubre, el mínimo es 5": las 5 en la mano
  cinco: dice('5'),
  tiro: dice('no', 2) - 0.1, // "Y no te las tiro y me voy": las dos en la mano
  van: dice('van') - 0.05, // "grabadas y probadas una por una": el toque
  con: dice('con') - 0.05, // "con tu usuario en mi software": el panel
  tu: dice('tu'),
  guia: dice('mi', 2) - 0.1, // "mi guía": la tapa de la guía
  envio: dice('envío') - 0.12, // el paquete
  arrancas: dice('entrás') - 0.12, // "Y entrás a la comunidad": la invitación al grupo y el chat
  comunidad: dice('comunidad'),
  revendedores: dice('revendedores'),
  preguntar: dice('preguntar'),
  comenta: dice('comentá') - 0.05, // el cierre
  fin: termina('todo.'),
};
export const DURACION_50 = Math.round((T.fin + 1.6) * FPS) / FPS;
const cuadro = (s: number) => Math.round(s * FPS);

const CLIPS: [string, number, number, number][] = [
  ['45-llega', T.nadie, T.asi, 0.55], // se abre el papel y aparece la pila
  ['45-toque', T.van, T.con, 0.6], // el iPhone toca la placa
  ['45-paquete', T.envio, T.arrancas, 0],
  ['45-cierre', T.comenta, 999, 0], // la cámara se acerca a la placa negra en la pared
];
const FOTOS: [string, number, number][] = [
  ['45-quince.jpg', 0, T.creo], // las 15 en abanico, de día
  ['45-torre.jpg', T.creo, T.nadie], // la torre de placas
  ['45-cinco.jpg', T.asi, T.tiro], // las 5 en la mano
  ['45-dos-placas.jpg', T.tiro, T.van], // las dos en la mano
];
const TOMAS: Toma[] = [
  {desde: 0, hasta: T.creo, zoom: [1.0, 1.1], foco: [55, 64], efecto: 'suave'},
  {desde: T.creo, hasta: T.nadie, zoom: [1.08, 1.16], foco: [50, 58], efecto: 'golpe'},
  {desde: T.nadie, hasta: T.asi, zoom: [1.22, 1.3], foco: [45, 100], efecto: 'entrada'},
  {desde: T.asi, hasta: T.tiro, zoom: [1.12, 1.18], foco: [48, 66], efecto: 'latigazo'},
  {desde: T.tiro, hasta: T.van, zoom: [1.1, 1.2], foco: [62, 66], efecto: 'entrada'},
  {desde: T.van, hasta: T.con, zoom: [1.05, 1.16], foco: [50, 58], efecto: 'golpe'},
  {desde: T.envio, hasta: T.arrancas, zoom: [1.1, 1], foco: [50, 65], efecto: 'latigazo', lado: 'izq'},
  {desde: T.comenta, hasta: 999, zoom: [1.08, 1.02], foco: [50, 50], efecto: 'entrada'},
];

// ---------------------------------------------------------------------------------------------------------------
// El panel, en el inicio con los usos (datos de ejemplo): "tu usuario en mi software".
const PANEL: GuionPanel = {
  escribe: -10,
  entrar: -10,
  inicio: T.tu + 0.02,
  bajarInicio: [],
  cliente: 999,
  bajarFicha: [],
  resaltar: [],
  whatsapp: 999,
  respuesta: 999,
  camara: [],
};

// ---------------------------------------------------------------------------------------------------------------
// El grupo de WhatsApp (oscuro, como el chat del #42). El nombre es el recomendado ("Revendedores NFC Argentina").
const GRUPO = 'Revendedores NFC Argentina';
const WA = "'Segoe UI', 'Inter Tight', system-ui, sans-serif";
const VERDE = '#21C063';
const GRIS = '#8E8E93';
const TARJETA = '#1C1C1E';

const BarraEstadoWA: React.FC = () => (
  <>
    <div style={{position: 'absolute', left: 85, top: 40, fontSize: 50, fontWeight: 600, letterSpacing: '-0.01em'}}>18:40</div>
    <div style={{position: 'absolute', left: 295, top: 32, width: 470, height: 96, borderRadius: 48, background: '#000000'}} />
    <div style={{position: 'absolute', right: 85, top: 50, display: 'flex', gap: 14, alignItems: 'center'}}>
      <svg width="46" height="32" viewBox="0 0 18 12" fill="#FFFFFF">
        <rect x="0" y="8" width="3" height="4" rx="1" />
        <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
        <rect x="10" y="3" width="3" height="9" rx="1" />
        <rect x="15" y="0" width="3" height="12" rx="1" opacity="0.4" />
      </svg>
      <span style={{padding: '2px 10px', borderRadius: 12, background: '#34C759', fontSize: 30, fontWeight: 700}}>76</span>
    </div>
  </>
);
const Volver: React.FC<{top: number}> = ({top}) => (
  <svg width="40" height="56" viewBox="0 0 10 14" style={{position: 'absolute', left: 50, top}}>
    <path d="M8 1L2 7l6 6" fill="none" stroke={VERDE} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
// La foto del grupo: el logo de Coloz.
const FotoGrupo: React.FC<{tam: number; style?: React.CSSProperties}> = ({tam, style}) => (
  <div style={{width: tam, height: tam, borderRadius: tam / 2, background: COLOR.negro, border: `${Math.max(2, tam / 90)}px solid rgba(221,168,80,0.55)`, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', ...style}}>
    <Img src={staticFile('crudos/logo-dorado.png')} style={{width: tam * 0.58, height: 'auto'}} />
  </div>
);
const Circulo: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{width: 92, height: 92, borderRadius: 46, background: 'rgba(33,192,99,0.16)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{children}</div>
);
const Fila: React.FC<{icono: React.ReactNode; texto: string; derecha?: string; ultima?: boolean; brillo?: number}> = ({icono, texto, derecha, ultima, brillo = 0}) => (
  <div style={{position: 'relative', display: 'flex', alignItems: 'center', gap: 34, height: 150, padding: '0 40px', borderBottom: ultima ? 'none' : '1px solid rgba(255,255,255,0.08)', background: `rgba(221,168,80,${0.16 * brillo})`}}>
    {icono}
    <span style={{flex: 1, fontSize: 46, color: derecha ? '#FFFFFF' : VERDE}}>{texto}</span>
    {derecha ? <span style={{fontSize: 38, color: GRIS}}>{derecha}</span> : null}
  </div>
);

// "Y no arrancás solo, entrás a la comunidad…": la invitación, "Unirse al grupo" y su mensaje de bienvenida.
const UNIRSE = T.comunidad - 0.12;
const MENSAJES: [string, number][] = [
  ['¡Bienvenido a la comunidad de revendedores de tarjetas NFC de Argentina! 🙌', T.revendedores],
  ['Acá preguntás lo que necesites y compartimos lo que funciona', T.preguntar - 0.1],
];
const Invitacion: React.FC<{t: number}> = ({t}) => {
  const entra = resorte(t, T.arrancas, 12, 210);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #2F3033 0%, #353436 30%, #42362F 62%, #3A322D 85%, #35302D 100%)', fontFamily: WA, color: '#FFFFFF'}}>
      <BarraEstadoWA />
      <AbsoluteFill style={{background: 'rgba(0,0,0,0.55)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 1180, borderRadius: '60px 60px 0 0', background: TARJETA, transform: `translateY(${(1 - entra) * 500}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <div style={{marginTop: 26, width: 120, height: 12, borderRadius: 6, background: 'rgba(255,255,255,0.25)'}} />
        <FotoGrupo tam={300} style={{marginTop: 90}} />
        <div style={{marginTop: 50, fontSize: 64, fontWeight: 700, letterSpacing: '-0.01em'}}>{GRUPO}</div>
        <div style={{marginTop: 16, fontSize: 42, color: GRIS}}>Grupo de WhatsApp</div>
        <div style={{position: 'relative', marginTop: 110, width: 900, height: 150, borderRadius: 75, background: VERDE, color: '#0B1410', fontSize: 50, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 - 0.04 * pulso(t, UNIRSE, 0.3)})`}}>
          Unirse al grupo
          <span style={{position: 'absolute', left: '50%', top: '50%', width: 0, height: 0}}>
            <span style={{position: 'absolute', left: 0, top: 0, transform: 'scale(2.4)'}}>
              <Toque t={t} en={UNIRSE} />
            </span>
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
const ChatGrupo: React.FC<{t: number}> = ({t}) => {
  const visibles = MENSAJES.filter(([, en]) => t >= en);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #2F3033 0%, #353436 30%, #42362F 62%, #3A322D 85%, #35302D 100%)', fontFamily: WA, color: '#FFFFFF'}}>
      {/* los mensajes, apilados desde abajo, arriba de la barra para escribir */}
      <div style={{position: 'absolute', left: 30, right: 30, bottom: 230, display: 'flex', flexDirection: 'column', gap: 18}}>
        <div style={{alignSelf: 'center', marginBottom: 14, padding: '14px 30px', borderRadius: 24, background: 'rgba(29,31,31,0.92)', fontSize: 33, lineHeight: 1.3, color: '#C7C9CB', textAlign: 'center', maxWidth: 860}}>
          Te uniste usando el enlace de invitación de este grupo
        </div>
        {visibles.map(([texto, en], k) => {
          const p = resorte(t, en, 12, 230);
          return (
            <div key={texto} style={{alignSelf: 'flex-start', display: 'flex', alignItems: 'flex-end', gap: 14, opacity: Math.min(1, p * 2.5), transform: `translateY(${(1 - p) * 30}px) scale(${0.92 + 0.08 * p})`, transformOrigin: '0 100%'}}>
              {k === visibles.length - 1 ? <FotoGrupo tam={70} /> : <div style={{width: 70}} />}
              <div style={{maxWidth: 790, padding: '20px 32px 16px', borderRadius: 42, background: '#202222', fontSize: 46, lineHeight: 1.22}}>
                {k === 0 ? <div style={{fontSize: 34, fontWeight: 700, color: '#E9A94B', marginBottom: 6}}>Pedro</div> : null}
                {texto}
                <span style={{marginLeft: 22, fontSize: 29, color: 'rgba(255,255,255,0.55)', whiteSpace: 'nowrap'}}>18:41</span>
              </div>
            </div>
          );
        })}
      </div>
      {/* la barra para escribir */}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 200, background: 'rgba(30,30,32,0.97)', display: 'flex', alignItems: 'flex-start', padding: '28px 40px 0', gap: 26}}>
        <span style={{fontSize: 70, lineHeight: '84px', color: '#FFFFFF', fontWeight: 300}}>+</span>
        <div style={{flex: 1, height: 84, borderRadius: 42, background: '#2C2C2E', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', padding: '0 34px', fontSize: 40, color: GRIS}}>Mensaje</div>
      </div>
      {/* el encabezado */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 310, background: 'linear-gradient(180deg, rgba(40,41,44,0.98) 0%, rgba(44,44,46,0.96) 82%, rgba(48,46,46,0) 100%)'}} />
      <BarraEstadoWA />
      <Volver top={192} />
      <FotoGrupo tam={110} style={{position: 'absolute', left: 120, top: 167}} />
      <div style={{position: 'absolute', left: 254, top: 166, fontSize: 46, fontWeight: 600}}>{GRUPO}</div>
      <div style={{position: 'absolute', left: 254, top: 228, fontSize: 32, color: '#AEB4B8'}}>Pedro, Tú</div>
    </AbsoluteFill>
  );
};

// "Y mi guía para venderlas": la tapa de la guía de verdad (GUÍA REVENDEDOR - placas con QR.pdf), abierta en el celu.
const Guia: React.FC<{t: number}> = ({t}) => {
  const entra = resorte(t, T.guia, 12, 210);
  const z = 1 + 0.05 * rampa(t, T.guia, T.envio);
  return (
    <AbsoluteFill style={{background: '#1C1C1E', fontFamily: WA, color: '#FFFFFF'}}>
      <BarraEstadoWA />
      <div style={{position: 'absolute', left: 0, right: 0, top: 168, textAlign: 'center', fontSize: 40, fontWeight: 600}}>Guía del revendedor</div>
      <Volver top={160} />
      <Img
        src={staticFile('crudos/45-guia.png')}
        style={{position: 'absolute', left: 60, top: 300, width: 960, height: 960 * (1754 / 1240), boxShadow: '0 30px 80px rgba(0,0,0,0.6)', opacity: Math.min(1, entra * 2), transform: `translateY(${(1 - entra) * 60}px) scale(${z})`, transformOrigin: '50% 30%'}}
      />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------------------------------------------
const SONIDOS: Sonido[] = [
  {en: T.ninguna, sfx: 'price-is-right-fail', vol: 0.35}, // el único meme
  {en: T.creo, sfx: 'whip', vol: 0.3},
  {en: T.quince - 0.05, sfx: 'tun', vol: 0.4},
  {en: T.nadie, sfx: 'whoosh', vol: 0.32},
  {en: T.asi, sfx: 'chasquido', vol: 0.4},
  {en: T.cinco - 0.05, sfx: 'punch', vol: 0.45},
  {en: T.tiro, sfx: 'zoom', vol: 0.3},
  {en: T.van, sfx: 'whip', vol: 0.3},
  {en: T.van + 0.19, sfx: 'mouse-click', vol: 0.5}, // el celu lee el chip
  {en: T.con, sfx: 'whoosh', vol: 0.3},
  {en: T.guia, sfx: 'page-turn', vol: 0.45},
  {en: T.envio, sfx: 'obturador', vol: 0.35},
  {en: T.arrancas, sfx: 'whoosh', vol: 0.3},
  {en: UNIRSE, sfx: 'mouse-click', vol: 0.5},
  {en: MENSAJES[0][1], sfx: 'ding', vol: 0.35},
  {en: T.comenta, sfx: 'transicion', vol: 0.35},
];
const TEXTOS: Texto[] = [{desde: T.comenta + 0.1, hasta: 999, texto: 'Comentá *REVENDO*', estilo: 'cierre', y: 420}];
// Sin subtítulos en el arranque (lo dice el título) ni en el cierre (lo dice el cartel), y sin el 15 y el 5, que van grandes.
const SUBS = PALABRAS.filter((w) => {
  const s = w.startMs / 1000;
  return s >= T.creo - 0.01 && s < T.comenta && Math.abs(s - T.quince) > 0.01 && Math.abs(s - T.cinco) > 0.01;
});

// El mínimo: 15 y, en "el mínimo es 5", 5.
const Minimo: React.FC<{t: number}> = ({t}) => {
  const quince = t >= T.quince - 0.1 && t < T.nadie;
  const cinco = t >= T.cinco - 0.05 && t < T.tiro;
  if (!quince && !cinco) return null;
  const p = resorte(t, cinco ? T.cinco - 0.05 : T.quince - 0.1, 9, 260);
  return (
    <Rotulo y={360} tam={300} color={cinco ? COLOR.dorado : '#FFFFFF'} p={p} borde={16}>
      {cinco ? '5' : '15'}
    </Rotulo>
  );
};

const video: React.CSSProperties = {width: '100%', height: '100%'};
const foto: React.CSSProperties = {width: '100%', height: '100%', objectFit: 'cover'};

export const V50: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const dibujo =
    t >= T.con && t < T.guia ? <PanelRevendedor t={t} guion={PANEL} desde={T.con} /> :
    t >= T.guia && t < T.envio ? <Guia t={t} /> :
    t >= T.arrancas && t < UNIRSE + 0.35 ? <Invitacion t={t} /> :
    t >= UNIRSE + 0.35 && t < T.comenta ? <ChatGrupo t={t} /> :
    null;
  return (
    <AbsoluteFill style={{backgroundColor: COLOR.negro}}>
      <Camara tomas={TOMAS}>
        {CLIPS.map(([archivo, desde, hasta, corte], k) => (
          <Sequence key={k} from={cuadro(desde)} durationInFrames={cuadro(Math.min(hasta, DURACION_50)) - cuadro(desde)}>
            <OffthreadVideo src={staticFile(`crudos/${archivo}.mp4`)} startFrom={cuadro(corte)} muted style={video} />
          </Sequence>
        ))}
        {FOTOS.map(([archivo, desde, hasta], k) => (
          <Sequence key={`f${k}`} from={cuadro(desde)} durationInFrames={cuadro(hasta) - cuadro(desde)}>
            <Img src={staticFile(`crudos/${archivo}`)} style={foto} />
          </Sequence>
        ))}
      </Camara>
      {dibujo ? <PantallaSegura>{dibujo}</PantallaSegura> : null}
      {t < T.creo ? (
        <TituloGancho
          t={t}
          sale={T.creo}
          y={250}
          renglones={[
            {texto: '+200', tam: 230, dorado: true},
            {texto: 'QUERÍAN REVENDER', tam: 96},
            {texto: 'MIS TARJETAS NFC', tam: 96, en: T.tarjetas - 0.08},
          ]}
        />
      ) : null}
      {t >= T.ninguna - 0.05 && t < T.creo ? (
        <Rotulo y={800} tam={130} color={COLOR.rojo} p={resorte(t, T.ninguna - 0.05, 9, 260)} giro={-4} borde={16}>
          0 COMPRARON
        </Rotulo>
      ) : null}
      <Minimo t={t} />
      <Subtitulos
        palabras={SUBS}
        doradas={['yo', 'plata', 'octubre', 'probadas', 'software', 'guía', 'gratis', 'comunidad']}
        alturas={[
          {desde: T.creo, hasta: T.nadie, y: 1650}, // la torre
          {desde: T.nadie, hasta: T.asi, y: 1400},
          {desde: T.asi, hasta: T.van, y: 1650}, // las fotos en la mano: debajo, sobre la mano
          {desde: T.van, hasta: T.con, y: 1400},
          {desde: T.con, hasta: T.envio, y: SUBS_PANTALLA},
          {desde: T.envio, hasta: T.arrancas, y: 1400},
          {desde: T.arrancas, hasta: DURACION_50 + 1, y: SUBS_PANTALLA},
        ]}
      />
      <Textos textos={TEXTOS} />
      {CON_VOZ ? <Audio src={staticFile('crudos/50-voz.wav')} /> : null}
      <Sonidos sonidos={SONIDOS} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};
