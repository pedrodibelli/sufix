// #43 · "Cómo funciona el software" (14/10/2026). Parte 2 de la historia del QR: cómo un revendedor activa un cartel
// de Coloz. Con la voz de Pedro (sus mejores tomas, sin silencios: material/43/voz-limpia.wav) y su texto.
// Todo pantalla de celu y casi sin carteles (lo que le gustó del #42): la página oscura del cartel sin activar, el
// login, el formulario "Activarlo" del panel (copiados de qr/src/app), el panel con los números y WhatsApp (los del
// #42, con "DATOS DE EJEMPLO"), y el cambio de link con su aviso.
// Las tomas son las del 15/10/2026 (Pedro, 16/10: "hay que cambiarle las tomas viejas"): su pila y la placa con QR
// (IMG_4219), el unboxing (IMG_4218), su captura de la cámara reconociendo el QR (IMG_4318), el escaneo, el toque y la
// reseña en American Cotton (IMG_6695 y 6694; Javier dio el OK), la placa en su mostrador (IMG_4278), el escritorio
// lleno de placas (IMG_4251) y el paquete envuelto (IMG_4216).
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import subs from '../../../public/subs/43.json';
import {Camara} from '../../coloz/Camara';
import {FPS, TituloGancho, frena, mezcla, pulso, rampa, resorte} from '../../coloz/escena';
import {GuiaTikTok} from '../../coloz/GuiaTikTok';
import {PantallaSegura, SUBS_PANTALLA} from '../../coloz/PantallaSegura';
import {lector} from '../../coloz/guion';
import {COLOR, FUENTE, cargarFuente} from '../../coloz/marca';
import {AIRE, ALTO, ANCHO, BarraAbajo, BarraEstado, BotonesCartel, C, Encabezado, Logo, PanelRevendedor, S, SANS, SERIF, Toque, TresTarjetas, boton, campo, display, etiqueta, type GuionPanel} from '../../coloz/PanelRevendedor';
import {Sonidos} from '../../coloz/Sonidos';
import {Subtitulos, type Palabra} from '../../coloz/Subtitulos';
import {Textos} from '../../coloz/Textos';
import type {Sonido, Texto, Toma} from '../../coloz/tipos';

cargarFuente();

const PALABRAS = subs as Palabra[];
const {dice, termina, estimado, fin: FIN_VOZ} = lector(PALABRAS, '43');
const CON_VOZ = !estimado;

const T = {
  activas: dice('activás'),
  cartel: dice('cartel'),
  tardas: dice('tardás'),
  llega: dice('te') - 0.05, // "Te llega esto": las piezas
  // "Te llega esto, escaneás el QR con tu cámara": todo el paquete (Pedro, 18/10: con 0,7 s no se llegaba a ver; la foto
  // de la cámara sobraba, la voz ya lo explica). Hasta "el", se abre el papel; después, la pila quieta, sin la mano.
  pila: dice('el') - 0.05,
  tocas: dice('tocás') - 0.1, // la página del cartel
  revendedor: dice('revendedor'),
  y1: dice('y', 1) - 0.05, // "y entrás con el usuario": el login
  mandar: termina('mandar'),
  abre: dice('abre') - 0.2, // "Y se te abre esto": el formulario
  pegas: dice('pegás'),
  nombre: dice('nombre'),
  whatsapp: dice('whatsapp'),
  activar: dice('activar'),
  listo: dice('listo') - 0.15, // el QR y el chip 🔁
  qr2: dice('QR', 2),
  chip: dice('chip'),
  google: dice('google'),
  sin: dice('sin') - 0.05, // sin NFC Tools
  tools: dice('tools'),
  programar: dice('programar'),
  desde: dice('desde') - 0.1, // el panel
  usaron: dice('usaron'),
  si1: dice('si', 1),
  qr3: dice('QR', 3),
  cuantas2: dice('cuántas', 2),
  futuro: dice('futuro') - 0.7, // "¿Y si el negocio en un futuro…?": el link
  noPasa: dice('no', 1),
  cambias: dice('cambiás'),
  segundos: dice('segundos'),
  sinIr: dice('sin', 3) - 0.05, // "Sin tener que ir": el cartel en la barra
  // "Simplemente te metés al panel y actualizás el link" se sacó el 19/10/2026 (v16, Pedro: repetía el cambio de link
  // que se acababa de ver). De "nada de nuevo." se pasa directo a "Además" (out/sacar-simplemente43.py).
  ademas: dice('además') - 0.05, // el mensaje y WhatsApp
  mandas: dice('mandás'),
  numeros: dice('números'),
  funciona: dice('funciona'),
  eso: dice('eso') - 0.08, // la mesa
  queres: dice('querés') - 0.05, // el cierre
  envio: dice('envío'),
  fin: termina('país'),
};
export const DURACION_43 = Math.round(Math.max(T.fin + 1.6, FIN_VOZ + 1) * FPS) / FPS;
const cuadro = (s: number) => Math.round(s * FPS);

