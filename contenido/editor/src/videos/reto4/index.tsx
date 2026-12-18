// "El trato · Día 4" (18/11/2026): cómo empezó a vender sin salir de su cuarto. Pedro pidió contarlo de a poco (la web
// para que compren de cualquier provincia, con envío gratis, y la campaña de anuncios para que la conozcan; lo que pasó
// cuando la prendió va mañana) y sin Mercado Pago ni la factura (../../../el-trato.md). Copia de reto3 (la casa, la
// cuadra, la toma única) con lo nuevo en capas4.tsx: el mapa de Argentina, la tienda grabada de hoy en un celular
// (captura-panel/tienda.mjs tira) y, desde "la web sola no alcanza", la computadora de Pedro (Pedro, 18/11: la versión
// con un local "MI WEB" en la cuadra no tenía sentido): sale del monitor de la casa con la tienda y las visitas en 0,
// pasa al Administrador de anuncios (la campaña, el público), de ahí salen los dos anuncios de verdad y se prende. Con las reglas del 17/11
// (editor/CLAUDE.md → "Lo que vende" y "Movimiento"): menos sonidos, curvas nuevas, una cosa grande a la vez y -14 LUFS.
// Voz: MODELO=eleven_v4 TEMPO=1.15 PAUSA=0.42 node crudo-narrado.mjs reto4/cuerpo colo
//      node empalmar.mjs public/reto4/colo public/reto2/ini/colo:0-0 public/reto4/cuerpo/colo:0-8
// Lo que no va a git: node captura-panel/tienda.mjs tira y compu (public/reto4/web-tira.png y web-compu.png) y los dos anuncios, de ../Videos/Anuncios/Dueños/
//      con ffmpeg -ss 0 -t 8 -i "<#67 Ponela en tu mostrador | Dos restaurantes>.mp4" -an -vf "scale=540:960,fps=30" -c:v libx264 -crf 20 -pix_fmt yuv420p public/reto4/<ad67 | addr>.mp4
// Render: npx remotion render src/index-reto.ts reto-dia4 "../Videos/Por subir/TikTok/El trato - Día 4.mp4" --gl=angle --concurrency=4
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
import {Ambiente, Camara, ab, crearCamara, lim, mix, sombras, type Clave} from '../reto/toma-comun';
import {Negocios, SUELO, VEREDA_Z, pintarCarteles, prepararZona, type Negocio} from '../reto2/zona';
import {Anuncio, Celu, Compu, DESTINO, Mapa, RANURAS, RANURA_ESC, SW, WebHoy, enMapa} from './capas4';
import datosVoz from '../../../public/reto4/colo/datos.json';

const DIA = 4;
const DE = 47;
// La ganancia real desde el 15/11, en dólares, a la hora de subirlo (../../../el-trato.md)
const LLEVA = 89; // 18/11 a la tarde: 72 al cierre del 17/11 + 1 guía (25,41) − US$ 7,95 de Meta
const QUEDAN = 44;

// La cuadra del Día 3
const NEG4: Negocio[] = [
  {x: 6.6, nombre: 'RESTAURANTE', emoji: '🍝', pared: '#8A3B3B', toldo: '#E8E1D0', cartel: '#5A2020'},
  {x: 10.4, nombre: 'FARMACIA', emoji: '💊', pared: '#3F7A5E', toldo: '#E9F1EC', cartel: '#1F4A36'},
  {x: 14.2, nombre: 'PIZZERÍA', emoji: '🍕', pared: '#B5533F', toldo: '#E8E1D0', cartel: '#7A2E22'},
  {x: 18.0, nombre: 'CAFÉ', emoji: '☕', pared: '#6B4A33', toldo: '#3E8E5A', cartel: '#3A261A'},
];
const SIN_ORO = [0, 0, 0, 0];

const ROJO = '#D63A2F';
const VERDE = '#4ADE80';

