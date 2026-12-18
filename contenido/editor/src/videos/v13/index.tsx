// #13 · "Sin pila" (13/10/2026). Para el curioso: cómo funciona una tarjeta NFC. Es el público que más vistas le
// trae (el video de los chips), con una explicación dibujada: el celular le manda energía a la antena por el aire,
// el chip se prende y devuelve un link. Todo lo que dice es cierto para cualquier tarjeta NFC; no promete alcance
// ni nombra el modelo del chip. La toma de los chips es el arranque de su video casero (sin la parte en la que se
// lee el nombre de un cliente) y el cierre son las tomas del #07, con los nombres ya tapados.
// Los tiempos salen de las palabras (public/subs/13.json): mientras no llegue la voz, los de `node sintetizar.mjs 13`.
import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import subs from '../../../public/subs/13.json';
import {Camara} from '../../coloz/Camara';
import {Destellos} from '../../coloz/Clima';
import {AMARILLO, FPS, Fondo, Rotulo, TituloGancho, frena, mezcla, pulso, rampa, resorte} from '../../coloz/escena';
import {GuiaTikTok} from '../../coloz/GuiaTikTok';
import {lector} from '../../coloz/guion';
import {COLOR, FUENTE, cargarFuente} from '../../coloz/marca';
import {Sonidos} from '../../coloz/Sonidos';
import {Subtitulos, type Palabra} from '../../coloz/Subtitulos';
import {Textos} from '../../coloz/Textos';
import type {Sonido, Texto, Toma} from '../../coloz/tipos';

cargarFuente();

const PALABRAS = subs as Palabra[];
const {dice, termina, estimado} = lector(PALABRAS, '13');
const CON_VOZ = !estimado; // suena public/crudos/13-voz.wav cuando los tiempos ya son los de la voz (node voz.mjs 13)

const T = {
  pila: dice('pila'),
  cable: dice('cable'),
  wifi: dice('wifi'),
  como: dice('cómo'),
  adentro: dice('adentro') - 0.1, // la tarjeta se vuelve transparente
  chip: dice('chip'),
  antena: dice('antena'),
  acercas: dice('acercás') - 0.1, // baja la tarjeta y entra el celu
  manda: dice('manda'),
  energia: dice('energía'),
  prende: dice('prende'),
  devuelve: dice('devuelve'),
  link: dice('link'),
  abre: dice('abre'),
  listo: dice('listo'),
  mismo: dice('mismo') - 0.25,
  contacto: dice('contacto'),
  tamano: dice('y', 4) - 0.05, // corte a los chips de verdad
  mas: dice('más') - 0.12, // las dos antenas dibujadas
  lejos: dice('lejos'),
  yo: dice('yo') - 0.06, // corte al producto
  fin: termina('toque'),
};
const B2 = T.yo + 0.95;
const C = B2 + 1;
const CIERRE = T.fin + 0.3;
export const DURACION_13 = Math.round((T.fin + 3.1) * FPS) / FPS;
const cuadro = (s: number) => Math.round(s * FPS);

const CLIPS: [string, number, number, number][] = [
  ['13-chips', T.tamano, T.mas, 0.4],
  ['07-b1', T.yo, B2, 0.45],
  ['07-b2', B2, C, 0.3],
  ['07-c', C, CIERRE, 0.5],
  ['07-d', CIERRE, DURACION_13, 0.3],
];
const TOMAS: Toma[] = [
  {desde: T.tamano, hasta: T.mas, zoom: [1.3, 1.45], foco: [35, 60], efecto: 'entrada'},
  {desde: T.yo, hasta: B2, zoom: [1, 1.25], foco: [100, 62], efecto: 'entrada'},
  {desde: B2, hasta: C, zoom: [1.78, 1.6], foco: [100, 62], efecto: 'entrada'},
  {desde: C, hasta: CIERRE, zoom: [1.6, 1.66], foco: [100, 62]},
  {desde: CIERRE, hasta: DURACION_13 + 0.1, zoom: [1.16, 1], efecto: 'entrada'},
];

