// "¿Cuántos clientes se van y no dejan reseña?" para el feed de Instagram (12/11/2026). La primera versión era el #47
// recortado, con la voz de WhatsApp de Pedro y el monitor desenfocado; Pedro: "me censuraste todo… y encima es mi voz
// vieja, se nota que tiene pausas". Esta va con la voz clonada, de corrido, y sin desenfocar nada: el guion es el de
// Pedro sin el precio, el envío ni "Comprá directo" (informativo, regla del feed en contenido/CLAUDE.md), y la toma de
// "Pago único" es el local de verdad (la placa en la caja, rev/r1-local) en vez del escritorio con la tienda en el monitor.
// La voz: MODELO=eleven_v4 TEMPO=1.2 PAUSA=0.38 node crudo-narrado.mjs v47/perfil colo
// Render: npx remotion render src/index.ts v47-perfil "../Videos/Por subir/Instagram/Feed/Feed - Cuántos se van.mp4"
import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import datosVoz from '../../../public/v47/perfil/colo/datos.json';
import {Camara} from '../../coloz/Camara';
import {FPS, TituloGancho} from '../../coloz/escena';
import {GuiaTikTok} from '../../coloz/GuiaTikTok';
import {COLOR, cargarFuente} from '../../coloz/marca';
import {Sonidos} from '../../coloz/Sonidos';
import {Subtitulos, type Palabra} from '../../coloz/Subtitulos';
import type {Sonido, Toma} from '../../coloz/tipos';
import {Seguimiento, type Marcas} from './index';

cargarFuente();

type Nota = {desde: number; hasta: number; palabras: [string, number][]};
const datos = datosVoz as unknown as {total: number; notas: Nota[]};
const VOZ = 0.1; // la voz arranca a los 0,1 s
const sinTilde = (x: string) => x.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');
// el segundo en que la nota n dice la palabra
const dice = (n: number, palabra: string) => {
  const w = datos.notas[n].palabras.find(([p]) => sinTilde(p) === sinTilde(palabra));
  if (!w) throw new Error(`La nota ${n} no dice "${palabra}"`);
  return VOZ + w[1];
};
const cuadro = (s: number) => Math.round(s * FPS);

const T = {
  se: dice(0, 'se'),
  resena: dice(0, 'reseña?'),
  nfc: 2.3, // "Con Coloz, tu cliente acerca el celular…": el toque (entra cuando termina la pregunta)
  pago: VOZ + datos.notas[2].hasta + 0.02, // "Pago único y sin suscripción": el local (cuando termina "en segundos")
  tambien: dice(4, 'también') - 0.05, // el caso real
  fin: VOZ + datos.notas[6].hasta,
};
const M: Marcas = {
  tambien: T.tambien,
  cuantas: dice(4, 'cuántas'),
  negocio: dice(4, 'negocio'),
  n30: dice(5, '30,'),
  n60: dice(5, '60'),
  n90: dice(5, '90'),
  gratis: dice(5, 'gratis.'),
  funciona: dice(6, 'funciona.'),
  hasta: T.fin + 1.4,
};
export const DURACION_47_PERFIL = Math.round((T.fin + 1.4) * FPS) / FPS;
// el toque dura 4,67 s: va un pelito más lento (0,94) para llegar justo al final de "en segundos"
const VEL_NFC = 4.666 / (T.pago - T.nfc);
const RESENA_NFC = T.nfc + 2.82 / VEL_NFC; // en 47-nfc la reseña se abre a los 2,82 s

