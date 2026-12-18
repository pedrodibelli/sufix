// #68 · Anuncio D4 "¿Ustedes entienden que cuanto más reseñas tengan en Google, mejor les va a ir a su negocio?" (1/11/2026),
// para la campaña de dueños. Otra mirada, otro gancho (Pedro: "cuanto más mejor; va a funcionar el que tenga que
// funcionar"). Voz: 8 notas de WhatsApp (crudo-68.mjs), acelerada a 1,22 (Pedro: "acelerá un poquito"). Efectos de ../v66/fx.tsx y gráficos nuevos:
// las barras del gancho, la búsqueda que se escribe, "Tu local" con pocas reseñas, los clientes que se van sin dejarla y
// el informe de los 30 días (con el caso real del bodegón). La voz no dice la web: el cierre la pone en pantalla.
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import subs from '../../../public/subs/68.json';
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
const {dice, termina, estimado} = lector(PALABRAS, '68');
const CON_VOZ = !estimado;

const T = {
  resenas: dice('reseñas'),
  mejor: dice('mejor'),
  hoy: dice('hoy') - 0.05,
  busca: dice('busca'),
  seguramente: dice('seguramente') - 0.05,
  tantas: dice('tantas'),
  culpaY: dice('y') - 0.05, // "Y eso no es tu culpa"
  culpa: dice('culpa'),
  contentos: dice('contentos'),
  si: dice('si') - 0.05, // "Si vos ponés esta placa"
  tus: dice('tus', 2) - 0.05, // "tus clientes la van a empezar a dejar": el toque
  dejar: dice('dejar'),
  nada: dice('nada'),
  vidaY: dice('y', 2) - 0.05, // "Y eso a vos te va a cambiar la vida"
  vida: dice('vida'),
  es: dice('es', 2) - 0.05, // "Es un pago único"
  unico: dice('único'),
  precio: (PALABRAS.find((w) => /^\$?29/.test(w.text.trim()))?.startMs ?? 0) / 1000,
  pensalo: dice('pensalo'),
  con: dice('con') - 0.05, // "Con envío gratis"
  gratis: dice('gratis'),
  encima: dice('y', 3) - 0.05, // el informe
  informe: dice('informe'),
  numeros: dice('números'),
  funciono: termina('funcionó'),
  pedi: dice('pedí') - 0.05,
  fin: termina('coloznfc.com'),
};
export const DURACION_68 = Math.round((T.fin + 1.6) * FPS) / FPS;
const cuadro = (s: number) => Math.round(s * FPS);
const VEL_NFC = Math.max(1, 2.82 / (T.nada - T.tus));
const RESENA = T.tus + 2.82 / VEL_NFC;

const CLIPS: [string, number, number, number, number?][] = [
  ['52-maps', 0, T.seguramente, 0, 0.9],
  ['47-pega-mostrador', T.si, T.tus, 0],
  ['47-nfc', T.tus, T.vidaY, 0, VEL_NFC],
  ['45-toque', T.vidaY, T.es, 0],
  ['45-paquete', T.con, T.encima, 0],
  ['45-escritorio', T.encima, 999, 0],
];
const FOTOS: [string, number, number][] = [
  ['11-barra.jpg', T.seguramente, T.culpaY],
  ['11-mesas-b.jpg', T.culpaY, T.si], // las mesas vacías: ya se fueron (Pedro: otro lugar que la toma que sigue)
  ['45-cinco.jpg', T.es, T.con],
];
const TOMAS: Toma[] = [
  {desde: 0, hasta: T.seguramente, zoom: [1.1, 1.0], foco: [50, 50], efecto: 'suave'},
  {desde: T.seguramente, hasta: T.culpaY, zoom: [1.16, 1.04], foco: [50, 55], efecto: 'entrada'},
  {desde: T.culpaY, hasta: T.si, zoom: [1.12, 1.02], foco: [50, 60], efecto: 'latigazo', lado: 'izq'},
  {desde: T.si, hasta: T.tus, zoom: [1.12, 1.02], foco: [50, 66], efecto: 'entrada'},
  {desde: T.tus, hasta: RESENA, zoom: [1.05, 1.12], foco: [48, 68], efecto: 'suave'},
  {desde: RESENA, hasta: T.vidaY, zoom: [1.12, 1.2], foco: [48, 68], efecto: 'golpe'},
  {desde: T.vidaY, hasta: T.es, zoom: [1.05, 1.14], foco: [48, 66], efecto: 'entrada'},
  {desde: T.es, hasta: T.con, zoom: [1.12, 1.04], foco: [48, 66], efecto: 'entrada'},
  {desde: T.con, hasta: T.encima, zoom: [1.1, 1], foco: [50, 65], efecto: 'latigazo', lado: 'der'},
  {desde: T.encima, hasta: 999, zoom: [1.12, 1.04], foco: [50, 55], efecto: 'suave'},
];