// ---------------------------------------------------------------------------------------------------------------
// Lo filmado (o la foto): [archivo, desde, hasta, desde dónde se toma el archivo].
const CLIPS: [string, number, number, number][] = [
  ['43n-pila', 0, T.llega, 0.8], // la pila y la placa con QR, de una sola toma
  ['43n-llega', T.llega, T.pila, 0.55], // se abre el papel y aparece la pila
  ['43n-llega', T.pila, T.tocas, 4.0], // la pila ya abierta, sin la mano encima
  ['42n-resena', T.listo + 0.5, T.chip - 0.35, 0.1], // la cámara escanea el QR en American Cotton
  ['42n-toque', T.chip - 0.35, T.chip + 0.75, 0.6], // el iPhone toca la placa
  ['42n-resena', T.chip + 0.75, T.sin, 4.5], // la reseña abierta
  ['43n-escritorio', T.eso, T.queres, 2.0],
  ['43n-paquete', T.queres, 999, 0.0], // "envío gratis a todo el país"
];
const FOTOS: [string, number, number][] = [
  ['43n-mostrador.jpg', T.sinIr, T.ademas], // la placa en el mostrador de American Cotton
];
const TOMAS: Toma[] = [
  {desde: 0, hasta: T.llega, zoom: [1.14, 1.04], foco: [50, 62], efecto: 'entrada'},
  // La pila grande y arriba de los subtítulos (con el foco abajo de todo, el zoom la sube): quieta, para que se lea.
  {desde: T.llega, hasta: T.pila, zoom: [1.22, 1.3], foco: [45, 100], efecto: 'suave'},
  {desde: T.pila, hasta: T.tocas, zoom: [1.38, 1.46], foco: [47, 100], efecto: 'suave'},
  {desde: T.listo + 0.5, hasta: T.chip - 0.35, zoom: [1.06, 1.14], foco: [50, 50], efecto: 'latigazo'},
  {desde: T.chip - 0.35, hasta: T.chip + 0.75, zoom: [1.05, 1.18], foco: [50, 58], efecto: 'latigazo'},
  {desde: T.chip + 0.75, hasta: T.sin, zoom: [1.22, 1.3], foco: [100, 64], efecto: 'entrada'}, // el celu lo más lejos posible de los botones de TikTok
  {desde: T.sinIr, hasta: T.ademas, zoom: [1.05, 1.22], foco: [50, 66], efecto: 'suave'},
  {desde: T.eso, hasta: T.queres, zoom: [1.12, 1.04], foco: [50, 62], efecto: 'entrada'},
  {desde: T.queres, hasta: 999, zoom: [1.1, 1], foco: [50, 65], efecto: 'latigazo', lado: 'izq'},
];

// El panel del #42, para los números y WhatsApp (datos de ejemplo).
const PANEL: GuionPanel = {
  escribe: T.y1,
  entrar: T.abre - 0.12,
  inicio: T.desde + 0.05,
  bajarInicio: [[T.desde + 1.1, 520]],
  cliente: T.usaron - 0.85,
  bajarFicha: [
    [T.si1 - 0.3, 170],
    [T.cuantas2 - 0.15, 400],
    [T.ademas + 0.05, 610],
  ],
  resaltar: [
    {en: dice('chip', 2) - 0.1, hasta: T.qr3 - 0.1, que: 'nfc'},
    {en: T.qr3 - 0.05, hasta: T.cuantas2 - 0.1, que: 'qr'},
    {en: T.cuantas2 + 0.2, hasta: T.futuro, que: 'resenas'},
    {en: T.ademas + 0.6, hasta: T.mandas + 0.3, que: 'mensaje'},
  ],
  whatsapp: T.mandas + 0.3,
  respuesta: T.funciona - 0.4,
  camara: [
    {en: T.y1, zoom: 1.08, x: 50, y: 55},
    {en: T.mandar, zoom: 1, x: 50, y: 50},
    {en: T.desde + 0.1, zoom: 1.08, x: 50, y: 18},
    {en: T.desde + 1, zoom: 1, x: 50, y: 50},
    // Sin zoom en el chip, el QR y las reseñas (Pedro, 18/10): adentro de PantallaSegura agrandaba la letra y la
    // cortaba en los bordes. Los marca el resaltado dorado.
    {en: dice('chip', 2) - 0.2, zoom: 1, x: 50, y: 50},
    {en: T.futuro, zoom: 1, x: 50, y: 50},
    {en: T.ademas + 0.3, zoom: 1, x: 50, y: 50},
  ],
};

// ---------------------------------------------------------------------------------------------------------------
// Pantallas nuevas (las del cartel sin activar, copiadas de qr/src/app/p/[code] y de /panel/carteles/[code]).

// El formato de las guías (Place ID Finder): el que usa Pedro. Place ID inventado (datos de ejemplo).
const LINK1 = 'https://search.google.com/local/writereview?placeid=ChIJx7Qk2bC2vJURa9Tm4f1QxEo';
const LINK2 = 'https://search.google.com/local/writereview?placeid=ChIJb3N4uLm9w3pAQp0Zk8sV2Ro';
// Desde el 15/10/2026 en el panel se pega solo el Place ID y el link se arma solo (qr/CLAUDE.md). Sin botón "Pegar":
// se pega manteniendo apretado el campo (el globito "Pegar" del celular).
const PID1 = 'ChIJx7Qk2bC2vJURa9Tm4f1QxEo';
const PID2 = 'ChIJb3N4uLm9w3pAQp0Zk8sV2Ro';
const CODIGO = 'K7Q-29A';

