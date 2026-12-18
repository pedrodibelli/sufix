// "Día 3 fabricando" (18/11/2026), idea de Pedro: los "Día 1" y "Día 2" en cámara rápida siguen trayendo vistas y
// comentarios todos los días, así que la misma base con otra voz encima (la cámara rápida que ya teníamos, mezclada) y
// el tono del Día 1 (puteadas, humor). Cuenta que le preguntan todos los días cómo se hacen y que escribió la guía,
// con sus frases ("en cualquier país", "si en tu ciudad todavía no llegó, podés ser el primero", "los materiales se
// consiguen en cualquier país", "te regalo 10"). Sin precio ni "comentá": cierra con "el link está en mi perfil".
// Sin la hoja de chips redondos (Día 1 de 22 a 25 s y desde 30 s; Día 2 de 26,5 a 39 s, no solo de 28 a 31 y 36 a 39).
// Las tomas: public/gh/dia1.mp4 y dia2.mp4 (ver ../../../CLAUDE.md → GH1 a GH5, cómo se sacan; no van a git).
// Voz: MODELO=eleven_v4 TEMPO=1.2 PAUSA=0.38 node crudo-narrado.mjs fab3 colo (1.111 caracteres, 52,3 s). Pedro sacó
// "todo lo que fui aprendiendo" y "tengo el celular prendido fuego" (18/11: "nos vamos mucho al pedo, lo importante es a
// partir del segundo 20"): las notas 3 a 5 de nuevo (crudo-narrado.mjs fab3/medio colo, ~95 créditos) y
// node empalmar.mjs public/fab3/final public/fab3/colo:0-2 public/fab3/medio/colo:0-2 public/fab3/colo:6-12 (50,2 s).
// Después (18/11): "Día 3 fabricando" seguido y "tarjetas" en vez de "carteles", sin "la concha de mi hermana" y el
// final simpático ("No me pregunten más. Nada, mentira, respondo todo lo que quieran"): fab3/ini y fab3/fin de nuevo
// (~170 créditos), en ini se sacaron 0,22 s de silencio entre "tres" y "fabricando" (de 0,56 a 0,78 s), y
// node empalmar.mjs public/fab3/final public/fab3/ini/colo:0-3 public/fab3/medio/colo:1-2 public/fab3/colo:6-11 public/fab3/fin/colo:1-2 (51,2 s)
import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {cargarFuente} from '../../coloz/marca';
import {Subtitulos} from '../../coloz/Subtitulos';
import {armarVoz, Sonidos, Toma, Velo, Voz, type Datos} from '../rev/comun';
import {Titulo} from '../ganuncios/escenas';
import {ORO} from '../gl/escenas';
import datos from '../../../public/fab3/final/datos.json';

const V = armarVoz(datos as Datos, 6);
const N = (n: number) => V.nota(n) - 2; // cada toma entra 2 cuadros antes de su frase
const T = {
  y: V.dice(0, 'y') - 2,
  boludo: V.dice(4, 'boludo'),
  link: V.dice(13, 'link') - 6,
};
const ms = (f: number) => Math.round((f / 30) * 1000);
// el título dice "Día 3 fabricando…" (sin subtítulos encima de las placas) y el cierre va en un cartel
const PALABRAS = V.subtitulos().filter((p) => p.startMs >= ms(T.y) && p.startMs < ms(T.link));
const CLAVES = ['problema', 'chips', 'boludo', 'guía', 'cero', 'país', 'diseños', 'sistema', 'dueño', 'casa', 'primero', 'regalo', 'TikTok', 'servido'];

// [archivo, desde, hasta, segundo de la toma] · todo a velocidad real (la toma ya es cámara rápida)
const TOMAS: [string, number, number, number][] = [
  // Pedro (18/11): arranca directo armando en cámara rápida, sin las placas paradas ("es lo que más llama la atención")
  ['gh/dia2.mp4', 0, N(4), 0.5], // el escritorio, una sola toma hasta "ya no me da la vida"
  ['gh/dia1.mp4', N(4), N(6), 0.5], // "escribí una guía": la mesa del comedor
  ['gh/dia2.mp4', N(6), N(8), 13.8], // los diseños y el sistema
  ['gh/dia1.mp4', N(8), N(11), 8.2], // "las armás desde tu casa, como yo" y los QR de regalo (hasta 19,6 s, antes de la hoja)
  ['gh/dia2.mp4', N(11), N(12), 40.8], // "vos arrancás con todo servido": la pila y la cámara que se mueve
  ['gh/dia2.mp4', N(12), N(12) + 82, 45.3], // "no me pregunten más": las placas de cerca (desde 48 s se ve la barra del navegador)
  ['gh/dia1.mp4', N(12) + 82, V.duracion, 26.3], // y las placas paradas en la mesa (hasta 29,8 s)
];

const SONIDOS: [number, string, number][] = [
  [T.boludo, 'vine-boom', 0.08],
  [N(4), 'whip', 0.1],
  [N(6), 'whoosh', 0.1],
  [N(8), 'whip', 0.1],
  [N(11), 'woosh-grave', 0.12],
  [N(12), 'whip', 0.1],
  [T.link, 'ding', 0.08],
  [N(12) + 82, 'whoosh', 0.09],
];

export const Fab3: React.FC = () => {
  cargarFuente();
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      {TOMAS.map(([src, desde, hasta, inicio]) => (
        <Toma key={`${src}${desde}`} src={src} desde={desde} hasta={hasta} inicio={inicio} />
      ))}
      <Velo />

      <Titulo hasta={T.y} renglones={[['DÍA 3', 190, true, ORO], ['fabricando mis propias', 74], ['tarjetas NFC', 112, true]]} />
      <Sequence from={T.link}>
        <Titulo hasta={9999} top={360} renglones={[['El link está', 96], ['en mi perfil', 128, true, ORO]]} />
      </Sequence>

      <Subtitulos palabras={PALABRAS} doradas={CLAVES} y={1440} />
      <Voz src="fab3/final/voz.wav" inicio={V.inicio} />
      <Sonidos lista={SONIDOS} />
    </AbsoluteFill>
  );
};
export const DURACION_FAB3 = V.duracion / 30;
