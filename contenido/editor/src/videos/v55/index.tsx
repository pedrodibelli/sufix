// #55 · "Dos pizzerías en la misma cuadra" (25/10/2026). Las heladerías (#07, 31.000 vistas), parte 2: la misma
// mecánica (una adivinanza que se contesta en un segundo) con otra pregunta, así el que vio aquella no sabe la
// respuesta. El 5 perfecto vende menos que el 4,6 (Spiegel Research Center, Northwestern University, 2017: la compra
// sube hasta 4,0-4,7 estrellas y baja cerca del 5). Todo lo de Google Maps es inventado y dice "EJEMPLO".
//   1. La cuadra: las dos pizzerías, misma pizza y mismo precio (título "¿5 ESTRELLAS O 4,6?").
//   2. Las dos fichas (5,0 y 4,6, casi las mismas reseñas).
//   3. "¿A cuál vas? Comentá 1 o 2" y el reloj de 3 segundos.
//   4. Spoiler: la de 4,6.
//   5. El gráfico del estudio.
//   6. Las reseñas del 5 perfecto: mamá, la tía y el primo.
//   7. Las de la 4,6: clientes de todo tipo.
//   8. El cliente contento que no la deja: el celu que busca y abandona (fiaca).
//   9. La placa en la mesa del bodegón y la toma real del toque; coloznfc.com.
// Voz: genérica hasta que Pedro grabe la suya (`node voz.mjs 55`).
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import subs from '../../../public/subs/55.json';
import {Estrellas, Etiqueta, FPS, FichaLocal, Fondo, RelojAdivina, TituloGancho, frena, mezcla, pulso, rampa, resorte, suave, ticsReloj} from '../../coloz/escena';
import {GuiaTikTok} from '../../coloz/GuiaTikTok';
import {lector} from '../../coloz/guion';
import {COLOR, FUENTE, cargarFuente} from '../../coloz/marca';
import {Sonidos} from '../../coloz/Sonidos';
import {Subtitulos, type Palabra} from '../../coloz/Subtitulos';
import type {Sonido} from '../../coloz/tipos';

cargarFuente();

const PALABRAS = subs as Palabra[];
const {dice, termina} = lector(PALABRAS, '55');

const T = {
  misma: dice('misma', 2), // "Misma pizza"
  pizza: dice('pizza'),
  precio: dice('precio'),
  una: dice('una', 1),
  cinco1: dice('5', 1),
  otra: dice('otra'),
  cuatro6: dice('4,6', 1),
  a: dice('¿a'),
  comenta: dice('comentá'),
  uno: dice('1'),
  dos: dice('2'),
  spoiler: dice('spoiler'),
  vende: dice('vende'),
  cuatro6b: dice('4,6', 2),
  hay: dice('hay'),
  estudio: dice('estudio'),
  midio: dice('midió'),
  cuatro7: dice('4,7'),
  pasado: dice('pasado'),
  desconfia: dice('desconfía'),
  un5: dice('un', 2) - 0.06, // "Un 5 perfecto…"
  perfecto: dice('perfecto'),
  dejaron: dice('dejaron'),
  amigos: dice('amigos'),
  lo: dice('lo', 3) - 0.06, // "Lo que da confianza…"
  todos: dice('todos'),
  quieren: dice('quieren'),
  pero: dice('pero') - 0.06,
  nunca: dice('nunca'),
  mala: dice('mala'),
  fiaca: dice('fiaca'),
  porEso: dice('por') - 0.08, // "Por eso hice esto"
  apoya: dice('apoya') - 0.1,
  esta: dice('está'),
  web: dice('coloznfc.com'),
  fin: termina('coloznfc.com'),
};
const CHICHARRA = T.spoiler - 0.35;
const DURA_TOMA = 4.66;
export const DURACION_55 = Math.round(Math.max(T.fin + 1.3, T.apoya + DURA_TOMA) * FPS) / FPS;

const LETRA: React.CSSProperties = {fontFamily: FUENTE, fontWeight: 800, letterSpacing: '-0.01em', whiteSpace: 'nowrap'};
const contorno = (px: number): React.CSSProperties => ({WebkitTextStroke: `${px}px ${COLOR.negro}`, paintOrder: 'stroke fill', textShadow: '0 10px 26px rgba(0,0,0,0.6)'});
const ORO = COLOR.dorado;

