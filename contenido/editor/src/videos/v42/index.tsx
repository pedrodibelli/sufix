// #42 · "Tu historia del QR" (14/10/2026). Para revendedores: la historia de Pedro con su voz (sus mejores tomas de una
// nota de voz de WhatsApp, armadas en material/42/voz-limpia.wav). Un desconocido de TikTok le quería comprar por
// mayor si los carteles tenían QR; le dijo que no, lo pensó, tenía razón, y en vez de pegarles un QR cualquiera hizo un
// software con QR dinámico, gratis para los revendedores, que cuenta escaneos, toques y reseñas.
// Lo dibujado: el chat (recreado, no nombra a nadie), el celu con el NFC apagado, el QR berreta pegado con cinta (un QR
// inventado, no se escanea), el sello de gratis y el panel con las estadísticas ("DATOS DE EJEMPLO").
// Lo filmado (16/10/2026, Pedro: "reemplazar todos los clips actuales por los nuevos"): el escritorio lleno de placas
// de la tanda con QR (IMG_4254), el iPhone acercándose de punta y la reseña abierta en American Cotton (IMG_6694 y
// 6695; Javier dio el OK), los chips de la cámara rápida del Día 2, el exhibidor viejo sin QR en American Cotton
// (IMG_4268) y la cámara real del celu reconociendo el QR (su captura, IMG_4318). Antes: tomas del #07 y del #10.
// Sin cartel de cierre: la voz no dice "escribime" (regla de Pedro: un cartel va dicho por la voz). Va en la descripción.
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import subs from '../../../public/subs/42.json';
import {Camara} from '../../coloz/Camara';
import {Destellos} from '../../coloz/Clima';
import {Etiqueta, FPS, Fondo, Rotulo, TituloGancho, frena, mezcla, pulso, rampa, resorte} from '../../coloz/escena';
import {GuiaTikTok} from '../../coloz/GuiaTikTok';
import {PantallaSegura, SUBS_PANTALLA} from '../../coloz/PantallaSegura';
import {lector} from '../../coloz/guion';
import {COLOR, FUENTE, cargarFuente} from '../../coloz/marca';
import {PanelRevendedor, type GuionPanel} from '../../coloz/PanelRevendedor';
import {Sonidos} from '../../coloz/Sonidos';
import {Subtitulos, type Palabra} from '../../coloz/Subtitulos';
import type {Sonido, Toma} from '../../coloz/tipos';

cargarFuente();

const PALABRAS = subs as Palabra[];
const {dice, termina, estimado} = lector(PALABRAS, '42');
const CON_VOZ = !estimado; // suena public/crudos/42-voz.wav (node voz.mjs 42)

const T = {
  quiso: dice('quiso'),
  comprar: dice('comprar'),
  por: dice('por'),
  condicion: dice('condición'),
  yo: dice('yo') - 0.05, // corte a la pila
  acercas: dice('acercás') - 0.05, // el celu en el exhibidor
  llevan: dice('llevan'),
  dejar: dice('dejar'),
  funcionan: dice('funcionan') - 0.05, // la placa en la mano
  chip: dice('chip'),
  la2: dice('la', 2) - 0.08, // vuelve el chat ("La condición era…")
  tuvieran: dice('tuvieran'),
  qr1: dice('QR'),
  losMios: dice('y', 2) - 0.05, // sus placas sin QR
  noTenian: dice('no'),
  mi: dice('mi') - 0.08, // vuelve el chat: su respuesta
  no2: dice('no', 2),
  pense: dice('pensé'),
  razon: dice('razón'),
  hay: dice('hay') - 0.08, // el celu con el NFC
  apagado: dice('apagado'),
  para: dice('para', 2), // "Para ellos solo existe el QR"
  qr2: dice('QR', 2),
  asi: dice('así') - 0.08, // las placas con el QR berreta
  cualquiera: dice('cualquiera'),
  sticker: dice('sticker'),
  orto: dice('orto'),
  software: dice('software') - 0.1, // el monitor con los diseños
  dinamico: dice('dinámico'),
  paraQue: dice('para', 3) - 0.06, // los revendedores
  todos: dice('todos'),
  gratis: dice('gratis'),
  y3: dice('y', 5) - 0.06, // "Y que además les va a servir…": el panel
  estadisticas: dice('estadísticas'),
  cuantos1: dice('cuántos'),
  cuantos2: dice('cuántos', 2),
  cuantas: dice('cuántas'),
  esto: dice('esto') - 0.1, // la mesa llena de piezas
  valor: dice('valor'),
  ningun: dice('ningún'),
  que9: dice('que', 10) - 0.06, // la barra del bodegón ("Que es que le garantizás…")
  garantizas: dice('garantizás'),
  numeros: dice('números'),
  fin: termina('números'),
};
export const DURACION_42 = Math.round((T.fin + 1.1) * FPS) / FPS;

