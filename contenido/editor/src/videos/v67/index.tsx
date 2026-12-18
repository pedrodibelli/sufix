// #67 · Anuncio D3 "Ponés esta placa en tu mostrador" (1/11/2026), para la campaña de dueños. Idea de Pedro: que arranque
// por la acción y después explique por qué sirve. Voz: 9 notas de WhatsApp (crudo-67.mjs), acelerada a 1,15 como el #66
// (Pedro: "siento que hablo lento"). Mismos efectos que el #66 (../v66/fx.tsx) y un gráfico nuevo: el ranking de Google,
// donde "Tu local" sube del 3.º al 1.º y le llegan clientes.
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import subs from '../../../public/subs/67.json';
import {Camara} from '../../coloz/Camara';
import {Estrella, FPS, FichaLocal, Rotulo, TituloGancho, mezcla, pulso, rampa, resorte} from '../../coloz/escena';
import {GuiaTikTok} from '../../coloz/GuiaTikTok';
import {lector} from '../../coloz/guion';
import {COLOR, FUENTE, cargarFuente} from '../../coloz/marca';
import {Sonidos} from '../../coloz/Sonidos';
import {Subtitulos, type Palabra} from '../../coloz/Subtitulos';
import {Textos} from '../../coloz/Textos';
import type {Sonido, Texto, Toma} from '../../coloz/tipos';
import {Flash, Rafaga, Sello, temblor} from '../v66/fx';

cargarFuente();

const PALABRAS = subs as Palabra[];
const {dice, termina, estimado} = lector(PALABRAS, '67');
const CON_VOZ = !estimado;

const T = {
  mostrador: dice('mostrador'),
  llenarte: dice('llenarte'),
  cliente: dice('el') - 0.05, // el toque
  resena: dice('reseña'),
  qr: dice('y', 3) - 0.05, // "Y si escaneás el QR"
  mas: dice('más') - 0.05, // el ranking
  arriba: dice('arriba'),
  clientes: dice('clientes'),
  bodegon: dice('un') - 0.05, // la ficha del bodegón
  dias: termina('días'),
  n87: dice('87'),
  antes: dice('lo', 2) - 0.05, // la carrera
  seis: dice('6'),
  meses: dice('meses'),
  sale: dice('sale') - 0.05,
  precio: (PALABRAS.find((w) => /^\$?29/.test(w.text.trim()))?.startMs ?? 0) / 1000, // "29" o "29.000", según cómo lo escriba Whisper
  unico: dice('único') - 0.05,
  mensual: dice('mensualidad') - 0.05,
  envio: dice('con', 1) - 0.05, // el paquete
  pedi: dice('pedí') - 0.05,
  fin: termina('coloznfc.com'),
};
export const DURACION_67 = Math.round((T.fin + 1.6) * FPS) / FPS;
const cuadro = (s: number) => Math.round(s * FPS);
// El toque va más rápido para que la reseña se abra en "te deja la reseña" (en el archivo se abre a los 2,82 s).
const VEL_NFC = Math.max(1, 2.82 / (T.resena - T.cliente));
const RESENA = T.cliente + 2.82 / VEL_NFC;