// Lo filmado: [archivo, desde, hasta, desde dónde se toma, velocidad]
const CLIPS: [string, number, number, number, number][] = [
  ['crudos/47-pega-mostrador', 0, T.nfc, 0, 1],
  ['crudos/47-nfc', T.nfc, T.pago, 0, VEL_NFC],
  ['rev/r1-local', T.pago, T.tambien, 0.14, 1], // el paneo de la góndola a la caja con la placa
];
const TOMAS: Toma[] = [
  {desde: 0, hasta: T.nfc, zoom: [1.1, 1.02], foco: [50, 66], efecto: 'suave'},
  {desde: T.nfc, hasta: T.nfc + 0.3, zoom: [1.2, 1.05], foco: [48, 68], efecto: 'entrada'},
  {desde: T.nfc + 0.3, hasta: RESENA_NFC, zoom: [1.05, 1.12], foco: [48, 68], efecto: 'suave'},
  {desde: RESENA_NFC, hasta: T.pago, zoom: [1.12, 1.2], foco: [48, 68], efecto: 'golpe'}, // se abre la reseña
  {desde: T.pago, hasta: T.tambien, zoom: [1.12, 1.04], foco: [56, 50], efecto: 'entrada'},
];
const SONIDOS: Sonido[] = [
  {en: T.nfc, sfx: 'chasquido', vol: 0.4},
  {en: T.nfc + 1.0 / VEL_NFC, sfx: 'mouse-click', vol: 0.5}, // el celu lee el chip
  {en: RESENA_NFC, sfx: 'ding', vol: 0.32},
  {en: T.pago, sfx: 'whoosh', vol: 0.3},
  {en: T.tambien, sfx: 'whoosh', vol: 0.16},
  {en: M.n30, sfx: 'tun', vol: 0.35},
  {en: M.n60, sfx: 'tun', vol: 0.35},
  {en: M.n90, sfx: 'tun', vol: 0.38},
  {en: M.gratis, sfx: 'ding', vol: 0.32},
];
// los subtítulos: sin la pregunta (va de título) ni "gratis" (va en grande)
const SUBS: Palabra[] = datos.notas.flatMap((nt, n) =>
  n === 0
    ? []
    : nt.palabras.flatMap(([text, t], k) => {
        if (sinTilde(text) === 'gratis') return [];
        const sig = k + 1 < nt.palabras.length ? nt.palabras[k + 1][1] : nt.hasta;
        return [{text, startMs: Math.round((VOZ + t) * 1000), endMs: Math.round((VOZ + sig) * 1000)}];
      }),
);

const video: React.CSSProperties = {width: '100%', height: '100%', objectFit: 'cover'};
export const V47Perfil: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{backgroundColor: COLOR.negro}}>
      <Camara tomas={TOMAS}>
        {CLIPS.map(([archivo, desde, hasta, corte, vel], k) => (
          <Sequence key={k} from={cuadro(desde)} durationInFrames={cuadro(hasta) - cuadro(desde)}>
            <OffthreadVideo src={staticFile(`${archivo}.mp4`)} startFrom={cuadro(corte)} playbackRate={vel} muted style={video} />
          </Sequence>
        ))}
      </Camara>
      {t >= T.tambien ? <Seguimiento t={t} perfil m={M} /> : null}
      {t < T.nfc ? (
        <TituloGancho
          t={t}
          sale={T.nfc}
          renglones={[
            {texto: '¿CUÁNTOS CLIENTES', tam: 84},
            {texto: 'SE VAN Y NO DEJAN', tam: 84, en: T.se - 0.08},
            {texto: 'RESEÑA?', tam: 150, dorado: true, en: T.resena - 0.08},
          ]}
        />
      ) : null}
      <Subtitulos
        palabras={SUBS}
        doradas={['Coloz', 'QR', 'Google', 'único', '30', '60', '90', 'funciona']}
        alturas={[
          {desde: T.nfc - 0.1, hasta: T.pago - 0.1, y: 480}, // arriba: abajo están la placa y el celu
          {desde: T.pago - 0.1, hasta: T.tambien - 0.1, y: 1480}, // debajo de la caja con la placa
          {desde: T.tambien - 0.1, hasta: 99, y: 1580}, // debajo de la ficha y las mediciones
        ]}
      />
      <Sequence from={cuadro(VOZ)}>
        <Audio src={staticFile('v47/perfil/colo/voz.wav')} />
      </Sequence>
      <Sonidos sonidos={SONIDOS} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};
