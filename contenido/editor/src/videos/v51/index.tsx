// #51 · "Así programo mis tarjetas NFC" (24/10/2026). Reemplaza al #43 (que arrancaba con "Así activás un cartel" y
// mostraba pegar el link, que ya no existe). Guion y voz de Pedro: once notas de WhatsApp (crudo-51.mjs →
// material/51/voz-armada.wav → node voz.mjs 51). Le habla al que quiere revender: el buscador de negocios (lo nuevo del
// 23/10), que nadie se lo cambia, nada de NFC Tools ni de Place ID, el mínimo de 15 a 5 esta semana y cuánto le saca.
// Lo filmado: cuatro tomas nuevas de Pedro del 23/10 (IMG_4474 a 4477: su mano levantando la placa negra, la blanco y
// negro, la de WhatsApp y el exhibidor, de día, con la tienda en el monitor), el toque y el escaneo en American Cotton
// (Javier dio el OK) y las fotos de las 15 y las 5 del #45. Lo dibujado: la pantalla de activar con el buscador
// (FichaCartel del #43, redibujada el 23/10) en PantallaSegura, y los tres tachados.
// "Y nadie va a poder cambiarlo": abajo del candado va "SOLO VOS, DESDE TU PANEL", porque el revendedor sí lo cambia.
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import subs from '../../../public/subs/51.json';
import {Camara} from '../../coloz/Camara';
import {FPS, Rotulo, TituloGancho, frena, rampa, resorte} from '../../coloz/escena';
import {GuiaTikTok} from '../../coloz/GuiaTikTok';
import {PantallaSegura, SUBS_PANTALLA} from '../../coloz/PantallaSegura';
import {lector} from '../../coloz/guion';
import {COLOR, LETRAS, cargarFuente} from '../../coloz/marca';
import {Sonidos} from '../../coloz/Sonidos';
import {Subtitulos, type Palabra} from '../../coloz/Subtitulos';
import {Textos} from '../../coloz/Textos';
import type {Sonido, Texto, Toma} from '../../coloz/tipos';
import {FichaCartel} from '../v43';

cargarFuente();

const PALABRAS = subs as Palabra[];
const {dice, termina, estimado} = lector(PALABRAS, '51');
const CON_VOZ = !estimado;

const T = {
  tarjetas: dice('tarjetas'),
  si: dice('si') - 0.05, // "Si estás pensando en revenderlas": se va el título, la blanco y negro
  vos: dice('vos') - 0.1, // el buscador
  escribis: dice('escribís'),
  aca: dice('acá'),
  elegis: dice('elegís'),
  listo: dice('listo'),
  nfc1: dice('el', 2) - 0.04, // "el NFC y": el toque
  nfc: dice('NFC', 2),
  qr: dice('el', 3) - 0.04, // "el QR ya llevan a ese lugar": el escaneo
  lugar: dice('lugar'),
  nadie: dice('nadie') - 0.12, // "Y nadie va a poder cambiarlo": el candado (la búsqueda no distingue mayúsculas: la "Y" sería otra)
  nadie2: dice('nadie'),
  si2: dice('si', 2) - 0.05, // "Sí, así como escuchaste" (sin tildes, el primer "si" es "Si estás")
  nada: dice('nada') - 0.08, // los tachados
  nfc3: dice('NFC', 3),
  tools: dice('tools'),
  links: dice('links'),
  google: dice('google'),
  place: dice('place'),
  id: dice('ID'),
  mi: dice('mi') - 0.08, // "Mi objetivo…": el exhibidor
  para: dice('para') - 0.05, // "para que cualquiera pueda hacerlo": el escritorio
  encima: dice('encima') - 0.08, // las 15
  quince: dice('15'),
  cinco: dice('5'),
  le: dice('le') - 0.06, // "Le podés sacar hasta 20.000": la plata
  veinte: dice('20.000'),
  que: dice('que', 2) - 0.05, // el cierre (el primer "que" es "para que cualquiera")
  fin: termina('arrancar'),
};
export const DURACION_51 = Math.round((T.fin + 1.6) * FPS) / FPS;
const cuadro = (s: number) => Math.round(s * FPS);