// Desde "me estoy haciendo un software", el panel de verdad recreado como grabación del celu (datos de ejemplo).
const PANEL: GuionPanel = {
  escribe: T.software + 0.15,
  entrar: T.paraQue - 0.15,
  inicio: T.paraQue + 0.1,
  bajarInicio: [
    [T.y3 + 0.1, 190],
    [T.estadisticas + 0.4, 520],
  ],
  cliente: dice('vendieron') + 0.2,
  bajarFicha: [
    [T.cuantos1 - 0.55, 170],
    [T.cuantas - 0.25, 400],
    [T.esto + 0.1, 610],
  ],
  resaltar: [
    {en: T.cuantos1, hasta: T.cuantos2 - 0.15, que: 'qr'},
    {en: T.cuantos2, hasta: T.cuantas - 0.3, que: 'nfc'},
    {en: T.cuantas + 0.15, hasta: T.esto, que: 'resenas'},
    {en: T.esto + 0.6, hasta: T.ningun + 0.6, que: 'mensaje'},
  ],
  whatsapp: T.ningun + 0.9,
  respuesta: T.que9 + 0.9,
  camara: [
    {en: T.software + 0.1, zoom: 1.08, x: 50, y: 55},
    {en: T.paraQue + 0.05, zoom: 1.08, x: 50, y: 18},
    {en: T.y3, zoom: 1, x: 50, y: 50},
    {en: dice('vendieron') - 0.5, zoom: 1.08, x: 50, y: 28},
    {en: dice('vendieron') + 0.5, zoom: 1, x: 50, y: 50},
    {en: T.cuantos1 - 0.1, zoom: 1.5, x: 100, y: 53},
    {en: T.cuantos2 - 0.1, zoom: 1.5, x: 0, y: 53},
    {en: T.cuantas, zoom: 1.2, x: 0, y: 48},
    {en: T.esto + 0.3, zoom: 1, x: 50, y: 50},
  ],
};
const cuadro = (s: number) => Math.round(s * FPS);

// Lo filmado: [archivo, desde, hasta, desde dónde se toma el archivo].
const RESENA = T.dejar - 0.1; // corte a la pantalla de la reseña ya abierta
const PANEO_FIN = T.tuvieran - 0.3; // los cuatro diseños hasta "que además"; vuelve el chat antes de "Que tengan QR"
const CLIPS: [string, number, number, number, number?][] = [
  ['42n-mesa', T.yo, T.acercas, 0.3],
  ['42n-toque', T.acercas, RESENA, 0.5],
  ['42n-resena', RESENA, T.funcionan, 4.5],
  ['42n-cuatro', T.funcionan, PANEO_FIN, 0.2, 1.4], // los cuatro diseños (IMG_4227; Pedro no quiso la cámara rápida)
];
// Las fotos: [archivo, desde, hasta].
const FOTOS: [string, number, number][] = [
  ['42n-viejo.jpg', T.losMios, T.mi],
  ['42n-viejo.jpg', T.asi, T.software],
];
const TOMAS: Toma[] = [
  {desde: T.yo, hasta: T.acercas, zoom: [1.15, 1.04], efecto: 'entrada'},
  {desde: T.acercas, hasta: RESENA, zoom: [1.05, 1.18], foco: [50, 58], efecto: 'latigazo'},
  {desde: RESENA, hasta: T.funcionan, zoom: [1.3, 1.38], foco: [76, 64], efecto: 'entrada'},
  {desde: T.funcionan, hasta: PANEO_FIN, zoom: [1.06, 1.12], foco: [50, 62], efecto: 'latigazo'},
  {desde: T.losMios, hasta: T.mi, zoom: [1.1, 1.2], foco: [44, 55], efecto: 'entrada'},
  {desde: T.asi, hasta: T.software, zoom: [1.12, 1.24], foco: [44, 55], efecto: 'entrada'},
];