// La pantalla del celu a pantalla completa, con su fondo y un zoom opcional.
// `achica` (Pedro, 14/10/2026): la pantalla entera un poco más chica y más arriba, con margen del mismo color, para que
// los textos no lleguen al borde ni queden debajo de los botones y la descripción de TikTok.
const Celu: React.FC<{fondo: string; zoom?: [number, number, number]; achica?: number; children: React.ReactNode}> = ({fondo, zoom = [1, 50, 50], achica = 1, children}) => (
  <AbsoluteFill style={{background: fondo}}>
    <div style={{position: 'absolute', left: (1080 * (1 - achica)) / 2, top: achica < 1 ? 40 : 0, width: 1080, height: 1920, transform: `scale(${achica})`, transformOrigin: '0 0', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${zoom[0]})`, transformOrigin: `${zoom[1]}% ${zoom[2]}%`}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: ANCHO, height: ALTO, transform: `scale(${S})`, transformOrigin: '0 0', background: fondo, fontFamily: SANS, fontWeight: 440, letterSpacing: '0.006em', color: C.ink, overflow: 'hidden'}}>{children}</div>
      </AbsoluteFill>
    </div>
  </AbsoluteFill>
);
const zoomDe = (t: number, marcas: [number, number, number, number][]): [number, number, number] => {
  let z = 1;
  let x = 50;
  let y = 50;
  for (const [en, zz, xx, yy] of marcas) {
    const p = rampa(t, en, en + 0.5, frena);
    z = mezcla(z, zz, p);
    x = mezcla(x, xx, p);
    y = mezcla(y, yy, p);
  }
  return [z, x, y];
};

// Un QR dibujado: bloques al azar con las tres esquinas. No lleva a ningún lado.
const BLOQUES = Array.from({length: 21 * 21}, (_, k) => {
  const x = k % 21;
  const y = Math.floor(k / 21);
  const enEsquina = (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
  return !enEsquina && (Math.sin(k * 12.9898 + 78.233) * 43758.5453) % 1 > 0.05 ? [x, y] : null;
}).filter(Boolean) as [number, number][];
const QrDibujado: React.FC<{tam: number; fondo?: string}> = ({tam, fondo = '#FFFFFF'}) => {
  const c = tam / 25;
  const esquina = (x: number, y: number) => (
    <>
      <rect x={(x + 2) * c} y={(y + 2) * c} width={7 * c} height={7 * c} fill="#111111" />
      <rect x={(x + 3) * c} y={(y + 3) * c} width={5 * c} height={5 * c} fill={fondo} />
      <rect x={(x + 4) * c} y={(y + 4) * c} width={3 * c} height={3 * c} fill="#111111" />
    </>
  );
  return (
    <svg width={tam} height={tam} viewBox={`0 0 ${tam} ${tam}`}>
      <rect width={tam} height={tam} fill={fondo} />
      {BLOQUES.map(([x, y], k) => (
        <rect key={k} x={(x + 2) * c} y={(y + 2) * c} width={c} height={c} fill="#111111" />
      ))}
      {esquina(0, 0)}
      {esquina(14, 0)}
      {esquina(0, 14)}
    </svg>
  );
};

// 🔁 La cámara del celu encuentra el QR (hasta que llegue la grabación de Pedro). `abrir`: toca el aviso amarillo.
export const CamaraQR: React.FC<{t: number; desde: number; aviso: string; abrir?: number}> = ({t, desde, aviso, abrir}) => {
  const vaiven = Math.sin(t * 2.3) * 6;
  const encuentra = desde + 0.45;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #5E5A55 0%, #3A3835 45%, #1C1B1A 100%)', fontFamily: "'Segoe UI', 'Inter Tight', sans-serif"}}>
      <div style={{position: 'absolute', left: 290, top: 560 + vaiven, width: 500, height: 600, borderRadius: 28, background: '#F4F1E8', boxShadow: '0 30px 60px rgba(0,0,0,0.6)', transform: `rotate(${-3 + vaiven * 0.2}deg) scale(${1 + 0.06 * rampa(t, desde, desde + 1.5)})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 26, filter: 'blur(0.6px)'}}>
        <QrDibujado tam={330} fondo="#F4F1E8" />
        <div style={{fontFamily: FUENTE, fontWeight: 700, fontSize: 40, color: '#1C1C1C'}}>Escaneá y calificanos</div>
      </div>
      {t >= encuentra - 0.2 ? (
        <div style={{position: 'absolute', left: 355, top: 600 + vaiven, width: 370, height: 370, opacity: rampa(t, encuentra - 0.2, encuentra)}}>
          {[
            [0, 0],
            [1, 0],
            [0, 1],
            [1, 1],
          ].map(([x, y]) => (
            <div key={`${x}${y}`} style={{position: 'absolute', left: x ? undefined : 0, right: x ? 0 : undefined, top: y ? undefined : 0, bottom: y ? 0 : undefined, width: 70, height: 70, borderColor: '#FFD60A', borderStyle: 'solid', borderWidth: `${y ? 0 : 9}px ${x ? 9 : 0}px ${y ? 9 : 0}px ${x ? 0 : 9}px`, borderRadius: 18}} />
          ))}
        </div>
      ) : null}
      {t >= encuentra ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1210, display: 'flex', justifyContent: 'center', opacity: Math.min(1, resorte(t, encuentra, 12, 220) * 2), transform: `scale(${0.8 + 0.2 * resorte(t, encuentra, 12, 220)})`}}>
          <div style={{position: 'relative', padding: '22px 44px', borderRadius: 60, background: '#FFD60A', color: '#1C1C1C', fontSize: 42, fontWeight: 600}}>
            {aviso}
            {abrir !== undefined && t >= abrir - 0.05 && t < abrir + 0.45 ? (
              <span style={{position: 'absolute', left: '50%', top: '50%', width: 120, height: 120, marginLeft: -60, marginTop: -60, borderRadius: 60, background: 'rgba(60,60,60,0.35)', border: '4px solid rgba(255,255,255,0.8)', opacity: 1 - rampa(t, abrir + 0.2, abrir + 0.45)}} />
            ) : null}
          </div>
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 260, display: 'flex', justifyContent: 'center'}}>
        <div style={{width: 150, height: 150, borderRadius: 75, border: '8px solid #FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{width: 118, height: 118, borderRadius: 59, background: '#FFFFFF'}} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// La página del cartel sin activar (q.coloznfc.com/p/código), la que ve el que escanea uno nuevo.
export const PaginaCartel: React.FC<{t: number}> = ({t}) => (
  <Celu fondo="#0E0E0C" achica={0.88} zoom={zoomDe(t, [[T.tocas + 0.2, 1.12, 50, 62]])}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 460, background: 'radial-gradient(90% 70% at 50% 0%, rgba(221,168,80,0.15), transparent 70%)'}} />
    <BarraEstado oscura />
    <div style={{position: 'absolute', left: 0, right: 0, top: 60, padding: '0 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
      <span style={{display: 'inline-flex', alignItems: 'center', gap: 6}}>
        <Img src={staticFile('crudos/logo-dorado.png')} style={{height: 30, width: 'auto'}} />
        <span style={{fontSize: 15.6, fontWeight: 600, letterSpacing: '0.22em', color: C.gold}}>NFC</span>
      </span>
      <span style={{borderRadius: 999, border: '1px solid rgba(255,255,255,0.15)', padding: '4px 12px', fontFamily: "'IBM Plex Mono', ui-monospace, monospace", fontSize: 12, letterSpacing: '0.08em', color: 'rgba(255,255,255,0.55)'}}>{CODIGO}</span>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 120, bottom: 70, padding: '0 24px', display: 'flex', flexDirection: 'column', justifyContent: 'center', color: '#FFFFFF'}}>
      <span style={{marginBottom: 20, alignSelf: 'flex-start', display: 'inline-flex', alignItems: 'center', gap: 8, borderRadius: 999, border: '1px solid rgba(221,168,80,0.4)', background: 'rgba(221,168,80,0.1)', color: C.gold, padding: '4px 12px', fontSize: 12, fontWeight: 600}}>
        <span style={{width: 6, height: 6, borderRadius: 3, background: C.gold}} />
        Sin activar
      </span>
      <h1 style={{...display, margin: 0, fontSize: 29}}>
        Este cartel todavía <span style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 400, letterSpacing: '-0.01em', fontSize: '1.08em', color: C.gold}}>no está activado</span>
      </h1>
      <p style={{margin: '16px 0 0', fontSize: 16, lineHeight: 1.6, color: 'rgba(255,255,255,0.7)'}}>Si sos revendedor, entrá con tu mail y tu contraseña y cargale el link del negocio. Queda funcionando al instante.</p>
      <div style={{...boton(C.gold, C.ink), height: 48, width: '100%', marginTop: 32}}>
        Soy revendedor: entrar
        <Toque t={t} en={T.revendedor} />
      </div>
      <div style={{...boton('rgba(255,255,255,0.03)', '#FFFFFF', 'rgba(255,255,255,0.2)'), height: 48, width: '100%', marginTop: 12}}>Tengo la clave: activar</div>
      <p style={{margin: '20px 0 0', alignSelf: 'center', fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,0.5)'}}>¿Necesitás ayuda? Escribinos</p>
      <p style={{margin: '24px 0 0', fontSize: 13, lineHeight: 1.6, color: 'rgba(255,255,255,0.45)'}}>¿Viniste a dejar una reseña? Avisale al local: en cuanto lo activen, vas a poder hacerlo desde acá.</p>
    </div>
    <div style={{position: 'absolute', left: 24, right: 24, bottom: 22, borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 16, fontSize: 12, color: 'rgba(255,255,255,0.4)'}}>Carteles NFC y QR para reseñas de Google</div>
  </Celu>
);

