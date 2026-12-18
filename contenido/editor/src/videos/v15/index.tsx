// #15 · "Las 3 excusas" (13/10/2026). Para el que vende o quiere revender: lo que le dicen a Pedro cuando ofrece la
// placa y lo que contesta. Las tres respuestas son las de la hoja de objeciones de la guía del revendedor. Formato de
// chat: la excusa del dueño cae en un globo gris y la respuesta se escribe en uno dorado mientras se dice.
// No nombra a nadie, no dice precios ni cuánto se gana. Cierra con una pregunta para los comentarios.
// Los tiempos salen de las palabras (public/subs/15.json): mientras no llegue la voz, los de `node sintetizar.mjs 15`.
import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import subs from '../../../public/subs/15.json';
import {Camara} from '../../coloz/Camara';
import {Destellos} from '../../coloz/Clima';
import {FPS, Fondo, Rotulo, TituloGancho, pulso, rampa, resorte} from '../../coloz/escena';
import {GuiaTikTok} from '../../coloz/GuiaTikTok';
import {lector} from '../../coloz/guion';
import {COLOR, FUENTE, cargarFuente} from '../../coloz/marca';
import {Sonidos} from '../../coloz/Sonidos';
import {Subtitulos, type Palabra} from '../../coloz/Subtitulos';
import {Textos} from '../../coloz/Textos';
import type {Sonido, Texto, Toma} from '../../coloz/tipos';

cargarFuente();

const PALABRAS = subs as Palabra[];
const {dice, termina, estimado} = lector(PALABRAS, '15');
const CON_VOZ = !estimado; // suena public/crudos/15-voz.wav cuando los tiempos ya son los de la voz (node voz.mjs 15)

// Cada excusa: cuándo cae, lo que dice el dueño, y la respuesta (desde y hasta cuándo se va escribiendo).
const EXCUSAS: {cae: number; dueno: string; desde: number; hasta: number; respuesta: string}[] = [
  {cae: dice('es') - 0.1, dueno: '“Es caro.”', desde: dice('sí'), hasta: termina('sirvió'), respuesta: 'Sí: el chip solo lo conseguís por mucho menos. Te llega vacío, lo configurás vos y nunca sabés si sirvió.'},
  {cae: dice('ya') - 0.1, dueno: '“Ya tengo un QR.”', desde: dice('buenísimo'), hasta: termina('mes'), respuesta: 'Buenísimo. ¿Cuántas reseñas te trajo este mes?'},
  {cae: dice('y', 2) - 0.1, dueno: '“¿Y si me dejan una mala?”', desde: dice('el', 2), hasta: termina('contento'), respuesta: 'El que se fue enojado ya te la deja hoy. El que no escribe es el contento.'},
];
const T = {
  esto: dice('esto') - 0.05, // corte al producto
  cual: dice('vos', 2) - 0.25, // corte a la fila de piezas
  fin: termina('más'),
};
export const DURACION_15 = Math.round((T.fin + 3) * FPS) / FPS;
const cuadro = (s: number) => Math.round(s * FPS);

const CLIPS: [string, number, number, number][] = [
  ['07-a', T.esto, T.cual, 1.4],
  ['10-pila', T.cual, DURACION_15, 0.3],
];
const TOMAS: Toma[] = [
  {desde: T.esto, hasta: T.cual, zoom: [1.25, 1.1], efecto: 'entrada'},
  {desde: T.cual, hasta: DURACION_15 + 0.1, zoom: [1.14, 1], efecto: 'latigazo'},
];

const SONIDOS: Sonido[] = [
  ...EXCUSAS.flatMap((e): Sonido[] => [
    {en: e.cae, sfx: 'tun', vol: 0.5}, // cae la excusa
    {en: e.desde, sfx: 'mouse-click', vol: 0.3}, // empieza a escribir
    {en: e.hasta, sfx: 'ding', vol: 0.3}, // respuesta enviada
  ]),
  {en: T.esto, sfx: 'fahhh', vol: 0.45},
  {en: T.cual, sfx: 'whip', vol: 0.4},
];

const TEXTOS: Texto[] = [{desde: T.fin + 0.15, hasta: DURACION_15, texto: '¿Querés venderlas? *Escribime*', estilo: 'cierre', y: 1380}];

