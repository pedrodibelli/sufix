// #47 · Anuncio de Instagram "¿Cuántos clientes se van y no dejan reseña?" (20/10/2026). Guion de Pedro (lo vio en un
// anuncio de la competencia y le puso lo suyo) y su voz: diez notas de WhatsApp (crudo-47.mjs → material/47/voz-armada.wav
// → node voz.mjs 47). Precio de lanzamiento: el anuncio no corre después del 31/10/2026.
// Cada frase con lo suyo, y los únicos cortes son de un video a otro (dentro de una toma no se corta: la carga va en
// cámara rápida, crudo-47-tomas.mjs):
// Solo placas, ningún exhibidor (Pedro: "estoy promocionando las placas"; antes iban dos fotos del bodegón). v3 (Pedro:
// "blanco American Cotton, negro American Cotton… un poco choto"): American Cotton solo al principio, después su escritorio,
// y sin la demostración del QR ("ya lo decimos por voz y mostramos con NFC").
// · "¿Cuántos clientes se van…?" la mano aprieta la placa blanco y negro contra el mostrador de American Cotton, con el
//   título del arranque.
// · "Con Coloz por $29.000" las 5 placas en la mano, de día (IMG_4418, la del #45), con el precio grande. v4 (Pedro):
//   antes era la placa negra en la pared de American Cotton, y la demostración que sigue es en el mismo lugar.
// · "Acercá el celular o escaneá el QR y listo. Reseña en Google…" el toque NFC entero; la reseña se abre en "Google".
// · "Envío gratis…" el paquete · "Pago único…" las placas. ("Ideal para hacer crecer tu negocio" salió en la v5.)
// · "También te muestro cuántas reseñas sumó tu negocio a los 30, 60 y 90 días" el CASO REAL del bodegón (v5; antes una
//   ficha de EJEMPLO con datos inventados): 553 → 609, +56 en 18 días, las pastillas del seguimiento y GRATIS, sobre el
//   mismo bodegón desenfocado (v4, Pedro: "un fondo que no parezca azul"); sigue en "Como para que veas que funciona".
// · "Comprá directo…" el cierre, sobre el escritorio con la tienda en el monitor.
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import subs from '../../../public/subs/47.json';
import {Camara} from '../../coloz/Camara';
import {FPS, FichaLocal, Fondo, Rotulo, TituloGancho, mezcla, pulso, rampa, resorte} from '../../coloz/escena';
import {GuiaTikTok} from '../../coloz/GuiaTikTok';
import {lector} from '../../coloz/guion';
import {COLOR, FUENTE, cargarFuente} from '../../coloz/marca';
import {Sonidos} from '../../coloz/Sonidos';
import {Subtitulos, type Palabra} from '../../coloz/Subtitulos';
import {Textos} from '../../coloz/Textos';
import type {Sonido, Texto, Toma} from '../../coloz/tipos';

cargarFuente();

const PALABRAS = subs as Palabra[];
const {dice, termina, estimado} = lector(PALABRAS, '47');
const CON_VOZ = !estimado;

const T = {
  se: dice('se'),
  resena: dice('reseña'),
  con: dice('con') - 0.05, // "Con Coloz por $29.000": la placa
  precio: dice('29000'),
  acerca: dice('acerca') - 0.05, // el toque NFC (v6: "Tu cliente acerca el celular…")
  envio: dice('envío') - 0.05, // el paquete
  pago: dice('pago') - 0.05, // las placas
  tambien: dice('también') - 0.05, // la ficha de ejemplo
  cuantas: dice('cuántas'), // arranca el contador del caso real
  negocio: dice('negocio'), // termina: 624
  n30: dice('30'),
  n60: dice('60'),
  n90: dice('90'),
  gratis: dice('gratis', 2),
  funciona: dice('funciona'),
  compra: dice('comprá') - 0.05, // el cierre
  fin: termina('coloznfc.com'),
};
export const DURACION_47 = Math.round((T.fin + 1.6) * FPS) / FPS;
const cuadro = (s: number) => Math.round(s * FPS);
// En 47-nfc la reseña aparece a los 2,82 s (2,13 del toque + 0,69 de carga rápida).
const RESENA_NFC = T.acerca + 2.82;