const SONIDOS: Sonido[] = [
  {en: T.comprar - 0.1, sfx: 'mouse-click', vol: 0.4}, // llegan los mensajes
  {en: T.condicion - 0.2, sfx: 'mouse-click', vol: 0.4},
  {en: T.yo, sfx: 'whoosh', vol: 0.4},
  {en: T.acercas, sfx: 'whip', vol: 0.35},
  {en: T.acercas + 0.75, sfx: 'mouse-click', vol: 0.5}, // el iPhone toca la placa
  {en: T.funcionan, sfx: 'whip', vol: 0.35},
  {en: PANEO_FIN, sfx: 'whoosh', vol: 0.35},
  {en: T.tuvieran, sfx: 'mouse-click', vol: 0.4},
  {en: T.razon + 1.15, sfx: 'whoosh', vol: 0.3}, // sale su "Dale, dejame ver"
  {en: T.hay + 0.45, sfx: 'whoosh', vol: 0.3},
  {en: T.apagado - 0.05, sfx: 'switch', vol: 0.5}, // apaga el NFC
  {en: T.losMios, sfx: 'whip', vol: 0.3},
  {en: T.para, sfx: 'shutter-modern', vol: 0.35}, // la cámara
  {en: T.qr2, sfx: 'ding', vol: 0.35},
  {en: T.asi, sfx: 'whip', vol: 0.3},
  {en: T.sticker, sfx: 'punch', vol: 0.45}, // se pega el QR berreta
  {en: T.orto, sfx: 'bruh', vol: 0.5},
  {en: T.software, sfx: 'fahhh', vol: 0.45}, // su software
  {en: PANEL.entrar, sfx: 'mouse-click', vol: 0.5},
  {en: T.gratis, sfx: 'tun', vol: 0.55}, // cae el sello
  {en: PANEL.cliente, sfx: 'mouse-click', vol: 0.5},
  {en: T.cuantos1, sfx: 'chasquido', vol: 0.35},
  {en: T.cuantos2, sfx: 'chasquido', vol: 0.35},
  {en: T.cuantas + 0.2, sfx: 'ding', vol: 0.4}, // +14 reseñas
  {en: PANEL.whatsapp, sfx: 'mouse-click', vol: 0.5},
  {en: PANEL.whatsapp + 0.45, sfx: 'whoosh', vol: 0.3}, // sale el mensaje
  {en: PANEL.respuesta, sfx: 'ding', vol: 0.45}, // contesta el negocio
];

