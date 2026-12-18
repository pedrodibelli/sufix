// #09 · "Una estrella" (13/10/2026). Para dueños de locales, con la fórmula del #07: una adivinanza con los datos a
// la vista, tres segundos de reloj y la respuesta. Dos locales con 5 estrellas, uno con 9 reseñas y otro con 300;
// a los dos les cae una reseña de una estrella: (9 × 5 + 1) / 10 = 4,6 y (300 × 5 + 1) / 301 = 4,99, que Google
// muestra como 5,0. La cuenta es exacta; los locales son inventados y las fichas dicen "EJEMPLO".
// Hasta "Con esto" es animación; después, la toma de la placa (crudos/09-demo.mp4: es la del #02 con el nombre
// del local tapado entre 7,4 y 9,7 s; no usar el tramo de 3,6 a 7,4, donde se lee) y la fila de piezas del #07.
// Los tiempos salen de las palabras (public/subs/09.json). Mientras no llegue la voz son los estimados de
// `node sintetizar.mjs 09`; con la voz: transcribir, alinear, poner CON_VOZ en true y render.
import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import subs from '../../../public/subs/09.json';
import {Camara} from '../../coloz/Camara';
import {Destellos} from '../../coloz/Clima';
import {Burbuja, Estrella, FPS, FichaLocal, Fondo, RelojAdivina, Rotulo, TituloGancho, camino, coma, frena, mezcla, pulso, rampa, resorte, ticsReloj} from '../../coloz/escena';
import {GuiaTikTok} from '../../coloz/GuiaTikTok';
import {lector} from '../../coloz/guion';
import {COLOR, FUENTE, cargarFuente} from '../../coloz/marca';
import {Sonidos} from '../../coloz/Sonidos';
import {Subtitulos, type Palabra} from '../../coloz/Subtitulos';
import {Textos} from '../../coloz/Textos';
import type {Sonido, Texto, Toma} from '../../coloz/tipos';

cargarFuente();

const PALABRAS = subs as Palabra[];
const {dice, termina, estimado, fin: FIN_VOZ} = lector(PALABRAS, '09');
const CON_VOZ = !estimado; // suena public/crudos/09-voz.wav cuando los tiempos ya son los de la voz (node voz.mjs 09)

const T = {
  nueve: dice('9'), // se marca el (9)
  trescientas: dice('300'), // se marca el (300)
  enojado: dice('enojado'), // cae la reseña mala en el primero
  estrella: dice('estrella'), // cae en el segundo
  cual: dice('cuál'),
  responde: dice('el', 3) - 0.25, // se va el título y suben las fichas
  baja: dice('baja'),
  v46: dice('4,6'),
  sigue: dice('sigue'),
  v5: dice('5'),
  misma: dice('mala'),
  cambia: dice('lo') - 0.05, // se van las fichas, entran las estrellas
  cuantas: dice('cuántas'),
  buenas: dice('buenas'),
  solas: dice('y', 3) - 0.05, // el contador de reseñas nuevas
  contento: dice('contento'),
  nunca: dice('nunca'),
  salvo: dice('salvo'),
  esto: dice('esto') - 0.05, // corte a la placa
  apoya: dice('apoya'),
  teDeja: dice('te') - 0.05, // corte: la reseña publicada
  resena: dice('reseña', 2),
  fin: termina('irse'),
};
const CIERRE = T.fin + 0.3; // corte a la fila de piezas
// Pedro le sumó a la voz "Pedí la tuya en coloznfc.com" (13/10/2026): se dice sobre el cartel del cierre, que ya lo
// tiene escrito, así que esas palabras no van como subtítulo (SUBS) y el video dura hasta que termina de decirlo.
export const DURACION_09 = Math.round(Math.max(T.fin + 3.1, FIN_VOZ + 0.9) * FPS) / FPS;
const SUBS = PALABRAS.filter((w) => w.startMs / 1000 < CIERRE);
const CHICHARRA = dice('el', 3) - 0.43; // 0,3 s antes de que vuelva la voz
const RELOJ = CHICHARRA - 3;
const cuadro = (s: number) => Math.round(s * FPS);

