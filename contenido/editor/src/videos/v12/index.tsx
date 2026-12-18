// #12 · "Después te la dejo" (13/10/2026; en formato POV desde el 14/10/2026, idea de Pedro). Para dueños de locales: por qué el cliente que promete la reseña no la
// deja. Tres partes: un chat (el "después te la dejo" y los días que pasan), los seis pasos que le toca hacer (son
// los de la tienda, "Sin Coloz · 6 pasos") y el producto. Desde el 23/10/2026 (Pedro: "para no mostrar esos viejos") el
// producto son las tomas nuevas de la placa con QR del #47: el toque NFC (47-nfc), después el QR (47-qr) y el cierre
// sobre la placa envuelta con la tienda en el monitor (12-cierre, IMG_4442). Antes eran las del #07 y el 09-demo.
// "Menos de seis segundos" es lo medido en el #02: 5,64 s.
// El chat es inventado y no nombra a nadie.
// Los tiempos salen de las palabras (public/subs/12.json): mientras no llegue la voz, los de `node sintetizar.mjs 12`.
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, getInputProps, staticFile, useCurrentFrame} from 'remotion';
import subs from '../../../public/subs/12.json';
import {Camara} from '../../coloz/Camara';
import {Destellos} from '../../coloz/Clima';
import {Etiqueta, FPS, Fondo, Rotulo, TituloGancho, mezcla, pulso, rampa, resorte} from '../../coloz/escena';
import {GuiaTikTok} from '../../coloz/GuiaTikTok';
import {lector} from '../../coloz/guion';
import {COLOR, FUENTE, cargarFuente} from '../../coloz/marca';
import {Sonidos} from '../../coloz/Sonidos';
import {Subtitulos, type Palabra} from '../../coloz/Subtitulos';
import {Textos} from '../../coloz/Textos';
import type {Sonido, Texto, Toma} from '../../coloz/tipos';

cargarFuente();

const PALABRAS = subs as Palabra[];
const {dice, termina, estimado, fin: FIN_VOZ} = lector(PALABRAS, '12');
const CON_VOZ = !estimado; // suena public/crudos/12-voz.wav cuando los tiempos ya son los de la voz (node voz.mjs 12)

const T = {
  pedis: dice('pedís'), // el principio entra de a partes (Pedro, 14/10/2026: que no esté estático)
  unCliente: dice('un'),
  cliente: dice('cliente'), // entra el mensaje del dueño
  obvio: dice('obvio'), // llega la respuesta del cliente
  crees: dice('creés'),
  tres: dice('tres'),
  nada1: dice('nada'),
  dos: dice('dos'),
  nada2: dice('nada', 2),
  pasos: dice('es', 2) - 0.1, // se va el chat, entra la lista
  paso: [dice('abrir'), dice('buscar'), dice('elegirlo'), dice('bajar'), dice('tocar'), dice('calificar')],
  seis: dice('seis'),
  segundo: dice('segundo'),
  olvido: dice('olvidó'),
  esto: dice('mis') - 0.05, // corte al producto ("Con mis carteles NFC es un toque")
  toque: dice('toque'),
  b1: dice('apoya') - 0.2, // el celu se acerca al exhibidor
  menos: dice('menos'),
  fin: termina('después', 2),
};
// Pedro, 14/10/2026: después de "después te la dejo", un segundo de Patricio con cara de tonto (el "y vos le creés").
// Para Instagram, que es más formal, se renderiza sin el meme: --props='{"sinMeme":true}'.
const SIN_MEME = getInputProps().sinMeme === true;
const MEME = termina('dejo') + 0.05;
const MEME_FIN = MEME + 1;
const CIERRE = T.fin + 0.12;
// Pedro, 14/10/2026: el cierre "Pedí la tuya en coloznfc.com" lo dice la voz sobre el cartel, que ya lo tiene escrito:
// esas palabras no van como subtítulo (SUBS) y el video dura hasta que termina de decirlo.
export const DURACION_12 = Math.round(Math.max(T.fin + 3, FIN_VOZ + 0.9) * FPS) / FPS;
const SUBS = PALABRAS.filter((w) => w.startMs / 1000 < CIERRE);
const cuadro = (s: number) => Math.round(s * FPS);

