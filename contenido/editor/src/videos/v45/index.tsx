// #45 · "La comunidad y revender desde 5 placas" (19/10/2026). El anuncio de la comunidad de revendedores (#44) y el
// del mínimo mayorista de 5 por una semana (#45) en uno solo, idea de Pedro ("eran muy parecidos"). Su voz y su texto:
// diez notas de WhatsApp unidas en el orden que dijo (crudo-45.mjs → material/45/voz-armada.wav → node voz.mjs 45).
// El precio no se dice (la lista mayorista es privada): se pide comentar "revendo".
// v6 (20/10/2026, Pedro: "quiero que empiece diciendo por una semana voy a bajar mi mínimo mayorista… y justo antes de lo
// que incluye, la comunidad"; y que el gancho sea mejor): arranca con "Por una semana…" sobre el paneo de las placas, con
// el título "¿QUERÉS REVENDER TARJETAS NFC?" desde el cuadro 0 (hace de "si estás pensando en revender" sin grabar nada),
// y "Quiero armar una comunidad…" va después de "solo 5 plaquitas", con su título grande sobre el escritorio.
// v7 (Pedro): adelante, con su voz, "Si querés revender tarjetas NFC, escuchá esto." sobre la foto de las 15 en abanico
// (la de más calidad, de día), con ese mismo título. Si graba una toma de la mano abriendo el abanico, va ahí.
// v10 (Pedro: "es muy repetitivo"): sin "Quiero armar una comunidad… Y quiero que seas de los primeros" (iban el título
// grande sobre el escritorio y la info del grupo): la comunidad se dice una vez, con la invitación al grupo.
// v8 (Pedro: "no me gusta repetir fotos en un mismo video"): ninguna foto ni toma se repite. "de 15 unidades" es la torre,
// "Porque me puse en el lugar de ustedes" la mano que aprieta la placa en el mostrador (del #47), "solo 5 plaquitas" las
// dos placas en la mano, "las placas con NFC y QR" las placas paradas (IMG_4226) y el cierre, la placa negra en la pared
// (IMG_4279 e IMG_4266, sacadas más largas que en el #47 para que alcancen).
// Lo filmado son tomas que ya estaban (las de la tanda con QR del 15/10/2026 y el bodegón, que dio permiso), sacadas de
// nuevo de los originales con la mayor calidad (crudo-45-tomas.mjs: Pedro, "todo el video tiene que tener calidad"),
// más dos fotos que sacó Pedro para esto en vez de la toma: las 15 placas en abanico y las 5, con el monitor de la tienda
// atrás (IMG_4425 y 4418, de día, desde el 20/10/2026; las primeras, IMG_4399 y 4400, eran de noche). En las fotos se desenfocó la barra del navegador (pestañas y marcadores).
// Lo dibujado: el grupo de WhatsApp (de verdad está creado y con un solo participante, él: no se inventa a nadie), la
// invitación con "Unirse al grupo" y su mensaje de bienvenida; el panel del revendedor ("DATOS DE EJEMPLO") y la tapa
// de la guía de verdad (el PDF de iCloud).
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import subs from '../../../public/subs/45.json';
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
const {dice, termina, estimado} = lector(PALABRAS, '45');
const CON_VOZ = !estimado;

const T = {
  escucha: dice('escuchá'),
  por0: dice('por') - 0.05, // "Por una semana…": se va el título del arranque y entra el paneo por las placas
  de15: dice('de') - 0.05, // "de 15 unidades": la foto de las 15 (antes de eso, el paneo por las placas)
  quince: dice('15'),
  cinco: dice('5'),
  porque: dice('porque') - 0.05,
  comprarme: dice('comprarme') - 0.05, // el paquete que se abre
  salir: dice('salir') - 0.05, // salir a vender: las placas en la mano
  ver: dice('ver') - 0.05, // ver si funciona: el toque
  si3: dice('si', 4) - 0.05, // si se vende o no: la reseña abierta
  arrancar: dice('arrancar') - 0.05, // la pila
  monton: dice('montón'),
  entonces: dice('entonces') - 0.05, // vuelve la toma: quedan 5
  cinco2: dice('5', 2),
  recuerdo: dice('recuerdo') - 0.25, // "Y te recuerdo…": armando la tanda
  las: dice('las') - 0.05, // las placas con NFC y QR
  grabadas: dice('grabadas') - 0.05, // el escaneo
  tu: dice('tu', 2) - 0.05, // tu usuario en mi software: el panel
  guia: dice('mi', 3) - 0.1, // y mi guía
  envio: dice('envío') - 0.12, // el paquete
  arrancas: dice('arrancás') - 0.22, // "Y no arrancás solo": la invitación al grupo
  entras: dice('entrás'),
  comunidad: dice('comunidad'),
  argentina: dice('argentina'),
  vendes: dice('vendés') - 0.05, // la placa en un mostrador
  volves: dice('volvés') - 0.12, // el escritorio lleno
  porque2: dice('porque', 2) - 0.05, // la plata
  todos: dice('todos') - 0.05, // el bodegón
  comenta: dice('comentá') - 0.05, // el cierre
  fin: termina('precio'),
};
export const DURACION_45 = Math.round((T.fin + 1.6) * FPS) / FPS;
const cuadro = (s: number) => Math.round(s * FPS);

