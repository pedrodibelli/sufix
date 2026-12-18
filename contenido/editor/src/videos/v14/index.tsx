// ⚠️ NO SUBIR ASÍ (13/10/2026, a la noche). El "55 → 110" NO es de un cliente: es el número de muestra que Pedro
// puso en la web antes de vender (web/ESTADO-PROYECTO.md, 24/9/2026), y en el Sheet ningún cliente arrancó con 55.
// Este video lo dice como "caso real": fue un error de Claude al armarlo. Hay que rehacerlo con un caso de verdad
// (el bodegón: 553 reseñas y 4,5 el 2/10/2026; 580 y 4,6 el 12/10/2026) y la voz nueva. La foto de su barra ya está
// en public/crudos/14-barra.jpg. Lo de abajo es como se armó:
// #14 · "55 en una semana" (13/10/2026). Para dueños de locales: la prueba más fuerte que tiene Pedro, el caso real
// que ya está publicado en la tienda ("Caso real de un cliente de Coloz NFC"): en toda su historia el local había
// juntado 55 reseñas, y en menos de una semana sumó otras 55; pasó de 4,6 a 4,8. NO se nombra al cliente ni se
// muestra su local: la ficha dice "CASO REAL" y "Un cliente de Coloz NFC". Lleva el aviso de siempre: no pasa
// siempre así (depende de cuánta gente entra y de que alguien lo ofrezca). No promete una cantidad.
// Adivinanza con el reloj del #07. Las tomas: la del escritorio y la fila del #07 y la placa del #09 (09-demo: no usar
// el tramo de 3,6 a 7,4 s).
// Pedro cambió el texto al ponerle la voz (13/10/2026): la pregunta pasó a "Adivinen cuántas sumó en tan solo una
// semana" y sumó el final, "Acercan el celu al cartel y listo. Dejan la reseña en menos de 5 segundos": va con las
// tomas del celu sobre el exhibidor (las del cierre del #12) y recién después el cartel.
// Los tiempos salen de las palabras (public/subs/14.json): mientras no llegue la voz, los de `node sintetizar.mjs 14`.
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import subs from '../../../public/subs/14.json';
import {Camara} from '../../coloz/Camara';
import {Destellos} from '../../coloz/Clima';
import {Etiqueta, FPS, FichaLocal, Fondo, RelojAdivina, Rotulo, TituloGancho, frena, mezcla, pulso, rampa, resorte, ticsReloj} from '../../coloz/escena';
import {GuiaTikTok} from '../../coloz/GuiaTikTok';
import {lector} from '../../coloz/guion';
import {COLOR, FUENTE, cargarFuente} from '../../coloz/marca';
import {Sonidos} from '../../coloz/Sonidos';
import {Subtitulos, type Palabra} from '../../coloz/Subtitulos';
import {Textos} from '../../coloz/Textos';
import type {Sonido, Texto, Toma} from '../../coloz/tipos';

cargarFuente();

const PALABRAS = subs as Palabra[];
const {dice, termina, estimado} = lector(PALABRAS, '14');
const CON_VOZ = !estimado; // suena public/crudos/14-voz.wav cuando los tiempos ya son los de la voz (node voz.mjs 14)

const T = {
  n55: dice('55'),
  historia: dice('toda'),
  deje: dice('dejé') - 0.2, // corte al producto en el mostrador
  cuantas: dice('adivinen') - 0.1, // vuelve la ficha, con la semana vacía
  semana: dice('semana'),
  mas55: dice('55', 2), // la respuesta
  de55: dice('55', 3),
  a110: dice('110'),
  v46: dice('4,6'),
  v48: dice('4,8'),
  menos: dice('menos'),
  magia: dice('no') - 0.08, // corte a la placa
  contentos: dice('contentos'),
  solo: dice('solo', 2) - 0.05, // la reseña publicada (el primer "solo" es "tan solo una semana")
  noPasa: dice('no', 2) - 0.08, // el aviso
  gente: dice('gente'),
  alguien: dice('alguien'),
  pero: dice('pero') - 0.05, // corte al producto parado en el escritorio
  acercan: dice('acercan') - 0.08, // el celu se acerca al exhibidor
  dejan: dice('dejan') - 0.08, // la publica
  fin: termina('segundos'),
};
const B2 = Math.min(T.acercan + 0.9, T.dejan - 0.5); // se abre la reseña
const CIERRE = T.fin + 0.3; // corte a la fila de piezas, con el cartel
export const DURACION_14 = Math.round((CIERRE + 2.9) * FPS) / FPS;
const CHICHARRA = T.mas55 - 0.43;
const RELOJ = CHICHARRA - 3;
const cuadro = (s: number) => Math.round(s * FPS);

