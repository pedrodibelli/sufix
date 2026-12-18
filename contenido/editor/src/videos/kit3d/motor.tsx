// El kit de "dos locales en la misma cuadra" (7/11/2026): el motor. Es el video de las heladerías (el #07 en 3D) con todo
// lo que cambia de un rubro a otro afuera, en un `Rubro`: los nombres y números de las fichas, los textos, las palabras
// de la voz en las que pasa cada cosa, la búsqueda de Google, la reseña y la escena 3D con sus locales. Cada rubro tiene
// su carpeta (acuario3d, farmacia3d, pizzeria3d…) con su guion, su local en 3D y su `index.tsx`, que llama a armarRubro.
// El guion de cada rubro tiene las mismas 24 frases que las heladerías (las mismas ideas en el mismo orden) y el pedido
// del final como frase 25. La voz: node crudo-rubro.mjs <id> (voz clonada de Pedro, el reloj y los números).
import React from 'react';
import {AbsoluteFill, Audio, Easing, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {cargarFuente} from '../../coloz/marca';
import {crearCamara, type Clave, type Pose, type V3} from '../dosresto/camara';
import {CORDON, R1, R2, RESTO} from '../dosresto/mundo';
import {Chip, Comenta, Confeti, EnLaCiudad, Estrellas, Etiqueta, Globo, LineaCuadra, Logo, Niebla, PastillaOro, Titulares, sp, tramo, type Grupo} from '../dosresto/capas';
import {Telefono} from '../dosresto/pantallas';
import type {EstadoEscena, Escena} from './escena';
import {MOSTRADOR} from '../helad3d/heladerias';
import {Destello, FichaHelado, PlacaGrande, ROJO, RankingGoogle, Reloj, VERDE, type Ranking} from '../helad3d/capas';
import {PantallaBusqueda, PantallaResena, type Busqueda, type Resena} from '../helad3d/pantallas';

cargarFuente();

const INICIO = 4;
const f = (s: number) => Math.round(INICIO + s * 30);
type Nota = {desde: number; hasta: number; palabras: [string, number][]; dichas: [string, number, number][]};
export type Datos = {total: number; notas: Nota[]};
// en qué palabra de la voz pasa cada cosa que cambia de un rubro a otro (como la dice la voz: sin tildes ni mayúsculas;
// los nombres son los de las heladerías: `helado1` es "helado" en "La primera, helado artesanal")
type Palabra = 'helad' | 'la1' | 'primera' | 'helado1' | 'artesanal' | 'buenisimo' | 'espectacular' | 'v23' | 'segunda' | 'normal' | 'v600' | 'barrio' | 'heladeria' | 'mejor' | 'helado12' | 'local' | 'mesas';
export type Ficha = {nombre: string; nota: number; resenas: number};
export type Rubro = {
  palabras: Record<Palabra, string> & {llega?: string}; // llega: la palabra de la nota 7 donde aparece el que busca ("llega")
  uno: Ficha; // el mejor, con pocas reseñas
  dos: Ficha; // el normal, con muchas
  categoria: string; // "Acuario", "Farmacia"… (abajo del nombre en las fichas y en la búsqueda)
  ranking: Ranking; // la lista achicada de "más abajo en Google"
  busqueda: Busqueda; // la búsqueda del celular
  resena: Resena; // la reseña que se publica
  claves: string[][]; // la palabra resaltada de cada frase de arriba, de la 0 a la 23
  opiniones: [string, string][]; // las tres opiniones del primero, [autor, texto]
  normal: {autor: string; texto: string; estrellas: number}; // la opinión del segundo
  llega: string; // el cartelito del que llega ("📍 No es del barrio")
  bueno: string; // "✓ Helado 10/10"
  opinionBuena: string; // la opinión que vuelve en "no está perdiendo por…"
  primeroEnGoogle: string; // el cartelito cuando el que llega se suma a la cola del segundo
  resenas: [string, number, number][]; // las 8 que le llegan al primero al final: [texto, dx, dz] alrededor del local
  Escena: Escena; // crearEscena({Local, uno, dos})
  mesas: [number, number][]; // donde van las placas "o en las mesas" (en coordenadas del local)
  placaMesa: (k: number) => [number, number, number];
  // la toma de "o en las mesas" si las placas no van en las mesas del frente (en la barbería, en cada espejo del fondo):
  // el punto que mira (relativo al primero), la distancia y los ángulos
  tomaMesas?: {t: [number, number, number]; d: number; yaw: number; pitch: number};
  cola?: [number, number]; // cuántos hacen cola al final en el primero y en el segundo (8 y 11; en la veterinaria, menos)
};
// el pedido del final (la píldora dorada y lo de abajo): lo dice la voz
export type Final = {pildora: string; bajada: string};
// Cada versión: TikTok e Instagram van con el gancho distinto (Pedro, 6/11/2026: el mismo archivo en las dos no pega
// en una; en Instagram la picada del principio y el giro del reloj van desde el otro lado, `ig`). La voz: la grabada
// por Pedro o su voz clonada en ElevenLabs (la prueba del 7/11/2026). Todo lo demás sale de las palabras de la voz.
// `sinAdivina` (Pedro, 7/11/2026, la prueba en Instagram): el mismo video sin "Adivinen cuál vende más" ni el reloj. Se
// renderiza entero y se recorta de CORTE[0] a CORTE[1] (los segundos los imprime `node crudo-helad3d.mjs cortes`); acá
// solo se apaga lo que quedaría a medias después del corte (la frase de arriba, las dos fichas y la línea punteada).
export const armarRubro = (R: Rubro, ig: boolean, datos: Datos, voz: string, fin: Final, sinAdivina = false) => {
const {uno: UNO, dos: DOS, categoria: CATEGORIA, ranking: RANKING, busqueda: BUSQUEDA, resena: RESENA, palabras: PAL, Escena: Escena3D, mesas: MESAS, placaMesa: PLACA_MESA} = R;
// ---------- La voz y los momentos ----------
const N = datos.notas;
const dice = (n: number, palabra: string, k = 0) => {
  const w = N[n].dichas.filter(([p]) => p === palabra)[k];
  if (!w) throw new Error(`La nota ${n} no dice "${palabra}"`);
  return f(w[1]);
};
const T = {
  dos: dice(0, 'dos'), helad: dice(0, PAL.helad), misma: dice(0, 'misma'), cuadra: dice(0, 'cuadra'),
  adivinen: dice(1, 'adivinen'), mas: dice(1, 'mas'),
  la1: dice(2, PAL.la1), primera: dice(2, PAL.primera), helado1: dice(2, PAL.helado1), artesanal: dice(2, PAL.artesanal),
  buenisimo: dice(3, PAL.buenisimo), espectacular: dice(3, PAL.espectacular),
  v23: dice(4, PAL.v23), google1: dice(4, 'google'),
  y2: dice(5, 'y'), segunda: dice(5, PAL.segunda), normal: dice(5, PAL.normal),
  v600: dice(6, PAL.v600), res600: dice(6, 'resenas'),
  llega: dice(7, PAL.llega ?? 'llega'), barrio: dice(7, PAL.barrio),
  busca: dice(8, 'busca'), heladeria: dice(8, PAL.heladeria), enGoogle: dice(8, 'google'),
  primero: dice(9, 'primero'), confianza: dice(10, 'confianza'),
  spoiler: dice(11, 'spoiler'), no11: dice(11, 'no'), mejor: dice(11, PAL.mejor),
  entonces: dice(12, 'entonces'), noEsta: dice(12, 'no'), helado12: dice(12, PAL.helado12),
  simplemente: dice(13, 'simplemente'), abajo: dice(14, 'abajo'),
  entonces2: dice(15, 'entonces'), local: dice(15, PAL.local), ese: dice(16, 'ese'),
  lo: dice(17, 'lo'), esto: dice(17, 'esto'),
  es18: dice(18, 'es'), tarjetita: dice(18, 'tarjetita'), mostrador: dice(19, 'mostrador'), mesas: dice(19, PAL.mesas),
  y20: dice(20, 'y'), cliente: dice(20, 'cliente'), solo: dice(20, 'solo'), acercando: dice(20, 'acercando'),
  ya: dice(21, 'ya'), dejar: dice(21, 'dejar'), resena: dice(21, 'resena'),
  sencillo: dice(22, 'sencillo'), barato: dice(22, 'barato'),
  que23: dice(23, 'que'), cambiar: dice(23, 'cambiar'), negocio: dice(23, 'negocio'),
  // el pedido del final, que ahora dice la voz
  finNegocio: f(N[23].hasta), pide: f(N[24].dichas[0][1]), yPide: dice(24, 'y'),
};
const FIN_VOZ = f(datos.total);
const CORTE_A = f(N[0].hasta + 0.1); // termina "en la misma cuadra"
const COLA_FIN = 60; // lo que queda quieto al final
const duracion = (FIN_VOZ + COLA_FIN) / 30;

// el reloj de la adivinanza: 3 s, la chicharra 0,43 s antes de "primera" (como en el #07)
const CERO = T.primera - 13;
const RELOJ = CERO - 90;
const TICS_RELOJ = [0, 15, 30, 45, 60, 68, 75, 83].map((d) => RELOJ + d);
// "simplemente está perdiendo": cada vez que otra se le pone arriba en Google
const TICS = [4, 20, 35, 49, 62].map((d) => T.simplemente + d);

// ---------- Dónde están las cosas ----------
const sobre = (r: {x: number; z: number}, alto = 9.6): V3 => [r.x, CORDON + alto, r.z - 3];
const PLACA_W: V3 = [R1.x + MOSTRADOR.x, CORDON + MOSTRADOR.y, RESTO.frente + MOSTRADOR.z];
const io = Easing.inOut(Easing.cubic);
const sale = Easing.out(Easing.cubic);
const lineal = (x: number) => x;
// el turista: camina por la vereda de la avenida hacia la derecha y se para a buscar en el celu; en "simplemente está
// perdiendo" sigue caminando, mirando el celu, y se suma a la cola de el segundo (la que le apareció primera)
const TUR = {desde: T.llega - 16, para: T.busca - 4, x0: -3.4, x1: 0.2, z: -8.75, anda: T.simplemente - 8, llega: T.simplemente + 58, x2: 4.83, z2: -9.25};
const turistaX = (fr: number) => (fr < TUR.anda ? TUR.x0 + (TUR.x1 - TUR.x0) * tramo(fr, TUR.desde, TUR.para) : TUR.x1 + (TUR.x2 - TUR.x1) * tramo(fr, TUR.anda, TUR.llega));
const turistaZ = (fr: number) => TUR.z + (TUR.z2 - TUR.z) * tramo(fr, TUR.anda, TUR.llega);

// ---------- La cámara (nunca corta) ----------
const P = (t: V3, d: number, yaw: number, pitch: number, fov = 28): Pose => ({t, d, yaw, pitch, fov});
const g = ig ? -1 : 1;
const CLAVES: Clave[] = [
  // el gancho: baja en picada desde arriba de la ciudad hasta la cuadra
  {f: 0, pose: P([0, 0, -12], 250, 50 * g, 60)},
  {f: T.dos + 6, pose: P([0, 0, -12], 150, 26 * g, 46), e: sale},
  {f: T.cuadra + 8, pose: P([0, 1, -11], 136, 18 * g, 40), e: io},
  // la adivinanza: las dos a la vista, la cámara gira despacio mientras corre el reloj
  ...(sinAdivina
    ? // sin la adivinanza (Pedro, 7/11/2026: "estás muy lejos y de la nada ya estás en la puerta"): la cámara se queda
      // donde estaba al cortar y recién en "La primera" baja despacio hasta la puerta de el primero (~1 s)
      [{f: T.la1 - 2, pose: P([0, 1, -11], 134, 16 * g, 39)}]
    : [{f: RELOJ, pose: P([0, 1, -11], 132, 12 * g, 38)}, {f: CERO, pose: P([0, 1, -11], 124, -4 * g, 36)}]),
  // "la primera": latigazo a el primero, que se abre y se ve la vitrina
  {f: sinAdivina ? T.artesanal + 2 : T.la1 + 6, pose: P([R1.x + 0.4, 1.8, R1.z - 1.5], 25, 24, 24), e: io},
  {f: sinAdivina ? T.buenisimo + 8 : T.buenisimo, pose: P([R1.x - 0.7, 1.0, R1.z - 6.3], 10, 20, 34), e: io},
  {f: T.v23 - 2, pose: P([R1.x - 0.6, 1.0, R1.z - 6.2], 8.6, 14, 32)},
  {f: T.v23 + 8, pose: P([R1.x, 1.6, R1.z - 3.5], 22, 22, 32), e: io},
  // "y la segunda": latigazo a el segundo desde el otro lado
  {f: T.segunda + 4, pose: P([R2.x + 1.0, 1.4, R2.z + 0.6], 32, -24, 20), e: io},
  {f: T.v600, pose: P([R2.x + 0.6, 1.4, R2.z + 0.6], 30, -28, 20)},
  // "600 reseñas": se aleja un poco y se ve la cola que llega (sale de la puerta hacia el medio de la cuadra)
  {f: TUR.desde - 4, pose: P([R2.x - 1.6, 1.2, R2.z + 0.6], 34, -32, 22), e: io},
  // "llega alguien que no es del barrio": baja a la vereda y lo sigue
  {f: TUR.desde + 12, pose: P([turistaX(TUR.desde + 12), 0.95, TUR.z], 9.6, 34, 15), e: io},
  {f: TUR.para, pose: P([TUR.x1, 0.95, TUR.z], 8.4, 26, 14), e: lineal},
  {f: T.busca + 12, pose: P([TUR.x1, 1.1, TUR.z], 6.0, 16, 10), e: io},
  {f: T.entonces - 6, pose: P([TUR.x1 + 1, 1.3, TUR.z], 8.5, 2, 12)},
  // "entonces la primera no está perdiendo por el helado": la vitrina de el primero
  {f: T.entonces + 8, pose: P([R1.x - 0.7, 1.0, R1.z - 6.4], 7.0, 16, 30), e: io},
  {f: T.simplemente - 6, pose: P([R1.x - 0.5, 1.0, R1.z - 6.4], 6.2, 6, 28)},
  // "simplemente está perdiendo por aparecer más abajo en Google": vuelve al turista, que camina a la cola de el segundo;
  // arriba, la lista de Google con el primero que baja de puesto
  {f: TUR.anda + 10, pose: P([turistaX(TUR.anda + 10) + 0.6, 2.4, turistaZ(TUR.anda + 10)], 14, -38, 14), e: io},
  {f: TUR.llega, pose: P([TUR.x2 + 0.6, 2.4, TUR.z2], 14, -34, 14), e: lineal},
  {f: T.entonces2 - 4, pose: P([TUR.x2 + 0.9, 2.4, TUR.z2], 15, -30, 15)},
  // "si tenés un local que tiene ese problema": baja en picada al frente de el primero
  {f: T.ese, pose: P([R1.x, 1.8, R1.z + 1], 18, 14, 16), e: io},
  {f: T.lo, pose: P([R1.x, 1.8, R1.z + 1], 16, 9, 15)},
  // "lo único que necesitás es esto": empuja hacia la puerta; detrás de la placa grande entra al local
  {f: T.esto, pose: P([R1.x, 1.6, R1.z - 0.5], 8, 4, 12), e: Easing.in(Easing.cubic)},
  // "en el mostrador": la placa sobre el mostrador, de cerca
  {f: T.mostrador - 6, pose: P([PLACA_W[0] - 0.2, PLACA_W[1], PLACA_W[2] + 0.3], 4.6, 24, 56), e: io},
  {f: T.mesas - 5, pose: P([PLACA_W[0] - 0.2, PLACA_W[1], PLACA_W[2] + 0.3], 4.0, 20, 58)},
  // "o en las mesas": latigazo a las mesitas
  ...(R.tomaMesas
    ? [
        {f: T.mesas + 5, pose: P([R1.x + R.tomaMesas.t[0], R.tomaMesas.t[1], R1.z + R.tomaMesas.t[2]], R.tomaMesas.d, R.tomaMesas.yaw, R.tomaMesas.pitch), e: io},
        {f: T.y20, pose: P([R1.x + R.tomaMesas.t[0], R.tomaMesas.t[1], R1.z + R.tomaMesas.t[2]], R.tomaMesas.d - 0.8, R.tomaMesas.yaw - 6, R.tomaMesas.pitch + 2)},
      ]
    : [
        {f: T.mesas + 5, pose: P([R1.x + 0.35, 0.8, R1.z - 2.5], 20.5, 14, 50), e: io},
        {f: T.y20, pose: P([R1.x + 0.35, 0.8, R1.z - 2.5], 19.5, 8, 52)},
      ]),
  // "y el cliente solo acercando el celular": vuelve a la placa del mostrador y baja sobre ella; en "solo" entra la toma real
  {f: T.cliente + 6, pose: P(PLACA_W, 2.6, 10, 50), e: io},
  {f: T.solo + 2, pose: P(PLACA_W, 0.95, 8, 56), e: io},
  // detrás de la toma y del celu de la reseña sube sobre el primero, que se llena de reseñas
  {f: T.que23 - 6, pose: P([R1.x - 3.5, 3, R1.z + 2], 40, 16, 46), e: io},
  // al final, más desde arriba: así el pez del techo no queda pegado al logo
  {f: T.negocio + 8, pose: P([R1.x - 3.5, 3, R1.z + 2], 54, 10, 54), e: io},
  {f: FIN_VOZ + COLA_FIN, pose: P([R1.x - 3, 3, R1.z + 2], 64, 6, 57), e: io},
];
const camara = crearCamara(CLAVES);
const Proyectado: React.FC<{punto: V3; dx?: number; dy?: number; children: React.ReactNode}> = (p) => <EnLaCiudad proy={camara.proyectar} {...p} />;

// ---------- Cómo está la escena en cada frame ----------
const estado = (fr: number): EstadoEscena => {
  // gris todo lo que no es el foco; con el turista la ciudad vuelve a tener color (la calle, la gente)
  const conTurista = tramo(fr, TUR.desde - 8, TUR.desde + 2) * (1 - tramo(fr, T.busca + 8, T.busca + 18));
  const enFoco = tramo(fr, T.la1 - 2, T.la1 + 6) * (1 - tramo(fr, T.cambiar - 2, T.cambiar + 14)) * (1 - conTurista);
  const r1Gris = Math.max(0.8 * tramo(fr, T.y2 - 2, T.y2 + 6) * (1 - tramo(fr, T.res600 + 6, T.res600 + 14)), 0.9 * tramo(fr, T.ese - 4, T.ese + 6) * (1 - tramo(fr, T.es18, T.es18 + 12)));
  const r2Gris = Math.max(
    0.8 * tramo(fr, T.la1 - 2, T.la1 + 6) * (1 - tramo(fr, T.y2 - 2, T.y2 + 6)),
    0.75 * tramo(fr, T.entonces2 - 4, T.entonces2 + 6) * (1 - tramo(fr, T.cambiar - 2, T.cambiar + 14)),
  );
  const corteM = Math.max(
    tramo(fr, T.helado1 - 4, T.helado1 + 20) * (1 - tramo(fr, T.v600 - 14, T.v600 - 2)),
    tramo(fr, T.entonces - 26, T.entonces - 4) * (1 - tramo(fr, T.simplemente + 8, T.simplemente + 24)),
    tramo(fr, T.es18 - 8, T.es18 + 14) * (1 - tramo(fr, T.que23 - 4, T.que23 + 14)),
  );
  const tur = fr >= TUR.desde - 4;
  const camina = fr < TUR.para || (fr >= TUR.anda && fr < TUR.llega);
  // mira a la cámara mientras busca; para caminar a el segundo vuelve a mirar hacia la derecha
  const gira = fr < TUR.anda ? tramo(fr, TUR.para, TUR.para + 8) : 1 - tramo(fr, TUR.anda, TUR.anda + 6);
  return {
    gris: {ciudad: 0.85 * enFoco, r1: r1Gris, r2: r2Gris},
    monteluna: {
      luz: 0.1 + 0.9 * tramo(fr, T.es18, T.es18 + 10),
      corte: Easing.inOut(Easing.quad)(corteM),
      // el pez del techo se va mientras está el celu de la reseña: al final quedaría pegado al logo
      cono: sp(fr, T.dos - 2, 10, 160) * (1 - tramo(fr, T.que23 - 12, T.que23 - 6)),
      cola: T.cambiar - 6,
      colaCuantos: R.cola?.[0] ?? 8,
      adentro: {
        llena: false,
        placas: tramo(fr, T.mesas - 3, T.mesas + 12),
        mostrador: fr >= T.mostrador - 2 ? sp(fr, T.mostrador - 2, 11, 200) : 0,
        brillo: fr >= T.mostrador && fr < T.dejar ? 0.55 + 0.4 * Math.sin((fr - T.mostrador) / 4) : 0,
        cliente: tramo(fr, T.cliente, T.cliente + 10),
      },
    },
    brisamar: {
      luz: 0.1 + 0.9 * tramo(fr, T.v600, T.v600 + 8),
      corte: 0,
      cono: sp(fr, T.helad - 2, 10, 160),
      cola: T.v600 - 6,
      colaCuantos: R.cola?.[1] ?? 11,
      adentro: {llena: fr >= T.v600, placas: 0, mostrador: 0, brillo: 0, cliente: 0},
    },
    turista: tur
      ? {x: turistaX(fr), z: turistaZ(fr), rumbo: Math.PI / 2 - (Math.PI / 2 - 0.5) * gira, paso: camina ? fr * 0.26 : 0, celu: tramo(fr, T.busca - 2, T.busca + 6) * (1 - tramo(fr, TUR.llega, TUR.llega + 8))}
      : null,
  };
};

// ---------- Los textos de arriba: cada frase de Pedro, con su palabra resaltada ----------
const GRUPOS: Grupo[] = [
  ...(sinAdivina ? [{nota: 0, clave: R.claves[0], hasta: CORTE_A}] : [{nota: 0, clave: R.claves[0]}, {nota: 1, clave: R.claves[1]}]),
  ...R.claves.slice(2, 23).map((clave, k): Grupo => ({nota: k + 2, clave})),
  {nota: 23, clave: R.claves[23], hasta: T.pide - 3},
];

// ---------- Los globitos ----------
const OPINIONES: [number, string, string][] = [T.artesanal, T.buenisimo, T.espectacular].map((en, k) => [en, R.opiniones[k][0], R.opiniones[k][1]]);
// las reseñas que le llegan a el primero al final (alrededor del local)
const RESENAS = R.resenas;
const LLEGAN = T.que23 - 2; // la primera reseña que llega


// "Solo acercando el celular": la toma real de American Cotton (Javier dio el OK), como en "Dos restaurantes"
const TOMA = T.solo - 4 - 8; // el frame en que empezaría la toma (se saltean sus primeros 8 cuadros)
const TOMA_FIN = TOMA + 140;
const TEL2 = T.dejar + 2; // el celu de la reseña
const TomaReal: React.FC = () => {
  const frame = useCurrentFrame();
  const entra = tramo(frame, T.solo - 4, T.solo + 1);
  const op = entra * (1 - tramo(frame, TOMA_FIN - 16, TOMA_FIN - 2));
  if (op <= 0) return null;
  return (
    <AbsoluteFill style={{opacity: op, transform: `scale(${1.06 - 0.06 * Easing.out(Easing.cubic)(entra)})`}}>
      <Sequence from={TOMA} layout="none">
        <OffthreadVideo src={staticFile('crudos/47-nfc.mp4')} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </Sequence>
    </AbsoluteFill>
  );
};

// una ficha que entra en su lugar y se va (las dos de la adivinanza, la de cada una de cerca, la del problema)
const Aparece: React.FC<{desde: number; hasta: number; x: number; top: number; escala?: number; children: React.ReactNode; sacude?: number}> = ({desde, hasta, x, top, escala = 1, children, sacude = -999}) => {
  const frame = useCurrentFrame();
  if (frame < desde - 1 || frame > hasta + 7) return null;
  const e = sp(frame, desde, 13, 190) * (1 - tramo(frame, hasta, hasta + 7));
  const golpe = frame >= sacude && frame < sacude + 14 ? Math.sin((frame - sacude) * 2.2) * 16 * (1 - (frame - sacude) / 14) : 0;
  return (
    <div style={{position: 'absolute', left: x, top, transform: `translate(-50%, 0) translateX(${golpe}px) translateY(${(1 - e) * -40}px) scale(${escala * (0.7 + 0.3 * e)})`, transformOrigin: '50% 0%', opacity: Math.min(1, e * 1.5)}}>
      {children}
    </div>
  );
};

// la línea punteada de cada ficha a su heladería (mientras se adivina)
const Hilo: React.FC<{desde: number; hasta: number; de: [number, number]; a: V3}> = ({desde, hasta, de, a}) => {
  const frame = useCurrentFrame();
  if (frame < desde || frame > hasta + 6) return null;
  const [x, y] = camara.proyectar(frame, a);
  const e = tramo(frame, desde, desde + 10) * (1 - tramo(frame, hasta, hasta + 6));
  const largo = Math.hypot(x - de[0], y - de[1]);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: e}}>
      <line x1={de[0]} y1={de[1]} x2={de[0] + (x - de[0]) * e} y2={de[1] + (y - de[1]) * e} stroke="#FFFFFF" strokeWidth={9} strokeDasharray="16 12" strokeLinecap="round" />
      <line x1={de[0]} y1={de[1]} x2={de[0] + (x - de[0]) * e} y2={de[1] + (y - de[1]) * e} stroke="#3C4043" strokeWidth={4} strokeDasharray="16 12" strokeLinecap="round" />
      {largo > 0 && <circle cx={x} cy={y} r={10 * e} fill="#FFFFFF" stroke="#3C4043" strokeWidth={4} />}
    </svg>
  );
};