// En 47-nfc el celu toca la placa a los 2,13 s y la reseña aparece a los 2,82 s: desde "mis", el toque cae en "apoya el
// celu" y la reseña en "menos de seis segundos". En 47-qr la cámara enfoca el QR y la reseña termina de abrir a 1,55 s.
const TOQUE_NFC = T.esto + 2.13;
const RESENA_NFC = T.esto + 2.82;
const QR = RESENA_NFC + 0.8; // después del toque, el QR
const RESENA_QR = QR + 1.55;
if (RESENA_QR > CIERRE - 0.4) throw new Error(`#12: la reseña del QR no llega a verse antes del cierre (${RESENA_QR.toFixed(2)} contra ${CIERRE.toFixed(2)})`);
// [archivo, desde, hasta, desde dónde se toma el archivo, velocidad]
const CLIPS: [string, number, number, number, number?][] = [
  ['47-nfc', T.esto, QR, 0],
  ['47-qr', QR, CIERRE, 0],
  // Pedro, 23/10/2026: debajo del "Pedí la tuya en coloznfc.com", la placa envuelta en el escritorio con la tienda en el
  // monitor (IMG_4442, del #48; 3 s, un poco más lento para que llegue al final)
  ['12-cierre', CIERRE, DURACION_12, 0, 0.94],
];
const TOMAS: Toma[] = [
  {desde: T.esto, hasta: T.esto + 0.3, zoom: [1.2, 1.05], foco: [48, 68], efecto: 'entrada'},
  {desde: T.esto + 0.3, hasta: RESENA_NFC, zoom: [1.05, 1.12], foco: [48, 68], efecto: 'suave'},
  {desde: RESENA_NFC, hasta: QR, zoom: [1.12, 1.2], foco: [48, 68], efecto: 'golpe'}, // se abre la reseña
  {desde: QR, hasta: QR + 0.3, zoom: [1.18, 1.04], foco: [55, 55], efecto: 'latigazo'},
  {desde: QR + 0.3, hasta: RESENA_QR, zoom: [1.04, 1.1], foco: [58, 55], efecto: 'suave'},
  {desde: RESENA_QR, hasta: CIERRE, zoom: [1.1, 1.18], foco: [60, 55], efecto: 'golpe'},
  {desde: CIERRE, hasta: DURACION_12 + 0.1, zoom: [1.16, 1.02], efecto: 'entrada'},
];

const SONIDOS: Sonido[] = [
  {en: T.pedis - 0.08, sfx: 'chasquido', vol: 0.35},
  {en: T.unCliente - 0.08, sfx: 'chasquido', vol: 0.35},
  {en: T.cliente + 0.05, sfx: 'mouse-click', vol: 0.35}, // el mensaje del dueño
  {en: T.obvio - 0.1, sfx: 'mouse-click', vol: 0.35}, // llega el mensaje
  ...(SIN_MEME ? [] : [{en: MEME, sfx: 'perdedores', vol: 0.6} as Sonido]), // Patricio
  {en: T.tres, sfx: 'page-turn', vol: 0.4},
  {en: T.nada1, sfx: 'tun', vol: 0.45},
  {en: T.dos, sfx: 'page-turn', vol: 0.4},
  {en: T.nada2, sfx: 'tun', vol: 0.5},
  {en: T.pasos, sfx: 'whoosh', vol: 0.4},
  ...T.paso.map((en): Sonido => ({en, sfx: 'mouse-click', vol: 0.3})),
  {en: T.seis, sfx: 'vine-boom', vol: 0.45},
  {en: T.segundo + 0.1, sfx: 'spongebob-fail', vol: 0.3},
  {en: T.esto, sfx: 'fahhh', vol: 0.5}, // el producto
  {en: TOQUE_NFC, sfx: 'mouse-click', vol: 0.6}, // el celu toca la placa
  {en: RESENA_NFC, sfx: 'ding', vol: 0.45}, // se abre la reseña
  {en: QR, sfx: 'whip', vol: 0.4},
  {en: RESENA_QR, sfx: 'chasquido', vol: 0.45}, // con el QR, también
  {en: CIERRE, sfx: 'obturador', vol: 0.38},
  {en: CIERRE, sfx: 'transicion', vol: 0.32},
];

