// #07 · "Dos heladerías en la misma cuadra" (idea y voz de Pedro, 12/10/2026).
// No usa VideoColoz: hasta que dice "esto" es animación (mapa, fichas y lista de Google Maps con datos inventados)
// y después van las tomas de Pedro. Subtítulos, sonidos y textos son los de la plantilla de siempre.
// Todo lo que hay en public/crudos/ lo arma `node crudo-07.mjs`.
// Los tiempos no están escritos: cada cosa pasa cuando se dice una palabra (`T`), y eso se lee de
// public/subs/07.json. Si cambia la voz o una pausa, alcanza con volver a transcribir y alinear.
import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import subs from '../../../public/subs/07.json';
import {Camara} from '../../coloz/Camara';
import {Destellos} from '../../coloz/Clima';
import {GuiaTikTok} from '../../coloz/GuiaTikTok';
import {COLOR, FUENTE, cargarFuente, normalizar} from '../../coloz/marca';
import {Sonidos} from '../../coloz/Sonidos';
import {Subtitulos, type Palabra} from '../../coloz/Subtitulos';
import {Textos} from '../../coloz/Textos';
import type {Sonido, Texto, Toma} from '../../coloz/tipos';
import {ALTO_COMPACTA, ALTO_ENTERA, Burbuja, Ficha} from './Ficha';
import {Buscador, Lista} from './Lista';
import {Mapa, Pines, Punto, enManzana, vereda, type Camara as CamaraMapa, type PinDatos} from './Mapa';
import {FPS, camino, frena, mezcla, pulso, rampa, resorte} from './util';

cargarFuente();

const PALABRAS = subs as Palabra[];
// La vez número `n` que se dice una palabra. Si la transcripción cambió y ya no está, avisa cuál falta.
const palabra = (texto: string, n: number) => {
  const clave = normalizar(texto);
  let k = 0;
  for (const w of PALABRAS) if (normalizar(w.text) === clave && ++k === n) return w;
  throw new Error(`#07: en public/subs/07.json no está "${texto}" (vez ${n})`);
};
const dice = (texto: string, n = 1) => palabra(texto, n).startMs / 1000; // el segundo en que empieza
const termina = (texto: string, n = 1) => palabra(texto, n).endMs / 1000;

// Cuándo pasa cada cosa (segundos).
const post = dice('reseña') + 0.27;
const T = {
  dos: dice('dos'), // cae un pin
  heladerias: dice('heladerías'), // cae el otro
  cuadra: dice('en'), // "en la misma cuadra": se marca la manzana
  fichas: termina('cuadra') - 0.2, // suben las dos fichas, ya con sus estrellas y reseñas
  adivinen: dice('adivinen'),
  primera: dice('primera') - 0.27, // queda la primera
  artesanal: dice('helado'),
  buenisimo: dice('buenísimo'),
  espectacular: dice('espectacular'),
  v23: dice('23'),
  segunda: dice('segunda') - 0.31, // entra la segunda
  normal: dice('helado', 2),
  v600: dice('600') - 0.06,
  juntas: dice('reseñas', 2) + 0.1, // las dos, una arriba de la otra
  llega: dice('llega') - 0.2, // se van las fichas y el mapa se aleja
  busca: dice('busca') - 0.1,
  escribe: dice('heladería'),
  google: dice('google', 2), // caen todos los pines
  lista: dice('cuál', 2) - 0.1,
  primero: dice('primero'),
  toca: dice('confianza') + 0.27,
  spoiler: dice('spoiler'),
  baja: dice('no', 2), // "no es la que hace el mejor helado": la lista baja hasta ella
  entonces: dice('entonces'),
  noPorElHelado: dice('no', 3),
  simplemente: dice('simplemente'),
  masAbajo: dice('abajo') - 0.28,
  entonces2: dice('entonces', 2),
  problema: dice('ese'),
  loUnico: dice('lo'),
  esto: dice('esto') - 0.05, // corte al producto
  celu: dice('cliente') - 0.21,
  resena: dice('ya') - 0.11,
  post,
  gracias: post + 1.36, // en la toma, "Thanks for your post" aparece 1,36 s después del corte
  fila: dice('te') - 0.1,
  fin: termina('negocio'),
};
export const DURACION_07 = Math.round((T.fin + 2.9) * FPS) / FPS;
// El reloj (idea de Pedro, 12/10/2026): después de "Adivinen cuál vende más" la voz calla tres segundos, con las
// dos fichas a la vista, para que el que mira piense y elija. Corre con un tic cada vez más seguido, llega a cero
// con una chicharra y ahí arranca "La primera…". Tres segundos y no más: es donde se decide si se quedan.
// El silencio está en la voz (`ORDEN` en crudo-07.mjs); acá se cuenta hacia atrás desde que vuelve a hablar.
const CHICHARRA = dice('primera') - 0.43; // 0,3 s antes de que diga "La primera"
const RELOJ = CHICHARRA - 3;
const TICS_RELOJ = [0, 0.5, 1, 1.5, 2, 2.25, 2.5, 2.75].map((d) => RELOJ + d);
const EN_ROJO = T.v23 + 0.02; // el 23 se pone rojo
const EN_VERDE = T.v600 + 0.08; // el 600 se pone verde
const PUESTO_9 = T.baja + 1.06; // la lista termina de bajar
const TICS = [0.13, 0.68, 1.18, 1.63, 2.08].map((d) => T.simplemente + d); // cada vez que otra se le pone arriba
const cuadro = (s: number) => Math.round(s * FPS);

