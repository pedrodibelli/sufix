// "Las 3 cosas que mira Google" (7/11/2026, de las ideas de Claude): educativo, para Instagram (ahí explota lo que
// enseña). Todo sale de la ayuda oficial de Google (support.google.com/business/answer/7091): los resultados locales se
// basan en la relevancia, la distancia y la prominencia (qué tan conocido es); cuentan la cantidad de reseñas y el
// puntaje; "No se puede solicitar ni pagar por obtener un mejor posicionamiento local en Google". Lo que sí se puede:
// sumar reseñas de tus clientes, y la placa. Con la maqueta 3D y las cafeterías del kit (../cafeteria3d), la toma real
// del toque y la voz clonada de Pedro. Los locales y sus números, inventados ("EJEMPLO").
// La voz: MODELO=eleven_v4 TEMPO=1.2 PAUSA=0.38 node crudo-narrado.mjs tres colo
// Render: npx remotion render src/index-reels.ts tres "../Videos/Por subir/Ideas de Claude/Las 3 cosas que mira Google.mp4" --gl=angle
import React from 'react';
import {AbsoluteFill, Audio, Easing, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import datosVoz from '../../../public/tres/colo/datos.json';
import {FUENTE, cargarFuente} from '../../coloz/marca';
import {crearCamara, type Clave, type Pose, type V3} from '../dosresto/camara';
import {CORDON, R1, R2, RESTO} from '../dosresto/mundo';
import {Comenta, Confeti, EnLaCiudad, Estrellas, GEO, Globo, Logo, Niebla, TINTA, Titulares, sp, tramo, type Grupo} from '../dosresto/capas';
import {Telefono} from '../dosresto/pantallas';
import {crearEscena, type EstadoEscena} from '../kit3d/escena';
import {Destello, FichaHelado, PlacaGrande, ROJO, VERDE} from '../helad3d/capas';
import {PantallaResena, type Resena} from '../helad3d/pantallas';
import {CENTRAL, Cafeteria, GRANO} from '../cafeteria3d/cafeterias';

cargarFuente();

const INICIO = 4;
const f = (s: number) => Math.round(INICIO + s * 30);
type Nota = {desde: number; hasta: number; palabras: [string, number][]; dichas: [string, number, number][]};
type Datos = {total: number; notas: Nota[]};
const datos = datosVoz as unknown as Datos;
const N = datos.notas;
const TODAS = N.flatMap((n) => n.dichas);
const w = (palabra: string, k = 0) => {
  const x = TODAS.filter(([p]) => p === palabra)[k];
  if (!x) throw new Error(`El guion no dice "${palabra}" (${k})`);
  return f(x[1]);
};
const nota = (n: number) => f(N[n].desde) - 2;
const T = {
  n1: nota(1), mira: w('mira'), tres: w('tres'),
  n2: nota(2), coincide: w('coincide'), buscaste: w('buscaste'),
  n3: nota(3), cerca: w('cerca'),
  n4: nota(4), conocido: w('conocido'),
  n5: nota(5), cuantas: w('cuantas'), puntaje: w('puntaje'),
  n6: nota(6), cambiar: w('cambiar'),
  n7: nota(7), pagar: w('pagar'),
  n8: nota(8), sumar: w('sumar'),
  n9: nota(9), esta: w('esta', 1), // la primera vez es "qué tan cerca está"
  n10: nota(10), n11: nota(11), abre: w('abre'),
  comenta: w('comenta'), y12: f(N[12].dichas.filter(([p]) => p === 'y')[0][1]),
};
const FIN_VOZ = f(datos.total);
const COLA = 56;
export const DURACION_TRES = (FIN_VOZ + COLA) / 30;

const RESENA: Resena = {local: 'Grano', autor: 'Sofi', inicial: 'S', color: '#43A047', texto: '¡El mejor café del barrio! Y las medialunas, un lujo.'};
const Escena3D = crearEscena({Local: Cafeteria, uno: GRANO, dos: CENTRAL});
// el que busca: parado en la vereda, entre los dos, con el celu
const TUR: V3 = [0.2, CORDON, -8.75];

// ---------- La cámara (nunca corta) ----------
const io = Easing.inOut(Easing.cubic);
const sale = Easing.out(Easing.cubic);
const P = (t: V3, d: number, yaw: number, pitch: number, fov = 28): Pose => ({t, d, yaw, pitch, fov});
const CLAVES: Clave[] = [
  {f: 0, pose: P([0, 0, -12], 250, 50, 60)},
  {f: 30, pose: P([0, 0, -11], 150, 26, 48), e: sale},
  // baja al que busca con el celu
  {f: T.n1 - 4, pose: P([TUR[0], 1.0, TUR[2]], 9, 22, 14), e: io},
  {f: T.n2 - 2, pose: P([TUR[0], 1.0, TUR[2]], 8, 12, 14)},
  // "qué tan bien coincide": de arriba, la cuadra gris salvo las dos cafeterías
  {f: T.n2 + 10, pose: P([0, 1, -10], 60, 10, 50), e: io},
  {f: T.n3 - 2, pose: P([0, 1, -10], 56, 4, 52)},
  // "qué tan cerca": los anillos desde él
  {f: T.n3 + 8, pose: P([TUR[0], 0, TUR[2]], 34, 0, 62), e: io},
  {f: T.n4 - 2, pose: P([TUR[0], 0, TUR[2]], 32, -4, 64)},
  // "qué tan conocido", "cuenta las reseñas": las dos con su ficha
  {f: T.n4 + 8, pose: P([0, 1.5, -10], 46, 8, 30), e: io},
  {f: T.n6 - 2, pose: P([0, 1.5, -10], 42, 2, 30)},
  // "la distancia no la podés cambiar": vuelven los anillos
  {f: T.n6 + 6, pose: P([TUR[0], 0, TUR[2]], 30, 2, 62), e: io},
  {f: T.n7, pose: P([TUR[0], 0, TUR[2]], 28, -2, 64)},
  // "sumar reseñas de tus clientes": adentro de la primera
  {f: T.n8 + 6, pose: P([R1.x - 0.45, 1.0, R1.z - 3.7], 23, 8, 48), e: io},
  {f: T.n9 + 4, pose: P([R1.x - 0.45, 1.0, R1.z - 3.7], 22, 3, 50)},
  // detrás de la placa, la toma y el celu: sube sobre la primera, que se llena
  {f: T.n11, pose: P([R1.x - 3.5, 3, R1.z + 2], 40, 16, 46), e: io},
  {f: T.comenta + 6, pose: P([R1.x - 3.5, 3, R1.z + 2], 54, 10, 54), e: io},
  {f: FIN_VOZ + COLA, pose: P([R1.x - 3, 3, R1.z + 2], 64, 6, 57), e: io},
];
const camara = crearCamara(CLAVES);
const Proyectado: React.FC<{punto: V3; dx?: number; dy?: number; children: React.ReactNode}> = (p) => <EnLaCiudad proy={camara.proyectar} {...p} />;
const ventana = (fr: number, a: number, b: number, entra = 8, sal = 8) => tramo(fr, a - entra, a) * (1 - tramo(fr, b, b + sal));

const estado = (fr: number): EstadoEscena => {
  // "qué tan bien coincide": todo gris salvo las dos cafeterías
  const relevancia = ventana(fr, T.n2 + 6, T.n4 + 4);
  const enFoco = Math.max(relevancia, tramo(fr, T.n8 - 4, T.n8 + 4) * (1 - tramo(fr, T.comenta - 2, T.comenta + 14)));
  const corte = tramo(fr, T.n8 - 10, T.n8 + 6) * (1 - tramo(fr, T.n11 - 4, T.n11 + 14));
  return {
    gris: {ciudad: 0.85 * enFoco, r1: 0, r2: 0.75 * ventana(fr, T.n8, T.comenta, 8, 14)},
    monteluna: {
      luz: 0.1 + 0.9 * tramo(fr, T.n8 - 6, T.n8 + 4),
      corte: Easing.inOut(Easing.quad)(corte),
      cono: sp(fr, T.n2 + 6, 10, 160) * (1 - tramo(fr, T.n8 - 6, T.n8)),
      cola: T.comenta - 4,
      colaCuantos: 8,
      adentro: {llena: false, placas: 0, mostrador: 0, brillo: 0, cliente: 0},
    },
    brisamar: {
      luz: 0.6,
      corte: 0,
      cono: sp(fr, T.n2 + 9, 10, 160) * (1 - tramo(fr, T.n8 - 6, T.n8)),
      cola: T.n4 + 6,
      colaCuantos: 10,
      adentro: {llena: true, placas: 0, mostrador: 0, brillo: 0, cliente: 0},
    },
    turista: fr < T.n8 ? {x: TUR[0], z: TUR[2], rumbo: 0, paso: 0, celu: 1} : null,
  };
};

// ---------- Lo 2D ----------
// los anillos de la distancia, en el piso alrededor del que busca (cada uno proyectado punto por punto)
const Anillos: React.FC<{desde: number; hasta: number}> = ({desde, hasta}) => {
  const fr = useCurrentFrame();
  if (fr < desde - 1 || fr > hasta + 8) return null;
  const o = tramo(fr, desde, desde + 8) * (1 - tramo(fr, hasta, hasta + 8));
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: o}}>
      {[0, 1, 2].map((k) => {
        const t = (((fr - desde) / 40 + k / 3) % 1 + 1) % 1;
        const r = 1 + t * 9;
        const pts = Array.from({length: 40}, (_, j) => {
          const a = (j / 40) * Math.PI * 2;
          const [x, y] = camara.proyectar(fr, [TUR[0] + Math.cos(a) * r, CORDON + 0.03, TUR[2] + Math.sin(a) * r]);
          return `${x},${y}`;
        }).join(' ');
        return <polygon key={k} points={pts} fill="none" stroke={`rgba(66,133,244,${0.9 * (1 - t)})`} strokeWidth={8} />;
      })}
    </svg>
  );
};
// la píldora de cada una de las tres cosas
const Cosa: React.FC<{desde: number; hasta: number; n: number; texto: string}> = ({desde, hasta, n, texto}) => {
  const fr = useCurrentFrame();
  if (fr < desde - 1 || fr > hasta + 8) return null;
  const e = sp(fr, desde, 11, 200) * (1 - tramo(fr, hasta, hasta + 8));
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1480, display: 'flex', justifyContent: 'center', opacity: Math.min(1, e * 1.5), transform: `scale(${0.5 + 0.5 * e})`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, background: '#FFFFFF', borderRadius: 999, padding: '12px 32px 12px 12px', boxShadow: '0 14px 34px rgba(0,0,0,.22)'}}>
        <div style={{width: 74, height: 74, borderRadius: '50%', background: '#4285F4', color: '#FFFFFF', fontFamily: GEO, fontWeight: 800, fontSize: 46, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
        <div style={{fontFamily: GEO, fontWeight: 700, fontSize: 46, color: TINTA, whiteSpace: 'nowrap'}}>{texto}</div>
      </div>
    </div>
  );
};
// la búsqueda
const Busca: React.FC<{desde: number; hasta: number}> = ({desde, hasta}) => {
  const fr = useCurrentFrame();
  if (fr < desde - 1 || fr > hasta + 8) return null;
  const e = sp(fr, desde, 12, 190) * (1 - tramo(fr, hasta, hasta + 8));
  const letras = 'café'.slice(0, Math.max(0, Math.floor((fr - desde - 4) / 3)));
  return (
    <div style={{position: 'absolute', left: 140, right: 140, top: 560, opacity: Math.min(1, e * 1.5), transform: `translateY(${(1 - e) * -30}px)`}}>
      <div style={{background: '#FFFFFF', borderRadius: 999, padding: '20px 34px', boxShadow: '0 14px 34px rgba(0,0,0,.22)', fontFamily: FUENTE, fontSize: 44, color: '#202124', display: 'flex', gap: 18, alignItems: 'center'}}>
        <span>🔍</span>
        <span>{letras}<span style={{opacity: Math.sin(fr / 4) > 0 ? 1 : 0}}>|</span></span>
      </div>
    </div>
  );
};
// "según Google": la fuente, de verdad
const Fuente: React.FC<{desde: number; hasta: number; top: number; cita?: string}> = ({desde, hasta, top, cita}) => {
  const fr = useCurrentFrame();
  if (fr < desde - 1 || fr > hasta + 8) return null;
  const e = sp(fr, desde, 12, 180) * (1 - tramo(fr, hasta, hasta + 8));
  return (
    <div style={{position: 'absolute', left: 90, right: 90, top, opacity: Math.min(1, e * 1.5), transform: `scale(${0.7 + 0.3 * e})`, transformOrigin: '50% 0'}}>
      <div style={{background: '#FFFFFF', borderRadius: 30, padding: '26px 32px', boxShadow: '0 20px 50px rgba(0,0,0,.25)', fontFamily: FUENTE}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <span style={{fontFamily: GEO, fontWeight: 700, fontSize: 34}}>
            <span style={{color: '#4285F4'}}>G</span><span style={{color: '#EA4335'}}>o</span><span style={{color: '#FBBC05'}}>o</span><span style={{color: '#4285F4'}}>g</span><span style={{color: '#34A853'}}>l</span><span style={{color: '#EA4335'}}>e</span>
          </span>
          <span style={{fontSize: 26, color: '#5F6368', fontWeight: 600}}>Ayuda de Perfil de Empresa</span>
        </div>
        {cita && <div style={{marginTop: 14, fontSize: 36, color: '#202124', lineHeight: 1.3, fontWeight: 500}}>{cita}</div>}
        <div style={{marginTop: 10, fontSize: 22, color: '#8E8C84'}}>support.google.com/business/answer/7091</div>
      </div>
    </div>
  );
};
const Aparece: React.FC<{desde: number; hasta: number; x: number; top: number; children: React.ReactNode}> = ({desde, hasta, x, top, children}) => {
  const frame = useCurrentFrame();
  if (frame < desde - 1 || frame > hasta + 7) return null;
  const e = sp(frame, desde, 13, 190) * (1 - tramo(frame, hasta, hasta + 7));
  return <div style={{position: 'absolute', left: x, top, transform: `translate(-50%, 0) translateY(${(1 - e) * -40}px) scale(${0.7 + 0.3 * e})`, transformOrigin: '50% 0%', opacity: Math.min(1, e * 1.5)}}>{children}</div>;
};
const Candado: React.FC<{desde: number; hasta: number}> = ({desde, hasta}) => {
  const fr = useCurrentFrame();
  if (fr < desde - 1 || fr > hasta + 8) return null;
  const e = sp(fr, desde, 9, 220) * (1 - tramo(fr, hasta, hasta + 8));
  return <div style={{position: 'absolute', left: 0, right: 0, top: 1300, textAlign: 'center', fontSize: 170, transform: `scale(${e})`}}>🔒</div>;
};

// las reseñas de tus clientes (cada globo, de alguien que está: la pareja de la mesa y la clienta de la caja)
const CLIENTES: [string, number, number, number][] = [['¡Riquísimo!', -1.95, 1.45, -1.86], ['El mejor café ☕', -2.55, 1.45, -2.94], ['Vuelvo seguro', 1.57, 1.75, -5.7]];
const LLUVIA: [string, number, number][] = [['Caro M.', -2.4, 1.8], ['Tomi R.', 2.1, 2.4], ['Luli G.', -0.6, 3.0], ['Nico P.', 3.2, 1.2], ['Sofi L.', -3.4, 3.2], ['Juan B.', 0.9, 1.4], ['Meli V.', -1.6, 4.0], ['Fede A.', 2.6, 3.6]];
const RESENAS_FIN: [string, number, number][] = [['¡El mejor café!', 1, 2], ['Medialunas caseras', -8.5, 2.6], ['10 de 10 ☕', -2.5, 7], ['Súper rico', -7, 9.5], ['Vuelvo seguro', 1, 11], ['Lo mejor del barrio', -6.5, 12.5]];
const TOMA = T.n10 - 4;
const TOMA_FIN = T.abre - 4;
const TomaReal: React.FC = () => {
  const frame = useCurrentFrame();
  const entra = tramo(frame, T.n10 + 2, T.n10 + 8);
  const op = entra * (1 - tramo(frame, TOMA_FIN - 10, TOMA_FIN));
  if (op <= 0) return null;
  return (
    <AbsoluteFill style={{opacity: op, transform: `scale(${1.06 - 0.06 * Easing.out(Easing.cubic)(entra)})`}}>
      <Sequence from={TOMA} layout="none">
        <OffthreadVideo src={staticFile('crudos/47-nfc.mp4')} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </Sequence>
    </AbsoluteFill>
  );
};

const CLAVES_TEXTO: string[][] = [['primero'], ['3'], ['coincide'], ['cerca'], ['conocido'], ['reseñas', 'puntaje'], ['distancia'], ['pagar'], ['reseñas', 'clientes'], ['esta'], ['celular'], ['reseña']];
const GRUPOS: Grupo[] = CLAVES_TEXTO.map((clave, k): Grupo => (k === CLAVES_TEXTO.length - 1 ? {nota: k, clave, hasta: T.comenta - 3} : {nota: k, clave}));

const Sonidos: React.FC = () => {
  const lista: [number, string, number][] = [
    [0, 'woosh-grave', 0.3], [T.n1 - 4, 'whoosh', 0.28], [T.tres, 'pop', 0.3],
    [T.n2, 'whip', 0.3], [T.coincide, 'mouse-click', 0.3], [T.n3, 'whip', 0.3], [T.cerca, 'pip', 0.3], [T.n4, 'whip', 0.3], [T.conocido, 'pop', 0.25],
    [T.cuantas, 'tun', 0.4], [T.puntaje, 'ding', 0.3], ...LLUVIA.map((_, k): [number, string, number] => [T.n5 + 6 + k * 4, 'pop', 0.1]),
    [T.n6, 'whoosh', 0.25], [T.cambiar, 'switch', 0.3], [T.n7, 'whoosh', 0.25], [T.pagar, 'price-is-right-fail', 0.25],
    [T.n8, 'woosh-grave', 0.3], ...CLIENTES.map((_, k): [number, string, number] => [T.sumar + k * 5, 'pop', 0.16]),
    [T.esta - 4, 'fahhh', 0.45], [T.n10 + 2, 'chasquido', 0.3], [T.abre, 'whip', 0.25],
    [T.comenta, 'ding', 0.32], ...RESENAS_FIN.map((_, k): [number, string, number] => [T.comenta - 2 + k * 5, 'pop', 0.12]),
  ];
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

const Celu: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill style={{transform: 'scale(0.86)', transformOrigin: '540px 1745px'}}>{children}</AbsoluteFill>;

export const Tres: React.FC = () => {
  const frame = useCurrentFrame();
  const tel = Math.max(tramo(frame, T.n7 - 4, T.n7 + 6) * (1 - tramo(frame, T.n8 - 6, T.n8 + 4)), tramo(frame, T.esta - 8, T.esta) * (1 - tramo(frame, T.n10 + 2, T.n10 + 8)), tramo(frame, T.abre - 6, T.abre) * (1 - tramo(frame, T.comenta - 4, T.comenta + 5)));
  return (
    <AbsoluteFill style={{background: '#ECEBE6'}}>
      <AbsoluteFill style={{filter: tel > 0 ? `blur(${tel * 14}px)` : undefined}}>
        <Escena3D pose={camara.pose} estado={estado} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: `rgba(244,243,239,${tel * 0.42})`}} />

      <Anillos desde={T.n3 + 2} hasta={T.n4 - 2} />
      <Anillos desde={T.n6 + 2} hasta={T.n7 - 2} />
      {/* "cuenta las reseñas": la lluvia de reseñas sobre la segunda */}
      {LLUVIA.map(([autor, dx, dy], k) => (
        <Proyectado key={autor} punto={[R2.x + dx, CORDON + dy, RESTO.frente + 1.2]}>
          <Globo desde={T.n5 + 6 + k * 4} hasta={T.n6 - 4} cola={24} tam={24} arriba={<Estrellas tam={22} />}>
            {autor}
          </Globo>
        </Proyectado>
      ))}
      {/* "sumar reseñas de tus clientes" */}
      {CLIENTES.map(([texto, x, y, z], k) => (
        <Proyectado key={texto} punto={[R1.x + x, CORDON + y, RESTO.frente + z]}>
          <Globo desde={T.sumar + k * 5} hasta={T.n9 - 2} arriba={<Estrellas tam={24} />} cola={26} tam={28}>
            {texto}
          </Globo>
        </Proyectado>
      ))}
      {RESENAS_FIN.map(([texto, dx, dz], k) => (
        <Proyectado key={'f' + k} punto={[R1.x + dx * 0.75, CORDON + 1.5, RESTO.frente + dz]}>
          <Globo desde={T.comenta - 2 + k * 5} hasta={FIN_VOZ + COLA} arriba={<Estrellas tam={26} />} cola={30} tam={30}>
            {texto}
          </Globo>
        </Proyectado>
      ))}

      <AbsoluteFill style={{zIndex: 2}}>
        <Niebla alto={1.3} />
        <Fuente desde={T.n1} hasta={T.n2 - 2} top={560} />
        <Busca desde={T.n2 + 2} hasta={T.n3 - 2} />
        <Cosa desde={T.n2 + 4} hasta={T.n3 - 2} n={1} texto="Relevancia" />
        <Cosa desde={T.n3 + 2} hasta={T.n4 - 2} n={2} texto="Distancia" />
        <Cosa desde={T.n4 + 2} hasta={T.n6 - 2} n={3} texto="Qué tan conocido es" />
        <Aparece desde={T.n4 + 6} hasta={T.n6 - 3} x={290} top={525}>
          <FichaHelado numero={1} nombre="Grano" nota={4.9} resenas={26} categoria="Cafetería" color={ROJO} enfasis={0} ancho={430} />
        </Aparece>
        <Aparece desde={T.n4 + 9} hasta={T.n6 - 3} x={790} top={525}>
          <FichaHelado numero={2} nombre="Café Central" nota={4.3} resenas={800} categoria="Cafetería" color={VERDE} enfasis={frame >= T.cuantas ? sp(frame, T.cuantas, 10, 200) : 0} ancho={430} />
        </Aparece>
        <Candado desde={T.cambiar - 4} hasta={T.n7 - 2} />
        <Fuente desde={T.n7 + 4} hasta={T.n8 - 4} top={620} cita="“No se puede solicitar ni pagar por obtener un mejor posicionamiento local en Google.”" />
        <PlacaGrande desde={T.esta - 4} hasta={T.n10 + 4} top={700} lado={560} />
        <TomaReal />
        <Celu>
          <Telefono desde={T.abre - 4} hasta={T.comenta - 4}>
            <PantallaResena estrellas={T.abre + 2} escribe={[T.abre + 10, T.abre + 28]} publica={T.abre + 31} listo={T.abre + 35} r={RESENA} />
          </Telefono>
        </Celu>

        <Titulares datos={{notas: N}} grupos={GRUPOS} f={f} top={300} />
        <Logo desde={T.comenta - 2} nfc={T.comenta + 6} top={300} escala={0.82} />
        <Comenta desde={T.comenta + 8} sigue={T.y12} top={570} pildora="Comentá NFC" bajada="y te paso los precios." />
        <Confeti desde={T.comenta + 9} y={620} />
        <Destello en={T.esta - 4} color="#FFFFFF" fuerza={0.85} dura={12} />
      </AbsoluteFill>

      <Sequence from={INICIO} layout="none">
        <Audio src={staticFile('tres/colo/voz.wav')} />
      </Sequence>
      <Sonidos />
    </AbsoluteFill>
  );
};
