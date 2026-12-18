// "Dos electricistas 3D" (7/11/2026, de las ideas de Claude). El de los plomeros (../servicio3d) con otro oficio: las
// camionetas llevan un rayo gigante, Ramos arregla la lámpara de la cocina arriba de una escalera y a la señora del
// cuarto piso se le corta la luz (el cuarto a oscuras, ella con la linterna del celu). La escena, las capas y la
// tarjeta son las de los plomeros. Con la adivinanza, el reloj y la voz clonada de Pedro.
// La voz: node crudo-rubro.mjs electricista3d
// Render: npx remotion render src/index-reels.ts electricista3d "../Videos/Por subir/Ideas de Claude/Dos electricistas 3D.mp4" --gl=angle
import React from 'react';
import {AbsoluteFill, Audio, Easing, Sequence, staticFile, useCurrentFrame} from 'remotion';
import datosVoz from '../../../public/electricista3d/colo/datos.json';
import {cargarFuente} from '../../coloz/marca';
import {crearCamara, type Clave, type Pose, type V3} from '../dosresto/camara';
import {CORDON, R1, R2, RESTO} from '../dosresto/mundo';
import {Chip, Comenta, Confeti, EnLaCiudad, Estrellas, Etiqueta, Globo, LineaCuadra, Logo, Niebla, PastillaOro, Titulares, sp, tramo, type Grupo} from '../dosresto/capas';
import {Telefono} from '../dosresto/pantallas';
import {Destello, FichaHelado, ROJO, RankingGoogle, Reloj, VERDE, type Ranking} from '../helad3d/capas';
import {PantallaBusqueda, PantallaResena, type Busqueda, type Resena} from '../helad3d/pantallas';
import {VITRINA} from '../helad3d/heladerias';
import {crearEscenaOficio, type EstadoServicio} from '../servicio3d/escena';
import {DEPTO_W, Z_CAMIONETA, type Plomero} from '../servicio3d/objetos';
import {TarjetaGrande, ToqueTarjeta} from '../servicio3d/capas';
import {RayoIcono} from './iconos';

cargarFuente();

const RAMOS_E: Plomero = {nombre: 'ELÉCTRICA RAMOS', raya: '#2F6BFF', ropa: '#2F5D9F', oficio: 'electricista'};
const ELECTRO_YA: Plomero = {nombre: 'ELECTRO YA', raya: '#E8710A', ropa: '#E07B39', oficio: 'electricista'};
const Escena3D = crearEscenaOficio(RAMOS_E, ELECTRO_YA);

const INICIO = 4;
const f = (s: number) => Math.round(INICIO + s * 30);
type Nota = {desde: number; hasta: number; palabras: [string, number][]; dichas: [string, number, number][]};
type Datos = {total: number; notas: Nota[]};

// todo inventado, con "EJEMPLO" en las fichas
const UNO = {nombre: 'Eléctrica Ramos', nota: 4.9, resenas: 15};
const DOS = {nombre: 'Electro Ya', nota: 4.3, resenas: 400};
const CATEGORIA = 'Electricista';
const RANKING: Ranking = {
  busqueda: 'electricista', uno: ['Electro Ya', 4.3, 400], antes: [['Don Cable', 4.0, 118], ['Volt Service', 4.3, 97]], local: ['Eléctrica Ramos', 4.9, 15], despues: ['Electricista 24 h', 4.2, 52],
  nuevas: [['Luz Total', 4.2, 47], ['El Electricista', 4.0, 41], ['Electro Norte', 4.4, 36], ['Todo Luz', 4.1, 31], ['Urgencias Luz', 4.3, 26]],
};
const BUSQUEDA: Busqueda = {
  texto: 'electricista', categoria: 'Electricista', Dibujo: RayoIcono, opinion: '“Trabajo prolijísimo.”',
  lista: [
    {nombre: 'Electro Ya', nota: 4.3, cuantas: 400, bolas: ['#E8710A', '#FDE7D2'], distancia: 'Atiende en tu zona'},
    {nombre: 'Electricidad Central', nota: 4.4, cuantas: 268, bolas: ['#2F6BFF', '#DCE7FF'], distancia: 'Atiende en tu zona'},
    {nombre: 'Cables y Más', nota: 4.5, cuantas: 231, bolas: ['#2E7D4F', '#DDF2E4'], distancia: 'Atiende en tu zona'},
    {nombre: 'Electricista 24', nota: 4.2, cuantas: 194, bolas: ['#C0392B', '#F8DEDA'], distancia: 'Atiende en tu zona'},
    {nombre: 'Volt Express', nota: 4.1, cuantas: 160, bolas: ['#B566E8', '#EFE2FA'], distancia: 'Atiende en tu zona'},
    {nombre: 'Instalaciones López', nota: 4.6, cuantas: 137, bolas: ['#3FA9F5', '#DDF0FD'], distancia: 'Atiende en tu zona'},
    {nombre: 'Don Cable', nota: 4.0, cuantas: 118, bolas: ['#8B5A3C', '#F1E4D8'], distancia: 'Atiende en tu zona'},
    {nombre: 'Volt Service', nota: 4.3, cuantas: 97, bolas: ['#14A3A3', '#D6F3F3'], distancia: 'Atiende en tu zona'},
    {nombre: 'Eléctrica Ramos', nota: 4.9, cuantas: 15, bolas: ['#2F6BFF', '#E3EBFF'], distancia: 'Atiende en tu zona'},
    {nombre: 'Electricista 24 h', nota: 4.2, cuantas: 52, bolas: ['#E8453C', '#FBE1DF'], distancia: 'Atiende en tu zona'},
  ],
};
const RESENA: Resena = {local: 'Eléctrica Ramos', autor: 'Laura', inicial: 'L', color: '#7E57C2', texto: '¡Súper prolijo y puntual! Lo recomiendo.'};
type Final = {pildora: string; bajada: string};