// Lo que se escribe de a una letra.
const escrito = (t: number, texto: string, desde: number, dura: number) => texto.slice(0, Math.round(texto.length * rampa(t, desde, desde + dura, (x) => x)));
const Cursor: React.FC<{t: number}> = ({t}) => (Math.floor(t * 2.5) % 2 === 0 ? <span style={{display: 'inline-block', width: 1.5, height: 20, background: C.ink, marginLeft: 1}} /> : null);
const Aviso: React.FC<{t: number; en: number; texto: string}> = ({t, en, texto}) =>
  t >= en && t < en + 1.8 ? (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 92, display: 'flex', justifyContent: 'center', opacity: Math.min(1, resorte(t, en, 12, 220) * 2) * (1 - rampa(t, en + 1.5, en + 1.8)), transform: `translateY(${(1 - resorte(t, en, 12, 220)) * 20}px)`}}>
      <div style={{borderRadius: 10, padding: '12px 16px', background: C.ink, color: '#FFFFFF', fontSize: 14, fontWeight: 500, boxShadow: '0 10px 30px rgba(0,0,0,0.25)'}}>{texto}</div>
    </div>
  ) : null;
const Pill: React.FC<{activo: boolean}> = ({activo}) => (
  <span style={{display: 'inline-flex', alignItems: 'center', gap: 6, borderRadius: 999, padding: '2px 10px', fontSize: 12, fontWeight: 600, background: activo ? C.liveSoft : '#F7EBD2', color: activo ? C.live : C.idle}}>
    <span style={{width: 6, height: 6, borderRadius: 3, background: activo ? C.live : 'transparent', border: activo ? 'none' : `1px solid ${C.idle}`}} />
    {activo ? 'Activo' : 'Sin activar'}
  </span>
);