// Un QR dibujado: bloques al azar con las tres esquinas. No lleva a ningún lado.
const BLOQUES = Array.from({length: 21 * 21}, (_, k) => {
  const x = k % 21;
  const y = Math.floor(k / 21);
  const enEsquina = (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
  return !enEsquina && (Math.sin(k * 12.9898 + 78.233) * 43758.5453) % 1 > 0.05 ? [x, y] : null;
}).filter(Boolean) as [number, number][];
const QrDibujado: React.FC<{tam: number; color?: string; fondo?: string}> = ({tam, color = '#111111', fondo = '#FFFFFF'}) => {
  const c = tam / 25;
  const esquina = (x: number, y: number) => (
    <>
      <rect x={(x + 2) * c} y={(y + 2) * c} width={7 * c} height={7 * c} fill={color} />
      <rect x={(x + 3) * c} y={(y + 3) * c} width={5 * c} height={5 * c} fill={fondo} />
      <rect x={(x + 4) * c} y={(y + 4) * c} width={3 * c} height={3 * c} fill={color} />
    </>
  );
  return (
    <svg width={tam} height={tam} viewBox={`0 0 ${tam} ${tam}`}>
      <rect width={tam} height={tam} fill={fondo} />
      {BLOQUES.map(([x, y], k) => (
        <rect key={k} x={(x + 2) * c} y={(y + 2) * c} width={c} height={c} fill={color} />
      ))}
      {esquina(0, 0)}
      {esquina(14, 0)}
      {esquina(0, 14)}
    </svg>
  );
};

// El chat, como WhatsApp en modo oscuro (el de Pedro): arriba, dibujado, el desconocido; abajo, la grabación real de
// Pedro escribiendo "No, no hago con QR", borrándolo y mandando "Dale, dejame ver" (material/42/chat-grabado.mov).
// De la grabación se ve SOLO la barra de escribir y el teclado: arriba estaba su chat con la imprenta (no se muestra).
const REC_TOP = 1920 - 2340; // la grabación (1080 × 2340) apoyada abajo
const COSTURA = 862; // de acá para arriba va lo dibujado
const CHAT_FIN = Math.max(T.hay + 0.45, T.razon + 1.5); // que se alcance a ver su mensaje mandado
const MIO = T.razon + 0.6 + (25.45 - 24.9); // sale su "Dale, dejame ver": cuando en la grabación se vacía la barra (25,45 s)
// [desde, hasta, segundo de la grabación donde arranca, velocidad]
const TRAMOS_REC: [number, number, number, number][] = [
  [0, T.yo, 14.0, 0.8], // teclado abierto, sin escribir
  [PANEO_FIN, T.losMios, 13.6, 1],
  [T.mi, T.pense - 0.6, 0, 7.2 / (T.pense - 0.6 - T.mi)], // escribe "No, no hago con QR"
  [T.pense - 0.6, T.pense, 7.2, 2.4 / 0.6],
  [T.pense, T.pense + 0.55, 9.6, 3.6 / 0.55], // lo borra
  [T.pense + 0.55, T.razon + 0.6, 18.9, 3.7 / (T.razon + 0.6 - (T.pense + 0.55))], // escribe "Dale, dejame ver"
  [T.razon + 0.6, CHAT_FIN, 24.9, 1], // lo manda (en la grabación sale al segundo 25,3)
];
// Los mensajes del desconocido (recreados; no nombra a nadie) y el de Pedro: [texto, cuándo llega, es de Pedro].
const MENSAJES: [string, number, boolean][] = [
  ['¡Hola! Te vi en TikTok', -1, false],
  ['¿Vendés los carteles por mayor?', T.comprar - 0.1, false],
  ['Te compro, pero con una condición', T.condicion - 0.2, false],
  ['Que tengan QR', T.tuvieran, false],
  ['Dale, dejame ver', MIO, true],
];
const WA = "'Segoe UI', 'Inter Tight', system-ui, sans-serif";

const ChatDibujado: React.FC<{t: number}> = ({t}) => {
  const escribiendo = MENSAJES.some(([, en, mio]) => !mio && en > 0 && t >= en - 0.9 && t < en);
  const visibles = MENSAJES.filter(([, en]) => t >= en);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: COSTURA, overflow: 'hidden', background: 'linear-gradient(180deg, #2F3033 0%, #353436 30%, #42362F 62%, #3A322D 85%, #35302D 100%)', fontFamily: WA, color: '#FFFFFF'}}>
      {/* los mensajes, apilados desde abajo */}
      <div style={{position: 'absolute', left: 30, right: 30, bottom: 26, display: 'flex', flexDirection: 'column', gap: 16}}>
        {visibles.map(([texto, en, mio]) => {
          const p = en < 0 ? 1 : resorte(t, en, 12, 230);
          return (
            <div key={texto} style={{alignSelf: mio ? 'flex-end' : 'flex-start', maxWidth: 820, padding: '24px 34px 18px', borderRadius: 46, background: mio ? '#154230' : '#202222', fontSize: 46, lineHeight: 1.22, opacity: Math.min(1, p * 2.5), transform: `translateY(${(1 - p) * 30}px) scale(${0.92 + 0.08 * p})`, transformOrigin: mio ? '100% 100%' : '0 100%'}}>
              {texto}
              <span style={{marginLeft: 22, fontSize: 29, color: 'rgba(255,255,255,0.55)', whiteSpace: 'nowrap'}}>
                14:02{mio ? <span style={{color: '#53BDEB', marginLeft: 6}}>✓✓</span> : null}
              </span>
            </div>
          );
        })}
      </div>
      {/* el encabezado tapa lo que sube, como en WhatsApp */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 310, background: 'linear-gradient(180deg, rgba(40,41,44,0.98) 0%, rgba(44,44,46,0.96) 82%, rgba(48,46,46,0) 100%)'}} />
      {/* barra de estado */}
      <div style={{position: 'absolute', left: 85, top: 40, fontSize: 50, fontWeight: 600, letterSpacing: '-0.01em'}}>14:02</div>
      <div style={{position: 'absolute', left: 295, top: 32, width: 470, height: 96, borderRadius: 48, background: '#000000'}} />
      <div style={{position: 'absolute', right: 85, top: 50, display: 'flex', gap: 14, alignItems: 'center'}}>
        <svg width="46" height="32" viewBox="0 0 18 12" fill="#FFFFFF">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" opacity="0.4" />
        </svg>
        <span style={{padding: '2px 10px', borderRadius: 12, background: '#34C759', fontSize: 30, fontWeight: 700}}>80</span>
      </div>
      {/* encabezado: volver, la foto (sin foto) y el número tapado */}
      <div style={{position: 'absolute', left: 46, top: 162, width: 119, height: 119, borderRadius: 60, background: 'rgba(36,37,39,0.92)', border: '2px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <svg width="40" height="56" viewBox="0 0 10 14">
          <path d="M8 1L2 7l6 6" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div style={{position: 'absolute', left: 190, top: 167, width: 110, height: 110, borderRadius: 55, background: '#6B7175', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 33, top: 20, width: 44, height: 44, borderRadius: 22, background: '#C9CDD0'}} />
        <div style={{position: 'absolute', left: 14, top: 70, width: 82, height: 70, borderRadius: 41, background: '#C9CDD0'}} />
      </div>
      <div style={{position: 'absolute', left: 322, top: escribiendo ? 168 : 192, fontSize: 46, fontWeight: 600}}>+54 9 11 ••••-••••</div>
      {escribiendo ? <div style={{position: 'absolute', left: 322, top: 228, fontSize: 32, color: '#AEB4B8'}}>escribiendo…</div> : null}
      <div style={{position: 'absolute', left: 900, top: 162, width: 134, height: 119, borderRadius: 60, background: 'rgba(36,37,39,0.92)', border: '2px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.4 1.8.7 2.7a2 2 0 01-.5 2.1L8 9.8a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.7.7a2 2 0 011.7 2z" />
        </svg>
      </div>
    </div>
  );
};

const ChatGrabado: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill style={{background: '#1D1B1C'}}>
    {TRAMOS_REC.map(([desde, hasta, r, vel], k) => (
      <Sequence key={k} from={cuadro(desde)} durationInFrames={cuadro(hasta) - cuadro(desde)}>
        <div style={{position: 'absolute', left: 0, top: REC_TOP, width: 1080, height: 2340}}>
          <OffthreadVideo src={staticFile('crudos/42-chat.mp4')} startFrom={cuadro(r)} playbackRate={vel} muted style={video} />
        </div>
      </Sequence>
    ))}
    <ChatDibujado t={t} />
  </AbsoluteFill>
);

// "Hay gente que tiene el NFC apagado": los accesos rápidos de un Android, con el NFC que se apaga. "Para ellos solo
// existe el QR": la cámara apuntando a un QR (dibujado, no se escanea). Pantalla de celu entera, sin carteles.
const Celu: React.FC<{t: number}> = ({t}) => {
  const toque = T.apagado - 0.05; // primero se ve prendido
  const apagado = rampa(t, toque + 0.05, toque + 0.2);
  const camara = rampa(t, T.para - 0.05, T.para + 0.15);
  const tiles: [string, string, string][] = [
    ['📶', 'Wi-Fi', 'Casa'],
    ['🔵', 'Bluetooth', 'Activado'],
    ['NFC', 'NFC', ''],
    ['🔦', 'Linterna', 'Desactivada'],
    ['🌙', 'No molestar', 'Desactivado'],
    ['📍', 'Ubicación', 'Activada'],
  ];
  const vaiven = Math.sin(t * 2.3) * 6;
  return (
    <AbsoluteFill style={{background: '#0F0F10', fontFamily: WA, color: '#E3E3E3'}}>
      {/* sus capturas del 16/10: el panel rápido de su Samsung con el NFC prendido y, en "apagado", apagado
          (alineadas para que el botón no salte); el toque cae sobre el botón del NFC */}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - camara}}>
        <PantallaSegura>
          <Img src={staticFile('crudos/42n-nfc-on.jpg')} style={foto} />
          <Img src={staticFile('crudos/42n-nfc-off.jpg')} style={{...foto, position: 'absolute', inset: 0, opacity: apagado}} />
          {t >= toque - 0.05 && t < toque + 0.5 ? (
            <span style={{position: 'absolute', left: 639 - 70, top: 861 - 70, width: 140, height: 140, borderRadius: 70, background: 'rgba(255,255,255,0.3)', border: '4px solid rgba(255,255,255,0.8)', opacity: 1 - rampa(t, toque + 0.2, toque + 0.5)}} />
          ) : null}
        </PantallaSegura>
      </div>
      {t >= T.para - 0.05 ? (
        <AbsoluteFill style={{opacity: camara, background: '#000000'}}>
          {/* su foto del 15/10: las dos placas con QR en la mano, con el galpón de American Cotton atrás */}
          <Img src={staticFile('crudos/42n-galpon.jpg')} style={{...foto, transformOrigin: '58% 72%', transform: `scale(${1.04 + 0.12 * rampa(t, T.para, T.asi)})`}} />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

// El sello de gratis, encima del panel.
const Sello: React.FC<{t: number}> = ({t}) => {
  const sello = resorte(t, T.gratis, 9, 260);
  const sale = rampa(t, T.y3 - 0.1, T.y3 + 0.2);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 860, display: 'flex', justifyContent: 'center', opacity: Math.min(1, sello * 3) * (1 - sale)}}>
      <div style={{padding: '14px 52px 20px', border: `12px solid ${COLOR.verde}`, borderRadius: 34, background: 'rgba(8,9,12,0.92)', boxShadow: '0 30px 70px rgba(0,0,0,0.65)', fontFamily: FUENTE, fontWeight: 800, fontSize: 176, lineHeight: 1, letterSpacing: '0.02em', color: COLOR.verde, transform: `rotate(-9deg) scale(${(2.1 - 1.1 * Math.min(1, sello)) * 0.88})`}}>GRATIS</div>
    </div>
  );
};

