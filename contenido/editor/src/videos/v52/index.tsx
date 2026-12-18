// #52 · "¿Querés emprender y no sabés qué vender?" (24/10/2026). El 8 de la página de guiones: le habla al que quiere
// emprender y el producto no aparece hasta "Mirá" (Pedro: "para generar suspenso"). Voz de Pedro, 18 notas de WhatsApp
// (crudo-52-voz.mjs → node voz.mjs 52); al grabar cambió el bodegón por "500 reseñas contra 15".
// Cómo se edita (Pedro, 24/10): microcortes, tomas de pocos segundos que cambian todo el tiempo, cada una a su velocidad
// y con su encuadre (sin cámara lenta ni zoom grande); Google Maps cuando habla de los restaurantes; las tomas, de todo
// su iCloud, no siempre las mismas; y lo que no esté filmado se anima (como las heladerías).
// Tomas (crudo-52.mjs): Mercado Libre filmado con la mano (su dirección tapada), Google Maps en San Telmo, tres frentes
// sin nombres a la vista (ferretería, mercería y el bodegón, que dio permiso), las mesas del bodegón, el toque y el QR en
// American Cotton (Javier dio el OK), Riko's, la farmacia y Microscalp (las fotos de la web), los cuatro diseños, el
// armado, el escritorio, las 5 saliendo del bolsillo, pegando una placa en American Cotton, la plata y la ciudad.
// Animado: "un producto" tachado → "más clientes", las cinco estrellas, 500 contra 15 reseñas (fichas de EJEMPLO), los
// tres tachados y el buscador del panel.
// v2 (Pedro, 24/10): arranca con un depósito de cajas (Mixkit, libre) y sigue con el scroll de Mercado Libre; fuera la
// grilla de fundas ("la animación de los celulares es muy mala"); en "podés arrancar con simplemente 5", la foto de día
// con las 5 en la mano, y en "te entran en el bolsillo", él guardándolas (no sacándolas).
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import subs from '../../../public/subs/52.json';
import {Camara} from '../../coloz/Camara';
import {Destellos} from '../../coloz/Clima';
import {Estrella, Etiqueta, FPS, FichaLocal, Fondo, Rotulo, TituloGancho, frena, pulso, rampa, resorte} from '../../coloz/escena';
import {GuiaTikTok} from '../../coloz/GuiaTikTok';
import {PantallaSegura, SUBS_PANTALLA} from '../../coloz/PantallaSegura';
import {lector} from '../../coloz/guion';
import {COLOR, FUENTE, cargarFuente} from '../../coloz/marca';
import {Sonidos} from '../../coloz/Sonidos';
import {Subtitulos, type Palabra} from '../../coloz/Subtitulos';
import {Textos} from '../../coloz/Textos';
import type {Sonido, Texto, Toma} from '../../coloz/tipos';
import {FichaCartel} from '../v43';
import {Cruz} from '../v51';

cargarFuente();

const PALABRAS = subs as Palabra[];
const {dice, termina} = lector(PALABRAS, '52');

