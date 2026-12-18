// #48 · "Día 3" (21/10/2026). La serie Día 1 / Día 2 (las dos que más anduvieron): de corrido, humor autocrítico, la voz
// cuenta lo que se ve. Lo filmado: el embalaje de las 3 placas de la tía (IMG_4442 a 4447, 21/10/2026, con la tienda en el
// monitor), en orden y sin cortar ninguna toma: cada una entra entera en su frase, acelerada si sobra (memoria "demo sin
// cortes"). El QR de las placas queda a la vista (Pedro, 21/10/2026). Voz genérica (es-AR-TomasNeural) hasta que Pedro
// ponga la de Valentino o la suya: node voz.mjs 48 <audio>, y todo se acomoda solo.
// Pocos efectos (Pedro: "no pongas efectos donde no deberías"): el título del arranque, un sonido por corte, el número
// de reseñas y un solo meme ("Totalmente").
import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import subs from '../../../public/subs/48.json';
import {Camara} from '../../coloz/Camara';
import {FPS, Rotulo, TituloGancho, resorte} from '../../coloz/escena';
import {GuiaTikTok} from '../../coloz/GuiaTikTok';
import {lector} from '../../coloz/guion';
import {COLOR, cargarFuente} from '../../coloz/marca';
import {Sonidos} from '../../coloz/Sonidos';
import {Subtitulos, type Palabra} from '../../coloz/Subtitulos';
import type {Sonido, Toma} from '../../coloz/tipos';

cargarFuente();

const PALABRAS = subs as Palabra[];
const {dice, termina, estimado} = lector(PALABRAS, '48');
const CON_VOZ = !estimado;

const T = {
  vendi: dice('vendí'),
  aMi: dice('a', 2) - 0.05, // "A mi tía": la negra se apoya en el plástico
  tiene: dice('tiene') - 0.05, // "Tiene tres locales": la negra se envuelve
  nepotismo: dice('¿nepotismo?') - 0.05, // la blanca se envuelve
  totalmente: dice('totalmente'),
  mil: dice('5.000'),
  porque: dice('porque') - 0.05, // la pila envuelta y la negra en la mano
  les: dice('porque', 2) - 0.05, // "porque si le falla a mi tía": la pila con la tienda atrás, hasta el final (antes, la negra en la mano con "les puse el chip más grande")
  fin: termina('tuya.'),
};
export const DURACION_48 = Math.round((T.fin + 1.0) * FPS) / FPS;
const cuadro = (s: number) => Math.round(s * FPS);

// Cada toma entera en su tramo: [archivo, dura, desde, hasta]. La velocidad sale sola (dura / tramo).
const CLIPS: [string, number, number, number][] = [
  ['48-a', 3.2, 0, T.aMi],
  ['48-b', 2.97, T.aMi, T.tiene],
  ['48-c', 2.1, T.tiene, T.nepotismo],
  ['48-d', 7.93, T.nepotismo, T.porque],
  ['48-e', 7.5, T.porque, T.les],
  ['48-f', 10.43, T.les, DURACION_48],
];
const TOMAS: Toma[] = CLIPS.flatMap(([, , desde, hasta], k): Toma[] =>
  k === 0
    ? [{desde, hasta, zoom: [1.08, 1.0], foco: [50, 60], efecto: 'suave'}]
    : [
        {desde, hasta: desde + 0.3, zoom: [1.16, 1.03], foco: [50, 60], efecto: 'entrada'},
        {desde: desde + 0.3, hasta, zoom: [1.03, 1.1], foco: [50, 60], efecto: 'suave'},
      ],
);

const SONIDOS: Sonido[] = [
  {en: T.aMi, sfx: 'whoosh', vol: 0.3},
  {en: T.tiene, sfx: 'chasquido', vol: 0.38},
  {en: T.nepotismo, sfx: 'whip', vol: 0.3},
  {en: T.totalmente, sfx: 'vine-boom', vol: 0.35}, // el único meme
  {en: T.mil - 0.03, sfx: 'tun', vol: 0.35}, // el número
  {en: T.porque, sfx: 'zoom', vol: 0.28},
  {en: T.les, sfx: 'obturador', vol: 0.3},
];

// El número va grande: no se repite como subtítulo.
const SUBS = PALABRAS.filter((w) => w.startMs / 1000 >= T.aMi - 0.8 && Math.abs(w.startMs / 1000 - T.mil) > 0.01);

const video: React.CSSProperties = {width: '100%', height: '100%'};

export const V48: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const numero = resorte(t, T.mil - 0.05, 9, 240);
  return (
    <AbsoluteFill style={{backgroundColor: COLOR.negro}}>
      <Camara tomas={TOMAS}>
        {CLIPS.map(([archivo, dura, desde, hasta], k) => {
          const tramo = Math.min(hasta, DURACION_48) - desde;
          return (
            <Sequence key={k} from={cuadro(desde)} durationInFrames={cuadro(Math.min(hasta, DURACION_48)) - cuadro(desde)}>
              <OffthreadVideo src={staticFile(`crudos/${archivo}.mp4`)} playbackRate={Math.max(0.85, (dura - 0.05) / tramo)} muted style={video} />
            </Sequence>
          );
        })}
      </Camara>
      {t < T.aMi ? (
        <TituloGancho
          t={t}
          sale={T.aMi}
          y={330}
          renglones={[
            {texto: 'DÍA 3', tam: 170, dorado: true},
            {texto: 'VENDÍ TRES DE UNA', tam: 86, en: T.vendi - 0.08},
          ]}
        />
      ) : null}
      {t >= T.mil - 0.05 && t < T.porque ? (
        <>
          <Rotulo y={330} tam={190} color={COLOR.dorado} p={numero}>
            +5.000
          </Rotulo>
          <Rotulo y={520} tam={70} p={resorte(t, T.mil + 0.25, 11, 220)}>
            RESEÑAS EN GOOGLE
          </Rotulo>
        </>
      ) : null}
      <Subtitulos
        palabras={SUBS}
        doradas={['tía', 'nepotismo', 'google', 'grande', 'deshereda', 'escribime']}
        alturas={[
          {desde: 0, hasta: T.aMi, y: 780}, // sobre el teclado, arriba de la placa en la mano
          {desde: T.aMi, hasta: DURACION_48 + 1, y: 1440}, // abajo, sobre el plástico de burbujas
        ]}
      />
      {CON_VOZ ? <Audio src={staticFile('crudos/48-voz.wav')} /> : null}
      <Sonidos sonidos={SONIDOS} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};