// Las dos heladerías del ejemplo, en la misma manzana, y las demás que aparecen al buscar.
const NUESTRA_A = enManzana(0, 0, 0.2, 0.2);
const NUESTRA_B = enManzana(0, 0, 0.8, 0.8);
const OTROS: [number, number, string, string?, string[]?][] = [
  [-380, -640, '4,2'],
  [-60, -700, '4,4', 'Frioletto', ['“Rico, pero siempre', 'hay cola…”']],
  [300, -620, '4,0'],
  [420, -380, '4,5', 'Nevadito', ['“Muy buena atención”']],
  [-250, -400, '4,3'],
  [120, -330, '4,1'],
  [-430, -120, '4,2', 'Cremolina', ['“Probá el de', 'dulce de leche”']],
  [330, -60, '4,4'],
  [-60, -190, '4,0'],
  [-200, 230, '4,2'],
  [260, 270, '4,1', 'Gelatuco', ['“Cremoso y', 'bien servido”']],
  [-400, 440, '4,3'],
  [60, 520, '4,5'],
  [400, 560, '4,0'],
  [-250, 760, '4,6', 'Dulcenube', ['“Excelente variedad', 'de sabores…”']],
  [200, 860, '4,2'],
];
const PINES: PinDatos[] = [
  {en: NUESTRA_A, puntaje: '4,9', cae: T.dos, nuestro: true, nombre: 'Monteluna', arriba: true},
  {en: NUESTRA_B, puntaje: '4,3', cae: T.heladerias, nuestro: true, nombre: 'Brisamar'},
  ...OTROS.map(([x, y, puntaje, nombre, frase], k) => ({en: vereda(x, y), puntaje, cae: T.google + 0.02 + k * 0.03, nombre, frase})),
];

const TOMAS: Toma[] = [
  {desde: T.esto, hasta: T.celu, zoom: [1.22, 1], efecto: 'entrada'},
  // El celu queda a la derecha, justo donde TikTok pone sus botones: el zoom lo trae hacia el medio.
  {desde: T.celu, hasta: T.resena, zoom: [1, 1.25], foco: [100, 62], efecto: 'latigazo'},
  {desde: T.resena, hasta: T.post, zoom: [1.78, 1.6], foco: [100, 62], efecto: 'entrada'},
  {desde: T.post, hasta: T.gracias, zoom: [1.6, 1.66], foco: [100, 62]},
  {desde: T.gracias, hasta: T.fila, zoom: [1.66, 1.56], foco: [100, 62], efecto: 'golpe'},
  {desde: T.fila, hasta: DURACION_07 + 0.1, zoom: [1.16, 1], efecto: 'entrada'},
];