const T = {
  escucha: dice('escuchá') - 0.05, // se va el título
  ropa: dice('ropa'),
  fundas: dice('fundas'),
  china: dice('china'),
  algo: dice('algo'),
  todos: dice('todos') - 0.05, // "Todos te dicen lo mismo…": Mercado Libre
  buscas: dice('lo', 2) - 0.05, // "Lo buscás y hay miles vendiendo lo mismo que vos": se van las tarjetas
  buscas2: dice('buscás') - 0.05, // la pantalla se multiplica (v7)
  vos: dice('mismo', 2) - 0.05, // "…lo mismo que vos": uno de los 64, en dorado
  miles: dice('miles'),
  obviamente: dice('obviamente') - 0.06, // "Obviamente más barato": la etiqueta de %
  barato: dice('barato'),
  frentes: dice('yo', 2) - 0.06, // "Yo hice al revés. No le vendo a la gente, le vendo a los negocios": tres frentes
  prod: dice('les') - 0.35, // "Y no les vendo un producto, les vendo más clientes"
  producto: dice('producto'),
  clientes: dice('clientes'),
  // v6 (Pedro, 24/10): primero por qué un local necesita reseñas y después, como respuesta, la demostración.
  maps: dice('porque', 2) - 0.06, // "Porque hoy en día, cuando buscás dónde comer…": Google Maps
  como: dice('cómo') - 0.12, // "¿Y cómo hace un negocio para tener más reseñas?": el de 15 queda solo, con un "?"
  mira: dice('mirá') - 0.06, // "Mirá, el cliente apoya el celu en la placa…": el producto, por primera vez
  sin: dice('sin') - 0.06, // "Sin buscarlo, sin pasos, en 5 segundos": el QR
  // v10 (24/10): la prueba de que funciona, con el caso real (el dueño dio permiso; 624 el 24/10, lo contó Pedro)
  bodegon: dice('bodegón') - 0.18, // "Un bodegón que tiene mi placa…": su barra, con el exhibidor
  pasoB: dice('pasó') - 0.08, // "…pasó de 553 reseñas a 624 en 22 días": su ficha
  n553: dice('553'),
  n624: dice('624'),
  dias22: dice('22'),
  sino: dice('sino') - 0.06, // "sino con cualquier tipo de negocio": tres clientes
  las: dice('las') - 0.04, // "Las reseñas inspiran confianza": las estrellas
  confianza: dice('confianza'),
  si: dice('si') - 0.06, // "Si una persona ve un local que tiene 500…": las dos fichas
  n500: dice('500'),
  otro: dice('otro'),
  n15: dice('15'),
  claramente: dice('claramente'),
  para: dice('para', 3) - 0.06, // "Para arrancar a vender esto no necesitás…": los tachados (antes, "para tener" y "para dejarle")
  necesitas: dice('necesitás'),
  local: dice('local', 3),
  deposito: dice('depósito'),
  programar: dice('programar'),
  para2: dice('para', 4) - 0.06, // "Para configurar cada placa…": el buscador
  escribis: dice('escribís'),
  negocio3: dice('negocio', 4), // "…el nombre del negocio"
  yo3: dice('yo', 3) - 0.06, // "Yo las diseño…"
  programo: dice('programo') - 0.08,
  escritorio: dice('una', 2) - 0.1, // "una por una en mi escritorio"
  podes: dice('podés') - 0.06, // "Podés arrancar con simplemente 5": las 5 en la mano, de día
  entran: dice('entran') - 0.3, // "y te entran en el bolsillo": las guarda
  salis: dice('salís') - 0.06, // "Salís a venderlas por tu ciudad": pegando una placa en un local
  plata: dice('podés', 2) - 0.3, // "y le podés sacar hasta 20.000": la plata
  veinte: dice('20.000'),
  ciudad: dice('negocios', 2) - 0.08, // "Y negocios hay infinitos": la ciudad
  comenta: dice('comentá'),
  fin: termina('escribo'),
};
// La ciudad dura 4,5 s y al final vuelve el marco de la ventana: el video termina antes.
export const DURACION_52 = Math.round(Math.min(T.fin + 1.2, T.ciudad + 4.25) * FPS) / FPS;
const cuadro = (s: number) => Math.round(s * FPS);
// En 47-nfc el celu toca la placa a los 2,13 s y la reseña aparece a los 2,82 (en el archivo).
const TOQUE = T.mira + 2.13;
const RESENA = T.mira + 2.82;
const QR = T.mira + 4.66; // termina el toque: el QR (en "Sin buscarlo")
const FRENTE = (T.prod - T.frentes) / 3;
// Google Maps sigue de fondo de las tarjetas de los rubros, hasta "Las reseñas": apenas más lento (no se nota en un mapa).
const MAPS_VEL = 5.6 / (T.las - T.maps);
const FABRICO = T.programo + (T.escritorio - T.programo) * 0.5;
// Mercado Libre va a su velocidad, de "Todos te dicen lo mismo" hasta "algo de China" (Pedro, 24/10).
const ML = T.todos;
// La grilla: 2 × 2 en "buscás", 4 × 4 a mitad de camino y 8 × 8 en "miles".
const M4 = T.buscas2 + (T.miles - T.buscas2) * 0.5;
const M8 = T.miles - 0.06;
// En 52-bolsillo las 5 entran de una entre los 9,3 y los 10,8 s (antes le cuesta meterlas: Pedro, 24/10).
const GUARDA = 9.3;

