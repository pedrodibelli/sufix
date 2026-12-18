// #66 · Anuncio D1 "Este bodegón sumó 87 reseñas en Google en un mes" (1/11/2026), para la campaña de dueños. Guion en
// ../../../anuncios-noviembre.md; la voz son 14 notas de WhatsApp de Pedro (crudo-66.mjs → material/66/voz-armada.wav →
// node voz.mjs 66). Pedro: "inspirate, podés hacerlo con el material que tenés". Molde: el #47 (el anuncio que vende).
// Todo es real: el bodegón (fachada, mesas, el exhibidor en la mesa), el toque con la reseña abriéndose, la búsqueda en
// Maps y las placas. No hay toma de la moza: en esa frase va la mesa con el exhibidor, y en "le señala la placa" se
// entra con zoom al exhibidor.
// · "Este bodegón sumó 87 reseñas…" la ficha del bodegón sube de 553 a 640 y "+87 reseñas en un mes" (caso real, el dueño
//   dio permiso; 640 contado por Pedro el 30/10/2026).
// · "Es la Casa del Pueblo, en Maschwitz" la fachada · "puso estos exhibidores en las mesas" las mesas y el exhibidor.
// · "Lo que antes juntaba en seis meses, lo juntó en uno" 6 MESES tachado → 1 MES.
// · La moza y "le señala la placa": la mesa y el zoom al exhibidor · "El cliente… lo prueba. Y la deja en 5 segundos" el
//   toque entero · "Si a vos te pasa…" una placa en un mostrador · "buscarte en Google" Maps · "a vos te cambia la vida"
//   otro toque · el precio grande sobre las placas, el paquete en "envío gratis" · el cierre en el escritorio.
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import subs from '../../../public/subs/66.json';
import {Camara} from '../../coloz/Camara';
import {FPS, FichaLocal, Rotulo, mezcla, pulso, rampa, resorte} from '../../coloz/escena';
import {GuiaTikTok} from '../../coloz/GuiaTikTok';
import {lector} from '../../coloz/guion';
import {COLOR, FUENTE, cargarFuente} from '../../coloz/marca';
import {Sonidos} from '../../coloz/Sonidos';
import {Subtitulos, type Palabra} from '../../coloz/Subtitulos';
import {Textos} from '../../coloz/Textos';
import type {Sonido, Texto, Toma} from '../../coloz/tipos';
import {Anillos, Carrera, Charla, Flash, Foco, Pasos, Rafaga, Reloj, Sello, temblor} from './fx';

cargarFuente();

const PALABRAS = subs as Palabra[];
const {dice, termina, estimado} = lector(PALABRAS, '66');
const CON_VOZ = !estimado;

const T = {
  mes: termina('mes'),
  es: dice('es') - 0.05, // la fachada
  unico: dice('único') - 0.15, // las mesas
  exhib: dice('exhibidores') - 0.05, // el exhibidor en la mesa
  antes: dice('lo', 2) - 0.05, // 6 meses → 1 mes
  meses: dice('meses'),
  uno: dice('uno'),
  con: dice('con') - 0.05, // la moza: la mesa
  senala: dice('señala') - 0.15, // zoom al exhibidor
  prueba: dice('cliente', 2) - 0.13, // el toque
  cinco: dice('5'),
  si: dice('si', 2) - 0.05, // la placa en un mostrador
  porque: dice('porque') - 0.05, // Maps
  vida: dice('con', 3) - 0.05, // otro toque
  sale: dice('sale') - 0.05, // las placas y el precio
  precio: dice('29000'),
  envio: dice('con', 4) - 0.05, // el paquete
  pedime: dice('pedime') - 0.05, // el cierre
  fin: termina('coloznfc.com'),
  noEs: dice('no', 2) - 0.05,
  vos2: termina('vos', 2),
  vidaPal: dice('vida'),
  unicoPrecio: dice('único', 2) - 0.05,
  mensual: dice('mensualidad') - 0.05,
  gratis: dice('gratis') - 0.05,
};
export const DURACION_66 = Math.round((T.fin + 1.6) * FPS) / FPS;
const cuadro = (s: number) => Math.round(s * FPS);
// Con la voz acelerada (1,15) el toque va un poco más rápido, así la reseña se abre justo en "5 segundos".
const VEL_NFC = Math.max(1, 2.82 / (T.cinco - T.prueba));

