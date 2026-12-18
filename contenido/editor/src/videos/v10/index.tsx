// #10 · "Tres caminos" (13/10/2026). Para el que quiere revender: traerlas de afuera, fabricarlas o comprárselas a
// Pedro. Es la fórmula "lo mío contra lo del resto" del video de los chips, hecha lista. Los dos primeros caminos
// son animación; el tercero, tomas de Pedro, más el panel dibujado con datos de ejemplo. Desde el 16/10/2026 (Pedro:
// "deberíamos reemplazar los clips por los nuevos") son las de la tanda con QR del 15/10: su pila que termina en la
// placa con QR (IMG_4219), las cuatro placas impresas (IMG_4227), el escritorio lleno de placas (IMG_4252) y el
// paquete envuelto (IMG_4215, a 0,78 porque dura menos que el final). La plata de una venta sigue igual.
// No dice el precio mayorista ni cuánto se gana (va "escribime"), ni nombra a nadie.
// Pedro cambió el texto al ponerle la voz (13/10/2026): la casa láser, los $100.000 de la impresión fallada, los QR
// dinámicos, el software para mostrarle al negocio sus resultados (el mensaje dibujado, con datos de ejemplo), "eso
// no lo tiene nadie" (su mesa llena de piezas) y que es gratis con la compra mayorista (el sello).
// En la toma de la mesa se ve atrás el monitor con el navegador: la parte de arriba va oscurecida.
// En la toma de las cuatro placas se alcanzan a ver los QR, igual que en el #42: escanear una pieza sin activar no
// hace nada (no cuenta usos y activarla pide la sesión del revendedor o la clave). La IMG_4266 (la placa pegada en American Cotton) no va: al lado se ve el QR del
// wifi del local.
// Los tiempos salen de las palabras (public/subs/10.json): mientras no llegue la voz, los de `node sintetizar.mjs 10`.
import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import subs from '../../../public/subs/10.json';
import {Camara} from '../../coloz/Camara';
import {Destellos} from '../../coloz/Clima';
import {Encabezado, Etiqueta, FPS, Fondo, PanelCelu, Rotulo, TituloGancho, frena, mezcla, pulso, rampa, resorte} from '../../coloz/escena';
import {GuiaTikTok} from '../../coloz/GuiaTikTok';
import {lector} from '../../coloz/guion';
import {COLOR, FUENTE, cargarFuente} from '../../coloz/marca';
import {Sonidos} from '../../coloz/Sonidos';
import {Subtitulos, type Palabra} from '../../coloz/Subtitulos';
import {Textos} from '../../coloz/Textos';
import type {Sonido, Texto, Toma} from '../../coloz/tipos';

cargarFuente();

const PALABRAS = subs as Palabra[];
const {dice, termina, estimado} = lector(PALABRAS, '10');
const CON_VOZ = !estimado; // suena public/crudos/10-voz.wav cuando los tiempos ya son los de la voz (node voz.mjs 10)

const T = {
  tres: dice('tres'), // aparecen los tres caminos
  uno: dice('uno') - 0.12,
  afuera: dice('afuera'),
  mes: dice('mes'),
  vacias: dice('vacías'),
  programas: dice('programás'),
  dos: dice('dos') - 0.12,
  diseno: dice('diseño'),
  casa: dice('casa'),
  chips: dice('chips'),
  error: dice('error'),
  aMi: dice('mí') - 0.2,
  fallada: dice('fallada'),
  semana: dice('semana'),
  cien: dice('100.000'),
  pesos: termina('pesos'),
  camino3: dice('tres', 2) - 0.12, // corte a la pila
  vienen: dice('vienen') - 0.05, // corte a la placa en la mano
  chip: dice('chip'),
  qr: dice('QR') - 0.08, // corte a los diseños con QR
  panel: dice('un', 2) - 0.1, // el panel dibujado
  cuantas: dice('cuántas'),
  mostrar: dice('para', 2) - 0.08, // del panel al mensaje para el negocio
  mostrarle: dice('mostrarle'),
  resultados: dice('resultados'),
  eso: dice('eso') - 0.08, // corte a la mesa llena de piezas
  nadie: dice('nadie'),
  confianza: dice('confianza'),
  valor: dice('valor'),
  esGratis: dice('completamente') - 0.2, // vuelve el panel, para el sello
  gratis: dice('gratis'),
  compra: dice('compra'),
  solo: dice('vos', 3) - 0.06, // corte a la plata
  queres: dice('querés', 2) - 0.06, // corte al pedido envuelto
  fin: termina('escribime'),
};
export const DURACION_10 = Math.round((T.fin + 2.7) * FPS) / FPS;
const cuadro = (s: number) => Math.round(s * FPS);