// Lo filmado: [archivo, desde, hasta, desde dónde se toma el archivo, velocidad, estilo]. Ninguna toma se corta por
// adentro ni se repite, y todas van a su velocidad (la cámara rápida del armado es la única, a propósito).
type Clip = [string, number, number, number, number?, 'borroso'?];
const CLIPS: Clip[] = [
  ['52-estanteria', 0, T.escucha, 0, 2], // un depósito chico con estanterías de pedidos (Pexels): la pregunta. Viene en cámara lenta: al doble, a velocidad normal (Pedro, 24/10)
  ['52-pedido.jpg', T.escucha, ML, 0], // "porque yo estuve igual": él en el auto con el pedido terminado (la etiqueta, tapada)
  ['52-ml', ML, T.buscas2, 0],
  // v7 (Pedro: el mercado de calle "se ve pobre"): su Mercado Libre se multiplica, 4, 16 y 64 celus iguales
  ['52-muro-2', T.buscas2, M4, T.buscas2 - ML - 3.2],
  ['52-muro-4', M4, M8, M4 - ML - 3.2],
  ['52-muro-8', M8, T.obviamente, M8 - ML - 3.2],
  ['52-descuento', T.obviamente, T.frentes, 0], // una etiqueta de % sobre rojo (Pexels)
  ['52-frente-1.jpg', T.frentes, T.frentes + FRENTE, 0],
  ['52-frente-2.jpg', T.frentes + FRENTE, T.frentes + 2 * FRENTE, 0],
  ['52-frente-3.jpg', T.frentes + 2 * FRENTE, T.prod, 0],
  ['52-mesas.jpg', T.prod, T.maps, 0, 1, 'borroso'], // de fondo de "un producto → más clientes"
  ['52-maps', T.maps, T.las, 0, MAPS_VEL], // y encima, en "cualquier tipo de negocio", las tarjetas de los rubros
  ['47-nfc', T.mira, QR, 0],
  ['47-qr', QR, T.bodegon, 0],
  ['11-barra.jpg', T.bodegon, T.pasoB, 0], // la barra del bodegón con su exhibidor (dio permiso)
  ['42n-mesa', T.para, T.para2, 0.4, 1, 'borroso'], // de fondo de los tachados
  ['42n-cuatro', T.yo3, T.programo, 0.4], // "Yo las diseño": los cuatro diseños
  ['42n-chips', T.programo, FABRICO, 0.3, 2], // "las programo y las fabrico": el armado, en cámara rápida
  ['10n-escritorio', FABRICO, T.podes, 0.4], // "una por una en mi escritorio"
  ['45-cinco.jpg', T.podes, T.entran, 0], // las 5 en la mano, de día
  ['52-bolsillo', T.entran, T.salis, GUARDA], // las guarda en el bolsillo
  ['47-pega-mostrador', T.salis, T.plata, 0.4],
  ['10-plata', T.plata, T.ciudad, 0],
  ['52-ciudad', T.ciudad, 999, 0],
];
const TOMAS: Toma[] = [
  {desde: 0, hasta: T.escucha, zoom: [1.0, 1.06], foco: [50, 50], efecto: 'suave'}, // las estanterías
  {desde: T.escucha, hasta: ML, zoom: [1.04, 1.12], foco: [60, 60], efecto: 'latigazo'}, // el pedido en la mano
  {desde: ML, hasta: T.buscas2, zoom: [1.0, 1.0], foco: [50, 50], efecto: 'latigazo'}, // Mercado Libre, como lo filmó
  // cada grilla entra al doble (su celu de arriba a la izquierda ocupa la pantalla) y se aleja: un solo zoom hacia atrás
  {desde: T.buscas2, hasta: M4, zoom: [2, 1], foco: [0, 0], efecto: 'suave'},
  {desde: M4, hasta: M8, zoom: [2, 1], foco: [0, 0], efecto: 'suave'},
  {desde: M8, hasta: M8 + 0.45, zoom: [2, 1], foco: [0, 0], efecto: 'suave'},
  {desde: M8 + 0.45, hasta: T.obviamente, zoom: [1, 1], foco: [50, 50], efecto: 'suave'}, // quieta: arriba se marca uno
  {desde: T.obviamente, hasta: T.frentes, zoom: [1.04, 1.12], foco: [50, 60], efecto: 'golpe'}, // la etiqueta de %
  {desde: T.frentes, hasta: T.frentes + FRENTE, zoom: [1.08, 1.14], foco: [50, 45], efecto: 'latigazo'},
  {desde: T.frentes + FRENTE, hasta: T.frentes + 2 * FRENTE, zoom: [1.06, 1.12], foco: [45, 50], efecto: 'golpe'},
  {desde: T.frentes + 2 * FRENTE, hasta: T.prod, zoom: [1.04, 1.12], foco: [50, 55], efecto: 'latigazo', lado: 'izq'},
  {desde: T.prod, hasta: T.maps, zoom: [1.1, 1.2], foco: [50, 50], efecto: 'suave'},
  {desde: T.maps, hasta: T.las, zoom: [1.0, 1.1], foco: [50, 50], efecto: 'entrada'},
  {desde: T.mira, hasta: T.mira + 0.3, zoom: [1.18, 1.04], foco: [48, 60], efecto: 'entrada'},
  {desde: T.mira + 0.3, hasta: RESENA, zoom: [1.04, 1.1], foco: [48, 60], efecto: 'suave'},
  // "para dejarle la reseña al negocio en Google": el celu se acerca hasta que se ven las estrellas para tocar
  {desde: RESENA, hasta: QR, zoom: [1.12, 1.4], foco: [60, 68], efecto: 'suave'},
  {desde: QR, hasta: T.bodegon, zoom: [1.04, 1.12], foco: [55, 55], efecto: 'entrada'},
  {desde: T.bodegon, hasta: T.pasoB, zoom: [1.04, 1.14], foco: [50, 55], efecto: 'latigazo'},
  {desde: T.para, hasta: T.para2, zoom: [1.1, 1.25], foco: [50, 50], efecto: 'suave'},
  {desde: T.yo3, hasta: T.programo, zoom: [1.04, 1.1], foco: [50, 60], efecto: 'latigazo'},
  {desde: T.programo, hasta: FABRICO, zoom: [1.06, 1.12], foco: [45, 62], efecto: 'golpe'},
  {desde: FABRICO, hasta: T.podes, zoom: [1.04, 1.1], foco: [50, 55], efecto: 'latigazo', lado: 'izq'},
  {desde: T.podes, hasta: T.entran, zoom: [1.06, 1.14], foco: [50, 60], efecto: 'golpe'},
  {desde: T.entran, hasta: T.salis, zoom: [1.3, 1.36], foco: [50, 35], efecto: 'latigazo'}, // la cintura y el bolsillo, casi sin pantalón
  {desde: T.salis, hasta: T.plata, zoom: [1.04, 1.1], foco: [50, 55], efecto: 'latigazo'},
  {desde: T.plata, hasta: T.ciudad, zoom: [1.04, 1.1], foco: [50, 60], efecto: 'golpe'},
  {desde: T.ciudad, hasta: 999, zoom: [1.2, 1.28], foco: [30, 55], efecto: 'entrada'}, // sin el marco de la ventana
];