const armar = (datos: Datos, voz: string, fin: Final) => {
// ---------- La voz y los momentos ----------
const N = datos.notas;
const dice = (n: number, palabra: string, k = 0) => {
  const w = N[n].dichas.filter(([p]) => p === palabra)[k];
  if (!w) throw new Error(`La nota ${n} no dice "${palabra}"`);
  return f(w[1]);
};
const T = {
  dos: dice(0, 'dos'), helad: dice(0, 'electricistas'), misma: dice(0, 'mismo'), cuadra: dice(0, 'barrio'),
  adivinen: dice(1, 'adivinen'), mas: dice(1, 'mas'),
  la1: dice(2, 'el'), primera: dice(2, 'primero'), helado1: dice(2, 'trabajo'), artesanal: dice(2, 'justos'),
  buenisimo: dice(3, 'puntual'), espectacular: dice(3, 'impecable'),
  v23: dice(4, '15'),
  y2: dice(5, 'y'), segunda: dice(5, 'segundo'), normal: dice(5, 'normal'),
  v600: dice(6, '400'), res600: dice(6, 'resenas'),
  llega: dice(7, 'a'), barrio: dice(7, 'luz'),
  busca: dice(8, 'busca'), heladeria: dice(8, 'electricista'), enGoogle: dice(8, 'google'),
  primero: dice(9, 'primero'), confianza: dice(10, 'confianza'),
  spoiler: dice(11, 'spoiler'), no11: dice(11, 'no'), mejor: dice(11, 'mejor'),
  entonces: dice(12, 'entonces'), noEsta: dice(12, 'no'), helado12: dice(12, 'trabajo'),
  simplemente: dice(13, 'simplemente'), abajo: dice(14, 'abajo'),
  entonces2: dice(15, 'entonces'), ese: dice(16, 'ese'),
  lo: dice(17, 'lo'), esto: dice(17, 'esto'),
  es18: dice(18, 'es'), tarjetita: dice(18, 'tarjetita'),
  termina: dice(19, 'terminas'), muestra: dice(19, 'mostras'),
  y20: dice(20, 'el'), cliente: dice(20, 'cliente'), solo: dice(20, 'solo'), celular: dice(20, 'celular'),
  ya: dice(21, 'ya'), dejar: dice(21, 'dejar'),
  sencillo: dice(22, 'sencillo'), barato: dice(22, 'barato'),
  que23: dice(23, 'que'), cambiar: dice(23, 'cambiar'), laburo: dice(23, 'laburo'),
  finLaburo: f(N[23].hasta), pide: f(N[24].dichas[0][1]), yPide: dice(24, 'y'),
};
const FIN_VOZ = f(datos.total);
const COLA_FIN = 60;
const duracion = (FIN_VOZ + COLA_FIN) / 30;
const CERO = T.primera - 13;
const RELOJ = CERO - 90;
const TICS_RELOJ = [0, 15, 30, 45, 60, 68, 75, 83].map((d) => RELOJ + d);
const TICS = [4, 20, 35, 49, 62].map((d) => T.simplemente + d);

// ---------- Dónde están las cosas ----------
const VAN1 = R1.x + 0.8; // la camioneta de Ramos, frente a la casa donde trabaja
const VAN2_A = R2.x + 0.8; // la de Plomería Ya, al principio: en la esquina derecha, mirando a la izquierda
const VAN2_B = 1.4; // y cuando llega al edificio del medio, donde vive la señora (cuarto piso)
const ANDA = T.simplemente - 8; // arranca
const LLEGA = T.simplemente + 50; // llega
const van2X = (fr: number) => VAN2_A + (VAN2_B - VAN2_A) * Easing.inOut(Easing.quad)(tramo(fr, ANDA, LLEGA));
const icono = (x: number): V3 => [x, CORDON + 4.2, Z_CAMIONETA];
// los plomeros, en la vereda delante de su camioneta (si no, la camioneta los tapa)
const AL_LADO = 2.5;
const COCINA1: V3 = [R1.x + VITRINA.x - 0.2, 2.05, RESTO.frente + VITRINA.z + 0.6]; // alto: Ramos y la lámpara quedan debajo de la ficha // la isla de la cocina del cliente
const TARJETA_W: V3 = [R1.x + VITRINA.x + 0.62, CORDON + 1.0, RESTO.frente + VITRINA.z + 1.62]; // la tarjeta en la mano de Ramos
const io = Easing.inOut(Easing.cubic);
const sale = Easing.out(Easing.cubic);
const lineal = (x: number) => x;

// ---------- La cámara (nunca corta) ----------
const P = (t: V3, d: number, yaw: number, pitch: number, fov = 28): Pose => ({t, d, yaw, pitch, fov});
const CLAVES: Clave[] = [
  {f: 0, pose: P([0, 0, -10], 250, 50, 60)},
  {f: T.dos + 6, pose: P([0, 0, -10], 150, 26, 46), e: sale},
  {f: T.cuadra + 8, pose: P([0, 1, -9], 136, 18, 40), e: io},
  {f: RELOJ, pose: P([0, 1, -9], 132, 12, 38)},
  {f: CERO, pose: P([0, 1, -9], 124, -4, 36)},
  // "el primero": la camioneta de Ramos y la casa donde trabaja, que se abre: él arreglando la pileta
  {f: T.la1 + 6, pose: P([VAN1 + 1, 1.4, -8.4], 20, 26, 20), e: io},
  {f: T.buenisimo, pose: P(COCINA1, 7.5, 18, 32), e: io},
  {f: T.v23 - 2, pose: P(COCINA1, 6.8, 12, 30)},
  {f: T.v23 + 8, pose: P([R1.x, 1.6, R1.z - 3.5], 22, 22, 32), e: io},
  // "y el segundo": la camioneta de Plomería Ya, que no para de recibir llamadas
  {f: T.segunda + 4, pose: P([VAN2_A - 1.3, 1.4, -8.0], 18, -20, 18), e: io},
  {f: T.v600, pose: P([VAN2_A - 1.1, 1.4, -8.0], 16, -24, 18)},
  {f: T.res600 + 8, pose: P([VAN2_A - 1.0, 1.5, -8.0], 15, -26, 18)},
  // "a una señora se le rompe un caño en la cocina": sube al cuarto piso del edificio del medio, que se abre
  // primero el edificio entero desde la calle y después sube al cuarto piso, con la fachada alrededor
  {f: T.llega + 2, pose: P([0.5, 8, -11], 34, 14, 8), e: io},
  {f: T.llega + 16, pose: P(DEPTO_W, 15, 12, 9), e: io},
  {f: T.busca + 12, pose: P(DEPTO_W, 12.5, 8, 9)},
  {f: T.entonces - 6, pose: P(DEPTO_W, 12.5, 4, 9)},
  // "no está perdiendo por su trabajo": la pileta que dejó impecable
  {f: T.entonces + 8, pose: P(COCINA1, 6.8, 16, 30), e: io},
  {f: T.simplemente - 6, pose: P(COCINA1, 6.2, 6, 28)},
  // "más abajo en Google": la camioneta de Plomería Ya sale de la esquina hacia el edificio de la señora (arriba, la
  // lista que baja); la cámara la sigue desde atrás
  {f: ANDA + 10, pose: P([van2X(ANDA + 10) - 1.6, 2.4, -7.6], 17, 34, 14), e: io},
  {f: LLEGA, pose: P([VAN2_B - 1.6, 2.4, -7.6], 17, 30, 14), e: lineal},
  {f: T.entonces2 - 4, pose: P([VAN2_B - 1.8, 2.6, -7.6], 18, 26, 16)},
  // "si tenés un oficio que tiene ese problema": Ramos solo, junto a su camioneta
  {f: T.ese, pose: P([VAN1 + 1.6, 1.4, -8.2], 14, 16, 16), e: io},
  {f: T.lo, pose: P([VAN1 + 1.8, 1.4, -8.2], 12.5, 11, 15)},
  {f: T.esto, pose: P([VAN1 + AL_LADO, 1.2, -8.0], 6, 6, 10), e: Easing.in(Easing.cubic)},
  // "cuando terminás un trabajo, se la mostrás al cliente"
  {f: T.termina - 6, pose: P([R1.x + VITRINA.x + 0.9, 1.0, RESTO.frente + VITRINA.z + 1.6], 6.5, 22, 22), e: io},
  {f: T.y20, pose: P([R1.x + VITRINA.x + 0.9, 1.0, RESTO.frente + VITRINA.z + 1.6], 5.2, 16, 20)},
  // detrás del toque y de la reseña, sube sobre la camioneta de Ramos
  {f: T.que23 - 6, pose: P([VAN1 - 3, 3, -6], 40, 16, 46), e: io},
  {f: T.laburo + 8, pose: P([VAN1 - 3, 3, -6], 54, 10, 54), e: io},
  {f: FIN_VOZ + COLA_FIN, pose: P([VAN1 - 2.5, 3, -6], 64, 6, 57), e: io},
];
const camara = crearCamara(CLAVES);
const Proyectado: React.FC<{punto: V3; dx?: number; dy?: number; children: React.ReactNode}> = (p) => <EnLaCiudad proy={camara.proyectar} {...p} />;
const ventana = (fr: number, a: number, b: number, entra = 8, sal = 8) => tramo(fr, a - entra, a) * (1 - tramo(fr, b, b + sal));

// ---------- Cómo está la escena en cada frame ----------
const estado = (fr: number): EstadoServicio => {
  const enFoco = tramo(fr, T.la1 - 2, T.la1 + 6) * (1 - tramo(fr, T.cambiar - 2, T.cambiar + 14));
  const r1Gris = Math.max(0.8 * ventana(fr, T.y2, T.entonces - 6), 0.8 * ventana(fr, T.simplemente - 4, T.ese - 4), 0.9 * ventana(fr, T.ese - 2, T.es18, 8, 12));
  const r2Gris = Math.max(0.8 * ventana(fr, T.la1, T.y2 - 2), 0.75 * ventana(fr, T.entonces2, T.cambiar - 2, 8, 14));
  const corte1 = Math.max(
    tramo(fr, T.helado1 - 4, T.helado1 + 20) * (1 - tramo(fr, T.segunda - 10, T.segunda + 6)),
    tramo(fr, T.entonces - 26, T.entonces - 4) * (1 - tramo(fr, T.simplemente + 8, T.simplemente + 24)),
    tramo(fr, T.es18 - 8, T.es18 + 14) * (1 - tramo(fr, T.que23 - 4, T.que23 + 14)),
  );
  const mostrando = fr >= T.esto + 4; // desde que aparece la tarjeta grande, Ramos ya terminó y está con el cliente
  return {
    gris: {ciudad: 0.85 * enFoco, r1: r1Gris, r2: r2Gris},
    casa1: {
      luz: 0.2 + 0.8 * tramo(fr, T.es18, T.es18 + 10),
      corte: Easing.inOut(Easing.quad)(corte1),
      adentro: {
        llena: false, placas: 0,
        cliente: mostrando ? 1 : 0,
        mostrador: fr >= T.muestra - 2 ? sp(fr, T.muestra - 2, 11, 200) : 0,
        brillo: Math.max(ventana(fr, T.espectacular, T.v23 + 4), ventana(fr, T.noEsta, T.simplemente - 4)),
      },
    },
    casa2: {luz: 0.2, corte: 0, adentro: {llena: false, cliente: 0, mostrador: 0, brillo: 0, placas: 0}},
    // el departamento: se abre mientras sube la cámara y se cierra detrás del celular
    depto: {
      abre: Easing.inOut(Easing.quad)(tramo(fr, T.llega - 12, T.llega + 6) * (1 - tramo(fr, T.entonces - 10, T.entonces - 2))),
      agua: 0,
      charco: 0,
      // se corta la luz en "la luz" y vuelve cuando se cierra el departamento
      apagon: tramo(fr, T.barrio - 2, T.barrio + 2) * (1 - tramo(fr, T.entonces - 10, T.entonces - 2)),
    },
    // la llave gigante se ve en el gancho y en la adivinanza; de cerca molesta
    van1: {x: VAN1, icono: sp(fr, T.dos - 2, 10, 160) * (1 - tramo(fr, T.la1 - 2, T.la1 + 4))},
    van2: {x: van2X(fr), icono: sp(fr, T.helad - 2, 10, 160) * (1 - tramo(fr, T.la1 - 2, T.la1 + 4)), rueda: (van2X(fr) - VAN2_A) / 0.26},
    ramosAfuera: fr >= T.entonces2 - 8 && fr < T.es18 + 4 ? {x: VAN1 + AL_LADO, z: -8.0, rumbo: 0.4 + Math.sin(fr / 30) * 0.1} : null,
    ya: fr < ANDA || fr >= LLEGA + 4 ? {x: (fr < ANDA ? VAN2_A : VAN2_B) - AL_LADO, z: -8.0, rumbo: -0.4, brazo: fr >= T.v600 - 2 && fr < T.llega ? 1 : 0} : null,
  };
};

// ---------- Los textos de arriba ----------
const CLAVES_TEXTO: string[][] = [['electricistas'], ['más'], ['prolijo'], ['impecable'], ['15'], ['normal'], ['400'], ['luz'], ['Google'], ['primero'], ['confianza'], ['spoiler'],
  ['trabajo'], ['perdiendo'], ['abajo'], ['oficio'], ['problema'], ['esto'], ['tarjetita', 'billetera'], ['cliente'], ['celular'], ['reseña'], ['sencillo', 'barato'], ['laburo']];
const GRUPOS: Grupo[] = [...CLAVES_TEXTO.slice(0, 23).map((clave, k): Grupo => ({nota: k, clave})), {nota: 23, clave: CLAVES_TEXTO[23], hasta: T.pide - 3}];

// ---------- Los globitos ----------
const OPINIONES: [number, string, string][] = [
  [T.artesanal, 'Caro M.', '“Trabajo prolijísimo.”'],
  [T.buenisimo, 'Tomi R.', '“Llegó puntual.”'],
  [T.espectacular, 'Luli G.', '“Me dejó todo impecable.”'],
];
const RESENAS: [string, number, number][] = [
  ['¡Un genio!', 1, 2], ['Súper prolijo', -8.5, 2.6], ['Llegó puntual 👌', -2.5, 7], ['Precio justo', -7, 9.5],
  ['Lo recomiendo 100%', 1, 11], ['10 de 10 ⚡', -6.5, 12.5], ['Lo vuelvo a llamar', -1.5, 16], ['El mejor del barrio', -4.5, 17.5],
];
const LLEGAN = T.que23 - 2;
// las llamadas: a Plomería Ya en "300 reseñas" y a Ramos al final
const LLAMADAS_YA: [number, number][] = [[2.2, 0.5], [0.9, 1.2], [-0.4, 1.8], [3.0, 1.6]];
const LLAMADAS_RAMOS: [number, number][] = [[-2.4, 1.2], [1.6, 1.9], [-0.6, 2.8]];

const TEL2 = T.dejar + 2;

const Aparece: React.FC<{desde: number; hasta: number; x: number; top: number; escala?: number; children: React.ReactNode; sacude?: number}> = ({desde, hasta, x, top, escala = 1, children, sacude = -999}) => {
  const frame = useCurrentFrame();
  if (frame < desde - 1 || frame > hasta + 7) return null;
  const e = sp(frame, desde, 13, 190) * (1 - tramo(frame, hasta, hasta + 7));
  const golpe = frame >= sacude && frame < sacude + 14 ? Math.sin((frame - sacude) * 2.2) * 16 * (1 - (frame - sacude) / 14) : 0;
  return (
    <div style={{position: 'absolute', left: x, top, transform: `translate(-50%, 0) translateX(${golpe}px) translateY(${(1 - e) * -40}px) scale(${escala * (0.7 + 0.3 * e)})`, transformOrigin: '50% 0%', opacity: Math.min(1, e * 1.5)}}>
      {children}
    </div>
  );
};

const Hilo: React.FC<{desde: number; hasta: number; de: [number, number]; a: V3}> = ({desde, hasta, de, a}) => {
  const frame = useCurrentFrame();
  if (frame < desde || frame > hasta + 6) return null;
  const [x, y] = camara.proyectar(frame, a);
  const e = tramo(frame, desde, desde + 10) * (1 - tramo(frame, hasta, hasta + 6));
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: e}}>
      <line x1={de[0]} y1={de[1]} x2={de[0] + (x - de[0]) * e} y2={de[1] + (y - de[1]) * e} stroke="#FFFFFF" strokeWidth={9} strokeDasharray="16 12" strokeLinecap="round" />
      <line x1={de[0]} y1={de[1]} x2={de[0] + (x - de[0]) * e} y2={de[1] + (y - de[1]) * e} stroke="#3C4043" strokeWidth={4} strokeDasharray="16 12" strokeLinecap="round" />
      <circle cx={x} cy={y} r={10 * e} fill="#FFFFFF" stroke="#3C4043" strokeWidth={4} />
    </svg>
  );
};