// Lo filmado: [archivo, desde, hasta, desde dónde se toma el archivo, velocidad].
const CLIPS: [string, number, number, number, number?][] = [
  ['47-nfc', T.prueba, T.si, 0, VEL_NFC], // la reseña se abre a los 2,82 s del archivo, en "5 segundos"
  ['47-mostrador', T.si, T.porque, 0],
  ['52-maps', T.porque, T.vida, 0, 1.3],
  ['45-toque', T.vida, T.sale, 0],
  ['45-paquete', T.envio, T.pedime, 0],
  ['45-escritorio', T.pedime, 999, 0],
];
const FOTOS: [string, number, number][] = [
  ['52-frente-3.jpg', T.es, T.unico],
  ['11-mesas.jpg', T.unico, T.exhib],
  ['11-mesa-cerca.jpg', T.exhib, T.antes],
  ['11-mesas-b.jpg', T.con, T.senala],
  ['52-mesa.jpg', T.senala, T.prueba],
  ['45-cinco.jpg', T.sale, T.envio],
];
const RESENA = T.prueba + 2.82 / VEL_NFC;
const TOMAS: Toma[] = [
  {desde: T.es, hasta: T.unico, zoom: [1.16, 1.04], foco: [50, 55], efecto: 'entrada'},
  {desde: T.unico, hasta: T.exhib, zoom: [1.04, 1.12], foco: [62, 62], efecto: 'suave'},
  {desde: T.exhib, hasta: T.antes, zoom: [1.1, 1.3], foco: [50, 40], efecto: 'entrada'},
  {desde: T.con, hasta: T.senala, zoom: [1.04, 1.14], foco: [55, 70], efecto: 'suave'},
  {desde: T.senala, hasta: T.prueba, zoom: [1.15, 1.55], foco: [50, 38], efecto: 'golpe'}, // le señala la placa
  {desde: T.prueba, hasta: T.prueba + 0.3, zoom: [1.2, 1.05], foco: [48, 68], efecto: 'entrada'},
  {desde: T.prueba + 0.3, hasta: RESENA, zoom: [1.05, 1.12], foco: [48, 68], efecto: 'suave'},
  {desde: RESENA, hasta: T.si, zoom: [1.12, 1.2], foco: [48, 68], efecto: 'golpe'}, // se abre la reseña
  {desde: T.si, hasta: T.porque, zoom: [1.12, 1.02], foco: [50, 60], efecto: 'latigazo', lado: 'izq'},
  {desde: T.porque, hasta: T.vida, zoom: [1.08, 1.0], foco: [50, 50], efecto: 'entrada'},
  {desde: T.vida, hasta: T.sale, zoom: [1.05, 1.14], foco: [48, 66], efecto: 'entrada'},
  {desde: T.sale, hasta: T.envio, zoom: [1.12, 1.04], foco: [48, 66], efecto: 'entrada'},
  {desde: T.envio, hasta: T.pedime, zoom: [1.1, 1], foco: [50, 65], efecto: 'latigazo', lado: 'der'},
  {desde: T.pedime, hasta: 999, zoom: [1.18, 1.06], foco: [50, 55], efecto: 'entrada'},
];