const SONIDOS: Sonido[] = [
  {en: T.dos, sfx: 'chasquido', vol: 0.4}, // cae un pin
  {en: T.heladerias, sfx: 'chasquido', vol: 0.4}, // cae el otro
  {en: T.fichas, sfx: 'whoosh', vol: 0.45}, // suben las dos fichas
  ...TICS_RELOJ.map((en): Sonido => ({en, sfx: 'tic', vol: 0.5})), // corre el reloj
  {en: CHICHARRA, sfx: 'chicharra', vol: 0.42}, // se acabó el tiempo
  {en: T.primera, sfx: 'whip', vol: 0.3}, // queda la primera
  {en: T.artesanal, sfx: 'ding', vol: 0.16}, // una opinión de cinco estrellas
  {en: T.buenisimo, sfx: 'ding', vol: 0.16},
  {en: T.espectacular, sfx: 'ding', vol: 0.16},
  {en: EN_ROJO + 0.02, sfx: 'tun', vol: 0.55}, // 23 reseñas, en rojo
  {en: T.segunda, sfx: 'zoom', vol: 0.32}, // entra la segunda
  {en: T.normal, sfx: 'mouse-click', vol: 0.3}, // "normal, zafa"
  {en: EN_VERDE + 0.02, sfx: 'cha-ching', vol: 0.42}, // 600 reseñas, en verde
  {en: T.juntas, sfx: 'whoosh', vol: 0.4}, // las dos juntas
  {en: T.llega + 0.05, sfx: 'woosh-grave', vol: 0.38}, // se aleja el mapa
  {en: T.busca, sfx: 'whip', vol: 0.35}, // baja el buscador
  {en: T.escribe + 0.04, sfx: 'mouse-click', vol: 0.2}, // escribe
  {en: T.escribe + 0.23, sfx: 'mouse-click', vol: 0.2},
  {en: T.escribe + 0.42, sfx: 'mouse-click', vol: 0.2},
  {en: T.google, sfx: 'page-turn', vol: 0.4}, // caen todos los pines
  {en: T.lista, sfx: 'whoosh', vol: 0.45}, // sube la lista
  {en: T.primero, sfx: 'ding', vol: 0.3}, // la primera, marcada
  {en: T.toca, sfx: 'mouse-click', vol: 0.5}, // el dedo la toca
  {en: T.spoiler, sfx: 'vine-boom', vol: 0.5},
  {en: T.baja, sfx: 'woosh-grave', vol: 0.45}, // la lista baja hasta la del mejor helado
  {en: PUESTO_9 - 0.02, sfx: 'tun', vol: 0.5}, // puesto 9
  {en: T.noPorElHelado, sfx: 'ding', vol: 0.2}, // la opinión: el helado está bien
  ...TICS.map((en): Sonido => ({en, sfx: 'mouse-click', vol: 0.32})), // se le siguen poniendo arriba
  {en: T.masAbajo, sfx: 'whoosh', vol: 0.4}, // la flecha
  {en: T.problema, sfx: 'tun', vol: 0.45}, // "ese problema"
  {en: T.loUnico + 0.1, sfx: 'zoom', vol: 0.4}, // se va a negro
  {en: T.esto, sfx: 'fahhh', vol: 0.5}, // el producto
  {en: T.celu, sfx: 'whip', vol: 0.4},
  {en: T.celu + 0.69, sfx: 'mouse-click', vol: 0.6}, // el celu lee el exhibidor
  {en: T.resena, sfx: 'chasquido', vol: 0.4},
  {en: T.resena + 0.52, sfx: 'whoosh', vol: 0.35}, // se abre la reseña
  {en: T.gracias, sfx: 'ding', vol: 0.45}, // reseña enviada
  {en: T.fila, sfx: 'obturador', vol: 0.38},
  {en: T.fila, sfx: 'transicion', vol: 0.32},
];

const TEXTOS: Texto[] = [{desde: T.fin + 0.19, hasta: DURACION_07, texto: 'Pedí la tuya en *coloznfc.com*', estilo: 'cierre', y: 1455}];