// Lo filmado: [archivo, desde, hasta, desde dónde se toma el archivo, velocidad].
const CLIPS: [string, number, number, number, number?][] = [
  ['47-pega-mostrador', 0, T.con, 0],
  ['47-nfc', T.acerca, T.envio, 0],
  ['45-paquete', T.envio, T.pago, 0],
  ['45-placas', T.pago, T.tambien, 0.2, 1.4], // el paneo de cerca, de la de Instagram a la de Google
  ['45-escritorio', T.compra, 999, 0], // el escritorio con la tienda en el monitor (IMG_4251)
];
const FOTOS: [string, number, number][] = [
  ['45-cinco.jpg', T.con, T.acerca], // las 5 en la mano, de día
];
const TOMAS: Toma[] = [
  {desde: 0, hasta: T.con, zoom: [1.1, 1.02], foco: [50, 66], efecto: 'suave'},
  {desde: T.con, hasta: T.con + 0.3, zoom: [1.18, 1.04], foco: [48, 66], efecto: 'entrada'},
  {desde: T.con + 0.3, hasta: T.acerca, zoom: [1.04, 1.12], foco: [48, 66], efecto: 'suave'},
  {desde: T.acerca, hasta: T.acerca + 0.3, zoom: [1.2, 1.05], foco: [48, 68], efecto: 'entrada'},
  {desde: T.acerca + 0.3, hasta: RESENA_NFC, zoom: [1.05, 1.12], foco: [48, 68], efecto: 'suave'},
  {desde: RESENA_NFC, hasta: T.envio, zoom: [1.12, 1.2], foco: [48, 68], efecto: 'golpe'}, // se abre la reseña
  {desde: T.envio, hasta: T.pago, zoom: [1.1, 1], foco: [50, 65], efecto: 'latigazo', lado: 'izq'},
  {desde: T.pago, hasta: T.tambien, zoom: [1.12, 1.04], foco: [50, 62], efecto: 'entrada'},
  {desde: T.compra, hasta: T.compra + 0.3, zoom: [1.18, 1.04], foco: [50, 55], efecto: 'entrada'},
  {desde: T.compra + 0.3, hasta: 999, zoom: [1.04, 1.12], foco: [50, 55], efecto: 'suave'},
];