const crear = (datos: Datos) => {
  const V = armarVoz(datos, 3);
  const T = {
    tresmil1: V.dice(0, '3.000'),
    antes: V.dice(0, 'antes') - 2,
    sino: V.dice(0, 'Si') - 2,
    manda: V.dice(0, 'manda'),
    dia: V.nota(1) - 2, // "Día 4 de 47"
    de0: V.dice(1, 'de') - 2,
    yhoy: V.dice(1, 'Y') - 2,
    empece: V.dice(1, 'empecé') - 2,
    cuarto1: V.dice(1, 'cuarto'),
    n2: V.nota(2) - 2, // "Caminando llegaba hasta mi barrio. Pero en el resto del país hay miles de negocios…"
    barrio: V.dice(2, 'barrio'),
    pero2: V.dice(2, 'Pero') - 2,
    pais: V.dice(2, 'país'),
    miles: V.dice(2, 'miles') - 2,
    resenas: V.dice(2, 'reseñas'),
    n3: V.nota(3) - 2, // "Así que desde mi cuarto me armé una web, para que me puedan comprar de cualquier provincia."
    arme: V.dice(3, 'armé') - 2,
    web: V.dice(3, 'web'),
    provincia: V.dice(3, 'provincia'),
    cualquier: V.dice(3, 'cualquier') - 2,
    n4: V.nota(4) - 2, // "Con envío gratis, y que la tarjeta le llegue a su local en menos de cinco días."
    gratis: V.dice(4, 'gratis'),
    local: V.dice(4, 'local'),
    menos: V.dice(4, 'menos') - 2,
    n5: V.nota(5) - 2, // "Pero la web sola no alcanza. Si nadie la conoce, nadie entra."
    si5: V.dice(5, 'Si') - 2,
    nadie2: V.dice(5, 'nadie', 1),
    n6: V.nota(6) - 2, // "Entonces tuve que crear una campaña de anuncios en Meta, para que la gente me empiece a ver."
    crear: V.dice(6, 'crear'),
    anuncios: V.dice(6, 'anuncios'),
    meta: V.dice(6, 'Meta'),
    para6: V.dice(6, 'para') - 2,
    gente: V.dice(6, 'gente'),
    ver: V.dice(6, 'ver'),
    n7: V.nota(7) - 2, // "Y para lanzarla, primero tuve que armar un par de creativos, los videos que te aparecen como publicidad."
    armar: V.dice(7, 'armar'),
    par: V.dice(7, 'par') - 2,
    creativos: V.dice(7, 'creativos') - 2,
    publicidad: V.dice(7, 'publicidad'),
    manana: V.nota(8) - 2, // "Mañana te cuento qué pasó cuando la prendí."
    prendi: V.dice(8, 'prendí') + 2,
    me: V.nota(9) - 2,
    cuarentaycuatro: V.dice(9, '44'),
    llego: V.dice(9, 'Llego') - 2, // "¿Llego o no llego?"
  };
  const FIN = V.duracion + 26;
  const E = ESCRITORIO;
  const MONITOR: V3 = [-0.5, Y2 + 1.16, -1.5];
  const FIESTA: V3 = [-0.3, Y2, 0.35];
  const ENERO: V3 = mix([PLAN[0], PLAN[1], PLAN[2]], casillero(DIAS - 1), 0.82);
  const CABEZA_PARADO: V3 = [FIESTA[0], Y2 + 1.72, FIESTA[2]];
  const CUARTO_PEDRO: V3 = [E[0], Y2 + 1.55, E[2] + 0.6];
  // Pedro camina por la cuadra en "caminando llegaba hasta mi barrio"
  const CALLE: [number, number] = [T.n2 - 4, T.pais];
  const enCalle = (f: number) => f >= CALLE[0] && f < CALLE[1];
  const pedroX = (f: number) => 5.0 + 7.5 * lim((f - T.n2) / Math.max(1, T.barrio + 10 - T.n2));
  // la pantalla del monitor de la casa, de donde sale la compu grande
  const PANTALLA: V3 = [E[0], Y2 + 1.16, E[2] - 0.18];

  // ---------- el viaje de la cámara: una sola toma ----------
  const CLAVES: Clave[] = [
    // El gancho fijo de la serie, igual que el Día 3
    {f: 0, mov: 0, p: [0.3, Y2 + 1.5, 3.75], p2: [0.2, Y2 + 1.49, 3.5], t: [-0.3, Y2 + 1.46, 0.35], fov: ab(30, 1.32)},
    {f: T.tresmil1 + 6, mov: 6, p: [0.05, Y2 + 1.5, 3.05], p2: [0.0, Y2 + 1.5, 2.9], t: [-0.3, Y2 + 1.5, 0.35], fov: ab(30, 1.32)},
    {f: T.antes + 9, mov: 10, p: [0.8, Y2 + 1.5, 0.3], p2: [0.82, Y2 + 1.44, -0.1], t: ENERO, fov: ab(21)},
    {f: T.sino + 12, mov: 14, p: [-0.15, 1.52, 4.7], p2: [-0.3, 1.48, 4.45], t: [-0.5, 1.22, 1.05], fov: ab(32), arco: [0, 0, 1.2]},
    {f: T.manda + 6, mov: 6, p: [-0.42, 1.5, 3.55], p2: [-0.46, 1.5, 3.4], t: [-0.5, 1.34, 1.05], fov: ab(32)},
    // "Día 4 de 47": sale de la casa para atrás y cae el contador
    {f: T.dia + 13, mov: 14, p: [0, 4.6, 15.2], p2: [0, 4.4, 13.3], t: [0, 5.9, 0], fov: 38},
    // "y hoy te cuento": vuelve a Pedro, del otro lado
    {f: T.yhoy + 12, mov: 13, p: [-0.95, Y2 + 1.5, 3.5], p2: [-0.7, Y2 + 1.48, 3.1], t: [-0.3, Y2 + 1.46, 0.35], fov: ab(30, 1.32)},
    // "cómo empecé a vender": de frente
    {f: T.empece + 8, mov: 9, p: [0.12, Y2 + 1.5, 3.0], p2: [0.2, Y2 + 1.5, 2.85], t: [-0.3, Y2 + 1.5, 0.35], fov: ab(30, 1.32)},
    // "sin salir de mi cuarto": se abre y se ve el cuarto entero, con Pedro en el escritorio
    {f: T.cuarto1 + 6, mov: 10, p: [1.05, Y2 + 1.6, 0.9], p2: [1.25, Y2 + 1.78, 2.0], t: [-0.4, Y2 + 1.15, -1.3], fov: ab(34)},
    // "caminando llegaba": sale por arriba del techo a la cuadra y lo sigue de costado
    {f: T.n2 + 12, mov: 14, p: [5.6, 1.45, 7.3], p2: [10.6, 1.45, 7.3], t: [5.4, 1.0, VEREDA_Z], t2: [10.4, 1.0, VEREDA_Z], fov: 50, arco: [0, 4, 4]},
    // "hasta mi barrio": toda la cuadra desde arriba
    {f: T.barrio + 4, mov: 12, p: [2.2, 6.6, 13.8], p2: [2.8, 7.6, 14.8], t: [10.45, 3.0, 0.78], fov: 70},
    // "pero en el resto del país": sube muy alto (atrás va el mapa)
    {f: T.pais + 4, mov: 14, p: [11, 15, 25], p2: [11, 18, 29], t: [11, 0, 0], fov: 60},
    // "así que desde mi cuarto me armé una web": vuelve al cuarto por arriba, al monitor con la web
    {f: T.n3 + 14, mov: 16, p: [0.75, Y2 + 1.48, 0.45], p2: [0.5, Y2 + 1.36, -0.1], t: MONITOR, fov: ab(36), arco: [0, 5, 4]},
    // "de cualquier provincia" y el envío (atrás va el mapa): la casa de noche, de costado
    {f: T.cualquier + 10, mov: 14, p: [-6.5, 4.2, 10.5], p2: [-5.8, 4.6, 11.5], t: [0, 2.6, 0], fov: 48},
    // "pero la web sola no alcanza": entra a la casa por el frente abierto (sin cruzar el techo), a la compu de Pedro (de ahí sale la compu grande)
    {f: T.n5 + 12, mov: 14, p: [0.5, Y2 + 1.42, -0.35], p2: [0.4, Y2 + 1.39, -0.52], t: MONITOR, fov: ab(34), arco: [0, 0.6, 1.5]},
    // atrás de la compu, de a poco se ve el cuarto (oscuro y borroso)
    {f: T.n6 + 14, mov: 24, p: [1.0, Y2 + 1.6, 0.75], p2: [1.15, Y2 + 1.68, 1.15], t: [-0.45, Y2 + 1.1, -1.35], fov: ab(36)},
    {f: T.n7 + 14, mov: 20, p: [1.25, Y2 + 1.85, 2.1], p2: [1.05, Y2 + 1.8, 1.7], t: [-0.5, Y2 + 1.2, -1.3], fov: ab(38)},
    // "mañana te cuento qué pasó cuando la prendí": vuelve al monitor, adonde vuelve a entrar la compu
    {f: T.manana + 10, mov: 14, p: [0.45, Y2 + 1.41, -0.42], p2: [0.38, Y2 + 1.39, -0.55], t: MONITOR, fov: ab(33)},
    // "me quedan 44 días": sale de la casa
    {f: T.me + 24, mov: 24, p: [0, 4.6, 15], p2: [0, 4.5, 14.1], t: [0, 5.9, 0], fov: 38},
  ];
  const {camara, proy} = crearCamara(CLAVES, FIN + 30);
  const SALE = T.me; // desde acá la cámara se va y el comedor se apaga

  // ---------- quién está y cómo ----------
  type Actor = {look: LookD; pos: V3; pose: PoseD; alto?: number};
  const habla = (f: number) => 0.25 + Math.abs(Math.sin(f * 0.85)) * 0.75;
  const tecleo = (f: number, k = 0): [number, number] => [0.7, -2.3 + Math.sin(f * 1.3 + k * 2) * 0.1];
  const abajo: {brazoI: [number, number]; brazoD: [number, number]} = {brazoI: [0.2, -0.2], brazoD: [0.2, -0.2]};
  const pedro = (f: number): Actor => {
    const escritorio: Actor = {look: PEDRO, pos: SILLA_CUARTO, pose: {sentado: true, espalda: true, brazoI: tecleo(f), brazoD: tecleo(f, 1), inclina: Math.sin(f * 0.2) * 0.03}};
    const parado = (pose: PoseD): Actor => ({look: PEDRO, pos: FIESTA, pose, alto: 2048});
    if (enCalle(f)) return {look: PEDRO, pos: [pedroX(f), SUELO + 0.06, VEREDA_Z], pose: {paso: f * 0.62, giro: 0.45, mira: [0.5, 0], cejas: f >= T.barrio ? 0.6 : -0.2, boca: f >= T.barrio ? 'seria' : 'sonrisa', ...abajo}, alto: 2048};
    if (f < T.cuarto1 - 6) {
      const gesto = Math.sin(f * 0.4);
      if (f < T.tresmil1 - 2) return parado({boca: 'habla', abre: habla(f), cejas: -0.6, brazoD: [2.0 + gesto * 0.12, 0.9], brazoI: [0.25, -0.3], inclina: gesto * 0.03});
      if (f < T.antes + 6) return parado({boca: 'grande', ojos: 'grandes', cejas: 0.8, brazoI: [2.2, 0.4], brazoD: [2.2, 0.4], estira: Math.max(0, 1 - (f - T.tresmil1) / 6) * 0.7});
      if (f >= T.empece) return parado({boca: 'habla', abre: habla(f), cejas: -0.5, brazoD: [2.3 + gesto * 0.08, 0.5], dedo: 'D', brazoI: [0.25, -0.3], estira: Math.max(0, 1 - (f - T.empece) / 6) * 0.5});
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
      pantalla: f >= T.n3 - 4 && f < T.me + 30 ? 'web' : 'pantalla',
      resplandor: f >= SALE ? 0.3 + apaga * 0.7 : fuera * 0.7,
    };
  };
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
        <Negocios frame={frame} oro={SIN_ORO} lista={NEG4} prefijo="cartel4_" />
        {gente.map((a, k) => (
          <Recorte key={k} look={a.look} pose={a.pose} pos={a.pos} mira={c.p} alto={a.alto} />
        ))}
      </>
    );
  };

  // ---------- lo 2D ----------
  const ms = (f: number) => (f / 30) * 1000;
  // sin "tengo que ganar 3.000 dólares" (va de título), ni "Día 4 de 47" (el contador), ni el final
  const PALABRAS = V.subtitulos().filter((w) => w.startMs >= ms(T.antes + 1) && w.startMs < ms(T.me) && !(w.startMs >= ms(T.dia - 1) && w.startMs < ms(T.yhoy + 1)));
  const CLAVES_SUB = ['enero', 'papá', 'trabajar', 'cuarto', 'barrio', 'país', 'miles', 'reseñas', 'web', 'provincia', 'gratis', 'cinco', 'sola', 'nadie', 'anuncios', 'ver', 'creativos', 'publicidad', 'prendí'];
  // los tiempos de lo que se superpone (una cosa grande a la vez)
  const MAPA1: [number, number] = [T.pero2, T.n3 + 6];
  const WEB: [number, number] = [T.arme, T.cualquier + 2];
  const MAPA2: [number, number] = [T.cualquier + 8, T.n5 + 2];
  const COMPU: [number, number] = [T.n5 + 8, T.me + 4];
  const ADS: [number, number] = [T.par, T.manana + 2];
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
    // lo de hoy: uno por movimiento de cámara (sin repetir dos seguidos) y uno por momento importante
    [T.cuarto1 - 4, 'whip', 0.11],
    [T.n2 - 2, 'whoosh', 0.13],
    [T.barrio - 2, 'woosh-grave', 0.12],
    [MAPA1[0], 'pop', 0.12],
    [T.resenas, 'ding', 0.08],
    [T.n3 - 2, 'whoosh', 0.14],
    [WEB[0], 'pop', 0.12],
    [MAPA2[0] - 2, 'whip', 0.1],
    [T.local, 'ding', 0.1],
    [T.n5 - 2, 'whoosh', 0.13],
    [T.si5, 'pop', 0.1],
    [T.nadie2, 'tun', 0.12],
    [T.n6 - 1, 'whip', 0.09],
    [T.crear, 'mouse-click', 0.12],
    [T.anuncios, 'mouse-click', 0.1],
    [T.para6 + 2, 'pop', 0.1],
    [T.ver, 'ding', 0.08],
    [T.n7 - 2, 'woosh-grave', 0.11],
    [T.par, 'pop', 0.12],
    [T.creativos + 4, 'whip', 0.09],
    [T.manana - 2, 'whoosh', 0.12],
    [T.prendi, 'mouse-click', 0.16],
    [T.prendi + 1, 'vine-boom', 0.09],
    // el final, igual que en toda la serie
    [T.me, 'whoosh', 0.16],
    [T.me + 24, 'vine-boom', 0.11],
    [T.me + 26, 'ding', 0.1],
    [Math.max(T.cuarentaycuatro + 8, T.me + 42), 'pop', 0.13],
    [T.llego, 'whip', 0.1],
    [T.llego + 3, 'tun', 0.12],
  ];

  const Componente: React.FC = () => {
    cargarFuente();
    const frame = useCurrentFrame();
    const [listo, setListo] = useState(false);
    const [espera] = useState(() => delayRender('reto 4: texturas'));
    useEffect(() => {
      prepararReto().then(() => {
        prepararZona();
        pintarCarteles(NEG4, 'cartel4_');
        setListo(true);
        continueRender(espera);
      });
    }, [espera]);
    if (!listo) return <AbsoluteFill style={{backgroundColor: '#070B1C'}} />;
    const c = camara(frame);
    // la compu sale de la pantalla del monitor de la casa (y vuelve ahí): dónde está y qué tan grande se ve
    const origen = proy(frame, PANTALLA);
    const anchoPantalla = Math.abs(proy(frame, [PANTALLA[0] + 0.375, PANTALLA[1], PANTALLA[2]])[0] - proy(frame, [PANTALLA[0] - 0.375, PANTALLA[1], PANTALLA[2]])[0]);
    // detrás del mapa, de la web y de la compu, la toma se oscurece un poco
    const tapa = Math.max(
      ...[MAPA1, WEB, MAPA2, COMPU].map(([a, b]) => tramo(frame, a, a + 10) * (1 - tramo(frame, b - 8, b))),
    );
    return (
      <AbsoluteFill style={{backgroundColor: '#070B1C'}}>
        <AbsoluteFill style={{filter: c.mueve > 0.05 || tapa > 0 ? `blur(${(c.mueve * 5 + tapa * 3).toFixed(2)}px)` : undefined}}>
          <ThreeCanvas width={1080} height={1920} shadows="soft" camera={{fov: 30, near: 0.05, far: 160, position: [0, 2, 6]}} gl={{antialias: true}}>
            <Mundo />
          </ThreeCanvas>
        </AbsoluteFill>
        <AbsoluteFill style={{background: `rgba(6,5,10,${(0.42 * tapa).toFixed(3)})`}} />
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

        {/* "Día 4 de 47": el contador con lo que lleva, sobre la casa de afuera */}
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
        <Burbuja desde={T.empece} hasta={T.cuarto1 - 6} p={proy(frame, CABEZA_PARADO)} tam={110} dx={230} dy={-150}>💻</Burbuja>

        {/* "pero en el resto del país hay miles de negocios que también necesitan reseñas" */}
        <Mapa desde={MAPA1[0]} hasta={MAPA1[1]} barrio={MAPA1[0] + 4} miles={T.miles} resenas={T.resenas} />

        {/* "me armé una web": la tienda de hoy, de arriba hasta la galería de clientes */}
        <Celu desde={WEB[0]} hasta={WEB[1]} x={540} y={920} w={560} h={1010}>
          <WebHoy w={560} baja={T.web + 4} llega={Math.max(T.web + 24, T.cualquier - 6)} />
        </Celu>

        {/* "de cualquier provincia", y la caja que sale con envío gratis y llega en menos de cinco días */}
        <Mapa desde={MAPA2[0]} hasta={MAPA2[1]} barrio={MAPA2[0]} miles={0} resenas={0} conPuntos={false} pines={MAPA2[0] + 4} envio={T.gratis - 6} llega={T.local} />
        {frame >= T.menos && frame < MAPA2[1] - 6 ? (
          <Etiqueta desde={T.menos} hasta={MAPA2[1] - 6} p={(() => { const [x, y] = enMapa(DESTINO[0], DESTINO[1]); return [x + 170, y + 120] as [number, number]; })()} tam={64} fondo={VERDE} dy={0} giro={-4}>
            📦 &lt; 5 días
          </Etiqueta>
        ) : null}

        {/* "pero la web sola no alcanza": la compu de Pedro con la tienda, las visitas en 0, y la campaña de anuncios */}
        <Compu
          desde={COMPU[0]}
          hasta={COMPU[1]}
          origen={origen}
          origenEsc={Math.max(0.15, Math.min(2.5, anchoPantalla / SW))}
          t={{
            visitas: T.si5,
            cero: T.nadie2,
            ads: T.n6,
            crear: T.crear,
            ventas: T.anuncios,
            continuar: T.meta + 2,
            publico: T.para6 + 2,
            gente: T.gente,
            ver: T.ver,
            anuncio: T.n7,
            armar: T.armar,
            video1: T.par,
            video2: T.creativos + 4,
            campanas: T.manana - 6,
            prende: T.prendi,
            atenua: ADS,
          }}
        />
        {/* "un par de creativos, los videos que te aparecen como publicidad": los dos anuncios de verdad salen de la compu */}
        <Celu desde={T.par} hasta={ADS[1]} x={300} y={940} w={420} h={760} giro={-4} sale={[RANURAS[0][0], RANURAS[0][1], RANURA_ESC]}>
          <Anuncio src="reto4/ad67.mp4" desde={T.par} resalta={T.publicidad} w={420} />
        </Celu>
        <Celu desde={T.creativos + 4} hasta={ADS[1]} x={780} y={990} w={420} h={760} giro={4} sale={[RANURAS[1][0], RANURAS[1][1], RANURA_ESC]}>
          <Anuncio src="reto4/addr.mp4" desde={T.creativos + 4} resalta={T.publicidad + 4} w={420} />
        </Celu>

        {/* el final */}
        <Marcador desde={T.me + 26} dia={DIA} meta="3.000" de={DE} deDesde={T.me + 34} lleva={LLEVA} />
        <Etiqueta desde={Math.max(T.cuarentaycuatro + 8, T.me + 42)} hasta={FIN + 60} p={[540, 900]} tam={64} fondo={ROJO} color="#FFFFFF" dy={0} giro={-3}>Quedan {QUEDAN} días</Etiqueta>
        <Golpe desde={T.llego} hasta={FIN + 60} top={1060} tam={164} giro={-2}>¿Llego o no llego?</Golpe>

        <Subtitulos
          palabras={PALABRAS}
          doradas={CLAVES_SUB}
          y={1440}
          alturas={[
            {desde: s(T.antes), hasta: s(T.sino), y: 1560},
            {desde: s(T.sino), hasta: s(T.dia), y: 420},
            {desde: s(T.yhoy), hasta: s(T.cuarto1), y: 400},
            {desde: s(T.cuarto1), hasta: s(MAPA1[0]), y: 1570},
            {desde: s(MAPA1[0]), hasta: s(MAPA1[1]), y: 1640},
            {desde: s(WEB[0]), hasta: s(WEB[1]), y: 1590},
            {desde: s(MAPA2[0]), hasta: s(MAPA2[1]), y: 1640},
            {desde: s(T.n5), hasta: s(T.me), y: 1560},
          ]}
        />
        <Voz src="reto4/colo/voz.wav" inicio={V.inicio} />
        <Sonidos lista={SONIDOS} />
      </AbsoluteFill>
    );
  };
  return {Componente, duracion: FIN / 30};
};

const dia4 = crear(datosVoz as Datos);
export const RetoDia4 = dia4.Componente;
export const DURACION_RETO_DIA4 = dia4.duracion;