// ---------------------------------------------------------------------------------------------------------------
// 1. La cuadra: dos frentes de pizzería, uno al lado del otro.
const Frente: React.FC<{x: number; nombre: string; toldo: string; numero: number; t: number; entra: number}> = ({x, nombre, toldo, numero, t, entra}) => {
  const luz = 0.75 + 0.25 * Math.sin(t * 3 + numero);
  return (
    <div style={{position: 'absolute', left: x, top: 900, transform: `translate(-50%, 0) translateY(${(1 - entra) * 500}px)`}}>
      <svg width={380} height={520} viewBox="0 0 380 520" style={{overflow: 'visible', filter: 'drop-shadow(0 30px 40px rgba(0,0,0,0.55))'}}>
        <defs>
          <pattern id={`toldo${numero}`} width={56} height={10} patternUnits="userSpaceOnUse">
            <rect width={28} height={10} fill={toldo} />
            <rect x={28} width={28} height={10} fill="#F5F1E8" />
          </pattern>
          <radialGradient id={`vidriera${numero}`} cx="0.5" cy="0.6">
            <stop offset="0" stopColor="#FFD58A" stopOpacity={luz} />
            <stop offset="1" stopColor="#B86B1E" stopOpacity={0.6} />
          </radialGradient>
        </defs>
        <rect x={0} y={40} width={380} height={480} fill="#3A2C25" stroke="#2A1F1A" strokeWidth={4} />
        <rect x={20} y={0} width={340} height={78} rx={10} fill="#141414" stroke={ORO} strokeWidth={4} />
        <text x={190} y={52} textAnchor="middle" fill="#F5F1E8" style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 40, letterSpacing: '0.04em'}}>{nombre}</text>
        <path d="M -12 96 H 392 L 372 186 H 8 Z" fill={`url(#toldo${numero})`} />
        <path d="M 8 186 Q 30 210 52 186 Q 74 210 96 186 Q 118 210 140 186 Q 162 210 184 186 Q 206 210 228 186 Q 250 210 272 186 Q 294 210 316 186 Q 338 210 360 186 Q 366 196 372 186" fill={toldo} />
        <rect x={30} y={230} width={200} height={190} rx={6} fill={`url(#vidriera${numero})`} stroke="#1A1411" strokeWidth={6} />
        <rect x={258} y={230} width={92} height={290} rx={4} fill="#1F1713" stroke="#120D0B" strokeWidth={5} />
        <circle cx={334} cy={380} r={6} fill={ORO} />
        <rect x={0} y={500} width={380} height={20} fill="#2A1F1A" />
      </svg>
    </div>
  );
};

const Pizza: React.FC<{x: number; y: number; tam: number; giro: number}> = ({x, y, tam, giro}) => (
  <svg width={tam} height={tam} viewBox="-50 -50 100 100" style={{position: 'absolute', left: x - tam / 2, top: y - tam / 2, transform: `rotate(${giro}deg)`, filter: 'drop-shadow(0 14px 22px rgba(0,0,0,0.55))'}}>
    <circle r={48} fill="#D9A15A" />
    <circle r={41} fill="#C0392B" />
    <circle r={39} fill="#F6D776" />
    {[[-18, -14], [16, -20], [-6, 12], [22, 10], [-24, 18], [4, -30], [28, -4], [-30, -4]].map(([cx, cy], k) => (
      <circle key={k} cx={cx} cy={cy} r={7} fill="#B83227" />
    ))}
    {[[-10, -24], [10, 24], [-28, 6], [30, 20], [0, 0]].map(([cx, cy], k) => (
      <ellipse key={`o${k}`} cx={cx} cy={cy} rx={3} ry={2} fill="#2E7D32" />
    ))}
    {[0, 1, 2, 3].map((k) => (
      <line key={`c${k}`} x1={0} y1={0} x2={48 * Math.cos((k * Math.PI) / 4)} y2={48 * Math.sin((k * Math.PI) / 4)} stroke="#B8843F" strokeWidth={1.2} opacity={0.6} transform={`rotate(${k * 45})`} />
    ))}
  </svg>
);