const CLIPS: [string, number, number, number, number?][] = [
  ['47-pega-mostrador', 0, T.cliente, 0],
  ['47-nfc', T.cliente, T.qr, 0, VEL_NFC],
  ['47-qr', T.qr, T.mas, 0],
  ['52-maps', T.mas, T.bodegon, 0, 1.2],
  ['45-paquete', T.envio, T.pedi, 0],
  ['45-escritorio', T.pedi, 999, 0],
];
const FOTOS: [string, number, number][] = [['45-cinco.jpg', T.precio - 0.15, T.envio]];
const TOMAS: Toma[] = [
  {desde: 0, hasta: T.cliente, zoom: [1.12, 1.02], foco: [50, 66], efecto: 'suave'},
  {desde: T.cliente, hasta: T.cliente + 0.3, zoom: [1.2, 1.05], foco: [48, 68], efecto: 'entrada'},
  {desde: T.cliente + 0.3, hasta: RESENA, zoom: [1.05, 1.12], foco: [48, 68], efecto: 'suave'},
  {desde: RESENA, hasta: T.qr, zoom: [1.12, 1.2], foco: [48, 68], efecto: 'golpe'},
  {desde: T.qr, hasta: T.mas, zoom: [1.15, 1.04], foco: [50, 60], efecto: 'latigazo', lado: 'izq'},
  {desde: T.mas, hasta: T.bodegon, zoom: [1.06, 1.0], foco: [50, 50], efecto: 'entrada'},
  {desde: T.precio - 0.15, hasta: T.envio, zoom: [1.12, 1.04], foco: [48, 66], efecto: 'entrada'},
  {desde: T.envio, hasta: T.pedi, zoom: [1.1, 1], foco: [50, 65], efecto: 'latigazo', lado: 'der'},
  {desde: T.pedi, hasta: 999, zoom: [1.18, 1.06], foco: [50, 55], efecto: 'entrada'},
];

const cl = (x: number) => Math.max(0, Math.min(1, x));
const FondoBodegon: React.FC<{t: number; desde: number; hasta: number}> = ({t, desde, hasta}) => (
  <>
    <Img
      src={staticFile('crudos/11-mesas.jpg')}
      style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(30px) brightness(0.45) saturate(1.15)', transform: `scale(${1.18 + 0.04 * rampa(t, desde, hasta)})`}}
    />
    <AbsoluteFill style={{background: 'radial-gradient(120% 80% at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 100%)'}} />
  </>
);

