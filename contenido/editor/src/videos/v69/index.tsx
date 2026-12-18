// #69 · Para la comunidad de revendedores (3/11/2026, v3). Pedro entra a la comunidad de su socio (gente que le vende
// webs a negocios). Su guion, grabado de corrido en 22 notas (material/69/v3) más el final de anoche (voz-06 a 08):
// crudo-69-voz.mjs c → node voz.mjs 69. Qué es la placa, el problema (nadie deja la reseña porque lleva tiempo), cómo
// funciona, por qué al negocio le cambia la vida, que las fabrica él, cómo le llegan al revendedor y cómo las activa,
// las estadísticas del panel, el precio y dónde se compran.
// La v1 y la v2 (frases de otros videos pegadas) se rechazaron: "sin un hilo conductor". Acá la voz es una sola y cada
// frase tiene su toma, ninguna repetida: los dibujos del panel son los del #43 (activar, la cámara, las estadísticas)
// y el ranking de Google es el del #67.
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import subs from '../../../public/subs/69.json';
import {Destellos} from '../../coloz/Clima';
import {FPS, Fondo, Rotulo, rampa, resorte} from '../../coloz/escena';
import {lector} from '../../coloz/guion';
import {COLOR} from '../../coloz/marca';
import {PanelRevendedor, type GuionPanel} from '../../coloz/PanelRevendedor';
import {PantallaSegura, SUBS_PANTALLA} from '../../coloz/PantallaSegura';
import {Sonidos} from '../../coloz/Sonidos';
import {Subtitulos, type Palabra} from '../../coloz/Subtitulos';
import type {Sonido} from '../../coloz/tipos';
import {FichaCartel} from '../v43';
import {Ranking} from '../v67';

const PALABRAS = subs as Palabra[];
const {dice, termina} = lector(PALABRAS, '69');
const cuadro = (s: number) => Math.round(s * FPS);

const T = {
  problema: dice('problema') - 0.3, // "El problema hoy en día es que casi nadie deja la reseña…": las mesas vacías
  aunque: dice('aunque') - 0.06, // "aunque se vaya contento"
  funcionan: dice('las') - 0.06, // "Las placas funcionan así. Miren, el cliente apoya el celu…": el toque
  apoya: dice('apoya'),
  al: dice('al', 2) - 0.06, // "Al cliente no le cambia nada": el QR
  negocio: dice('negocio') - 0.35, // "y al negocio le cambia la vida": la barra del bodegón
  vida: dice('vida'),
  porque: dice('porque', 2) - 0.06, // "Porque cuantas más reseñas tiene, más arriba aparece en Google y más vende"
  cuantas: dice('cuantas'),
  arriba: dice('arriba'),
  vende: dice('vende'),
  fabrico: dice('fabrico') - 0.35, // "Las fabrico yo y las programo yo una por una": el armado
  programo: dice('programo') - 0.3,
  asi: dice('así', 2) - 0.06, // "Así que no te tenés que preocupar por eso"
  pensas: dice('pensás') - 0.2, // "Si pensás en revenderlas, te llegan ya programadas": el paquete
  perfil: dice('perfil') - 0.4, // "con tu perfil en mi sistema y las placas… asignadas": el panel
  lo: dice('lo') - 0.06, // "Lo que sí, te van a aparecer desactivadas…": el cartel sin activar
  ello: dice('para') - 0.06, // "Para ello, simplemente escaneás el QR…": la cámara
  escaneas: dice('escaneás'),
  lleva: dice('lleva', 2),
  escribis: dice('escribís') - 0.06, // "Escribís el nombre del negocio…": el buscador
  selecciona: dice('seleccionás'),
  activar: dice('activar', 2),
  listo: dice('listo'),
  tanto: dice('tanto') - 0.06, // "Tanto el NFC como el QR ya llevan a ese negocio": el toque y la reseña
  super: dice('súper') - 0.06,
  ademas: dice('además') - 0.06, // "Además, cada placa que activás te muestra cuántas reseñas sumó en tu panel"
  cuantas2: dice('cuantas', 2),
  ese: dice('ese', 2),
  mostras: dice('mostrás'),
  funciona: dice('funciona'),
  estoy: dice('estoy') - 0.3, // "Yo las estoy vendiendo a 29.000 pesos…": las cinco en la mano
  n29: dice('29.000'),
  pago: dice('pago'),
  actualmente: dice('actualmente') - 0.2, // "Y actualmente tengo confianza con todos los dueños…": tres clientes
  placas: dice('placas', 4) - 0.3, // "Las placas las conseguís en coloznfc.com barra revender"
  web: dice('coloznfc.com') - 0.06,
  compra: dice('compra') - 0.4, // "Y con la compra te paso la guía…": la tapa de la guía
  fin: termina('duda'),
};
export const DURACION_69 = Math.round((T.fin + 1.6) * FPS) / FPS;

