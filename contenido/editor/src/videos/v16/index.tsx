// #16 · "Cambia sin tocarla" (13/10/2026). Lo nuevo de la tanda con QR, explicado con un dibujo: la tarjeta no
// guarda el link de Google sino una dirección de Coloz, y el destino se cambia desde el celu. Vale para las piezas
// con QR dinámico (el chip lleva la misma dirección que el QR). No muestra el panel por dentro ni la dirección real.
// "Queda contado": son usos, no reseñas. La "tarjeta común" es un chip bloqueado con el link directo, sin nombrar a nadie.
// Cierra con los diseños con QR en su monitor (10-qr, con poco zoom: esos QR son de piezas de verdad) y la fila del #07.
// Los tiempos salen de las palabras (public/subs/16.json): mientras no llegue la voz, los de `node sintetizar.mjs 16`.
import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import subs from '../../../public/subs/16.json';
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
import {Tarjeta} from '../v13';

cargarFuente();

const PALABRAS = subs as Palabra[];
const {dice, termina, estimado} = lector(PALABRAS, '16');
const CON_VOZ = !estimado; // suena public/crudos/16-voz.wav cuando los tiempos ya son los de la voz (node voz.mjs 16)

const T = {
  google: dice('google'),
  manana: dice('mañana'),
  instagram: dice('instagram'),
  como: dice('cómo'),
  noGuardan: dice('no') - 0.05,
  direccion: dice('dirección'),
  celu: dice('celu'),
  ir: dice('ir'),
  cambio: dice('cambió'),
  seCambia: dice('cambia'),
  imprimir: dice('imprimir'),
  usa: dice('usa'),
  contado: dice('contado'),
  comun: dice('común') - 0.45, // la tarjeta común
  bloqueada: dice('bloqueada'),
  siempre: dice('siempre'),
  fin: termina('siempre'),
};
const CIERRE = T.fin + 0.3;
const FILA = CIERRE + 1.5;
export const DURACION_16 = Math.round((CIERRE + 4.2) * FPS) / FPS;
const cuadro = (s: number) => Math.round(s * FPS);

const CLIPS: [string, number, number, number][] = [
  ['10-qr', CIERRE, FILA, 0.4],
  ['07-d', FILA, DURACION_16, 0.3],
];
const TOMAS: Toma[] = [
  {desde: CIERRE, hasta: FILA, zoom: [1.18, 1.26], foco: [50, 56], efecto: 'entrada'},
  {desde: FILA, hasta: DURACION_16 + 0.1, zoom: [1.16, 1], efecto: 'latigazo'},
];

// A dónde lleva la tarjeta en cada momento: 0 Google, 1 Instagram, 2 WhatsApp.
const CAMBIOS: [number, number][] = [
  [0, 0],
  [T.instagram - 0.15, 1],
  [T.noGuardan, 0],
  [T.ir - 0.1, 2],
  [T.seCambia, 0],
];
const CONTADOS = [0, 1, 2, 3, 4].map((k) => T.usa + k * 0.28); // cada uso que se cuenta

const SONIDOS: Sonido[] = [
  {en: T.google, sfx: 'ding', vol: 0.3},
  ...CAMBIOS.slice(1).map(([en]): Sonido => ({en, sfx: 'chasquido', vol: 0.45})),
  {en: T.como, sfx: 'vine-boom', vol: 0.4},
  {en: T.direccion, sfx: 'zoom', vol: 0.35},
  {en: T.celu, sfx: 'mouse-click', vol: 0.35},
  {en: T.imprimir, sfx: 'tun', vol: 0.45},
  ...CONTADOS.map((en): Sonido => ({en, sfx: 'mouse-click', vol: 0.3})),
  {en: T.contado, sfx: 'cha-ching', vol: 0.35},
  {en: T.comun, sfx: 'woosh-grave', vol: 0.4},
  {en: T.bloqueada, sfx: 'punch', vol: 0.45},
  {en: T.siempre, sfx: 'spongebob-fail', vol: 0.3},
  {en: CIERRE, sfx: 'fahhh', vol: 0.45},
  {en: FILA, sfx: 'whip', vol: 0.4},
];

const TEXTOS: Texto[] = [{desde: FILA + 0.15, hasta: DURACION_16, texto: 'Pedí la tuya en *coloznfc.com*', estilo: 'cierre', y: 1455}];

const DESTINOS: [number, string, string][] = [
  [220, '⭐', 'GOOGLE'],
  [540, '📸', 'INSTAGRAM'],
  [860, '💬', 'WHATSAPP'],
];
const Y = {tarjeta: 600, caja: 880, destino: 1215}; // las tres alturas del dibujo