// El título del arranque: está desde el primer cuadro (es lo que se ve al pasar el video).
const Titulo: React.FC<{t: number}> = ({t}) => {
  const entra = rampa(t, 0, 0.3, frena);
  const late = 1 + 0.08 * Math.sin(Math.PI * rampa(t, T.adivinen + 0.5, T.adivinen + 1.05, (x) => x));
  const sale = rampa(t, T.primera - 0.05, T.primera + 0.2);
  const renglon: React.CSSProperties = {
    fontFamily: FUENTE,
    fontWeight: 800,
    letterSpacing: '-0.01em',
    whiteSpace: 'nowrap',
    WebkitTextStroke: `15px ${COLOR.negro}`,
    paintOrder: 'stroke fill',
    textShadow: '0 10px 26px rgba(0,0,0,0.6)',
  };
  return (
    <AbsoluteFill style={{alignItems: 'center', opacity: 1 - sale}}>
      <div style={{position: 'absolute', top: 318 - sale * 50, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${(1.1 - 0.1 * entra) * late})`}}>
        <div style={{...renglon, fontSize: 98, lineHeight: 1.04, color: '#FFFFFF'}}>¿CUÁL VENDE</div>
        <div style={{...renglon, fontSize: 176, lineHeight: 0.96, color: COLOR.dorado}}>MÁS?</div>
      </div>
    </AbsoluteFill>
  );
};

// El reloj que corre mientras el que mira adivina. Va donde irían los subtítulos: en esos tres segundos nadie habla.
const Reloj: React.FC<{t: number}> = ({t}) => {
  // Entra cuando se fue el subtítulo de "más" y se va antes de que vuelva la voz: nunca se pisa con una palabra.
  const entra = resorte(t, RELOJ - 0.04, 12, 240);
  const sale = rampa(t, CHICHARRA + 0.2, CHICHARRA + 0.3);
  // Sin números (Pedro, 12/10/2026): un reloj de aguja. Arranca arriba, da una vuelta entera hacia la derecha y
  // cuando vuelve arriba se terminó el tiempo. Lo que ya recorrió queda pintado.
  const falta = CHICHARRA - t;
  const avance = Math.min(1, Math.max(0, (t - RELOJ) / 3));
  const apura = falta <= 1; // el último segundo y el cero, en rojo
  const tic = Math.max(...TICS_RELOJ.map((tk) => pulso(t, tk, 0.16)));
  const cero = pulso(t, CHICHARRA, 0.5);
  const color = apura ? COLOR.rojo : COLOR.dorado;
  const R = 100; // hasta dónde llega lo pintado
  const giro = avance * 360;
  const punta = [125 + R * Math.sin((giro * Math.PI) / 180), 125 - R * Math.cos((giro * Math.PI) / 180)];
  return (
    <AbsoluteFill style={{alignItems: 'center', opacity: Math.min(1, entra * 2) * (1 - sale)}}>
      <div
        style={{
          position: 'absolute',
          top: 1238,
          fontFamily: FUENTE,
          fontWeight: 800,
          fontSize: 78,
          lineHeight: 1,
          color: '#FFFFFF',
          WebkitTextStroke: `12px ${COLOR.negro}`,
          paintOrder: 'stroke fill',
          whiteSpace: 'nowrap',
          transform: `scale(${0.6 + 0.4 * entra})`,
        }}
      >
        ¿<span style={{color: COLOR.dorado}}>1</span> O <span style={{color: COLOR.dorado}}>2</span>?
      </div>
      <div
        style={{
          position: 'absolute',
          top: 1336,
          width: 250,
          height: 250,
          transform: `translateX(${Math.sin((t - CHICHARRA) * 70) * 18 * cero}px) scale(${(0.4 + 0.6 * entra) * (1 + 0.07 * tic + 0.2 * cero)})`,
        }}
      >
        <svg width={250} height={250} viewBox="0 0 250 250" style={{position: 'absolute', filter: 'drop-shadow(0 14px 30px rgba(0,0,0,0.6))'}}>
          <circle cx={125} cy={125} r={119} fill="rgba(14,14,12,0.95)" stroke={color} strokeWidth={7} />
          {/* Lo que ya pasó. */}
          {avance >= 0.999 ? (
            <circle cx={125} cy={125} r={R} fill={color} fillOpacity={0.42} />
          ) : avance > 0.002 ? (
            <path d={`M125 125 L125 ${125 - R} A${R} ${R} 0 ${giro > 180 ? 1 : 0} 1 ${punta[0]} ${punta[1]} Z`} fill={color} fillOpacity={0.3} />
          ) : null}
          {/* Las doce marcas: las de los cuartos, más largas. */}
          {Array.from({length: 12}, (_, k) => (
            <line key={k} x1={125} y1={k % 3 ? 21 : 17} x2={125} y2={k % 3 ? 33 : 39} stroke="#FFFFFF" strokeOpacity={k % 3 ? 0.45 : 0.9} strokeWidth={k % 3 ? 4 : 6} strokeLinecap="round" transform={`rotate(${k * 30} 125 125)`} />
          ))}
          {/* La aguja. */}
          <line x1={125} y1={141} x2={125} y2={40} stroke={apura ? COLOR.rojo : '#FFFFFF'} strokeWidth={11} strokeLinecap="round" transform={`rotate(${giro} 125 125)`} />
          <circle cx={125} cy={125} r={15} fill={color} />
          <circle cx={125} cy={125} r={5} fill={COLOR.negro} />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

const Animacion: React.FC<{t: number}> = ({t}) => {
  const lejos = T.llega + 1.6; // el mapa terminó de alejarse
  // Mientras corre el reloj, las fichas laten de a una: esta o esta.
  const late = (desfase: number) => 0.03 * Math.max(...[0, 1, 2].map((k) => pulso(t, RELOJ + k + desfase, 0.3)));
  const cam: CamaraMapa = {
    cx: camino(t, [[0, 5], [T.llega, 2], [lejos, 0]]),
    cy: camino(t, [[0, 60], [T.llega, 60], [lejos, 150], [T.lista, 150], [T.lista + 1, 350]]),
    z: Math.exp(
      camino(t, [
        [0, Math.log(2.9)],
        [T.fichas, Math.log(3.15)],
        [T.llega, Math.log(3.5)],
        [lejos, 0],
        [T.lista, Math.log(1.05)],
        [T.lista + 1, Math.log(1.12)],
        [T.esto, Math.log(1.22)],
      ]),
    ),
  };
  const oscuro = camino(t, [[T.fichas - 0.2, 0], [T.fichas + 0.3, 0.5], [T.llega - 0.1, 0.55], [T.llega + 0.7, 0], [T.lista, 0], [T.lista + 0.8, 0.2]]);

  // Las dos fichas. Las estrellas y las reseñas están a la vista desde que aparecen y no se mueven (Pedro,
  // 12/10/2026: con signos de pregunta nadie puede pensar cuál vende más). Lo único que cambia es el número de
  // reseñas, que se agranda y toma color cuando él lo dice: rojo el que pierde, verde el que gana.
  const yA =
    t < T.primera
      ? mezcla(2000, 620, resorte(t, T.fichas, 15, 150))
      : t < T.segunda
        ? mezcla(620, 470, rampa(t, T.primera, T.primera + 0.4))
        : t < T.juntas
          ? mezcla(470, -620, rampa(t, T.segunda, T.segunda + 0.35))
          : t < T.llega
            ? mezcla(-620, 470, resorte(t, T.juntas, 15, 150))
            : mezcla(470, -720, rampa(t, T.llega, T.llega + 0.35));
  const altoA = t < T.primera ? ALTO_COMPACTA : t < T.segunda ? mezcla(ALTO_COMPACTA, ALTO_ENTERA, rampa(t, T.primera, T.primera + 0.4)) : ALTO_COMPACTA;
  const yB =
    t < T.primera
      ? mezcla(2000, 930, resorte(t, T.fichas + 0.08, 15, 150))
      : t < T.segunda
        ? mezcla(930, 2100, rampa(t, T.primera, T.primera + 0.35))
        : t < T.juntas
          ? mezcla(2100, 470, resorte(t, T.segunda + 0.03, 15, 150))
          : t < T.llega
            ? mezcla(470, 790, rampa(t, T.juntas, T.juntas + 0.3))
            : mezcla(790, 2100, rampa(t, T.llega, T.llega + 0.35));
  const altoB = t < T.segunda ? ALTO_COMPACTA : t < T.juntas ? ALTO_ENTERA : mezcla(ALTO_ENTERA, ALTO_COMPACTA, rampa(t, T.juntas, T.juntas + 0.3));

  const opiniones: [number, number, string, string, string, string, number][] = [
    // [segundo, altura, inicial, color, autor, texto, giro]
    [T.artesanal, 930, 'C', '#7B5EA7', 'Caro M.', 'El mejor helado que probé.', -1.2],
    [T.buenisimo, 1066, 'T', '#2F8F6B', 'Tomi R.', 'Artesanal de verdad. Una locura.', 0.9],
    [T.espectacular, 1202, 'L', '#C0563B', 'Luli G.', 'Espectacular. Vuelvo siempre.', -0.6],
  ];

  // La lista de resultados.
  const s = 6 * rampa(t, T.baja, PUESTO_9) + TICS.reduce((a, tk) => a + rampa(t, tk, tk + 0.3, frena), 0);
  const puesto = 9 + TICS.filter((tk) => t >= tk + 0.1).length;
  const salto = Math.max(pulso(t, PUESTO_9, 0.4), ...TICS.map((tk) => pulso(t, tk + 0.1, 0.35)));
  const rojo = Math.max(pulso(t, PUESTO_9, 0.9), pulso(t, T.problema, 1.1));
  const flecha = t < T.masAbajo ? 0 : resorte(t, T.masAbajo, 11, 200) * (1 - rampa(t, T.entonces2 + 0.1, T.entonces2 + 0.4));

  // La "cámara" sobre toda la animación: el golpe del spoiler, el acercamiento a la que queda abajo y la entrada al negro.
  const acerca =
    camino(t, [[T.entonces - 0.17, 1], [T.entonces + 0.93, 1.09], [T.entonces2 - 0.11, 1.09], [T.problema + 0.56, 1.16], [T.loUnico, 1.16], [T.esto, 1.42]]) +
    0.045 * Math.sin(Math.PI * rampa(t, T.spoiler, T.spoiler + 0.33, (x) => x));
  const negro = rampa(t, T.loUnico + 0.15, T.esto - 0.08) * 0.94;
  const punto = rampa(t, T.llega + 0.45, T.llega + 1.75, frena);

  return (
    <AbsoluteFill style={{backgroundColor: '#162640'}}>
      <AbsoluteFill style={{transform: `scale(${acerca})`, transformOrigin: '42% 65%'}}>
        <Mapa cam={cam} cuadra={rampa(t, T.cuadra, T.cuadra + 0.55)} cuadraOpacidad={1 - rampa(t, T.primera - 0.25, T.primera + 0.15)} />
        <Pines cam={cam} pines={PINES} t={t} p={(cae) => resorte(t, cae, 11, 190)} />
        {t >= T.llega + 0.4 ? <Punto cam={cam} en={[mezcla(-640, -170, punto), mezcla(520, 300, punto)]} t={t} opacidad={rampa(t, T.llega + 0.4, T.llega + 0.7)} /> : null}
        <AbsoluteFill style={{background: `rgba(8,12,22,${oscuro})`}} />
        <AbsoluteFill style={{background: 'linear-gradient(to bottom, rgba(8,12,22,0.78) 0%, rgba(8,12,22,0.36) 20%, rgba(8,12,22,0) 34%, rgba(8,12,22,0) 66%, rgba(8,12,22,0.5) 100%)'}} />

        {t >= T.lista ? (
          <Lista
            top={mezcla(1960, 740, resorte(t, T.lista, 17, 130))}
            s={s}
            resaltado={resorte(t, T.primero, 12, 220) * (1 - rampa(t, T.baja - 0.06, T.baja + 0.14))}
            toque={rampa(t, T.toca, T.toca + 0.45, frena)}
            puesto={puesto}
            salto={salto}
            rojo={rojo}
            flecha={flecha}
            rebote={Math.abs(Math.sin((t - T.masAbajo) * 6)) * 16}
            aviso={rampa(t, T.simplemente + 0.23, T.simplemente + 0.63)}
          />
        ) : null}
        {t >= T.noPorElHelado && t < T.simplemente + 0.03 ? (
          <Burbuja
            x={70}
            y={590}
            p={resorte(t, T.noPorElHelado, 12, 190)}
            opacidad={1 - rampa(t, T.simplemente - 0.27, T.simplemente - 0.02)}
            inicial="C"
            color="#7B5EA7"
            autor="Caro M."
            estrellas={5}
            texto="El mejor helado que probé."
            giro={-1}
          />
        ) : null}
        {t >= T.busca ? (
          <Buscador
            y={mezcla(-150, 330, resorte(t, T.busca, 15, 150))}
            texto={'heladería'.slice(0, Math.floor(rampa(t, T.escribe, T.escribe + 0.56, (x) => x) * 9.001))}
            cursor={t < T.escribe || Math.floor(t * 2.4) % 2 === 0}
          />
        ) : null}

        {t >= T.fichas && t < T.llega + 0.4 ? (
          <>
            {opiniones.map(([en, y, inicial, color, autor, texto, giro]) =>
              t >= en && t < T.v23 - 0.03 ? (
                <Burbuja key={autor} x={70} y={y} p={resorte(t, en, 12, 190)} opacidad={1 - rampa(t, T.v23 - 0.28, T.v23 - 0.08)} inicial={inicial} color={color} autor={autor} estrellas={5} texto={texto} giro={giro} />
              ) : null,
            )}
            {t >= T.normal && t < T.juntas ? (
              <Burbuja x={70} y={930} p={resorte(t, T.normal, 12, 190)} opacidad={1 - rampa(t, T.juntas - 0.2, T.juntas)} inicial="N" color="#4F6F8F" autor="Nico P." estrellas={3} texto="Normal. Zafa." giro={-0.8} />
            ) : null}
            <Ficha
              x={55}
              y={yB}
              alto={altoB}
              nombre="Brisamar"
              numero={2}
              puntaje={4.3}
              resenas={600}
              enfasis={resorte(t, EN_VERDE, 10, 200)}
              color={COLOR.verde}
              escala={1 + 0.05 * pulso(t, EN_VERDE, 0.5) + late(0.5)}
              giro={t < T.primera ? (1 - resorte(t, T.fichas + 0.08, 15, 150)) * 4 : 0}
            />
            <Ficha
              x={55 + Math.sin((t - EN_ROJO) * 55) * 14 * pulso(t, EN_ROJO, 0.45)}
              y={yA}
              alto={altoA}
              nombre="Monteluna"
              numero={1}
              puntaje={4.9}
              resenas={23}
              enfasis={resorte(t, EN_ROJO, 10, 200)}
              color={COLOR.rojo}
              escala={1 + 0.05 * pulso(t, EN_ROJO, 0.5) + late(0)}
              giro={t < T.primera ? (1 - resorte(t, T.fichas, 15, 150)) * -4 : 0}
            />
          </>
        ) : null}
        {t < T.primera + 0.25 ? <Titulo t={t} /> : null}
        {t >= RELOJ - 0.04 && t < CHICHARRA + 0.3 ? <Reloj t={t} /> : null}
      </AbsoluteFill>
      <AbsoluteFill style={{background: COLOR.negro, opacity: negro}} />
    </AbsoluteFill>
  );
};

const video: React.CSSProperties = {width: '100%', height: '100%'};

export const V07: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const tomas: [string, number, number][] = [
    ['07-a', T.esto, T.celu],
    ['07-b1', T.celu, T.resena],
    ['07-b2', T.resena, T.post],
    ['07-c', T.post, T.fila],
    ['07-d', T.fila, DURACION_07],
  ];
  return (
    <AbsoluteFill style={{backgroundColor: COLOR.negro}}>
      <Camara tomas={TOMAS}>
        {tomas.map(([archivo, desde, hasta]) => (
          <Sequence key={archivo} from={cuadro(desde)} durationInFrames={cuadro(hasta) - cuadro(desde)}>
            <OffthreadVideo src={staticFile(`crudos/${archivo}.mp4`)} muted style={video} />
          </Sequence>
        ))}
      </Camara>
      {t < T.esto ? <Animacion t={t} /> : null}
      <Destellos
        destellos={[
          {en: CHICHARRA, color: 'rojo'},
          {en: EN_VERDE, color: 'verde'},
          {en: T.esto, color: 'blanco'},
        ]}
      />
      <Subtitulos palabras={PALABRAS} doradas={['23', '600', 'spoiler', 'abajo', 'esto', 'reseña', 'negocio']} alturas={[{desde: T.celu, hasta: DURACION_07 + 1, y: 1550}]} />
      <Textos textos={TEXTOS} />
      <Audio src={staticFile('crudos/07-voz.wav')} />
      <Sonidos sonidos={SONIDOS} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};