// Lo filmado: [archivo, desde, hasta, desde dónde se toma, velocidad]. Cada toma una sola vez.
type Clip = [string, number, number, number, number?];
const CLIPS: Clip[] = [
  ['42n-cuatro', 0, T.problema, 0], // los cuatro diseños
  ['47-nfc', T.funcionan, T.al, Math.max(0, 2.13 - (T.apoya - T.funcionan))], // apoya el celu justo en "apoya"
  ['47-qr', T.al, T.negocio, 1.2],
  ['52-maps', T.porque, T.fabrico, 0, 0.9], // de fondo del ranking
  ['42n-chips', T.fabrico, T.programo, 0.3, 2], // el armado, en cámara rápida
  ['10n-escritorio', T.programo, T.asi, 0.4],
  ['45-escritorio', T.asi, T.pensas, 0],
  ['45-paquete', T.pensas, T.perfil, 0],
  ['42n-toque', T.tanto, T.super, 0.3],
  ['42n-resena', T.super, T.ademas, 0.2],
];
const FOTOS: [string, number, number][] = [
  ['11-mesas-b.jpg', T.problema, T.aunque], // las mesas vacías: ya se fueron
  ['11-mesa-cerca.jpg', T.aunque, T.funcionan], // otra mesa: la anterior es casi igual
  ['11-barra.jpg', T.negocio, T.porque], // el bodegón con su exhibidor (dio permiso)
  ['42n-camara.jpg', T.ello, T.escribis], // "escaneás el QR": la captura de la cámara (Pedro, 3/11)
  ['45-cinco.jpg', T.estoy, T.actualmente],
  ['52-cli-rikos.jpg', T.actualmente, T.actualmente + (T.placas - T.actualmente) / 3],
  ['52-cli-farmacia.jpg', T.actualmente + (T.placas - T.actualmente) / 3, T.actualmente + (2 * (T.placas - T.actualmente)) / 3],
  ['52-cli-microscalp.jpg', T.actualmente + (2 * (T.placas - T.actualmente)) / 3, T.placas],
];

// El panel: entra con tu usuario y se ve el inicio ("tu perfil… las placas asignadas"); después, la ficha de un
// cliente con sus reseñas y el mensaje de WhatsApp con sus números.
const PANEL: GuionPanel = {
  escribe: T.perfil,
  entrar: T.perfil + 0.7,
  inicio: T.perfil + 1.0,
  bajarInicio: [],
  cliente: T.ademas + 0.5,
  bajarFicha: [
    [T.cuantas2 - 0.2, 400],
    [T.ese + 0.3, 610],
  ],
  resaltar: [
    {en: T.cuantas2, hasta: T.ese + 0.1, que: 'resenas'},
    {en: T.ese + 0.6, hasta: T.mostras + 0.2, que: 'mensaje'},
  ],
  whatsapp: T.mostras + 0.2,
  respuesta: T.funciona - 0.4,
  camara: [{en: 0, zoom: 1, x: 50, y: 50}],
};
const ACTIVA = {buscar: T.escribis + 0.15, pegar: T.selecciona, cliente: 999, telefono: 999, activar: T.activar};