// "Más reseñas te ponen más arriba en Google… te llegan más clientes": tres locales de la zona; "Tu local" suma reseñas,
// sube del 3.º al 1.º y le aparecen clientes alrededor.
const Persona: React.FC<{x: number; y: number; p: number}> = ({x, y, p}) => (
  <svg width={70} height={70} viewBox="0 0 24 24" style={{position: 'absolute', left: x, top: y, opacity: cl(p * 2), transform: `scale(${0.4 + 0.6 * p}) translateY(${(1 - p) * 30}px)`}}>
    <circle cx={12} cy={7} r={4.2} fill={COLOR.verde} />
    <path d="M3.5 21c.9-4.4 4.3-7 8.5-7s7.6 2.6 8.5 7z" fill={COLOR.verde} />
  </svg>
);
export const Ranking: React.FC<{t: number; mas?: number; arriba?: number; clientes?: number}> = ({t, mas = T.mas, arriba = T.arriba, clientes = T.clientes}) => {
  const entra = resorte(t, mas, 12, 220);
  const sube = rampa(t, arriba - 0.5, arriba + 0.5);
  const resenas = Math.round(mezcla(95, 320, rampa(t, mas + 0.2, arriba + 0.4)));
  // Puestos: la posición vertical de cada tarjeta (0 = arriba). Tu local pasa de 2 a 0 y los otros bajan uno.
  const filas = [
    {nombre: 'El de enfrente', estrellas: '4,4', n: 214, puesto: mezcla(0, 1, sube), tuyo: false},
    {nombre: 'El de la esquina', estrellas: '4,3', n: 187, puesto: mezcla(1, 2, sube), tuyo: false},
    {nombre: 'Tu local', estrellas: sube > 0.5 ? '4,7' : '4,5', n: resenas, puesto: mezcla(2, 0, sube), tuyo: true},
  ];
  return (
    <AbsoluteFill style={{opacity: cl(entra * 2)}}>
      <AbsoluteFill style={{background: 'rgba(14,14,12,0.6)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 320, textAlign: 'center', fontFamily: FUENTE, fontSize: 54, fontWeight: 800, color: '#FFFFFF'}}>
        Buscan en Google <span style={{color: COLOR.dorado}}>“restaurantes”</span>
      </div>
      {filas.map((f, k) => {
        const y = 470 + f.puesto * 210;
        const brilla = f.tuyo ? pulso(t, arriba + 0.5, 0.8) : 0;
        return (
          <div
            key={k}
            style={{
              position: 'absolute',
              left: 90,
              right: 90,
              top: y,
              height: 180,
              borderRadius: 28,
              background: f.tuyo ? COLOR.dorado : 'rgba(255,255,255,0.94)',
              color: COLOR.negro,
              display: 'flex',
              alignItems: 'center',
              gap: 28,
              padding: '0 36px',
              fontFamily: FUENTE,
              boxShadow: f.tuyo ? `0 0 ${40 + 60 * brilla}px rgba(221,168,80,0.9)` : '0 12px 34px rgba(0,0,0,0.4)',
              transform: `scale(${f.tuyo ? 1.04 + 0.05 * brilla : 1}) translateX(${(1 - resorte(t, mas + k * 0.12, 12, 240)) * 500}px)`,
              zIndex: f.tuyo ? 2 : 1,
            }}
          >
            <div style={{width: 84, height: 84, borderRadius: 42, background: COLOR.negro, color: f.tuyo ? COLOR.dorado : '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 50, fontWeight: 900}}>
              {Math.round(f.puesto) + 1}
            </div>
            <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
              <div style={{fontSize: 54, fontWeight: 900, lineHeight: 1}}>{f.nombre}</div>
              <div style={{fontSize: 38, fontWeight: 700, opacity: 0.8}}>
                {f.estrellas} ★★★★★ · {f.n} reseñas
              </div>
            </div>
          </div>
        );
      })}
      {[0, 1, 2, 3, 4, 5].map((k) => {
        const en = clientes - 0.35 + k * 0.1;
        if (t < en) return null;
        const p = resorte(t, en, 10, 260);
        const x = [120, 300, 480, 660, 840, 390][k];
        return <Persona key={k} x={x} y={1150 + (k === 5 ? 90 : 0)} p={p} />;
      })}
    </AbsoluteFill>
  );
};

// El bodegón: 553 → 640, "+87 reseñas en 30 días".
const Bodegon: React.FC<{t: number}> = ({t}) => {
  const entra = resorte(t, T.bodegon, 12, 220);
  const cuenta = rampa(t, T.bodegon + 0.2, T.n87 + 0.35);
  const listo = cuenta > 0.999;
  const suma = resorte(t, T.n87 + 0.4, 10, 240);
  const sale = rampa(t, T.n87 + 0.35, T.n87 + 0.6);
  const seis = resorte(t, T.seis - 0.1, 9, 300);
  const linea = rampa(t, T.seis + 0.12, T.seis + 0.3);
  return (
    <AbsoluteFill>
      <FondoBodegon t={t} desde={T.bodegon} hasta={T.sale} />
      <FichaLocal x={55} y={700 + (1 - entra) * 80 - 260 * sale} opacidad={cl(entra * 1.6) * (1 - sale)} sello="CASO REAL" nombre="La Casa del Pueblo" rubro="Bodegón · Ingeniero Maschwitz" puntaje={listo ? 4.6 : 4.5} resenas={Math.round(mezcla(553, 640, cuenta))} enfasisResenas={cuenta > 0 && !listo ? 0.6 : 0} colorResenas={COLOR.verde} />
      {t >= T.n87 + 0.4 ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 760, display: 'flex', flexDirection: 'column', alignItems: 'center', fontFamily: FUENTE, opacity: cl(suma * 2), transform: `scale(${mezcla(1.8, 1, suma)})`}}>
          <div style={{fontSize: 130, fontWeight: 800, lineHeight: 1, color: COLOR.verde, textShadow: '0 8px 30px rgba(0,0,0,0.6)'}}>+87 reseñas</div>
          <div style={{marginTop: 14, fontSize: 108, fontWeight: 900, lineHeight: 1, color: '#FFFFFF', textShadow: '0 6px 22px rgba(0,0,0,0.7)'}}>en 30 días</div>
        </div>
      ) : null}
      {t >= T.seis - 0.1 ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1080, display: 'flex', justifyContent: 'center'}}>
          <div style={{position: 'relative', fontFamily: FUENTE, fontWeight: 900, fontSize: 120, lineHeight: 1, color: '#FFFFFF', textShadow: '0 10px 30px rgba(0,0,0,0.6)', transform: `scale(${Math.max(0.94, mezcla(2, 1, seis))})`, opacity: cl(seis * 3) * mezcla(0.95, 0.6, linea)}}>
            6 MESES
            {linea > 0 ? (
              <div style={{position: 'absolute', left: '-5%', top: '44%', width: `${linea * 110}%`, height: 18, background: COLOR.rojo, borderRadius: 9, transform: 'rotate(-6deg)', transformOrigin: 'left center', boxShadow: '0 0 26px rgba(240,86,74,0.85)'}} />
            ) : null}
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// "Llenarte de reseñas": llueven estrellas desde arriba.
const Lluvia: React.FC<{t: number; desde: number; hasta: number}> = ({t, desde, hasta}) => {
  if (t < desde || t > hasta) return null;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {Array.from({length: 26}, (_, k) => {
        const en = desde + (k % 13) * 0.07;
        const p = (t - en) / 1.1;
        if (p < 0 || p > 1) return null;
        const x = ((k * 397) % 1000) + 20;
        const tam = 40 + ((k * 53) % 40);
        return <Estrella key={k} x={x} y={-80 + p * 1500} tam={tam} color={k % 4 === 0 ? '#FFFFFF' : COLOR.dorado} opacidad={1 - p ** 3} escala={1 + 0.2 * Math.sin(p * 8 + k)} />;
      })}
    </AbsoluteFill>
  );
};

// "Lo que antes le costaba seis meses", en tres golpes (Pedro: la carrera "se voló en un segundo"; acá van explosiones):
// cae 6 MESES gigante, una X roja lo tacha de un latigazo, y explota AHORA 30 DÍAS en dorado.
const Golpe: React.FC<{t: number}> = ({t}) => {
  // Como lo pidió Pedro (1/11/2026): aparece 6 MESES, y abajo aparece 30 DÍAS mientras una línea roja tacha el 6 MESES.
  // Los dos quedan a la vista.
  const seis = resorte(t, T.seis - 0.1, 9, 300);
  const linea = rampa(t, T.meses + 0.15, T.meses + 0.35);
  const treinta = resorte(t, T.meses + 0.2, 9, 300);
  return (
    <AbsoluteFill>
      <FondoBodegon t={t} desde={T.antes} hasta={T.sale} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center', fontFamily: FUENTE, fontSize: 66, fontWeight: 800, color: 'rgba(255,255,255,0.9)', opacity: cl(resorte(t, T.antes, 12, 220) * 2)}}>
        Para juntar <span style={{color: COLOR.verde}}>87 reseñas</span>
      </div>
      {t >= T.seis - 0.1 ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 600, display: 'flex', justifyContent: 'center'}}>
          <div style={{position: 'relative', fontFamily: FUENTE, fontWeight: 900, fontSize: 190, lineHeight: 1, color: '#FFFFFF', textShadow: '0 12px 40px rgba(0,0,0,0.6)', transform: `scale(${Math.max(0.94, mezcla(2.2, 1, seis))})`, opacity: cl(seis * 3) * mezcla(1, 0.6, linea)}}>
            6 MESES
            {linea > 0 ? (
              <div style={{position: 'absolute', left: '-4%', top: '44%', width: `${linea * 108}%`, height: 24, background: COLOR.rojo, borderRadius: 12, transform: 'rotate(-6deg)', transformOrigin: 'left center', boxShadow: '0 0 30px rgba(240,86,74,0.85)'}} />
            ) : null}
          </div>
        </div>
      ) : null}
      {t >= T.meses + 0.2 ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 860, display: 'flex', justifyContent: 'center', fontFamily: FUENTE, transform: `scale(${Math.max(0.94, mezcla(2.2, 1, treinta))})`, opacity: cl(treinta * 3)}}>
          <div style={{fontSize: 230, fontWeight: 900, lineHeight: 1, color: COLOR.dorado, textShadow: '0 0 60px rgba(221,168,80,0.7), 0 14px 40px rgba(0,0,0,0.6)'}}>30 DÍAS</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const cada = (desde: number, hasta: number, paso: number, sfx: Sonido['sfx'], vol: number): Sonido[] => {
  const out: Sonido[] = [];
  for (let x = desde; x < hasta; x += paso) out.push({en: x, sfx, vol});
  return out;
};
const SONIDOS: Sonido[] = [
  {en: 0.1, sfx: 'switch', vol: 0.3},
  {en: T.llenarte, sfx: 'whoosh', vol: 0.26},
  ...cada(T.llenarte + 0.05, T.llenarte + 0.95, 0.14, 'tic', 0.16),
  {en: T.cliente, sfx: 'chasquido', vol: 0.4},
  {en: T.cliente + 1.0 / VEL_NFC, sfx: 'mouse-click', vol: 0.5},
  {en: RESENA, sfx: 'ding', vol: 0.34},
  {en: T.qr, sfx: 'whip', vol: 0.3},
  {en: T.qr + 0.6, sfx: 'shutter-modern', vol: 0.3},
  {en: T.mas, sfx: 'transicion', vol: 0.28},
  {en: T.mas + 0.05, sfx: 'switch', vol: 0.26},
  {en: T.mas + 0.17, sfx: 'switch', vol: 0.24},
  {en: T.mas + 0.29, sfx: 'switch', vol: 0.24},
  ...cada(T.mas + 0.3, T.arriba - 0.4, 0.15, 'tic', 0.14),
  {en: T.arriba - 0.5, sfx: 'zoom', vol: 0.32},
  {en: T.arriba + 0.5, sfx: 'cha-ching', vol: 0.38},
  ...[0, 1, 2, 3, 4, 5].map((k): Sonido => ({en: T.clientes - 0.35 + k * 0.1, sfx: 'chasquido', vol: 0.22})),
  {en: T.bodegon, sfx: 'whoosh', vol: 0.3},
  ...cada(T.bodegon + 0.2, T.n87 + 0.3, 0.16, 'tic', 0.16),
  {en: T.n87 + 0.4, sfx: 'ding', vol: 0.36},
  {en: T.seis - 0.1, sfx: 'punch', vol: 0.42},
  {en: T.seis + 0.12, sfx: 'whip', vol: 0.36},
  {en: T.precio - 0.15, sfx: 'transicion', vol: 0.26},
  {en: T.precio - 0.03, sfx: 'cha-ching', vol: 0.42},
  {en: T.unico, sfx: 'punch', vol: 0.4},
  {en: T.mensual, sfx: 'punch', vol: 0.4},
  {en: T.envio, sfx: 'obturador', vol: 0.32},
  {en: T.envio + 0.3, sfx: 'punch', vol: 0.42},
  {en: T.pedi, sfx: 'whip', vol: 0.3},
  {en: T.pedi + 0.1, sfx: 'switch', vol: 0.28},
  {en: T.pedi + 0.45, sfx: 'ding', vol: 0.26},
];
const TEXTOS: Texto[] = [{desde: T.pedi, hasta: 999, texto: 'Pedí las que quieras en *coloznfc.com*', estilo: 'cierre', y: 330}];
// Sin subtítulos donde ya hay algo grande: el título del arranque, la ficha, la carrera, el precio y el cierre.
const SUBS = PALABRAS.filter((w) => {
  const s = w.startMs / 1000;
  if (s < T.mostrador + 0.3 || (s >= T.bodegon && s < T.precio) || s >= T.precio - 0.01) return false;
  return true;
});

