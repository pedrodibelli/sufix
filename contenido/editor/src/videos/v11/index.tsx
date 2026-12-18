// #11 · "A quién venderle" (13/10/2026). Para el que revende o quiere emprender: lo que aprendió Pedro saliendo a
// vender local por local. Nada inventado: los cuatro locales son los de su día de ventas (el video #05: la
// papelera y la ferretería le dijeron que no, en la de accesorios no estaba el dueño y el bodegón le compró) y el
// resto es la hoja "A cuáles entrar" de la guía del revendedor. El mapa es el dibujado del #07 (no es un lugar de
// verdad) y los locales van sin nombre. Las dos fotos son de La Casa del Pueblo Bodegón, que dio permiso.
// La ficha y las opiniones del final son de ejemplo y lo dicen.
// Los tiempos salen de las palabras (public/subs/11.json): mientras no llegue la voz, los de `node sintetizar.mjs 11`.
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import subs from '../../../public/subs/11.json';
import {Camara} from '../../coloz/Camara';
import {Destellos} from '../../coloz/Clima';
import {Burbuja, Encabezado, Etiqueta, FPS, FichaLocal, Fondo, Rotulo, TituloGancho, camino, frena, mezcla, pulso, rampa, resorte} from '../../coloz/escena';
import {GuiaTikTok} from '../../coloz/GuiaTikTok';
import {lector} from '../../coloz/guion';
import {COLOR, FUENTE, cargarFuente} from '../../coloz/marca';
import {Sonidos} from '../../coloz/Sonidos';
import {Subtitulos, type Palabra} from '../../coloz/Subtitulos';
import {Textos} from '../../coloz/Textos';
import type {Sonido, Texto, Toma} from '../../coloz/tipos';
import {Buscador} from '../v07/Lista';
import {Mapa, Punto, aPantalla, type Camara as CamaraMapa} from '../v07/Mapa';

cargarFuente();

const PALABRAS = subs as Palabra[];
const {dice, termina, estimado} = lector(PALABRAS, '11');
const CON_VOZ = !estimado; // suena public/crudos/11-voz.wav cuando los tiempos ya son los de la voz (node voz.mjs 11)

const T = {
  papelera: dice('papelera'),
  no1: dice('no'),
  ferreteria: dice('ferretería'),
  no2: dice('no', 2),
  accesorios: dice('accesorios'),
  estaba: dice('estaba'),
  bodegon: dice('bodegón'),
  compro: dice('y') - 0.05, // corte a la foto de la barra
  primero: dice('primero') - 0.1,
  gastronomia: dice('gastronomía'),
  elige: dice('elige'),
  placa: dice('y', 2) - 0.05, // corte a la foto de las mesas
  despues: dice('después') - 0.1,
  buscas: dice('buscás'),
  barberias: dice('barberías'),
  peluquerias: dice('peluquerías'),
  estetica: dice('estética'),
  yAl: dice('y', 3) - 0.1,
  ni: dice('ni'),
  entres: dice('entres'),
  antes: dice('antes', 2) - 0.1,
  minuto: dice('minuto'),
  contesta: dice('contesta'),
  importa: dice('importa'),
  ese: dice('y', 4) - 0.06, // corte a las tomas
  queres: dice('querés') - 0.06,
  fin: termina('escribime'),
};
export const DURACION_11 = Math.round((T.fin + 2.7) * FPS) / FPS;
const cuadro = (s: number) => Math.round(s * FPS);

// El recorrido: cuatro locales en el mapa dibujado, todos a la vista (la cámara no se mueve: así queda el marcador
// de cómo le fue en cada uno). Se ubican por su lugar en la pantalla. [dónde, ícono, rubro, cuándo llega, cuándo cae el resultado, resultado]
type Res = 'no' | 'nada' | 'si';
const CAM: CamaraMapa = {cx: -60, cy: 40, z: 1.7};
const enPantalla = (sx: number, sy: number): [number, number] => [CAM.cx + (sx - 540) / CAM.z, CAM.cy + (sy - 960) / CAM.z];
const LOCALES: {en: [number, number]; icono: string; rubro: string; llega: number; cae: number; res: Res}[] = [
  {en: enPantalla(300, 770), icono: '📄', rubro: 'PAPELERA', llega: T.papelera, cae: T.no1, res: 'no'},
  {en: enPantalla(700, 950), icono: '🔧', rubro: 'FERRETERÍA', llega: T.ferreteria, cae: T.no2, res: 'no'},
  {en: enPantalla(330, 1130), icono: '📱', rubro: 'ACCESORIOS', llega: T.accesorios, cae: T.estaba, res: 'nada'},
  {en: enPantalla(640, 1320), icono: '🍝', rubro: 'BODEGÓN', llega: T.bodegon, cae: T.compro - 0.02, res: 'si'},
];
const SALIDA: [number, number] = enPantalla(-80, 640);