const TEXTOS: Texto[] = [{desde: CIERRE + 0.15, hasta: DURACION_12, texto: 'Pedí la tuya en *coloznfc.com*', estilo: 'cierre', y: 1455}];

const PASOS = ['Abrir Google Maps', 'Buscar tu local', 'Elegirlo en la lista', 'Bajar hasta las opiniones', 'Tocar «Escribir una opinión»', 'Calificar'];

// Un globo de chat. `mio`: lo que escribe el dueño (a la derecha, verde).
const Globo: React.FC<{y: number; mio?: boolean; p: number; children: React.ReactNode}> = ({y, mio = false, p, children}) => (
  <div style={{position: 'absolute', left: mio ? undefined : 60, right: mio ? 60 : undefined, top: y, maxWidth: 840, padding: '28px 36px', borderRadius: mio ? '36px 36px 8px 36px' : '36px 36px 36px 8px', background: mio ? '#005C4B' : '#202C33', boxShadow: '0 10px 26px rgba(0,0,0,0.45)', fontFamily: FUENTE, fontWeight: 550, fontSize: 58, lineHeight: 1.2, color: '#E9EDEF', opacity: Math.min(1, p * 2.5), transform: `translateY(${(1 - p) * 40}px) scale(${0.85 + 0.15 * p})`, transformOrigin: mio ? '100% 100%' : '0 100%'}}>
    {children}
  </div>
);

const Separador: React.FC<{y: number; p: number; texto: string}> = ({y, p, texto}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center', opacity: Math.min(1, p * 2.5), transform: `scale(${0.7 + 0.3 * p})`}}>
    <div style={{padding: '12px 30px', borderRadius: 22, background: '#182229', border: '2px solid #2A3942', fontFamily: FUENTE, fontWeight: 750, fontSize: 42, letterSpacing: '0.06em', color: '#D1D7DB'}}>{texto}</div>
  </div>
);