const Cuadra: React.FC<{t: number}> = ({t}) => {
  const sale = rampa(t, T.una - 0.15, T.una + 0.25, suave);
  if (sale >= 1) return null;
  const empuje = 1 + 0.05 * rampa(t, 0, T.una, (x) => x);
  const e1 = 1;
  const e2 = 1;
  const pz = resorte(t, T.misma - 0.05, 11, 200);
  const igual = resorte(t, T.pizza + 0.1, 11, 220);
  const pr = resorte(t, T.precio - 0.1, 11, 200);
  return (
    <AbsoluteFill style={{transform: `scale(${empuje * (1 - 0.3 * sale)}) translateY(${-300 * sale}px)`, opacity: 1 - sale, transformOrigin: '490px 1000px'}}>
      {/* la vereda y la calle */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1415, height: 70, background: '#3C3F45'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1485, height: 240, background: '#24262B'}} />
      {Array.from({length: 7}, (_, k) => (
        <div key={k} style={{position: 'absolute', left: k * 170 - ((t * 60) % 170), top: 1595, width: 90, height: 14, borderRadius: 7, background: '#E9D27A', opacity: 0.8}} />
      ))}
      <Frente x={290} nombre="BELLA" toldo="#C0392B" numero={1} t={t} entra={e1} />
      <Frente x={690} nombre="DON TANO" toldo="#2E7D32" numero={2} t={t} entra={e2} />
      {pz > 0 ? (
        <>
          <Pizza x={290} y={765} tam={200 * pz} giro={t * 25} />
          <Pizza x={690} y={765} tam={200 * pz} giro={t * 25} />
        </>
      ) : null}
      {igual > 0 ? <div style={{position: 'absolute', left: 490, top: 765, transform: `translate(-50%, -50%) scale(${igual})`, ...LETRA, ...contorno(14), fontSize: 150, color: ORO}}>=</div> : null}
      {pr > 0
        ? [290, 690].map((x, k) => (
            <div key={k} style={{position: 'absolute', left: x - 48, top: 1135, transform: `translate(-50%, 0) rotate(${(k ? 4 : -4) + Math.sin(t * 4 + k) * 3}deg) scale(${pr})`, transformOrigin: '50% 0', background: '#F5F1E8', color: COLOR.negro, borderRadius: 14, padding: '8px 22px', ...LETRA, fontSize: 50, boxShadow: '0 12px 26px rgba(0,0,0,0.5)'}}>
              $12.000
            </div>
          ))
        : null}
    </AbsoluteFill>
  );
};

// 2 a 4, 6 y 7: las dos fichas.
const F1 = {nombre: 'Pizzería Bella', puntaje: 5.0, resenas: 38};
const F2 = {nombre: 'Pizzería Don Tano', puntaje: 4.6, resenas: 41};
const Fichas: React.FC<{t: number}> = ({t}) => {
  const entra = rampa(t, T.una - 0.1, T.una + 0.35, frena);
  const sale = rampa(t, T.hay - 0.1, T.hay + 0.25, suave);
  if (entra <= 0 || sale >= 1) return null;
  const y1 = 470 + (1 - entra) * -700 - 400 * sale;
  const y2 = 850 + (1 - entra) * 900 + 900 * sale;
  const pierde = rampa(t, T.vende - 0.1, T.vende + 0.2);
  const gana = rampa(t, T.cuatro6b - 0.15, T.cuatro6b + 0.1);
  const e1 = Math.max(rampa(t, T.cinco1 - 0.05, T.cinco1 + 0.15) * (1 - rampa(t, T.otra - 0.2, T.otra)), 0);
  const e2 = rampa(t, T.cuatro6 - 0.05, T.cuatro6 + 0.15) * (1 - rampa(t, T.a - 0.2, T.a));
  const n1 = pulso(t, T.uno, 0.4);
  const n2 = pulso(t, T.dos, 0.4);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${1 + 0.04 * n1})`, transformOrigin: '490px 600px', opacity: 1 - 0.55 * pierde, filter: pierde > 0 ? `grayscale(${pierde})` : undefined}}>
        <FichaLocal x={70} y={y1} ancho={840} nombre={F1.nombre} rubro="Pizzería · $$" numero={1} puntaje={F1.puntaje} resenas={F1.resenas} enfasisPuntaje={e1} colorPuntaje={COLOR.dorado} />
      </div>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${1 + 0.04 * n2 + 0.03 * gana})`, transformOrigin: '490px 980px'}}>
        {gana > 0 ? <div style={{position: 'absolute', left: 60, top: y2 - 12, width: 860, height: 270, borderRadius: 52, boxShadow: `0 0 ${60 * gana}px ${COLOR.verde}`, border: `5px solid ${COLOR.verde}`, opacity: gana}} /> : null}
        <FichaLocal x={70} y={y2} ancho={840} nombre={F2.nombre} rubro="Pizzería · $$" numero={2} puntaje={F2.puntaje} resenas={F2.resenas} enfasisPuntaje={e2} colorPuntaje={COLOR.dorado} />
      </div>
      {pierde > 0 ? <Etiqueta x={560} y={y1 + 200} texto="VENDE MENOS" marca="no" p={resorte(t, T.vende - 0.08, 12, 230)} tam={46} opacidad={1 - sale} /> : null}
      {gana > 0 ? <Etiqueta x={560} y={y2 + 210} texto="VENDE MÁS" marca="si" p={resorte(t, T.cuatro6b - 0.1, 12, 230)} tam={46} opacidad={1 - sale} /> : null}
    </AbsoluteFill>
  );
};