// Lo filmado: [archivo, desde, hasta, desde dónde se toma el archivo, velocidad]. Ninguna toma se corta por adentro
// ni se repite (Pedro): cada una es un tramo seguido de su archivo.
const CLIPS: [string, number, number, number, number?, 'borroso'?][] = [
  ['51-negra', 0, T.si, 0.1], // la mano levanta la placa negra y la da vuelta: se mueve desde el cuadro 0
  ['51-blanca', T.si, T.vos, 0.4], // la blanco y negro
  ['45-toque', T.nfc1, T.qr, 1.0, 1.2], // el iPhone se acerca a la placa (American Cotton)
  ['45-resena', T.qr, T.nadie, 0.2], // la cámara escanea el QR y se abre la reseña
  ['51-whatsapp', T.nadie, T.nada, 0.2], // la de WhatsApp, con el candado
  ['51-exhibidor', T.mi, T.para, 0.3], // "Mi objetivo fue simplificar…"
  ['45-mesa', T.para, T.encima, 0.4], // "para que cualquiera pueda hacerlo": su escritorio con la tanda
  ['45-paradas', T.le, T.que, 0.2], // las placas paradas, los cuatro diseños, debajo de la plata
  ['45-escritorio', T.nada, T.mi, 1.0, 1, 'borroso'], // de fondo de los tachados, borroso y oscuro: que no quede tan distinto
  ['45-llega', T.que, 999, 0.55], // el cierre (Pedro, 24/10: el de la placa en la pared "es malísimo"): se abre el papel y aparece la pila
];
const FOTOS: [string, number, number][] = [
  // Pedro, 24/10: "otra imagen y ahí cambiar a 15 y después a 5, que no se mantenga tanto la misma": se achica, la torre
  // de toda la tanda en "bajé mi mínimo mayorista", las 15 en "15" y las 5 en "5"
  ['45-torre.jpg', T.encima, T.quince - 0.1],
  ['45-quince.jpg', T.quince - 0.1, T.cinco - 0.05], // las 15 en abanico, de día
  ['45-cinco.jpg', T.cinco - 0.05, T.le], // corte seco a las 5
];
const TOMAS: Toma[] = [
  {desde: 0, hasta: T.si, zoom: [1.0, 1.08], foco: [45, 62], efecto: 'suave'},
  {desde: T.si, hasta: T.vos, zoom: [1.04, 1.12], foco: [42, 66], efecto: 'latigazo'},
  {desde: T.nfc1, hasta: T.qr, zoom: [1.05, 1.16], foco: [50, 58], efecto: 'golpe'},
  {desde: T.qr, hasta: T.nadie, zoom: [1.08, 1.18], foco: [55, 55], efecto: 'entrada'},
  {desde: T.nadie, hasta: T.si2, zoom: [1.04, 1.1], foco: [40, 66], efecto: 'latigazo'},
  {desde: T.si2, hasta: T.nada, zoom: [1.22, 1.26], foco: [40, 66], efecto: 'golpe'}, // "Sí, así como escuchaste": se acerca de golpe
  {desde: T.mi, hasta: T.para, zoom: [1.04, 1.12], foco: [42, 64], efecto: 'latigazo'},
  {desde: T.para, hasta: T.encima, zoom: [1.12, 1.04], foco: [50, 62], efecto: 'entrada'},
  {desde: T.encima, hasta: T.quince - 0.1, zoom: [1.0, 1.12], foco: [52, 58], efecto: 'entrada'}, // la torre, con zoom lento
  {desde: T.quince - 0.1, hasta: T.cinco - 0.05, zoom: [1.06, 1.12], foco: [55, 64], efecto: 'golpe'},
  {desde: T.cinco - 0.05, hasta: T.le, zoom: [1.12, 1.18], foco: [48, 66], efecto: 'golpe'},
  {desde: T.le, hasta: T.que, zoom: [1.04, 1.1], foco: [50, 60], efecto: 'latigazo'},
  {desde: T.nada, hasta: T.mi, zoom: [1.1, 1.3], foco: [50, 50], efecto: 'golpe'}, // el fondo de los tachados se acerca despacio
  {desde: T.que, hasta: 999, zoom: [1.14, 1.24], foco: [45, 88], efecto: 'entrada'}, // la pila, abajo: el cartel va arriba
];