const Sonidos: React.FC = () => {
  const lista: [number, string, number][] = [
    [0, 'woosh-grave', 0.3], [T.dos, 'pop', 0.25], [T.helad, 'pop', 0.25], [T.misma, 'pop', 0.15], [T.cuadra + 8, 'whoosh', 0.3],
    ...(sinAdivina ? [] : [...TICS_RELOJ.map((en): [number, string, number] => [en, 'tic', 0.5]), [CERO, 'chicharra', 0.42] as [number, string, number]]),
    [T.la1 - 2, sinAdivina ? 'zoom' : 'whip', 0.32], [T.helado1, 'woosh-grave', 0.22],
    ...OPINIONES.map(([en]): [number, string, number] => [en, 'ding', 0.14]),
    [T.v23, 'tun', 0.55],
    [T.y2 - 2, 'whip', 0.32], [T.normal, 'mouse-click', 0.3], [T.v600, 'cha-ching', 0.42], [T.res600 + 6, 'whoosh', 0.3],
    [TUR.desde - 2, 'woosh-grave', 0.3], [T.barrio - 4, 'pop', 0.2],
    [T.busca - 4, 'whip', 0.28], [T.enGoogle + 4, 'page-turn', 0.35], [T.primero, 'ding', 0.26], [T.confianza + 4, 'mouse-click', 0.5],
    [T.spoiler, 'vine-boom', 0.5], [T.no11, 'woosh-grave', 0.4], [T.mejor - 3, 'tun', 0.42], [T.mejor + 2, 'pop', 0.2],
    [T.entonces - 4, 'whoosh', 0.3], [T.noEsta, 'ding', 0.2],
    [T.simplemente - 4, 'whip', 0.32], [T.simplemente + 4, 'pop', 0.2], [TUR.llega - 2, 'pop', 0.16],
    ...TICS.map((en): [number, string, number] => [en, 'mouse-click', 0.3]), [T.abajo, 'tun', 0.42],
    [T.entonces2 - 4, 'woosh-grave', 0.32], [T.ese, 'tun', 0.42],
    [T.lo + 2, 'zoom', 0.4], [T.esto, 'fahhh', 0.5],
    [T.mostrador, 'ding', 0.28], [T.mesas, 'pop', 0.22], [T.mesas + 4, 'pop', 0.22], [T.mesas + 8, 'pop', 0.22],
    [T.cliente, 'whoosh', 0.22], [T.solo - 6, 'chasquido', 0.3], [TOMA + 40, 'pop', 0.25],
    [TEL2, 'whip', 0.25], [T.barato - 6, 'mouse-click', 0.4], [T.barato, 'ding', 0.32],
    [T.que23 - 4, 'whoosh', 0.25], ...RESENAS.map((_, k): [number, string, number] => [LLEGAN + k * 5, 'pop', 0.12]),
    [T.negocio, 'cha-ching', 0.35], [T.pide, 'ding', 0.32],
  ];
  // el teclado mientras escribe "heladería"
  for (let fr = T.heladeria; fr < T.enGoogle; fr += 3) lista.push([fr, 'tic', 0.06]);
  for (let fr = TEL2 + 18; fr < T.sencillo + 6; fr += 3) lista.push([fr, 'tic', 0.05]);
  return (
    <>
      {lista.map(([en, s, v], k) => (
        <Sequence key={k} from={en} durationInFrames={90} layout="none">
          <Audio src={staticFile(`sfx/${s}.wav`)} volume={v} />
        </Sequence>
      ))}
    </>
  );
};