// ---------------------------------------------------------------------------------------------------------------
// Lo filmado (o la foto): [archivo, desde, hasta, desde dónde se toma el archivo, velocidad].
const CLIPS: [string, number, number, number, number?][] = [
  ['45-placas', T.por0, T.de15, 0.2, 1.4], // el paneo de cerca, de la de Instagram a la de Google (lo eligió Pedro)
  ['45-llega', T.comprarme, T.salir, 0.55], // se abre el papel y aparece la pila
  ['45-toque', T.ver, T.si3, 0.6], // el iPhone toca la placa (American Cotton, Javier dio el OK)
  ['45-resena', T.si3, T.arrancar, 4.5], // la reseña abierta
  ['45-pila', T.arrancar, T.entonces, 0.4],
  ['42n-chips', T.recuerdo, T.las, 1.0], // armando la tanda
  ['45-resena', T.grabadas, T.tu, 0.1], // la cámara escanea el QR
  ['45-paquete', T.envio, T.arrancas, 0.0],
  ['45-escritorio', T.volves, T.porque2, 2.0],
  ['45-instala', T.porque2, T.todos, 3.0, 1.5], // "se venden en un pedo": pega la placa en American Cotton (antes, la plata del #10, blanda)
  ['45-pega-mostrador', T.porque, T.comprarme, 0], // la mano aprieta la placa contra el mostrador de American Cotton
  ['45-paradas', T.las, T.grabadas, 0.2], // "las placas con NFC y QR": las placas paradas, los cuatro diseños
  ['45-cierre', T.comenta, 999, 0], // el cierre: la cámara se acerca a la placa negra en la pared
];
const FOTOS: [string, number, number][] = [
  ['45-quince.jpg', 0, T.por0], // el arranque: las 15 en abanico, de día
  ['45-torre.jpg', T.de15, T.cinco - 0.05], // "de 15 unidades": la torre de placas
  ['45-cinco.jpg', T.cinco - 0.05, T.porque], // corte seco a las 5, en "a 5 unidades"
  ['45-galpon.jpg', T.salir, T.ver], // las dos placas en la mano, afuera
  ['45-dos-placas.jpg', T.entonces, T.recuerdo], // "decidí bajar a solo 5 plaquitas": las dos en la mano, de día (IMG_4263)
  ['45-mostrador.jpg', T.vendes, T.volves], // la placa en el mostrador de American Cotton
  ['11-mesas.jpg', T.todos, T.comenta], // el bodegón
];
const TOMAS: Toma[] = [
  {desde: 0, hasta: T.por0, zoom: [1.0, 1.1], foco: [55, 64], efecto: 'suave'},
  {desde: T.por0, hasta: T.de15, zoom: [1.04, 1.1], foco: [50, 62], efecto: 'latigazo'},
  {desde: T.de15, hasta: T.cinco - 0.05, zoom: [1.06, 1.14], foco: [50, 58], efecto: 'entrada'}, // la torre
  {desde: T.cinco - 0.05, hasta: T.porque, zoom: [1.12, 1.18], foco: [48, 66], efecto: 'golpe'}, // las 5, de día (IMG_4418)
  {desde: T.porque, hasta: T.comprarme, zoom: [1.02, 1.12], foco: [50, 62], efecto: 'entrada'},
  {desde: T.comprarme, hasta: T.salir, zoom: [1.22, 1.3], foco: [45, 100], efecto: 'suave'},
  {desde: T.salir, hasta: T.ver, zoom: [1.06, 1.14], foco: [45, 75], efecto: 'latigazo'},
  {desde: T.ver, hasta: T.si3, zoom: [1.05, 1.16], foco: [50, 58], efecto: 'golpe'},
  {desde: T.si3, hasta: T.arrancar, zoom: [1.22, 1.3], foco: [100, 64], efecto: 'entrada'},
  {desde: T.arrancar, hasta: T.monton, zoom: [1.35, 1.4], foco: [47, 100], efecto: 'suave'},
  {desde: T.monton, hasta: T.entonces, zoom: [1.12, 1.1], foco: [47, 100], efecto: 'golpe'}, // zoom out en "montón"
  {desde: T.entonces, hasta: T.recuerdo, zoom: [1.1, 1.2], foco: [62, 66], efecto: 'entrada'}, // las dos en la mano
  {desde: T.recuerdo, hasta: T.las, zoom: [1.1, 1.18], foco: [40, 70], efecto: 'entrada'},
  {desde: T.las, hasta: T.grabadas, zoom: [1.04, 1.1], foco: [50, 60], efecto: 'latigazo'}, // las placas paradas
  {desde: T.grabadas, hasta: T.tu, zoom: [1.06, 1.14], foco: [50, 50], efecto: 'entrada'},
  {desde: T.envio, hasta: T.arrancas, zoom: [1.1, 1], foco: [50, 65], efecto: 'latigazo', lado: 'izq'},
  {desde: T.vendes, hasta: T.volves, zoom: [1.05, 1.2], foco: [50, 66], efecto: 'latigazo'},
  {desde: T.volves, hasta: T.porque2, zoom: [1.14, 1.04], foco: [50, 62], efecto: 'entrada'},
  {desde: T.porque2, hasta: T.todos, zoom: [1.05, 1.15], foco: [50, 55], efecto: 'golpe'},
  {desde: T.todos, hasta: T.comenta, zoom: [1.04, 1.16], foco: [50, 62], efecto: 'entrada'},
  {desde: T.comenta, hasta: 999, zoom: [1.08, 1.02], foco: [50, 50], efecto: 'entrada'},
];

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
const UNIRSE = T.entras - 0.1;
const MENSAJES: [string, number][] = [
  ['¡Bienvenido a la comunidad de revendedores de tarjetas NFC de Argentina! 🙌', T.comunidad - 0.15],
  ['Acá preguntás lo que necesites y compartimos lo que funciona', T.argentina + 0.35],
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
  {en: T.por0, sfx: 'whip', vol: 0.3},
  {en: T.de15, sfx: 'zoom', vol: 0.3},
  {en: T.quince - 0.05, sfx: 'tun', vol: 0.4}, // aparece el 15
  {en: T.cinco - 0.05, sfx: 'punch', vol: 0.45}, // pasa a 5
  {en: T.porque, sfx: 'chasquido', vol: 0.4},
  {en: T.comprarme, sfx: 'whoosh', vol: 0.35},
  {en: T.salir, sfx: 'whip', vol: 0.3},
  {en: T.ver + 0.19, sfx: 'mouse-click', vol: 0.5}, // el celu lee el chip
  {en: T.si3, sfx: 'ding', vol: 0.3},
  {en: T.arrancar, sfx: 'zoom', vol: 0.35},
  {en: T.monton, sfx: 'vine-boom', vol: 0.3},
  {en: T.entonces, sfx: 'whoosh', vol: 0.35},
  {en: T.cinco2, sfx: 'ding', vol: 0.3},
  {en: T.recuerdo, sfx: 'chasquido', vol: 0.4},
  {en: T.las, sfx: 'whip', vol: 0.3},
  {en: T.grabadas, sfx: 'zoom', vol: 0.3},
  {en: T.tu, sfx: 'whoosh', vol: 0.3},
  {en: T.guia, sfx: 'page-turn', vol: 0.45},
  {en: T.envio, sfx: 'obturador', vol: 0.35},
  {en: T.arrancas, sfx: 'whoosh', vol: 0.35},
  {en: UNIRSE, sfx: 'mouse-click', vol: 0.5},
  {en: MENSAJES[0][1], sfx: 'ding', vol: 0.35},
  {en: T.vendes, sfx: 'whip', vol: 0.3},
  {en: T.volves, sfx: 'chasquido', vol: 0.4},
  {en: T.porque2, sfx: 'cha-ching', vol: 0.45},
  {en: T.todos, sfx: 'whoosh', vol: 0.35},
  {en: T.comenta, sfx: 'transicion', vol: 0.35},
];
const TEXTOS: Texto[] = [{desde: T.comenta + 0.1, hasta: 999, texto: 'Comentá *REVENDO*', estilo: 'cierre', y: 420}];
// Los subtítulos, sin lo que ya dicen el título del arranque y el cartel del cierre.
const SUBS = PALABRAS.filter((w) => {
  const s = w.startMs / 1000;
  return s >= T.por0 - 0.01 && s < T.comenta;
});

