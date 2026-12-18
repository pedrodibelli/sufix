// "Dos restaurantes, misma cuadra" (4/11/2026). Copia del video de @impulsepages que mandó Pedro (en
// ../material/referencias/), con la solución cambiada: en lugar de la página web, la tarjeta NFC de reseñas. El guion
// es el de Pedro tal cual (guion.json) y la voz, Martín Álvarez en Eleven v4 con "NFC" acelerado:
//   RAPIDO="nfc=1.5" PAUSA=0.38 MODELO=eleven_v4 node crudo-narrado.mjs dosresto martin
// Igual que la referencia: maqueta 3D de día con la cámara que nunca corta, la ciudad que se pone gris cuando el foco
// es un solo local, textos negros arriba palabra por palabra, el celular con Google encima, y el cierre con el logo y
// "Comentá NFC" en la píldora dorada. Todos los tiempos salen de las palabras de la voz.
// Render: npx remotion render src/index-reels.ts dosresto "../material/Dos restaurantes.mp4" --gl=angle
import React from 'react';
import {AbsoluteFill, Audio, Easing, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import datosReel from '../../../public/dosresto/martin/datos.json';
import datosVenta from '../../../public/dosresto/venta/datos.json';
import datosReventa from '../../../public/dosresto/reventa/datos.json';
import datosGuia from '../../../public/dosresto/guia/datos.json';
import datosGuiaColo from '../../../public/dosresto/guia-colo/colo/datos.json';
import {cargarFuente} from '../../coloz/marca';
import {crearCamara, type Clave, type Pose, type V3} from './camara';
import {Escena3D, type EstadoEscena} from './escena';
import {CORDON, R1, R2, RESTO} from './mundo';
import {MOSTRADOR, posSale} from './restos';
import {Chip, Comenta, Confeti, EnLaCiudad, Estrellas, Etiqueta, Globo, IconoPlato, LineaCuadra, Logo, Niebla, PastillaOro, Titulares, tramo, type Grupo} from './capas';
import {FichaOtro, PantallaGoogle, PantallaResena, Telefono} from './pantallas';

cargarFuente();

// ---------- La voz y los momentos ----------
const INICIO = 4;
const f = (s: number) => Math.round(INICIO + s * 30);
type Nota = {desde: number; hasta: number; palabras: [string, number][]; dichas: [string, number, number][]};
type Datos = {total: number; notas: Nota[]};
// cada versión: el reel ("Comentá NFC") y las tres de anuncios (6/11/2026, Pedro): el mismo cuerpo y otro final, con
// la voz empalmada (empalmar.mjs). La de la guía dice "celular" y "tarjeta" (afuera no se dice placa) y el precio va
// como "$$", el de Google Maps (un "$ 15.000" no es igual en cada país)
// perfil: la del feed de Instagram (12/11/2026, Pedro: "únicamente informativo, sin el intento de venta"). Termina en
// "¿Cuál de los dos querés ser?" y el logo solo: la voz se corta antes del pedido y no salen la píldora ni los papelitos
type Version = {datos: Datos; voz: string; precio: string; placa: string; claves: Record<number, string[]>; perfil?: boolean};
const armar = (v: Version) => {
const N = v.datos.notas;
const UL = N.length - 1; // la última nota: el pedido (la píldora dorada y lo de abajo)
const dice = (n: number, palabra: string, k = 0) => {
  const w = N[n].dichas.filter(([p]) => p === palabra)[k];
  if (!w) throw new Error(`La nota ${n} no dice "${palabra}"`);
  return f(w[1]);
};
const T = {
  cuadra: dice(0, 'cuadra'), comida: dice(1, 'comida'), precios: dice(1, 'precios'), solo: dice(2, 'solo'), uno: dice(2, 'uno'), lleno: dice(2, 'lleno'),
  porque: dice(3, 'por'), tiene: dice(4, 'tiene'), nfc: dice(4, 'nfc'), resenas: dice(4, 'resenas'), google: dice(4, 'google'),
  busca: dice(5, 'cuando'), buscaPal: dice(5, 'busca'), enGoogle: dice(5, 'google'), encuentra: dice(6, 'encuentra'), aparece: dice(6, 'aparece'), arriba: dice(6, 'arriba'),
  masRes: dice(7, 'resenas'), mejor: dice(7, 'mejor'),
  junta: dice(8, 'como'), paga: dice(9, 'paga'), piden: dice(9, 'piden'),
  deja: dice(10, 'y'), apoyaSolo: dice(11, 'solo'), abre: dice(12, 'abre'), dejar: dice(12, 'dejar'), resena: dice(12, 'resena'), cinco: dice(13, 'cinco'),
  cero: dice(14, 'cero'), infinitos: dice(15, 'infinitos'), negocio: dice(15, 'negocio'),
  otro: dice(16, 'y'), clientes: dice(17, 'clientes'), contentos: dice(17, 'contentos'), nadie: dice(18, 'nadie'),
  coloz: dice(19, 'coloz'), nfcLogo: dice(19, 'nfc'), cual: f(N[20].dichas[0][1]), comenta: f(N[UL].dichas[0][1]), paso: dice(UL, 'y'),
};
const FIN_VOZ = f(v.datos.total);
const duracion = (v.perfil ? T.comenta + 78 : FIN_VOZ + 72) / 30;
// el pedido del final: la píldora hasta la "y", y lo de abajo desde ahí
const FIN = N[UL].palabras.map(([p]) => p);
const PILDORA = FIN.slice(0, FIN.indexOf('y')).join(' ');
const BAJADA = FIN.slice(FIN.indexOf('y')).join(' ');

// ---------- Dónde están las cosas ----------
const sobre = (r: {x: number; z: number}, alto = 8.4): V3 => [r.x, CORDON + alto, r.z - 5];
const EXH: V3 = [R2.x + MOSTRADOR.x, CORDON + MOSTRADOR.y, RESTO.frente + MOSTRADOR.z]; // el centro de la placa
const io = Easing.inOut(Easing.cubic);
const sale = Easing.out(Easing.cubic);

// ---------- La cámara (nunca corta) ----------
const P = (t: V3, d: number, yaw: number, pitch: number, fov = 28): Pose => ({t, d, yaw, pitch, fov});
const CLAVES: Clave[] = [
  {f: 0, pose: P([0, 0, -14], 300, 19, 51)},
  {f: T.cuadra, pose: P([0, 0, -13], 150, 20, 47), e: sale},
  {f: T.precios, pose: P([1, 0, -12], 118, 22, 45)},
  {f: T.lleno - 4, pose: P([5, 0, -12], 98, 24, 42)},
  {f: T.porque + 4, pose: P([R2.x, 2.4, R2.z - 3], 39, 31, 33), e: io},
  {f: T.tiene + 2, pose: P([R2.x + 0.2, 2.2, R2.z - 3.6], 31, 30, 35)},
  {f: T.nfc + 4, pose: P([R2.x + 0.8, 1.4, R2.z - 6.8], 22, 26, 46), e: io},
  {f: T.google + 8, pose: P([R2.x + 1.4, 1.4, R2.z - 8.2], 12.5, 22, 36), e: io},
  // detrás del celu de Google (borroso): la cámara se va acomodando para el mostrador
  {f: T.junta - 6, pose: P([R2.x + 1.5, 1.6, R2.z - 9.7], 9.5, 16, 27), e: io},
  {f: T.deja, pose: P([R2.x + 1.5, 1.6, R2.z - 9.7], 8.8, 15, 26)},
  // "¿Y cómo la deja?": baja sobre la placa acostada en la esquina de la mesada; en "solo" entra la toma real
  // (American Cotton) y la cámara sigue por detrás, así al volver (atrás del celu de la reseña) está frente al mostrador
  {f: T.deja + 12, pose: P(EXH, 5.5, 18, 42), e: io}, // primero apunta a la placa (si no, cruza la caja y la cajera)
  {f: T.apoyaSolo + 2, pose: P(EXH, 0.95, 18, 52), e: io},
  {f: T.abre, pose: P(EXH, 1.5, 10, 46), e: io},
  {f: T.cero - 6, pose: P(EXH, 3.6, 28, 62), e: io},
  {f: T.cero + 8, pose: P(EXH, 10, 26, 62), e: io}, // sube derecho sobre la placa (si no, pasa por encima de la clienta)
  // "cero esfuerzo… infinitos beneficios": sube y se ve toda la cuadra
  {f: T.infinitos, pose: P([R2.x - 2, 0, R2.z - 6], 78, 24, 47), e: io},
  {f: T.otro - 2, pose: P([R2.x - 2, 0, R2.z - 5], 96, 23, 48)},
  // "¿Y el otro?": va hasta el Resto 1
  {f: T.clientes, pose: P([R1.x + 0.8, 1.6, R1.z + 0.8], 29, 24, 28), e: io},
  {f: T.coloz - 2, pose: P([R1.x + 0.8, 1.6, R1.z + 0.8], 27, 23, 28)},
  // el cierre: arriba de toda la cuadra
  {f: T.cual, pose: P([0, 0, -13], 150, 21, 46), e: io},
  {f: FIN_VOZ + 72, pose: P([0, 0, -13], 168, 20, 47)},
];
const camara = crearCamara(CLAVES);

// ---------- Cómo está la escena en cada frame ----------
const estado = (fr: number): EstadoEscena => {
  const gris = tramo(fr, T.solo, T.solo + 16) * (1 - tramo(fr, T.coloz + 4, T.coloz + 30));
  const pagaE = tramo(fr, T.paga - 2, T.paga + 4) * (1 - tramo(fr, T.piden + 8, T.piden + 16));
  const brillo = fr >= T.nfc && fr < T.busca ? 0.6 + 0.4 * Math.sin((fr - T.nfc) / 4) : fr >= T.junta && fr < T.deja ? 0.5 + 0.3 * Math.sin((fr - T.junta) / 5) : 0;
  return {
    gris: {ciudad: gris, r1: gris, r2: 0},
    luz1: 0.08,
    luz2: tramo(fr, T.uno, T.uno + 10),
    corte: Easing.inOut(Easing.quad)(tramo(fr, T.tiene, T.tiene + 26)) * (1 - tramo(fr, T.coloz, T.coloz + 22)),
    cola: T.uno,
    mostrador: {paga: pagaE, brillo},
    salen: T.clientes - 6,
  };
};

// ---------- Los textos de arriba: cada frase de Pedro, con su palabra resaltada ----------
const GRUPOS: Grupo[] = [
  {nota: 0, clave: ['cuadra']}, {nota: 1}, {nota: 2, clave: ['lleno']}, {nota: 3}, {nota: 4, clave: ['NFC']},
  {nota: 5, clave: ['Google']}, {nota: 6, clave: ['arriba']}, {nota: 7, clave: ['reseñas']}, {nota: 8}, {nota: 9, clave: ['reseña']},
  {nota: 10}, {nota: 11, clave: [v.placa]}, {nota: 12, clave: ['reseña']}, {nota: 13, clave: ['5']}, {nota: 14, clave: ['0']},
  {nota: 15, clave: ['infinitos']}, {nota: 16}, {nota: 17, clave: ['contentos']}, {nota: 18, clave: ['nadie'], hasta: T.coloz - 4},
  // lo que se dice entre el logo y el pedido (una o dos frases, según la versión)
  ...N.slice(20, UL).map((_, k): Grupo => ({nota: 20 + k, clave: v.claves[20 + k], hasta: 20 + k === UL - 1 ? T.comenta - 5 : undefined})),
];

// las reseñas que llegan solas (alrededor del Resto 2)
const RESENAS: [string, number, number][] = [
  ['¡Excelente atención!', -1, 2], ['Volvemos seguro', 9, 2.5], ['La mejor milanesa', 2.5, 7], ['Todo riquísimo', 10, 9.5],
  ['Súper recomendable', -1, 11], ['10 de 10', 6.5, 12.5], ['Precios bárbaros', 1.5, 16], ['¡Qué lindo lugar!', 9.5, 17.5],
];
const SALEN_DICEN = ['¡Qué rico todo! 😋', 'Todo bárbaro 👌', '¡Gracias, chau!'];

const Proyectado: React.FC<{punto: V3; dx?: number; dy?: number; children: React.ReactNode}> = (p) => <EnLaCiudad proy={camara.proyectar} {...p} />;

// el globito que sigue la cabeza de uno que sale del Resto 1
const GloboSale: React.FC<{k: number}> = ({k}) => {
  const frame = useCurrentFrame();
  const p = posSale(k, frame, T.clientes - 6);
  if (!p) return null;
  const [x, y] = camara.proyectar(frame, [p.x, CORDON + 1.45, p.z]);
  const desde = T.contentos - 4 + k * 6;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%, -100%)'}}>
      <Globo desde={desde} hasta={T.nadie + 4} cola={30 + [90, 0, 180][k]} tam={31}>
        {SALEN_DICEN[k]}
      </Globo>
    </div>
  );
};