const Animacion: React.FC<{t: number}> = ({t}) => {
  const activo = CAMBIOS.reduce((a, [en, d]) => (t >= en ? d : a), 0);
  const ultimo = CAMBIOS.reduce((a, [en]) => (t >= en ? en : a), 0);
  const explica = rampa(t, T.noGuardan, T.noGuardan + 0.3); // aparece la caja del medio con su nombre
  const usos = CONTADOS.filter((en) => t >= en).length;
  const comun = rampa(t, T.comun, T.comun + 0.3);
  // El pulso que viaja: de la tarjeta a la caja y de la caja al destino, una vuelta cada 1,1 s.
  const v = ((t - ultimo) % 1.1) / 1.1;
  const [dx] = DESTINOS[activo];
  const punto: [number, number] = v < 0.4 ? [540, mezcla(Y.tarjeta + 150, Y.caja, v / 0.4)] : [mezcla(540, dx, (v - 0.4) / 0.6), mezcla(Y.caja + 150, Y.destino - 90, (v - 0.4) / 0.6)];
  return (
    <AbsoluteFill>
      <Fondo t={t} tono={comun > 0.5 ? 'rojo' : 'dorado'} />

      {/* El dibujo: tarjeta → mi sistema → a dónde va. */}
      <AbsoluteFill style={{opacity: 1 - comun}}>
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
          <line x1={540} y1={Y.tarjeta + 150} x2={540} y2={Y.caja} stroke={COLOR.dorado} strokeWidth={8} strokeDasharray="4 18" strokeLinecap="round" />
          {DESTINOS.map(([x], k) => (
            <path key={k} d={`M540 ${Y.caja + 150} C540 ${Y.destino - 150}, ${x} ${Y.caja + 190}, ${x} ${Y.destino - 90}`} fill="none" stroke={k === activo ? COLOR.dorado : 'rgba(255,255,255,0.16)'} strokeWidth={k === activo ? 10 : 6} strokeLinecap="round" />
          ))}
          <circle cx={punto[0]} cy={punto[1]} r={17} fill="#FFFFFF" style={{filter: `drop-shadow(0 0 16px ${COLOR.dorado})`}} />
        </svg>
        <Tarjeta cx={540} cy={Y.tarjeta} lado={300} rayos={0} carga={0} chip={0} />
        {/* La caja del medio. */}
        <div style={{position: 'absolute', left: 250, top: Y.caja, width: 580, height: 150, boxSizing: 'border-box', borderRadius: 40, background: 'rgba(14,14,12,0.96)', border: `5px solid ${COLOR.dorado}`, boxShadow: `0 0 ${30 + 40 * pulso(t, ultimo, 0.5)}px rgba(221,168,80,0.45)`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, fontFamily: FUENTE, fontWeight: 800, fontSize: 56, letterSpacing: '-0.01em', color: COLOR.dorado, transform: `scale(${1 + 0.05 * pulso(t, ultimo, 0.4)})`}}>
          {explica > 0.5 ? 'MI SISTEMA' : '?'}
          {t >= T.usa ? (
            <span style={{padding: '6px 22px', borderRadius: 30, background: COLOR.dorado, color: COLOR.negro, fontSize: 46, transform: `scale(${1 + 0.25 * Math.max(...CONTADOS.map((en) => pulso(t, en, 0.25)))})`}}>{usos} usos</span>
          ) : null}
        </div>
        {/* Los destinos. */}
        {DESTINOS.map(([x, icono, nombre], k) => {
          const on = k === activo;
          const nueva = k === 0 && t >= T.seCambia; // la ficha nueva del local
          return (
            <div key={k} style={{position: 'absolute', left: x - 110, top: Y.destino - 90, width: 220, textAlign: 'center', opacity: on ? 1 : 0.32, transform: `scale(${on ? 1 + 0.14 * pulso(t, ultimo, 0.45) : 0.88})`}}>
              <div style={{width: 180, height: 180, margin: '0 auto', borderRadius: 90, background: on ? 'rgba(221,168,80,0.2)' : 'rgba(255,255,255,0.06)', border: `6px solid ${on ? COLOR.dorado : 'rgba(255,255,255,0.2)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 100, lineHeight: 1}}>{icono}</div>
              <div style={{marginTop: 14, fontFamily: FUENTE, fontWeight: 800, fontSize: 40, color: on ? '#FFFFFF' : '#A9A69C'}}>{nueva ? 'FICHA NUEVA' : nombre}</div>
            </div>
          );
        })}
        {t >= T.direccion && t < T.celu ? (
          <Rotulo x={770} y={Y.caja - 110} tam={54} color={COLOR.dorado} p={resorte(t, T.direccion, 11, 220)} giro={-4}>
            una dirección mía
          </Rotulo>
        ) : null}
        {t >= T.celu && t < T.cambio ? (
          <div style={{position: 'absolute', left: 850, top: Y.caja - 20, fontSize: 150, lineHeight: 1, transform: `scale(${0.6 + 0.4 * resorte(t, T.celu, 11, 220)}) rotate(${8 - 16 * pulso(t, T.ir - 0.1, 0.4)}deg)`}}>📱</div>
        ) : null}
        {t >= T.imprimir && t < T.usa ? <Etiqueta y={1470} texto="SIN IMPRIMIR NADA" marca="si" p={resorte(t, T.imprimir, 11, 220)} tam={56} giro={-1.5} /> : null}
      </AbsoluteFill>

      {/* La tarjeta común: un solo camino, con candado. */}
      {t >= T.comun ? (
        <AbsoluteFill style={{opacity: comun}}>
          <Rotulo y={350} tam={84} p={resorte(t, T.comun + 0.05, 12, 200)}>
            UNA TARJETA COMÚN
          </Rotulo>
          <div style={{position: 'absolute', left: 390, top: 500, width: 300, height: 300, borderRadius: 36, background: '#1B1D22', border: '6px solid #5A5F6B', boxShadow: '0 30px 60px rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 120, filter: 'grayscale(1)'}}>⭐</div>
          <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
            <line x1={540} y1={810} x2={540} y2={1080} stroke="#8E8C84" strokeWidth={10} strokeLinecap="round" />
          </svg>
          {t >= T.bloqueada ? <div style={{position: 'absolute', left: 540 - 75, top: 870, fontSize: 150, lineHeight: 1, transform: `scale(${0.4 + 0.6 * resorte(t, T.bloqueada, 9, 240)})`}}>🔒</div> : null}
          <div style={{position: 'absolute', left: 430, top: 1090, width: 220, textAlign: 'center'}}>
            <div style={{width: 180, height: 180, margin: '0 auto', borderRadius: 90, background: 'rgba(255,255,255,0.06)', border: `6px solid ${t >= T.siempre ? COLOR.rojo : '#8E8C84'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 100, lineHeight: 1}}>⭐</div>
            <div style={{marginTop: 14, fontFamily: FUENTE, fontWeight: 800, fontSize: 40, color: t >= T.siempre ? COLOR.rojo : '#C4C7C5'}}>EL LINK DE HOY</div>
          </div>
          {t >= T.siempre ? (
            <Rotulo y={1400} tam={110} color={COLOR.rojo} p={resorte(t, T.siempre, 10, 230)} giro={-3}>
              PARA SIEMPRE
            </Rotulo>
          ) : null}
        </AbsoluteFill>
      ) : null}

      {t < T.noGuardan + 0.25 ? (
        <TituloGancho
          t={t}
          sale={T.noGuardan}
          late={T.como}
          y={300}
          renglones={[
            {texto: 'CAMBIA DE DESTINO', tam: 96, dorado: true},
            {texto: 'SIN TOCARLA', tam: 96},
          ]}
        />
      ) : null}
    </AbsoluteFill>
  );
};

const video: React.CSSProperties = {width: '100%', height: '100%'};

export const V16: React.FC = () => {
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
      {t < CIERRE ? <Animacion t={t} /> : null}
      {t >= CIERRE && t < FILA ? (
        <Rotulo y={380} tam={100} color={COLOR.dorado} p={resorte(t, CIERRE + 0.08, 10, 230)} giro={-2}>
          AHORA CON QR
        </Rotulo>
      ) : null}
      <Destellos
        destellos={[
          {en: T.instagram - 0.15, color: 'verde'},
          {en: T.siempre, color: 'rojo'},
          {en: CIERRE, color: 'blanco'},
        ]}
      />
      <Subtitulos palabras={PALABRAS} doradas={['Google', 'Instagram', 'cómo', 'mía', 'ir', 'segundos', 'nada', 'contado', 'siempre']} alturas={[{desde: 0, hasta: CIERRE, y: 1640}]} />
      <Textos textos={TEXTOS} />
      {CON_VOZ ? <Audio src={staticFile('crudos/16-voz.wav')} /> : null}
      <Sonidos sonidos={SONIDOS} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};
