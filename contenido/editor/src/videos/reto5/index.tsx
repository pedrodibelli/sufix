// "El trato · Día 5" (19/11/2026): qué pasó cuando prendió la campaña. Sigue al Día 4 ("mañana te cuento qué pasó
// cuando la prendí"). Contado de a poco y sin Mercado Pago ni la factura (../../../el-trato.md): la campaña que se prende,
// la web que se llena de visitas, las dos cosas que frenaban la compra (el envío y el botón escondido), el arreglo (envío
// gratis y la barra de Comprar fija, la de verdad), los pedidos que llegan, el ROAS de 2,6 (Pedro, 19/11: "para la gente
// que entienda"), el monotributo que bajó la barra y "mañana te cuento qué pasó cuando un video mío explotó". Pedro pidió
// (19/11) que sea "súper visual": ninguna toma más de ~1,5 s, la cámara que se acerca y se aleja y cambio de escena en
// cada frase. Copia de reto4 (el gancho, el "Día 5 de 47" y el cierre son los de la serie) con lo nuevo en capas5.tsx.
// Voz: MODELO=eleven_v4 TEMPO=1.15 PAUSA=0.42 node crudo-narrado.mjs reto5/cuerpo colo
//      node empalmar.mjs public/reto5/colo public/reto2/ini/colo:0-0 public/reto5/cuerpo/colo:0-8
// Lo que no va a git: node captura-panel/tienda.mjs celu (public/reto5/web-celu.png, con la franja de los medios de pago
// borrosa) y el reel de los dos QR (#53, 31/10) de ../Videos/Subidos/Instagram/ con
//      ffmpeg -ss 0 -t 7 -i "<#53 …>.mp4" -an -vf "scale=540:960,fps=30" -c:v libx264 -crf 20 -pix_fmt yuv420p public/reto5/v53.mp4
// Render: npx remotion render src/index-reto.ts reto-dia5 "../Videos/Por subir/TikTok/El trato - Día 5.mp4" --gl=angle --concurrency=4
// LLEVA es la ganancia real desde el 15/11 a la hora de subirlo (../../../el-trato.md); la voz no lo dice.
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {cargarFuente} from '../../coloz/marca';
import {Subtitulos} from '../../coloz/Subtitulos';
import {armarVoz, s, Sonidos, Voz, type Datos} from '../rev/comun';
import {PAPA, PEDRO, Recorte, type LookD, type PoseD, type V3} from '../reto/dibujo';
import {Casa, DIAS, ESCRITORIO, MESA, PLAN, SILLA_CUARTO, SILLA_PAPA, Y2, casillero, prepararReto, type CasaProps} from '../reto/casa';
import {Burbuja, Etiqueta, Golpe, Marcador, Monedas, Velo, sp, tramo} from '../reto/capas';
import {Ambiente, Camara, ab, crearCamara, mix, sombras, type Clave} from '../reto/toma-comun';
import {Negocios, VEREDA_Z, pintarCarteles, prepararZona, type Negocio} from '../reto2/zona';
import {Mapa} from '../reto4/capas4';
import {Baja, CeluHoy, CeluLargo, Compu5, Explota, Pedidos, Plano, Roas, SW, Ticket} from './capas5';
import datosVoz from '../../../public/reto5/colo/datos.json';

const DIA = 5;
const DE = 47;
// La ganancia real desde el 15/11, en dólares, a la hora de subirlo (../../../el-trato.md)
const LLEVA = 68; // 19/11 a las 13 h: 72 al cierre del 17/11, Día 4 −20 (con el monotributo), hoy +16
const MONOTRIBUTO = 38; // $59.537 a $1.550
const QUEDAN = 43;
const VISITAS = 429; // los clics a la web de los primeros días de la campaña (20 al 25/10)

// La cuadra con los rubros de los pedidos que llegaron por la web (sin nombres)
const NEG5: Negocio[] = [
  {x: 6.6, nombre: 'PIZZERÍA', emoji: '🍕', pared: '#B5533F', toldo: '#E8E1D0', cartel: '#7A2E22'},
  {x: 10.4, nombre: 'ROPA', emoji: '👗', pared: '#7A4E8A', toldo: '#F1E6F4', cartel: '#4A2A57'},
  {x: 14.2, nombre: 'VETERINARIA', emoji: '🐾', pared: '#3F7A5E', toldo: '#E9F1EC', cartel: '#1F4A36'},
  {x: 18.0, nombre: 'CAFÉ', emoji: '☕', pared: '#6B4A33', toldo: '#3E8E5A', cartel: '#3A261A'},
];

const ROJO = '#D63A2F';
const VERDE = '#4ADE80';