// Encima de lo filmado: los carteles de cada toma.
const SobreTomas: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill>
    {/* El QR berreta, pegado con cinta sobre el exhibidor viejo. */}
    {t >= T.asi && t < T.software ? (
      <AbsoluteFill>
        {t >= T.sticker - 0.05 ? (
          <div style={{position: 'absolute', left: 380, top: 980, transform: `rotate(13deg) scale(${1.9 - 0.9 * Math.min(1, resorte(t, T.sticker - 0.05, 9, 280))})`, transformOrigin: '50% 50%'}}>
            <div style={{padding: 12, background: '#F4F1E8', borderRadius: 6, boxShadow: '0 14px 30px rgba(0,0,0,0.5)'}}>
              <QrDibujado tam={190} fondo="#F4F1E8" />
            </div>
            <div style={{position: 'absolute', left: -30, top: -18, width: 120, height: 40, background: 'rgba(235,225,190,0.82)', transform: 'rotate(-28deg)'}} />
            <div style={{position: 'absolute', right: -34, bottom: -12, width: 120, height: 40, background: 'rgba(235,225,190,0.82)', transform: 'rotate(-24deg)'}} />
          </div>
        ) : null}
      </AbsoluteFill>
    ) : null}
  </AbsoluteFill>
);

const video: React.CSSProperties = {width: '100%', height: '100%'};
const foto: React.CSSProperties = {width: '100%', height: '100%', objectFit: 'cover'};