const SONIDOS: Sonido[] = [
  {en: T.pila, sfx: 'tun', vol: 0.45},
  {en: T.cable, sfx: 'tun', vol: 0.45},
  {en: T.wifi, sfx: 'tun', vol: 0.45},
  {en: T.adentro, sfx: 'zoom', vol: 0.35}, // rayos X
  {en: T.chip, sfx: 'chasquido', vol: 0.4},
  {en: T.antena, sfx: 'chasquido', vol: 0.4},
  {en: T.acercas, sfx: 'whoosh', vol: 0.4}, // entra el celu
  {en: T.manda, sfx: 'woosh-grave', vol: 0.4}, // la energía
  {en: T.prende, sfx: 'ding', vol: 0.35},
  {en: T.devuelve, sfx: 'whip', vol: 0.3}, // sube el link
  {en: T.abre, sfx: 'mouse-click', vol: 0.4},
  {en: T.listo, sfx: 'cha-ching', vol: 0.35},
  {en: T.mismo, sfx: 'whoosh', vol: 0.35},
  {en: T.tamano, sfx: 'fahhh', vol: 0.45},
  {en: T.mas, sfx: 'whip', vol: 0.35},
  {en: T.lejos, sfx: 'ding', vol: 0.35},
  {en: T.yo, sfx: 'obturador', vol: 0.35},
  {en: T.yo + 0.24, sfx: 'mouse-click', vol: 0.6}, // el celu lee el exhibidor
  {en: B2, sfx: 'chasquido', vol: 0.4},
  {en: C + 0.86, sfx: 'ding', vol: 0.45}, // reseña enviada
  {en: CIERRE, sfx: 'transicion', vol: 0.32},
];

const TEXTOS: Texto[] = [{desde: CIERRE + 0.15, hasta: DURACION_13, texto: 'Pedí la tuya en *coloznfc.com*', estilo: 'cierre', y: 1455}];

const COBRE = '#C98B4A';
const TRAZO_ESTRELLA = 'M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z';

// La tarjeta, dibujada. `rayos`: 0 se ve la tapa, 1 se ve lo de adentro (la antena enrollada y el chip).
// `carga`: cuánta energía le llegó (la antena se enciende). `chip`: el chip prendido.
export const Tarjeta: React.FC<{cx: number; cy: number; lado: number; rayos: number; carga: number; chip: number; antena?: number}> = ({cx, cy, lado, rayos, carga, chip, antena = 1}) => {
  const L = 600; // se dibuja en 600 y se lleva al tamaño pedido
  const vueltas = [40, 76, 112, 148, 184];
  return (
    <svg width={lado} height={lado} viewBox={`0 0 ${L} ${L}`} style={{position: 'absolute', left: cx - lado / 2, top: cy - lado / 2, overflow: 'visible', filter: 'drop-shadow(0 30px 60px rgba(0,0,0,0.6))'}}>
      <rect x={6} y={6} width={L - 12} height={L - 12} rx={70} fill={rayos > 0.5 ? '#11141B' : '#0E0E0C'} stroke={COLOR.dorado} strokeWidth={8} />
      {/* Lo de adentro. */}
      <g opacity={rayos}>
        {vueltas.map((m, k) => (
          <rect
            key={k}
            x={m}
            y={m}
            width={L - 2 * m}
            height={L - 2 * m}
            rx={56 - k * 8}
            fill="none"
            stroke={carga > 0.05 ? COLOR.dorado : COBRE}
            strokeOpacity={0.55 + 0.45 * carga}
            strokeWidth={12}
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1 - Math.min(1, Math.max(0, antena * 1.4 - k * 0.1))}
            style={{filter: carga > 0.05 ? `drop-shadow(0 0 ${14 * carga}px ${COLOR.dorado})` : undefined}}
          />
        ))}
        <rect x={L / 2 - 46} y={L / 2 - 46} width={92} height={92} rx={14} fill={chip > 0.05 ? COLOR.dorado : '#2B2D33'} stroke={chip > 0.05 ? '#FFFFFF' : COBRE} strokeWidth={6} style={{filter: chip > 0.05 ? `drop-shadow(0 0 ${30 * chip}px ${COLOR.dorado})` : undefined}} />
        {[-24, 0, 24].map((d) => (
          <line key={d} x1={L / 2 + d} y1={L / 2 - 26} x2={L / 2 + d} y2={L / 2 + 26} stroke={chip > 0.05 ? COLOR.negro : '#555A66'} strokeWidth={5} strokeLinecap="round" />
        ))}
      </g>
      {/* La tapa: cinco estrellas y el símbolo de acercar. */}
      <g opacity={1 - rayos}>
        {[0, 1, 2, 3, 4].map((k) => (
          <path key={k} d={TRAZO_ESTRELLA} fill={AMARILLO} transform={`translate(${108 + k * 80} 168) scale(3.1)`} />
        ))}
        {[0, 1, 2].map((k) => (
          <path key={k} d={`M${262 + k * 38} ${352 - k * 26} a${46 + k * 30} ${46 + k * 30} 0 0 1 0 ${96 + k * 52}`} fill="none" stroke="#FFFFFF" strokeWidth={15} strokeLinecap="round" />
        ))}
      </g>
    </svg>
  );
};