// La ficha del cartel en el panel (23/10/2026, como qr/src/app/panel/carteles/[code] con el buscador de negocios).
// Sin activar: "Activarlo", se escribe el nombre del negocio, se elige de la lista (con la dirección), el cliente se
// completa solo, se escribe el WhatsApp y se activa. Activado: arriba WhatsApp y Editar cartel, y las tres tarjetas.
// Con `cambio`: Editar cartel abre el formulario ahí mismo → Cambiar → el aviso → Sí → se busca el negocio nuevo →
// Guardar cambios (y el formulario se cierra).
type Activa = {buscar?: number; pegar: number; cliente: number; telefono: number; activar: number};
type Cambio = {editar?: number; cambiar: number; si: number; buscar?: number; pegar: number; guardar: number};

const RESULTADOS: [string, string][] = [
  ['Café La Esquina', 'Av. Maipú 1234, Olivos, Provincia de Buenos Aires'],
  ['Café La Esquina', 'Av. Santa Fe 3021, CABA'],
  ['La Esquina Café Bar', 'Mitre 455, San Isidro, Provincia de Buenos Aires'],
];
const RESULTADOS2: [string, string][] = [
  ['La Esquina Café Bar', 'Mitre 455, San Isidro, Provincia de Buenos Aires'],
  ['La Esquina Bar', 'Belgrano 980, Tigre, Provincia de Buenos Aires'],
];

// Las pestañas de arriba del campo (26/10/2026, como en el panel): Google, Instagram o WhatsApp. Acá siempre Google.
const ICONO_PESTANA: Record<string, React.ReactNode> = {
  Google: <path d="M12 3.2l2.6 5.5 6 .7-4.4 4.1 1.1 6L12 16.6l-5.3 2.9 1.1-6-4.4-4.1 6-.7z" />,
  Instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
    </>
  ),
  WhatsApp: <path d="M4 20l1.3-3.9A8.2 8.2 0 1 1 8.2 19z" />,
};
const Pestanas: React.FC = () => (
  <div style={{marginBottom: 8, display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 4, borderRadius: 10, border: `1px solid ${C.rule}`, background: C.paper, padding: 4}}>
    {['Google', 'Instagram', 'WhatsApp'].map((p, k) => (
      <span key={p} style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, height: 34, borderRadius: 8, fontSize: 14, fontWeight: 600, background: k === 0 ? C.ink : 'transparent', color: k === 0 ? '#FFFFFF' : C.graphite}}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">{ICONO_PESTANA[p]}</svg>
        {p}
      </span>
    ))}
  </div>
);

// El buscador de negocios (NegocioPicker): se escribe, aparece la lista, se toca uno y queda elegido.
const Buscador: React.FC<{t: number; buscar: number; elegir: number; texto: string; lista: [string, string][]}> = ({t, buscar, elegir, texto, lista}) => {
  const escrito_ = escrito(t, texto, buscar, 0.6);
  const escribiendo = t >= buscar - 0.1 && t < buscar + 0.6;
  const elegido = t >= elegir + 0.1;
  const conLista = t >= buscar + 0.6 && !elegido;
  if (elegido)
    return (
      <div>
        <Pestanas />
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, borderRadius: 10, border: `1px solid ${C.gold}`, background: '#FCF5E6', padding: '10px 12px', opacity: Math.min(1, resorte(t, elegir + 0.1, 14, 240) * 2)}}>
          <span style={{minWidth: 0}}>
            <span style={{display: 'block', fontSize: 15, fontWeight: 600}}>{lista[0][0]}</span>
            <span style={{display: 'block', fontSize: 13, color: C.graphite, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{lista[0][1]}</span>
          </span>
          <span style={{flexShrink: 0, fontSize: 13, fontWeight: 600, textDecoration: 'underline'}}>Cambiar</span>
        </div>
      </div>
    );
  return (
    <div>
      <Pestanas />
      <div style={{...campo, borderColor: escribiendo || conLista ? C.ink : C.rule, color: escrito_ ? C.ink : 'rgba(107,105,98,0.7)'}}>
        {escrito_ || 'Escribí el nombre del negocio'}
        {escribiendo ? <Cursor t={t} /> : null}
      </div>
      {conLista ? (
        <div style={{marginTop: 8, borderRadius: 10, border: `1px solid ${C.rule}`, background: C.sheet, padding: 4, opacity: Math.min(1, resorte(t, buscar + 0.6, 14, 240) * 2)}}>
          {lista.map(([nombre, dir], k) => {
            const marcado = k === 0 && t >= elegir - 0.35;
            return (
              <div key={dir} style={{position: 'relative', borderRadius: 10, padding: '10px 12px', background: marcado ? '#FCF5E6' : 'transparent', boxShadow: marcado ? `inset 0 0 0 1.5px ${C.gold}` : 'none'}}>
                <span style={{display: 'block', fontSize: 15, fontWeight: 600, lineHeight: 1.3}}>{nombre}</span>
                <span style={{display: 'block', fontSize: 13, lineHeight: 1.3, color: C.graphite}}>{dir}</span>
                {k === 0 ? <Toque t={t} en={elegir} /> : null}
              </div>
            );
          })}
        </div>
      ) : null}
      <p style={{margin: '6px 0 0', fontSize: 13, lineHeight: 1.35, color: C.graphite}}>
        {conLista ? '' : 'Elegilo de la lista y el link de reseñas se arma solo, para el QR y el chip a la vez.'}
      </p>
      <p style={{margin: '4px 0 0', fontSize: 13, fontWeight: 600, textDecoration: 'underline', textDecorationColor: C.rule}}>Pegar un link o un Place ID</p>
    </div>
  );
};

