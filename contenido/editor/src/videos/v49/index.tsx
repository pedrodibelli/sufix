// #49 · "El bodegón: ¿cuántas tiene 18 días después?" (21/10/2026). La adivinanza de las heladerías (#07, 29.000 vistas)
// y la estructura del #14 (que quedó sin subir porque su 55 → 110 no era real), con el CASO REAL de La Casa del Pueblo
// Bodegón: el dueño dio permiso para mostrar sus números (Pedro, 20/10/2026). 553 reseñas el día que compró (2/10,
// Seguimiento ROI) y 609 el 20/10 (lo contó Pedro; el Sheet medía 608 el 19/10): +56 en 18 días.
// Voz genérica (es-AR-TomasNeural) hasta la de Pedro: node voz.mjs 49 <audio>, y todo se acomoda solo.
// · "Este bodegón tenía 553…" la ficha con 553 grande (el cuadro 0 hace de portada).
// · "Le puse un exhibidor y una placa" las fotos del bodegón: el exhibidor en la barra y la placa en la mesa.
// · "¿Cuántas tiene 18 días después? Comentá tu número" la ficha, el reloj de 3 s y la respuesta: 609, +56 en 18 días.
// · "El cliente apoya el celu…" el toque NFC entero (47-nfc) · "A los 30 días le mando…" las mediciones, sobre el
//   mismo bodegón desenfocado · "¿Tenés un local?…" la pila de placas con QR y el cierre.
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import subs from '../../../public/subs/49.json';
import {Camara} from '../../coloz/Camara';
import {Destellos} from '../../coloz/Clima';
import {FPS, FichaLocal, Fondo, RelojAdivina, Rotulo, TituloGancho, frena, mezcla, pulso, rampa, resorte, ticsReloj} from '../../coloz/escena';
import {GuiaTikTok} from '../../coloz/GuiaTikTok';
import {lector} from '../../coloz/guion';
import {COLOR, FUENTE, cargarFuente} from '../../coloz/marca';
import {Sonidos} from '../../coloz/Sonidos';
import {Subtitulos, type Palabra} from '../../coloz/Subtitulos';
import {Textos} from '../../coloz/Textos';
import type {Sonido, Texto, Toma} from '../../coloz/tipos';

cargarFuente();

const PALABRAS = subs as Palabra[];
const {dice, termina, estimado} = lector(PALABRAS, '49');
const CON_VOZ = !estimado;

const T = {
  n553: dice('553'),
  le: dice('le') - 0.05, // corte a la barra
  una: dice('una') - 0.05, // la placa en la mesa
  cuantas: dice('¿cuántas?') - 0.05, // vuelve la ficha
  comenta: dice('comentá'),
  n609: dice('609'),
  n56: dice('56'),
  dias18b: dice('18', 2),
  el: dice('el') - 0.05, // el toque NFC
  y: dice('y', 3) - 0.05, // "Y el dueño no lo tiene que adivinar": las mediciones
  n30: dice('30'),
  tenes: dice('¿tenés') - 0.05, // la pila y el cierre
  pedi: dice('pedí'),
  fin: termina('coloznfc.com.'),
};
export const DURACION_49 = Math.round((T.fin + 1.4) * FPS) / FPS;
const CHICHARRA = T.n609 - 0.43;
const RELOJ = CHICHARRA - 3;
const cuadro = (s: number) => Math.round(s * FPS);
// En 47-nfc el celu toca la placa a los 2,13 s y la reseña aparece a los 2,82 (en el archivo).
const NFC_DESDE = 0.6;
const NFC_VEL = 1.15;
const TOQUE = T.el + (2.13 - NFC_DESDE) / NFC_VEL;
const RESENA = T.el + (2.82 - NFC_DESDE) / NFC_VEL;

const CLIPS: [string, number, number, number, number?][] = [
  ['11-barra.jpg', T.le, T.una, 0],
  ['11-mesa-cerca.jpg', T.una, T.cuantas, 0],
  ['47-nfc', T.el, T.y, NFC_DESDE, NFC_VEL],
  ['45-pila', T.tenes, 999, 0.4],
];
const TOMAS: Toma[] = [
  {desde: T.le, hasta: T.una, zoom: [1.2, 1.08], foco: [50, 55], efecto: 'entrada'},
  {desde: T.una, hasta: T.cuantas, zoom: [1.06, 1.16], foco: [50, 60], efecto: 'latigazo', lado: 'der'},
  {desde: T.el, hasta: T.el + 0.3, zoom: [1.2, 1.05], foco: [48, 68], efecto: 'entrada'},
  {desde: T.el + 0.3, hasta: RESENA, zoom: [1.05, 1.12], foco: [48, 68], efecto: 'suave'},
  {desde: RESENA, hasta: T.y, zoom: [1.12, 1.2], foco: [48, 68], efecto: 'golpe'},
  {desde: T.tenes, hasta: T.tenes + 0.3, zoom: [1.18, 1.04], foco: [50, 55], efecto: 'entrada'},
  {desde: T.tenes + 0.3, hasta: 999, zoom: [1.04, 1.12], foco: [50, 55], efecto: 'suave'},
];