// El celular, dibujado. En la pantalla: nada, el link que llegó o la reseña con sus estrellas.
const Celu: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => {
  const llego = rampa(t, T.link, T.link + 0.2);
  const resena = rampa(t, T.abre, T.abre + 0.25);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 320, height: 540, borderRadius: 56, background: '#0B0B0A', border: '12px solid #34322D', boxShadow: '0 30px 70px rgba(0,0,0,0.65)', boxSizing: 'border-box', overflow: 'hidden', fontFamily: FUENTE}}>
      <div style={{position: 'absolute', left: 104, top: 14, width: 90, height: 22, borderRadius: 12, background: '#000000'}} />
      {/* La barra con el link. */}
      <div style={{position: 'absolute', left: 20, right: 20, top: 62, height: 52, borderRadius: 26, background: '#1E1E1C', display: 'flex', alignItems: 'center', padding: '0 20px', fontSize: 24, fontWeight: 600, color: '#C4C7C5', opacity: llego}}>🔒 google.com/reseña</div>
      {/* La reseña. */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: resena}}>
        <div style={{fontSize: 27, fontWeight: 600, color: '#E3E3E3'}}>Calificá este lugar</div>
        <div style={{marginTop: 26, display: 'flex', justifyContent: 'center', gap: 6}}>
          {[0, 1, 2, 3, 4].map((k) => (
            <svg key={k} width={50} height={50} viewBox="1.5 1.5 21 21" style={{transform: `scale(${1 + 0.25 * pulso(t, T.abre + 0.25 + k * 0.1, 0.25)})`}}>
              <path d={TRAZO_ESTRELLA} fill={t >= T.abre + 0.25 + k * 0.1 ? AMARILLO : '#44474C'} />
            </svg>
          ))}
        </div>
        <div style={{margin: '54px auto 0', width: 210, height: 62, borderRadius: 31, background: t >= T.listo ? COLOR.verde : '#8AB4F8', color: COLOR.negro, fontSize: 27, fontWeight: 750, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.12 * pulso(t, T.listo, 0.4)})`}}>{t >= T.listo ? '¡Listo!' : 'Publicar'}</div>
      </div>
    </div>
  );
};

const Sin: React.FC<{x: number; icono: string; nombre: string; t: number; en: number}> = ({x, icono, nombre, t, en}) => {
  const p = resorte(t, en, 10, 240);
  return (
    <div style={{position: 'absolute', left: x, top: 1270, width: 280, textAlign: 'center'}}>
      <div style={{fontSize: 130, lineHeight: 1, filter: `grayscale(${p})`, opacity: 1 - 0.45 * p}}>{icono}</div>
      <div style={{marginTop: 10, fontFamily: FUENTE, fontWeight: 800, fontSize: 44, color: p > 0.5 ? COLOR.rojo : '#FFFFFF', textDecoration: p > 0.5 ? 'line-through' : 'none', textDecorationThickness: 5}}>{nombre}</div>
      {t >= en ? (
        <svg width={280} height={150} viewBox="0 0 280 150" style={{position: 'absolute', left: 0, top: -6, transform: `scale(${0.4 + 0.6 * p})`}}>
          <path d="M82 16l116 118M198 16L82 134" stroke={COLOR.rojo} strokeWidth={20} strokeLinecap="round" />
        </svg>
      ) : null}
    </div>
  );
};

const Animacion: React.FC<{t: number}> = ({t}) => {
  // La tarjeta: grande al principio; cuando entra el celu, baja y se achica.
  const baja = rampa(t, T.acercas, T.acercas + 0.45);
  const lado = mezcla(620, 420, baja);
  const cy = mezcla(880, 1230, baja);
  const rayos = rampa(t, T.adentro, T.adentro + 0.5);
  const energia = rampa(t, T.manda, T.energia + 0.5, frena);
  const prendido = Math.max(rampa(t, T.prende, T.prende + 0.25), 0) * (0.75 + 0.25 * Math.sin(t * 18));
  const iconos = 1 - rampa(t, T.adentro - 0.1, T.adentro + 0.15);
  const celuY = mezcla(-600, 330, resorte(t, T.acercas + 0.05, 15, 140));
  const pago = rampa(t, T.mismo, T.mismo + 0.3);
  // El link sube del chip al celu.
  const sube = rampa(t, T.devuelve, T.link + 0.15, frena);
  return (
    <AbsoluteFill>
      <Fondo t={t} tono={energia > 0.3 ? 'dorado' : 'azul'} />

      {/* Las ondas: la energía que baja del celu a la tarjeta. */}
      {t >= T.manda && t < T.mismo + 0.3 ? (
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: 1 - pago}}>
          {[0, 1, 2, 3].map((k) => {
            const r = 60 + ((t * 260 + k * 75) % 300);
            return <path key={k} d={`M${540 - r} 880 A${r} ${r * 0.62} 0 0 0 ${540 + r} 880`} fill="none" stroke={COLOR.dorado} strokeWidth={9} strokeLinecap="round" opacity={(1 - (r - 60) / 300) * 0.9 * Math.min(1, energia * 3)} transform={`translate(0 ${(r - 60) * 0.5})`} />;
          })}
        </svg>
      ) : null}

      <AbsoluteFill style={{opacity: 1 - 0.75 * pago}}>
        <Tarjeta cx={540} cy={cy} lado={lado} rayos={rayos} carga={energia} chip={prendido} antena={rampa(t, T.adentro + 0.15, T.antena + 0.5)} />
        {t >= T.acercas ? <Celu x={380} y={celuY} t={t} /> : null}
      </AbsoluteFill>

      {/* Los nombres de lo de adentro. */}
      {t >= T.chip && t < T.acercas + 0.2 ? (
        <Rotulo y={1232} tam={74} color={COLOR.dorado} p={resorte(t, T.chip, 11, 220)} opacidad={1 - rampa(t, T.acercas - 0.1, T.acercas + 0.15)}>
          ↑ CHIP
        </Rotulo>
      ) : null}
      {t >= T.antena && t < T.acercas + 0.2 ? (
        <Rotulo y={470} tam={74} color={COBRE} p={resorte(t, T.antena, 11, 220)} opacidad={1 - rampa(t, T.acercas - 0.1, T.acercas + 0.15)}>
          ANTENA ↓
        </Rotulo>
      ) : null}
      {t >= T.energia && t < T.devuelve ? (
        <Rotulo x={800} y={930} tam={62} color={COLOR.dorado} p={resorte(t, T.energia, 11, 220)} giro={-4} opacidad={1 - rampa(t, T.devuelve - 0.2, T.devuelve)}>
          ENERGÍA
        </Rotulo>
      ) : null}
      {t >= T.devuelve && t < T.abre + 0.1 ? (
        <div style={{position: 'absolute', left: 540, top: mezcla(1230, 470, sube), transform: 'translate(-50%, -50%)', padding: '12px 26px', borderRadius: 40, background: COLOR.dorado, color: COLOR.negro, fontFamily: FUENTE, fontWeight: 800, fontSize: 40, whiteSpace: 'nowrap', boxShadow: `0 0 40px ${COLOR.dorado}`, opacity: 1 - rampa(t, T.link + 0.1, T.link + 0.25)}}>🔗 link</div>
      ) : null}

      {/* Lo mismo que pagar sin contacto. */}
      {t >= T.mismo ? (
        <AbsoluteFill style={{opacity: pago}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 560, textAlign: 'center', fontSize: 300, lineHeight: 1, transform: `scale(${0.7 + 0.3 * resorte(t, T.mismo, 11, 200)})`}}>💳</div>
          <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
            {[0, 1, 2].map((k) => (
              <path key={k} d={`M${760 + k * 46} ${640 - k * 34} a${60 + k * 40} ${60 + k * 40} 0 0 1 0 ${120 + k * 68}`} fill="none" stroke={COLOR.dorado} strokeWidth={18} strokeLinecap="round" opacity={Math.min(1, Math.max(0, resorte(t, T.mismo + 0.1 + k * 0.1, 12, 220)))} />
            ))}
          </svg>
          <Rotulo y={960} tam={84} color={COLOR.dorado} p={resorte(t, T.contacto - 0.3, 11, 220)} giro={-2}>
            LA MISMA TECNOLOGÍA
          </Rotulo>
        </AbsoluteFill>
      ) : null}

      {/* Lo que no tiene. */}
      {t < T.adentro + 0.2 ? (
        <AbsoluteFill style={{opacity: iconos}}>
          <Sin x={70} icono="🔋" nombre="PILA" t={t} en={T.pila} />
          <Sin x={400} icono="🔌" nombre="CABLE" t={t} en={T.cable} />
          <Sin x={730} icono="📶" nombre="WIFI" t={t} en={T.wifi} />
        </AbsoluteFill>
      ) : null}
      {t < T.adentro + 0.25 ? (
        <TituloGancho
          t={t}
          sale={T.adentro}
          late={T.como}
          renglones={[
            {texto: 'SIN PILA NI WIFI', tam: 100},
            {texto: '¿CÓMO FUNCIONA?', tam: 108, dorado: true},
          ]}
        />
      ) : null}
    </AbsoluteFill>
  );
};

// Dos antenas: la chica lee pegada; la grande, de más lejos. Es un dibujo: no promete una distancia.
const Antenas: React.FC<{t: number}> = ({t}) => {
  const p = resorte(t, T.mas + 0.05, 13, 180);
  const lejos = rampa(t, T.lejos - 0.35, T.lejos + 0.25, frena);
  const una = (cx: number, radio: number, alcance: number, nombre: string, color: string, k: number) => (
    <g key={nombre} opacity={Math.min(1, p * 2)}>
      {[0, 1, 2].map((v) => (
        <circle key={v} cx={cx} cy={1180} r={radio - v * (radio * 0.22)} fill="none" stroke={COBRE} strokeWidth={10} />
      ))}
      <rect x={cx - 16} y={1164} width={32} height={32} rx={6} fill={COLOR.dorado} />
      <path d={`M${cx - alcance} 1180 A${alcance} ${alcance} 0 0 1 ${cx + alcance} 1180`} fill={color} fillOpacity={0.14 * (k ? lejos : 1)} stroke={color} strokeWidth={7} strokeDasharray="14 14" opacity={k ? lejos : 1} />
    </g>
  );
  return (
    <AbsoluteFill>
      <Fondo t={t} tono="dorado" />
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {una(250, 100, 170, 'chica', COLOR.rojo, 0)}
        {una(730, 200, 170 + 300 * lejos, 'grande', COLOR.verde, 1)}
      </svg>
      <div style={{position: 'absolute', left: 250 - 75, top: 1180 - 170 - 180, fontSize: 150, lineHeight: 1, opacity: Math.min(1, p * 2)}}>📱</div>
      <div style={{position: 'absolute', left: 730 - 75, top: 1180 - 170 - 180 - 300 * lejos, fontSize: 150, lineHeight: 1, opacity: Math.min(1, p * 2)}}>📱</div>
      <Rotulo x={250} y={1310} tam={60} p={p}>
        CHICA
      </Rotulo>
      <Rotulo x={730} y={1410} tam={60} color={COLOR.verde} p={p}>
        GRANDE
      </Rotulo>
      <Rotulo y={340} tam={84} color={COLOR.dorado} p={resorte(t, T.mas + 0.1, 12, 200)}>
        MÁS ANTENA
      </Rotulo>
      <Rotulo y={440} tam={84} p={resorte(t, T.lejos - 0.2, 12, 200)}>
        MÁS ALCANCE
      </Rotulo>
    </AbsoluteFill>
  );
};

const video: React.CSSProperties = {width: '100%', height: '100%'};

export const V13: React.FC = () => {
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
      {t < T.tamano ? <Animacion t={t} /> : t >= T.mas && t < T.yo ? <Antenas t={t} /> : null}
      <Destellos
        destellos={[
          {en: T.prende, color: 'verde'},
          {en: T.tamano, color: 'blanco'},
          {en: T.yo, color: 'blanco'},
          {en: C + 0.86, color: 'verde'},
        ]}
      />
      <Subtitulos
        palabras={PALABRAS}
        doradas={['pila', 'cable', 'wifi', 'Google', 'chip', 'antena', 'energía', 'link', 'listo', 'contacto', 'importa', 'lejos', 'toque']}
        alturas={[
          {desde: 0, hasta: T.adentro, y: 1600},
          {desde: T.adentro, hasta: T.tamano, y: 1590},
          {desde: T.tamano, hasta: T.mas, y: 520},
          {desde: T.mas, hasta: T.yo, y: 1560},
          {desde: T.yo, hasta: DURACION_13 + 1, y: 1550},
        ]}
      />
      <Textos textos={TEXTOS} />
      {CON_VOZ ? <Audio src={staticFile('crudos/13-voz.wav')} /> : null}
      <Sonidos sonidos={SONIDOS} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};