// El número del mínimo: 15 y, en "a 5 unidades", 5.
const Minimo: React.FC<{t: number}> = ({t}) => {
  if (t < T.quince - 0.1 || t >= T.porque) return null;
  const cinco = t >= T.cinco - 0.05;
  const p = resorte(t, cinco ? T.cinco - 0.05 : T.quince - 0.1, 9, 260);
  return (
    <Rotulo y={360} tam={300} color={cinco ? COLOR.dorado : '#FFFFFF'} p={p} borde={16}>
      {cinco ? '5' : '15'}
    </Rotulo>
  );
};

const video: React.CSSProperties = {width: '100%', height: '100%'};
const foto: React.CSSProperties = {width: '100%', height: '100%', objectFit: 'cover'};

export const V45: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const dibujo =
    t >= T.tu && t < T.guia ? <PanelRevendedor t={t} guion={PANEL} desde={T.tu - 0.3} /> :
    t >= T.guia && t < T.envio ? <Guia t={t} /> :
    t >= T.arrancas && t < UNIRSE + 0.35 ? <Invitacion t={t} /> :
    t >= UNIRSE + 0.35 && t < T.vendes ? <ChatGrupo t={t} /> :
    null;
  return (
    <AbsoluteFill style={{backgroundColor: COLOR.negro}}>
      <Camara tomas={TOMAS}>
        {CLIPS.map(([archivo, desde, hasta, corte, vel = 1], k) => (
          <Sequence key={k} from={cuadro(desde)} durationInFrames={cuadro(Math.min(hasta, DURACION_45)) - cuadro(desde)}>
            <OffthreadVideo src={staticFile(`crudos/${archivo}.mp4`)} startFrom={cuadro(corte)} playbackRate={vel} muted style={video} />
          </Sequence>
        ))}
        {FOTOS.map(([archivo, desde, hasta], k) => (
          <Sequence key={`f${k}`} from={cuadro(desde)} durationInFrames={cuadro(hasta) - cuadro(desde)}>
            <Img src={staticFile(`crudos/${archivo}`)} style={foto} />
          </Sequence>
        ))}
      </Camara>
      {dibujo ? <PantallaSegura>{dibujo}</PantallaSegura> : null}
      {t < T.por0 ? (
        <TituloGancho
          t={t}
          sale={T.por0}
          renglones={[
            {texto: 'SI QUERÉS REVENDER', tam: 90},
            {texto: 'TARJETAS NFC', tam: 128, dorado: true, en: dice('tarjetas') - 0.08},
            {texto: 'ESCUCHÁ ESTO', tam: 96, en: T.escucha - 0.08},
          ]}
        />
      ) : null}
      <Minimo t={t} />
      <Subtitulos
        palabras={SUBS}
        doradas={['5', 'montón', 'plaquitas', 'QR', 'software', 'guía', 'gratis', 'solo', 'comunidad', 'más', 'pedo', 'esto']}
        alturas={[
          // Las fotos de las 15 y las 5 (las de día): debajo del abanico, sobre la mano (si no, tapan las placas).
          {desde: T.de15, hasta: T.porque, y: 1650},
          {desde: T.entonces, hasta: T.recuerdo, y: 1650},
          {desde: 0, hasta: T.las, y: 1400},
          {desde: T.las, hasta: T.grabadas, y: 1590}, // debajo de las placas paradas
          {desde: T.grabadas, hasta: T.tu, y: 1400},
          {desde: T.tu, hasta: T.envio, y: SUBS_PANTALLA},
          {desde: T.envio, hasta: T.arrancas, y: 1400},
          {desde: T.arrancas, hasta: T.vendes, y: SUBS_PANTALLA},
          {desde: T.vendes, hasta: DURACION_45 + 1, y: 1400},
        ]}
      />
      <Textos textos={TEXTOS} />
      {CON_VOZ ? <Audio src={staticFile('crudos/45-voz.wav')} /> : null}
      <Sonidos sonidos={SONIDOS} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};