const TOMAS: Toma[] = [
  {desde: T.compro, hasta: T.primero, zoom: [1.3, 1.12], foco: [50, 64], efecto: 'entrada'}, // la foto de la barra
  {desde: T.placa, hasta: T.despues, zoom: [1.05, 1.5], foco: [42, 62], efecto: 'entrada'}, // las mesas: se acerca a la placa
  {desde: T.ese, hasta: T.queres, zoom: [1.2, 1.06], efecto: 'entrada'},
  {desde: T.queres, hasta: DURACION_11 + 0.1, zoom: [1.12, 1], efecto: 'latigazo'},
];

const SONIDOS: Sonido[] = [
  {en: T.papelera, sfx: 'chasquido', vol: 0.4},
  {en: T.no1 + 0.03, sfx: 'tun', vol: 0.5},
  {en: T.ferreteria, sfx: 'chasquido', vol: 0.4},
  {en: T.no2 + 0.03, sfx: 'tun', vol: 0.5},
  {en: T.accesorios, sfx: 'chasquido', vol: 0.4},
  {en: T.estaba, sfx: 'oof', vol: 0.3},
  {en: T.bodegon, sfx: 'chasquido', vol: 0.4},
  {en: T.compro, sfx: 'cha-ching', vol: 0.5}, // me compró
  {en: T.primero, sfx: 'whoosh', vol: 0.4},
  {en: T.gastronomia, sfx: 'ding', vol: 0.3},
  {en: T.elige + 0.05, sfx: 'mouse-click', vol: 0.2},
  {en: T.elige + 0.25, sfx: 'mouse-click', vol: 0.2},
  {en: T.elige + 0.45, sfx: 'mouse-click', vol: 0.2},
  {en: T.placa, sfx: 'zoom', vol: 0.35},
  {en: T.despues, sfx: 'whip', vol: 0.35},
  {en: T.barberias, sfx: 'chasquido', vol: 0.4},
  {en: T.peluquerias, sfx: 'chasquido', vol: 0.4},
  {en: T.estetica, sfx: 'chasquido', vol: 0.4},
  {en: T.yAl, sfx: 'woosh-grave', vol: 0.4},
  {en: T.entres, sfx: 'punch', vol: 0.5},
  {en: T.antes, sfx: 'whoosh', vol: 0.4},
  {en: T.contesta, sfx: 'mouse-click', vol: 0.35},
  {en: T.importa, sfx: 'ding', vol: 0.4},
  {en: T.ese, sfx: 'fahhh', vol: 0.45},
  {en: T.queres, sfx: 'obturador', vol: 0.38},
  {en: T.queres, sfx: 'transicion', vol: 0.32},
];

const TEXTOS: Texto[] = [{desde: T.fin + 0.1, hasta: DURACION_11, texto: '¿Querés revender? *Escribime*', estilo: 'cierre', y: 1380}];

const COLOR_RES: Record<Res, string> = {no: COLOR.rojo, nada: '#9AA0A6', si: COLOR.verde};