// Tarjetas de fotos que caen una por palabra y se apilan, un poco torcidas (Pedro, 24/10: "imágenes cuando decís ropa,
// fundas, cosas de China" y "en cualquier tipo de negocio, foto de barbería, de restaurante…"). Las de los rubros llevan
// el nombre abajo, porque la voz no los dice. Todas de Pexels (libres, en crudo-52.mjs): desde la v6 la placa aparece
// recién en "Mirá", así que el restaurante y la farmacia ya no son el bodegón ni Almeida (se veía la placa).
type Tarjeta = {en: number; hasta: number; src: string; x: number; y: number; giro: number; rotulo?: string};
const ANCHO_T = 410;
const ALTO_T = 490;
const TARJETAS: Tarjeta[] = [
  {en: T.ropa - 0.08, hasta: T.buscas, src: '52-t-ropa.jpg', x: 300, y: 640, giro: -7},
  {en: T.fundas - 0.08, hasta: T.buscas, src: '52-t-fundas.jpg', x: 680, y: 760, giro: 6},
  {en: T.algo - 0.08, hasta: T.buscas, src: '52-t-china.jpg', x: 450, y: 1120, giro: -3},
  {en: T.sino - 0.02, hasta: T.las, src: '52-t-barberia.jpg', x: 300, y: 600, giro: -6, rotulo: 'BARBERÍA'},
  {en: T.sino + 0.28, hasta: T.las, src: '52-t-restaurante.jpg', x: 690, y: 680, giro: 5, rotulo: 'RESTAURANTE'},
  {en: T.sino + 0.58, hasta: T.las, src: '52-t-farmacia.jpg', x: 320, y: 1110, giro: 4, rotulo: 'FARMACIA'},
  {en: T.sino + 0.88, hasta: T.las, src: '52-t-gimnasio.jpg', x: 680, y: 1170, giro: -5, rotulo: 'GIMNASIO'},
];
const Tarjetas: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill>
    {TARJETAS.map((c, k) => {
      if (t < c.en || t >= c.hasta) return null;
      const p = resorte(t, c.en, 10, 230);
      const sale = rampa(t, c.hasta - 0.12, c.hasta);
      const foto = c.rotulo ? ALTO_T - 76 : ALTO_T - 28;
      return (
        <div
          key={k}
          style={{
            position: 'absolute',
            left: c.x - ANCHO_T / 2,
            top: c.y - ALTO_T / 2,
            width: ANCHO_T,
            height: ALTO_T,
            boxSizing: 'border-box',
            padding: 14,
            background: '#FFFFFF',
            borderRadius: 10,
            boxShadow: '0 22px 50px rgba(0,0,0,0.55)',
            opacity: Math.min(1, p * 2.5) * (1 - sale),
            transform: `rotate(${c.giro}deg) scale(${1.35 - 0.35 * Math.min(1.05, p)})`,
          }}
        >
          <Img src={staticFile(`crudos/${c.src}`)} style={{width: ANCHO_T - 28, height: foto, objectFit: 'cover', borderRadius: 4, display: 'block'}} />
          {c.rotulo ? <div style={{marginTop: 10, textAlign: 'center', fontFamily: FUENTE, fontWeight: 850, fontSize: 40, lineHeight: 1, color: COLOR.negro, letterSpacing: '0.02em'}}>{c.rotulo}</div> : null}
        </div>
      );
    })}
  </AbsoluteFill>
);


// "…lo mismo que vos": de los 64 celus iguales, uno se marca en dorado (vos) y los demás se apagan.
const MURO_VOS = [4, 3]; // columna y fila de la grilla de 8 × 8
const MuroVos: React.FC<{t: number}> = ({t}) => {
  if (t < T.vos - 0.06 || t >= T.obviamente) return null;
  const p = rampa(t, T.vos - 0.06, T.vos + 0.12, frena);
  const w = 1080 / 8;
  const h = 1920 / 8;
  return (
    <AbsoluteFill>
      {Array.from({length: 64}, (_, k) => {
        const c = k % 8;
        const r = Math.floor(k / 8);
        const es = c === MURO_VOS[0] && r === MURO_VOS[1];
        return es ? null : <div key={k} style={{position: 'absolute', left: c * w, top: r * h, width: w, height: h, background: 'rgba(14,14,12,' + 0.62 * p + ')'}} />;
      })}
      <div
        style={{
          position: 'absolute',
          left: MURO_VOS[0] * w - 4,
          top: MURO_VOS[1] * h - 4,
          width: w + 8,
          height: h + 8,
          boxSizing: 'border-box',
          border: '7px solid ' + COLOR.dorado,
          borderRadius: 8,
          boxShadow: '0 0 40px rgba(221,168,80,' + 0.9 * p + ')',
          opacity: p,
          transform: 'scale(' + (1 + 0.12 * pulso(t, T.vos + 0.05, 0.4)) + ')',
        }}
      />
    </AbsoluteFill>
  );
};

// "Y no les vendo un producto, les vendo más clientes": "UN PRODUCTO" se tacha y cae "MÁS CLIENTES".
const ProductoClientes: React.FC<{t: number}> = ({t}) => {
  const p1 = resorte(t, T.producto - 0.12, 10, 240);
  const raya = rampa(t, T.producto + 0.35, T.producto + 0.55, frena);
  const p2 = t >= T.clientes - 0.2 ? resorte(t, T.clientes - 0.2, 9, 260) : 0;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(120% 90% at 50% 50%, rgba(0,0,0,0.1) 40%, rgba(0,0,0,0.7) 100%)'}} />
      <Rotulo y={540} tam={100} p={p1} opacidad={1 - 0.45 * raya} borde={13}>
        UN PRODUCTO
      </Rotulo>
      {/* la raya roja que lo tacha, de izquierda a derecha */}
      <div style={{position: 'absolute', left: 170, top: 588, width: 740 * raya, height: 22, borderRadius: 11, background: '#FF2A1F', boxShadow: '0 0 24px rgba(255,40,30,0.9)', transform: 'rotate(-4deg)', transformOrigin: 'left center'}} />
      {p2 > 0 ? (
        <>
          <Rotulo y={790} tam={100} color={COLOR.dorado} p={p2} borde={13} giro={-2}>
            MÁS
          </Rotulo>
          <Rotulo y={900} tam={160} color={COLOR.dorado} p={p2} borde={18} giro={-2}>
            CLIENTES
          </Rotulo>
        </>
      ) : null}
    </AbsoluteFill>
  );
};