// 5. El gráfico del estudio: la compra según las estrellas.
const curva = (x: number) => 0.15 + 0.85 * Math.exp(-(((x - 4.45) / 0.6) ** 2));
const G = {x0: 140, x1: 860, y0: 1220, y1: 560};
const gx = (e: number) => G.x0 + ((e - 3) / 2) * (G.x1 - G.x0);
const gy = (p: number) => G.y0 - p * (G.y0 - G.y1);
const camino = (desde: number, hasta: number) => {
  const pts: string[] = [];
  for (let k = 0; k <= 60; k++) {
    const e = desde + ((hasta - desde) * k) / 60;
    pts.push(`${k ? 'L' : 'M'} ${gx(e).toFixed(1)} ${gy(curva(e)).toFixed(1)}`);
  }
  return pts.join(' ');
};
const Grafico: React.FC<{t: number}> = ({t}) => {
  const entra = rampa(t, T.hay - 0.05, T.hay + 0.35, frena);
  const sale = rampa(t, T.un5 - 0.1, T.un5 + 0.2);
  if (entra <= 0 || sale >= 1) return null;
  const dibuja = rampa(t, T.estudio, T.cuatro7 + 0.1, suave);
  const hasta = 3 + 2 * dibuja;
  const marca = resorte(t, T.cuatro7 - 0.08, 11, 220);
  const rojo = rampa(t, T.desconfia - 0.2, T.desconfia + 0.15);
  const punto = Math.min(hasta, 5);
  const titulo = resorte(t, T.hay, 12, 200);
  return (
    <AbsoluteFill style={{opacity: entra * (1 - sale), transform: `translateY(${(1 - entra) * 120}px)`}}>
      <div style={{position: 'absolute', left: 490, top: 400, transform: `translate(-50%, 0) scale(${0.8 + 0.2 * titulo})`, ...LETRA, ...contorno(10), fontSize: 50, color: '#FFFFFF', textAlign: 'center', lineHeight: 1.1}}>
        Cuánto compra la gente
        <br />
        <span style={{color: ORO}}>según las estrellas</span>
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={G.x0 - 40} y={G.y1 - 60} width={G.x1 - G.x0 + 80} height={G.y0 - G.y1 + 160} rx={30} fill="rgba(14,14,12,0.7)" stroke="rgba(255,255,255,0.12)" strokeWidth={3} />
        {[3, 3.5, 4, 4.5, 5].map((e) => (
          <g key={e}>
            <line x1={gx(e)} y1={G.y1 - 20} x2={gx(e)} y2={G.y0} stroke="rgba(255,255,255,0.1)" strokeWidth={2} />
            <text x={gx(e)} y={G.y0 + 60} textAnchor="middle" fill="#CFCBC0" style={{fontFamily: FUENTE, fontWeight: 700, fontSize: 40}}>{e.toFixed(1).replace('.', ',')}</text>
          </g>
        ))}
        <line x1={G.x0} y1={G.y0} x2={G.x1} y2={G.y0} stroke="#FFFFFF" strokeWidth={4} />
        {/* la zona buena, de 4,0 a 4,7 */}
        <rect x={gx(4)} y={G.y1 - 20} width={gx(4.7) - gx(4)} height={G.y0 - G.y1 + 20} fill={COLOR.verde} opacity={0.14 * marca} />
        <path d={camino(3, Math.min(hasta, 4.7))} fill="none" stroke={ORO} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" style={{filter: `drop-shadow(0 0 14px ${ORO})`}} />
        {hasta > 4.7 ? <path d={camino(4.7, hasta)} fill="none" stroke={rojo > 0 ? COLOR.rojo : ORO} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" style={{filter: `drop-shadow(0 0 14px ${rojo > 0 ? COLOR.rojo : ORO})`}} /> : null}
        <circle cx={gx(punto)} cy={gy(curva(punto))} r={18} fill="#FFFFFF" stroke={ORO} strokeWidth={6} />
        {marca > 0 ? (
          <g opacity={Math.min(1, marca * 2)}>
            <line x1={gx(4.7)} y1={gy(curva(4.7)) - 30} x2={gx(4.7)} y2={G.y0} stroke={COLOR.verde} strokeWidth={5} strokeDasharray="16 12" />
          </g>
        ) : null}
        {rojo > 0 ? (
          <g opacity={rojo}>
            <path d={`M ${gx(4.86)} ${gy(curva(4.86)) - 120} L ${gx(4.86)} ${gy(curva(4.86)) - 40}`} stroke={COLOR.rojo} strokeWidth={9} strokeLinecap="round" />
            <path d={`M ${gx(4.86) - 22} ${gy(curva(4.86)) - 64} L ${gx(4.86)} ${gy(curva(4.86)) - 38} L ${gx(4.86) + 22} ${gy(curva(4.86)) - 64}`} fill="none" stroke={COLOR.rojo} strokeWidth={9} strokeLinecap="round" />
          </g>
        ) : null}
        <text x={540} y={G.y0 + 135} textAnchor="middle" fill="#8E8C84" style={{fontFamily: FUENTE, fontWeight: 600, fontSize: 28}}>Spiegel Research Center · Northwestern University (2017)</text>
      </svg>
      {marca > 0 ? (
        <div style={{position: 'absolute', left: gx(4.7), top: gy(curva(4.7)) - 120, transform: `translate(-50%, 0) scale(${marca})`, ...LETRA, ...contorno(12), fontSize: 76, color: COLOR.verde}}>4,7 ★</div>
      ) : null}
    </AbsoluteFill>
  );
};

// 6 y 7: una reseña de Google Maps (inventada).
type Resena = {nombre: string; estrellas: number; texto: string; color: string};
const TarjetaResena: React.FC<{r: Resena; x: number; y: number; ancho: number; p?: number; giro?: number}> = ({r, x, y, ancho, p = 1, giro = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: ancho, padding: '22px 28px', borderRadius: 30, background: '#1B1B1B', boxShadow: '0 20px 44px rgba(0,0,0,0.55), 0 0 0 2px rgba(255,255,255,0.06)', fontFamily: FUENTE, transform: `translateY(${(1 - p) * 80}px) scale(${0.8 + 0.2 * p}) rotate(${giro}deg)`, opacity: Math.min(1, p * 2)}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
      <div style={{width: 64, height: 64, borderRadius: 32, background: r.color, color: '#fff', fontWeight: 800, fontSize: 34, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{r.nombre[0]}</div>
      <div>
        <div style={{color: '#EDEDED', fontWeight: 700, fontSize: 38}}>{r.nombre}</div>
        <div style={{marginTop: 4}}>
          <Estrellas valor={r.estrellas} tam={30} paso={34} />
        </div>
      </div>
    </div>
    <div style={{color: '#CFCFCF', fontSize: 36, marginTop: 14, lineHeight: 1.25}}>{r.texto}</div>
  </div>
);

const FAMILIA: Resena[] = [
  {nombre: 'Mamá', estrellas: 5, texto: 'El mejor hijo y la mejor pizza ❤️', color: '#C2185B'},
  {nombre: 'Tía Marta', estrellas: 5, texto: '¡Orgullosa de mi sobrino! 👏👏', color: '#7B1FA2'},
  {nombre: 'Primo Nico', estrellas: 5, texto: 'Atención de 10, me invitaron 😂', color: '#1565C0'},
];
const Amigos: React.FC<{t: number}> = ({t}) => {
  const entra = rampa(t, T.un5 - 0.05, T.un5 + 0.3, frena);
  const sale = rampa(t, T.lo - 0.1, T.lo + 0.2, suave);
  if (entra <= 0 || sale >= 1) return null;
  const tiempos = [T.perfecto - 0.1, T.dejaron - 0.15, T.amigos - 0.1];
  return (
    <AbsoluteFill style={{transform: `translateX(${-1100 * sale}px)`, opacity: 1 - sale * 0.5}}>
      <FichaLocal x={70} y={420 - (1 - entra) * 500} ancho={840} nombre={F1.nombre} rubro="Pizzería · $$" numero={1} puntaje={F1.puntaje} resenas={F1.resenas} enfasisPuntaje={pulso(t, T.un5 + 0.1, 0.8)} colorPuntaje={COLOR.dorado} />
      {FAMILIA.map((r, k) => (
        <TarjetaResena key={k} r={r} x={95} y={740 + k * 225} ancho={790} p={resorte(t, tiempos[k], 12, 200)} giro={k === 1 ? 1.5 : -1} />
      ))}
      {/* corazoncitos que suben */}
      {Array.from({length: 9}, (_, k) => {
        const nace = T.perfecto + k * 0.22;
        const d = rampa(t, nace, nace + 1.4, (x) => x);
        if (d <= 0 || d >= 1) return null;
        return (
          <div key={k} style={{position: 'absolute', left: 160 + ((k * 137) % 640), top: 1400 - d * 800, fontSize: 56 + (k % 3) * 14, opacity: 1 - d, transform: `rotate(${(k % 2 ? 1 : -1) * 15 * d}deg)`}}>❤️</div>
        );
      })}
    </AbsoluteFill>
  );
};

const CLIENTES: Resena[] = [
  {nombre: 'Lucas G.', estrellas: 5, texto: 'La fugazzeta, 10 de 10', color: '#00897B'},
  {nombre: 'Carla M.', estrellas: 4, texto: 'Tardaron un poco, pero riquísima', color: '#F4511E'},
  {nombre: 'Diego R.', estrellas: 5, texto: 'Masa finita como me gusta', color: '#3949AB'},
  {nombre: 'Sofi P.', estrellas: 5, texto: 'Volvemos seguro', color: '#8E24AA'},
  {nombre: 'Martín A.', estrellas: 3, texto: 'Rica, aunque un poco cara', color: '#6D4C41'},
  {nombre: 'Vale T.', estrellas: 5, texto: 'La mejor muzza del barrio', color: '#D81B60'},
  {nombre: 'Nacho F.', estrellas: 4, texto: 'Buena atención', color: '#43A047'},
  {nombre: 'Juli S.', estrellas: 5, texto: 'Pedimos todos los viernes', color: '#1E88E5'},
  {nombre: 'Romi B.', estrellas: 5, texto: 'Riquísima y llegó caliente', color: '#FB8C00'},
  {nombre: 'Fede L.', estrellas: 4, texto: 'Muy buena relación precio calidad', color: '#5E35B1'},
];
const Clientes: React.FC<{t: number}> = ({t}) => {
  const entra = rampa(t, T.lo - 0.05, T.lo + 0.3, frena);
  const sale = rampa(t, T.pero - 0.1, T.pero + 0.2, suave);
  if (entra <= 0 || sale >= 1) return null;
  // la columna de reseñas que sube, cada vez más rápido desde "todos"
  const base = (t - T.lo) * 260 + Math.max(0, t - T.todos) * 520;
  const alto = 200;
  return (
    <AbsoluteFill style={{transform: `translateX(${1100 * (1 - entra)}px) translateY(${-200 * sale}px)`, opacity: 1 - sale}}>
      <div style={{position: 'absolute', left: 0, top: 720, width: 1080, height: 720, overflow: 'hidden', maskImage: 'linear-gradient(transparent, #000 14%, #000 86%, transparent)', WebkitMaskImage: 'linear-gradient(transparent, #000 14%, #000 86%, transparent)'}}>
        {Array.from({length: CLIENTES.length}, (_, k) => {
          const y = 760 + k * alto - base;
          const yy = ((y % (CLIENTES.length * alto)) + CLIENTES.length * alto) % (CLIENTES.length * alto) - 200;
          return <TarjetaResena key={k} r={CLIENTES[k % CLIENTES.length]} x={95} y={yy} ancho={790} />;
        })}
      </div>
      <FichaLocal x={70} y={420} ancho={840} nombre={F2.nombre} rubro="Pizzería · $$" numero={2} puntaje={F2.puntaje} resenas={F2.resenas} enfasisPuntaje={pulso(t, T.lo + 0.15, 0.8)} colorPuntaje={COLOR.verde} />
    </AbsoluteFill>
  );
};

// 8. El cliente contento que no la deja: el celu busca la pizzería y abandona.
const TEXTO_BUSCA = 'pizzería don ta';
const Fiaca: React.FC<{t: number}> = ({t}) => {
  const entra = rampa(t, T.pero - 0.05, T.pero + 0.35, frena);
  const sale = rampa(t, T.porEso - 0.1, T.porEso + 0.15);
  if (entra <= 0 || sale >= 1) return null;
  const escribe = Math.floor(rampa(t, T.pero + 0.3, T.mala - 0.1, (x) => x) * TEXTO_BUSCA.length);
  const guarda = rampa(t, T.fiaca - 0.1, T.fiaca + 0.45, suave);
  const cursor = Math.floor(t * 2.5) % 2 === 0;
  const zz = resorte(t, T.fiaca + 0.05, 11, 200);
  return (
    <AbsoluteFill style={{opacity: 1 - sale}}>
      <div style={{position: 'absolute', left: 490, top: 1070 + (1 - entra) * 900 + guarda * 900, transform: `translate(-50%, -50%) rotate(${guarda * 14}deg)`}}>
        <div style={{width: 560, height: 1080, borderRadius: 80, background: '#101114', border: '8px solid #3A3F4A', boxShadow: '0 40px 80px rgba(0,0,0,0.7)', overflow: 'hidden', position: 'relative'}}>
          {/* el mapa de fondo */}
          <div style={{position: 'absolute', inset: 0, background: '#1C2633', backgroundImage: 'linear-gradient(rgba(255,255,255,0.06) 3px, transparent 3px), linear-gradient(90deg, rgba(255,255,255,0.06) 3px, transparent 3px)', backgroundSize: '90px 90px'}} />
          <div style={{position: 'absolute', left: -40, top: 520, width: 700, height: 40, background: '#3A4A5E', transform: 'rotate(-18deg)'}} />
          <div style={{position: 'absolute', left: 200, top: -40, width: 40, height: 1200, background: '#3A4A5E', transform: 'rotate(8deg)'}} />
          {/* la barra de búsqueda */}
          <div style={{position: 'absolute', left: 30, top: 70, right: 30, height: 96, borderRadius: 48, background: '#2A2D33', display: 'flex', alignItems: 'center', padding: '0 30px', gap: 18, fontFamily: FUENTE, fontSize: 40, color: '#EDEDED'}}>
            <svg width={40} height={40} viewBox="0 0 24 24"><circle cx={10} cy={10} r={7} fill="none" stroke="#BDBDBD" strokeWidth={2.6} /><line x1={15} y1={15} x2={21} y2={21} stroke="#BDBDBD" strokeWidth={2.6} strokeLinecap="round" /></svg>
            <span>{TEXTO_BUSCA.slice(0, escribe) || <span style={{color: '#8A8A8A'}}>Buscar aquí</span>}</span>
            <span style={{width: 4, height: 46, background: cursor ? '#8AB4F8' : 'transparent', marginLeft: -12}} />
          </div>
          {/* el teclado */}
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 380, background: '#25272C', display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 10, padding: 18}}>
            {Array.from({length: 30}, (_, k) => (
              <div key={k} style={{borderRadius: 10, background: k === (escribe * 7) % 30 && escribe < TEXTO_BUSCA.length ? '#6B7280' : '#3B3E45'}} />
            ))}
          </div>
        </div>
      </div>
      {zz > 0 ? (
        <div style={{position: 'absolute', left: 490, top: 720, transform: `translate(-50%, -50%) scale(${zz})`, display: 'flex', alignItems: 'center', gap: 20}}>
          <div style={{fontSize: 150}}>😴</div>
          <div style={{background: '#F5F1E8', color: COLOR.negro, borderRadius: 40, padding: '20px 34px', ...LETRA, fontSize: 52, boxShadow: '0 16px 30px rgba(0,0,0,0.5)'}}>después la dejo…</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// 9. La placa en la mesa del bodegón, la toma real del toque y la web.
const Final: React.FC<{t: number}> = ({t}) => {
  if (t < T.porEso - 0.1) return null;
  const foto = rampa(t, T.porEso - 0.1, T.porEso + 0.2, frena);
  const enToma = t >= T.apoya;
  const entraToma = rampa(t, T.apoya, T.apoya + 0.3, frena);
  const web = resorte(t, T.web - 0.15, 11, 220);
  return (
    <AbsoluteFill>
      {!enToma ? (
        <AbsoluteFill style={{transform: `translateX(${900 * (1 - foto)}px)`}}>
          <Img src={staticFile('crudos/11-mesa-cerca.jpg')} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, objectFit: 'cover', transform: `scale(${1.05 + 0.06 * rampa(t, T.porEso, T.apoya, (x) => x)})`}} />
        </AbsoluteFill>
      ) : (
        <AbsoluteFill style={{transform: `scale(${1.1 - 0.1 * entraToma})`, filter: entraToma < 1 ? `blur(${(1 - entraToma) * 10}px)` : undefined}}>
          <Sequence from={Math.round(T.apoya * FPS)} layout="none">
            <OffthreadVideo src={staticFile('crudos/47-nfc.mp4')} muted style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, objectFit: 'cover'}} />
          </Sequence>
        </AbsoluteFill>
      )}
      {web > 0 ? (
        <div style={{position: 'absolute', left: 490, top: 420, transform: `translate(-50%, -50%) scale(${0.6 + 0.4 * web})`, opacity: Math.min(1, web * 2), background: COLOR.negro, border: `5px solid ${ORO}`, borderRadius: 60, padding: '22px 46px', ...LETRA, fontSize: 82, color: ORO, boxShadow: '0 20px 50px rgba(0,0,0,0.6)'}}>
          coloznfc.com
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------------------------------------------
const teclas = (): Sonido[] => {
  const s: Sonido[] = [];
  const desde = T.pero + 0.3;
  const hasta = T.mala - 0.1;
  for (let k = 0; k < TEXTO_BUSCA.length; k += 2) s.push({en: desde + ((hasta - desde) * k) / TEXTO_BUSCA.length, sfx: 'mouse-click', vol: 0.22});
  return s;
};
const SONIDOS: Sonido[] = [
  {en: 0.02, sfx: 'whoosh', vol: 0.3}, // entran los frentes
  {en: 0.25, sfx: 'tun', vol: 0.3},
  {en: T.misma - 0.06, sfx: 'chasquido', vol: 0.34}, // las pizzas
  {en: T.pizza + 0.08, sfx: 'ding', vol: 0.26}, // =
  {en: T.precio - 0.06, sfx: 'cha-ching', vol: 0.3},
  {en: T.una - 0.1, sfx: 'whoosh', vol: 0.28}, // las fichas
  {en: T.cinco1 - 0.04, sfx: 'punch', vol: 0.34},
  {en: T.cuatro6 - 0.04, sfx: 'punch', vol: 0.34},
  {en: T.uno - 0.04, sfx: 'mouse-click', vol: 0.45},
  {en: T.dos - 0.04, sfx: 'mouse-click', vol: 0.45},
  ...ticsReloj(CHICHARRA - 3).map((en): Sonido => ({en, sfx: 'tic', vol: 0.3})),
  {en: CHICHARRA, sfx: 'chicharra', vol: 0.32},
  {en: T.vende - 0.06, sfx: 'record-scratch', vol: 0.26}, // la 5,0 vende menos
  {en: T.cuatro6b - 0.06, sfx: 'cha-ching', vol: 0.32}, // la 4,6 vende más
  {en: T.hay - 0.08, sfx: 'whoosh', vol: 0.28}, // el gráfico
  {en: T.estudio, sfx: 'zoom', vol: 0.22},
  {en: T.cuatro7 - 0.06, sfx: 'punch', vol: 0.38},
  {en: T.desconfia - 0.15, sfx: 'record-scratch', vol: 0.24},
  {en: T.un5 - 0.05, sfx: 'whoosh', vol: 0.26},
  {en: T.perfecto - 0.08, sfx: 'mouse-click', vol: 0.4},
  {en: T.dejaron - 0.12, sfx: 'mouse-click', vol: 0.4},
  {en: T.amigos - 0.08, sfx: 'bruh', vol: 0.3},
  {en: T.lo - 0.05, sfx: 'whip', vol: 0.3}, // los clientes
  {en: T.todos - 0.05, sfx: 'woosh-grave', vol: 0.24},
  {en: T.pero - 0.05, sfx: 'whoosh', vol: 0.26}, // el celu
  ...teclas(),
  {en: T.fiaca - 0.1, sfx: 'oof', vol: 0.3},
  {en: T.porEso - 0.08, sfx: 'whip', vol: 0.3}, // la placa en la mesa
  {en: T.apoya, sfx: 'chasquido', vol: 0.32},
  {en: T.web - 0.12, sfx: 'punch', vol: 0.4},
];

// Sin subtítulo: la web (está en el cartel).
const SUBS = PALABRAS.filter((w) => w.startMs / 1000 < T.esta - 0.05);

const temblor = (t: number) => {
  const golpes: [number, number][] = [
    [CHICHARRA, 16],
    [T.cuatro7, 10],
    [T.web, 10],
  ];
  let x = 0;
  for (const [en, f] of golpes) {
    const d = t - en;
    if (d >= 0 && d < 0.35) x += Math.sin(d * 90) * f * (1 - d / 0.35);
  }
  return x;
};

export const V55: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const sacude = temblor(t);
  return (
    <AbsoluteFill style={{backgroundColor: COLOR.negro}}>
      <AbsoluteFill style={{transform: `translate(${sacude}px, ${sacude * 0.5}px)`}}>
        {t < T.porEso + 0.3 ? <Fondo t={t} tono={t >= T.hay && t < T.un5 ? 'dorado' : 'azul'} /> : null}
        <Cuadra t={t} />
        <Fichas t={t} />
        <Grafico t={t} />
        <Amigos t={t} />
        <Clientes t={t} />
        <Fiaca t={t} />
        <Final t={t} />
        {t >= CHICHARRA - 3.2 && t < CHICHARRA + 0.4 ? <RelojAdivina t={t} chicharra={CHICHARRA} y={1180} /> : null}
        {t < T.una + 0.3 ? (
          <TituloGancho
            t={t}
            renglones={[
              {texto: '¿5 ESTRELLAS', tam: 118},
              {texto: 'O 4,6?', tam: 170, dorado: true},
            ]}
            sale={T.una}
            late={T.misma}
          />
        ) : null}
      </AbsoluteFill>
      <Subtitulos
        palabras={SUBS}
        doradas={['pizzerías', 'pizza', 'precio', 'perfectas', '4,6', '1', '2', 'vende', 'estudio', '4,7', 'desconfía', 'amigos', 'confianza', 'todos', 'nunca', 'fiaca', 'esto', 'reseña']}
        alturas={[
          {desde: 0, hasta: T.una, y: 1630},
          {desde: T.una, hasta: T.hay, y: 1460},
          {desde: T.hay, hasta: T.un5, y: 1500},
          {desde: T.un5, hasta: T.pero, y: 1560},
          {desde: T.pero, hasta: T.porEso, y: 410},
          {desde: T.porEso, hasta: 999, y: 330},
        ]}
      />
      <Audio src={staticFile('crudos/55-voz.wav')} />
      <Sonidos sonidos={SONIDOS} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};