// Un local sobre el mapa: una pastilla con su rubro y, cuando cae, el resultado arriba a la derecha.
const Local: React.FC<{cam: CamaraMapa; t: number; l: (typeof LOCALES)[number]}> = ({cam, t, l}) => {
  if (t < l.llega) return null;
  const [x, y] = aPantalla(cam, l.en);
  const p = resorte(t, l.llega, 11, 210);
  const r = resorte(t, l.cae, 9, 240);
  const color = COLOR_RES[l.res];
  return (
    <div style={{position: 'absolute', left: x, top: y}}>
      <div style={{position: 'absolute', left: 0, top: 0, transform: `translate(-50%, -100%) translateY(${(1 - p) * -60}px) scale(${0.3 + 0.7 * p})`, transformOrigin: '50% 100%', opacity: Math.min(1, p * 3)}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '14px 30px 14px 16px', borderRadius: 60, background: t >= l.cae ? '#16181D' : '#FFFFFF', border: `5px solid ${t >= l.cae ? color : '#FFFFFF'}`, boxShadow: '0 12px 30px rgba(0,0,0,0.55)', fontFamily: FUENTE, fontWeight: 800, fontSize: 46, color: t >= l.cae ? '#FFFFFF' : COLOR.negro, whiteSpace: 'nowrap'}}>
          <span style={{fontSize: 64, lineHeight: 1}}>{l.icono}</span>
          {l.rubro}
        </div>
        <div style={{width: 0, height: 0, margin: '0 auto', borderLeft: '16px solid transparent', borderRight: '16px solid transparent', borderTop: `22px solid ${t >= l.cae ? color : '#FFFFFF'}`}} />
        {t >= l.cae ? (
          <div style={{position: 'absolute', right: -44, top: -46, width: 104, height: 104, borderRadius: 52, background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 22px rgba(0,0,0,0.6)', transform: `scale(${0.3 + 0.7 * r}) rotate(${(1 - r) * -40}deg)`}}>
            <svg width={62} height={62} viewBox="0 0 24 24" fill="none" stroke={COLOR.negro} strokeWidth={3.6} strokeLinecap="round" strokeLinejoin="round">
              {l.res === 'si' ? <path d="M5 12.6l4.4 4.4 9.6-9.8" /> : l.res === 'no' ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M6 12h12" />}
            </svg>
          </div>
        ) : null}
      </div>
    </div>
  );
};

// La primera parte: el recorrido por el mapa.
const Recorrido: React.FC<{t: number}> = ({t}) => {
  // El punto azul camina de un local al siguiente y llega justo cuando se nombra.
  const paradas: [number, [number, number]][] = [[0, SALIDA], ...LOCALES.map((l): [number, [number, number]] => [l.llega, l.en])];
  const donde = (eje: 0 | 1) => camino(t, paradas.map(([s, p], k): [number, number] => [k === 0 ? 0 : s - 0.05, p[eje]]));
  const yo: [number, number] = [donde(0), donde(1) + 22];
  const cam = CAM;
  return (
    <AbsoluteFill>
      <Mapa cam={cam} />
      <AbsoluteFill style={{background: 'linear-gradient(to bottom, rgba(8,12,22,0.85) 0%, rgba(8,12,22,0.4) 22%, rgba(8,12,22,0) 36%, rgba(8,12,22,0) 70%, rgba(8,12,22,0.45) 100%)'}} />
      <Punto cam={cam} en={yo} t={t} opacidad={1} />
      {LOCALES.map((l) => (
        <Local key={l.rubro} cam={cam} t={t} l={l} />
      ))}
      <TituloGancho
        t={t}
        sale={T.compro + 0.4}
        renglones={[
          {texto: 'SALÍ A VENDER', tam: 100},
          {texto: 'LOCAL POR LOCAL', tam: 104, dorado: true},
        ]}
      />
    </AbsoluteFill>
  );
};

const Tarjeta: React.FC<{x: number; y: number; icono: string; nombre: string; p: number}> = ({x, y, icono, nombre, p}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 300, textAlign: 'center', opacity: Math.min(1, p * 2.5), transform: `scale(${0.6 + 0.4 * p})`}}>
    <div style={{fontSize: 170, lineHeight: 1}}>{icono}</div>
    <div style={{marginTop: 16, fontFamily: FUENTE, fontWeight: 800, fontSize: 46, color: '#FFFFFF', textShadow: '0 6px 18px rgba(0,0,0,0.7)'}}>{nombre}</div>
  </div>
);

