// "El trato · Día 3" (17/11/2026): cómo salió a vender por su zona, con el pitch entero que le decía a cada dueño.
// Pedro rechazó la primera versión ("vendí casi 100" no cierra con la barra en 75, y quería el pitch completo: cómo
// funciona, por qué lo necesita, que nadie del barrio la tenía) y aprobó este guion (../../../el-trato.md).
// Copia de reto2 (la casa, la cuadra, la toma única) con la cuadra de otros rubros (restaurante, farmacia, pizzería,
// café), el dueño del café, los clientes que se van contentos sin dejar reseña, el toque de verdad (crudos/47-nfc a
// velocidad real), la búsqueda de Google donde el café sube (EJEMPLO), el que busca y entra, las reseñas anotadas (553)
// y las que sumó al mes (+87, el caso real de la tienda) y la vuelta al cuarto.
// Voz: MODELO=eleven_v4 TEMPO=1.15 PAUSA=0.42 node crudo-narrado.mjs reto3/medio colo  (el pitch, notas 2 a 6)
//      (reto3/cuerpo es la primera versión: de ahí salen "Día 3 de 47…", "Pero caminando…" y el cierre)
//      node empalmar.mjs public/reto3/colo public/reto2/ini/colo:0-0 public/reto3/cuerpo/colo:0-0 public/reto3/medio/colo:0-4 public/reto3/cuerpo/colo:5-6
// Render: npx remotion render src/index-reto.ts reto-dia3 "../Videos/Por subir/TikTok/El trato - Día 3.mp4" --gl=angle --concurrency=4
// LLEVA es la ganancia real desde el 15/11 a la hora de subirlo (../../../el-trato.md); la voz no lo dice.
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Freeze, OffthreadVideo, Sequence, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {cargarFuente} from '../../coloz/marca';
import {Subtitulos} from '../../coloz/Subtitulos';
import {armarVoz, s, Sonidos, Voz, type Datos} from '../rev/comun';
import {Tarjeta} from '../sa1/mundo';
import {PAPA, PEDRO, Recorte, type LookD, type PoseD, type V3} from '../reto/dibujo';
import {Casa, DIAS, ESCRITORIO, MESA, PLAN, SILLA_CUARTO, SILLA_PAPA, Y2, casillero, prepararReto, type CasaProps} from '../reto/casa';
import {Burbuja, Etiqueta, Golpe, Marcador, Monedas, Velo, sp, tramo} from '../reto/capas';
import {Ambiente, Camara, ab, crearCamara, lim, mix, sombras, type Clave} from '../reto/toma-comun';
import {Negocios, SUELO, VEREDA_Z, pintarCarteles, prepararZona, sobre, type Negocio} from '../reto2/zona';
import datosVoz from '../../../public/reto3/colo/datos.json';

const DIA = 3;
const DE = 47;
// La ganancia real desde el 15/11, en dólares, a la hora de subirlo: el Día 2 cerró en 90 y el 17/11 a las 18 h no
// entró nada y Meta llevaba US$ 15 (Pedro: "estamos peor que ayer").
const LLEVA = 75;
const QUEDAN = 45;

// La cuadra del Día 3 (nombres de rubro, nunca de un local real)
const NEG3: Negocio[] = [
  {x: 6.6, nombre: 'RESTAURANTE', emoji: '🍝', pared: '#8A3B3B', toldo: '#E8E1D0', cartel: '#5A2020'},
  {x: 10.4, nombre: 'FARMACIA', emoji: '💊', pared: '#3F7A5E', toldo: '#E9F1EC', cartel: '#1F4A36'},
  {x: 14.2, nombre: 'PIZZERÍA', emoji: '🍕', pared: '#B5533F', toldo: '#E8E1D0', cartel: '#7A2E22'},
  {x: 18.0, nombre: 'CAFÉ', emoji: '☕', pared: '#6B4A33', toldo: '#3E8E5A', cartel: '#3A261A'},
];
const PREFIJO = 'cartel3_';
const DUENO: LookD = {piel: '#D9A77E', pelo: '#1E1A18', peinado: 'corto', ropa: '#F2EFE6', prenda: 'camisa', pantalon: '#3D4352', zapato: '#1b1b1f', bigote: true};
// los clientes que se van contentos, y los que entran
const CLI: LookD[] = [
  {piel: '#F2C9A5', pelo: '#3A2A20', peinado: 'raya', ropa: '#C8372D', prenda: 'buzo', pantalon: '#3D4352', zapato: '#F4F1EA'},
  {piel: '#C99670', pelo: '#2A1D15', peinado: 'largo', ropa: '#3E8E5A', prenda: 'camisa', pantalon: '#2C3142', zapato: '#1b1b1f'},
  {piel: '#F4D3B5', pelo: '#B98A4A', peinado: 'jopo', ropa: '#8AB4F8', prenda: 'buzo', pantalon: '#4F5564', zapato: '#5A3B26', anteojos: true},
  {piel: '#E9B48F', pelo: '#5A3B26', peinado: 'largo', ropa: '#B57BD6', prenda: 'buzo', pantalon: '#3D4352', zapato: '#F4F1EA'},
];

const NEGRO = '#0E0E0C';
const ROJO = '#D63A2F';
const VERDE = '#4ADE80';
const ORO = '#DDA850';