// ---------------------------------------------------------------------------------------------------------------
// "Y nadie va a poder cambiarlo": un candado dorado sobre la placa. Abajo, chico, quién sí: el revendedor.
const Candado: React.FC<{t: number}> = ({t}) => {
  if (t < T.nadie2 - 0.1 || t >= T.nada) return null;
  const p = resorte(t, T.nadie2 - 0.1, 10, 240);
  const cierra = rampa(t, T.nadie2 + 0.35, T.nadie2 + 0.55, frena); // el arco baja: se cierra
  const sale = 1 - rampa(t, T.nada - 0.2, T.nada);
  return (
    <AbsoluteFill style={{alignItems: 'center', opacity: sale}}>
      <div style={{position: 'absolute', top: 560, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${0.6 + 0.4 * Math.min(1, p)})`, opacity: Math.min(1, p * 2)}}>
        <svg width={300} height={340} viewBox="0 0 100 114" style={{filter: 'drop-shadow(0 18px 40px rgba(0,0,0,0.55))'}}>
          <path d={`M28 ${52 - 10 * (1 - cierra)} V34 a22 22 0 0 1 44 0 V${52 - 10 * (1 - cierra)}`} fill="none" stroke={COLOR.dorado} strokeWidth={11} strokeLinecap="round" />
          <rect x={12} y={50} width={76} height={58} rx={12} fill={COLOR.dorado} />
          <circle cx={50} cy={74} r={7} fill={COLOR.negro} />
          <rect x={47} y={76} width={6} height={16} rx={3} fill={COLOR.negro} />
        </svg>
        <span style={{marginTop: 18, padding: '12px 26px', borderRadius: 999, background: 'rgba(14,14,12,0.85)', color: COLOR.dorado, fontFamily: "'Inter Tight', sans-serif", fontWeight: 750, fontSize: 40, letterSpacing: '0.04em'}}>SOLO VOS, DESDE TU PANEL</span>
      </div>
    </AbsoluteFill>
  );
};

// La cruz (Pedro, 24/10: "cruces más grandes, más rojas, más exageradas"): dos trazos rojos fuertes que se dibujan de
// golpe, más grandes que lo que tachan, con brillo y borde oscuro, y que no se apagan con lo de abajo.
export const Cruz: React.FC<{t: number; en: number; w: number; h: number}> = ({t, en, w, h}) => {
  const m = 26;
  const largo = Math.hypot(w - 2 * m, h - 2 * m);
  const trazos: [string, number][] = [
    [`M${m} ${m} L${w - m} ${h - m}`, rampa(t, en, en + 0.09, frena)],
    [`M${w - m} ${m} L${m} ${h - m}`, rampa(t, en + 0.07, en + 0.16, frena)],
  ];
  const golpe = 1.3 - 0.3 * rampa(t, en, en + 0.2, frena);
  return (
    <svg
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      style={{position: 'absolute', left: '50%', top: '50%', overflow: 'visible', transform: `translate(-50%, -50%) scale(${golpe})`, filter: 'drop-shadow(0 0 16px rgba(255,40,30,0.95)) drop-shadow(0 0 44px rgba(255,40,30,0.6))'}}
    >
      {trazos.map(([d, q], j) => (
        <g key={j}>
          <path d={d} stroke="#0E0E0C" strokeOpacity={0.6} strokeWidth={52} strokeLinecap="round" fill="none" strokeDasharray={largo} strokeDashoffset={largo * (1 - q)} />
          <path d={d} stroke="#FF2A1F" strokeWidth={38} strokeLinecap="round" fill="none" strokeDasharray={largo} strokeDashoffset={largo * (1 - q)} />
        </g>
      ))}
    </svg>
  );
};

// "Nada de NFC Tools, nada de links de Google, de Place ID": tres cosas que entran de golpe y se tachan. Con más onda
// (Pedro, 24/10: "más exagerado, más efecto, más luz, y algún fondo"): su escritorio borroso de fondo (en CLIPS), una
// cada cosa entra grande, y al tacharla la raya roja brilla, la
// pantalla tiembla y hay un destello rojo.
const Tachados: React.FC<{t: number}> = ({t}) => {
  // Todo dentro de lo que TikTok deja libre (Pedro, 24/10: "las cruces un poco más chicas… pensá en el margen de TikTok"):
  // nada pasa de 760 de ancho y el centro va un poco a la izquierda, lejos de los botones de la derecha.
  const filas: {entra: number; tacha: number; giro: number; alto: number; cruz: [number, number]; cuerpo: React.ReactNode}[] = [
    {
      entra: T.nfc3 - 0.15,
      tacha: T.tools + 0.05,
      giro: -3,
      alto: 300,
      cruz: [420, 380],
      // el ícono de verdad de la app (el del App Store), con su nombre abajo como en la pantalla del celu
      cuerpo: (
        <span style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>
          <Img src={staticFile('crudos/51-nfctools-icono.png')} style={{width: 230, height: 230, borderRadius: 52, boxShadow: '0 16px 50px rgba(0,0,0,0.7)'}} />
          <span style={{fontSize: 54, fontWeight: 800, color: '#FFFFFF', lineHeight: 1}}>NFC Tools</span>
        </span>
      ),
    },
    {
      entra: T.links - 0.15,
      tacha: T.google + 0.1,
      giro: 2,
      alto: 200,
      cruz: [740, 330],
      cuerpo: (
        <span style={{display: 'block', maxWidth: 760, padding: '24px 30px', borderRadius: 26, background: 'rgba(20,20,18,0.85)', border: '2px solid rgba(255,255,255,0.18)', fontFamily: "'IBM Plex Mono', monospace", fontSize: 36, lineHeight: 1.3, color: '#FFFFFF', wordBreak: 'break-all', boxShadow: '0 12px 40px rgba(0,0,0,0.6)'}}>
          https://search.google.com/local/writereview?placeid=ChIJLRVIBACfvJURATkgMRirPQU
        </span>
      ),
    },
    {
      entra: T.place - 0.12,
      tacha: T.id + 0.08,
      giro: -2,
      alto: 200,
      cruz: [640, 310],
      cuerpo: (
        <span style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
          <span style={{fontSize: 116, fontWeight: 850, color: '#FFFFFF', lineHeight: 1}}>Place ID</span>
          <span style={{fontFamily: "'IBM Plex Mono', monospace", fontSize: 38, color: 'rgba(255,255,255,0.75)'}}>ChIJLRVIBACfvJURATkgMRirPQU</span>
        </span>
      ),
    },
  ];
  let temblor = 0;
  let destello = 0;
  for (const f of filas) {
    const d = t - f.tacha;
    if (d >= 0 && d < 0.32) {
      temblor += Math.sin(d * 95) * 22 * (1 - d / 0.32);
      destello = Math.max(destello, 0.4 * (1 - d / 0.26));
    }
  }
  const brillo = '0 0 30px rgba(255,255,255,0.35), 0 8px 30px rgba(0,0,0,0.9)';
  return (
    <AbsoluteFill style={{fontFamily: "'Inter Tight', sans-serif", letterSpacing: '-0.02em'}}>
      {/* sin luz dorada ni rayos (Pedro, 24/10: "no me gusta esa luz brillante amarilla"): el fondo borroso y la viñeta */}
      <AbsoluteFill style={{background: 'radial-gradient(120% 90% at 50% 50%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.75) 100%)'}} />
      <div style={{position: 'absolute', left: 100, right: 140, top: 290, height: 1200, display: 'flex', flexDirection: 'column', justifyContent: 'space-evenly', alignItems: 'center', transform: `translate(${temblor}px, ${temblor * 0.45}px)`}}>
        {filas.map((f, k) => {
          if (t < f.entra) return <div key={k} style={{height: f.alto}} />;
          const p = resorte(t, f.entra, 9, 260); // entra de golpe, con un rebote
          const raya = rampa(t, f.tacha, f.tacha + 0.16, frena);
          const tachado = t >= f.tacha + 0.18;
          return (
            <div
              key={k}
              style={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: Math.min(1, p * 2),
                transform: `scale(${1.7 - 0.7 * Math.min(1.08, p)}) rotate(${f.giro * Math.min(1, p)}deg)`,
              }}
            >
              <div style={{textShadow: tachado ? '0 6px 24px rgba(0,0,0,0.9)' : brillo, opacity: tachado ? (k === 0 ? 0.85 : 0.45) : 1, filter: tachado ? (k === 0 ? 'grayscale(0.25)' : 'grayscale(0.7)') : 'none'}}>{f.cuerpo}</div>
              {/* la cruz (Pedro, 24/10: "cruces más grandes, más rojas, más exageradas"): se dibuja de golpe en dos trazos,
                  más grande que lo que tacha, roja fuerte y brillando, y no se apaga con lo de abajo */}
              {t >= f.tacha ? <Cruz t={t} en={f.tacha} w={f.cruz[0]} h={f.cruz[1]} /> : null}
            </div>
          );
        })}
      </div>
      <AbsoluteFill style={{background: COLOR.rojo, opacity: destello, mixBlendMode: 'screen'}} />
    </AbsoluteFill>
  );
};

// El mínimo: 15 y, en "a solo 5", 5.
const Minimo: React.FC<{t: number}> = ({t}) => {
  if (t < T.quince - 0.1 || t >= T.le) return null;
  const cinco = t >= T.cinco - 0.05;
  const p = resorte(t, cinco ? T.cinco - 0.05 : T.quince - 0.1, 9, 260);
  return (
    <Rotulo y={360} tam={300} color={cinco ? COLOR.dorado : '#FFFFFF'} p={p} borde={16}>
      {cinco ? '5' : '15'}
    </Rotulo>
  );
};

// "Le podés sacar hasta 20.000 pesos a cada tarjeta": el número sube en dorado.
const Plata: React.FC<{t: number}> = ({t}) => {
  if (t < T.veinte - 0.25 || t >= T.que) return null;
  const n = Math.round(20000 * rampa(t, T.veinte - 0.2, T.veinte + 0.45, frena));
  const p = resorte(t, T.veinte - 0.25, 10, 240);
  return (
    <>
      <Rotulo y={300} tam={64} p={p} borde={10}>
        HASTA
      </Rotulo>
      <Rotulo y={380} tam={200} color={COLOR.dorado} p={p} borde={16}>
        ${n.toLocaleString('es-AR')}
      </Rotulo>
    </>
  );
};

// ---------------------------------------------------------------------------------------------------------------
const SONIDOS: Sonido[] = [
  {en: T.si, sfx: 'whip', vol: 0.3},
  {en: T.vos, sfx: 'whoosh', vol: 0.35},
  {en: T.elegis + 0.05, sfx: 'mouse-click', vol: 0.5}, // elige el negocio
  {en: T.listo - 0.03, sfx: 'mouse-click', vol: 0.5}, // Activar cartel
  {en: T.listo + 0.4, sfx: 'ding', vol: 0.35}, // "Activado. El cartel ya funciona."
  {en: T.nfc1, sfx: 'whip', vol: 0.3},
  {en: T.qr, sfx: 'zoom', vol: 0.3},
  {en: T.lugar, sfx: 'ding', vol: 0.3}, // se abre la reseña
  {en: T.nadie2 - 0.1, sfx: 'whoosh', vol: 0.3},
  {en: T.nadie2 + 0.4, sfx: 'tic', vol: 0.6}, // se cierra el candado
  {en: T.si2, sfx: 'vine-boom', vol: 0.3},
  {en: T.nada, sfx: 'transicion', vol: 0.3},
  {en: T.nfc3 - 0.15, sfx: 'whoosh', vol: 0.3},
  {en: T.tools + 0.05, sfx: 'punch', vol: 0.5},
  {en: T.links - 0.15, sfx: 'whoosh', vol: 0.3},
  {en: T.google + 0.1, sfx: 'punch', vol: 0.5},
  {en: T.place - 0.12, sfx: 'whoosh', vol: 0.3},
  {en: T.id + 0.08, sfx: 'bone-crack', vol: 0.5},
  {en: T.mi, sfx: 'whip', vol: 0.3},
  {en: T.para, sfx: 'chasquido', vol: 0.4},
  {en: T.encima, sfx: 'zoom', vol: 0.3},
  {en: T.quince - 0.05, sfx: 'tun', vol: 0.4},
  {en: T.cinco - 0.05, sfx: 'punch', vol: 0.45},
  {en: T.le, sfx: 'whip', vol: 0.3},
  {en: T.veinte, sfx: 'cha-ching', vol: 0.45},
  {en: T.que, sfx: 'transicion', vol: 0.35},
];
const TEXTOS: Texto[] = [{desde: T.que + 0.05, hasta: 999, texto: '¿Qué esperás para *arrancar*?', estilo: 'cierre', y: 420}];
// Los subtítulos, sin lo que ya dicen el título del arranque y el cartel del cierre.
const SUBS = PALABRAS.filter((w) => {
  const s = w.startMs / 1000;
  return s >= T.si - 0.01 && s < T.que;
});

const video: React.CSSProperties = {width: '100%', height: '100%'};
const borroso: React.CSSProperties = {...video, filter: 'blur(24px) brightness(0.4) saturate(1.3)', transform: 'scale(1.15)'};
const foto: React.CSSProperties = {width: '100%', height: '100%', objectFit: 'cover'};

export const V51: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  // El buscador: escribe el nombre mientras dice "escribís el nombre del negocio acá", la lista aparece en "acá", elige
  // en "elegís" y activa en "listo" (el cliente se completa solo con el nombre; el WhatsApp queda vacío).
  const dibujo =
    t >= T.vos && t < T.nfc1 ? (
      <FichaCartel
        t={t}
        activa={{buscar: T.escribis + 0.15, pegar: T.elegis, cliente: 999, telefono: 999, activar: T.listo - 0.03}}
        zoom={[
          [T.vos, 1.1, 50, 42],
          [T.listo + 0.2, 1, 50, 50],
        ]}
      />
    ) : t >= T.nada && t < T.mi ? (
      'tachados'
    ) : null;
  return (
    <AbsoluteFill style={{backgroundColor: COLOR.negro}}>
      <Camara tomas={TOMAS}>
        {CLIPS.map(([archivo, desde, hasta, corte, vel = 1, estilo], k) => (
          <Sequence key={k} from={cuadro(desde)} durationInFrames={cuadro(Math.min(hasta, DURACION_51)) - cuadro(desde)}>
            <OffthreadVideo src={staticFile(`crudos/${archivo}.mp4`)} startFrom={cuadro(corte)} playbackRate={vel} muted style={estilo === 'borroso' ? borroso : video} />
          </Sequence>
        ))}
        {FOTOS.map(([archivo, desde, hasta], k) => (
          <Sequence key={`f${k}`} from={cuadro(desde)} durationInFrames={cuadro(hasta) - cuadro(desde)}>
            <Img src={staticFile(`crudos/${archivo}`)} style={foto} />
          </Sequence>
        ))}
      </Camara>
      {dibujo === 'tachados' ? <Tachados t={t} /> : dibujo ? <PantallaSegura>{dibujo}</PantallaSegura> : null}
      {t < T.si ? (
        <TituloGancho
          t={t}
          sale={T.si}
          renglones={[
            {texto: 'ASÍ PROGRAMO', tam: 104},
            {texto: 'MIS TARJETAS NFC', tam: 152, dorado: true, en: T.tarjetas - 0.08, letra: LETRAS.alta},
          ]}
        />
      ) : null}
      <Candado t={t} />
      <Minimo t={t} />
      <Plata t={t} />
      <Subtitulos
        palabras={SUBS}
        doradas={['revenderlas', 'nombre', 'listo', 'QR', 'nadie', 'Tools', 'ID', 'simplificar', 'cualquiera', '5', '20.000']}
        alturas={[
          {desde: 0, hasta: T.vos, y: 1400},
          {desde: T.vos, hasta: T.nfc1, y: SUBS_PANTALLA},
          {desde: T.nfc1, hasta: T.nada, y: 1400},
          {desde: T.nada, hasta: T.mi, y: 1560}, // debajo de los tachados
          {desde: T.mi, hasta: T.encima, y: 1400},
          {desde: T.encima, hasta: T.le, y: 1650}, // las fotos de las 15 y las 5: debajo del abanico
          {desde: T.le, hasta: DURACION_51 + 1, y: 1400},
        ]}
      />
      <Textos textos={TEXTOS} />
      {CON_VOZ ? <Audio src={staticFile('crudos/51-voz.wav')} /> : null}
      <Sonidos sonidos={SONIDOS} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};