// El gancho: la ficha del bodegón sube de 553 a 640 mientras dice "sumó 87 reseñas", sobre sus mesas desenfocadas.
const ANTES = 553;
const HOY = 640;
const Fondo: React.FC<{t: number; desde: number; hasta: number}> = ({t, desde, hasta}) => (
  <>
    <Img
      src={staticFile('crudos/11-mesas.jpg')}
      style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(30px) brightness(0.45) saturate(1.15)', transform: `scale(${1.18 + 0.04 * rampa(t, desde, hasta)})`}}
    />
    <AbsoluteFill style={{background: 'radial-gradient(120% 80% at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 100%)'}} />
  </>
);
const Gancho: React.FC<{t: number}> = ({t}) => {
  const cuenta = rampa(t, 0.25, T.mes - 0.3);
  const listo = cuenta > 0.999;
  const suma = resorte(t, 0.5, 11, 220);
  return (
    <AbsoluteFill>
      <Fondo t={t} desde={0} hasta={T.es} />
      <FichaLocal
        x={55}
        y={330}
        opacidad={1}
        sello="CASO REAL"
        nombre="La Casa del Pueblo"
        rubro="Bodegón · Ingeniero Maschwitz"
        puntaje={listo ? 4.6 : 4.5}
        resenas={Math.round(mezcla(ANTES, HOY, cuenta))}
        enfasisResenas={cuenta > 0 && !listo ? 0.6 : pulso(t, T.mes - 0.3, 0.6)}
        colorResenas={COLOR.verde}
      />
      <div style={{position: 'absolute', left: 0, right: 0, top: 760, display: 'flex', flexDirection: 'column', alignItems: 'center', fontFamily: FUENTE, opacity: Math.min(1, suma * 2), transform: `scale(${0.8 + 0.2 * suma})`}}>
        <div style={{fontSize: 130, fontWeight: 800, lineHeight: 1, color: COLOR.verde, textShadow: '0 8px 30px rgba(0,0,0,0.6)'}}>+87 reseñas</div>
        <div style={{marginTop: 12, fontSize: 64, fontWeight: 700, color: '#FFFFFF', textShadow: '0 6px 22px rgba(0,0,0,0.7)'}}>en un mes</div>
      </div>
    </AbsoluteFill>
  );
};
// "Lo que antes juntaba en seis meses, lo juntó en uno": 6 MESES se tacha y cae 1 MES en dorado.
const Meses: React.FC<{t: number}> = ({t}) => {
  const seis = resorte(t, T.meses - 0.25, 12, 220);
  const tacha = rampa(t, T.uno - 0.6, T.uno - 0.2);
  const uno = resorte(t, T.uno - 0.1, 10, 260);
  return (
    <AbsoluteFill>
      <Fondo t={t} desde={T.antes} hasta={T.con} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', flexDirection: 'column', alignItems: 'center', fontFamily: FUENTE}}>
        <div style={{position: 'relative', fontSize: 120, fontWeight: 800, color: 'rgba(255,255,255,0.85)', opacity: Math.min(1, seis * 2), transform: `scale(${0.85 + 0.15 * seis})`}}>
          6 MESES
          <div style={{position: 'absolute', left: -10, top: '52%', height: 14, width: `${tacha * 104}%`, background: COLOR.rojo, borderRadius: 7, transform: 'rotate(-4deg)'}} />
        </div>
        <div style={{marginTop: 30, fontSize: 70, fontWeight: 700, color: 'rgba(255,255,255,0.7)', opacity: Math.min(1, uno * 2)}}>ahora</div>
      </div>
      {t >= T.uno - 0.1 ? (
        <Rotulo y={920} tam={190} color={COLOR.dorado} p={uno}>
          1 MES
        </Rotulo>
      ) : null}
    </AbsoluteFill>
  );
};