// La toma de la placa: en el archivo, el celu la lee en 2,93 y la reseña se publica en 8,57.
const DEMO_1 = 2.93 - (T.apoya + 0.3 - T.esto); // desde dónde arranca el primer pedazo
const DEMO_2 = 8.57 - (T.resena + 0.25 - T.teDeja);
if (DEMO_1 < 0.2 || DEMO_1 + (T.teDeja - T.esto) > 3.55 || DEMO_2 < 7.45) {
  throw new Error(`#09: con estos tiempos la toma de la placa muestra un tramo que no se puede usar (${DEMO_1.toFixed(2)}, ${DEMO_2.toFixed(2)})`);
}

const TOMAS: Toma[] = [
  {desde: T.esto, hasta: T.teDeja, zoom: [1.3, 1.12], foco: [62, 40], efecto: 'entrada'},
  {desde: T.teDeja, hasta: CIERRE, zoom: [1.5, 1.62], foco: [78, 52], efecto: 'latigazo'},
  {desde: CIERRE, hasta: DURACION_09 + 0.1, zoom: [1.16, 1], efecto: 'entrada'},
];

const SONIDOS: Sonido[] = [
  {en: T.nueve, sfx: 'chasquido', vol: 0.35},
  {en: T.trescientas, sfx: 'chasquido', vol: 0.35},
  {en: T.enojado + 0.12, sfx: 'punch', vol: 0.5}, // cae la reseña mala
  {en: T.estrella + 0.12, sfx: 'punch', vol: 0.5},
  ...ticsReloj(RELOJ).map((en): Sonido => ({en, sfx: 'tic', vol: 0.5})),
  {en: CHICHARRA, sfx: 'chicharra', vol: 0.42},
  {en: T.responde, sfx: 'whip', vol: 0.3},
  {en: T.v46 + 0.05, sfx: 'tun', vol: 0.55}, // baja a 4,6
  {en: T.v5 + 0.05, sfx: 'ding', vol: 0.4}, // sigue en 5
  {en: T.misma, sfx: 'mouse-click', vol: 0.3},
  {en: T.cambia, sfx: 'zoom', vol: 0.35}, // entran las estrellas
  {en: T.buenas, sfx: 'cha-ching', vol: 0.35},
  {en: T.solas, sfx: 'woosh-grave', vol: 0.4}, // el contador
  {en: T.nunca, sfx: 'vine-boom', vol: 0.45}, // cero
  {en: T.salvo + 0.1, sfx: 'zoom', vol: 0.35}, // se va a negro
  {en: T.esto, sfx: 'fahhh', vol: 0.5}, // el producto
  {en: T.esto + (2.93 - DEMO_1), sfx: 'mouse-click', vol: 0.6}, // el celu lee la placa
  {en: T.teDeja, sfx: 'whip', vol: 0.4},
  {en: T.teDeja + (8.57 - DEMO_2), sfx: 'ding', vol: 0.45}, // reseña publicada
  {en: CIERRE, sfx: 'obturador', vol: 0.38},
  {en: CIERRE, sfx: 'transicion', vol: 0.32},
];

const TEXTOS: Texto[] = [{desde: CIERRE + 0.15, hasta: DURACION_09, texto: 'Pedí la tuya en *coloznfc.com*', estilo: 'cierre', y: 1455}];

// La reseña de una estrella que le cae a cada local.
const MALA = {inicial: 'M', color: '#8E3A32', autor: 'Marcos D.', estrellas: 1, texto: 'Pésima atención.'};

// Las filas de estrellas: 9 buenas y 1 mala arriba; 300 buenas y 1 mala abajo.
const CHICAS = {columnas: 28, tam: 28, paso: 33, x: 80, y: 905, mala: 153};