// "Las reseñas inspiran confianza": cinco estrellas que caen de a una y "CONFIANZA".
const Estrellas: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill>
    <Fondo t={t} tono="dorado" />
    {[0, 1, 2, 3, 4].map((k) => {
      const p = resorte(t, T.las + 0.05 + k * 0.13, 10, 260);
      if (p <= 0) return null;
      return <Estrella key={k} x={110 + k * 176} y={640} tam={160} escala={0.4 + 0.6 * Math.min(1.1, p)} opacidad={Math.min(1, p * 2)} />;
    })}
    {t >= T.confianza - 0.12 ? (
      <Rotulo y={900} tam={130} color={COLOR.dorado} p={resorte(t, T.confianza - 0.12, 10, 240)} borde={16}>
        CONFIANZA
      </Rotulo>
    ) : null}
  </AbsoluteFill>
);

// "Si una persona ve un local que tiene 500 reseñas y otro local tiene 15, claramente va a ir al de 500": dos fichas de
// EJEMPLO (los nombres y los números son inventados, como en las heladerías). Verde la que gana, rojo la que pierde.
// v6: en "¿Y cómo hace un negocio para tener más reseñas?" se va todo menos la ficha de 15, que sube al medio con un "?"
// grande arriba: la pregunta es la de ese local.
// "Un bodegón que tiene mi placa pasó de 553 reseñas a 624 en 22 días": su ficha (CASO REAL), el número que sube y +71.
const BodegonReal: React.FC<{t: number}> = ({t}) => {
  const subio = t >= T.n624 - 0.05;
  const k = rampa(t, T.n624 - 0.05, T.n624 + 0.6, frena);
  const resenas = Math.round(553 + (624 - 553) * k);
  const d = t - T.dias22;
  const temblor = d >= 0 && d < 0.32 ? Math.sin(d * 95) * 22 * (1 - d / 0.32) : 0;
  return (
    <AbsoluteFill style={{transform: temblor ? 'translate(' + temblor + 'px, ' + temblor * 0.45 + 'px) scale(1.04)' : undefined}}>
      <Fondo t={t} tono={subio ? 'dorado' : 'azul'} />
      <FichaLocal
        x={55}
        y={380}
        sello="CASO REAL"
        nombre="La Casa del Pueblo"
        rubro="Bodegón · Ingeniero Maschwitz"
        puntaje={4.6}
        resenas={resenas}
        enfasisResenas={Math.max(subio ? 0 : resorte(t, T.n553, 10, 200), subio ? resorte(t, T.n624, 10, 200) : 0)}
        colorResenas={subio ? COLOR.verde : COLOR.dorado}
        colorPuntaje={COLOR.verde}
        escala={1 + 0.04 * pulso(t, T.n624, 0.5)}
      />
      {!subio && t >= T.n553 - 0.05 ? (
        <>
          <Rotulo y={880} tam={250} color={COLOR.dorado} p={resorte(t, T.n553 - 0.05, 10, 220)} borde={18}>
            553
          </Rotulo>
          <Rotulo y={1150} tam={66} p={resorte(t, T.n553 + 0.1, 11, 220)}>
            RESEÑAS EN GOOGLE
          </Rotulo>
        </>
      ) : null}
      {subio ? (
        <>
          <Rotulo y={880} tam={250} color={COLOR.verde} p={resorte(t, T.n624 - 0.05, 10, 220)} borde={18}>
            +{Math.round(71 * k)}
          </Rotulo>
          {/* "EN 22 DÍAS" (Pedro, 24/10: más grande y exagerado): casi el doble, el 22 más grande que el resto, y entra de
              golpe desde grande, con un temblor y un golpe de sonido: un segundo impacto después del +71 */}
          {t >= T.dias22 - 0.1 ? (
            <div style={{position: 'absolute', inset: 0, transformOrigin: '540px 1250px', transform: 'scale(' + (1.9 - 0.9 * Math.min(1.05, resorte(t, T.dias22 - 0.1, 9, 260))) + ')'}}>
              <Rotulo y={1140} tam={120} color={COLOR.dorado} p={Math.min(1, resorte(t, T.dias22 - 0.1, 9, 260))} borde={15} giro={-3}>
                <span style={{whiteSpace: 'nowrap'}}>
                  <span style={{fontSize: 96}}>EN </span>
                  <span style={{fontSize: 230}}>22</span>
                  <span style={{fontSize: 124}}> DÍAS</span>
                </span>
              </Rotulo>
            </div>
          ) : null}
        </>
      ) : null}
    </AbsoluteFill>
  );
};