const Animacion: React.FC<{t: number}> = ({t}) => {
  const chat = 1 - rampa(t, T.pasos - 0.05, T.pasos + 0.2);
  const lista = rampa(t, T.pasos, T.pasos + 0.25);
  // La paciencia se va gastando con cada paso; en el segundo ya se olvidó.
  const paciencia = 1 - T.paso.reduce((n, en) => n + rampa(t, en, en + 0.3), 0) / 6;
  const olvidado = rampa(t, T.segundo, T.segundo + 0.35);
  const negro = rampa(t, T.esto - 0.2, T.esto - 0.03) * 0.9;
  return (
    <AbsoluteFill>
      {/* 1 · El chat. */}
      <AbsoluteFill style={{background: '#0B141A'}} />
      {t < T.pasos + 0.25 ? (
        <AbsoluteFill style={{opacity: chat, transform: `scale(${1 + 0.05 * rampa(t, 0, T.pasos)})`}}>
          <Globo y={660} mio p={resorte(t, T.cliente + 0.05, 12, 220)}>
            ¡Gracias por venir! ¿Nos dejás una reseña en Google? 🙏
          </Globo>
          <Globo y={920} p={resorte(t, T.obvio - 0.1, 12, 220)}>
            ¡Obvio! Después te la dejo 🙌
          </Globo>
          {t >= T.tres ? <Separador y={1100} p={resorte(t, T.tres, 12, 220)} texto="3 DÍAS DESPUÉS" /> : null}
          {t >= T.nada1 ? (
            <div style={{position: 'absolute', left: 0, right: 0, top: 1186, textAlign: 'center', fontSize: 92, lineHeight: 1, opacity: Math.min(1, resorte(t, T.nada1, 12, 220) * 2), transform: `scale(${0.6 + 0.4 * resorte(t, T.nada1, 12, 220)})`}}>🦗</div>
          ) : null}
          {t >= T.dos ? <Separador y={1310} p={resorte(t, T.dos, 12, 220)} texto="2 SEMANAS DESPUÉS" /> : null}
          {t >= T.nada2 ? (
            <Rotulo y={1404} tam={104} color={COLOR.rojo} p={resorte(t, T.nada2, 10, 230)} giro={-3}>
              0 RESEÑAS
            </Rotulo>
          ) : null}
          <TituloGancho
            t={t}
            sale={T.pasos}
            late={T.crees}
            renglones={[
              {texto: 'POV:', tam: 92},
              {texto: 'LE PEDÍS RESEÑA', tam: 88, en: T.pedis - 0.08},
              {texto: 'A UN CLIENTE', tam: 110, dorado: true, en: T.unCliente - 0.08},
            ]}
          />
        </AbsoluteFill>
      ) : null}

      {/* 2 · Los seis pasos. */}
      {t >= T.pasos ? (
        <AbsoluteFill style={{opacity: lista}}>
          <Fondo t={t} tono={olvidado > 0.5 ? 'rojo' : 'azul'} />
          <Rotulo y={332} tam={66} p={resorte(t, T.pasos, 13, 200)}>
            PARA DEJARTE <span style={{color: COLOR.dorado}}>UNA RESEÑA</span>
          </Rotulo>
          {PASOS.map((texto, k) => {
            if (t < T.paso[k]) return null;
            const p = resorte(t, T.paso[k], 12, 220);
            const apagado = k >= 2 ? olvidado : 0;
            return (
              <div key={k} style={{position: 'absolute', left: 70, top: 456 + k * 128, width: 940, height: 108, borderRadius: 30, background: 'rgba(20,22,28,0.92)', border: '3px solid rgba(255,255,255,0.14)', display: 'flex', alignItems: 'center', gap: 26, padding: '0 28px', boxSizing: 'border-box', opacity: Math.min(1, p * 2.5) * (1 - 0.68 * apagado), transform: `translateX(${(1 - p) * -120}px) scale(${1 + 0.05 * pulso(t, T.seis + k * 0.04, 0.4)})`}}>
                <div style={{width: 70, height: 70, borderRadius: 35, background: COLOR.dorado, color: COLOR.negro, fontFamily: FUENTE, fontWeight: 800, fontSize: 46, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{k + 1}</div>
                <div style={{fontFamily: FUENTE, fontWeight: 750, fontSize: 50, letterSpacing: '-0.01em', color: '#FFFFFF', whiteSpace: 'nowrap', textDecoration: apagado > 0.5 ? 'line-through' : 'none', textDecorationColor: COLOR.rojo, textDecorationThickness: 6}}>{texto}</div>
              </div>
            );
          })}
          {/* La paciencia. */}
          <div style={{position: 'absolute', left: 70, top: 1246, width: 940, opacity: 1 - olvidado}}>
            <div style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 36, letterSpacing: '0.12em', color: '#A9A69C'}}>PACIENCIA</div>
            <div style={{marginTop: 10, height: 34, borderRadius: 17, background: 'rgba(255,255,255,0.12)', overflow: 'hidden'}}>
              <div style={{width: `${Math.max(3, paciencia * 100)}%`, height: '100%', borderRadius: 17, background: paciencia > 0.5 ? COLOR.verde : paciencia > 0.25 ? COLOR.dorado : COLOR.rojo}} />
            </div>
          </div>
          {t >= T.segundo ? (
            <>
              <div style={{position: 'absolute', left: 560, top: 548, padding: '18px 28px', borderRadius: 34, background: '#FFFFFF', color: COLOR.negro, fontFamily: FUENTE, fontWeight: 800, fontSize: 44, boxShadow: '0 14px 34px rgba(0,0,0,0.55)', opacity: Math.min(1, resorte(t, T.segundo + 0.05, 11, 220) * 2.5), transform: `scale(${0.6 + 0.4 * resorte(t, T.segundo + 0.05, 11, 220)}) rotate(3deg)`, transformOrigin: '0 50%'}}>💭 ¿Qué iba a hacer?</div>
              <Rotulo y={1240} tam={110} color={COLOR.rojo} p={resorte(t, T.olvido, 10, 230)} giro={-3}>
                SE OLVIDÓ
              </Rotulo>
            </>
          ) : null}
        </AbsoluteFill>
      ) : null}
      <AbsoluteFill style={{background: COLOR.negro, opacity: negro}} />
    </AbsoluteFill>
  );
};