export const FichaCartel: React.FC<{t: number; activa: Activa; cambio?: Cambio; zoom: [number, number, number, number][]; marcar?: number}> = ({t, activa, cambio, zoom, marcar}) => {
  const activo = t >= activa.activar + 0.35;
  const guardando = t >= activa.activar && !activo;
  const buscar = activa.buscar ?? activa.pegar - 1;
  const cliente = t >= activa.pegar + 0.1 ? 'Café La Esquina' : ''; // se completa solo al elegir el negocio
  const telefono = escrito(t, '11 5555 1234', activa.telefono, 0.45);
  const editarEn = cambio?.editar ?? -99;
  const guardandoCambio = !!cambio && t >= cambio.guardar && t < cambio.guardar + 0.35;
  const panel = !!cambio && t >= editarEn + 0.1 && t < cambio.guardar + 0.35; // el formulario de Editar cartel, abierto
  const dialogo = !!cambio && t >= cambio.cambiar + 0.1 && t < cambio.si + 0.1;
  const buscandoNuevo = !!cambio && t >= cambio.si + 0.1;
  const negocio = cambio && t >= cambio.guardar + 0.35 ? RESULTADOS2[0] : RESULTADOS[0];

  const marco = (hijo: React.ReactNode) => (
    <div style={{position: 'relative'}}>
      {hijo}
      {marcar !== undefined && t >= marcar ? (
        <span style={{position: 'absolute', inset: -6, borderRadius: 14, border: `3px solid ${C.gold}`, boxShadow: `0 0 0 ${4 + 4 * pulso(t, marcar, 0.8)}px rgba(221,168,80,0.25)`, opacity: Math.min(1, resorte(t, marcar, 12, 220) * 1.5)}} />
      ) : null}
    </div>
  );

  const campos = (
    <>
      <div style={{marginTop: 16}}>
        <span style={etiqueta}>Cliente</span>
        <div style={{...campo, color: cliente || activo ? C.ink : 'rgba(107,105,98,0.7)'}}>{activo ? negocio[0] : cliente || 'Nombre del local'}</div>
      </div>
      <div style={{marginTop: 16}}>
        <span style={etiqueta}>WhatsApp del cliente</span>
        <div style={{...campo, borderColor: !activo && t >= activa.telefono - 0.05 && t < activa.activar ? C.ink : C.rule, color: telefono || activo ? C.ink : 'rgba(107,105,98,0.7)'}}>
          {activo ? '11 5555 1234' : telefono || '11 5555 1234'}
          {!activo && t >= activa.telefono - 0.05 && t < activa.activar ? <Cursor t={t} /> : null}
        </div>
      </div>
    </>
  );

  return (
    <Celu fondo={C.paper} achica={0.88} zoom={zoomDe(t, zoom)}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 100, bottom: 78, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, padding: `20px ${AIRE}px`}}>
          <p style={{margin: 0, fontSize: 14, fontWeight: 600, color: C.graphite}}>← Mis carteles</p>
          <div style={{marginTop: 16, display: 'flex', alignItems: 'center', gap: 12}}>
            <h1 style={{...display, margin: 0, fontSize: 28}}>{activo ? negocio[0] : 'Cartel sin cliente'}</h1>
            <Pill activo={activo} />
          </div>
          <p style={{margin: '4px 0 0', fontSize: 15, color: C.graphite}}>
            <span style={{fontFamily: "'IBM Plex Mono', ui-monospace, monospace"}}>{CODIGO}</span> · Placa{activo ? ' · activado hoy' : ''}
          </p>

          {!activo ? (
            <div style={{marginTop: 28}}>
              <h2 style={{margin: 0, fontSize: 17, fontWeight: 600}}>Activarlo</h2>
              <p style={{margin: '4px 0 0', fontSize: 14, lineHeight: 1.4, color: C.graphite}}>Cargale el link del negocio y queda funcionando al instante, para el QR y para el chip a la vez.</p>
              <div style={{marginTop: 16}}>
                <span style={etiqueta}>Link al que lleva el cartel</span>
                {marco(<Buscador t={t} buscar={buscar} elegir={activa.pegar} texto="Café La Esquina" lista={RESULTADOS} />)}
              </div>
              {campos}
              <div style={{marginTop: 16, display: 'flex', gap: 12}}>
                <span style={{...boton(C.ink, '#FFFFFF'), opacity: guardando ? 0.6 : 1}}>
                  {guardando ? 'Guardando…' : 'Activar cartel'}
                  <Toque t={t} en={activa.activar} />
                </span>
              </div>
            </div>
          ) : (
            <>
              <BotonesCartel t={t} editando={panel} tocaEditar={cambio?.editar} />
              {panel ? (
                <div style={{marginTop: 24, borderRadius: 16, border: `1px solid ${C.rule}`, background: C.sheet, padding: 20}}>
                  <h2 style={{margin: 0, fontSize: 17, fontWeight: 600}}>Editar cartel</h2>
                  <div style={{marginTop: 16}}>
                    <span style={etiqueta}>Link al que lleva el cartel</span>
                    {buscandoNuevo && cambio ? (
                      marco(<Buscador t={t} buscar={cambio.buscar ?? cambio.pegar - 1} elegir={cambio.pegar} texto="La Esquina Café Bar" lista={RESULTADOS2} />)
                    ) : (
                      <>
                        {marco(
                          <div style={{display: 'flex', gap: 8}}>
                            <div style={{...campo, flex: 1, minWidth: 0, background: C.paper, color: C.graphite, whiteSpace: 'nowrap', overflow: 'hidden', fontSize: 15}}>{LINK1}</div>
                            <span style={{...boton(C.sheet, C.ink, C.rule), padding: '0 12px'}}>
                              Cambiar
                              {cambio ? <Toque t={t} en={cambio.cambiar} /> : null}
                            </span>
                          </div>,
                        )}
                        {dialogo ? (
                          <div style={{marginTop: 12, borderRadius: 10, border: '1px solid rgba(138,90,0,0.3)', background: '#F7EBD2', padding: 16, opacity: Math.min(1, resorte(t, cambio!.cambiar + 0.1, 12, 220) * 2)}}>
                            <p style={{margin: 0, fontSize: 15, fontWeight: 600}}>¿Seguro que querés cambiar el link?</p>
                            <p style={{margin: '4px 0 0', fontSize: 14, lineHeight: 1.35, color: 'rgba(14,14,12,0.8)'}}>
                              Este cartel ya está funcionando para Café La Esquina. Si le cambiás el link, el QR y el chip dejan de llevar a ese negocio en el momento.
                            </p>
                            <div style={{marginTop: 12, display: 'flex', gap: 8}}>
                              <span style={{...boton(C.sheet, C.ink, C.rule), height: 40}}>Dejarlo como está</span>
                              <span style={{...boton(C.ink, '#FFFFFF'), height: 40}}>
                                Sí, cambiar el link
                                <Toque t={t} en={cambio!.si} />
                              </span>
                            </div>
                          </div>
                        ) : null}
                      </>
                    )}
                  </div>
                  {campos}
                  <div style={{marginTop: 16, display: 'flex', gap: 12}}>
                    <span style={{...boton(C.ink, '#FFFFFF'), opacity: guardandoCambio ? 0.6 : 1}}>
                      {guardandoCambio ? 'Guardando…' : 'Guardar cambios'}
                      {cambio ? <Toque t={t} en={cambio.guardar} /> : null}
                    </span>
                    <span style={boton(C.sheet, C.ink, C.rule)}>Probar el link</span>
                  </div>
                </div>
              ) : null}
              <div style={{marginTop: 32}}>
                <TresTarjetas
                  t={t}
                  desde={activa.activar}
                  qr={0}
                  nfc={0}
                  resenas={120}
                  estrellas="4,5"
                  pie="Últimos 30 días. 0 usos desde que se activó."
                  lugar={negocio[0]}
                />
              </div>
            </>
          )}
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, background: C.paper}}>
        <BarraEstado />
        <Encabezado />
      </div>
      <BarraAbajo activa="carteles" />
      <Aviso t={t} en={activa.activar + 0.4} texto="Activado. El cartel ya funciona." />
      {cambio ? <Aviso t={t} en={cambio.guardar + 0.4} texto="Guardado. El cartel ya lleva al link nuevo." /> : null}
    </Celu>
  );
};