const Animacion: React.FC<{t: number}> = ({t}) => {
  // Las dos fichas, a la vista desde el arranque con sus estrellas y sus reseñas. Cuando se va el título, suben.
  const sube = rampa(t, T.responde, T.responde + 0.45);
  const fuera = rampa(t, T.cambia, T.cambia + 0.35);
  const yA = mezcla(610, 420, sube);
  const yB = mezcla(930, 800, sube);
  // En la respuesta se mira de a una: la otra se apaga.
  const soloA = rampa(t, T.baja - 0.25, T.baja) * (1 - rampa(t, T.sigue - 0.3, T.sigue - 0.05));
  const soloB = rampa(t, T.sigue - 0.3, T.sigue - 0.05) * (1 - rampa(t, T.misma - 0.2, T.misma));
  const puntajeA = mezcla(5, 4.6, rampa(t, T.v46 - 0.05, T.v46 + 0.4, frena));
  const tiembla = Math.sin((t - T.v46) * 55) * 14 * pulso(t, T.v46, 0.45);
  // Las reseñas malas: caen sobre la esquina de cada ficha y, en la respuesta, se corren a la izquierda.
  const xMala = mezcla(400, 70, sube);
  const late = (desfase: number) => 0.03 * Math.max(...[0, 1, 2].map((k) => pulso(t, RELOJ + k + desfase, 0.3)));
  const iguales = pulso(t, T.misma, 0.9); // "la reseña mala es la misma": laten las dos

  // Las estrellas.
  const entranGrandes = (k: number) => resorte(t, T.cambia + 0.12 + k * 0.035, 12, 220);
  const entranChicas = (k: number) => rampa(t, T.cuantas - 0.15 + (k / 301) * 0.55, T.cuantas + (k / 301) * 0.55);
  const seVan = rampa(t, T.solas - 0.1, T.solas + 0.2);

  // El contador de reseñas nuevas y los clientes que se van contentos sin escribir.
  const contador = rampa(t, T.solas + 0.05, T.solas + 0.35) * (1 - rampa(t, T.salvo + 0.15, T.salvo + 0.5));
  const cero = pulso(t, T.nunca, 0.7);
  const negro = rampa(t, T.salvo + 0.2, T.esto - 0.06) * 0.95;
  const acerca = camino(t, [[T.salvo, 1], [T.esto, 1.3]]);

  return (
    <AbsoluteFill>
      <Fondo t={t} tono={t > T.solas ? 'rojo' : 'azul'} />
      <AbsoluteFill style={{transform: `scale(${acerca})`, transformOrigin: '50% 45%'}}>
        {t < T.cambia + 0.4 ? (
          <AbsoluteFill style={{transform: `translateX(${-fuera * 1200}px)`}}>
            <FichaLocal
              x={55}
              y={yB}
              nombre="Café del Centro"
              rubro="Cafetería"
              numero={2}
              puntaje={5}
              resenas={300}
              enfasisResenas={resorte(t, T.trescientas, 10, 200)}
              enfasisPuntaje={resorte(t, T.v5, 10, 200) * (1 - rampa(t, T.misma - 0.1, T.misma + 0.2))}
              colorPuntaje={COLOR.verde}
              opacidad={1 - 0.72 * soloA}
              escala={1 + late(0.5) + 0.04 * pulso(t, T.v5, 0.5)}
            />
            <FichaLocal
              x={55 + tiembla}
              y={yA}
              nombre="Café La Esquina"
              rubro="Cafetería"
              numero={1}
              puntaje={puntajeA}
              resenas={9}
              enfasisResenas={resorte(t, T.nueve, 10, 200)}
              enfasisPuntaje={resorte(t, T.v46, 10, 200) * (1 - rampa(t, T.misma - 0.1, T.misma + 0.2))}
              colorPuntaje={COLOR.rojo}
              opacidad={1 - 0.72 * soloB}
              escala={1 + late(0) + 0.05 * pulso(t, T.v46, 0.5)}
            />
            {t >= T.enojado ? (
              <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - 0.72 * soloB, transform: `scale(${1 + 0.07 * iguales})`, transformOrigin: `${xMala + 300}px ${yA + 240}px`}}>
                <Burbuja x={xMala} y={yA + 178} ancho={610} p={resorte(t, T.enojado, 11, 210)} giro={-2.5} {...MALA} />
              </div>
            ) : null}
            {t >= T.estrella ? (
              <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - 0.72 * soloA, transform: `scale(${1 + 0.07 * iguales})`, transformOrigin: `${xMala + 300}px ${yB + 240}px`}}>
                <Burbuja x={xMala} y={yB + 178} ancho={610} p={resorte(t, T.estrella, 11, 210)} giro={2} {...MALA} />
              </div>
            ) : null}
            {/* El resultado, grande, al lado de cada ficha. */}
            {t >= T.v46 - 0.05 ? (
              <Rotulo x={850} y={yA + 150} tam={150} color={COLOR.rojo} p={resorte(t, T.v46 - 0.05, 10, 220)} opacidad={1 - 0.72 * soloB} giro={-4}>
                {coma(puntajeA)}
              </Rotulo>
            ) : null}
            {t >= T.v5 ? (
              <Rotulo x={850} y={yB + 150} tam={150} color={COLOR.verde} p={resorte(t, T.v5, 10, 220)} opacidad={1 - 0.72 * soloA} giro={3}>
                5,0
              </Rotulo>
            ) : null}
          </AbsoluteFill>
        ) : null}

        {/* Lo que cambia es cuántas buenas tenías antes: la misma estrella roja, sola entre 9 o perdida entre 300. */}
        {t >= T.cambia && t < T.solas + 0.25 ? (
          <AbsoluteFill style={{opacity: 1 - seVan}}>
            <Rotulo y={410} tam={64} p={resorte(t, T.cambia + 0.05, 13, 200)}>
              9 BUENAS + <span style={{color: COLOR.rojo}}>1 MALA</span>
            </Rotulo>
            {Array.from({length: 10}, (_, k) => (
              <Estrella key={k} x={66 + k * 96} y={500} tam={84} color={k === 9 ? COLOR.rojo : undefined} opacidad={Math.min(1, entranGrandes(k) * 2)} escala={entranGrandes(k) * (k === 9 ? 1 + 0.25 * pulso(t, T.buenas, 0.6) : 1)} />
            ))}
            <Rotulo y={612} tam={130} color={COLOR.rojo} p={resorte(t, T.cambia + 0.5, 11, 210)}>
              4,6
            </Rotulo>

            <Rotulo y={812} tam={64} p={resorte(t, T.cuantas - 0.2, 13, 200)}>
              300 BUENAS + <span style={{color: COLOR.rojo}}>1 MALA</span>
            </Rotulo>
            {Array.from({length: 301}, (_, k) => (
              <Estrella
                key={k}
                x={CHICAS.x + (k % CHICAS.columnas) * CHICAS.paso}
                y={CHICAS.y + Math.floor(k / CHICAS.columnas) * CHICAS.paso}
                tam={CHICAS.tam}
                color={k === CHICAS.mala ? COLOR.rojo : undefined}
                opacidad={entranChicas(k)}
                escala={k === CHICAS.mala ? 1 + 1.3 * pulso(t, T.buenas, 0.7) : 1}
              />
            ))}
            <Rotulo y={1290} tam={112} color={COLOR.verde} p={resorte(t, T.buenas + 0.1, 11, 210)}>
              5,0
            </Rotulo>
          </AbsoluteFill>
        ) : null}

        {/* Las buenas no llegan solas: pasan los contentos, y el contador no se mueve. */}
        {t >= T.solas ? (
          <AbsoluteFill style={{opacity: contador}}>
            <Rotulo y={470} tam={66} p={resorte(t, T.solas + 0.05, 13, 200)}>
              RESEÑAS NUEVAS
            </Rotulo>
            <Rotulo y={570} tam={330} color={cero > 0.02 ? COLOR.rojo : '#FFFFFF'} p={resorte(t, T.solas + 0.12, 11, 200)} borde={20}>
              <span style={{display: 'inline-block', transform: `scale(${1 + 0.16 * cero})`}}>0</span>
            </Rotulo>
            {[0, 1, 2, 3, 4].map((k) => {
              const sale = T.solas + 0.25 + k * 0.42;
              const p = rampa(t, sale, sale + 1.5, (x) => x);
              if (p <= 0 || p >= 1) return null;
              const x = mezcla(-220, 1100, p);
              return (
                <div key={k} style={{position: 'absolute', left: x, top: 1090 + Math.abs(Math.sin(p * Math.PI * 5)) * -22, fontSize: 200, lineHeight: 1}}>
                  {['😄', '🙂', '😊', '😄', '🙂'][k]}
                  {k === 2 ? (
                    <div style={{position: 'absolute', left: -170, top: -150, width: 540, textAlign: 'center', fontFamily: FUENTE, fontWeight: 800, fontSize: 52, lineHeight: 1.1, color: COLOR.negro, background: '#FFFFFF', borderRadius: 26, padding: '14px 10px', boxShadow: '0 10px 26px rgba(0,0,0,0.5)'}}>
                      “Después te la dejo”
                    </div>
                  ) : null}
                </div>
              );
            })}
          </AbsoluteFill>
        ) : null}

        {t < T.responde + 0.25 ? (
          <TituloGancho
            t={t}
            sale={T.responde}
            late={T.cual + 0.3}
            renglones={[
              {texto: '¿A CUÁL LE', tam: 98},
              {texto: 'DUELE MÁS?', tam: 152, dorado: true},
            ]}
          />
        ) : null}
        {t >= RELOJ - 0.04 && t < CHICHARRA + 0.3 ? (
          <RelojAdivina
            t={t}
            chicharra={CHICHARRA}
            pregunta={
              <>
                ¿<span style={{color: COLOR.dorado}}>1</span> O <span style={{color: COLOR.dorado}}>2</span>?
              </>
            }
          />
        ) : null}
        {/* Pedro, 14/10/2026: que pida comentar mientras corre el reloj (la voz lo dice justo antes). */}
        {t >= RELOJ - 0.04 && t < CHICHARRA + 0.3 ? (
          <div style={{position: 'absolute', top: 1615, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
            <div
              style={{
                maxWidth: 960,
                textAlign: 'center',
                fontFamily: FUENTE,
                fontWeight: 800,
                fontSize: 44,
                letterSpacing: '0.02em',
                color: COLOR.doradoClaro,
                background: 'rgba(14,14,12,0.85)',
                border: `3px solid ${COLOR.dorado}`,
                borderRadius: 999,
                padding: '16px 34px',
                opacity: Math.min(1, resorte(t, RELOJ, 11, 210) * 1.5) * (1 - rampa(t, CHICHARRA, CHICHARRA + 0.3)),
                transform: `scale(${0.6 + 0.4 * resorte(t, RELOJ, 11, 210)})`,
              }}
            >
              COMENTÁ ANTES DE QUE TERMINE 👇
            </div>
          </div>
        ) : null}
      </AbsoluteFill>
      <AbsoluteFill style={{background: COLOR.negro, opacity: negro}} />
    </AbsoluteFill>
  );
};