// Lo que le mostraba al dueño: el toque de verdad en un celular, sin nada de una app encima. A velocidad real; el toque
// (a los 1,8 s de la toma) cae en "apoyan" y la reseña se abre en "dejarla".
const Muestra: React.FC<{desde: number; hasta: number; toca: number; x: number; y: number}> = ({desde, hasta, toca, x, y}) => {
  const frame = useCurrentFrame();
  if (frame < desde || frame >= hasta + 6) return null;
  const W = 480;
  const H = 840;
  const arranca = toca - 54;
  const DURA = 136;
  const e = sp(frame, desde, 12, 200);
  const va = 1 - tramo(frame, hasta, hasta + 6);
  return (
    <div style={{position: 'absolute', left: x - W / 2, top: y - H / 2, width: W, height: H, borderRadius: 54, background: '#000', border: `13px solid ${NEGRO}`, boxShadow: '0 0 0 7px #F2F0EA, 0 30px 80px rgba(0,0,0,.55)', boxSizing: 'border-box', overflow: 'hidden', opacity: Math.min(1, e * 1.6) * va, scale: String(0.95 + 0.05 * e), translate: `0 ${(1 - e) * 40}px`, rotate: `${(1 - e) * 4 + 3}deg`}}>
      <Freeze frame={Math.max(desde, Math.min(frame, arranca + DURA))}>
        <Sequence from={arranca} layout="none">
          <OffthreadVideo src={staticFile('crudos/47-nfc.mp4')} muted style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', scale: 1.5, transformOrigin: '100% 58%'}} />
        </Sequence>
      </Freeze>
      <div style={{position: 'absolute', left: (W - 26) / 2 - 44, top: 10, width: 88, height: 20, borderRadius: 10, background: '#000'}} />
    </div>
  );
};

// La búsqueda de Google (datos inventados, dice EJEMPLO): el café sube del 4 al 1 cuando suma reseñas
const FILAS = [
  {n: 'Café Central', r: '4,5', c: 412},
  {n: 'La Esquina', r: '4,3', c: 198},
  {n: 'Bar Norte', r: '4,1', c: 95},
];
const Ranking: React.FC<{desde: number; hasta: number; sube: number}> = ({desde, hasta, sube}) => {
  const frame = useCurrentFrame();
  if (frame < desde || frame >= hasta + 6) return null;
  const e = sp(frame, desde, 13, 200);
  const va = 1 - tramo(frame, hasta, hasta + 6);
  const u = 1 - Math.pow(1 - tramo(frame, sube, sube + 14), 3);
  const ALTO = 122;
  const fila = (k: number, puesto: number, nombre: string, r: string, c: number, nuestro: boolean) => (
    <div key={nombre} style={{position: 'absolute', left: 24, right: 24, top: 104 + k * ALTO, height: ALTO - 14, borderRadius: 18, background: nuestro ? '#FFF4DA' : '#F6F5F2', border: nuestro ? `5px solid ${ORO}` : '3px solid #E3E0D8', boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '0 24px', gap: 18, fontFamily: 'Inter Tight', color: NEGRO, boxShadow: nuestro ? '0 10px 30px rgba(221,168,80,.45)' : 'none', zIndex: nuestro ? 2 : 1}}>
      <div style={{width: 46, fontSize: 40, fontWeight: 900, color: nuestro ? '#B07E25' : '#8E8C84', fontVariantNumeric: 'tabular-nums'}}>{puesto}</div>
      <div style={{flex: 1, fontSize: 40, fontWeight: 800, letterSpacing: '-0.02em'}}>{nombre}</div>
      <div style={{fontSize: 34, fontWeight: 700, color: '#5F5D57', fontVariantNumeric: 'tabular-nums'}}>
        {r} <span style={{color: '#F4B400'}}>★</span> ({c})
      </div>
    </div>
  );
  const nuestroK = 3 - 3 * u;
  return (
    <div style={{position: 'absolute', left: 120, width: 840, top: 600, height: 104 + 4 * ALTO + 14, borderRadius: 30, background: '#FFFFFF', border: `8px solid ${NEGRO}`, boxSizing: 'border-box', boxShadow: '0 30px 80px rgba(0,0,0,.5)', opacity: Math.min(1, e * 1.6) * va, scale: String(0.95 + 0.05 * e), translate: `0 ${(1 - e) * 36}px`, rotate: '-2deg', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 24, right: 24, top: 22, height: 64, borderRadius: 32, background: '#F1F3F4', display: 'flex', alignItems: 'center', padding: '0 26px', gap: 14, fontFamily: 'Inter Tight', fontSize: 34, fontWeight: 600, color: '#3C4043'}}>
        <span>🔍</span>
        <span style={{flex: 1}}>café cerca de mí</span>
        <span style={{fontSize: 22, fontWeight: 900, color: '#FFFFFF', background: '#8E8C84', borderRadius: 8, padding: '4px 10px', letterSpacing: '0.04em'}}>EJEMPLO</span>
      </div>
      {FILAS.map((f, k) => fila(k + u, u > 0.5 ? k + 2 : k + 1, f.n, f.r, f.c, false))}
      {fila(nuestroK, u > 0.5 ? 1 : 4, 'Tu café', '4,8', Math.round(37 + (512 - 37) * u), true)}
    </div>
  );
};