// "Sin NFC Tools": la pantalla de inicio de NFC Tools, la de verdad (captura de Pedro, IMG_4196), tachada.
const AppChips: React.FC<{t: number}> = ({t}) => {
  const cruz = resorte(t, T.tools, 9, 260);
  const tiembla = t >= T.tools && t < T.tools + 0.3 ? Math.sin(t * 90) * 6 * (1 - rampa(t, T.tools, T.tools + 0.3)) : 0;
  return (
    <AbsoluteFill style={{background: '#000000'}}>
      <Img src={staticFile('crudos/43-nfctools.png')} style={{position: 'absolute', left: (1080 - 1660 * (1080 / 2341)) / 2, top: 50, width: 1660 * (1080 / 2341), height: 1660, borderRadius: 44, border: '3px solid #2B2A27', transform: `translateX(${tiembla}px) scale(${1 + 0.03 * rampa(t, T.sin, T.desde)})`, transformOrigin: '50% 45%'}} />
      {t >= T.tools - 0.05 ? (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, cruz * 3)}}>
          <g transform={`translate(540 860) scale(${2 - Math.min(1, cruz)}) rotate(-6)`}>
            <path d="M-300 -300 L300 300 M300 -300 L-300 300" stroke={COLOR.rojo} strokeWidth={60} strokeLinecap="round" />
          </g>
        </svg>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------------------------------------------
const SONIDOS: Sonido[] = [
  {en: T.tardas, sfx: 'whip', vol: 0.3},
  {en: T.llega, sfx: 'whoosh', vol: 0.35},
  {en: T.tocas - 0.25, sfx: 'mouse-click', vol: 0.45}, // abre el link
  {en: T.revendedor, sfx: 'mouse-click', vol: 0.45},
  {en: T.mandar - 0.15, sfx: 'mouse-click', vol: 0.45}, // Entrar
  {en: T.pegas, sfx: 'mouse-click', vol: 0.45}, // Pegar
  {en: T.activar, sfx: 'mouse-click', vol: 0.45}, // Activar cartel
  {en: T.activar + 0.4, sfx: 'ding', vol: 0.45}, // quedó activo
  {en: T.listo + 0.5, sfx: 'whoosh', vol: 0.35},
  {en: T.qr2 + 0.35, sfx: 'ding', vol: 0.3},
  {en: T.chip - 0.16, sfx: 'mouse-click', vol: 0.5}, // el celu lee el chip
  {en: T.tools, sfx: 'punch', vol: 0.45}, // la cruz
  {en: T.desde, sfx: 'whoosh', vol: 0.35},
  {en: PANEL.cliente, sfx: 'mouse-click', vol: 0.45},
  {en: T.cuantas2 + 0.2, sfx: 'ding', vol: 0.4}, // +14
  {en: T.cambias + 0.15, sfx: 'mouse-click', vol: 0.45}, // Cambiar
  {en: T.cambias + 0.95, sfx: 'mouse-click', vol: 0.45}, // Sí, cambiar
  {en: T.segundos - 0.25, sfx: 'mouse-click', vol: 0.45}, // Pegar
  {en: T.sinIr - 0.35, sfx: 'mouse-click', vol: 0.45}, // Guardar
  {en: T.sinIr, sfx: 'whoosh', vol: 0.3},
  {en: PANEL.whatsapp, sfx: 'mouse-click', vol: 0.5},
  {en: PANEL.whatsapp + 0.45, sfx: 'whoosh', vol: 0.3},
  {en: PANEL.respuesta, sfx: 'ding', vol: 0.45},
  {en: T.eso, sfx: 'whoosh', vol: 0.35},
  {en: T.queres, sfx: 'obturador', vol: 0.35},
];
const TEXTOS: Texto[] = [{desde: T.queres + 0.1, hasta: 999, texto: '¿Querés venderlas? *Escribime*', estilo: 'cierre', y: 420}];

const video: React.CSSProperties = {width: '100%', height: '100%'};
const foto: React.CSSProperties = {width: '100%', height: '100%', objectFit: 'cover'};

// El link, en el panel: "¿y si cambia?" (el link de hoy, de cerca) y el cambio, hasta "sin tener que ir".
const ACTIVA_YA: Activa = {pegar: -10, cliente: -10, telefono: -10, activar: -10};
const CAMBIO: Cambio = {cambiar: T.cambias + 0.15, si: T.cambias + 0.95, pegar: T.segundos - 0.25, guardar: T.sinIr - 0.35};

export const V43: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const dibujo =
    t >= T.tocas && t < T.y1 ? <PaginaCartel t={t} /> :
    t >= T.y1 && t < T.abre ? <PanelRevendedor t={t} guion={PANEL} desde={T.y1 - 1} /> :
    t >= T.abre && t < T.listo + 0.5 ? (
      <FichaCartel t={t} activa={{pegar: T.pegas, cliente: T.nombre - 0.1, telefono: T.whatsapp, activar: T.activar}} zoom={[[T.abre, 1.12, 50, 40], [T.nombre - 0.2, 1.12, 50, 62], [T.activar + 0.3, 1, 50, 50]]} />
    ) :
    t >= T.sin && t < T.desde ? <AppChips t={t} /> :
    t >= T.desde && t < T.futuro ? <PanelRevendedor t={t} guion={PANEL} desde={T.desde - 1} /> :
    t >= T.futuro && t < T.sinIr ? <FichaCartel t={t} activa={ACTIVA_YA} cambio={CAMBIO} zoom={[[T.futuro, 1.06, 50, 35]]} /> :
    t >= T.ademas && t < T.eso ? <PanelRevendedor t={t} guion={PANEL} desde={T.ademas - 1} /> :
    null;
  return (
    <AbsoluteFill style={{backgroundColor: COLOR.negro}}>
      <Camara tomas={TOMAS}>
        {CLIPS.map(([archivo, desde, hasta, corte], k) => (
          <Sequence key={k} from={cuadro(desde)} durationInFrames={cuadro(Math.min(hasta, DURACION_43)) - cuadro(desde)}>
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
      {t < T.llega ? (
        <TituloGancho
          t={t}
          sale={T.llega}
          renglones={[
            {texto: 'ASÍ ACTIVÁS', tam: 96},
            {texto: 'UN CARTEL NFC', tam: 120, dorado: true, en: T.cartel - 0.08},
          ]}
        />
      ) : null}
      {t >= T.eso && t < T.queres ? <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(8,9,12,0.97) 0px, rgba(8,9,12,0.95) 330px, rgba(8,9,12,0.8) 560px, rgba(8,9,12,0) 800px)'}} /> : null}
      <Subtitulos
        palabras={PALABRAS}
        doradas={['cordones', 'esto', 'QR', 'revendedor', 'activar', 'listo', 'Google', 'Tools', 'panel', 'chip', 'reseñas', 'segundos', 'nuevo', 'números', 'distinto', 'escribime', 'gratis']}
        alturas={[
          // Con una pantalla (PantallaSegura), los subtítulos van debajo de ella.
          {desde: 0, hasta: T.tocas, y: 1380},
          {desde: T.tocas, hasta: T.listo + 0.5, y: SUBS_PANTALLA},
          {desde: T.listo + 0.5, hasta: T.sin, y: 1400},
          {desde: T.sin, hasta: T.sinIr, y: SUBS_PANTALLA},
          {desde: T.sinIr, hasta: T.ademas, y: 1400},
          {desde: T.ademas, hasta: T.eso, y: SUBS_PANTALLA},
          {desde: T.eso, hasta: DURACION_43 + 1, y: 1400},
        ]}
      />
      <Textos textos={TEXTOS} />
      {CON_VOZ ? <Audio src={staticFile('crudos/43-voz.wav')} /> : null}
      <Sonidos sonidos={SONIDOS} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};