// Las tomas del tercer camino: [archivo, desde, hasta, desde dónde se toma el archivo, velocidad].
const PILA = 1.6; // la pila corre de una sola toma: en "vienen con el chip grabado" ya se ve la placa con QR arriba
const CLIPS: [string, number, number, number, number?][] = [
  ['43n-pila', T.camino3, T.vienen, PILA],
  ['43n-pila', T.vienen, T.qr, PILA + T.vienen - T.camino3],
  ['42n-cuatro', T.qr, T.panel, 0.6],
  ['10n-escritorio', T.eso, T.esGratis + 0.25, 0],
  ['10-plata', T.solo, T.queres, 0.2],
  ['10n-paquete', T.queres, DURACION_10, 0, 0.78],
];
const TOMAS: Toma[] = [
  {desde: T.camino3, hasta: T.vienen, zoom: [1.18, 1.08], foco: [40, 66], efecto: 'entrada'},
  {desde: T.vienen, hasta: T.qr, zoom: [1.1, 1.22], foco: [62, 66], efecto: 'latigazo'},
  {desde: T.qr, hasta: T.panel, zoom: [1.02, 1.08], foco: [50, 62], efecto: 'entrada'},
  {desde: T.eso, hasta: T.esGratis + 0.25, zoom: [1.12, 1.03], foco: [50, 66], efecto: 'entrada'},
  {desde: T.solo, hasta: T.queres, zoom: [1.25, 1.1], foco: [45, 70], efecto: 'entrada'},
  {desde: T.queres, hasta: DURACION_10 + 0.1, zoom: [1.12, 1], foco: [50, 70], efecto: 'latigazo', lado: 'izq'},
];

const DIAS = Array.from({length: 7}, (_, k) => T.fallada + 0.1 + ((T.semana + 0.12 - T.fallada) * k) / 6); // una cruz por día

const SONIDOS: Sonido[] = [
  {en: T.tres, sfx: 'chasquido', vol: 0.4},
  {en: T.tres + 0.14, sfx: 'chasquido', vol: 0.4},
  {en: T.tres + 0.28, sfx: 'chasquido', vol: 0.4},
  {en: T.uno, sfx: 'whip', vol: 0.35},
  {en: T.afuera, sfx: 'woosh-grave', vol: 0.3}, // sale la caja
  {en: T.mes, sfx: 'tun', vol: 0.45},
  {en: T.vacias, sfx: 'tun', vol: 0.45},
  {en: T.programas, sfx: 'tun', vol: 0.45},
  {en: T.dos, sfx: 'whoosh', vol: 0.4},
  {en: T.diseno, sfx: 'mouse-click', vol: 0.3},
  {en: T.casa, sfx: 'mouse-click', vol: 0.3},
  {en: T.chips, sfx: 'mouse-click', vol: 0.3},
  {en: T.error, sfx: 'punch', vol: 0.45},
  ...DIAS.map((en): Sonido => ({en, sfx: 'tic', vol: 0.4})),
  {en: T.cien, sfx: 'punch', vol: 0.45}, // y más de $100.000
  {en: T.pesos, sfx: 'spongebob-fail', vol: 0.3},
  {en: T.camino3, sfx: 'fahhh', vol: 0.5}, // el tercer camino
  {en: T.vienen, sfx: 'whip', vol: 0.35},
  {en: T.chip, sfx: 'ding', vol: 0.3},
  {en: T.qr, sfx: 'chasquido', vol: 0.4},
  {en: T.panel, sfx: 'zoom', vol: 0.35},
  {en: T.cuantas, sfx: 'mouse-click', vol: 0.3},
  {en: T.mostrar, sfx: 'whip', vol: 0.3},
  {en: T.mostrarle, sfx: 'mouse-click', vol: 0.4}, // sale el mensaje
  {en: T.resultados + 0.1, sfx: 'ding', vol: 0.35}, // contesta el negocio
  {en: T.eso, sfx: 'whoosh', vol: 0.4},
  {en: T.nadie, sfx: 'vine-boom', vol: 0.45},
  {en: T.confianza, sfx: 'chasquido', vol: 0.35},
  {en: T.valor, sfx: 'chasquido', vol: 0.35},
  {en: T.esGratis, sfx: 'zoom', vol: 0.35},
  {en: T.gratis, sfx: 'tun', vol: 0.55}, // cae el sello
  {en: T.compra, sfx: 'ding', vol: 0.3},
  {en: T.solo, sfx: 'cha-ching', vol: 0.45}, // salís a vender
  {en: T.queres, sfx: 'obturador', vol: 0.38},
  {en: T.queres, sfx: 'transicion', vol: 0.32},
];