const video: React.CSSProperties = {width: '100%', height: '100%'};

export const V12: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{backgroundColor: COLOR.negro}}>
      <Camara tomas={TOMAS}>
        {CLIPS.map(([archivo, desde, hasta, corte, vel = 1], k) => (
          <Sequence key={k} from={cuadro(desde)} durationInFrames={cuadro(hasta) - cuadro(desde)}>
            <OffthreadVideo src={staticFile(`crudos/${archivo}.mp4`)} startFrom={cuadro(corte)} playbackRate={vel} muted style={video} />
          </Sequence>
        ))}
      </Camara>
      {t < T.esto ? <Animacion t={t} /> : null}
      {!SIN_MEME && t >= MEME && t < MEME_FIN ? (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          <Img
            src={staticFile('crudos/12-patricio.png')}
            style={{
              width: 640,
              borderRadius: 28,
              border: '10px solid #FFFFFF',
              boxShadow: '0 24px 60px rgba(0,0,0,0.6)',
              opacity: 1 - rampa(t, MEME_FIN - 0.12, MEME_FIN),
              transform: `translateY(40px) scale(${0.5 + 0.5 * resorte(t, MEME, 10, 260)}) rotate(${-7 + 4 * resorte(t, MEME, 10, 260)}deg)`,
            }}
          />
        </AbsoluteFill>
      ) : null}
      {t >= T.esto && t < T.b1 + 0.1 ? (
        <Rotulo y={mezcla(420, 390, rampa(t, T.esto, T.b1))} tam={160} color={COLOR.dorado} p={resorte(t, T.esto + 0.08, 10, 230)} opacidad={1 - rampa(t, T.b1 - 0.1, T.b1 + 0.1)} giro={-3} borde={18}>
          1 TOQUE
        </Rotulo>
      ) : null}
      {t >= T.menos && t < CIERRE ? <Etiqueta y={410} texto="MENOS DE 6 SEGUNDOS" marca="si" p={resorte(t, T.menos, 11, 220)} tam={50} giro={-1.5} /> : null}
      <Destellos
        destellos={[
          {en: T.nada2, color: 'rojo'},
          {en: T.segundo + 0.1, color: 'rojo'},
          {en: T.esto, color: 'blanco'},
          {en: RESENA_NFC, color: 'verde'},
        ]}
      />
      <Subtitulos
        palabras={SUBS}
        doradas={['reseña', 'obvio', 'NFC', 'nada', 'onda', 'calificar', 'seis', 'olvidó', 'toque', 'segundos', 'irse', 'después']}
        alturas={[
          {desde: 0, hasta: T.pasos, y: 1610},
          {desde: T.pasos, hasta: T.esto, y: 1480},
          {desde: T.esto, hasta: DURACION_12 + 1, y: 1550},
        ]}
      />
      <Textos textos={TEXTOS} />
      {CON_VOZ ? <Audio src={staticFile('crudos/12-voz.wav')} /> : null}
      <Sonidos sonidos={SONIDOS} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};