const SONIDOS: Sonido[] = [
  {en: T.n553 - 0.03, sfx: 'tun', vol: 0.35},
  {en: T.le, sfx: 'whoosh', vol: 0.32},
  {en: T.una, sfx: 'whip', vol: 0.3},
  {en: T.cuantas, sfx: 'chasquido', vol: 0.38},
  ...ticsReloj(RELOJ).map((en): Sonido => ({en, sfx: 'tic', vol: 0.5})),
  {en: CHICHARRA, sfx: 'chicharra', vol: 0.42},
  {en: T.n609 + 0.6, sfx: 'cha-ching', vol: 0.42},
  {en: T.n56, sfx: 'ding', vol: 0.32},
  {en: T.el, sfx: 'zoom', vol: 0.3},
  {en: TOQUE, sfx: 'mouse-click', vol: 0.55},
  {en: RESENA, sfx: 'ding', vol: 0.32},
  {en: T.y, sfx: 'whoosh', vol: 0.16},
  {en: T.n30, sfx: 'tun', vol: 0.35},
  {en: T.tenes, sfx: 'obturador', vol: 0.3},
];

// Sin subtítulo lo que ya está escrito en grande: el 553, la pregunta y "Comentá tu número" (el reloj), el +56 y el cierre.
const TEXTOS: Texto[] = [{desde: T.pedi - 0.05, hasta: 999, texto: 'Pedí el tuyo en *coloznfc.com*', estilo: 'cierre', y: 1455}];
const ESCRITO: [number, number][] = [
  [T.n553 - 0.01, T.le],
  [T.cuantas, T.n609 + 0.01],
  [T.n56 - 0.01, T.el],
  [T.pedi - 0.05, 999],
];
const SUBS = PALABRAS.filter((w) => {
  const s = w.startMs / 1000;
  return !ESCRITO.some(([a, b]) => s >= a && s < b);
});

// La ficha y la adivinanza: antes de las fotos (553) y después (el reloj y 609).
const Animacion: React.FC<{t: number}> = ({t}) => {
  const respondio = t >= T.n609;
  const resenas = Math.round(mezcla(553, 609, rampa(t, T.n609 - 0.05, T.n609 + 0.6, frena)));
  const puntaje = mezcla(4.5, 4.6, rampa(t, T.n609, T.n609 + 0.6, frena));
  const suma = Math.round(56 * rampa(t, T.n56 - 0.05, T.n56 + 0.5, frena));
  const antes = t < T.le;
  const late = 0.03 * Math.max(...[0, 1, 2].map((k) => pulso(t, RELOJ + k, 0.3)));
  return (
    <AbsoluteFill>
      <Fondo t={t} tono={respondio ? 'dorado' : 'azul'} />
      <FichaLocal
        x={55}
        y={380}
        sello="CASO REAL"
        nombre="La Casa del Pueblo"
        rubro="Bodegón · Ingeniero Maschwitz"
        puntaje={puntaje}
        resenas={resenas}
        enfasisResenas={Math.max(antes ? resorte(t, T.n553, 10, 200) : 0, respondio ? resorte(t, T.n609, 10, 200) : 0)}
        colorResenas={respondio ? COLOR.verde : COLOR.dorado}
        colorPuntaje={COLOR.verde}
        escala={1 + late + 0.04 * pulso(t, T.n609, 0.5)}
      />
      {antes ? (
        <>
          <Rotulo y={880} tam={250} color={COLOR.dorado} p={1} borde={18}>
            553
          </Rotulo>
          <Rotulo y={1150} tam={66} p={1}>
            RESEÑAS EN GOOGLE
          </Rotulo>
        </>
      ) : null}
      {!antes && !respondio ? (
        <Rotulo y={880} tam={190} p={resorte(t, T.cuantas + 0.1, 11, 220)} borde={18}>
          553 → <span style={{color: COLOR.dorado}}>?</span>
        </Rotulo>
      ) : null}
      {respondio ? (
        <>
          <Rotulo y={900} tam={240} color={COLOR.verde} p={resorte(t, T.n56 - 0.05, 10, 220)} borde={18}>
            +{suma}
          </Rotulo>
          {t >= T.dias18b - 0.05 ? (
            <Rotulo y={1150} tam={74} color={COLOR.dorado} p={resorte(t, T.dias18b - 0.05, 11, 220)} giro={-2}>
              RESEÑAS EN 18 DÍAS
            </Rotulo>
          ) : null}
        </>
      ) : null}
      {t < CHICHARRA + 0.3 ? (
        <TituloGancho
          t={t}
          sale={CHICHARRA + 0.1}
          y={150}
          renglones={[
            {texto: '¿CUÁNTAS TIENE', tam: 92},
            {texto: '18 DÍAS DESPUÉS?', tam: 104, dorado: true},
          ]}
        />
      ) : null}
      {t >= RELOJ - 0.04 && t < CHICHARRA + 0.3 ? <RelojAdivina t={t} chicharra={CHICHARRA} y={1180} pregunta={<>COMENTÁ <span style={{color: COLOR.dorado}}>TU NÚMERO</span></>} /> : null}
    </AbsoluteFill>
  );
};