// Cada cosa que aparece suena (Pedro: "cada vez que aparezca algún cartel, que haya un efecto también… le faltan
// ruidos"). Siempre por debajo de la voz (0,12 a 0,45).
const cada = (desde: number, hasta: number, paso: number, sfx: Sonido['sfx'], vol: number): Sonido[] => {
  const out: Sonido[] = [];
  for (let x = desde; x < hasta; x += paso) out.push({en: x, sfx, vol});
  return out;
};
const PASO_CHIP = Math.min(0.32, (T.vida - 0.05 - (T.porque + 0.05) - 0.6) / 6);
const SONIDOS: Sonido[] = [
  // el gancho: arranca, el contador sube a tics, cae el +87 y llega a 640
  {en: 0, sfx: 'transicion', vol: 0.3},
  ...cada(0.25, T.mes - 0.35, 0.16, 'tic', 0.16),
  {en: 0.5, sfx: 'switch', vol: 0.3},
  {en: T.mes - 0.3, sfx: 'ding', vol: 0.36},
  {en: T.mes - 0.28, sfx: 'whoosh', vol: 0.18},
  // la fachada y el cartel del nombre
  {en: T.es, sfx: 'whoosh', vol: 0.3},
  {en: T.es + 0.1, sfx: 'switch', vol: 0.28},
  // las mesas y el exhibidor con foco y anillos
  {en: T.unico, sfx: 'whip', vol: 0.28},
  {en: T.exhib, sfx: 'chasquido', vol: 0.35},
  {en: T.exhib + 0.15, sfx: 'zoom', vol: 0.26},
  // la carrera: entra el título, la barra lenta, la de Coloz de un golpe
  {en: T.antes, sfx: 'transicion', vol: 0.3},
  {en: T.antes + 0.05, sfx: 'switch', vol: 0.26},
  {en: T.meses - 0.35, sfx: 'whoosh', vol: 0.24},
  ...cada(T.meses - 0.2, T.uno - 0.45, 0.45, 'tic', 0.14),
  {en: T.uno - 0.4, sfx: 'whip', vol: 0.32},
  {en: T.uno - 0.25, sfx: 'zoom', vol: 0.3},
  {en: T.uno + 0.1, sfx: 'cha-ching', vol: 0.38},
  // la moza: la burbuja y el teclado mientras se escribe
  {en: T.con, sfx: 'whoosh', vol: 0.2},
  {en: T.con + 0.1, sfx: 'switch', vol: 0.32},
  ...cada(T.con + 0.65, T.con + 2.25, 0.11, 'mouse-click', 0.12),
  // le señala la placa
  {en: T.senala, sfx: 'zoom', vol: 0.34},
  // el toque, el reloj y la reseña
  {en: T.prueba, sfx: 'chasquido', vol: 0.4},
  ...cada(T.prueba + 0.4, T.cinco - 0.05, (T.cinco - T.prueba - 0.4) / 5, 'tic', 0.3),
  {en: T.prueba + 1.0 / VEL_NFC, sfx: 'mouse-click', vol: 0.5}, // el celu lee el chip
  {en: RESENA, sfx: 'ding', vol: 0.32},
  {en: RESENA + 0.02, sfx: 'whoosh', vol: 0.16},
  {en: T.cinco, sfx: 'chasquido', vol: 0.3},
  // "no es por vos"
  {en: T.si, sfx: 'whip', vol: 0.3},
  {en: T.noEs, sfx: 'punch', vol: 0.45},
  // Maps y los 6 pasos que se tachan
  {en: T.porque, sfx: 'whoosh', vol: 0.22},
  ...[0, 1, 2, 3, 4, 5].map((k): Sonido => ({en: T.porque + 0.05 + k * PASO_CHIP, sfx: 'chasquido', vol: 0.3})),
  {en: T.porque + 0.1 + 6 * PASO_CHIP, sfx: 'whip', vol: 0.34},
  // "te cambia la vida"
  {en: T.vida, sfx: 'chasquido', vol: 0.35},
  {en: T.vidaPal, sfx: 'ding', vol: 0.32},
  {en: T.vidaPal + 0.02, sfx: 'whoosh', vol: 0.2},
  // el precio y los sellos
  {en: T.sale, sfx: 'transicion', vol: 0.26},
  {en: T.precio - 0.03, sfx: 'cha-ching', vol: 0.42},
  {en: T.unicoPrecio, sfx: 'punch', vol: 0.4},
  {en: T.mensual, sfx: 'punch', vol: 0.4},
  {en: T.envio, sfx: 'obturador', vol: 0.32},
  {en: T.envio + 0.3, sfx: 'punch', vol: 0.42},
  // el cierre
  {en: T.pedime, sfx: 'whip', vol: 0.3},
  {en: T.pedime + 0.1, sfx: 'switch', vol: 0.28},
  {en: T.pedime + 0.45, sfx: 'ding', vol: 0.26},
];
const TEXTOS: Texto[] = [
  {desde: T.es, hasta: T.unico, texto: 'La Casa del Pueblo *Ingeniero Maschwitz*', estilo: 'cierre', y: 330},
  {desde: T.pedime, hasta: 999, texto: 'Pedí las que quieras en *coloznfc.com*', estilo: 'cierre', y: 330},
];
// Sin subtítulos donde ya hay números grandes en pantalla (el gancho, los meses, el precio) ni en el cierre.
const SUBS = PALABRAS.filter((w) => {
  const s = w.startMs / 1000;
  if (s < T.es || (s >= T.antes && s < T.con) || s >= T.pedime) return false;
  if (s >= T.cinco - 0.01 && s < T.cinco + 0.9) return false; // "5 segundos" lo muestra el reloj
  if (s >= T.noEs - 0.01 && s < T.vos2 + 0.05) return false; // "no es por vos" va en sello
  return !(s >= T.precio - 0.01); // el precio y lo que sigue van en sellos
});

const video: React.CSSProperties = {width: '100%', height: '100%'};