// "Solo apoya el celu en la placa": la toma real de American Cotton (Javier dio el OK). Entra con un fundido corto en
// "solo" y queda detrás del celu de la reseña, que sube cuando en la toma ya se abrió la reseña real
const TOMA = T.apoyaSolo - 4 - 8; // el frame en que empezaría la toma (se saltean sus primeros 8 cuadros)
const TOMA_FIN = TOMA + 140; // dura 140 cuadros
const TEL2 = T.abre + 14; // el celu de la reseña sube en "dejar"
const TomaReal: React.FC = () => {
  const frame = useCurrentFrame();
  const entra = tramo(frame, T.apoyaSolo - 4, T.apoyaSolo + 1);
  const op = entra * (1 - tramo(frame, TOMA_FIN - 16, TOMA_FIN - 2));
  if (op <= 0) return null;
  return (
    <AbsoluteFill style={{opacity: op, transform: `scale(${1.06 - 0.06 * Easing.out(Easing.cubic)(entra)})`}}>
      <Sequence from={TOMA} layout="none">
        <OffthreadVideo src={staticFile('crudos/47-nfc.mp4')} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </Sequence>
    </AbsoluteFill>
  );
};

const Sonidos: React.FC = () => {
  const lista: [number, string, number][] = [
    [6, 'pop', 0.18], [T.cuadra, 'pop', 0.15], [T.comida, 'pop', 0.2], [T.precios, 'pop', 0.2], [T.uno, 'ding', 0.18],
    [T.porque - 6, 'whoosh', 0.28], [T.tiene, 'woosh-grave', 0.3], [T.nfc, 'pop', 0.25],
    [T.busca - 4, 'whip', 0.28], [T.enGoogle + 6, 'pop', 0.16], [T.aparece, 'pop', 0.22], [T.masRes, 'pop', 0.18], [T.junta - 8, 'whoosh', 0.22],
    [T.paga, 'cha-ching', 0.2], [T.piden, 'pop', 0.2], [T.deja, 'zoom', 0.25], [T.apoyaSolo - 6, 'whoosh', 0.2], [TOMA + 37, 'pop', 0.22],
    [TEL2, 'whip', 0.25], [T.cinco - 2, 'ding', 0.32], [T.cero - 6, 'whoosh', 0.22],
    ...RESENAS.map((_, k): [number, string, number] => [T.cero + 4 + k * 10, 'pop', 0.13]),
    [T.otro - 2, 'whoosh', 0.22], [T.contentos - 4, 'pop', 0.15], [T.nadie, 'tun', 0.3],
    [T.coloz - 6, 'zoom', 0.28], [T.comenta, 'ding', 0.32],
  ];
  // el teclado mientras escribe en Google
  for (let fr = T.buscaPal; fr < T.enGoogle; fr += 3) lista.push([fr, 'tic', 0.06]);
  return (
    <>
      {lista.map(([en, s, v], k) => (
        <Sequence key={k} from={en} durationInFrames={90} layout="none">
          <Audio src={staticFile(`sfx/${s}.wav`)} volume={v} />
        </Sequence>
      ))}
    </>
  );
};