const Sonidos: React.FC = () => {
  const lista: [number, string, number][] = [
    [0, 'woosh-grave', 0.3], [T.dos, 'pop', 0.25], [T.helad, 'pop', 0.25], [T.misma, 'pop', 0.15], [T.cuadra + 8, 'whoosh', 0.3],
    ...TICS_RELOJ.map((en): [number, string, number] => [en, 'tic', 0.5]), [CERO, 'chicharra', 0.42],
    [T.la1 - 2, 'whip', 0.32], [T.helado1, 'woosh-grave', 0.22],
    ...OPINIONES.map(([en]): [number, string, number] => [en, 'ding', 0.14]),
    [T.v23, 'tun', 0.55],
    [T.y2 - 2, 'whip', 0.32], [T.normal, 'mouse-click', 0.3], [T.v600, 'cha-ching', 0.42], ...LLAMADAS_YA.map((_, k): [number, string, number] => [T.v600 + 2 + k * 3, 'pop', 0.14]),
    [T.llega - 4, 'woosh-grave', 0.3], [T.barrio - 4, 'pop', 0.2],
    [T.busca - 4, 'whip', 0.28], [T.enGoogle + 4, 'page-turn', 0.35], [T.primero, 'ding', 0.26], [T.confianza + 4, 'mouse-click', 0.5],
    [T.spoiler, 'vine-boom', 0.5], [T.no11, 'woosh-grave', 0.4], [T.mejor - 3, 'tun', 0.42], [T.mejor + 2, 'pop', 0.2],
    [T.entonces - 4, 'whoosh', 0.3], [T.noEsta, 'ding', 0.2],
    [T.simplemente - 4, 'whip', 0.32], [T.simplemente + 4, 'pop', 0.2], [LLEGA - 2, 'pop', 0.16],
    ...TICS.map((en): [number, string, number] => [en, 'mouse-click', 0.3]), [T.abajo, 'tun', 0.42],
    [T.entonces2 - 4, 'woosh-grave', 0.32], [T.ese, 'tun', 0.42],
    [T.lo + 2, 'zoom', 0.4], [T.esto, 'fahhh', 0.5],
    [T.muestra, 'ding', 0.28], [T.y20 - 4, 'whoosh', 0.22], [T.celular, 'pop', 0.3],
    [TEL2, 'whip', 0.25], [T.barato - 6, 'mouse-click', 0.4], [T.barato, 'ding', 0.32],
    [T.que23 - 4, 'whoosh', 0.25], ...RESENAS.map((_, k): [number, string, number] => [LLEGAN + k * 5, 'pop', 0.12]),
    [T.laburo, 'cha-ching', 0.35], [T.pide, 'ding', 0.32],
  ];
  for (let fr = T.heladeria; fr < T.enGoogle; fr += 3) lista.push([fr, 'tic', 0.06]);
  for (let fr = TEL2 + 18; fr < T.sencillo + 6; fr += 3) lista.push([fr, 'tic', 0.05]);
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

const Video: React.FC = () => {
  const frame = useCurrentFrame();
  const tel = Math.max(
    tramo(frame, T.busca - 4, T.busca + 6) * (1 - tramo(frame, T.entonces - 6, T.entonces + 4)),
    tramo(frame, T.esto - 2, T.esto + 4) * (1 - tramo(frame, T.termina - 12, T.termina - 4)),
    tramo(frame, T.y20 - 4, T.y20 + 4) * (1 - tramo(frame, T.que23 - 4, T.que23 + 5)),
  );
  const nuevas = RESENAS.filter((_, k) => frame >= LLEGAN + k * 5).length;
  const cuenta = UNO.resenas + Math.round(tramo(frame, LLEGAN, LLEGAN + 60) * 41);
  const puesto = 9 + TICS.filter((tk) => frame >= tk + 2).length;
  return (
    <AbsoluteFill style={{background: '#ECEBE6'}}>
      <AbsoluteFill style={{filter: tel > 0 ? `blur(${tel * 14}px)` : undefined}}>
        <Escena3D pose={camara.pose} estado={estado} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: `rgba(244,243,239,${tel * 0.42})`}} />

      {/* el gancho: los dos, en el mismo barrio */}
      <Proyectado punto={[VAN1, CORDON + 5.2, Z_CAMIONETA]}>
        <Etiqueta texto={UNO.nombre} desde={T.dos} hasta={T.cuadra + 6} />
      </Proyectado>
      <Proyectado punto={[VAN2_A, CORDON + 5.2, Z_CAMIONETA]}>
        <Etiqueta texto={DOS.nombre} desde={T.helad} hasta={T.cuadra + 6} />
      </Proyectado>
      <LineaCuadra proy={camara.proyectar} desde={[VAN1 + 1.8, CORDON + 0.05, -8.7]} hasta={[VAN2_A - 1.8, CORDON + 0.05, -8.7]} aparece={T.misma - 2} fin={T.la1 - 4} />

      {/* las opiniones de Ramos y la de Plomería Ya */}
      {OPINIONES.map(([en, autor, texto], k) => (
        <div key={autor} style={{position: 'absolute', left: 0, right: 0, top: 1150 + k * 128, display: 'flex', justifyContent: 'center'}}>
          <Globo desde={en} hasta={T.v23 - 4} cola={0} tam={30} arriba={<span style={{display: 'flex', gap: 10, alignItems: 'center'}}><Estrellas tam={26} /><span style={{fontSize: 22, color: '#5F6368'}}>{autor}</span></span>}>
            {texto}
          </Globo>
        </div>
      ))}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1300, display: 'flex', justifyContent: 'center'}}>
        <Globo desde={T.normal} hasta={T.v600 - 2} cola={0} tam={32} arriba={<span style={{display: 'flex', gap: 10, alignItems: 'center'}}><Estrellas llenas={3} tam={26} /><span style={{fontSize: 22, color: '#5F6368'}}>Nico P.</span></span>}>
          “Normal. Cumplió.”
        </Globo>
      </div>
      {/* "300 reseñas": las llamadas que le entran a Plomería Ya */}
      {LLAMADAS_YA.map(([dx, dy], k) => (
        <Proyectado key={'ly' + k} punto={[VAN2_A - AL_LADO + dx, CORDON + 1.6 + dy, -8.0]}>
          <Chip desde={T.v600 + 2 + k * 3} hasta={T.llega - 2} tam={28}>📞 Llamada entrante</Chip>
        </Proyectado>
      ))}

      {/* "a una señora se le rompe un caño en la cocina" */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1260, display: 'flex', justifyContent: 'center'}}>
        <Chip desde={T.barrio - 4} hasta={T.busca} tam={42}>⚡ Se le cortó la luz</Chip>
      </div>

      {/* "no está perdiendo por su trabajo" */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1240, display: 'flex', justifyContent: 'center'}}>
        <Chip desde={T.noEsta} hasta={T.simplemente - 12} color="#FFFFFF" fondo={VERDE} tam={40}>✓ Trabajo 10/10</Chip>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1350, display: 'flex', justifyContent: 'center'}}>
        <Globo desde={T.helado12} hasta={T.simplemente - 12} cola={0} tam={30} arriba={<span style={{display: 'flex', gap: 10, alignItems: 'center'}}><Estrellas tam={26} /><span style={{fontSize: 22, color: '#5F6368'}}>Caro M.</span></span>}>
          “Trabajo prolijísimo.”
        </Globo>
      </div>

      {/* "simplemente": Plomería Ya llega a la casa de la señora */}
      <Proyectado punto={[VAN2_B, CORDON + 2.4, Z_CAMIONETA]}>
        <Chip desde={LLEGA - 2} hasta={T.entonces2 - 2} tam={34}>📍 Electro Ya, 1º en Google</Chip>
      </Proyectado>

      {/* "se la mostrás al cliente" */}
      <Proyectado punto={[TARJETA_W[0], TARJETA_W[1] + 0.25, TARJETA_W[2]]}>
        <PastillaOro desde={T.muestra} hasta={T.y20 - 2} tam={28}>Tarjeta NFC</PastillaOro>
      </Proyectado>

      {/* "te puede cambiar el laburo": las reseñas y las llamadas de Ramos */}
      {RESENAS.map(([texto, dx, dz], k) => (
        <Proyectado key={'r' + k} punto={[VAN1 + dx * 0.75, CORDON + 1.5, RESTO.frente + dz]}>
          <Globo desde={LLEGAN + k * 5} hasta={FIN_VOZ + COLA_FIN} arriba={<Estrellas tam={26} />} cola={30} tam={30}>
            {texto}
          </Globo>
        </Proyectado>
      ))}
      {LLAMADAS_RAMOS.map(([dx, dy], k) => (
        <Proyectado key={'lr' + k} punto={[VAN1 + dx, CORDON + 2.2 + dy, Z_CAMIONETA + 1.5]}>
          <Chip desde={T.cambiar + k * 6} hasta={FIN_VOZ + COLA_FIN} tam={28} color="#FFFFFF" fondo={VERDE}>📞 ¡Nuevo cliente!</Chip>
        </Proyectado>
      ))}
      <Proyectado punto={[VAN1, CORDON + 2.5, Z_CAMIONETA]}>
        <Etiqueta texto={UNO.nombre} desde={LLEGAN + 6} oro={T.cambiar} tam={40} extra={<span style={{fontWeight: 700}}>★ 4,9 · {nuevas ? cuenta : UNO.resenas}</span>} />
      </Proyectado>

      <AbsoluteFill style={{zIndex: 2}}>
        <Niebla alto={1.3} />
        <Hilo desde={T.cuadra + 10} hasta={T.la1 - 3} de={[290, 700]} a={icono(VAN1)} />
        <Hilo desde={T.cuadra + 13} hasta={T.la1 - 3} de={[790, 700]} a={icono(VAN2_A)} />
        <Aparece desde={T.cuadra + 6} hasta={T.la1 - 3} x={290} top={525}>
          <FichaHelado numero={1} nombre={UNO.nombre} nota={UNO.nota} resenas={UNO.resenas} categoria={CATEGORIA} color={ROJO} enfasis={0} ancho={430} />
        </Aparece>
        <Aparece desde={T.cuadra + 9} hasta={T.la1 - 3} x={790} top={525}>
          <FichaHelado numero={2} nombre={DOS.nombre} nota={DOS.nota} resenas={DOS.resenas} categoria={CATEGORIA} color={VERDE} enfasis={0} ancho={430} />
        </Aparece>
        <Aparece desde={T.la1 + 2} hasta={T.y2 - 3} x={540} top={540} escala={1.12} sacude={T.v23 + 1}>
          <FichaHelado numero={1} nombre={UNO.nombre} nota={UNO.nota} resenas={UNO.resenas} categoria={CATEGORIA} color={ROJO} enfasis={frame >= T.v23 ? sp(frame, T.v23, 10, 200) : 0} ancho={470} />
        </Aparece>
        <Aparece desde={T.y2 + 2} hasta={T.llega - 4} x={540} top={540} escala={1.12}>
          <FichaHelado numero={2} nombre={DOS.nombre} nota={DOS.nota} resenas={DOS.resenas} categoria={CATEGORIA} color={VERDE} enfasis={frame >= T.v600 ? sp(frame, T.v600, 10, 200) : 0} ancho={470} />
        </Aparece>
        <Aparece desde={T.ese} hasta={T.lo + 2} x={540} top={560} escala={1.12} sacude={T.ese + 2}>
          <FichaHelado numero={puesto} nombre={UNO.nombre} nota={UNO.nota} resenas={UNO.resenas} categoria={CATEGORIA} color={ROJO} enfasis={1} ancho={470} extra={<span style={{color: ROJO, fontWeight: 700}}> · puesto {puesto} en Google</span>} />
        </Aparece>

        <Reloj desde={RELOJ} cero={CERO} tics={TICS_RELOJ} top={1320} />
        <RankingGoogle desde={T.simplemente + 2} hasta={T.entonces2 - 4} tics={TICS} abajo={T.abajo} top={520} r={RANKING} />
        <TarjetaGrande desde={T.esto} hasta={T.termina - 8} top={640} alto={760} />
        <ToqueTarjeta desde={T.y20 - 2} toca={T.celular + 4} hasta={TEL2 - 2} local={UNO.nombre} />

        <Celu>
          <Telefono desde={T.busca - 4} hasta={T.entonces - 6}>
            <PantallaBusqueda escribe={[T.heladeria, T.enGoogle]} resultados={T.enGoogle + 4} ovalo={T.primero} toque={T.confianza + 4} baja={T.no11 - 2} nueve={T.no11 + 16} burbuja={T.mejor + 2} b={BUSQUEDA} />
          </Telefono>
          <Telefono desde={TEL2} hasta={T.que23 - 4}>
            <PantallaResena estrellas={TEL2 + 6} escribe={[TEL2 + 18, T.sencillo + 6]} publica={T.barato - 6} listo={T.barato} r={RESENA} />
          </Telefono>
        </Celu>

        <Titulares datos={{notas: N}} grupos={GRUPOS} f={f} top={300} />
        <Logo desde={T.finLaburo + 2} nfc={T.finLaburo + 8} top={300} escala={0.82} />
        <Comenta desde={T.pide} sigue={T.yPide} top={570} pildora={fin.pildora} bajada={fin.bajada} />
        <Confeti desde={T.pide + 1} y={620} />

        <Destello en={CERO} color="#E5483B" fuerza={0.35} />
        <Destello en={T.v600 + 2} color="#4ADE80" fuerza={0.25} />
        <Destello en={T.esto} color="#FFFFFF" fuerza={0.85} dura={12} />
      </AbsoluteFill>

      <Sequence from={INICIO} layout="none">
        <Audio src={staticFile(voz)} />
      </Sequence>
      <Sonidos />
    </AbsoluteFill>
  );
};
return {Video, duracion};
};

const reel = armar(datosVoz as unknown as Datos, 'electricista3d/colo/voz.wav', {pildora: 'Comentá NFC', bajada: 'y te cuento cómo.'});
export const Electricista3D = reel.Video;
export const DURACION_ELECTRICISTA3D = reel.duracion;