// ---------------------------------------------------------------------------------------------------------------
// "También te muestro cuántas reseñas sumó tu negocio a los 30, 60 y 90 días gratis": el CASO REAL de La Casa del Pueblo
// Bodegón (v5; el dueño dio permiso para mostrar sus números, Pedro, 20/10/2026). 553 reseñas el día que compró (2/10,
// Seguimiento ROI) y 609 el 20/10 (lo contó Pedro; el Sheet medía 608 el 19/10): +56 en 18 días, de 4,5 a 4,6. El
// contador sube mientras dice "cuántas reseñas sumó tu negocio"; en 30, 60 y 90 caen las pastillas del seguimiento (el
// calendario, sin números: todavía no pasaron), y GRATIS. El fondo es el mismo bodegón, desenfocado.
const ANTES = 553;
const HOY = 624; // 24/10/2026, lo contó Pedro (v6; antes 609 el 20/10)
// Las marcas: cuándo dice cada cosa (la del perfil, perfil.tsx, va con la voz clonada y tiene las suyas).
export type Marcas = {tambien: number; cuantas: number; negocio: number; n30: number; n60: number; n90: number; gratis: number; funciona: number; hasta: number};
const MARCAS: Marcas = {...T, hasta: T.compra};
// En la del perfil, el número de un mes (553 → 640 y 4,6 el 30/10/2026, el que muestra la tienda: "87 en un mes")
export const Seguimiento: React.FC<{t: number; perfil?: boolean; m?: Marcas}> = ({t, perfil = false, m = MARCAS}) => {
  const hoy = perfil ? 640 : HOY;
  const entra = resorte(t, m.tambien, 14, 180);
  const cuenta = rampa(t, m.cuantas, m.negocio + 0.2);
  const resenas = Math.round(mezcla(ANTES, hoy, cuenta));
  const listo = cuenta > 0.999;
  const suma = resorte(t, m.negocio + 0.2, 11, 220);
  const late = pulso(t, m.funciona, 0.8);
  const sello = resorte(t, m.gratis - 0.05, 11, 240);
  const pastillas: [number, string][] = [[m.n30, '30 días'], [m.n60, '60 días'], [m.n90, '90 días']];
  return (
    <AbsoluteFill>
      {/* El mismo bodegón (las mesas), tan desenfocado que no se distingue nada: colores cálidos, no el azul de Fondo. */}
      <Img
        src={staticFile('crudos/11-mesas.jpg')}
        style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(34px) brightness(0.42) saturate(1.15)', transform: `scale(${1.18 + 0.04 * rampa(t, m.tambien, m.hasta)})`}}
      />
      <AbsoluteFill style={{background: 'radial-gradient(120% 80% at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 100%)'}} />
      <FichaLocal
        x={55}
        y={360 + (1 - entra) * 80}
        opacidad={Math.min(1, entra * 1.6)}
        sello="CASO REAL"
        nombre="La Casa del Pueblo"
        rubro="Bodegón · Ingeniero Maschwitz"
        puntaje={listo ? 4.6 : 4.5}
        resenas={resenas}
        enfasisResenas={Math.max(cuenta > 0 && !listo ? 0.6 : 0, pulso(t, m.negocio + 0.2, 0.6))}
        colorResenas={COLOR.verde}
      />
      {t >= m.negocio + 0.15 ? (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 770,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            fontFamily: FUENTE,
            opacity: Math.min(1, suma * 2),
            transform: `scale(${(0.8 + 0.2 * suma) * (1 + 0.06 * late)})`,
          }}
        >
          <div style={{fontSize: 108, fontWeight: 800, lineHeight: 1, color: COLOR.verde, textShadow: '0 8px 30px rgba(0,0,0,0.6)'}}>{perfil ? '+87 reseñas' : '+71 reseñas'}</div>
          <div style={{marginTop: 10, fontSize: 54, fontWeight: 700, color: '#FFFFFF', textShadow: '0 6px 22px rgba(0,0,0,0.7)'}}>{perfil ? 'en un mes' : 'en 22 días'}</div>
          <div style={{marginTop: 14, fontSize: 34, fontWeight: 600, letterSpacing: '0.02em', color: 'rgba(255,255,255,0.72)'}}>{perfil ? '553 → 640 · del 2 al 30 de octubre' : '553 → 624 · del 2 al 24 de octubre'}</div>
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 140, width: 720, top: 1130, display: 'flex', justifyContent: 'space-between'}}>
        {pastillas.map(([en, dias], k) => {
          const p = resorte(t, en - 0.05, 12, 230);
          if (t < en - 0.05) return <div key={k} style={{width: 220}} />;
          return (
            <div
              key={k}
              style={{
                width: 220,
                height: 96,
                boxSizing: 'border-box',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(14,14,12,0.9)',
                border: `3px solid ${COLOR.dorado}`,
                borderRadius: 48,
                fontFamily: FUENTE,
                fontWeight: 800,
                fontSize: 46,
                color: '#FFFFFF',
                opacity: Math.min(1, p * 2),
                transform: `translateY(${(1 - p) * 30}px) scale(${0.85 + 0.15 * p})`,
              }}
            >
              {dias}
            </div>
          );
        })}
      </div>
      {t >= m.gratis - 0.05 ? (
        <Rotulo y={1270} tam={120} color={COLOR.dorado} p={sello} giro={-5}>
          GRATIS
        </Rotulo>
      ) : null}
    </AbsoluteFill>
  );
};
// ---------------------------------------------------------------------------------------------------------------
const SONIDOS: Sonido[] = [
  {en: T.con, sfx: 'whoosh', vol: 0.35},
  {en: T.precio - 0.03, sfx: 'cha-ching', vol: 0.4}, // el precio
  {en: T.acerca, sfx: 'chasquido', vol: 0.4},
  {en: T.acerca + 1.0, sfx: 'mouse-click', vol: 0.5}, // el celu lee el chip
  {en: RESENA_NFC, sfx: 'ding', vol: 0.32},
  {en: T.envio, sfx: 'obturador', vol: 0.32},
  {en: T.pago, sfx: 'zoom', vol: 0.3},
  {en: T.tambien, sfx: 'whoosh', vol: 0.16}, // suave (Pedro: el woosh grave "es muy fuerte")
  {en: T.n30, sfx: 'tun', vol: 0.35},
  {en: T.n60, sfx: 'tun', vol: 0.35},
  {en: T.n90, sfx: 'tun', vol: 0.38},
  {en: T.gratis, sfx: 'ding', vol: 0.32},
  {en: T.compra, sfx: 'whip', vol: 0.3},
];
// El cierre dice lo mismo que la voz (y esas palabras no van como subtítulo).
const TEXTOS: Texto[] = [{desde: T.compra, hasta: 999, texto: 'Comprá directo en *coloznfc.com*', estilo: 'cierre', y: 330}];
// Los subtítulos, sin lo que ya dicen el título del arranque y el cartel del cierre, ni el precio y el segundo
// "gratis", que van en grande (no se dicen dos veces en pantalla).
const SUBS = PALABRAS.filter((w) => {
  const s = w.startMs / 1000;
  return s >= T.con - 0.01 && s < T.compra - 0.05 && Math.abs(s - T.precio) > 0.01 && Math.abs(s - T.gratis) > 0.01;
});