const Animacion: React.FC<{t: number}> = ({t}) => {
  const k = EXCUSAS.reduce((n, e, i) => (t >= e.cae ? i : n), -1); // en cuál excusa está
  return (
    <AbsoluteFill>
      <Fondo t={t} tono="azul" />
      {/* El marcador: 1, 2, 3. */}
      {k >= 0 ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 336, display: 'flex', justifyContent: 'center', gap: 22}}>
          {EXCUSAS.map((e, i) => {
            const activa = i === k;
            const hecha = i < k || (activa && t >= e.hasta);
            return (
              <div key={i} style={{width: 108, height: 108, borderRadius: 54, background: hecha ? COLOR.verde : activa ? COLOR.dorado : 'rgba(255,255,255,0.1)', border: `4px solid ${hecha ? COLOR.verde : activa ? COLOR.dorado : 'rgba(255,255,255,0.25)'}`, color: hecha || activa ? COLOR.negro : '#FFFFFF', fontFamily: FUENTE, fontWeight: 800, fontSize: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.18 * pulso(t, e.cae, 0.4) + 0.12 * pulso(t, e.hasta, 0.4)})`}}>
                {hecha ? '✓' : i + 1}
              </div>
            );
          })}
        </div>
      ) : null}
      {EXCUSAS.map((e, i) => {
        if (i !== k) return null;
        const sig = EXCUSAS[i + 1];
        const sale = sig ? rampa(t, sig.cae - 0.18, sig.cae - 0.02) : rampa(t, T.esto - 0.2, T.esto - 0.03);
        const p = resorte(t, e.cae, 10, 230);
        const q = resorte(t, e.desde - 0.05, 12, 220);
        const letras = Math.floor(rampa(t, e.desde, e.hasta - 0.1, (x) => x) * (e.respuesta.length + 0.001));
        return (
          <AbsoluteFill key={i} style={{opacity: 1 - sale}}>
            {/* El dueño. */}
            <div style={{position: 'absolute', left: 60, top: 520, fontFamily: FUENTE, fontWeight: 750, fontSize: 36, letterSpacing: '0.14em', color: '#A9A69C', opacity: Math.min(1, p * 2.5)}}>EL DUEÑO</div>
            <div style={{position: 'absolute', left: 60, top: 574, maxWidth: 880, padding: '30px 40px', borderRadius: '44px 44px 44px 10px', background: '#262A33', border: '3px solid #3A404D', boxShadow: '0 18px 44px rgba(0,0,0,0.55)', fontFamily: FUENTE, fontWeight: 800, fontSize: 76, lineHeight: 1.1, letterSpacing: '-0.02em', color: '#FFFFFF', opacity: Math.min(1, p * 2.5), transform: `translateY(${(1 - p) * -70}px) scale(${0.7 + 0.3 * p}) rotate(${(1 - p) * -5 - 1}deg)`, transformOrigin: '0 100%'}}>{e.dueno}</div>
            {/* Yo. */}
            {t >= e.desde - 0.05 ? (
              <>
                <div style={{position: 'absolute', right: 60, top: 838, fontFamily: FUENTE, fontWeight: 750, fontSize: 36, letterSpacing: '0.14em', color: COLOR.dorado, opacity: Math.min(1, q * 2.5)}}>YO</div>
                <div style={{position: 'absolute', right: 60, top: 892, width: 860, boxSizing: 'border-box', padding: '32px 40px', borderRadius: '44px 44px 10px 44px', background: COLOR.dorado, boxShadow: '0 18px 44px rgba(0,0,0,0.55)', fontFamily: FUENTE, fontWeight: 750, fontSize: 58, lineHeight: 1.16, letterSpacing: '-0.015em', color: COLOR.negro, opacity: Math.min(1, q * 2.5), transform: `translateY(${(1 - q) * 50}px) scale(${0.85 + 0.15 * q})`, transformOrigin: '100% 0'}}>
                  {e.respuesta.slice(0, letras)}
                  <span style={{opacity: t < e.hasta && Math.floor(t * 5) % 2 === 0 ? 1 : 0}}>|</span>
                  {/* Guarda el lugar de lo que falta escribir: el globo no cambia de tamaño. */}
                  <span style={{opacity: 0}}>{e.respuesta.slice(letras)}</span>
                </div>
              </>
            ) : null}
          </AbsoluteFill>
        );
      })}
      {t < EXCUSAS[0].cae + 0.25 ? (
        <TituloGancho
          t={t}
          sale={EXCUSAS[0].cae}
          renglones={[
            {texto: 'LAS 3 EXCUSAS', tam: 124, dorado: true},
            {texto: 'QUE SIEMPRE ESCUCHO', tam: 80},
          ]}
        />
      ) : null}
      {/* Mientras está el título, los tres números ya se ven: se sabe que es una lista de tres. */}
      {k < 0 ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 760, display: 'flex', justifyContent: 'center', gap: 40}}>
          {[1, 2, 3].map((n) => (
            <div key={n} style={{width: 220, height: 220, borderRadius: 50, background: 'rgba(20,22,28,0.92)', border: '4px solid rgba(255,255,255,0.18)', color: COLOR.dorado, fontFamily: FUENTE, fontWeight: 800, fontSize: 130, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.08 * pulso(t, 1.8 + n * 0.15, 0.4)})`}}>{n}</div>
          ))}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const video: React.CSSProperties = {width: '100%', height: '100%'};

export const V15: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{backgroundColor: COLOR.negro}}>
      <Camara tomas={TOMAS}>
        {CLIPS.map(([archivo, desde, hasta, corte], k) => (
          <Sequence key={k} from={cuadro(desde)} durationInFrames={cuadro(hasta) - cuadro(desde)}>
            <OffthreadVideo src={staticFile(`crudos/${archivo}.mp4`)} startFrom={cuadro(corte)} muted style={video} />
          </Sequence>
        ))}
      </Camara>
      {t < T.esto ? <Animacion t={t} /> : null}
      {t >= T.cual + 0.1 && t < T.fin + 0.15 ? (
        <Rotulo y={420} tam={92} color={COLOR.dorado} p={resorte(t, T.cual + 0.1, 11, 220)} giro={-2}>
          ¿CUÁL TE DICEN MÁS?
        </Rotulo>
      ) : null}
      <Destellos destellos={[{en: T.esto, color: 'blanco'}]} />
      <Subtitulos
        palabras={PALABRAS}
        doradas={['mismo', 'caro', 'vacío', 'QR', 'mes', 'mala', 'contento', 'ese', 'más']}
        alturas={[
          {desde: 0, hasta: T.esto, y: 1600},
          {desde: T.esto, hasta: T.cual, y: 1550},
          {desde: T.cual, hasta: DURACION_15 + 1, y: 1180},
        ]}
      />
      <Textos textos={TEXTOS} />
      {CON_VOZ ? <Audio src={staticFile('crudos/15-voz.wav')} /> : null}
      <Sonidos sonidos={SONIDOS} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};