const Comparacion: React.FC<{t: number}> = ({t}) => {
  const gana = t >= T.claramente - 0.05;
  const pA = resorte(t, T.si + 0.1, 11, 230);
  const pB = resorte(t, T.otro - 0.1, 11, 230);
  const q = rampa(t, T.como, T.como + 0.35, frena); // la pregunta
  const pQ = t >= T.como + 0.1 ? resorte(t, T.como + 0.1, 9, 240) : 0;
  return (
    <AbsoluteFill>
      <Fondo t={t} tono={q > 0.5 ? 'azul' : gana ? 'dorado' : 'azul'} />
      {pQ > 0 ? (
        <Rotulo y={300} tam={300} color={COLOR.dorado} p={pQ} borde={20}>
          ?
        </Rotulo>
      ) : null}
      <div style={{opacity: Math.min(1, pA * 2) * (1 - q), transform: `translateY(${(1 - Math.min(1, pA)) * 40}px)`}}>
        <FichaLocal
          x={55}
          y={500}
          nombre="Bodegón La Esquina"
          rubro="Restaurante · a 300 m"
          puntaje={4.6}
          resenas={500}
          enfasisResenas={t >= T.n500 - 0.05 ? Math.min(1, resorte(t, T.n500 - 0.05, 10, 200)) : 0}
          colorResenas={gana ? COLOR.verde : COLOR.dorado}
          colorPuntaje={COLOR.verde}
          escala={1 + (gana ? 0.04 * pulso(t, T.claramente, 0.6) : 0)}
        />
      </div>
      {t >= T.otro - 0.1 ? (
        <div style={{opacity: Math.min(1, pB * 2) * (gana ? 0.55 + 0.45 * q : 1), transform: `translateY(${(1 - Math.min(1, pB)) * 40 - 300 * q}px) scale(${1 + 0.06 * q})`}}>
          <FichaLocal
            x={55}
            y={960}
            nombre="Bodegón El Rincón"
            rubro="Restaurante · a 300 m"
            puntaje={4.6}
            resenas={15}
            enfasisResenas={t >= T.n15 - 0.05 ? Math.min(1, resorte(t, T.n15 - 0.05, 10, 200)) : 0}
            colorResenas={gana ? COLOR.rojo : COLOR.dorado}
            colorPuntaje={COLOR.verde}
          />
        </div>
      ) : null}
      {/* los dos números en grande, arriba de las fichas: dorados mientras los dice, después verde el que gana y rojo el otro */}
      {t >= T.n500 - 0.08 && q < 1 ? (
        <Rotulo x={320} y={300} tam={170} color={gana ? COLOR.verde : COLOR.dorado} p={resorte(t, T.n500 - 0.08, 10, 240)} opacidad={1 - q} borde={16}>
          500
        </Rotulo>
      ) : null}
      {t >= T.n15 - 0.08 && q < 1 ? (
        <>
          <Rotulo x={545} y={360} tam={64} p={resorte(t, T.n15 - 0.08, 11, 240)} opacidad={0.8 * (1 - q)}>
            VS
          </Rotulo>
          <Rotulo x={760} y={300} tam={170} color={gana ? COLOR.rojo : COLOR.dorado} p={resorte(t, T.n15 - 0.08, 10, 240)} opacidad={1 - q} borde={16}>
            15
          </Rotulo>
        </>
      ) : null}
      {gana && q < 1 ? (
        <>
          <Etiqueta y={830} texto="VA ACÁ" marca="si" p={resorte(t, T.claramente, 11, 240)} opacidad={1 - q} tam={58} />
          <Etiqueta y={1290} texto="ACÁ NO" marca="no" p={resorte(t, T.claramente + 0.25, 11, 240)} opacidad={1 - q} tam={58} />
        </>
      ) : null}
    </AbsoluteFill>
  );
};

// "No necesitás un local, no necesitás un depósito, ni saber programar": entran de golpe y se tachan con la cruz del
// #51 (a Pedro le gustó), con temblor y destello rojo. Todo dentro de lo que TikTok deja libre (hasta 760 de ancho).
const Tachados: React.FC<{t: number}> = ({t}) => {
  const filas: {entra: number; tacha: number; emoji: string; texto: string; cruz: [number, number]}[] = [
    {entra: T.local - 0.12, tacha: T.local + 0.3, emoji: '🏪', texto: 'UN LOCAL', cruz: [640, 220]},
    {entra: T.deposito - 0.12, tacha: T.deposito + 0.35, emoji: '📦', texto: 'UN DEPÓSITO', cruz: [720, 220]},
    {entra: T.programar - 0.12, tacha: T.programar + 0.4, emoji: '💻', texto: 'SABER PROGRAMAR', cruz: [760, 220]},
  ];
  let temblor = 0;
  let destello = 0;
  for (const f of filas) {
    const d = t - f.tacha;
    if (d >= 0 && d < 0.32) {
      temblor += Math.sin(d * 95) * 20 * (1 - d / 0.32);
      destello = Math.max(destello, 0.35 * (1 - d / 0.26));
    }
  }
  const pTitulo = resorte(t, T.necesitas - 0.15, 10, 240);
  return (
    <AbsoluteFill style={{fontFamily: FUENTE}}>
      <AbsoluteFill style={{background: 'radial-gradient(120% 90% at 50% 50%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.75) 100%)'}} />
      {t >= T.necesitas - 0.15 ? (
        <Rotulo y={340} tam={92} p={pTitulo} borde={12}>
          NO NECESITÁS
        </Rotulo>
      ) : null}
      <div style={{position: 'absolute', left: 100, right: 140, top: 520, height: 900, display: 'flex', flexDirection: 'column', justifyContent: 'space-evenly', alignItems: 'center', transform: `translate(${temblor}px, ${temblor * 0.45}px)`}}>
        {filas.map((f, k) => {
          if (t < f.entra) return <div key={k} style={{height: 200}} />;
          const p = resorte(t, f.entra, 9, 260);
          const tachado = t >= f.tacha + 0.18;
          return (
            <div key={k} style={{position: 'relative', height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, opacity: Math.min(1, p * 2), transform: `scale(${1.6 - 0.6 * Math.min(1.08, p)}) rotate(${(k % 2 ? 2 : -2) * Math.min(1, p)}deg)`}}>
              <span style={{fontSize: 110, filter: tachado ? 'grayscale(0.7)' : 'none', opacity: tachado ? 0.6 : 1}}>{f.emoji}</span>
              <span style={{fontSize: 74, fontWeight: 850, color: '#FFFFFF', whiteSpace: 'nowrap', opacity: tachado ? 0.85 : 1, textShadow: '0 8px 30px rgba(0,0,0,0.9)'}}>{f.texto}</span>
              {t >= f.tacha ? <Cruz t={t} en={f.tacha} w={f.cruz[0]} h={f.cruz[1]} /> : null}
            </div>
          );
        })}
      </div>
      <AbsoluteFill style={{background: COLOR.rojo, opacity: destello, mixBlendMode: 'screen'}} />
    </AbsoluteFill>
  );
};