const crear = (datos: Datos) => {
  const V = armarVoz(datos, 3);
  const T = {
    tresmil1: V.dice(0, '3.000'),
    antes: V.dice(0, 'antes') - 2,
    sino: V.dice(0, 'Si') - 2,
    manda: V.dice(0, 'manda'),
    dia: V.nota(1) - 2, // "Día 5 de 47"
    de0: V.dice(1, 'de') - 2,
    yhoy: V.dice(1, 'Y') - 2,
    que1: V.dice(1, 'qué') - 2,
    prendi1: V.dice(1, 'prendí'),
    n2: V.nota(2) - 2, // "La prendí, y la web se empezó a llenar de visitas de todo el país."
    prendi2: V.dice(2, 'prendí'),
    web: V.dice(2, 'web'),
    llenar: V.dice(2, 'llenar'),
    visitas: V.dice(2, 'visitas'),
    todo: V.dice(2, 'todo') - 2,
    n3: V.nota(3) - 2, // "Mirando qué hacía cada uno, me di cuenta de dos cosas que frenaban la compra. El envío, y que el botón…"
    cada: V.dice(3, 'cada'),
    dos: V.dice(3, 'dos'),
    frenaban: V.dice(3, 'frenaban'),
    envio3: V.dice(3, 'envío'),
    boton3: V.dice(3, 'botón'),
    escondido: V.dice(3, 'escondido'),
    n4: V.nota(4) - 2, // "Así que hice el envío gratis, y dejé el botón siempre a la vista."
    envio4: V.dice(4, 'envío'),
    gratis: V.dice(4, 'gratis'),
    deje: V.dice(4, 'dejé'),
    siempre: V.dice(4, 'siempre'),
    vista: V.dice(4, 'vista'),
    n5: V.nota(5) - 2, // "Y empezaron a llegar pedidos de locales que nunca había visto."
    pedidos: V.dice(5, 'pedidos'),
    locales: V.dice(5, 'locales'),
    nunca: V.dice(5, 'nunca'),
    n6: V.nota(6) - 2, // "La campaña cerró con un ROAS de 2,6. O sea, por cada peso que puse en anuncios, vendí 2,6."
    roas: V.dice(6, 'ROAS'),
    dosseis: V.dice(6, '2,6'),
    peso: V.dice(6, 'peso'),
    anuncios: V.dice(6, 'anuncios'),
    vendi: V.dice(6, 'vendí'),
    dosseis2: V.dice(6, '2,6', 1),
    n7: V.nota(7) - 2, // "Ah, y si ves que bajó la plata, es porque tuve que pagar el monotributo."
    bajo: V.dice(7, 'bajó'),
    monotributo: V.dice(7, 'monotributo'),
    manana: V.nota(8) - 2, // "Mañana te cuento qué pasó cuando un video mío explotó."
    video: V.dice(8, 'video'),
    exploto: V.dice(8, 'explotó'),
    me: V.nota(9) - 2,
    cuarentaytres: V.dice(9, '43'),
    llego: V.dice(9, 'Llego') - 2, // "¿Llego o no llego?"
  };
  const FIN = V.duracion + 26;
  const E = ESCRITORIO;
  const MONITOR: V3 = [-0.5, Y2 + 1.16, -1.5];
  const FIESTA: V3 = [-0.3, Y2, 0.35];
  const ENERO: V3 = mix([PLAN[0], PLAN[1], PLAN[2]], casillero(DIAS - 1), 0.82);
  const PANTALLA: V3 = [E[0], Y2 + 1.16, E[2] - 0.18];

  // ---------- las escenas 2D (una grande a la vez) ----------
  const COMPU: [number, number] = [T.que1 + 2, T.todo + 6];
  const MAPA: [number, number] = [T.todo, T.n3 + 4];
  const MIRAN: [number, number] = [T.n3 + 2, T.envio3 - 1];
  const TICKET1: [number, number] = [T.envio3 - 3, T.boton3 - 1];
  const LARGO: [number, number] = [T.boton3 - 3, T.n4 + 1];
  const TICKET2: [number, number] = [T.n4 - 1, T.deje - 1];
  const HOY: [number, number] = [T.deje - 3, T.n5 + 1];
  const PEDIDOS: [number, number] = [T.n5 - 1, T.n6 + 1];
  const ROAS: [number, number] = [T.n6 - 1, T.n7 + 1];
  const BAJA: [number, number] = [T.n7 - 1, T.manana + 1];
  const VIDEO: [number, number] = [T.manana - 1, T.me + 6];
  const ESCENAS = [COMPU, MAPA, MIRAN, TICKET1, LARGO, TICKET2, HOY, PEDIDOS, ROAS, BAJA, VIDEO];
  const LLEGAN = [T.pedidos, T.locales, T.nunca];

  // ---------- el viaje de la cámara 3D (atrás de las escenas, oscurecido): nunca quieta ----------
  const CLAVES: Clave[] = [
    // El gancho fijo de la serie, igual que el Día 4
    {f: 0, mov: 0, p: [0.3, Y2 + 1.5, 3.75], p2: [0.2, Y2 + 1.49, 3.5], t: [-0.3, Y2 + 1.46, 0.35], fov: ab(30, 1.32)},
    {f: T.tresmil1 + 6, mov: 6, p: [0.05, Y2 + 1.5, 3.05], p2: [0.0, Y2 + 1.5, 2.9], t: [-0.3, Y2 + 1.5, 0.35], fov: ab(30, 1.32)},
    {f: T.antes + 9, mov: 10, p: [0.8, Y2 + 1.5, 0.3], p2: [0.82, Y2 + 1.44, -0.1], t: ENERO, fov: ab(21)},
    {f: T.sino + 12, mov: 14, p: [-0.15, 1.52, 4.7], p2: [-0.3, 1.48, 4.45], t: [-0.5, 1.22, 1.05], fov: ab(32), arco: [0, 0, 1.2]},
    {f: T.manda + 6, mov: 6, p: [-0.42, 1.5, 3.55], p2: [-0.46, 1.5, 3.4], t: [-0.5, 1.34, 1.05], fov: ab(32)},
    // "Día 5 de 47": sale de la casa para atrás y cae el contador
    {f: T.dia + 13, mov: 14, p: [0, 4.6, 15.2], p2: [0, 4.4, 13.3], t: [0, 5.9, 0], fov: 38},
    // "y hoy te cuento": vuelve a Pedro
    {f: T.yhoy + 12, mov: 13, p: [-0.95, Y2 + 1.5, 3.5], p2: [-0.7, Y2 + 1.48, 3.1], t: [-0.3, Y2 + 1.46, 0.35], fov: ab(30, 1.32)},
    // "qué pasó cuando prendí la campaña": entra a la compu del cuarto (de ahí sale la compu grande)
    {f: T.que1 + 10, mov: 12, p: [0.5, Y2 + 1.42, -0.35], p2: [0.42, Y2 + 1.4, -0.48], t: MONITOR, fov: ab(34), arco: [0, 0.6, 1.5]},
    // "la web se empezó a llenar": atrás, el cuarto que se abre
    {f: T.web + 12, mov: 18, p: [1.0, Y2 + 1.6, 0.75], p2: [1.25, Y2 + 1.75, 1.3], t: [-0.45, Y2 + 1.1, -1.35], fov: ab(36)},
    // "de todo el país": sube muy alto (adelante va el mapa)
    {f: T.todo + 8, mov: 14, p: [11, 15, 25], p2: [11, 18, 29], t: [11, 0, 0], fov: 60},
    // "mirando qué hacía cada uno": baja a la cuadra y la recorre
    {f: T.n3 + 12, mov: 14, p: [5.6, 1.45, 7.3], p2: [9.6, 1.45, 7.3], t: [5.4, 1.0, VEREDA_Z], t2: [9.4, 1.0, VEREDA_Z], fov: 50, arco: [0, 4, 4]},
    // "el envío": la casa de costado
    {f: T.envio3 + 6, mov: 12, p: [-6.5, 4.2, 10.5], p2: [-5.8, 4.6, 11.5], t: [0, 2.6, 0], fov: 48},
    // "el botón… escondido": toda la cuadra desde arriba
    {f: T.boton3 + 6, mov: 12, p: [2.2, 6.6, 13.8], p2: [2.8, 7.6, 14.8], t: [10.45, 3.0, 0.78], fov: 70},
    // "así que hice el envío gratis": vuelve al cuarto por arriba
    {f: T.n4 + 12, mov: 14, p: [1.25, Y2 + 1.85, 2.1], p2: [1.05, Y2 + 1.8, 1.7], t: [-0.5, Y2 + 1.2, -1.3], fov: ab(38), arco: [0, 5, 4]},
    // "y empezaron a llegar pedidos": la cuadra de frente, los locales se prenden dorados
    {f: T.n5 + 12, mov: 14, p: [6.5, 2.4, 9.6], p2: [12.5, 2.3, 9.2], t: [7.5, 1.5, 0.4], t2: [13.0, 1.5, 0.4], fov: 56, arco: [0, 3, 3]},
    // "la campaña cerró con un ROAS": sube por arriba de todo
    {f: T.n6 + 12, mov: 16, p: [6, 12, 20], p2: [2, 13.5, 22], t: [8, 0, 0], fov: 55},
    // "ah, y si ves que bajó la plata": baja a la casa de costado
    {f: T.n7 + 10, mov: 14, p: [-6.2, 3.4, 8.8], p2: [-5.4, 3.2, 9.6], t: [0, 2.4, 0], fov: 46},
    // "mañana te cuento": vuelve a la compu
    {f: T.manana + 12, mov: 14, p: [0.45, Y2 + 1.41, -0.42], p2: [0.38, Y2 + 1.39, -0.55], t: MONITOR, fov: ab(33), arco: [0, 4, 4]},
    // "me quedan 43 días": sale de la casa
    {f: T.me + 24, mov: 24, p: [0, 4.6, 15], p2: [0, 4.5, 14.1], t: [0, 5.9, 0], fov: 38},
  ];
  const {camara, proy} = crearCamara(CLAVES, FIN + 30);
  const SALE = T.me;

  // ---------- quién está y cómo ----------
  type Actor = {look: LookD; pos: V3; pose: PoseD; alto?: number};
  const habla = (f: number) => 0.25 + Math.abs(Math.sin(f * 0.85)) * 0.75;
  const tecleo = (f: number, k = 0): [number, number] => [0.7, -2.3 + Math.sin(f * 1.3 + k * 2) * 0.1];
  const pedro = (f: number): Actor => {
    const escritorio: Actor = {look: PEDRO, pos: SILLA_CUARTO, pose: {sentado: true, espalda: true, brazoI: tecleo(f), brazoD: tecleo(f, 1), inclina: Math.sin(f * 0.2) * 0.03}};
    const parado = (pose: PoseD): Actor => ({look: PEDRO, pos: FIESTA, pose, alto: 2048});
    if (f < T.que1 + 4) {
      const gesto = Math.sin(f * 0.4);
      if (f < T.tresmil1 - 2) return parado({boca: 'habla', abre: habla(f), cejas: -0.6, brazoD: [2.0 + gesto * 0.12, 0.9], brazoI: [0.25, -0.3], inclina: gesto * 0.03});
      if (f < T.antes + 6) return parado({boca: 'grande', ojos: 'grandes', cejas: 0.8, brazoI: [2.2, 0.4], brazoD: [2.2, 0.4], estira: Math.max(0, 1 - (f - T.tresmil1) / 6) * 0.7});
      if (f >= T.yhoy) return parado({boca: 'habla', abre: habla(f), cejas: -0.3, brazoD: [2.3 + gesto * 0.08, 0.5], dedo: 'D', brazoI: [0.25, -0.3], inclina: gesto * 0.03, estira: Math.max(0, 1 - (f - T.yhoy - 10) / 6) * 0.4});
      return parado({boca: 'habla', abre: habla(f), cejas: 0.1 + gesto * 0.2, brazoD: [1.1 + gesto * 0.25, 0.9], brazoI: [0.25, -0.3], inclina: gesto * 0.03});
    }
    return escritorio;
  };
  const papa = (f: number): Actor | null =>
    f >= T.sino - 8 && f < T.yhoy + 8
      ? {look: PAPA, pos: [-0.5, 0, 1.05], pose: {cruzados: true, sube: 1, mira: [0, 1], cejas: -0.8, boca: f >= T.manda ? 'mueca' : 'seria', inclina: f >= T.manda ? -0.1 : 0}, alto: 2048}
      : f < SALE + 14
        ? {look: PAPA, pos: SILLA_PAPA, pose: {sentado: true, giro: 0.3, boca: 'seria', cejas: -0.2, brazoD: [0.3, -0.6], brazoI: [0.3, -0.6], mira: [0, -0.5]}}
        : null;
  const casa = (f: number): CasaProps => {
    const apaga = tramo(f, SALE + 8, SALE + 22);
    const fuera = tramo(f, T.dia + 2, T.dia + 12) * (1 - tramo(f, T.yhoy, T.yhoy + 8));
    return {
      frame: f,
      hora: 10.4 + f * 0.0004,
      hojas: 2,
      circulo: 1,
      abajo: f < SALE ? 0.8 : 0.8 * (1 - apaga),
      arriba: f >= SALE ? 1 + apaga * 0.5 : 1 + fuera * 0.4,
      placas: 0,
      plan: 1,
      dia: DIA,
      corre: DIA - 1,
      pantalla: f >= T.que1 - 4 && f < T.me + 30 ? 'web' : 'pantalla',
      resplandor: f >= SALE ? 0.3 + apaga * 0.7 : fuera * 0.7,
    };
  };
  // los locales se prenden dorados con cada pedido (y quedan así)
  const oro = (f: number) => [0, 1, 2, 3].map((k) => (k < 3 ? tramo(f, LLEGAN[k], LLEGAN[k] + 8) : 0));
  const Mundo: React.FC = () => {
    const frame = useCurrentFrame();
    const c = camara(frame);
    const props = casa(frame);
    const ab2 = props.abajo ?? 1;
    const ar = props.arriba ?? 1;
    const gente = [papa(frame), pedro(frame)].filter(Boolean) as Actor[];
    return (
      <>
        <Ambiente fondo="#070B1C" niebla={0} />
        <Camara c={c} />
        <hemisphereLight args={['#8FA2E8', '#1a1a26', 0.42]} />
        <directionalLight position={[3, 10, 9]} intensity={0.55} color="#B9C8FF" {...sombras(4096)} shadow-camera-left={-8} shadow-camera-right={8} shadow-camera-top={9} shadow-camera-bottom={-3} shadow-camera-near={1} shadow-camera-far={40} />
        <pointLight position={[MESA[0], 1.6, MESA[2]]} color="#FFC37A" intensity={9 * ab2} distance={9} decay={1.5} />
        <pointLight position={[MESA[0], 1.9, 1.4]} color="#FFD7A6" intensity={3.5 * ab2} distance={8} decay={1.6} />
        <pointLight position={[E[0], Y2 + 1.2, E[2] + 0.35]} color="#9DB8FF" intensity={3.2 * ar} distance={6} decay={1.5} />
        <pointLight position={[E[0] + 0.3, Y2 + 1.9, 0.6]} color="#FFCF8A" intensity={5.5 * ar} distance={8} decay={1.5} />
        <Casa {...props} />
        <Negocios frame={frame} oro={oro(frame)} lista={NEG5} prefijo="cartel5_" />
        {gente.map((a, k) => (
          <Recorte key={k} look={a.look} pose={a.pose} pos={a.pos} mira={c.p} alto={a.alto} />
        ))}
      </>
    );
  };

  // ---------- lo 2D ----------
  const ms = (f: number) => (f / 30) * 1000;
  // sin "tengo que ganar 3.000 dólares" (va de título), ni "Día 5 de 47" (el contador), ni el final
  // ni "ROAS" ni "2,6" mientras están escritos enormes
  const ENORMES = ['roas', '26'];
  const PALABRAS = V.subtitulos().filter((w) => w.startMs >= ms(T.antes + 1) && w.startMs < ms(T.me) && !(w.startMs >= ms(T.dia - 1) && w.startMs < ms(T.yhoy + 1)) && !(w.startMs >= ms(T.n6) && w.startMs < ms(T.n7) && ENORMES.includes(w.text.toLowerCase().replace(/[^a-z0-9]/g, ''))));
  const CLAVES_SUB = ['enero', 'papá', 'trabajar', 'campaña', 'visitas', 'país', 'cada', 'frenaban', 'envío', 'escondido', 'gratis', 'vista', 'pedidos', 'nunca', 'ROAS', 'peso', 'vendí', 'plata', 'monotributo', 'explotó'];
  const SONIDOS: [number, string, number][] = [
    // el gancho y el "Día N", igual que en toda la serie
    [0, 'vine-boom', 0.1],
    [T.tresmil1 - 2, 'cha-ching', 0.1],
    [T.tresmil1, 'punch', 0.09],
    [T.antes, 'whip', 0.11],
    [T.antes + 10, 'tun', 0.12],
    [T.sino - 2, 'woosh-grave', 0.14],
    [T.manda, 'tun', 0.12],
    [T.dia - 2, 'whoosh', 0.14],
    [T.dia + 2, 'vine-boom', 0.1],
    [T.de0, 'pop', 0.12],
    [T.dia + 10, 'ding', 0.08],
    [T.yhoy - 2, 'woosh-grave', 0.11],
    // lo de hoy: uno por cambio de escena (sin repetir dos seguidos) y uno por momento importante
    [COMPU[0], 'whoosh', 0.13],
    [T.prendi1 - 1, 'mouse-click', 0.16],
    [T.prendi1 + 1, 'vine-boom', 0.08],
    [T.web - 2, 'whip', 0.1],
    [T.llenar, 'pop', 0.1],
    [MAPA[0], 'woosh-grave', 0.12],
    [MIRAN[0], 'whip', 0.11],
    [T.frenaban, 'tun', 0.11],
    [TICKET1[0], 'whoosh', 0.12],
    [T.envio3 + 2, 'record-scratch', 0.07],
    [LARGO[0], 'whip', 0.11],
    [T.escondido, 'tun', 0.1],
    [TICKET2[0], 'woosh-grave', 0.11],
    [T.gratis, 'punch', 0.1],
    [T.gratis + 2, 'ding', 0.08],
    [HOY[0], 'whoosh', 0.12],
    [T.siempre, 'pop', 0.1],
    [PEDIDOS[0], 'whip', 0.11],
    [LLEGAN[0], 'cha-ching', 0.09],
    [LLEGAN[1], 'pop', 0.1],
    [LLEGAN[2], 'cha-ching', 0.09],
    [ROAS[0], 'woosh-grave', 0.12],
    [T.roas, 'vine-boom', 0.09],
    [T.dosseis + 12, 'ding', 0.09],
    [T.peso, 'pop', 0.1],
    [T.vendi, 'cha-ching', 0.1],
    [BAJA[0], 'whoosh', 0.12],
    [T.bajo, 'price-is-right-fail', 0.05],
    [T.monotributo - 6, 'page-turn', 0.1],
    [T.monotributo + 4, 'punch', 0.08],
    [VIDEO[0], 'whip', 0.11],
    [T.exploto, 'vine-boom', 0.12],
    [T.exploto + 1, 'shocking', 0.07],
    // el final, igual que en toda la serie
    [T.me, 'whoosh', 0.16],
    [T.me + 24, 'vine-boom', 0.11],
    [T.me + 26, 'ding', 0.1],
    [Math.max(T.cuarentaytres + 8, T.me + 42), 'pop', 0.13],
    [T.llego, 'whip', 0.1],
    [T.llego + 3, 'tun', 0.12],
  ];

  const Componente: React.FC = () => {
    cargarFuente();
    const frame = useCurrentFrame();
    const [listo, setListo] = useState(false);
    const [espera] = useState(() => delayRender('reto 5: texturas'));
    useEffect(() => {
      prepararReto().then(() => {
        prepararZona();
        pintarCarteles(NEG5, 'cartel5_');
        setListo(true);
        continueRender(espera);
      });
    }, [espera]);
    if (!listo) return <AbsoluteFill style={{backgroundColor: '#070B1C'}} />;
    const c = camara(frame);
    const origen = proy(frame, PANTALLA);
    const anchoPantalla = Math.abs(proy(frame, [PANTALLA[0] + 0.375, PANTALLA[1], PANTALLA[2]])[0] - proy(frame, [PANTALLA[0] - 0.375, PANTALLA[1], PANTALLA[2]])[0]);
    // detrás de las escenas, la toma se oscurece (menos en los pedidos: se ven los locales que se prenden)
    const enEscena = tramo(frame, COMPU[0], COMPU[0] + 10) * (1 - tramo(frame, VIDEO[1] - 8, VIDEO[1]));
    const tapa = enEscena * (frame >= PEDIDOS[0] + 6 && frame < PEDIDOS[1] - 6 ? 0.45 : 1);
    return (
      <AbsoluteFill style={{backgroundColor: '#070B1C'}}>
        <AbsoluteFill style={{filter: c.mueve > 0.05 || tapa > 0 ? `blur(${(c.mueve * 5 + tapa * 3).toFixed(2)}px)` : undefined}}>
          <ThreeCanvas width={1080} height={1920} shadows="soft" camera={{fov: 30, near: 0.05, far: 160, position: [0, 2, 6]}} gl={{antialias: true}}>
            <Mundo />
          </ThreeCanvas>
        </AbsoluteFill>
        <AbsoluteFill style={{background: `rgba(6,5,10,${(0.5 * tapa).toFixed(3)})`}} />
        <Velo fuerza={1} />

        {/* el gancho, cuadro 0: la frase de título y el número en verde ya puestos (es la portada) */}
        <Monedas desde={T.tresmil1} hasta={T.antes + 4} p={[540, 760]} n={16} />
        {frame < T.antes + 4 ? (
          <AbsoluteFill style={{opacity: 1 - tramo(frame, T.antes, T.antes + 4)}}>
            <Golpe desde={-30} hasta={T.antes + 4} top={318} tam={118} giro={-2}>Tengo que ganar</Golpe>
            <AbsoluteFill style={{transformOrigin: '540px 560px', scale: String(1 + 0.2 * Math.max(0, 1 - Math.abs(frame - T.tresmil1 - 1) / 6))}}>
              <Golpe desde={-30} hasta={T.antes + 4} top={440} tam={250} color={VERDE} giro={-4}>USD 3.000</Golpe>
            </AbsoluteFill>
          </AbsoluteFill>
        ) : null}

        {/* "Día 5 de 47": el contador con lo que lleva, sobre la casa de afuera */}
        {frame >= T.dia && frame < T.yhoy + 4 ? (
          <AbsoluteFill style={{opacity: 1 - tramo(frame, T.yhoy - 4, T.yhoy + 3)}}>
            <Marcador desde={T.dia + 2} dia={DIA} meta="3.000" de={DE} deDesde={T.de0} lleva={LLEVA} />
          </AbsoluteFill>
        ) : null}

        {frame >= T.antes + 9 && frame < T.sino + 6
          ? (() => {
              const [x, y] = proy(frame, casillero(DIAS - 1));
              const e = sp(frame, T.antes + 9, 9, 240);
              const r = 92 * (2 - e) + Math.sin(frame * 0.5) * 4;
              return <div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', border: `14px solid ${ROJO}`, boxSizing: 'border-box', boxShadow: '0 0 0 6px #0E0E0C, inset 0 0 0 6px #0E0E0C', opacity: Math.min(1, e * 2)}} />;
            })()
          : null}
        <Burbuja desde={T.manda - 2} hasta={T.dia + 2} p={proy(frame, [-0.5, 1.4, 1.05])} tam={110} dx={300} dy={-40}>💼</Burbuja>

        {/* "qué pasó cuando prendí la campaña": la compu sale del monitor, se prende la campaña y la web se llena */}
        <Compu5
          desde={COMPU[0]}
          hasta={COMPU[1]}
          origen={origen}
          origenEsc={Math.max(0.15, Math.min(2.5, anchoPantalla / SW))}
          t={{prende: T.prendi1, prende2: T.prendi2, web: T.web - 1, llena: T.llenar, lleno: T.visitas + 12, sale: T.todo + 6}}
          visitas={VISITAS}
        />

        {/* "de todo el país": Argentina se llena de puntos desde Don Torcuato */}
        <Plano desde={MAPA[0]} hasta={MAPA[1]} entra="zoom" sale="izq" claves={[{f: MAPA[0] + 30, z: 1.12, y: 60}]}>
          <Mapa desde={MAPA[0]} hasta={MAPA[1] + 20} barrio={MAPA[0]} miles={MAPA[0] + 2} resenas={99999} />
        </Plano>

        {/* "mirando qué hacía cada uno… dos cosas que frenaban la compra": la gente entra a la web y se va */}
        <Plano desde={MIRAN[0]} hasta={MIRAN[1]} entra="der" sale="izq" claves={[{f: T.cada + 6, z: 1.12, y: 40}, {f: T.dos + 4, z: 0.96, y: 0}, {f: T.frenaban + 6, z: 1.06, r: -2}]}>
          <CeluLargo gente={MIRAN[0] + 4} baja={99999} llega={100000} busca={99999} />
          <Etiqueta desde={T.dos} hasta={MIRAN[1] + 30} p={[300, 420]} tam={84} fondo={ROJO} color="#FFFFFF" dy={0} giro={-8}>1</Etiqueta>
          <Etiqueta desde={T.dos + 5} hasta={MIRAN[1] + 30} p={[780, 420]} tam={84} fondo={ROJO} color="#FFFFFF" dy={0} giro={8}>2</Etiqueta>
        </Plano>

        {/* "el envío": el ticket, con el envío marcado */}
        <Plano desde={TICKET1[0]} hasta={TICKET1[1]} entra="izq" sale="der" claves={[{f: T.envio3 + 8, z: 1.08, y: 40}]}>
          <Ticket marca={T.envio3 + 1} />
          <Etiqueta desde={TICKET1[0] + 2} hasta={TICKET1[1] + 30} p={[175, 520]} tam={84} fondo={ROJO} color="#FFFFFF" dy={0} giro={-8}>1</Etiqueta>
        </Plano>

        {/* "y que el botón de comprar quedaba escondido": la web larga, la lupa lo busca, aparece al final */}
        <Plano desde={LARGO[0]} hasta={LARGO[1]} entra="der" sale="izq" claves={[{f: T.escondido + 8, z: 1.1, y: 120}]}>
          <CeluLargo gente={-999} baja={T.boton3 + 2} llega={T.escondido + 8} busca={T.boton3 + 4} />
          <Etiqueta desde={LARGO[0] + 2} hasta={LARGO[1] + 30} p={[300, 360]} tam={84} fondo={ROJO} color="#FFFFFF" dy={0} giro={-8}>2</Etiqueta>
        </Plano>

        {/* "así que hice el envío gratis": se tacha y cae el sello */}
        <Plano desde={TICKET2[0]} hasta={TICKET2[1]} entra="izq" sale="zoom" claves={[{f: T.gratis + 6, z: 1.1, y: 40}]}>
          <Ticket marca={-99} tacha={T.envio4} gratis={T.gratis} />
        </Plano>

        {/* "y dejé el botón siempre a la vista": la tienda de hoy en el celu, con la barra de Comprar fija */}
        <Plano desde={HOY[0]} hasta={HOY[1]} entra="zoom" sale="abajo" claves={[{f: T.siempre + 4, z: 1.18, y: 300}]}>
          <CeluHoy marca={T.siempre} />
        </Plano>

        {/* "y empezaron a llegar pedidos de locales que nunca había visto" */}
        <Plano desde={PEDIDOS[0]} hasta={PEDIDOS[1]} entra="abajo" sale="zoom" claves={[{f: LLEGAN[1], z: 1.08, y: 60}, {f: LLEGAN[2] + 8, z: 1.16, y: 120}]}>
          <Pedidos llegan={LLEGAN} />
        </Plano>

        {/* el ROAS */}
        <Plano desde={ROAS[0]} hasta={ROAS[1]} entra="zoom" sale="der" claves={[{f: T.dosseis + 10, z: 1.1, y: -60}, {f: T.peso, z: 0.94, y: 40}, {f: T.vendi + 10, z: 1.04, x: 60, y: 120}]}>
          <Roas titulo={T.roas - 2} numero={T.dosseis} peso={T.peso} vendi={T.vendi} />
          <Monedas desde={T.dosseis2} hasta={ROAS[1]} p={[760, 1250]} n={8} />
        </Plano>

        {/* "ah, y si ves que bajó la plata… el monotributo" */}
        <Plano desde={BAJA[0]} hasta={BAJA[1]} entra="izq" sale="abajo" claves={[{f: T.bajo + 4, z: 1.14, y: -40}, {f: T.monotributo, z: 1.04, y: 140}]}>
          <Baja antes={LLEVA + MONOTRIBUTO} despues={LLEVA} baja={T.bajo} recibo={T.monotributo - 8} />
        </Plano>

        {/* "mañana te cuento qué pasó cuando un video mío explotó" */}
        <Plano desde={VIDEO[0]} hasta={VIDEO[1]} entra="abajo" sale="zoom" claves={[{f: T.video, z: 1.1, y: 80}, {f: T.exploto + 4, z: 0.92}]}>
          <Explota desde={VIDEO[0]} sube={T.video - 6} boom={T.exploto} />
        </Plano>

        {/* el final */}
        <Marcador desde={T.me + 26} dia={DIA} meta="3.000" de={DE} deDesde={T.me + 34} lleva={LLEVA} />
        <Etiqueta desde={Math.max(T.cuarentaytres + 8, T.me + 42)} hasta={FIN + 60} p={[540, 900]} tam={64} fondo={ROJO} color="#FFFFFF" dy={0} giro={-3}>Quedan {QUEDAN} días</Etiqueta>
        <Golpe desde={T.llego} hasta={FIN + 60} top={1060} tam={164} giro={-2}>¿Llego o no llego?</Golpe>

        <Subtitulos
          palabras={PALABRAS}
          doradas={CLAVES_SUB}
          y={1440}
          alturas={[
            {desde: s(T.antes), hasta: s(T.sino), y: 1560},
            {desde: s(T.sino), hasta: s(T.dia), y: 420},
            {desde: s(T.yhoy), hasta: s(COMPU[0]), y: 400},
            {desde: s(COMPU[0]), hasta: s(MAPA[0]), y: 1580},
            {desde: s(MAPA[0]), hasta: s(MAPA[1]), y: 1660},
            {desde: s(MIRAN[0]), hasta: s(TICKET1[0]), y: 1560},
            {desde: s(TICKET1[0]), hasta: s(LARGO[0]), y: 1380},
            {desde: s(LARGO[0]), hasta: s(TICKET2[0]), y: 1560},
            {desde: s(TICKET2[0]), hasta: s(HOY[0]), y: 1380},
            {desde: s(HOY[0]), hasta: s(PEDIDOS[0]), y: 1590},
            {desde: s(PEDIDOS[0]), hasta: s(ROAS[0]), y: 1590},
            {desde: s(ROAS[0]), hasta: s(BAJA[0]), y: 1690},
            {desde: s(BAJA[0]), hasta: s(VIDEO[0]), y: 1500},
            {desde: s(VIDEO[0]), hasta: s(T.me), y: 1560},
          ]}
        />
        <Voz src="reto5/colo/voz.wav" inicio={V.inicio} />
        <Sonidos lista={SONIDOS} />
      </AbsoluteFill>
    );
  };
  return {Componente, duracion: FIN / 30, ESCENAS};
};

const dia5 = crear(datosVoz as Datos);
export const RetoDia5 = dia5.Componente;
export const DURACION_RETO_DIA5 = dia5.duracion;