const Video: React.FC = () => {
  const frame = useCurrentFrame();
  // el celular de Google y el de la reseña: la ciudad detrás se desenfoca y se aclara
  const tel = Math.max(
    tramo(frame, T.busca - 4, T.busca + 6) * (1 - tramo(frame, T.junta - 8, T.junta + 2)),
    tramo(frame, TEL2, TEL2 + 9) * (1 - tramo(frame, T.cero - 6, T.cero + 3)),
  );
  // el contador de reseñas del Resto 2 (sube con cada globito)
  const nuevas = RESENAS.filter((_, k) => frame >= T.cero + 4 + k * 10).length;
  return (
    <AbsoluteFill style={{background: '#ECEBE6'}}>
      <AbsoluteFill style={{filter: tel > 0 ? `blur(${tel * 14}px)` : undefined}}>
        <Escena3D pose={camara.pose} estado={estado} />
        <TomaReal />
      </AbsoluteFill>
      <AbsoluteFill style={{background: `rgba(244,243,239,${tel * 0.42})`}} />

      {/* el principio: los dos restaurantes, la misma cuadra, la misma comida, los mismos precios */}
      <LineaCuadra proy={camara.proyectar} desde={[R1.x + 1.0, CORDON + 0.05, RESTO.frente + 2.25]} hasta={[R2.x - 1.0, CORDON + 0.05, RESTO.frente + 2.25]} aparece={T.cuadra - 3} fin={T.solo} />
      <Proyectado punto={sobre(R1)}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12}}>
          <IconoPlato desde={T.comida} hasta={T.solo} />
          <Etiqueta texto="Resto 1" desde={6} hasta={T.porque - 3} apaga={T.solo} />
        </div>
      </Proyectado>
      <Proyectado punto={sobre(R2)}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12}}>
          <IconoPlato desde={T.comida + 3} hasta={T.solo} />
          <Etiqueta texto="Resto 2" desde={9} hasta={T.porque - 3} oro={T.uno} />
        </div>
      </Proyectado>
      {[R1, R2].map((r, k) => (
        <Proyectado key={k} punto={[r.x - 1.6, CORDON + 2.6, r.z + 1.8]}>
          <Chip desde={T.precios + k * 3} hasta={T.porque - 3}>{v.precio}</Chip>
        </Proyectado>
      ))}

      {/* "tiene una tarjeta NFC": el exhibidor brilla en el mostrador */}
      <Proyectado punto={[EXH[0], EXH[1] + 0.3, EXH[2]]}>
        <PastillaOro desde={T.nfc} hasta={T.busca - 6}>Tarjeta NFC</PastillaOro>
      </Proyectado>

      {/* "¿Cómo las junta? Cuando un cliente paga, le piden la reseña" */}
      <Proyectado punto={[EXH[0], EXH[1] + 0.3, EXH[2]]}>
        <PastillaOro desde={T.junta} hasta={T.deja - 4} tam={26}>Tarjeta NFC</PastillaOro>
      </Proyectado>
      <Proyectado punto={[R2.x + 2.05, CORDON + 1.5, RESTO.frente - 9.75]} dx={-30} dy={-30}>
        <Globo desde={T.piden - 2} hasta={T.deja + 4} cola={0} tam={30}>
          ¿Nos dejás una reseña? ⭐
        </Globo>
      </Proyectado>
      <Proyectado punto={[R2.x + 2.2, CORDON + 1.5, RESTO.frente - 8.0]} dx={20} dy={-20}>
        <Chip desde={T.paga} hasta={T.deja + 2} color="#188038" tam={26}>✓ Pago aprobado</Chip>
      </Proyectado>

      {/* "cero esfuerzo… infinitos beneficios": llegan las reseñas y el contador sube */}
      {RESENAS.map(([texto, dx, dz], k) => (
        <Proyectado key={k} punto={[R2.x + dx, CORDON + 1.5, RESTO.frente + dz]}>
          <Globo desde={T.cero + 4 + k * 10} hasta={T.otro - 2} arriba={<Estrellas tam={26} />} cola={30} tam={30}>
            {texto}
          </Globo>
        </Proyectado>
      ))}
      <Proyectado punto={sobre(R2, 9.5)}>
        <Etiqueta texto="Resto 2" desde={T.cero + 30} hasta={T.otro - 2} oro={T.cero + 30} extra={<span style={{fontWeight: 700}}>★ 4,8 · {(1248 + nuevas * 2).toLocaleString('es-AR')}</span>} />
      </Proyectado>

      {/* "¿Y el otro?" */}
      <Proyectado punto={sobre(R1, 9)}>
        <Etiqueta texto="Resto 1" desde={T.otro} hasta={T.coloz - 4} />
      </Proyectado>
      {[0, 1, 2].map((k) => <GloboSale key={k} k={k} />)}
      <div style={{position: 'absolute', top: 470, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <FichaOtro desde={T.nadie} hasta={T.coloz - 4} cero={T.nadie + 6} />
      </div>

      {/* el cierre */}
      <Proyectado punto={sobre(R1)}>
        <Etiqueta texto="Resto 1" desde={T.coloz + 12} apaga={T.coloz + 12} />
      </Proyectado>
      <Proyectado punto={sobre(R2)}>
        <Etiqueta texto="Resto 2" desde={T.coloz + 16} oro={T.coloz + 16} />
      </Proyectado>

      <Niebla />
      {/* los celulares */}
      <Telefono desde={T.busca - 4} hasta={T.junta - 8}>
        <PantallaGoogle escribe={[T.buscaPal, T.enGoogle]} resultados={T.enGoogle + 6} ovalo={T.aparece} resenas={T.masRes} valor={T.mejor} />
      </Telefono>
      <Telefono desde={TEL2} hasta={T.cero - 6}>
        <PantallaResena estrellas={TEL2 + 6} escribe={[T.resena + 2, T.cinco - 9]} publica={T.cinco - 6} listo={T.cinco - 2} />
      </Telefono>

      <Titulares datos={{notas: N}} grupos={GRUPOS} f={f} />
      <Logo desde={T.coloz} nfc={T.nfcLogo} hasta={T.cual - 4} top={150} />
      {v.perfil ? (
        <Logo desde={T.comenta - 3} nfc={T.comenta + 3} top={150} />
      ) : (
        <>
          <Logo desde={T.comenta - 3} nfc={T.comenta - 3} top={96} escala={0.82} />
          <Comenta desde={T.comenta} sigue={T.paso} top={392} pildora={PILDORA} bajada={BAJADA} />
          <Confeti desde={T.comenta + 1} y={440} />
        </>
      )}

      <Sequence from={INICIO} layout="none" durationInFrames={v.perfil ? T.comenta - 2 - INICIO : undefined}>
        <Audio src={staticFile(v.voz)} />
      </Sequence>
      <Sonidos />
    </AbsoluteFill>
  );
};
return {Video, duracion};
};