// La toma de la placa: el celu la lee en 2,93 y la reseña se publica en 8,57.
const DEMO_1 = 2.93 - (T.contentos + 0.3 - T.magia);
const DEMO_2 = 7.5;
if (DEMO_1 < 0.2 || DEMO_1 + (T.solo - T.magia) > 3.55) throw new Error(`#14: con estos tiempos la toma de la placa muestra un tramo que no se puede usar (${DEMO_1.toFixed(2)})`);

const CLIPS: [string, number, number, number][] = [
  ['14-barra.jpg', T.deje, T.cuantas, 0], // la foto del exhibidor en la barra (Pedro, 13/10/2026: la toma de antes mostraba el cartel muy abajo)
  ['09-demo', T.magia, T.solo, DEMO_1],
  ['09-demo', T.solo, T.noPasa, DEMO_2],
  ['07-a', T.pero, T.acercan, 3],
  ['07-b1', T.acercan, B2, 0.5],
  ['07-b2', B2, T.dejan, 0.3],
  ['07-c', T.dejan, CIERRE, 0.5],
  ['07-d', CIERRE, DURACION_14, 0.3],
];
const TOMAS: Toma[] = [
  {desde: T.deje, hasta: T.cuantas, zoom: [1.12, 1.3], foco: [52, 70], efecto: 'entrada'}, // un zoom lento hacia el exhibidor, para que la foto no quede quieta
  {desde: T.magia, hasta: T.solo, zoom: [1.3, 1.12], foco: [62, 40], efecto: 'entrada'},
  {desde: T.solo, hasta: T.noPasa, zoom: [1.5, 1.62], foco: [78, 52], efecto: 'latigazo'},
  {desde: T.pero, hasta: T.acercan, zoom: [1.25, 1.38], foco: [42, 50], efecto: 'entrada'},
  {desde: T.acercan, hasta: B2, zoom: [1, 1.25], foco: [100, 62], efecto: 'latigazo'},
  {desde: B2, hasta: T.dejan, zoom: [1.78, 1.6], foco: [100, 62], efecto: 'entrada'},
  {desde: T.dejan, hasta: CIERRE, zoom: [1.6, 1.66], foco: [100, 62]},
  {desde: CIERRE, hasta: DURACION_14 + 0.1, zoom: [1.16, 1.02], efecto: 'entrada'},
];

const DIAS = Array.from({length: 7}, (_, k) => T.mas55 + 0.08 + k * 0.09); // la semana se pinta con la respuesta

const SONIDOS: Sonido[] = [
  {en: T.n55, sfx: 'chasquido', vol: 0.4},
  {en: T.deje, sfx: 'fahhh', vol: 0.45}, // el producto
  {en: T.cuantas, sfx: 'whip', vol: 0.35},
  ...ticsReloj(RELOJ).map((en): Sonido => ({en, sfx: 'tic', vol: 0.5})),
  {en: CHICHARRA, sfx: 'chicharra', vol: 0.42},
  ...DIAS.map((en): Sonido => ({en, sfx: 'mouse-click', vol: 0.25})),
  {en: T.mas55 + 0.7, sfx: 'cha-ching', vol: 0.45},
  {en: T.a110, sfx: 'ding', vol: 0.35},
  {en: T.v48, sfx: 'ding', vol: 0.35},
  {en: T.menos, sfx: 'vine-boom', vol: 0.4},
  {en: T.magia, sfx: 'zoom', vol: 0.35},
  {en: T.magia + (2.93 - DEMO_1), sfx: 'mouse-click', vol: 0.6}, // el celu lee la placa
  {en: T.solo, sfx: 'whip', vol: 0.4},
  {en: T.solo + (8.57 - DEMO_2), sfx: 'ding', vol: 0.45}, // reseña publicada
  {en: T.noPasa, sfx: 'woosh-grave', vol: 0.4},
  {en: T.gente, sfx: 'chasquido', vol: 0.4},
  {en: T.alguien, sfx: 'chasquido', vol: 0.4},
  {en: T.pero, sfx: 'whoosh', vol: 0.4},
  {en: T.acercan, sfx: 'whip', vol: 0.4},
  {en: T.acercan + 0.19, sfx: 'mouse-click', vol: 0.6}, // el celu lee el exhibidor
  {en: B2, sfx: 'chasquido', vol: 0.4},
  {en: T.dejan + 0.86, sfx: 'ding', vol: 0.45}, // reseña enviada
  {en: CIERRE, sfx: 'obturador', vol: 0.38},
  {en: CIERRE, sfx: 'transicion', vol: 0.32},
];