const Foto: React.FC<{t: number; archivo: string; desde: number; hasta: number}> = ({t, archivo, desde, hasta}) => (
  <Img src={staticFile(`crudos/${archivo}`)} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.03 + 0.07 * rampa(t, desde, hasta)})`}} />
);

const Precio: React.FC<{t: number}> = ({t}) => (
  <>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 40%)'}} />
    <Rotulo y={230} tam={190} color={COLOR.dorado} p={resorte(t, T.n29 - 0.08, 10, 220)} borde={18}>
      $29.000
    </Rotulo>
    <Rotulo y={470} tam={84} p={resorte(t, T.pago - 0.08, 11, 220)} borde={13} giro={-2}>
      PAGO ÚNICO
    </Rotulo>
  </>
);

const Direccion: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill>
    <Fondo t={t} tono="dorado" />
    <Rotulo y={600} tam={120} p={resorte(t, T.placas + 0.1, 10, 240)} borde={14}>
      coloznfc.com
    </Rotulo>
    <Rotulo y={780} tam={160} color={COLOR.dorado} p={resorte(t, T.web + 0.3, 10, 240)} borde={18}>
      /revender
    </Rotulo>
  </AbsoluteFill>
);

const Guia: React.FC<{t: number}> = ({t}) => {
  const entra = resorte(t, T.compra, 12, 210);
  const z = 1 + 0.05 * rampa(t, T.compra, DURACION_69);
  return (
    <AbsoluteFill>
      <Fondo t={t} tono="dorado" />
      <Img
        src={staticFile('crudos/69-guia.png')}
        style={{position: 'absolute', left: 150, top: 330, width: 780, height: 780 * (1754 / 1240), borderRadius: 18, boxShadow: '0 30px 80px rgba(0,0,0,0.6)', opacity: Math.min(1, entra * 2), transform: `translateY(${(1 - entra) * 60}px) scale(${z})`, transformOrigin: '50% 30%'}}
      />
    </AbsoluteFill>
  );
};

const SONIDOS: Sonido[] = [
  {en: T.problema, sfx: 'whip', vol: 0.3},
  {en: T.funcionan, sfx: 'whip', vol: 0.3},
  {en: T.vida - 0.05, sfx: 'tun', vol: 0.35},
  {en: T.porque, sfx: 'whip', vol: 0.3},
  {en: T.fabrico, sfx: 'whip', vol: 0.3},
  {en: T.pensas, sfx: 'whip', vol: 0.3},
  {en: T.ello, sfx: 'whip', vol: 0.3},
  {en: T.listo - 0.05, sfx: 'tun', vol: 0.35},
  {en: T.ademas, sfx: 'whip', vol: 0.3},
  {en: T.n29 - 0.08, sfx: 'punch', vol: 0.4},
  {en: T.actualmente, sfx: 'whip', vol: 0.3},
  {en: T.web + 0.3, sfx: 'chasquido', vol: 0.4},
  {en: T.compra, sfx: 'whip', vol: 0.3},
];

// Sin subtítulo la dirección, que está escrita en grande.
const SUBS = PALABRAS.filter((w) => {
  const s = w.startMs / 1000;
  return !(s >= T.web && s < T.compra);
});

export const V69: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const pantalla =
    t >= T.perfil && t < T.lo ? <PanelRevendedor t={t} guion={PANEL} desde={T.perfil - 1} /> :
    t >= T.lo && t < T.ello ? <FichaCartel t={t} activa={ACTIVA} zoom={[[T.lo, 1.06, 50, 40]]} /> :

    t >= T.escribis && t < T.tanto ? <FichaCartel t={t} activa={ACTIVA} zoom={[[T.escribis, 1.1, 50, 42], [T.listo + 0.2, 1, 50, 50]]} /> :
    t >= T.ademas && t < T.estoy ? <PanelRevendedor t={t} guion={PANEL} desde={T.ademas - 1} /> :
    null;
  return (
    <AbsoluteFill style={{background: COLOR.negro}}>
      {CLIPS.map(([archivo, desde, hasta, corte, vel = 1], k) => (
        <Sequence key={k} from={cuadro(desde)} durationInFrames={Math.max(1, cuadro(hasta) - cuadro(desde))}>
          <OffthreadVideo src={staticFile(`crudos/${archivo}.mp4`)} startFrom={cuadro(corte)} playbackRate={vel} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        </Sequence>
      ))}
      {FOTOS.map(([archivo, desde, hasta]) => (t >= desde && t < hasta ? <Foto key={archivo} t={t} archivo={archivo} desde={desde} hasta={hasta} /> : null))}
      {t >= T.porque && t < T.fabrico ? <Ranking t={t} mas={T.cuantas} arriba={T.arriba} clientes={T.vende} /> : null}
      {t >= T.estoy && t < T.actualmente ? <Precio t={t} /> : null}
      {pantalla ? <PantallaSegura>{pantalla}</PantallaSegura> : null}
      {t >= T.placas && t < T.compra ? <Direccion t={t} /> : null}
      {t >= T.compra ? <Guia t={t} /> : null}
      <Destellos destellos={[{en: T.vida, color: 'verde'}, {en: T.listo, color: 'verde'}]} />
      <Subtitulos
        palabras={SUBS}
        doradas={['reseña', 'tiempo', 'apoya', 'vida', 'arriba', 'vende', 'fabrico', 'programadas', 'desactivadas', 'QR', 'nombre', 'listo', 'sencillo', 'panel', 'números', 'pago', 'confianza', 'guía']}
        alturas={[
          {desde: T.porque, hasta: T.fabrico, y: 1640}, // debajo del ranking
          {desde: 0, hasta: T.perfil, y: 1500},
          {desde: T.perfil, hasta: T.tanto, y: SUBS_PANTALLA},
          {desde: T.tanto, hasta: T.ademas, y: 1500},
          {desde: T.ademas, hasta: T.estoy, y: SUBS_PANTALLA},
          {desde: T.estoy, hasta: T.placas, y: 1500},
          {desde: T.placas, hasta: 999, y: 1400},
        ]}
      />
      <Audio src={staticFile('crudos/69-voz.wav')} />
      <Sonidos sonidos={SONIDOS} />
    </AbsoluteFill>
  );
};