// "A los 30 días le mando cuántas sumó": las tres mediciones del seguimiento sobre el mismo bodegón, desenfocado.
const PASTILLAS = ['30 días', '60 días', '90 días'];
const Mediciones: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill>
    <Img
      src={staticFile('crudos/11-mesas.jpg')}
      style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(34px) brightness(0.42) saturate(1.15)', transform: 'scale(1.18)'}}
    />
    <div style={{position: 'absolute', left: 75, width: 930, top: 780, display: 'flex', justifyContent: 'space-between'}}>
      {PASTILLAS.map((dias, k) => {
        const p = resorte(t, T.y + 0.25 + k * 0.12, 12, 230);
        const es30 = k === 0 && t >= T.n30 - 0.05;
        return (
          <div
            key={k}
            style={{
              width: 290,
              height: 124,
              boxSizing: 'border-box',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: es30 ? COLOR.dorado : 'rgba(14,14,12,0.9)',
              border: `3px solid ${COLOR.dorado}`,
              borderRadius: 62,
              fontFamily: FUENTE,
              fontWeight: 800,
              fontSize: 58,
              color: es30 ? COLOR.negro : '#FFFFFF',
              opacity: Math.min(1, p * 2),
              transform: `translateY(${(1 - p) * 30}px) scale(${(0.85 + 0.15 * p) * (1 + 0.1 * (k === 0 ? pulso(t, T.n30, 0.5) : 0))})`,
            }}
          >
            {dias}
          </div>
        );
      })}
    </div>
  </AbsoluteFill>
);

const video: React.CSSProperties = {width: '100%', height: '100%'};

export const V49: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const enAnimacion = t < T.le || (t >= T.cuantas && t < T.el);
  return (
    <AbsoluteFill style={{backgroundColor: COLOR.negro}}>
      <Camara tomas={TOMAS}>
        {CLIPS.map(([archivo, desde, hasta, corte, vel = 1], k) => (
          <Sequence key={k} from={cuadro(desde)} durationInFrames={cuadro(Math.min(hasta, DURACION_49)) - cuadro(desde)}>
            {archivo.endsWith('.jpg') ? (
              <Img src={staticFile(`crudos/${archivo}`)} style={{...video, objectFit: 'cover'}} />
            ) : (
              <OffthreadVideo src={staticFile(`crudos/${archivo}.mp4`)} startFrom={cuadro(corte)} playbackRate={vel} muted style={video} />
            )}
          </Sequence>
        ))}
      </Camara>
      {enAnimacion ? <Animacion t={t} /> : t >= T.y && t < T.tenes ? <Mediciones t={t} /> : null}
      <Destellos
        destellos={[
          {en: T.le, color: 'blanco'},
          {en: CHICHARRA, color: 'rojo'},
          {en: T.n609 + 0.6, color: 'verde'},
          {en: RESENA, color: 'verde'},
        ]}
      />
      <Subtitulos
        palabras={SUBS}
        doradas={['bodegón', 'exhibidor', 'placa', 'número', 'nuevas', 'celu', 'adivinar', '30', 'local']}
        alturas={[
          {desde: 0, hasta: T.le, y: 1500},
          {desde: T.le, hasta: T.cuantas, y: 1640},
          {desde: T.cuantas, hasta: T.el, y: 1560},
          {desde: T.el, hasta: T.y, y: 480}, // arriba: abajo están la placa y el celu
          {desde: T.y, hasta: T.tenes, y: 1180},
          {desde: T.tenes, hasta: DURACION_49 + 1, y: 1680}, // debajo de la pila
        ]}
      />
      <Textos textos={TEXTOS} />
      {CON_VOZ ? <Audio src={staticFile('crudos/49-voz.wav')} /> : null}
      <Sonidos sonidos={SONIDOS} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};