const TEXTOS: Texto[] = [{desde: CIERRE + 0.15, hasta: DURACION_14, texto: 'Pedí la tuya en *coloznfc.com*', estilo: 'cierre', y: 1455}];

const Animacion: React.FC<{t: number}> = ({t}) => {
  const respondio = t >= T.mas55;
  // Los números de la ficha: 55 y 4,6 hasta la respuesta; después suben a 110 y 4,8 cuando la voz lo dice.
  const resenas = Math.round(mezcla(55, 110, rampa(t, T.a110 - 0.05, T.a110 + 0.5, frena)));
  const puntaje = mezcla(4.6, 4.8, rampa(t, T.v48 - 0.05, T.v48 + 0.35, frena));
  const suma = Math.round(55 * rampa(t, T.mas55, T.mas55 + 0.65, frena));
  const antes = 1 - rampa(t, T.deje - 0.15, T.deje); // lo de la primera parte
  const late = (desfase: number) => 0.03 * Math.max(...[0, 1, 2].map((k) => pulso(t, RELOJ + k + desfase, 0.3)));
  return (
    <AbsoluteFill>
      <Fondo t={t} tono={respondio ? 'dorado' : 'azul'} />
      <FichaLocal
        x={55}
        y={620}
        nombre="Un cliente de Coloz"
        rubro=""
        sello="CASO REAL"
        detalle="Los números de su ficha de Google"
        puntaje={puntaje}
        resenas={resenas}
        enfasisResenas={Math.max(resorte(t, T.n55, 10, 200) * (respondio ? 0 : 1), resorte(t, T.a110, 10, 200))}
        enfasisPuntaje={resorte(t, T.v48, 10, 200)}
        colorResenas={respondio ? COLOR.verde : COLOR.dorado}
        colorPuntaje={COLOR.verde}
        escala={1 + late(0) + 0.04 * pulso(t, T.a110, 0.5) + 0.04 * pulso(t, T.v48, 0.5)}
      />

      {/* Antes: 55 en toda su historia. */}
      {t < T.deje ? (
        <AbsoluteFill style={{opacity: antes}}>
          <Rotulo y={1000} tam={230} color={COLOR.dorado} p={resorte(t, T.n55, 10, 220)} borde={18}>
            55
          </Rotulo>
          <Rotulo y={1240} tam={64} p={resorte(t, T.historia - 0.2, 12, 200)}>
            RESEÑAS EN TODA SU HISTORIA
          </Rotulo>
        </AbsoluteFill>
      ) : null}

      {/* La semana: siete días que se pintan de verde con la respuesta. */}
      {t >= T.cuantas ? (
        <>
          {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, k) => {
            const p = resorte(t, T.cuantas + 0.05 + k * 0.04, 13, 220);
            const lleno = resorte(t, DIAS[k], 11, 260);
            return (
              <div key={k} style={{position: 'absolute', left: 79 + k * 134, top: 950, width: 118, height: 118, borderRadius: 24, background: lleno > 0.05 ? 'rgba(74,222,128,0.22)' : 'rgba(20,22,28,0.92)', border: `3px solid ${lleno > 0.05 ? COLOR.verde : 'rgba(255,255,255,0.2)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FUENTE, fontWeight: 800, fontSize: 58, color: lleno > 0.05 ? COLOR.verde : '#FFFFFF', opacity: Math.min(1, p * 2.5), transform: `scale(${(0.7 + 0.3 * p) * (1 + 0.12 * pulso(t, DIAS[k], 0.3) + 0.08 * pulso(t, T.menos, 0.5))})`}}>
                {d}
              </div>
            );
          })}
          {respondio ? (
            <>
              <Rotulo y={380} tam={128} color={COLOR.dorado} p={resorte(t, T.mas55 + 0.1, 11, 220)} giro={-2} borde={16}>
                CASO REAL
              </Rotulo>
              <Rotulo y={1130} tam={230} color={COLOR.verde} p={resorte(t, T.mas55, 10, 220)} borde={18}>
                +{suma}
              </Rotulo>
              {t >= T.menos ? (
                <Rotulo y={1380} tam={62} color={COLOR.dorado} p={resorte(t, T.menos, 11, 220)} giro={-2}>
                  EN MENOS DE UNA SEMANA
                </Rotulo>
              ) : null}
            </>
          ) : null}
        </>
      ) : null}

      {t < CHICHARRA + 0.3 ? (
        <TituloGancho
          t={t}
          sale={CHICHARRA + 0.1}
          late={T.cuantas + 0.3}
          renglones={[
            {texto: '¿CUÁNTAS SUMÓ', tam: 100},
            {texto: 'EN UNA SEMANA?', tam: 118, dorado: true},
          ]}
        />
      ) : null}
      {t >= RELOJ - 0.04 && t < CHICHARRA + 0.3 ? <RelojAdivina t={t} chicharra={CHICHARRA} y={1150} pregunta={<>COMENTÁ <span style={{color: COLOR.dorado}}>TU NÚMERO</span></>} /> : null}
    </AbsoluteFill>
  );
};

// El aviso: no pasa siempre así.
const Aviso: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill>
    <Fondo t={t} tono="azul" />
    <Rotulo y={400} tam={92} p={resorte(t, T.noPasa + 0.05, 12, 200)}>
      NO PASA <span style={{color: COLOR.dorado}}>SIEMPRE</span> ASÍ
    </Rotulo>
    <Rotulo y={600} tam={60} color="#C4C7C5" p={resorte(t, T.noPasa + 0.5, 12, 200)}>
      DEPENDE DE
    </Rotulo>
    {t >= T.gente - 0.25 ? <Etiqueta y={720} texto="🚶 CUÁNTA GENTE ENTRA" marca="nada" p={resorte(t, T.gente - 0.25, 11, 220)} tam={60} giro={-1.5} /> : null}
    {t >= T.alguien - 0.1 ? <Etiqueta y={890} texto="🗣️ QUE ALGUIEN LO OFREZCA" marca="nada" p={resorte(t, T.alguien - 0.1, 11, 220)} tam={60} giro={1.5} /> : null}
  </AbsoluteFill>
);

const video: React.CSSProperties = {width: '100%', height: '100%'};

export const V14: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const enAnimacion = t < T.deje || (t >= T.cuantas && t < T.magia);
  return (
    <AbsoluteFill style={{backgroundColor: COLOR.negro}}>
      <Camara tomas={TOMAS}>
        {CLIPS.map(([archivo, desde, hasta, corte], k) => (
          <Sequence key={k} from={cuadro(desde)} durationInFrames={cuadro(hasta) - cuadro(desde)}>
            {archivo.endsWith('.jpg') ? <Img src={staticFile(`crudos/${archivo}`)} style={{...video, objectFit: 'cover'}} /> : <OffthreadVideo src={staticFile(`crudos/${archivo}.mp4`)} startFrom={cuadro(corte)} muted style={video} />}
          </Sequence>
        ))}
      </Camara>
      {enAnimacion ? <Animacion t={t} /> : t >= T.noPasa && t < T.pero ? <Aviso t={t} /> : null}
      <Destellos
        destellos={[
          {en: T.deje, color: 'blanco'},
          {en: CHICHARRA, color: 'rojo'},
          {en: T.mas55 + 0.7, color: 'verde'},
          {en: T.magia, color: 'blanco'},
          {en: T.solo + (8.57 - DEMO_2), color: 'verde'},
          {en: T.dejan + 0.86, color: 'verde'},
        ]}
      />
      <Subtitulos
        palabras={PALABRAS}
        doradas={['55', 'historia', 'esto', 'semana', '110', '4,8', 'magia', 'contentos', 'fácil', 'siempre', 'atajo', 'listo', 'segundos']}
        alturas={[
          {desde: 0, hasta: T.deje, y: 1470},
          {desde: T.deje, hasta: T.cuantas, y: 1640},
          {desde: T.cuantas, hasta: T.magia, y: 1590},
          {desde: T.magia, hasta: T.solo, y: 440},
          {desde: T.solo, hasta: T.noPasa, y: 1490},
          {desde: T.noPasa, hasta: T.pero, y: 1300},
          {desde: T.pero, hasta: T.acercan, y: 440},
          {desde: T.acercan, hasta: DURACION_14 + 1, y: 1610},
        ]}
      />
      <Textos textos={TEXTOS} />
      {CON_VOZ ? <Audio src={staticFile('crudos/14-voz.wav')} /> : null}
      <Sonidos sonidos={SONIDOS} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};