// "Le podés sacar hasta 20.000 pesos a cada una": el número sube en dorado (como en el #51), arriba de la plata.
const Plata: React.FC<{t: number}> = ({t}) => {
  if (t < T.veinte - 0.25 || t >= T.ciudad) return null;
  const n = Math.round(20000 * rampa(t, T.veinte - 0.2, T.veinte + 0.45, frena));
  const p = resorte(t, T.veinte - 0.25, 10, 240);
  return (
    <>
      <Rotulo y={330} tam={64} p={p} borde={10}>
        HASTA
      </Rotulo>
      <Rotulo y={410} tam={200} color={COLOR.dorado} p={p} borde={16}>
        ${n.toLocaleString('es-AR')}
      </Rotulo>
    </>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// Un sonido distinto en cada corte (dos iguales seguidos le resultan repetitivos a Pedro) y dos de meme: el vine boom de
// "miles" y la caja registradora de los 20.000.
const SONIDOS: Sonido[] = [
  {en: T.escucha, sfx: 'chasquido', vol: 0.36}, // a su foto con el pedido
  {en: ML, sfx: 'whip', vol: 0.3}, // a Mercado Libre
  {en: T.buscas2, sfx: 'zoom', vol: 0.3}, // la pantalla se multiplica
  {en: M4, sfx: 'whoosh', vol: 0.28},
  {en: M8, sfx: 'woosh-grave', vol: 0.3},
  {en: T.vos, sfx: 'tun', vol: 0.32}, // uno en dorado: vos
  {en: T.obviamente, sfx: 'whoosh', vol: 0.3}, // a la etiqueta de %
  {en: T.barato, sfx: 'tun', vol: 0.35},
  {en: T.miles, sfx: 'vine-boom', vol: 0.28},
  {en: T.frentes, sfx: 'whip', vol: 0.3},
  {en: T.frentes + FRENTE, sfx: 'chasquido', vol: 0.38},
  {en: T.frentes + 2 * FRENTE, sfx: 'whip', vol: 0.3},
  {en: T.prod, sfx: 'zoom', vol: 0.3},
  {en: T.producto + 0.35, sfx: 'punch', vol: 0.45},
  {en: T.clientes - 0.2, sfx: 'ding', vol: 0.32},
  // en "Mirá" (aparece el producto) no va ningún sonido (Pedro, 24/10)
  {en: TOQUE, sfx: 'mouse-click', vol: 0.55},
  {en: RESENA, sfx: 'ding', vol: 0.3},
  {en: QR, sfx: 'whoosh', vol: 0.3},
  {en: T.bodegon, sfx: 'chasquido', vol: 0.36},
  {en: T.pasoB, sfx: 'whoosh', vol: 0.3},
  {en: T.n553 - 0.03, sfx: 'tun', vol: 0.35},
  {en: T.n624, sfx: 'ding', vol: 0.35},
  {en: T.dias22 - 0.02, sfx: 'punch', vol: 0.45}, // "22 días": el segundo golpe
  {en: T.como, sfx: 'tun', vol: 0.32}, // la pregunta: el de 15 queda solo
  {en: T.maps, sfx: 'zoom', vol: 0.3},
  // cada tarjeta, un obturador chico (son fotos)
  ...TARJETAS.map((c): Sonido => ({en: c.en, sfx: 'shutter-modern', vol: 0.28})),
  {en: T.las, sfx: 'transicion', vol: 0.28},
  {en: T.confianza - 0.12, sfx: 'ding', vol: 0.3},
  {en: T.si, sfx: 'whoosh', vol: 0.3},
  {en: T.n500 - 0.03, sfx: 'tun', vol: 0.35},
  {en: T.n15 - 0.03, sfx: 'tun', vol: 0.3},
  {en: T.claramente, sfx: 'ding', vol: 0.32},
  {en: T.para, sfx: 'woosh-grave', vol: 0.3},
  {en: T.local - 0.12, sfx: 'whoosh', vol: 0.28},
  {en: T.local + 0.3, sfx: 'punch', vol: 0.48},
  {en: T.deposito - 0.12, sfx: 'whoosh', vol: 0.28},
  {en: T.deposito + 0.35, sfx: 'punch', vol: 0.48},
  {en: T.programar - 0.12, sfx: 'whoosh', vol: 0.28},
  {en: T.programar + 0.4, sfx: 'bone-crack', vol: 0.48},
  {en: T.para2, sfx: 'transicion', vol: 0.3},
  {en: T.negocio3 + 0.1, sfx: 'mouse-click', vol: 0.5},
  {en: T.yo3, sfx: 'whip', vol: 0.3},
  {en: T.programo, sfx: 'chasquido', vol: 0.36},
  {en: FABRICO, sfx: 'whip', vol: 0.3},
  {en: T.podes, sfx: 'zoom', vol: 0.3},
  {en: T.entran, sfx: 'whoosh', vol: 0.3},
  {en: T.salis, sfx: 'whip', vol: 0.3},
  {en: T.plata, sfx: 'chasquido', vol: 0.36},
  {en: T.veinte, sfx: 'cha-ching', vol: 0.45},
  {en: T.ciudad, sfx: 'woosh-grave', vol: 0.35},
  {en: T.comenta, sfx: 'transicion', vol: 0.28},
];
const TEXTOS: Texto[] = [{desde: T.comenta - 0.03, hasta: 999, texto: 'Comentá tu *ciudad*', estilo: 'cierre', y: 420}];
// Sin subtítulo lo que ya está escrito en grande: la pregunta del arranque, "confianza", los tachados, el 20.000 y el
// cierre.
const ESCRITO: [number, number][] = [
  [0, T.escucha],
  [T.producto - 0.01, T.maps],
  [T.confianza - 0.01, T.si],
  [T.necesitas - 0.2, T.para2],
  [T.n553 - 0.01, T.para], // los números del bodegón, en grande
  [T.veinte - 0.01, T.veinte + 0.2],
  [T.comenta - 0.05, 999],
];
const SUBS = PALABRAS.filter((w) => {
  const s = w.startMs / 1000;
  return !ESCRITO.some(([a, b]) => s >= a && s < b);
});

const video: React.CSSProperties = {width: '100%', height: '100%'};
const foto: React.CSSProperties = {width: '100%', height: '100%', objectFit: 'cover'};
const borroso: React.CSSProperties = {filter: 'blur(26px) brightness(0.42) saturate(1.2)', transform: 'scale(1.15)'};

export const V52: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{backgroundColor: COLOR.negro}}>
      <Camara tomas={TOMAS}>
        {CLIPS.map(([archivo, desde, hasta, corte, vel = 1, estilo], k) => (
          <Sequence key={k} from={cuadro(desde)} durationInFrames={cuadro(Math.min(hasta, DURACION_52)) - cuadro(desde)}>
            {archivo.endsWith('.jpg') ? (
              <Img src={staticFile(`crudos/${archivo}`)} style={{...foto, ...(estilo === 'borroso' ? borroso : {})}} />
            ) : (
              <OffthreadVideo src={staticFile(`crudos/${archivo}.mp4`)} startFrom={cuadro(corte)} playbackRate={vel} muted style={{...video, ...(estilo === 'borroso' ? borroso : {})}} />
            )}
          </Sequence>
        ))}
      </Camara>
      {t >= T.prod && t < T.maps ? <ProductoClientes t={t} /> : null}
      {t >= T.las && t < T.si ? <Estrellas t={t} /> : null}
      {t >= T.si && t < T.mira ? <Comparacion t={t} /> : null}
      {t >= T.pasoB && t < T.para ? <BodegonReal t={t} /> : null}
      {t >= T.para && t < T.para2 ? <Tachados t={t} /> : null}
      {t >= T.para2 && t < T.yo3 ? (
        <PantallaSegura>
          <FichaCartel t={t} activa={{buscar: T.escribis + 0.1, pegar: T.negocio3 + 0.1, cliente: 999, telefono: 999, activar: 999}} zoom={[[T.para2, 1.1, 50, 42]]} />
        </PantallaSegura>
      ) : null}
      {t < T.escucha + 0.3 ? (
        <TituloGancho
          t={t}
          sale={T.escucha}
          // la pregunta entera y siguiendo la voz (Pedro, 24/10: "no un estático de no sabés qué vender"): cada renglón
          // cae cuando lo dice
          renglones={[
            {texto: '¿QUERÉS EMPRENDER', tam: 84},
            {texto: 'Y NO SABÉS', tam: 104, en: dice('y') - 0.05},
            {texto: 'QUÉ VENDER?', tam: 128, dorado: true, en: dice('qué') - 0.05},
          ]}
        />
      ) : null}
      <Tarjetas t={t} />
      <MuroVos t={t} />
      <Plata t={t} />
      <Destellos
        destellos={[
          {en: RESENA, color: 'verde'},
          {en: T.n624, color: 'verde'},
          {en: T.claramente, color: 'verde'},
        ]}
      />
      <Subtitulos
        palabras={SUBS}
        doradas={['emprender', 'miles', 'barato', 'negocios', 'clientes', 'celu', 'segundos', 'reseñas', 'cualquier', '500', 'nombre', 'escritorio', 'bolsillo', 'ciudad', 'infinitos']}
        alturas={[
          {desde: 0, hasta: ML, y: 1640},
          {desde: ML, hasta: T.buscas, y: 1640},
          {desde: T.buscas, hasta: T.frentes, y: 1400},
          {desde: T.frentes, hasta: T.prod, y: 1400},
          {desde: T.prod, hasta: T.maps, y: 1560},
          {desde: T.mira, hasta: T.bodegon, y: 480}, // arriba: abajo están la placa y el celu
          {desde: T.bodegon, hasta: T.pasoB, y: 1640},
          {desde: T.pasoB, hasta: T.para, y: 1560},
          {desde: T.maps, hasta: T.sino, y: 1400},
          {desde: T.sino, hasta: T.las, y: 1640},
          {desde: T.las, hasta: T.si, y: 1560},
          {desde: T.si, hasta: T.mira, y: 1560}, // debajo de "ACÁ NO"
          {desde: T.para, hasta: T.para2, y: 1560},
          {desde: T.para2, hasta: T.yo3, y: SUBS_PANTALLA},
          {desde: T.yo3, hasta: T.podes, y: 1500},
          {desde: T.podes, hasta: T.entran, y: 1640},
          {desde: T.entran, hasta: T.salis, y: 1600},
          {desde: T.salis, hasta: T.ciudad, y: 1500},
          {desde: T.ciudad, hasta: DURACION_52 + 1, y: 1400},
        ]}
      />
      <Textos textos={TEXTOS} />
      <Audio src={staticFile('crudos/52-voz.wav')} />
      <Sonidos sonidos={SONIDOS} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};