const video: React.CSSProperties = {width: '100%', height: '100%'};

export const V67: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const precio = resorte(t, T.precio - 0.05, 9, 260);
  const golpes = [RESENA, T.arriba + 0.5, T.n87 + 0.4, T.seis - 0.1, T.seis + 0.15, T.precio, T.unico, T.mensual, T.envio + 0.3];
  const sh = golpes.map((g) => temblor(t, g, 16)).reduce((a, b) => ({x: a.x + b.x, y: a.y + b.y}), {x: 0, y: 0});
  return (
    <AbsoluteFill style={{backgroundColor: COLOR.negro, transform: `translate(${sh.x}px, ${sh.y}px)`}}>
      <Camara tomas={TOMAS}>
        {CLIPS.map(([archivo, desde, hasta, corte, vel = 1], k) => (
          <Sequence key={k} from={cuadro(desde)} durationInFrames={cuadro(Math.min(hasta, DURACION_67)) - cuadro(desde)}>
            <OffthreadVideo src={staticFile(`crudos/${archivo}.mp4`)} startFrom={cuadro(corte)} playbackRate={vel} muted style={video} />
          </Sequence>
        ))}
        {FOTOS.map(([archivo, desde, hasta], k) => (
          <Sequence key={`f${k}`} from={cuadro(desde)} durationInFrames={cuadro(hasta) - cuadro(desde)}>
            <Img src={staticFile(`crudos/${archivo}`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
          </Sequence>
        ))}
      </Camara>
      {t < T.cliente ? (
        <TituloGancho
          t={t}
          sale={T.cliente}
          renglones={[
            {texto: 'PONÉ ESTA PLACA', tam: 84},
            {texto: 'EN TU MOSTRADOR', tam: 96, dorado: true, en: T.mostrador - 0.1},
          ]}
        />
      ) : null}
      <Lluvia t={t} desde={T.llenarte} hasta={T.cliente + 0.3} />
      <Rafaga t={t} en={RESENA} x={540} y={1050} n={22} semilla={3} />
      {t >= T.mas && t < T.bodegon ? <Ranking t={t} /> : null}
      {t >= T.bodegon && t < T.precio - 0.15 ? <Bodegon t={t} /> : null}
      <Rafaga t={t} en={T.n87 + 0.4} x={540} y={900} n={26} color={COLOR.verde} semilla={7} />
      {t >= T.precio - 0.05 && t < T.envio ? (
        <Rotulo y={340} tam={190} color={COLOR.dorado} p={precio}>
          $29.000
        </Rotulo>
      ) : null}
      {t >= T.unico && t < T.envio ? <Sello t={t} en={T.unico} texto="PAGO ÚNICO" y={620} tam={88} giro={-6} /> : null}
      {t >= T.mensual && t < T.envio ? <Sello t={t} en={T.mensual} texto="SIN MENSUALIDAD" y={800} tam={80} fondo="#FFFFFF" giro={4} /> : null}
      {t >= T.envio + 0.3 && t < T.pedi + 1.2 ? <Sello t={t} en={T.envio + 0.3} texto="ENVÍO GRATIS" y={760} tam={104} fondo={COLOR.verde} giro={-5} /> : null}
      {[T.cliente, T.qr, T.mas, T.bodegon, T.precio - 0.15, T.pedi].map((c, k) => (
        <Flash key={k} t={t} en={c} />
      ))}
      <Subtitulos
        palabras={SUBS}
        doradas={['reseñas', 'QR', 'Google', 'clientes', 'único', 'gratis']}
        alturas={[
          {desde: 0, hasta: T.cliente, y: 1450},
          {desde: T.cliente, hasta: T.mas, y: 480}, // arriba: abajo están la placa y el celu
          {desde: T.mas, hasta: DURACION_67 + 1, y: 1500},
        ]}
      />
      <Textos textos={TEXTOS} />
      {CON_VOZ ? <Audio src={staticFile('crudos/67-voz.wav')} /> : null}
      <Sonidos sonidos={SONIDOS} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};