// La segunda parte: a quién sí, a quién no y cómo darse cuenta antes de entrar.
const Consejos: React.FC<{t: number}> = ({t}) => {
  const escribe = (texto: string, desde: number, dura = 0.55) => texto.slice(0, Math.floor(rampa(t, desde, desde + dura, (x) => x) * (texto.length + 0.001)));
  const e1 = rampa(t, T.primero, T.primero + 0.25) * (1 - rampa(t, T.placa - 0.12, T.placa));
  const e2 = rampa(t, T.despues, T.despues + 0.25) * (1 - rampa(t, T.yAl - 0.1, T.yAl + 0.12));
  const e3 = rampa(t, T.yAl, T.yAl + 0.25) * (1 - rampa(t, T.antes - 0.1, T.antes + 0.12));
  const e4 = rampa(t, T.antes, T.antes + 0.25) * (1 - rampa(t, T.ese - 0.18, T.ese - 0.02));
  const tachado = resorte(t, T.entres, 9, 240);
  return (
    <AbsoluteFill>
      <Fondo t={t} tono={t >= T.yAl && t < T.antes ? 'rojo' : t >= T.antes ? 'dorado' : 'azul'} />

      {/* 1 · Gastronomía. */}
      {t >= T.primero && t < T.placa + 0.05 ? (
        <AbsoluteFill style={{opacity: e1}}>
          <Encabezado numero={1} texto="GASTRONOMÍA" p={resorte(t, T.primero, 13, 200)} dorado />
          <Tarjeta x={70} y={520} icono="🍽️" nombre="RESTAURANTES" p={resorte(t, T.gastronomia, 11, 220)} />
          <Tarjeta x={390} y={520} icono="🍺" nombre="BARES" p={resorte(t, T.gastronomia + 0.12, 11, 220)} />
          <Tarjeta x={710} y={520} icono="☕" nombre="CAFETERÍAS" p={resorte(t, T.gastronomia + 0.24, 11, 220)} />
          {t >= T.elige - 0.2 ? <Buscador y={mezcla(1700, 900, resorte(t, T.elige - 0.2, 15, 150))} texto={escribe('dónde comer cerca', T.elige)} cursor={Math.floor(t * 2.4) % 2 === 0} /> : null}
        </AbsoluteFill>
      ) : null}

      {/* 2 · Los que se buscan en Google antes de ir. */}
      {t >= T.despues && t < T.yAl + 0.15 ? (
        <AbsoluteFill style={{opacity: e2}}>
          <Encabezado numero={2} texto="LOS QUE BUSCÁS" p={resorte(t, T.despues, 13, 200)} dorado />
          <Buscador y={mezcla(1700, 520, resorte(t, T.buscas - 0.2, 15, 150))} texto={escribe('barbería cerca de mí', T.buscas)} cursor={Math.floor(t * 2.4) % 2 === 0} />
          {t >= T.barberias ? <Tarjeta x={70} y={760} icono="💈" nombre="BARBERÍAS" p={resorte(t, T.barberias, 11, 220)} /> : null}
          {t >= T.peluquerias ? <Tarjeta x={390} y={760} icono="✂️" nombre="PELUQUERÍAS" p={resorte(t, T.peluquerias, 11, 220)} /> : null}
          {t >= T.estetica ? <Tarjeta x={710} y={760} icono="💅" nombre="ESTÉTICA" p={resorte(t, T.estetica, 11, 220)} /> : null}
        </AbsoluteFill>
      ) : null}

      {/* 3 · El que ni figura en Google Maps. */}
      {t >= T.yAl && t < T.antes + 0.15 ? (
        <AbsoluteFill style={{opacity: e3}}>
          <Buscador y={420} texto={escribe('almacén del barrio', T.yAl + 0.1, 0.5)} cursor={Math.floor(t * 2.4) % 2 === 0} />
          <div style={{position: 'absolute', left: 0, right: 0, top: 620, textAlign: 'center', fontSize: 260, lineHeight: 1, opacity: 0.9, filter: `grayscale(${tachado})`, transform: `scale(${1 - 0.08 * tachado})`}}>🏪</div>
          {t >= T.ni ? (
            <Rotulo y={930} tam={60} color="#C4C7C5" p={resorte(t, T.ni, 12, 220)}>
              SIN RESULTADOS
            </Rotulo>
          ) : null}
          {t >= T.entres ? (
            <>
              <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, tachado * 2)}}>
                <path d="M370 610l340 320M710 610l-340 320" stroke={COLOR.rojo} strokeWidth={34} strokeLinecap="round" style={{transform: `scale(${0.6 + 0.4 * tachado})`, transformOrigin: '540px 770px'}} />
              </svg>
              <Rotulo y={1050} tam={128} color={COLOR.rojo} p={tachado} giro={-3}>
                NI ENTRES
              </Rotulo>
            </>
          ) : null}
        </AbsoluteFill>
      ) : null}

      {/* 4 · Un minuto en su ficha: si contesta las reseñas, le importa. */}
      {t >= T.antes ? (
        <AbsoluteFill style={{opacity: e4}}>
          <Rotulo y={340} tam={84} color={COLOR.dorado} p={resorte(t, T.antes + 0.05, 13, 200)}>
            1 MINUTO EN SU FICHA
          </Rotulo>
          <FichaLocal x={55} y={mezcla(1900, 500, resorte(t, T.antes + 0.1, 15, 150))} nombre="Parrilla Don Tito" rubro="Parrilla" numero={1} puntaje={4.6} resenas={212} />
          {t >= T.minuto ? <Burbuja x={70} y={840} ancho={760} p={resorte(t, T.minuto, 12, 190)} inicial="C" color="#7B5EA7" autor="Caro M." estrellas={5} texto="Riquísimo todo. Volvemos." giro={-1} /> : null}
          {t >= T.contesta ? (
            <div style={{position: 'absolute', left: 190, top: 1010, width: 800, boxSizing: 'border-box', padding: '22px 28px', borderRadius: 30, background: 'rgba(74,222,128,0.14)', border: `4px solid ${COLOR.verde}`, fontFamily: FUENTE, color: '#FFFFFF', opacity: Math.min(1, resorte(t, T.contesta, 12, 200) * 2.5), transform: `translateY(${(1 - resorte(t, T.contesta, 12, 200)) * 50}px) scale(${1 + 0.05 * pulso(t, T.importa, 0.5)})`}}>
              <div style={{fontSize: 28, fontWeight: 700, color: COLOR.verde, letterSpacing: '0.04em'}}>RESPUESTA DEL PROPIETARIO</div>
              <div style={{marginTop: 6, fontSize: 40, fontWeight: 600, lineHeight: 1.15}}>¡Gracias, Caro! Los esperamos.</div>
            </div>
          ) : null}
          {t >= T.importa ? <Etiqueta y={1200} texto="LE IMPORTA" marca="si" p={resorte(t, T.importa, 10, 230)} tam={72} giro={-2} /> : null}
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

const lleno: React.CSSProperties = {width: '100%', height: '100%', objectFit: 'cover'};

export const V11: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const enAnimacion = t < T.compro || (t >= T.primero && t < T.placa) || (t >= T.despues && t < T.ese);
  return (
    <AbsoluteFill style={{backgroundColor: COLOR.negro}}>
      <Camara tomas={TOMAS}>
        <Sequence from={cuadro(T.compro)} durationInFrames={cuadro(T.primero) - cuadro(T.compro)}>
          <Img src={staticFile('crudos/11-barra.jpg')} style={lleno} />
        </Sequence>
        <Sequence from={cuadro(T.placa)} durationInFrames={cuadro(T.despues) - cuadro(T.placa)}>
          <Img src={staticFile('crudos/11-mesas.jpg')} style={lleno} />
        </Sequence>
        <Sequence from={cuadro(T.ese)} durationInFrames={cuadro(T.queres) - cuadro(T.ese)}>
          <OffthreadVideo src={staticFile('crudos/10-mesa.mp4')} startFrom={cuadro(0.4)} muted style={lleno} />
        </Sequence>
        <Sequence from={cuadro(T.queres)} durationInFrames={cuadro(DURACION_11) - cuadro(T.queres)}>
          <OffthreadVideo src={staticFile('crudos/10-pila.mp4')} startFrom={cuadro(0.3)} muted style={lleno} />
        </Sequence>
      </Camara>
      {enAnimacion ? t < T.compro ? <Recorrido t={t} /> : <Consejos t={t} /> : null}
      {t >= T.compro && t < T.primero ? (
        <Etiqueta y={430} texto="ME COMPRÓ" marca="si" p={resorte(t, T.compro + 0.08, 10, 230)} tam={84} giro={-2} />
      ) : null}
      {t >= T.placa + 0.25 && t < T.despues ? (
        <Rotulo y={400} tam={88} color={COLOR.dorado} p={resorte(t, T.placa + 0.25, 11, 220)} giro={-2}>
          UNA PLACA POR MESA
        </Rotulo>
      ) : null}
      <Destellos
        destellos={[
          {en: T.no1 + 0.03, color: 'rojo'},
          {en: T.no2 + 0.03, color: 'rojo'},
          {en: T.compro, color: 'verde'},
          {en: T.entres, color: 'rojo'},
          {en: T.importa, color: 'verde'},
          {en: T.ese, color: 'blanco'},
        ]}
      />
      <Subtitulos
        palabras={PALABRAS}
        doradas={['local', 'no', 'compró', 'venderle', 'gastronomía', 'mesa', 'Google', 'entres', 'minuto', 'importa', 'pena', 'escribime']}
        alturas={[
          {desde: 0, hasta: T.compro, y: 1530},
          {desde: T.compro, hasta: T.primero, y: 1560},
          {desde: T.placa, hasta: T.despues, y: 1560},
          {desde: T.ese, hasta: T.queres, y: 1560},
          {desde: T.queres, hasta: DURACION_11 + 1, y: 1180},
        ]}
      />
      <Textos textos={TEXTOS} />
      {CON_VOZ ? <Audio src={staticFile('crudos/11-voz.wav')} /> : null}
      <Sonidos sonidos={SONIDOS} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};