const TEXTOS: Texto[] = [{desde: T.fin + 0.1, hasta: DURACION_10, texto: '¿Querés revender? *Escribime*', estilo: 'cierre', y: 420}];

// Los tres caminos, como se ven en la lista del arranque.
const CAMINOS: [string, string][] = [
  ['✈️', 'TRAERLAS DE AFUERA'],
  ['🏭', 'FABRICARLAS'],
  ['⭐', 'COMPRARLAS LISTAS'],
];

const Animacion: React.FC<{t: number}> = ({t}) => {
  const lista = 1 - rampa(t, T.uno - 0.05, T.uno + 0.2);
  // Camino 1: una caja que viaja durante "tardan como un mes", con los días corriendo.
  const viaje = rampa(t, T.afuera, T.mes + 0.25, (x) => x);
  const dia = Math.max(1, Math.round(30 * viaje));
  const cajaX = mezcla(150, 850, viaje);
  const cajaY = 760 - Math.sin(viaje * Math.PI) * 150;
  const c1 = rampa(t, T.uno, T.uno + 0.25) * (1 - rampa(t, T.dos - 0.1, T.dos + 0.12));
  const c2 = rampa(t, T.dos, T.dos + 0.25);
  const negro = rampa(t, T.camino3 - 0.22, T.camino3 - 0.03) * 0.9;

  return (
    <AbsoluteFill>
      <Fondo t={t} tono={t > T.dos ? 'rojo' : 'azul'} />

      {/* La lista de los tres, a la vista desde que dice "tres caminos". */}
      {t < T.uno + 0.25 ? (
        <AbsoluteFill style={{opacity: lista}}>
          {CAMINOS.map(([icono, nombre], k) => {
            const p = 1 + 0.06 * pulso(t, T.tres + k * 0.14, 0.4);
            return (
              <div key={nombre} style={{position: 'absolute', left: 70, top: 640 + k * 200, width: 940, height: 168, borderRadius: 40, background: 'rgba(20,22,28,0.92)', border: `3px solid ${k === 2 ? COLOR.dorado : 'rgba(255,255,255,0.14)'}`, boxShadow: '0 20px 50px rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', gap: 28, padding: '0 34px', boxSizing: 'border-box', transform: `scale(${p})`}}>
                <div style={{width: 92, height: 92, borderRadius: 46, background: COLOR.dorado, color: COLOR.negro, fontFamily: FUENTE, fontWeight: 800, fontSize: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{k + 1}</div>
                <div style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 58, letterSpacing: '-0.01em', color: '#FFFFFF', whiteSpace: 'nowrap', flex: 1}}>{nombre}</div>
                <div style={{fontSize: 70, lineHeight: 1}}>{icono}</div>
              </div>
            );
          })}
        </AbsoluteFill>
      ) : null}

      {/* 1 · Traerlas de afuera. */}
      {t >= T.uno && t < T.dos + 0.15 ? (
        <AbsoluteFill style={{opacity: c1}}>
          <Encabezado numero={1} texto="TRAERLAS DE AFUERA" p={resorte(t, T.uno, 13, 200)} tam={74} />
          <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
            <path d="M190 800 Q540 480 890 800" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth={6} strokeDasharray="6 22" strokeLinecap="round" />
          </svg>
          <div style={{position: 'absolute', left: 96, top: 742, fontSize: 130, lineHeight: 1}}>🌏</div>
          <div style={{position: 'absolute', left: 856, top: 742, fontSize: 130, lineHeight: 1}}>🏠</div>
          {t >= T.afuera - 0.05 ? (
            <>
              <div style={{position: 'absolute', left: cajaX - 60, top: cajaY - 70, fontSize: 120, lineHeight: 1, transform: `rotate(${Math.sin(viaje * 20) * 6}deg)`}}>📦</div>
              <Rotulo x={540} y={560} tam={84} color={viaje > 0.97 ? COLOR.rojo : '#FFFFFF'} p={resorte(t, T.afuera, 12, 220)}>
                DÍA <span style={{display: 'inline-block', minWidth: 110, textAlign: 'left', color: viaje > 0.97 ? COLOR.rojo : COLOR.dorado}}>{dia}</span>
              </Rotulo>
            </>
          ) : null}
          {t >= T.mes ? <Etiqueta y={970} tam={62} texto="UN MES DE ESPERA" marca="no" p={resorte(t, T.mes, 11, 220)} giro={-1.5} /> : null}
          {t >= T.vacias ? <Etiqueta y={1100} tam={62} texto="LLEGAN VACÍAS" marca="no" p={resorte(t, T.vacias, 11, 220)} giro={1} /> : null}
          {t >= T.programas ? <Etiqueta y={1230} tam={62} texto="LAS PROGRAMÁS VOS" marca="no" p={resorte(t, T.programas, 11, 220)} giro={-1} /> : null}
        </AbsoluteFill>
      ) : null}

      {/* 2 · Fabricarlas. */}
      {t >= T.dos ? (
        <AbsoluteFill style={{opacity: c2}}>
          <Encabezado numero={2} texto="FABRICARLAS" p={resorte(t, T.dos, 13, 200)} tam={84} />
          {(
            [
              ['🎨', 'DISEÑO', T.diseno],
              ['✂️', 'CASA LÁSER', T.casa],
              ['📶', 'CHIPS', T.chips],
            ] as [string, string, number][]
          ).map(([icono, nombre, en], k) => {
            // Los tres pasos se ven apagados desde que nombra el camino y se prenden cuando dice cada uno.
            const p = resorte(t, en, 11, 220);
            const dicho = t >= en;
            const apagado = 0.3 * rampa(t, T.dos + 0.3 + k * 0.08, T.dos + 0.6 + k * 0.08);
            return t >= T.dos + 0.3 ? (
              <div key={nombre} style={{position: 'absolute', left: 70 + k * 320, top: 540, width: 300, textAlign: 'center', opacity: dicho ? Math.min(1, 0.3 + p * 2.5) : apagado, filter: dicho ? undefined : 'grayscale(1)', transform: `scale(${dicho ? 0.84 + 0.16 * p : 0.84})`}}>
                <div style={{fontSize: 150, lineHeight: 1}}>{icono}</div>
                <div style={{marginTop: 14, fontFamily: FUENTE, fontWeight: 800, fontSize: 46, color: '#FFFFFF', whiteSpace: 'nowrap', textShadow: '0 6px 18px rgba(0,0,0,0.7)'}}>{nombre}</div>
              </div>
            ) : null;
          })}
          {t >= T.error ? <Etiqueta y={836} texto="CADA ERROR LO PAGÁS VOS" marca="no" p={resorte(t, T.error, 11, 220)} tam={50} giro={-1.5} /> : null}
          {/* Una semana: siete días que se van tachando. */}
          {t >= T.fallada ? (
            <>
              {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, k) => {
                const p = resorte(t, T.fallada + k * 0.03, 13, 220);
                const cruz = resorte(t, DIAS[k], 10, 260);
                return (
                  <div key={k} style={{position: 'absolute', left: 79 + k * 134, top: 1004, width: 118, height: 132, borderRadius: 24, background: cruz > 0.05 ? 'rgba(240,86,74,0.2)' : 'rgba(20,22,28,0.92)', border: `3px solid ${cruz > 0.05 ? COLOR.rojo : 'rgba(255,255,255,0.2)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FUENTE, fontWeight: 800, fontSize: 60, color: '#FFFFFF', opacity: Math.min(1, p * 2.5), transform: `scale(${0.7 + 0.3 * p})`}}>
                    {d}
                    {cruz > 0.02 ? (
                      <svg width={118} height={132} viewBox="0 0 118 132" style={{position: 'absolute', left: 0, top: 0, transform: `scale(${0.4 + 0.6 * cruz})`}}>
                        <path d="M24 30l70 72M94 30l-70 72" stroke={COLOR.rojo} strokeWidth={13} strokeLinecap="round" />
                      </svg>
                    ) : null}
                  </div>
                );
              })}
              {t >= T.semana ? (
                <Rotulo y={1176} tam={72} color={COLOR.rojo} p={resorte(t, T.semana + 0.1, 11, 220)} giro={-2}>
                  UNA SEMANA PERDIDA
                </Rotulo>
              ) : null}
              {t >= T.cien - 0.05 ? (
                <Rotulo y={1268} tam={82} p={resorte(t, T.cien - 0.05, 10, 240)} giro={1.5}>
                  Y MÁS DE <span style={{color: COLOR.rojo}}>$100.000</span>
                </Rotulo>
              ) : null}
            </>
          ) : null}
        </AbsoluteFill>
      ) : null}

      {t < T.uno + 0.25 ? (
        <TituloGancho
          t={t}
          sale={T.uno}
          late={T.tres}
          renglones={[
            {texto: '3 FORMAS DE VENDER', tam: 92},
            {texto: 'TARJETAS NFC', tam: 138, dorado: true},
          ]}
        />
      ) : null}
      <AbsoluteFill style={{background: COLOR.negro, opacity: negro}} />
    </AbsoluteFill>
  );
};

// Un globo de chat (el mensaje que el revendedor le manda al negocio). `mio`: lo que escribe él, a la derecha.
const Globo: React.FC<{y: number; mio?: boolean; p: number; children: React.ReactNode}> = ({y, mio = false, p, children}) => (
  <div style={{position: 'absolute', left: mio ? undefined : 60, right: mio ? 70 : undefined, top: y, maxWidth: 800, padding: '28px 36px', borderRadius: mio ? '36px 36px 8px 36px' : '36px 36px 36px 8px', background: mio ? '#005C4B' : '#202C33', boxShadow: '0 10px 26px rgba(0,0,0,0.45)', fontFamily: FUENTE, fontWeight: 550, fontSize: 58, lineHeight: 1.2, color: '#E9EDEF', opacity: Math.min(1, p * 2.5), transform: `translateY(${(1 - p) * 40}px) scale(${0.85 + 0.15 * p})`, transformOrigin: mio ? '100% 100%' : '0 100%'}}>
    {children}
  </div>
);

// El tercer camino, sobre las tomas: el encabezado dorado y las ventajas que se van sumando.
const Camino3: React.FC<{t: number}> = ({t}) => {
  // Lo dibujado (el panel, el mensaje y el sello) va sobre fondo oscuro; en el medio se abre para la toma de la mesa.
  const dibujo = rampa(t, T.panel, T.panel + 0.3) * (1 - rampa(t, T.eso - 0.12, T.eso)) + rampa(t, T.esGratis, T.esGratis + 0.22) * (1 - rampa(t, T.solo - 0.15, T.solo));
  const enPanel = rampa(t, T.panel, T.panel + 0.3);
  const seVan = 1 - rampa(t, T.solo - 0.12, T.solo + 0.05);
  const chat = rampa(t, T.mostrar, T.mostrar + 0.22);
  const enMesa = t >= T.eso && t < T.esGratis + 0.25;
  const sello = resorte(t, T.gratis, 9, 260);
  return (
    <AbsoluteFill>
      {/* La mesa: se oscurece arriba (atrás se ve el monitor) y lleva lo que dice. */}
      {enMesa ? (
        <AbsoluteFill>
          <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(8,9,12,0.97) 0px, rgba(8,9,12,0.95) 330px, rgba(8,9,12,0.8) 560px, rgba(8,9,12,0) 800px)'}} />
          {t >= T.nadie - 0.25 ? (
            <Rotulo y={590} tam={104} color={COLOR.dorado} p={resorte(t, T.nadie - 0.25, 10, 240)} giro={-2}>
              NO LO TIENE NADIE
            </Rotulo>
          ) : null}
          {t >= T.confianza ? <Etiqueta x={64} y={1300} texto="MÁS CONFIANZA" marca="si" p={resorte(t, T.confianza, 11, 220)} /> : null}
          {t >= T.valor ? <Etiqueta x={64} y={1416} texto="MÁS VALOR" marca="si" p={resorte(t, T.valor, 11, 220)} /> : null}
        </AbsoluteFill>
      ) : null}

      {t >= T.panel && t < T.solo + 0.05 && dibujo > 0 ? (
        <AbsoluteFill style={{opacity: dibujo}}>
          <Fondo t={t} tono="dorado" />
          {/* El panel dibujado: primero solo; al final, con el sello de gratis. */}
          {t < T.mostrar + 0.25 || t >= T.esGratis ? (
            <div style={{position: 'absolute', inset: 0, opacity: t < T.eso ? 1 - chat : 1}}>
              <PanelCelu x={270} y={590} ancho={540} p={t < T.eso ? rampa(t, T.panel + 0.15, T.cuantas + 0.5, frena) : 1} resaltada={t >= T.cuantas && t < T.eso ? 0 : -1} />
            </div>
          ) : null}
          {/* El mensaje al negocio, con el número del panel. */}
          {t >= T.mostrar && t < T.eso ? (
            <AbsoluteFill style={{opacity: chat}}>
              <div style={{position: 'absolute', left: 0, right: 0, top: 572, display: 'flex', justifyContent: 'center'}}>
                <div style={{padding: '12px 30px', borderRadius: 22, background: '#182229', border: '2px solid #2A3942', fontFamily: FUENTE, fontWeight: 750, fontSize: 38, letterSpacing: '0.06em', color: '#D1D7DB'}}>
                  CAFÉ LA ESQUINA · <span style={{color: COLOR.dorado}}>EJEMPLO</span>
                </div>
              </div>
              {t >= T.mostrarle ? (
                <Globo y={672} mio p={resorte(t, T.mostrarle, 11, 220)}>
                  Hola! Este mes tu cartel
                  <br />
                  se usó <b style={{color: '#FFFFFF', fontWeight: 800}}>41 veces</b> 📈
                </Globo>
              ) : null}
              {t >= T.resultados + 0.1 ? (
                <Globo y={920} p={resorte(t, T.resultados + 0.1, 11, 220)}>
                  ¡Qué bueno! Gracias
                  <br />
                  por avisar 🙌
                </Globo>
              ) : null}
            </AbsoluteFill>
          ) : null}
          {t >= T.gratis ? (
            <div style={{position: 'absolute', left: 0, right: 0, top: 930, display: 'flex', justifyContent: 'center', opacity: Math.min(1, sello * 3)}}>
              <div style={{padding: '14px 52px 20px', border: `12px solid ${COLOR.verde}`, borderRadius: 34, background: 'rgba(8,9,12,0.9)', boxShadow: '0 30px 70px rgba(0,0,0,0.65)', fontFamily: FUENTE, fontWeight: 800, fontSize: 176, lineHeight: 1, letterSpacing: '0.02em', color: COLOR.verde, transform: `rotate(-9deg) scale(${2.1 - 1.1 * Math.min(1, sello)})`}}>GRATIS</div>
            </div>
          ) : null}
          {t >= T.compra ? <Etiqueta y={1250} tam={50} texto="CON TU COMPRA MAYORISTA" marca="nada" p={resorte(t, T.compra, 11, 220)} giro={-1} /> : null}
        </AbsoluteFill>
      ) : null}

      {t < T.solo + 0.05 ? (
        <AbsoluteFill style={{opacity: seVan}}>
          <Encabezado numero={3} texto="COMPRARLAS LISTAS" p={resorte(t, T.camino3 + 0.05, 13, 200)} dorado tam={74} />
          {t >= T.chip && t < T.panel + 0.3 ? <Etiqueta x={64} y={1300} texto="CHIP GRABADO" marca="si" p={resorte(t, T.chip, 11, 220)} opacidad={1 - enPanel} /> : null}
          {t >= T.qr && t < T.panel + 0.3 ? <Etiqueta x={64} y={1416} texto="QR DINÁMICO" marca="si" p={resorte(t, T.qr + 0.08, 11, 220)} opacidad={1 - enPanel} /> : null}
          {t >= T.panel ? (
            <>
              <Etiqueta x={84} y={466} tam={33} texto="CHIP GRABADO" marca="si" p={resorte(t, T.panel + 0.05, 12, 220)} />
              <Etiqueta x={420} y={466} tam={33} texto="QR DINÁMICO" marca="si" p={resorte(t, T.panel + 0.12, 12, 220)} />
              <Etiqueta x={736} y={466} tam={33} texto="SOFTWARE" marca="si" p={resorte(t, T.panel + 0.25, 12, 220)} />
            </>
          ) : null}
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

const video: React.CSSProperties = {width: '100%', height: '100%'};

export const V10: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{backgroundColor: COLOR.negro}}>
      <Camara tomas={TOMAS}>
        {CLIPS.map(([archivo, desde, hasta, corte, velocidad], k) => (
          <Sequence key={k} from={cuadro(desde)} durationInFrames={cuadro(hasta) - cuadro(desde)}>
            <OffthreadVideo src={staticFile(`crudos/${archivo}.mp4`)} startFrom={cuadro(corte)} playbackRate={velocidad ?? 1} muted style={video} />
          </Sequence>
        ))}
      </Camara>
      {t < T.camino3 ? <Animacion t={t} /> : <Camino3 t={t} />}
      <Destellos
        destellos={[
          {en: T.error, color: 'rojo'},
          {en: T.cien, color: 'rojo'},
          {en: T.camino3, color: 'blanco'},
          {en: T.gratis, color: 'verde'},
          {en: T.solo, color: 'verde'},
        ]}
      />
      <Subtitulos
        palabras={PALABRAS}
        doradas={['caminos', 'mes', 'vacías', 'error', 'semana', '100.000', 'listas', 'QR', 'veces', 'resultados', 'nadie', 'gratis', 'vender', 'escribime']}
        alturas={[
          {desde: T.aMi, hasta: T.camino3, y: 1510},
          {desde: T.camino3, hasta: T.vienen, y: 1500},
          {desde: T.vienen, hasta: T.qr, y: 1610},
          {desde: T.qr, hasta: T.panel, y: 1610},
          {desde: T.panel, hasta: T.mostrar, y: 1610},
          {desde: T.mostrar, hasta: T.eso, y: 1400},
          {desde: T.eso, hasta: T.esGratis, y: 1610},
          {desde: T.esGratis, hasta: T.solo, y: 1610},
          {desde: T.solo, hasta: T.queres, y: 520},
          {desde: T.queres, hasta: DURACION_10 + 1, y: 760},
        ]}
      />
      <Textos textos={TEXTOS} />
      {CON_VOZ ? <Audio src={staticFile('crudos/10-voz.wav')} /> : null}
      <Sonidos sonidos={SONIDOS} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};