export const V66: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const precio = resorte(t, T.precio - 0.05, 9, 260);
  const golpes = [T.mes - 0.3, T.uno - 0.1, T.senala, RESENA, T.noEs, T.vidaPal, T.precio, T.unicoPrecio, T.mensual, T.envio + 0.3];
  const sh = golpes.map((g) => temblor(t, g, 16)).reduce((a, b) => ({x: a.x + b.x, y: a.y + b.y}), {x: 0, y: 0});
  return (
    <AbsoluteFill style={{backgroundColor: COLOR.negro, transform: `translate(${sh.x}px, ${sh.y}px)`}}>
      <Camara tomas={TOMAS}>
        {CLIPS.map(([archivo, desde, hasta, corte, vel = 1], k) => (
          <Sequence key={k} from={cuadro(desde)} durationInFrames={cuadro(Math.min(hasta, DURACION_66)) - cuadro(desde)}>
            <OffthreadVideo src={staticFile(`crudos/${archivo}.mp4`)} startFrom={cuadro(corte)} playbackRate={vel} muted style={video} />
          </Sequence>
        ))}
        {FOTOS.map(([archivo, desde, hasta], k) => (
          <Sequence key={`f${k}`} from={cuadro(desde)} durationInFrames={cuadro(hasta) - cuadro(desde)}>
            <Img src={staticFile(`crudos/${archivo}`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
          </Sequence>
        ))}
      </Camara>
      {t < T.es ? <Gancho t={t} /> : null}
      {t >= T.antes && t < T.con ? (
        <AbsoluteFill>
          <Fondo t={t} desde={T.antes} hasta={T.con} />
          <Carrera t={t} desde={T.antes} seis={T.meses} uno={T.uno} />
        </AbsoluteFill>
      ) : null}
      {t >= T.precio - 0.05 && t < T.envio ? (
        <Rotulo y={340} tam={190} color={COLOR.dorado} p={precio}>
          $29.000
        </Rotulo>
      ) : null}
      {t < T.es ? <Rafaga t={t} en={T.mes - 0.3} x={540} y={820} n={28} color={COLOR.verde} /> : null}
      <Foco t={t} desde={T.exhib + 0.15} hasta={T.antes} x={540} y={1150} r={230} />
      <Anillos t={t} desde={T.exhib + 0.15} hasta={T.antes} x={540} y={1150} tam={460} />
      <Charla t={t} desde={T.con + 0.1} hasta={T.senala} texto="¿Nos dejás una reseña? Es solo apoyar el celu acá" y={330} />
      <Foco t={t} desde={T.senala} hasta={T.prueba} x={540} y={1180} r={250} />
      <Anillos t={t} desde={T.senala + 0.1} hasta={T.prueba} x={540} y={1180} tam={520} />
      <Reloj t={t} desde={T.prueba + 0.4} hasta={T.cinco} y={250} />
      <Rafaga t={t} en={RESENA} x={540} y={1050} n={22} semilla={5} />
      {t >= T.noEs && t < T.porque ? <Sello t={t} en={T.noEs} texto="NO ES POR VOS" y={360} tam={96} fondo={COLOR.rojo} color="#FFFFFF" giro={-4} /> : null}
      <Pasos t={t} desde={T.porque + 0.05} hasta={T.vida - 0.05} />
      <Rafaga t={t} en={T.vidaPal} x={540} y={900} n={30} semilla={9} alcance={600} />
      {t >= T.unicoPrecio && t < T.envio ? <Sello t={t} en={T.unicoPrecio} texto="PAGO ÚNICO" y={620} tam={88} giro={-6} /> : null}
      {t >= T.mensual && t < T.envio ? <Sello t={t} en={T.mensual} texto="SIN MENSUALIDAD" y={800} tam={80} fondo="#FFFFFF" giro={4} /> : null}
      {t >= T.envio + 0.3 && t < T.pedime + 1.2 ? <Sello t={t} en={T.envio + 0.3} texto="ENVÍO GRATIS" y={760} tam={104} fondo={COLOR.verde} giro={-5} /> : null}
      {[T.es, T.antes, T.con, T.prueba, T.si, T.porque, T.sale, T.pedime].map((c, k) => (
        <Flash key={k} t={t} en={c} />
      ))}
      <Subtitulos
        palabras={SUBS}
        doradas={['Maschwitz', 'exhibidores', 'moza', 'placa', '5', 'vos', 'Google', 'vida', 'único', 'gratis']}
        alturas={[
          {desde: 0, hasta: T.prueba, y: 1450},
          {desde: T.prueba, hasta: T.si, y: 600}, // debajo del reloj: abajo están la placa y el celu
          {desde: T.si, hasta: DURACION_66 + 1, y: 1450},
        ]}
      />
      <Textos textos={TEXTOS} />
      {CON_VOZ ? <Audio src={staticFile('crudos/66-voz.wav')} /> : null}
      <Sonidos sonidos={SONIDOS} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};