export const V42: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const dibujo =
    t < T.yo ? <PantallaSegura><ChatGrabado t={t} /></PantallaSegura> :
    t >= PANEO_FIN && t < T.losMios ? <PantallaSegura><ChatGrabado t={t} /></PantallaSegura> :
    t >= T.mi && t < CHAT_FIN ? <PantallaSegura><ChatGrabado t={t} /></PantallaSegura> :
    t >= CHAT_FIN && t < T.asi ? <Celu t={t} /> : // la pantalla va achicada adentro; la foto del galpón, entera
    t >= T.software ? <PantallaSegura><PanelRevendedor t={t} guion={PANEL} desde={T.software} /></PantallaSegura> :
    null;
  return (
    <AbsoluteFill style={{backgroundColor: COLOR.negro}}>
      <Camara tomas={TOMAS}>
        {CLIPS.map(([archivo, desde, hasta, corte, velocidad], k) => (
          <Sequence key={k} from={cuadro(desde)} durationInFrames={cuadro(hasta) - cuadro(desde)}>
            <OffthreadVideo src={staticFile(`crudos/${archivo}.mp4`)} startFrom={cuadro(corte)} playbackRate={velocidad ?? 1} muted style={video} />
          </Sequence>
        ))}
        {FOTOS.map(([archivo, desde, hasta], k) => (
          <Sequence key={`f${k}`} from={cuadro(desde)} durationInFrames={cuadro(hasta) - cuadro(desde)}>
            <Img src={staticFile(`crudos/${archivo}`)} style={foto} />
          </Sequence>
        ))}
      </Camara>
      {dibujo}
      {dibujo ? null : <SobreTomas t={t} />}
      {t >= T.gratis && t < T.y3 + 0.2 ? <Sello t={t} /> : null}
      <Destellos
        destellos={[
          {en: T.orto, color: 'rojo'},
          {en: T.gratis, color: 'verde'},
        ]}
      />
      <Subtitulos
        palabras={PALABRAS}
        doradas={['condición', 'chip', 'QR', 'razón', 'apagado', 'orto', 'software', 'gratis', 'escaneados', 'activados', 'reseñas', 'ningún', 'números']}
        alturas={[
          // Con una pantalla (PantallaSegura), los subtítulos van debajo de ella.
          {desde: 0, hasta: T.yo, y: SUBS_PANTALLA},
          {desde: T.yo, hasta: PANEO_FIN, y: 1380},
          {desde: PANEO_FIN, hasta: T.losMios, y: SUBS_PANTALLA},
          {desde: T.losMios, hasta: T.mi, y: 1380},
          {desde: T.mi, hasta: T.para, y: SUBS_PANTALLA},
          {desde: T.para, hasta: T.software, y: 1380},
          {desde: T.software, hasta: DURACION_42 + 1, y: SUBS_PANTALLA},
        ]}
      />
      {CON_VOZ ? <Audio src={staticFile('crudos/42-voz.wav')} /> : null}
      <Sonidos sonidos={SONIDOS} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};