const crear = (datos: Datos) => {
  const V = armarVoz(datos, 3);
  const T = {
    tresmil1: V.dice(0, '3.000'),
    antes: V.dice(0, 'antes') - 2,
    sino: V.dice(0, 'Si') - 2,
    manda: V.dice(0, 'manda'),
    dia: V.nota(1) - 2, // "Día 3 de 47"
    de0: V.dice(1, 'de') - 2,
    yhoy: V.dice(1, 'Y') - 2,
    sali: V.dice(1, 'salí') - 2,
    n2: V.nota(2) - 2, // "Ningún negocio de mi barrio tenía esta tarjeta. Así que entré a todos, y a cada dueño le decía lo mismo."
    negocio: V.dice(2, 'negocio'),
    esta: V.dice(2, 'esta') - 2,
    asi: V.dice(2, 'Así') - 2,
    cada: V.dice(2, 'cada') - 2,
    n3: V.nota(3) - 2, // "¿Cuántos clientes se van contentos sin dejarte una reseña? Casi todos."
    casi: V.dice(3, 'Casi') - 2,
    todos: V.dice(3, 'todos'),
    n4: V.nota(4) - 2, // "Con esta tarjeta, apoyan el celular y se les abre tu Google para dejarla. Cinco segundos, sin buscar nada."
    apoyan: V.dice(4, 'apoyan'),
    dejarla: V.dice(4, 'dejarla'),
    cinco: V.dice(4, 'Cinco') - 2,
    n5: V.nota(5) - 2, // "Más reseñas te suben en Google, y el que busca dónde ir entra al que tiene más."
    suben: V.dice(5, 'suben'),
    y5: V.dice(5, 'y') - 2,
    entra: V.dice(5, 'entra'),
    n6: V.nota(6) - 2, // "Y no te la dejo y me voy. Anoto cuántas reseñas tenés hoy, y al mes vuelvo a mostrarte cuántas sumaste."
    anoto: V.dice(6, 'Anoto') - 2,
    yal: V.dice(6, 'y', 2) - 2,
    sumaste: V.dice(6, 'sumaste'),
    n7: V.nota(7) - 2, // "Pero caminando llego hasta donde me dan las piernas. Mañana te cuento…"
    piernas: V.dice(7, 'piernas'),
    manana: V.dice(7, 'Mañana') - 2,
    cuarto: V.dice(7, 'cuarto'),
    me: V.nota(8) - 2,
    cuarentaycinco: V.dice(8, '45'),
    llego: V.dice(8, 'Llego') - 2, // "¿Llego o no llego?"
  };
  const FIN = V.duracion + 26;
  const E = ESCRITORIO;
  const MONITOR: V3 = [-0.5, Y2 + 1.16, -1.5];
  const FIESTA: V3 = [-0.3, Y2, 0.35];
  const ENERO: V3 = mix([PLAN[0], PLAN[1], PLAN[2]], casillero(DIAS - 1), 0.82);
  const CABEZA_PARADO: V3 = [FIESTA[0], Y2 + 1.72, FIESTA[2]];
  // la puerta del café está en x 17,02: el dueño se para delante de la vidriera y Pedro a su lado
  const PUERTA: V3 = [17.02, SUELO + 0.06, 1.7];
  const DUENO_P: V3 = [17.85, SUELO + 0.06, 2.15];
  const CHARLA_X = 18.95;
  const INICIO_X = 5.3; // delante del restaurante, con la tarjeta en la mano
  const CANSADO: [number, number] = [CHARLA_X, 20.2];
  // "así que entré a todos": un latigazo por negocio
  const WH = [T.asi + 4, T.asi + 12, T.asi + 20, T.asi + 28];
  const AFUERA: [number, number] = [T.n2 - 2, T.manana + 6];
  const enCalle = (f: number) => f >= AFUERA[0] && f < AFUERA[1];
  const DOS = T.cada + 4 - 10; // desde acá, los dos en la puerta del café
  const pedroX = (f: number) => {
    if (f >= T.n7) return CANSADO[0] + (CANSADO[1] - CANSADO[0]) * lim((f - T.n7) / Math.max(1, T.manana - T.n7));
    if (f >= DOS) return CHARLA_X;
    for (let k = 3; k >= 0; k--) {
      const sale = WH[k] - (k === 0 ? 10 : 2); // cambia de puerta a mitad del latigazo
      if (f >= sale) return NEG3[k].x - 0.7 + 0.4 * lim((f - sale) / 12);
    }
    return INICIO_X;
  };
  // los que se van contentos del café, sin dejar reseña
  const FK = [T.n3 - 2, T.n3 + 12, T.n3 + 26];
  const LUGAR: [number, number][] = [
    [16.25, 3.35],
    [16.75, 3.85],
    [17.25, 3.2],
  ];
  const cliente = (k: number, f: number): V3 | null => {
    if (f < FK[k] || f >= T.n4 + 12) return null;
    const u = lim((f - FK[k]) / 28);
    const [lx, lz] = LUGAR[k];
    const x = PUERTA[0] + (lx - PUERTA[0]) * u - Math.max(0, f - T.todos - 10) * 0.07;
    return [x, SUELO + 0.06, PUERTA[2] + (lz - PUERTA[2]) * u];
  };
  // los que buscan en Google y entran al café
  const EK = [T.y5 - 6, T.y5 + 8];
  const entrante = (k: number, f: number): V3 | null => {
    if (f < EK[k] || f >= EK[k] + 40) return null;
    const u = lim((f - EK[k]) / 40);
    const x0 = 15.2 + k * 0.3;
    const z0 = 3.5 - k * 0.2;
    return [x0 + (PUERTA[0] - x0) * u, SUELO + 0.06, z0 + (PUERTA[2] - z0) * u];
  };

  // ---------- el viaje de la cámara: una sola toma ----------
  const calle = (k: number, f: number, mov: number): Clave => ({
    f,
    mov,
    p: [NEG3[k].x + 0.5, 1.6, 8.6],
    p2: [NEG3[k].x + 0.6, 1.59, 8.45],
    t: [NEG3[k].x - 0.1, 1.15, 1.2],
    fov: 52,
  });
  const CLAVES: Clave[] = [
    // El gancho fijo de la serie, igual que el Día 2: una imagen de ~1 s por frase y nítida desde el cuadro 0.
    {f: 0, mov: 0, p: [0.3, Y2 + 1.5, 3.75], p2: [0.2, Y2 + 1.49, 3.5], t: [-0.3, Y2 + 1.46, 0.35], fov: ab(30, 1.32)},
    {f: T.tresmil1 + 6, mov: 6, p: [0.05, Y2 + 1.5, 3.05], p2: [0.0, Y2 + 1.5, 2.9], t: [-0.3, Y2 + 1.5, 0.35], fov: ab(30, 1.32)},
    {f: T.antes + 9, mov: 10, p: [0.8, Y2 + 1.5, 0.3], p2: [0.82, Y2 + 1.44, -0.1], t: ENERO, fov: ab(21)},
    {f: T.sino + 12, mov: 14, p: [-0.15, 1.52, 4.7], p2: [-0.3, 1.48, 4.45], t: [-0.5, 1.22, 1.05], fov: ab(32), arco: [0, 0, 1.2]},
    {f: T.manda + 6, mov: 6, p: [-0.42, 1.5, 3.55], p2: [-0.46, 1.5, 3.4], t: [-0.5, 1.34, 1.05], fov: ab(32)},
    // "Día 3 de 47": sale de la casa para atrás y cae el contador
    {f: T.dia + 13, mov: 14, p: [0, 4.6, 15.2], p2: [0, 4.4, 13.3], t: [0, 5.9, 0], fov: 38},
    // "y hoy te cuento": vuelve a Pedro, del otro lado
    {f: T.yhoy + 12, mov: 13, p: [-0.95, Y2 + 1.5, 3.5], p2: [-0.7, Y2 + 1.48, 3.1], t: [-0.3, Y2 + 1.46, 0.35], fov: ab(30, 1.32)},
    // "cómo salí a vender por mi zona": se le acerca de frente, con la tarjeta en la mano
    {f: T.sali + 8, mov: 9, p: [0.12, Y2 + 1.5, 3.0], p2: [0.2, Y2 + 1.5, 2.85], t: [-0.3, Y2 + 1.5, 0.35], fov: ab(30, 1.32)},
    // "ningún negocio de mi barrio tenía…": toda la cuadra en diagonal, desde arriba, y una cruz en cada uno
    {f: T.negocio + 4, mov: 16, p: [2.2, 6.6, 13.8], p2: [3.0, 6.0, 13.0], t: [10.45, 3.0, 0.78], fov: 70},
    // "esta tarjeta": la tarjeta en la mano de Pedro, en la vereda
    {f: T.esta + 9, mov: 10, p: [INICIO_X + 0.5, 1.02, 4.05], p2: [INICIO_X + 0.55, 1.0, 3.9], t: [INICIO_X + 0.3, 0.88, VEREDA_Z], fov: 40},
    // "así que entré a todos": un negocio por latigazo, se prende cuando entra
    calle(0, WH[0], 10),
    calle(1, WH[1], 4),
    calle(2, WH[2], 4),
    calle(3, WH[3], 4),
    // "y a cada dueño le decía lo mismo": los dos en la puerta del café
    {f: T.cada + 4, mov: 10, p: [18.4, 1.55, 7.7], p2: [18.45, 1.55, 7.4], t: [18.4, 1.2, 2.4], fov: 50},
    // "¿cuántos clientes se van contentos…?": salen del café
    {f: T.n3 + 10, mov: 10, p: [17.5, 1.6, 8.2], p2: [17.42, 1.62, 7.9], t: [17.4, 1.15, 2.6], fov: 54},
    // "con esta tarjeta…": el dueño a la izquierda, el celular entra a la derecha
    {f: T.n4 + 8, mov: 8, p: [18.25, 1.5, 5.7], p2: [18.2, 1.5, 5.5], t: [18.25, 1.25, 2.2], fov: 44},
    // "más reseñas te suben en Google": el café de frente, con la búsqueda arriba
    {f: T.n5 + 10, mov: 12, p: [17.3, 1.7, 8.6], p2: [17.4, 1.7, 8.2], t: [17.3, 1.4, 1.5], fov: 52},
    // "y el que busca dónde ir entra al que tiene más": la puerta del café, entran
    {f: T.y5 + 6, mov: 8, p: [16.55, 1.4, 6.2], p2: [16.65, 1.4, 5.9], t: [16.9, 1.1, 1.8], fov: 48},
    // "y no te la dejo y me voy": Pedro de frente
    {f: T.n6 + 8, mov: 10, p: [19.2, 1.62, 4.95], p2: [19.25, 1.62, 4.8], t: [CHARLA_X, 1.55, VEREDA_Z], fov: 46},
    // "anoto cuántas reseñas tenés hoy": de arriba, la mano que anota
    {f: T.anoto + 6, mov: 7, p: [19.05, 1.95, 4.75], p2: [19.05, 1.95, 4.65], t: [CHARLA_X, 1.5, VEREDA_Z], fov: 50},
    // "y al mes vuelvo": el dueño
    {f: T.yal + 8, mov: 9, p: [17.65, 1.42, 4.4], p2: [17.6, 1.42, 4.2], t: [DUENO_P[0], 1.28, DUENO_P[2]], fov: 42},
    // "a mostrarte cuántas sumaste": un golpe hacia la cara
    {f: T.sumaste + 2, mov: 6, p: [17.77, 1.45, 3.85], p2: [17.77, 1.45, 3.75], t: [DUENO_P[0], 1.36, DUENO_P[2]], fov: 42},
    // "pero caminando llego hasta donde me dan las piernas": al final de la cuadra, de costado y bajo
    {f: T.n7 + 12, mov: 14, p: [21.6, 1.05, 5.6], p2: [21.3, 1.05, 5.3], t: [19.6, 1.0, VEREDA_Z], fov: 44},
    // "mañana te cuento cómo empecé a vender sin salir de mi cuarto": vuelve al cuarto por arriba de los techos, a la web
    {f: T.manana + 14, mov: 16, p: [0.75, Y2 + 1.48, 0.45], p2: [0.5, Y2 + 1.36, -0.1], t: MONITOR, fov: ab(36), arco: [0, 5, 4]},
    // "mi cuarto": se abre para atrás y se ve el cuarto entero
    {f: T.cuarto + 6, mov: 10, p: [1.05, Y2 + 1.6, 0.9], p2: [1.25, Y2 + 1.78, 2.0], t: [-0.4, Y2 + 1.15, -1.3], fov: ab(34)},
    // "me quedan 45 días": sale de la casa
    {f: T.me + 24, mov: 24, p: [0, 4.6, 15], p2: [0, 4.5, 14.1], t: [0, 5.9, 0], fov: 38},
  ];
  const {camara, proy} = crearCamara(CLAVES, FIN + 30);
  const SALE = T.me; // desde acá la cámara se va y el comedor se apaga

  // ---------- quién está y cómo ----------
  type Actor = {look: LookD; pos: V3; pose: PoseD; alto?: number};
  const habla = (f: number) => 0.25 + Math.abs(Math.sin(f * 0.85)) * 0.75;
  const tecleo = (f: number, k = 0): [number, number] => [0.7, -2.3 + Math.sin(f * 1.3 + k * 2) * 0.1];
  const abajo: {brazoI: [number, number]; brazoD: [number, number]} = {brazoI: [0.2, -0.2], brazoD: [0.2, -0.2]};
  const conTarjeta: [number, number] = [1.25, 1.0];
  const pedro = (f: number): Actor => {
    const escritorio: Actor = {look: PEDRO, pos: SILLA_CUARTO, pose: {sentado: true, espalda: true, brazoI: tecleo(f), brazoD: tecleo(f, 1), inclina: Math.sin(f * 0.2) * 0.03}};
    const parado = (pose: PoseD): Actor => ({look: PEDRO, pos: FIESTA, pose, alto: 2048});
    if (enCalle(f)) {
      const pos: V3 = [pedroX(f), SUELO + 0.06, VEREDA_Z];
      const gesto = Math.sin(f * 0.4);
      const en = (pose: PoseD): Actor => ({look: PEDRO, pos, pose, alto: 2048});
      // con la tarjeta delante del restaurante: serio en "ninguno la tenía", la muestra en "esta tarjeta"
      if (f < WH[0] - 10) return en(f < T.esta ? {cejas: 0.5, boca: 'seria', mira: [0.3, 0], ...abajo} : {cejas: -0.5, boca: 'sonrisa', brazoI: [0.2, -0.2], brazoD: conTarjeta, estira: Math.max(0, 1 - (f - T.esta) / 6) * 0.5});
      // entra a cada negocio
      if (f < DOS) return en({paso: f * 0.62, giro: 0.45, mira: [0.5, 0.2], cejas: -0.3, boca: 'sonrisa', brazoI: [0.2, -0.2], brazoD: conTarjeta});
      // el pitch, mirando al dueño (a la izquierda)
      if (f < T.n3) return en({giro: -0.55, mira: [-0.7, 0], boca: 'habla', abre: habla(f), cejas: -0.2 + gesto * 0.15, brazoI: [0.25, -0.3], brazoD: conTarjeta, inclina: gesto * 0.03});
      // señala a los que se van
      if (f < T.n4) return en({giro: -0.5, mira: [-0.8, 0], boca: 'habla', abre: habla(f), cejas: 0.3, brazoI: [1.7 + gesto * 0.1, 0.5], dedo: 'I', brazoD: [0.25, -0.3]});
      if (f < T.n6) return en({giro: -0.5, mira: [-0.6, 0], boca: 'habla', abre: habla(f), cejas: -0.3 + gesto * 0.15, brazoI: [0.25, -0.3], brazoD: conTarjeta, inclina: gesto * 0.03});
      // "no te la dejo y me voy": dice que no con la cabeza y el dedo
      if (f < T.anoto) return en({giro: Math.sin((f - T.n6) * 0.5) * 0.4, boca: 'habla', abre: habla(f), cejas: -0.5, brazoD: [2.0, 1.4 + Math.sin(f * 0.9) * 0.25], dedo: 'D', brazoI: [0.25, -0.3]});
      // anota
      if (f < T.yal) return en({sube: -0.7, mira: [0, -1], cejas: -0.4, boca: 'seria', brazoI: [0.6, -2.2], brazoD: [0.7, -2.3 + Math.sin(f * 1.6) * 0.12]});
      if (f < T.n7) return en({giro: -0.5, mira: [-0.6, 0.2], boca: f >= T.sumaste ? 'sonrisa' : 'habla', abre: habla(f), cejas: -0.5, brazoI: [0.25, -0.3], brazoD: f >= T.sumaste ? [2.1, 0.8] : [1.1, 0.9]});
      // cansado, al final de la cuadra
      return en({paso: (f - T.n7) * 0.4, giro: 0.5, mira: [0.4, -0.6], sube: -0.4, cejas: 0.9, boca: 'triste', inclina: 0.14, ...abajo});
    }
    if (f < T.n2) {
      const gesto = Math.sin(f * 0.4);
      if (f < T.tresmil1 - 2) return parado({boca: 'habla', abre: habla(f), cejas: -0.6, brazoD: [2.0 + gesto * 0.12, 0.9], brazoI: [0.25, -0.3], inclina: gesto * 0.03});
      if (f < T.antes + 6) return parado({boca: 'grande', ojos: 'grandes', cejas: 0.8, brazoI: [2.2, 0.4], brazoD: [2.2, 0.4], estira: Math.max(0, 1 - (f - T.tresmil1) / 6) * 0.7});
      if (f >= T.sali) return parado({boca: 'habla', abre: habla(f), cejas: -0.6, brazoD: conTarjeta, brazoI: [0.25, -0.3], estira: Math.max(0, 1 - (f - T.sali) / 6) * 0.6});
      if (f >= T.yhoy) return parado({boca: 'habla', abre: habla(f), cejas: -0.3, brazoD: [2.3 + gesto * 0.08, 0.5], dedo: 'D', brazoI: [0.25, -0.3], inclina: gesto * 0.03, estira: Math.max(0, 1 - (f - T.yhoy - 10) / 6) * 0.4});
      return parado({boca: 'habla', abre: habla(f), cejas: 0.1 + gesto * 0.2, brazoD: [1.1 + gesto * 0.25, 0.9], brazoI: [0.25, -0.3], inclina: gesto * 0.03});
    }
    return escritorio;
  };
  const dueno = (f: number): Actor | null => {
    if (f < DOS - 6 || f >= T.manana) return null;
    const en = (pose: PoseD): Actor => ({look: DUENO, pos: DUENO_P, pose, alto: 2048});
    if (f < T.n3) return en({cruzados: true, giro: 0.5, mira: [0.7, 0], cejas: 0.2, boca: 'seria'});
    if (f < T.n4) return en({giro: -0.4, mira: [-0.8, 0.1], cejas: f >= T.casi ? 0.9 : 0.4, boca: f >= T.casi ? 'triste' : 'seria', ...abajo});
    if (f < T.dejarla) return en({giro: 0.45, mira: [0.6, -0.3], cejas: 0.5, boca: 'o', ...abajo});
    if (f < T.n6) return en({giro: 0.4, ojos: 'grandes', cejas: 0.9, boca: 'grande', brazoI: [0.6, 0.6], brazoD: [0.6, 0.6], estira: Math.max(0, 1 - (f - T.dejarla) / 6) * 0.6});
    if (f < T.sumaste) return en({giro: 0.5, mira: [0.7, 0], cejas: 0, boca: 'seria', cruzados: f < T.yal});
    return en({ojos: 'grandes', cejas: 0.8, boca: 'grande', brazoI: [2.2, 0.4], brazoD: [2.2, 0.4], estira: Math.max(0, 1 - (f - T.sumaste) / 6) * 0.7});
  };
  const clientes = (f: number): Actor[] =>
    [0, 1, 2].flatMap((k) => {
      const pos = cliente(k, f);
      if (!pos) return [];
      const camina = f < FK[k] + 28 || f > T.todos + 10;
      return [{look: CLI[k], pos, pose: {paso: camina ? (f - FK[k]) * 0.62 : undefined, giro: camina && f > T.todos + 10 ? -0.5 : 0.2, mira: [0, 0], cejas: -0.3, boca: 'sonrisa', ...abajo}, alto: 2048}];
    });
  const entrantes = (f: number): Actor[] =>
    [0, 1].flatMap((k) => {
      const pos = entrante(k, f);
      return pos ? [{look: CLI[k === 0 ? 3 : 1], pos, pose: {paso: (f - EK[k]) * 0.62, giro: 0.6, mira: [0.5, 0.3], cejas: -0.2, boca: 'sonrisa', ...abajo}, alto: 2048}] : [];
    });
  const papa = (f: number): Actor | null =>
    f >= T.sino - 8 && f < T.yhoy + 8
      ? {look: PAPA, pos: [-0.5, 0, 1.05], pose: {cruzados: true, sube: 1, mira: [0, 1], cejas: -0.8, boca: f >= T.manda ? 'mueca' : 'seria', inclina: f >= T.manda ? -0.1 : 0}, alto: 2048}
      : papaMesa(f);
  const papaMesa = (f: number): Actor | null => (f < SALE + 14 ? {look: PAPA, pos: SILLA_PAPA, pose: {sentado: true, giro: 0.3, boca: 'seria', cejas: -0.2, brazoD: [0.3, -0.6], brazoI: [0.3, -0.6], mira: [0, -0.5]}} : null);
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
      pantalla: f >= T.manana - 4 && f < T.me ? 'web' : 'pantalla',
      resplandor: f >= SALE ? 0.3 + apaga * 0.7 : fuera * 0.7,
    };
  };
  // cada negocio se prende cuando entra; en "entra al que tiene más", el café más fuerte
  const oro = (f: number) => NEG3.map((_, k) => Math.min(1, tramo(f, WH[k], WH[k] + 5) * 0.8 + (k === 3 ? tramo(f, T.y5, T.y5 + 8) * 0.4 : 0)));

  const Mundo: React.FC = () => {
    const frame = useCurrentFrame();
    const c = camara(frame);
    const props = casa(frame);
    const ab2 = props.abajo ?? 1;
    const ar = props.arriba ?? 1;
    const gente = [papa(frame), dueno(frame), pedro(frame), ...clientes(frame), ...entrantes(frame)].filter(Boolean) as Actor[];
    const x = pedroX(frame);
    const tarjeta = enCalle(frame) && frame >= T.esta - 2 && frame < T.n6 && !(frame >= T.n3 && frame < T.n4);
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
        <Negocios frame={frame} oro={oro(frame)} lista={NEG3} prefijo={PREFIJO} />
        {gente.map((a, k) => (
          <Recorte key={k} look={a.look} pose={a.pose} pos={a.pos} mira={c.p} alto={a.alto} />
        ))}
        {/* la tarjeta que lleva en la mano */}
        {tarjeta ? <Tarjeta pos={[x + 0.4, SUELO + 1.02 + (frame >= WH[0] - 10 && frame < DOS ? Math.abs(Math.cos(frame * 0.62)) * 0.016 : 0), VEREDA_Z + 0.08]} rot={[0, frame < DOS ? 0.25 : -0.35, 0.12]} escala={2.3} mate /> : null}
      </>
    );
  };

  // ---------- lo 2D ----------
  const ms = (f: number) => (f / 30) * 1000;
  // sin "tengo que ganar 3.000 dólares" (va de título), ni "Día 3 de 47" (el contador), ni "sumaste" (lo dice el +87), ni el final
  const PALABRAS = V.subtitulos().filter(
    (w) => w.startMs >= ms(T.antes + 1) && w.startMs < ms(T.me) && !(w.startMs >= ms(T.dia - 1) && w.startMs < ms(T.yhoy + 1)) && !(w.startMs >= ms(T.sumaste - 2) && w.startMs < ms(T.n7)),
  );
  const CLAVES_SUB = ['enero', 'papá', 'trabajar', 'zona', 'Ningún', 'barrio', 'tarjeta', 'todos', 'dueño', 'contentos', 'reseña', 'celular', 'Google', 'Cinco', 'nada', 'suben', 'entra', 'dejo', 'reseñas', 'mes', 'piernas', 'cuarto'];
  const SONIDOS: [number, string, number][] = [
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
    [T.sali, 'pop', 0.13],
    [T.negocio - 10, 'woosh-grave', 0.16],
    ...[0, 1, 2, 3].map((k): [number, string, number] => [T.negocio + 6 + k * 7, 'tun', 0.1]),
    [T.esta, 'whip', 0.1],
    ...WH.map((f, k): [number, string, number] => [f - 3, k % 2 ? 'whip' : 'whoosh', 0.08]),
    ...WH.map((f): [number, string, number] => [f + 1, 'ding', 0.08]),
    [T.cada - 4, 'woosh-grave', 0.12],
    [T.n3 - 2, 'whoosh', 0.11],
    ...[0, 1, 2].map((k): [number, string, number] => [FK[k] + 18, 'pop', 0.1]),
    ...[0, 1, 2].map((k): [number, string, number] => [T.casi + 2 + k * 4, 'tun', 0.1]),
    [T.n4 - 2, 'whip', 0.11],
    [T.apoyan + 4, 'mouse-click', 0.14],
    [T.dejarla, 'ding', 0.11],
    [T.cinco, 'pop', 0.12],
    [T.n5 - 2, 'whoosh', 0.13],
    [T.suben, 'cha-ching', 0.08],
    [T.y5 - 2, 'whip', 0.1],
    [T.entra, 'ding', 0.09],
    [T.n6 - 2, 'woosh-grave', 0.12],
    [T.anoto, 'whip', 0.1],
    [T.anoto + 8, 'pop', 0.12],
    [T.yal - 2, 'whip', 0.1],
    [T.sumaste, 'cha-ching', 0.09],
    [T.sumaste + 2, 'punch', 0.1],
    [T.n7 - 2, 'whoosh', 0.13],
    [T.piernas, 'record-scratch', 0.07],
    [T.manana - 2, 'whoosh', 0.16],
    [T.cuarto, 'pop', 0.12],
    [T.me, 'whoosh', 0.16],
    [T.me + 24, 'vine-boom', 0.11],
    [T.me + 26, 'ding', 0.1],
    [Math.max(T.cuarentaycinco + 8, T.me + 42), 'pop', 0.13],
    [T.llego, 'whip', 0.1],
    [T.llego + 3, 'tun', 0.12],
  ];
  const CARITAS = ['😋', '👌', '😊'];

  const Componente: React.FC = () => {
    cargarFuente();
    const frame = useCurrentFrame();
    const [listo, setListo] = useState(false);
    const [espera] = useState(() => delayRender('reto 3: texturas'));
    useEffect(() => {
      prepararReto().then(() => {
        prepararZona();
        pintarCarteles(NEG3, PREFIJO);
        setListo(true);
        continueRender(espera);
      });
    }, [espera]);
    if (!listo) return <AbsoluteFill style={{backgroundColor: '#070B1C'}} />;
    const c = camara(frame);
    const ancho = frame >= T.negocio - 10 && frame < T.esta;
    return (
      <AbsoluteFill style={{backgroundColor: '#070B1C'}}>
        <AbsoluteFill style={{filter: c.mueve > 0.05 ? `blur(${(c.mueve * 5).toFixed(2)}px)` : undefined}}>
          <ThreeCanvas width={1080} height={1920} shadows="soft" camera={{fov: 30, near: 0.05, far: 160, position: [0, 2, 6]}} gl={{antialias: true}}>
            <Mundo />
          </ThreeCanvas>
        </AbsoluteFill>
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

        {/* "Día 3 de 47": el contador con lo que lleva, sobre la casa de afuera */}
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
        <Burbuja desde={T.sali} hasta={T.n2} p={proy(frame, CABEZA_PARADO)} tam={110} dx={230} dy={-150}>🏪</Burbuja>

        {/* ningún negocio del barrio la tenía: una cruz en cada uno */}
        {ancho
          ? NEG3.map((_, k) => (
              <Etiqueta key={k} desde={T.negocio + 6 + k * 7} hasta={T.esta} p={proy(frame, sobre(k, 3.3, 0))} tam={96} fondo={ROJO} color="#FFFFFF" dy={0} giro={k % 2 ? 5 : -5}>
                ✗
              </Etiqueta>
            ))
          : null}

        {/* los que se van contentos: la carita, y la cruz de "sin reseña" en "casi todos" */}
        {frame >= T.n3 - 2 && frame < T.n4
          ? [0, 1, 2].map((k) => {
              const pos = cliente(k, frame);
              if (!pos) return null;
              const p = proy(frame, [pos[0], SUELO + 2.05, pos[2]]);
              return (
                <React.Fragment key={k}>
                  <Etiqueta desde={FK[k] + 18} hasta={T.casi + 2 + k * 4} p={p} tam={60} dy={0} giro={k % 2 ? 6 : -6}>
                    {CARITAS[k]}
                  </Etiqueta>
                  <Etiqueta desde={T.casi + 2 + k * 4} hasta={T.n4} p={p} tam={60} fondo={ROJO} color="#FFFFFF" dy={0} giro={k % 2 ? 5 : -5}>
                    ✗
                  </Etiqueta>
                </React.Fragment>
              );
            })
          : null}

        {/* lo que le mostraba: el toque de verdad */}
        <Muestra desde={T.n4} hasta={T.n5 - 2} toca={T.apoyan + 4} x={780} y={1000} />
        <Etiqueta desde={T.cinco} hasta={T.n5 - 2} p={[780, 1440]} tam={76} fondo={ORO} dy={0} giro={-4}>⏱️ 5 s</Etiqueta>

        {/* más reseñas te suben en Google */}
        <Ranking desde={T.n5 + 2} hasta={T.y5 + 2} sube={T.suben} />

        {/* las reseñas que tiene hoy, y las que sumó al mes (el caso real de la tienda) */}
        <Etiqueta desde={T.anoto + 8} hasta={T.yal + 2} p={[540, 560]} tam={96} fondo="#FFFFFF" dy={0} giro={-4}>📝 553 ⭐</Etiqueta>
        <Burbuja desde={T.yal + 6} hasta={T.sumaste} p={[540, 780]} tam={110} dx={270} dy={0}>📅</Burbuja>
        <Golpe desde={T.sumaste} hasta={T.n7} top={300} tam={260} color={VERDE} giro={-4}>+87 ⭐</Golpe>

        <Burbuja desde={T.piernas - 4} hasta={T.manana} p={proy(frame, [pedroX(frame), SUELO + 1.85, VEREDA_Z])} tam={110} dx={-220} dy={-130}>💦</Burbuja>

        {/* el final */}
        <Marcador desde={T.me + 26} dia={DIA} meta="3.000" de={DE} deDesde={T.me + 34} lleva={LLEVA} />
        <Etiqueta desde={Math.max(T.cuarentaycinco + 8, T.me + 42)} hasta={FIN + 60} p={[540, 900]} tam={64} fondo={ROJO} color="#FFFFFF" dy={0} giro={-3}>Quedan {QUEDAN} días</Etiqueta>
        <Golpe desde={T.llego} hasta={FIN + 60} top={1060} tam={164} giro={-2}>¿Llego o no llego?</Golpe>

        <Subtitulos
          palabras={PALABRAS}
          doradas={CLAVES_SUB}
          y={1440}
          alturas={[
            // cuando habla de frente, arriba de la cabeza (dorado sobre el buzo dorado no se lee)
            {desde: s(T.antes), hasta: s(T.sino), y: 1560},
            {desde: s(T.sino), hasta: s(T.dia), y: 420},
            {desde: s(T.yhoy), hasta: s(T.n2), y: 400},
            {desde: s(T.n2), hasta: s(T.esta), y: 1560},
            {desde: s(T.esta), hasta: s(T.asi), y: 400},
            {desde: s(T.asi), hasta: s(T.cada), y: 1570},
            {desde: s(T.cada), hasta: s(T.n5), y: 400},
            {desde: s(T.n5), hasta: s(T.n6), y: 1600},
            {desde: s(T.n6), hasta: s(T.n7), y: 400},
            {desde: s(T.n7), hasta: s(T.manana), y: 1570},
          ]}
        />
        <Voz src="reto3/colo/voz.wav" inicio={V.inicio} />
        <Sonidos lista={SONIDOS} />
      </AbsoluteFill>
    );
  };
  return {Componente, duracion: FIN / 30};
};

const dia3 = crear(datosVoz as Datos);
export const RetoDia3 = dia3.Componente;
export const DURACION_RETO_DIA3 = dia3.duracion;