// la escala del celular: más chico que en "Dos restaurantes", así no lo tapan los textos de arriba
const Celu: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill style={{transform: 'scale(0.86)', transformOrigin: '540px 1745px'}}>{children}</AbsoluteFill>;

const Video: React.FC = () => {
  const frame = useCurrentFrame();
  // el celular de Google, la placa grande y el de la reseña: la ciudad detrás se desenfoca y se aclara
  const tel = Math.max(
    tramo(frame, T.busca - 4, T.busca + 6) * (1 - tramo(frame, T.entonces - 6, T.entonces + 4)),
    tramo(frame, T.esto - 2, T.esto + 4) * (1 - tramo(frame, T.mostrador - 8, T.mostrador)),
    tramo(frame, TEL2, TEL2 + 9) * (1 - tramo(frame, T.que23 - 4, T.que23 + 5)),
  );
  // el primero: las reseñas que le llegan al final
  const nuevas = RESENAS.filter((_, k) => frame >= LLEGAN + k * 5).length;
  const cuenta = UNO.resenas + Math.round(tramo(frame, LLEGAN, LLEGAN + 60) * 41);
  // el puesto de el primero en Google: baja cada vez que otra se le pone arriba
  const puesto = 9 + TICS.filter((tk) => frame >= tk + 2).length;
  return (
    <AbsoluteFill style={{background: '#ECEBE6'}}>
      <AbsoluteFill style={{filter: tel > 0 ? `blur(${tel * 14}px)` : undefined}}>
        <Escena3D pose={camara.pose} estado={estado} />
        <TomaReal />
      </AbsoluteFill>
      <AbsoluteFill style={{background: `rgba(244,243,239,${tel * 0.42})`}} />

      {/* el gancho: las dos, en la misma cuadra */}
      <Proyectado punto={sobre(R1, 11.6)}>
        <Etiqueta texto={UNO.nombre} desde={T.dos} hasta={T.cuadra + 6} />
      </Proyectado>
      <Proyectado punto={sobre(R2, 11.6)}>
        <Etiqueta texto={DOS.nombre} desde={T.helad} hasta={T.cuadra + 6} />
      </Proyectado>
      <LineaCuadra proy={camara.proyectar} desde={[R1.x + 1.0, CORDON + 0.05, RESTO.frente + 2.25]} hasta={[R2.x - 1.0, CORDON + 0.05, RESTO.frente + 2.25]} aparece={T.misma - 2} fin={sinAdivina ? CORTE_A : T.la1 - 4} />

      {/* "y solo 23 reseñas" / "helado normal": las opiniones */}
      {OPINIONES.map(([en, autor, texto], k) => (
        <div key={autor} style={{position: 'absolute', left: 0, right: 0, top: 1150 + k * 128, display: 'flex', justifyContent: 'center'}}>
          <Globo desde={en} hasta={T.v23 - 4} cola={0} tam={30} arriba={<span style={{display: 'flex', gap: 10, alignItems: 'center'}}><Estrellas tam={26} /><span style={{fontSize: 22, color: '#5F6368'}}>{autor}</span></span>}>
            {texto}
          </Globo>
        </div>
      ))}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1300, display: 'flex', justifyContent: 'center'}}>
        <Globo desde={T.normal} hasta={T.v600 - 2} cola={0} tam={32} arriba={<span style={{display: 'flex', gap: 10, alignItems: 'center'}}><Estrellas llenas={R.normal.estrellas} tam={26} /><span style={{fontSize: 22, color: '#5F6368'}}>{R.normal.autor}</span></span>}>
          {R.normal.texto}
        </Globo>
      </div>

      {/* "llega alguien que no es del barrio" */}
      <Proyectado punto={[turistaX(frame) + 0.2, CORDON + 0.15, TUR.z + 0.9]}>
        <Chip desde={T.barrio - 4} hasta={T.busca} tam={42}>{R.llega}</Chip>
      </Proyectado>

      {/* "no está perdiendo por el helado" */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1240, display: 'flex', justifyContent: 'center'}}>
        <Chip desde={T.noEsta} hasta={T.simplemente - 12} color="#FFFFFF" fondo={VERDE} tam={40}>{R.bueno}</Chip>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1350, display: 'flex', justifyContent: 'center'}}>
        <Globo desde={T.helado12} hasta={T.simplemente - 12} cola={0} tam={30} arriba={<span style={{display: 'flex', gap: 10, alignItems: 'center'}}><Estrellas tam={26} /><span style={{fontSize: 22, color: '#5F6368'}}>{R.opiniones[0][0]}</span></span>}>
          {R.opinionBuena}
        </Globo>
      </div>

      {/* "simplemente": el turista se suma a la cola de el segundo, la primera en Google */}
      <Proyectado punto={[TUR.x2 + 0.3, CORDON + 1.75, TUR.z2]}>
        <Chip desde={TUR.llega - 2} hasta={T.entonces2 - 2} tam={34}>{R.primeroEnGoogle}</Chip>
      </Proyectado>

      {/* "es una tarjetita que vos dejás en el mostrador o en las mesas" */}
      <Proyectado punto={[PLACA_W[0], PLACA_W[1] + 0.2, PLACA_W[2]]}>
        <PastillaOro desde={T.mostrador} hasta={T.cliente} tam={28}>Tarjeta NFC</PastillaOro>
      </Proyectado>
      {MESAS.map((_, k) => {
        const [x, y, z] = PLACA_MESA(k);
        return (
          <Proyectado key={k} punto={[R1.x + x, CORDON + y + 0.15, RESTO.frente + z]}>
            <PastillaOro desde={T.mesas + k * 4} hasta={T.cliente} tam={22}>NFC</PastillaOro>
          </Proyectado>
        );
      })}

      {/* "te puede cambiar el negocio": llegan las reseñas y el contador sube */}
      {RESENAS.map(([texto, dx, dz], k) => (
        <Proyectado key={'r' + k} punto={[R1.x + dx * 0.75, CORDON + 1.5, RESTO.frente + dz]}>
          <Globo desde={LLEGAN + k * 5} hasta={FIN_VOZ + COLA_FIN} arriba={<Estrellas tam={26} />} cola={30} tam={30}>
            {texto}
          </Globo>
        </Proyectado>
      ))}
      <Proyectado punto={[R1.x, CORDON + 4.4, R1.z + 1.8]}>
        <Etiqueta texto={UNO.nombre} desde={LLEGAN + 6} oro={T.cambiar} tam={40} extra={<span style={{fontWeight: 700}}>★ {UNO.nota.toFixed(1).replace('.', ',')} · {nuevas ? cuenta : UNO.resenas}</span>} />
      </Proyectado>

      {/* lo que va encima de la ciudad: los carteles pegados a la ciudad (zIndex 1) quedan siempre debajo */}
      <AbsoluteFill style={{zIndex: 2}}>
      <Niebla alto={1.3} />

      {/* las fichas de Google: las dos mientras se adivina, cada una de cerca y las dos juntas */}
      <Hilo desde={T.cuadra + 10} hasta={sinAdivina ? CORTE_A : T.la1 - 3} de={[290, 700]} a={sobre(R1, 10)} />
      <Hilo desde={T.cuadra + 13} hasta={sinAdivina ? CORTE_A : T.la1 - 3} de={[790, 700]} a={sobre(R2, 10)} />
      <Aparece desde={T.cuadra + 6} hasta={sinAdivina ? CORTE_A : T.la1 - 3} x={290} top={525}>
        <FichaHelado numero={1} nombre={UNO.nombre} nota={UNO.nota} resenas={UNO.resenas} categoria={CATEGORIA} color={ROJO} enfasis={0} ancho={430} />
      </Aparece>
      <Aparece desde={T.cuadra + 9} hasta={sinAdivina ? CORTE_A : T.la1 - 3} x={790} top={525}>
        <FichaHelado numero={2} nombre={DOS.nombre} nota={DOS.nota} resenas={DOS.resenas} categoria={CATEGORIA} color={VERDE} enfasis={0} ancho={430} />
      </Aparece>
      <Aparece desde={T.la1 + 2} hasta={T.y2 - 3} x={540} top={540} escala={1.12} sacude={T.v23 + 1}>
        <FichaHelado numero={1} nombre={UNO.nombre} nota={UNO.nota} resenas={UNO.resenas} categoria={CATEGORIA} color={ROJO} enfasis={frame >= T.v23 ? sp(frame, T.v23, 10, 200) : 0} ancho={470} />
      </Aparece>
      <Aparece desde={T.y2 + 2} hasta={TUR.desde - 2} x={540} top={540} escala={1.12}>
        <FichaHelado numero={2} nombre={DOS.nombre} nota={DOS.nota} resenas={DOS.resenas} categoria={CATEGORIA} color={VERDE} enfasis={frame >= T.v600 ? sp(frame, T.v600, 10, 200) : 0} ancho={470} />
      </Aparece>
      {/* "ese problema" */}
      <Aparece desde={T.ese} hasta={T.lo + 2} x={540} top={560} escala={1.12} sacude={T.ese + 2}>
        <FichaHelado numero={puesto} nombre={UNO.nombre} nota={UNO.nota} resenas={UNO.resenas} categoria={CATEGORIA} color={ROJO} enfasis={1} ancho={470} extra={<span style={{color: ROJO, fontWeight: 700}}> · puesto {puesto} en Google</span>} />
      </Aparece>

      {!sinAdivina && <Reloj desde={RELOJ} cero={CERO} tics={TICS_RELOJ} top={1320} />}
      <RankingGoogle desde={T.simplemente + 2} hasta={T.entonces2 - 4} tics={TICS} abajo={T.abajo} top={520} r={RANKING} />
      <PlacaGrande desde={T.esto} hasta={T.mostrador - 6} top={700} lado={560} />

      {/* los celulares */}
      <Celu>
        <Telefono desde={T.busca - 4} hasta={T.entonces - 6}>
          <PantallaBusqueda escribe={[T.heladeria, T.enGoogle]} resultados={T.enGoogle + 4} ovalo={T.primero} toque={T.confianza + 4} baja={T.no11 - 2} nueve={T.no11 + 16} burbuja={T.mejor + 2} b={BUSQUEDA} />
        </Telefono>
        <Telefono desde={TEL2} hasta={T.que23 - 4}>
          <PantallaResena estrellas={TEL2 + 6} escribe={[TEL2 + 18, T.sencillo + 6]} publica={T.barato - 6} listo={T.barato} r={RESENA} />
        </Telefono>
      </Celu>

      <Titulares datos={{notas: N}} grupos={GRUPOS} f={f} top={300} />
      <Logo desde={T.finNegocio + 2} nfc={T.finNegocio + 8} top={300} escala={0.82} />
      <Comenta desde={T.pide} sigue={T.yPide} top={570} pildora={fin.pildora} bajada={fin.bajada} />
      <Confeti desde={T.pide + 1} y={620} />

      {!sinAdivina && <Destello en={CERO} color="#E5483B" fuerza={0.35} />}
      <Destello en={T.v600 + 2} color="#4ADE80" fuerza={0.25} />
      <Destello en={T.esto} color="#FFFFFF" fuerza={0.85} dura={12} />
      </AbsoluteFill>

      <Sequence from={INICIO} layout="none">
        <Audio src={staticFile(voz)} />
      </Sequence>
      <Sonidos />
    </AbsoluteFill>
  );
};
return {Video, duracion};
};