const video: React.CSSProperties = {width: '100%', height: '100%'};
export const V47: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const precio = resorte(t, T.precio - 0.05, 9, 260);
  return (
    <AbsoluteFill style={{backgroundColor: COLOR.negro}}>
      <Camara tomas={TOMAS}>
        {CLIPS.map(([archivo, desde, hasta, corte, vel = 1], k) => (
          <Sequence key={k} from={cuadro(desde)} durationInFrames={cuadro(Math.min(hasta, DURACION_47)) - cuadro(desde)}>
            <OffthreadVideo src={staticFile(`crudos/${archivo}.mp4`)} startFrom={cuadro(corte)} playbackRate={vel} muted style={video} />
          </Sequence>
        ))}
        {FOTOS.map(([archivo, desde, hasta], k) => (
          <Sequence key={`f${k}`} from={cuadro(desde)} durationInFrames={cuadro(hasta) - cuadro(desde)}>
            <Img src={staticFile(`crudos/${archivo}`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
          </Sequence>
        ))}
      </Camara>
      {t >= T.tambien && t < T.compra ? <Seguimiento t={t} /> : null}
      {t < T.con ? (
        <TituloGancho
          t={t}
          sale={T.con}
          renglones={[
            {texto: '¿CUÁNTOS CLIENTES', tam: 84},
            {texto: 'SE VAN Y NO DEJAN', tam: 84, en: T.se - 0.08},
            {texto: 'RESEÑA?', tam: 150, dorado: true, en: T.resena - 0.08},
          ]}
        />
      ) : null}
      {t >= T.precio - 0.05 && t < T.acerca ? (
        <Rotulo y={340} tam={190} color={COLOR.dorado} p={precio}>
          $29.000
        </Rotulo>
      ) : null}
      <Subtitulos
        palabras={SUBS}
        doradas={['Coloz', 'QR', '5', 'crecer', 'gratis', 'único', '30', '60', '90', 'funciona']}
        alturas={[
          {desde: 0, hasta: T.con, y: 1420}, // debajo de la placa en el mostrador
          {desde: T.con, hasta: T.acerca, y: 1650}, // debajo del abanico de las 5
          {desde: T.acerca, hasta: T.envio, y: 480}, // arriba: abajo están la placa y el celu
          {desde: T.envio, hasta: T.tambien, y: 520}, // arriba, sobre el monitor: abajo están el paquete y las placas
          {desde: T.tambien, hasta: DURACION_47 + 1, y: 1580}, // debajo de la ficha y las mediciones
        ]}
      />
      <Textos textos={TEXTOS} />
      {CON_VOZ ? <Audio src={staticFile('crudos/47-voz.wav')} /> : null}
      <Sonidos sonidos={SONIDOS} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};