const video: React.CSSProperties = {width: '100%', height: '100%'};

export const V09: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  // [archivo, desde (s del video), hasta, desde dónde se toma el archivo (s)]
  const tomas: [string, number, number, number][] = [
    ['09-demo', T.esto, T.teDeja, DEMO_1],
    ['09-demo', T.teDeja, CIERRE, DEMO_2],
    ['07-d', CIERRE, DURACION_09, 0.3],
  ];
  return (
    <AbsoluteFill style={{backgroundColor: COLOR.negro}}>
      <Camara tomas={TOMAS}>
        {tomas.map(([archivo, desde, hasta, corte], k) => (
          <Sequence key={k} from={cuadro(desde)} durationInFrames={cuadro(hasta) - cuadro(desde)}>
            <OffthreadVideo src={staticFile(`crudos/${archivo}.mp4`)} startFrom={cuadro(corte)} muted style={video} />
          </Sequence>
        ))}
      </Camara>
      {t < T.esto ? <Animacion t={t} /> : null}
      <Destellos
        destellos={[
          {en: T.enojado + 0.12, color: 'rojo'},
          {en: CHICHARRA, color: 'rojo'},
          {en: T.v46 + 0.05, color: 'rojo'},
          {en: T.v5 + 0.05, color: 'verde'},
          {en: T.esto, color: 'blanco'},
        ]}
      />
      <Subtitulos palabras={SUBS} doradas={['estrella', 'comentá', 'trampa', '4,6', '5', 'buenas', 'nunca', 'fácil', 'esto', 'irse']} alturas={[{desde: T.cambia, hasta: T.solas + 0.3, y: 1560}, {desde: T.esto, hasta: T.teDeja, y: 440}, {desde: T.teDeja, hasta: DURACION_09 + 1, y: 1490}]} />
      <Textos textos={TEXTOS} />
      {CON_VOZ ? <Audio src={staticFile('crudos/09-voz.wav')} /> : null}
      <Sonidos sonidos={SONIDOS} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};