const cl = (x: number) => Math.max(0, Math.min(1, x));

// El gancho: barras que suben, cada una con más estrellas (más reseñas, mejor te va).
const Barras: React.FC<{t: number}> = ({t}) => {
  if (t >= T.hoy) return null;
  const alturas = [0.25, 0.4, 0.58, 0.78, 1];
  return (
    <div style={{position: 'absolute', left: 150, right: 150, top: 820, height: 560, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between'}}>
      {alturas.map((a, k) => {
        const p = resorte(t, T.resenas - 0.2 + k * 0.18, 11, 220);
        return (
          <div key={k} style={{width: 120, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
            <div style={{display: 'flex', opacity: cl(p * 2)}}>
              {Array.from({length: k + 1}, (_, j) => (
                <svg key={j} width={22} height={22} viewBox="1.5 1.5 21 21"><path d="M12 2.5l2.9 6.2 6.6.7-5 4.5 1.4 6.6L12 17.2 6.1 20.5l1.4-6.6-5-4.5 6.6-.7z" fill={COLOR.dorado} /></svg>
              ))}
            </div>
            <div style={{width: 120, height: 480 * a * p, borderRadius: '18px 18px 6px 6px', background: k === 4 ? COLOR.dorado : 'rgba(255,255,255,0.85)', boxShadow: k === 4 ? `0 0 40px ${COLOR.dorado}` : 'none'}} />
          </div>
        );
      })}
    </div>
  );
};

// "Todo el mundo lo busca por Google": la barra de búsqueda que se escribe sola.
const Busqueda: React.FC<{t: number}> = ({t}) => {
  if (t < T.hoy || t >= T.seguramente) return null;
  const e = resorte(t, T.hoy + 0.1, 11, 240);
  const texto = 'dónde comer cerca';
  const n = Math.ceil(texto.length * cl((t - T.hoy - 0.5) / 1.4));
  const cursor = Math.floor(t * 3) % 2 === 0;
  return (
    <div style={{position: 'absolute', left: 80, right: 80, top: 420, height: 140, borderRadius: 70, background: '#FFFFFF', display: 'flex', alignItems: 'center', gap: 28, padding: '0 44px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)', opacity: cl(e * 2), transform: `scale(${0.8 + 0.2 * e})`}}>
      <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 76, lineHeight: 1}}>
        <span style={{color: '#4285F4'}}>G</span>
      </div>
      <div style={{fontFamily: FUENTE, fontWeight: 600, fontSize: 56, color: COLOR.negro}}>
        {texto.slice(0, n)}
        <span style={{opacity: cursor ? 1 : 0, color: '#4285F4'}}>|</span>
      </div>
    </div>
  );
};

// "Se van contentos, pero no la dejan": clientes que se van con la estrellita tachada.
const Salen: React.FC<{t: number}> = ({t}) => {
  if (t < T.contentos - 0.3 || t >= T.si) return null;
  const banda = cl((t - T.contentos + 0.3) / 0.25);
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {/* una franja oscura detrás, para que se vean bien */}
      <AbsoluteFill style={{opacity: banda, background: 'linear-gradient(rgba(14,14,12,0) 38%, rgba(14,14,12,0.82) 48%, rgba(14,14,12,0.82) 72%, rgba(14,14,12,0) 82%)'}} />
      {[0, 1, 2, 3].map((k) => {
        const en = T.contentos - 0.25 + k * 0.18;
        if (t < en) return null;
        const p = cl((t - en) / 2.0);
        const x = 60 + k * 230 + p * 760; // caminan hacia la derecha, hasta salir
        const paso = Math.abs(Math.sin((t - en) * 11)) * 14; // el rebote de caminar
        return (
          <div key={k} style={{position: 'absolute', left: x, top: 1000 - paso, width: 180, opacity: cl((1 - p) * 3)}}>
            <svg width={84} height={84} viewBox="1.5 1.5 21 21" style={{position: 'absolute', left: 48, top: -96}}>
              <path d="M12 2.5l2.9 6.2 6.6.7-5 4.5 1.4 6.6L12 17.2 6.1 20.5l1.4-6.6-5-4.5 6.6-.7z" fill="rgba(221,168,80,0.45)" />
              <path d="M4 4l16 16" stroke={COLOR.rojo} strokeWidth={3.2} strokeLinecap="round" />
            </svg>
            <svg width={180} height={180} viewBox="0 0 24 24">
              <circle cx={12} cy={7} r={4.2} fill="#FFFFFF" />
              <path d="M3.5 21c.9-4.4 4.3-7 8.5-7s7.6 2.6 8.5 7z" fill="#FFFFFF" />
              <path d="M10 7.6q2 1.6 4 0" stroke={COLOR.negro} strokeWidth={0.9} fill="none" strokeLinecap="round" />
            </svg>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// "A los 30 días yo te mando un informe": la tarjeta del informe, con el caso real del bodegón.
const Informe: React.FC<{t: number}> = ({t}) => {
  if (t < T.encima) return null;
  const e = resorte(t, T.informe - 0.25, 11, 220);
  const fila = (en: number) => cl(resorte(t, en, 12, 240) * 2);
  const suma = resorte(t, T.numeros - 0.05, 9, 280);
  const ok = resorte(t, T.funciono - 0.35, 9, 300);
  const sale = rampa(t, T.pedi - 0.2, T.pedi + 0.05);
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <AbsoluteFill style={{background: 'rgba(14,14,12,0.55)', opacity: cl(e * 2)}} />
      <div style={{position: 'absolute', left: 90, right: 90, top: 420 - 600 * sale, borderRadius: 40, background: '#FFFFFF', padding: '44px 50px', fontFamily: FUENTE, color: COLOR.negro, boxShadow: '0 30px 80px rgba(0,0,0,0.55)', opacity: cl(e * 2) * (1 - sale), transform: `translateY(${(1 - e) * 300}px) scale(${0.9 + 0.1 * e})`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
          <div style={{width: 96, height: 96, borderRadius: 24, background: COLOR.negro, color: COLOR.dorado, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', lineHeight: 1}}>
            <div style={{fontSize: 44, fontWeight: 900}}>30</div>
            <div style={{fontSize: 18, fontWeight: 800, letterSpacing: '0.1em'}}>DÍAS</div>
          </div>
          <div>
            <div style={{fontSize: 52, fontWeight: 900, lineHeight: 1.05}}>Tu informe</div>
            <div style={{fontSize: 32, fontWeight: 600, color: '#77756D'}}>Caso real · La Casa del Pueblo</div>
          </div>
        </div>
        <div style={{marginTop: 34, display: 'grid', gap: 18, fontSize: 44, fontWeight: 700}}>
          <div style={{display: 'flex', justifyContent: 'space-between', opacity: fila(T.informe + 0.15)}}><span style={{color: '#77756D'}}>Reseñas al instalar</span><span>553</span></div>
          <div style={{display: 'flex', justifyContent: 'space-between', opacity: fila(T.informe + 0.35)}}><span style={{color: '#77756D'}}>A los 30 días</span><span>640</span></div>
        </div>
        {t >= T.numeros - 0.05 ? (
          <div style={{marginTop: 26, textAlign: 'center', fontSize: 120, fontWeight: 900, lineHeight: 1, color: '#1C7A43', transform: `scale(${Math.max(0.94, mezcla(2, 1, suma))})`}}>+87 reseñas</div>
        ) : null}
      </div>
      {t >= T.funciono - 0.35 ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1150 - 600 * sale, display: 'flex', justifyContent: 'center', opacity: 1 - sale}}>
          <div style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 96, color: COLOR.negro, background: COLOR.verde, padding: '18px 44px', borderRadius: 26, border: '6px solid #FFFFFF', transform: `rotate(-5deg) scale(${Math.max(0.94, mezcla(2.4, 1, ok))})`, boxShadow: '0 18px 50px rgba(0,0,0,0.55)'}}>✓ FUNCIONÓ</div>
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
  {en: 0.1, sfx: 'switch', vol: 0.28},
  ...[0, 1, 2, 3, 4].map((k): Sonido => ({en: T.resenas - 0.2 + k * 0.18, sfx: 'chasquido', vol: 0.22})),
  {en: T.mejor, sfx: 'ding', vol: 0.3},
  {en: T.hoy, sfx: 'whoosh', vol: 0.26},
  {en: T.hoy + 0.1, sfx: 'switch', vol: 0.28},
  ...cada(T.hoy + 0.5, T.hoy + 1.9, 0.09, 'mouse-click', 0.13), // el teclado
  {en: T.seguramente, sfx: 'whip', vol: 0.3},
  {en: T.seguramente + 0.1, sfx: 'switch', vol: 0.26},
  {en: T.tantas, sfx: 'tun', vol: 0.36},
  {en: T.culpaY, sfx: 'whip', vol: 0.28},
  {en: T.culpa - 0.35, sfx: 'punch', vol: 0.44},
  ...[0, 1, 2, 3].map((k): Sonido => ({en: T.contentos - 0.25 + k * 0.18, sfx: 'whoosh', vol: 0.16})),
  {en: T.si, sfx: 'transicion', vol: 0.24},
  {en: T.tus, sfx: 'chasquido', vol: 0.4},
  {en: T.tus + 1.0 / VEL_NFC, sfx: 'mouse-click', vol: 0.5},
  {en: RESENA, sfx: 'ding', vol: 0.34},
  {en: T.dejar - 0.1, sfx: 'whoosh', vol: 0.2},
  ...cada(T.dejar - 0.05, T.dejar + 0.9, 0.14, 'tic', 0.15),
  {en: T.vidaY, sfx: 'chasquido', vol: 0.35},
  {en: T.vida, sfx: 'ding', vol: 0.32},
  {en: T.vida + 0.02, sfx: 'whoosh', vol: 0.2},
  {en: T.es, sfx: 'transicion', vol: 0.26},
  {en: T.unico - 0.1, sfx: 'punch', vol: 0.4},
  {en: T.precio - 0.03, sfx: 'cha-ching', vol: 0.42},
  {en: T.pensalo - 0.05, sfx: 'punch', vol: 0.38},
  {en: T.con, sfx: 'obturador', vol: 0.32},
  {en: T.gratis - 0.2, sfx: 'punch', vol: 0.42},
  {en: T.encima, sfx: 'whip', vol: 0.3},
  {en: T.informe - 0.25, sfx: 'whoosh', vol: 0.28},
  {en: T.informe + 0.15, sfx: 'switch', vol: 0.24},
  {en: T.informe + 0.35, sfx: 'switch', vol: 0.24},
  {en: T.numeros - 0.05, sfx: 'cha-ching', vol: 0.4},
  {en: T.funciono - 0.35, sfx: 'punch', vol: 0.42},
  {en: T.funciono - 0.33, sfx: 'ding', vol: 0.3},
  {en: T.pedi, sfx: 'whip', vol: 0.3},
  {en: T.pedi + 0.1, sfx: 'switch', vol: 0.28},
];
const TEXTOS: Texto[] = [{desde: T.pedi, hasta: 999, texto: 'Pedí las que quieras en *coloznfc.com*', estilo: 'cierre', y: 330}];
// Sin subtítulos donde ya hay algo grande: el título del gancho, el precio y lo que sigue (sellos e informe).
const SUBS = PALABRAS.filter((w) => {
  const s = w.startMs / 1000;
  if (s < T.mejor - 0.05 || (s >= T.culpa - 0.4 && s < T.culpa + 0.3) || s >= T.es) return false;
  return true;
});

const video: React.CSSProperties = {width: '100%', height: '100%'};

export const V68: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const precio = resorte(t, T.precio - 0.05, 9, 260);
  const golpes = [T.tantas, T.culpa - 0.35, RESENA, T.vida, T.unico - 0.1, T.precio, T.pensalo - 0.05, T.gratis - 0.2, T.numeros - 0.05, T.funciono - 0.35];
  const sh = golpes.map((g) => temblor(t, g, 14)).reduce((a, b) => ({x: a.x + b.x, y: a.y + b.y}), {x: 0, y: 0});
  const ficha = resorte(t, T.seguramente + 0.1, 12, 220);
  return (
    <AbsoluteFill style={{backgroundColor: COLOR.negro, transform: `translate(${sh.x}px, ${sh.y}px)`}}>
      <Camara tomas={TOMAS}>
        {CLIPS.map(([archivo, desde, hasta, corte, vel = 1], k) => (
          <Sequence key={k} from={cuadro(desde)} durationInFrames={cuadro(Math.min(hasta, DURACION_68)) - cuadro(desde)}>
            <OffthreadVideo src={staticFile(`crudos/${archivo}.mp4`)} startFrom={cuadro(corte)} playbackRate={vel} muted style={video} />
          </Sequence>
        ))}
        {FOTOS.map(([archivo, desde, hasta], k) => (
          <Sequence key={`f${k}`} from={cuadro(desde)} durationInFrames={cuadro(hasta) - cuadro(desde)}>
            <Img src={staticFile(`crudos/${archivo}`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
          </Sequence>
        ))}
      </Camara>
      {t < T.hoy ? <AbsoluteFill style={{background: 'rgba(14,14,12,0.55)'}} /> : null}
      {t < T.hoy ? (
        <TituloGancho
          t={t}
          sale={T.hoy}
          renglones={[
            {texto: 'MÁS RESEÑAS', tam: 110},
            {texto: 'MEJOR TE VA', tam: 120, dorado: true, en: T.mejor - 0.1},
          ]}
        />
      ) : null}
      <Barras t={t} />
      <Busqueda t={t} />
      {t >= T.seguramente && t < T.culpaY ? (
        <FichaLocal
          x={55}
          y={1000 + (1 - ficha) * 80}
          opacidad={cl(ficha * 1.6)}
          sello="TU LOCAL"
          nombre="Tu local"
          rubro="Producto increíble"
          puntaje={4.9}
          resenas={12}
          enfasisResenas={Math.max(0.3, pulso(t, T.tantas, 0.8))}
          colorResenas={COLOR.rojo}
        />
      ) : null}
      {t >= T.culpa - 0.35 && t < T.si ? <Sello t={t} en={T.culpa - 0.35} texto="NO ES TU CULPA" y={360} tam={92} fondo={COLOR.rojo} color="#FFFFFF" giro={-4} /> : null}
      <Salen t={t} />
      <Rafaga t={t} en={RESENA} x={540} y={1050} n={22} semilla={4} />
      {t >= T.dejar - 0.1 && t < T.vidaY ? (
        <AbsoluteFill style={{pointerEvents: 'none'}}>
          {Array.from({length: 18}, (_, k) => {
            const en = T.dejar - 0.1 + (k % 9) * 0.08;
            const p = (t - en) / 1.0;
            if (p < 0 || p > 1) return null;
            return <Estrella key={k} x={((k * 397) % 980) + 20} y={-80 + p * 1400} tam={40 + ((k * 53) % 36)} color={k % 4 === 0 ? '#FFFFFF' : COLOR.dorado} opacidad={1 - p ** 3} />;
          })}
        </AbsoluteFill>
      ) : null}
      <Rafaga t={t} en={T.vida} x={540} y={900} n={30} semilla={9} alcance={600} />
      {t >= T.precio - 0.05 && t < T.con ? (
        <Rotulo y={340} tam={190} color={COLOR.dorado} p={precio}>
          $29.000
        </Rotulo>
      ) : null}
      {t >= T.unico - 0.1 && t < T.con ? <Sello t={t} en={T.unico - 0.1} texto="PAGO ÚNICO" y={620} tam={88} giro={-6} /> : null}
      {t >= T.pensalo - 0.05 && t < T.con ? <Sello t={t} en={T.pensalo - 0.05} texto="PENSALO" y={800} tam={84} fondo="#FFFFFF" giro={4} /> : null}
      {t >= T.gratis - 0.2 && t < T.encima + 0.2 ? <Sello t={t} en={T.gratis - 0.2} texto="ENVÍO GRATIS" y={760} tam={104} fondo={COLOR.verde} giro={-5} /> : null}
      <Informe t={t} />
      <Rafaga t={t} en={T.numeros - 0.05} x={540} y={900} n={26} color={COLOR.verde} semilla={13} />
      {[T.hoy, T.seguramente, T.culpaY, T.si, T.tus, T.es, T.con, T.encima].map((c, k) => (
        <Flash key={k} t={t} en={c} />
      ))}
      <Subtitulos
        palabras={SUBS}
        doradas={['reseñas', 'Google', 'increíble', 'contentos', 'placa', 'nada', 'vida']}
        alturas={[
          {desde: 0, hasta: T.seguramente, y: 1500},
          {desde: T.seguramente, hasta: T.culpaY, y: 1450},
          {desde: T.culpaY, hasta: T.si, y: 1560},
          {desde: T.si, hasta: T.tus, y: 1500},
          {desde: T.tus, hasta: T.es, y: 480}, // arriba: abajo están la placa y el celu
        ]}
      />
      <Textos textos={TEXTOS} />
      {CON_VOZ ? <Audio src={staticFile('crudos/68-voz.wav')} /> : null}
      <Sonidos sonidos={SONIDOS} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};