const reel = armar({datos: datosReel as Datos, voz: 'dosresto/martin/voz.wav', precio: '$ 15.000', placa: 'placa', claves: {}});
export const DosResto = reel.Video;
export const DURACION_DOSRESTO = reel.duracion;
const perfil = armar({datos: datosReel as Datos, voz: 'dosresto/martin/voz.wav', precio: '$ 15.000', placa: 'placa', claves: {}, perfil: true});
export const DosRestoPerfil = perfil.Video;
export const DURACION_DOSRESTO_PERFIL = perfil.duracion;
// los anuncios: dueños (la tienda), reventa (/revender) y la guía (otros países)
const venta = armar({datos: datosVenta as Datos, voz: 'dosresto/venta/voz.wav', precio: '$ 15.000', placa: 'placa', claves: {}});
export const DosRestoVenta = venta.Video;
export const DURACION_DOSRESTO_VENTA = venta.duracion;
const reventa = armar({datos: datosReventa as Datos, voz: 'dosresto/reventa/voz.wav', precio: '$ 15.000', placa: 'placa', claves: {20: ['Resto', '2']}});
export const DosRestoReventa = reventa.Video;
export const DURACION_DOSRESTO_REVENTA = reventa.duracion;
const guia = armar({datos: datosGuia as Datos, voz: 'dosresto/guia/voz.wav', precio: '$$', placa: 'tarjeta', claves: {20: ['Resto', '2'], 21: ['explotó']}});
export const DosRestoGuia = guia.Video;
export const DURACION_DOSRESTO_GUIA = guia.duracion;
// la de la guía con la voz clonada de Pedro (7/11/2026), una sola toma con el cuerpo y el final de la guía
// (guia-colo/guion.json): MODELO=eleven_v4 TEMPO=1.2 PAUSA=0.38 node crudo-narrado.mjs dosresto/guia-colo colo
const guiaColo = armar({datos: datosGuiaColo as unknown as Datos, voz: 'dosresto/guia-colo/colo/voz.wav', precio: '$$', placa: 'tarjeta', claves: {20: ['Resto', '2'], 21: ['explotó']}});
export const DosRestoGuiaColo = guiaColo.Video;
export const DURACION_DOSRESTO_GUIA_COLO = guiaColo.duracion;
